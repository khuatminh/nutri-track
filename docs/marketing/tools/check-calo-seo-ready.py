#!/usr/bin/env python3
"""Cổng kiểm tra dữ liệu trước khi publish route `/calo/[slug]` (QLD-50 P1).

Mục đích: phát hiện món KHÔNG thể render thành một trang SEO hợp lệ trước khi
Tech Lead bật index. Script chỉ ĐỌC seed, không sửa số liệu, không gọi DB.

Cách dùng:
    python3 docs/marketing/tools/check-calo-seo-ready.py \
        --data-dir /path/to/QLDA_PM-seo/prisma/seed/data \
        --output docs/marketing/calo-seo-readiness.csv

Mặc định chỉ kiểm tra nhóm `high` (đúng phạm vi P1 trong
`seo-p1-calo-route-spec.md` §3.1). Khi lô A được duyệt:

    --confidence high,medium

Mã thoát:
    0  không có lỗi chặn trong tập sẽ publish
    1  có ít nhất một lỗi chặn (không nên bật index)
    2  lỗi đọc dữ liệu / tham số
"""

import argparse
import csv
import glob
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
VALID_CONFIDENCE = {"high", "medium", "low"}
TITLE_SUFFIX = " · NutriTrack"

# Ngưỡng hiển thị. Title/description dài quá sẽ bị Google cắt; ngắn quá thì
# không đủ ngữ cảnh. Đây là cảnh báo, không phải lỗi dữ liệu.
TITLE_MAX = 60
TITLE_MIN = 25
DESC_MAX = 160
DESC_MIN = 70

# kcal phải xấp xỉ 4*protein + 4*carb + 9*fat. Lệch >20% thường là lỗi đơn vị
# hoặc lỗi nhập liệu — không tự sửa, chỉ báo để người có chuyên môn xác nhận.
ATWATER_TOLERANCE_PCT = 20.0

# Số món cùng nhóm cần có để block "3 món cùng nhóm" ở spec §3.3 render được.
RELATED_PEERS = 3


def vi_number(value, decimals=1):
    """Số kiểu Việt Nam: 30,2 (dấu phẩy thập phân), bỏ số 0 thừa."""
    text = f"{value:.{decimals}f}".rstrip("0").rstrip(".")
    return text.replace(".", ",")


def as_float(value):
    if value is None or isinstance(value, bool):
        return None
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def load_foods(data_dir):
    paths = sorted(glob.glob(str(Path(data_dir) / "foods.vi.*.json")))
    if not paths:
        raise FileNotFoundError(f"không thấy foods.vi.*.json trong {data_dir}")
    foods = []
    for path in paths:
        with open(path, encoding="utf-8") as handle:
            rows = json.load(handle)
        if not isinstance(rows, list):
            raise ValueError(f"{path}: JSON gốc phải là mảng")
        for row in rows:
            row["_file"] = Path(path).name
            foods.append(row)
    return paths, foods


def default_serving(food):
    servings = [s for s in (food.get("servings") or []) if isinstance(s, dict)]
    for serving in servings:
        if serving.get("isDefault"):
            return serving, servings
    return (servings[0] if servings else None), servings


