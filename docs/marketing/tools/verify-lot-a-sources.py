#!/usr/bin/env python3
"""Kiểm tra worksheet xác thực nguồn lô A (18 món đầu phễu).

Cách dùng:
    python3 docs/marketing/tools/verify-lot-a-sources.py docs/marketing/lot-a-source-worksheet.csv

Đầu ra:
    - Báo cáo trong stdout: dòng nào thiếu nguồn, lệch ngưỡng, thiếu duyệt.
    - <input>.checked.csv: bản sao đã điền trung vị, % lệch và cờ vấn đề.
    - Mã thoát 0 nếu mọi dòng đủ điều kiện `high`; 1 nếu còn dòng chưa đạt;
      2 nếu lỗi đọc file.

Script KHÔNG sửa file gốc và KHÔNG tự đổi số trong seed.
"""

import csv
import statistics
import sys
from pathlib import Path

# Ngưỡng theo docs/marketing/lot-a-source-verification.md §4
TOL = {
    "kcal": 10.0,
    "protein": 15.0,
    "carb": 15.0,
    "fat": 15.0,
}
MAX_SOURCE_SPREAD_PCT = 25.0  # 2 nguồn lệch nhau quá mức -> khong_public
VALID_DECISIONS = {"giu", "cap_nhat", "khong_public"}

NUTRIENTS = [
    ("kcal", "kcal_100g", "kcal_100g"),
    ("protein", "protein_g_100g", "protein"),
    ("carb", "carb_g_100g", "carb"),
    ("fat", "fat_g_100g", "fat"),
]


def num(value):
    """Đọc số thập phân; trả None nếu trống/không hợp lệ."""
    if value is None:
        return None
    text = str(value).strip().replace(",", ".")
    if not text:
        return None
    try:
        return float(text)
    except ValueError:
        return None


def pct(current, reference):
    if current is None or reference in (None, 0):
        return None
    return abs(current - reference) / abs(reference) * 100.0


def check_row(row):
    """Trả (issues, computed). issues rỗng nghĩa là dòng đủ điều kiện."""
    issues = []
    computed = {}

    s1_type = (row.get("nguon_1_loai") or "").strip()
    s2_type = (row.get("nguon_2_loai") or "").strip()
    s1_ref = (row.get("nguon_1_tham_chieu") or "").strip()
    s2_ref = (row.get("nguon_2_tham_chieu") or "").strip()

    if not s1_type or not s1_ref:
        issues.append("thiếu nguồn 1")
    if not s2_type or not s2_ref:
        issues.append("thiếu nguồn 2")
    if s1_type and s2_type and s1_type == s2_type:
        issues.append(f"2 nguồn cùng loại ({s1_type}) — không độc lập")

    for _name, current_col, suffix in NUTRIENTS:
        current = num(row.get(current_col))
        v1 = num(row.get(f"nguon_1_{suffix}_100g") if suffix != "kcal_100g" else row.get("nguon_1_kcal_100g"))
        v2 = num(row.get(f"nguon_2_{suffix}_100g") if suffix != "kcal_100g" else row.get("nguon_2_kcal_100g"))

        if current is None:
            issues.append(f"seed thiếu {current_col}")
        if v1 is None or v2 is None:
            continue  # đã bị bắt ở "thiếu nguồn" nếu trống toàn bộ

        median = statistics.median([v1, v2])
        delta = pct(current, median)
        spread = pct(v1, v2)
        computed[f"trung_vi_{_name}"] = median
        computed[f"lech_pct_{_name}"] = delta

        if delta is not None and delta > TOL[_name]:
            issues.append(f"{_name} lệch {delta:.0f}% > {TOL[_name]:.0f}%")
        if _name == "kcal" and spread is not None and spread > MAX_SOURCE_SPREAD_PCT:
            issues.append(f"2 nguồn lệch nhau {spread:.0f}% kcal (> {MAX_SOURCE_SPREAD_PCT:.0f}%)")

    max_delta = None
    for _name, _c, _s in NUTRIENTS:
        d = computed.get(f"lech_pct_{_name}")
        if d is not None:
            max_delta = d if max_delta is None else max(max_delta, d)
    computed["lech_pct_lon_nhat"] = max_delta

    decision = (row.get("quyet_dinh") or "").strip()
    confidence = (row.get("confidence_moi") or "").strip()

    if not decision:
        issues.append("chưa điền quyet_dinh")
    elif decision not in VALID_DECISIONS:
        issues.append(f"quyet_dinh không hợp lệ: {decision}")

    if decision == "khong_public" and confidence and confidence not in {"low"}:
        issues.append("khong_public nhưng confidence_moi không phải low")

    if confidence == "high":
        if issues:
            issues.append("không được high khi còn cờ ở trên")
        if decision != "giu":
            issues.append("high chỉ hợp lệ khi quyet_dinh = giu (số đã khớp nguồn)")
        if not (row.get("nguoi_duyet") or "").strip():
            issues.append("high nhưng chưa có người duyệt")
        if not (row.get("ngay_duyet") or "").strip():
            issues.append("high nhưng chưa có ngày duyệt")
    elif confidence and confidence not in {"medium", "low"}:
        issues.append(f"confidence_moi không hợp lệ: {confidence}")

    return issues, computed


def main(argv):
    if len(argv) != 2:
        print(__doc__)
        return 2

    path = Path(argv[1])
    if not path.is_file():
        print(f"Không thấy file: {path}", file=sys.stderr)
        return 2

    with path.open(newline="", encoding="utf-8") as fh:
        reader = csv.DictReader(fh)
        rows = list(reader)
        fields = list(reader.fieldnames or [])

    extra = ["trung_vi_kcal", "lech_pct_kcal", "lech_pct_protein", "lech_pct_carb", "lech_pct_fat",
             "lech_pct_lon_nhat", "co_van_de", "ghi_chu_kiem_tra"]
    for name in extra:
        if name not in fields:
            fields.append(name)

    total = len(rows)
    clean = 0
    blocked = 0
    for row in rows:
        issues, computed = check_row(row)
        for name, value in computed.items():
            if name == "trung_vi_kcal":
                row["trung_vi_kcal"] = f"{value:.1f}"
            elif name.startswith("lech_pct_"):
                row[name] = f"{value:.1f}" if value is not None else ""
        row["co_van_de"] = "KHÔNG" if not issues else "CÓ"
        row["ghi_chu_kiem_tra"] = "; ".join(issues)

        label = f"{row.get('thu_tu', '?')}. {row.get('ten_mon', '?')}"
        if issues:
            print(f"[CẦN SỬA] {label}")
            for issue in issues:
                print(f"    - {issue}")
        else:
            print(f"[OK]      {label}")
            clean += 1

        if (row.get("quyet_dinh") or "").strip() == "khong_public":
            blocked += 1

    out = path.with_suffix(".checked.csv")
    with out.open("w", newline="", encoding="utf-8") as fh:
        writer = csv.DictWriter(fh, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)

    print()
    print(f"Tổng: {total} dòng | đủ điều kiện: {clean} | không public: {blocked} | còn vấn đề: {total - clean}")
    print(f"Báo cáo chi tiết: {out}")

    return 0 if clean == total else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