def analyse(food, slug_counts, category_published_counts):
    """Trả dict kết quả cho một món. `blockers` rỗng nghĩa là render được."""
    blockers = []
    warnings = []
    slug = (food.get("slug") or "").strip()
    name = (food.get("name") or "").strip()
    category = (food.get("category") or "").strip()
    confidence = food.get("confidence")

    if not slug:
        blockers.append("thiếu slug")
    elif not SLUG_RE.match(slug):
        blockers.append("slug sai định dạng [a-z0-9-]")
    elif len(slug) > 60:
        blockers.append(f"slug dài {len(slug)} ký tự (>60)")
    if slug and slug_counts.get(slug, 0) > 1:
        blockers.append("slug trùng trong tập publish")

    if not name:
        blockers.append("thiếu tên món")
    elif len(name) > 60:
        blockers.append(f"tên món dài {len(name)} ký tự (>60)")

    if not category:
        blockers.append("thiếu nhóm món")

    if confidence not in VALID_CONFIDENCE:
        warnings.append(f"confidence không hợp lệ: {confidence!r}")

    kcal100 = as_float(food.get("energyKcal"))
    protein100 = as_float(food.get("proteinG"))
    carb100 = as_float(food.get("carbG"))
    fat100 = as_float(food.get("fatG"))
    fiber = as_float(food.get("fiberG"))
    sugar = as_float(food.get("sugarG"))
    sodium = as_float(food.get("sodiumMg"))

    if kcal100 is None or not (0 <= kcal100 <= 900):
        blockers.append("energyKcal thiếu hoặc ngoài 0–900")
    if protein100 is None or protein100 < 0:
        warnings.append("proteinG thiếu/âm")
    if carb100 is None or carb100 < 0:
        warnings.append("carbG thiếu/âm")
    if fat100 is None or fat100 < 0:
        warnings.append("fatG thiếu/âm")
    for label, value in (("fiberG", fiber), ("sugarG", sugar), ("sodiumMg", sodium)):
        if value is None:
            warnings.append(f"{label} thiếu — trang sẽ hiển thị “—”")

    serving, servings = default_serving(food)
    if not servings:
        blockers.append("không có khẩu phần (servings rỗng)")
        grams = None
        label = "khẩu phần"
    elif serving is None or as_float(serving.get("grams")) in (None, 0):
        blockers.append("khẩu phần mặc định thiếu grams")
        grams = None
        label = "khẩu phần"
    else:
        grams = as_float(serving["grams"])
        label = (serving.get("label") or "").strip() or "phần"
        if not (0 < grams <= 2000):
            blockers.append(f"grams ngoài 0–2000: {grams}")
        if not (serving.get("label") or "").strip():
            warnings.append("khẩu phần mặc định thiếu nhãn — fallback “phần”")

    title = description = ""
    title_len = desc_len = 0
    kcal_serving = None
    if kcal100 is not None and grams:
        kcal_serving = round(kcal100 * grams / 100)
        title = f"{name}: {kcal_serving} kcal/{label}{TITLE_SUFFIX}"
        title_len = len(title)
        protein_serving = (protein100 or 0) * grams / 100
        description = (
            f"1 {label} {name.lower()} ({vi_number(grams)} g) có "
            f"{kcal_serving} kcal và {vi_number(protein_serving)} g protein. "
            "Xem bảng calo, macro và nguồn dữ liệu."
        )
        desc_len = len(description)
        if title_len > TITLE_MAX:
            warnings.append(f"title {title_len} ký tự (>{TITLE_MAX})")
        if title_len < TITLE_MIN:
            warnings.append(f"title ngắn {title_len} ký tự (<{TITLE_MIN})")
        if desc_len > DESC_MAX:
            warnings.append(f"description {desc_len} ký tự (>{DESC_MAX})")
        if desc_len < DESC_MIN:
            warnings.append(f"description ngắn {desc_len} ký tự (<{DESC_MIN})")

        atwater = 4 * (protein100 or 0) + 4 * (carb100 or 0) + 9 * (fat100 or 0)
        if atwater > 0:
            deviation = abs(kcal100 - atwater) / atwater * 100
            if deviation > ATWATER_TOLERANCE_PCT:
                warnings.append(
                    f"kcal lệch Atwater {deviation:.0f}% ({kcal100:g} vs {atwater:.0f})"
                )

    peers = category_published_counts.get(category, 0)
    if peers < RELATED_PEERS + 1:
        warnings.append(
            f"chỉ {peers} món cùng nhóm được publish — không đủ {RELATED_PEERS} link liên quan"
        )

    status = "block" if blockers else ("warn" if warnings else "ok")
    return {
        "slug": slug,
        "ten_mon": name,
        "nhom": category,
        "do_tin_cay": confidence,
        "trang_thai": status,
        "loi_chan": " | ".join(blockers),
        "canh_bao": " | ".join(warnings),
        "kcal_khau_phan": "" if kcal_serving is None else kcal_serving,
        "title": title,
        "title_len": title_len,
        "description": description,
        "desc_len": desc_len,
        "so_mon_cung_nhom": peers,
        "file": food.get("_file", ""),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data-dir", default="prisma/seed/data")
    parser.add_argument("--confidence", default="high")
    parser.add_argument("--output", default="docs/marketing/calo-seo-readiness.csv")
    parser.add_argument("--quiet", action="store_true")
    args = parser.parse_args()

    allowed = {c.strip() for c in args.confidence.split(",") if c.strip()}
    if not allowed or not allowed <= VALID_CONFIDENCE:
        print(f"Lỗi: --confidence phải thuộc {sorted(VALID_CONFIDENCE)}", file=sys.stderr)
        return 2

    try:
        paths, foods = load_foods(args.data_dir)
    except (OSError, ValueError, json.JSONDecodeError) as exc:
        print(f"Lỗi đọc dữ liệu: {exc}", file=sys.stderr)
        return 2

    published = [f for f in foods if f.get("confidence") in allowed]
    if not published:
        print(f"Lỗi: không có món nào thuộc confidence {sorted(allowed)}", file=sys.stderr)
        return 2

    slug_counts = Counter((f.get("slug") or "").strip() for f in published)
    category_published_counts = Counter(
        (f.get("category") or "").strip() for f in published
    )

    results = [analyse(f, slug_counts, category_published_counts) for f in published]

    out_path = Path(args.output)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    columns = list(results[0].keys())
    with out_path.open("w", encoding="utf-8-sig", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=columns)
        writer.writeheader()
        for result in sorted(results, key=lambda r: (r["nhom"], r["ten_mon"])):
            writer.writerow(result)

    blocks = [r for r in results if r["trang_thai"] == "block"]
    warns = [r for r in results if r["trang_thai"] == "warn"]
    oks = [r for r in results if r["trang_thai"] == "ok"]

    if not args.quiet:
        print(f"Dữ liệu: {len(paths)} file · {len(foods)} món")
        print(
            "Tập publish: "
            f"{len(published)} món (confidence={','.join(sorted(allowed))})"
        )
        print(f"Kết quả: {len(oks)} ok · {len(warns)} cảnh báo · {len(blocks)} CHẶN")
        print(f"Báo cáo: {out_path}")
        if blocks:
            print("\nMón bị chặn:")
            for r in blocks:
                print(f"  - {r['slug'] or '(no slug)'}: {r['loi_chan']}")
        warning_rules = Counter()
        for r in warns:
            for item in r["canh_bao"].split(" | "):
                warning_rules[re.sub(r"[:(].*", "", item).strip()] += 1
        if warning_rules:
            print("\nCảnh báo theo loại:")
            for rule, count in warning_rules.most_common():
                print(f"  {count:>3}  {rule}")

        print("\nPhủ nhóm (publish / tổng seed):")
        total_by_cat = Counter((f.get("category") or "?").strip() for f in foods)
        for category, count in total_by_cat.most_common():
            pub = category_published_counts.get(category, 0)
            flag = "" if pub >= RELATED_PEERS + 1 else "  <- thiếu link liên quan"
            print(f"  {pub:>3}/{count:<3} {category}{flag}")

        titles = [r["title_len"] for r in results if r["title_len"]]
        descs = [r["desc_len"] for r in results if r["desc_len"]]
        if titles and descs:
            print(
                f"\nTitle: {min(titles)}–{max(titles)} ký tự · "
                f"Description: {min(descs)}–{max(descs)} ký tự"
            )
        print(
            "\nLưu ý: script chỉ đọc seed, không sửa số liệu và không kiểm tra "
            "license nguồn (D2) hay quyết định publish route (D1)."
        )

    return 1 if blocks else 0


if __name__ == "__main__":
    sys.exit(main())
