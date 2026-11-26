#!/usr/bin/env python3
"""Build the three NutriTrack launch assets (draft v1).

Outputs:
  S01: 1080x1350 + 1080x1080 PNG
  S02: 1080x1920 28s MP4 (30fps, no music) + SRT
  S03: six 1080x1350 PNG slides

Design rules enforced here:
  - No per-dish calories, no dish count, no age, no competitor name.
  - Approved S2 CTA and S5 short/long disclaimers, verbatim.
  - No fake product screenshot: S01 is a typographic diary card labelled as demo data.
  - No music/voiceover (brief allows "không nhạc"); subtitles carry the script.

Usage:
  python3 docs/marketing/social/tools/build-launch-assets.py /tmp/nt-social-assets
"""

from __future__ import annotations

import math
import os
import shutil
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFont

BG = (246, 248, 245)
INK = (23, 33, 27)
PRIMARY = (11, 110, 79)
MUTED = (74, 90, 80)
BORDER = (221, 228, 218)
SAND = (239, 227, 204)
WHITE = (255, 255, 255)

FONT_DIR = os.path.expanduser("~/Library/Fonts")
REG = os.path.join(FONT_DIR, "BeVietnamPro-Regular.ttf")
MED = os.path.join(FONT_DIR, "BeVietnamPro-Medium.ttf")
SEMI = os.path.join(FONT_DIR, "BeVietnamPro-SemiBold.ttf")
BOLD = os.path.join(FONT_DIR, "BeVietnamPro-Bold.ttf")
EXTRA = os.path.join(FONT_DIR, "BeVietnamPro-ExtraBold.ttf")

SHORT_DISCLAIMER = "Số liệu dinh dưỡng mang tính tham khảo, không thay thế tư vấn y tế."
LONG_DISCLAIMER = (
    "NutriTrack là công cụ theo dõi dinh dưỡng, không phải dịch vụ tư vấn y tế. "
    "Số liệu dinh dưỡng mang tính tham khảo và có thể sai lệch theo khẩu phần, "
    "nguyên liệu, cách chế biến."
)
CTA = "Dùng thử miễn phí trong giai đoạn MVP"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def text_width(draw: ImageDraw.ImageDraw, text: str, f: ImageFont.FreeTypeFont) -> float:
    box = draw.textbbox((0, 0), text, font=f)
    return box[2] - box[0]


def wrap(draw: ImageDraw.ImageDraw, text: str, f: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        trial = f"{current} {word}".strip()
        if text_width(draw, trial, f) <= max_width or not current:
            current = trial
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_lines(
    draw: ImageDraw.ImageDraw,
    lines: list[str],
    xy: tuple[int, int],
    f: ImageFont.FreeTypeFont,
    fill: tuple[int, int, int],
    line_gap: int,
    max_width: int | None = None,
) -> int:
    x, y = xy
    for line in lines:
        if max_width:
            for sub in wrap(draw, line, f, max_width):
                draw.text((x, y), sub, font=f, fill=fill)
                y += f.size + line_gap
        else:
            draw.text((x, y), line, font=f, fill=fill)
            y += f.size + line_gap
    return y


def tracked(draw: ImageDraw.ImageDraw, xy: tuple[int, int], text: str, f: ImageFont.FreeTypeFont, fill, tracking: int):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=f, fill=fill)
        x += text_width(draw, ch, f) + tracking


def dotted_grid(draw: ImageDraw.ImageDraw, width: int, height: int, step: int = 36, fill=(228, 234, 226)):
    for y in range(step, height, step):
        for x in range(step, width, step):
            draw.ellipse((x, y, x + 2, y + 2), fill=fill)


def bowl_icon(draw: ImageDraw.ImageDraw, cx: int, cy: int, r: int, color=PRIMARY, steam=True):
    draw.arc((cx - r, cy - r * 0.55, cx + r, cy + r * 0.55), 0, 180, fill=color, width=4)
    draw.line((cx - r, cy, cx + r, cy), fill=color, width=4)
    draw.arc((cx - r * 0.45, cy + r * 0.05, cx + r * 0.45, cy + r * 0.4), 0, 180, fill=color, width=3)
    if steam:
        for dx in (-r * 0.35, 0, r * 0.35):
            draw.arc((cx + dx - 12, cy - r * 0.95, cx + dx + 12, cy - r * 0.45), 200, 340, fill=color, width=3)
            draw.arc((cx + dx - 12, cy - r * 1.18, cx + dx + 12, cy - r * 0.68), 20, 160, fill=color, width=3)


def shadow_card(base: Image.Image, box, radius: int, fill=WHITE, shadow=(0, 0, 0, 18)):
    layer = Image.new("RGBA", base.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle(
        (box[0] + 6, box[1] + 10, box[2] + 6, box[3] + 10), radius=radius, fill=shadow
    )
    d.rounded_rectangle(box, radius=radius, fill=fill)
    base.alpha_composite(layer)


# ---------------------------------------------------------------- Asset A
def s01(width: int, height: int, out_path: str):
    img = Image.new("RGBA", (width, height), BG + (255,))
    draw = ImageDraw.Draw(img)
    dotted_grid(draw, width, height)

    margin = 86
    # top brand row
    tracked(draw, (margin, 76), "NUTRITRACK", font(EXTRA, 28), INK, 6)
    tag = "NHẬT KÝ · DỮ LIỆU MINH HOẠ"
    f_tag = font(MED, 22)
    draw.text((width - margin - text_width(draw, tag, f_tag), 82), tag, font=f_tag, fill=MUTED)

    # headline
    f_head = font(EXTRA, 108 if width == 1080 and height == 1350 else 96)
    draw.text((margin, 168), "Ăn gì,", font=f_head, fill=INK)
    draw.text((margin, 168 + f_head.size + 8), "biết ngay.", font=f_head, fill=PRIMARY)
    f_sub = font(REG, 34)
    sub_y = 168 + (f_head.size + 8) * 2 + 26
    draw_lines(
        draw,
        ["Một ngày ăn kiểu Việt —", "ghi bằng bát, tô, suất."],
        (margin, sub_y),
        f_sub,
        MUTED,
        10,
    )

    # card
    card_top = 560 if height == 1350 else 520
    card_bottom = height - 240
    shadow_card(img, (margin - 28, card_top, width - margin + 28, card_bottom), 30)
    draw = ImageDraw.Draw(img)

    f_row_name = font(SEMI, 42)
    f_row_meta = font(REG, 30)
    meals_full = [
        ("Sáng", "Bánh mì trứng", "1 ổ"),
        ("Trưa", "Phở bò", "1 tô"),
        ("Chiều", "Trái cây", "1 đĩa"),
        ("Tối", "Cơm tấm", "1 suất"),
    ]
    meals_square = [
        ("Sáng", "Bánh mì trứng", "1 ổ"),
        ("Trưa", "Phở bò", "1 tô"),
        ("Tối", "Cơm tấm", "1 suất"),
    ]
    meals = meals_full if height == 1350 else meals_square
    row_h = (card_bottom - card_top - 60) // len(meals)
    for i, (label, dish, portion) in enumerate(meals):
        y = card_top + 30 + i * row_h
        draw.text((margin, y + 12), label, font=font(MED, 26), fill=MUTED)
        draw.text((margin, y + 52), dish, font=f_row_name, fill=INK)
        f_p = font(MED, 30)
        draw.text((width - margin - text_width(draw, portion, f_p), y + 62), portion, font=f_p, fill=PRIMARY)
        if i < len(meals) - 1:
            draw.line((margin, y + row_h - 6, width - margin, y + row_h - 6), fill=BORDER, width=2)

    # footer
    f_note = font(REG, 24)
    note = "Dữ liệu minh hoạ cho bản nháp · chưa phải ảnh sản phẩm"
    draw.text((margin, card_bottom + 30), note, font=f_note, fill=MUTED)
    f_disc = font(REG, 28)
    disc_lines = wrap(draw, SHORT_DISCLAIMER, f_disc, width - margin * 2)
    draw_lines(draw, disc_lines, (margin, height - 86 - len(disc_lines) * 34), f_disc, MUTED, 6)
    bowl_icon(draw, width - margin - 52, 360, 34, PRIMARY)
    img.convert("RGB").save(out_path, "PNG", optimize=True)


# ---------------------------------------------------------------- Asset C
def s03_slide(index: int, out_path: str):
    w, h = 1080, 1350
    img = Image.new("RGBA", (w, h), BG + (255,))
    draw = ImageDraw.Draw(img)
    dotted_grid(draw, w, h, step=40, fill=(232, 237, 231))
    margin = 88

    tracked(draw, (margin, 74), "NUTRITRACK", font(EXTRA, 24), INK, 5)
    f_num = font(MED, 26)
    num = f"{index:02d} / 06"
    draw.text((w - margin - text_width(draw, num, f_num), 74), num, font=f_num, fill=MUTED)

    if index < 5:
        draw.text((w - 320, h - 350), f"{index:02d}", font=font(EXTRA, 190), fill=(236, 241, 235))

    if index == 1:
        bowl_icon(draw, w - margin - 90, 320, 90, PRIMARY)
        f = font(EXTRA, 92)
        draw.text((margin, 300), "Calo bạn tính", font=f, fill=INK)
        draw.text((margin, 300 + f.size + 10), "được là một", font=f, fill=INK)
        draw.text((margin, 300 + (f.size + 10) * 2), "ước tính.", font=f, fill=PRIMARY)
        f2 = font(MED, 48)
        draw.text((margin, 730), "Và điều đó hoàn toàn ổn.", font=f2, fill=INK)
        draw.line((margin, 840, margin + 150, 840), fill=PRIMARY, width=8)

    elif index == 2:
        # three offset rings: variation, no numbers
        cx, cy = w - margin - 110, 215
        for i, r in enumerate((80, 58, 36)):
            draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(PRIMARY if i == 0 else BORDER), width=4)
        f = font(BOLD, 84)
        draw.text((margin, 300), "Cùng một tô phở,", font=f, fill=INK)
        draw.text((margin, 300 + f.size + 12), "mỗi quán một khác.", font=f, fill=PRIMARY)
        f2 = font(REG, 42)
        lines = [
            "Thịt nhiều hay ít, nước dùng bao nhiêu,",
            "có thêm dầu mỡ hay không —",
            "tất cả đều đổi con số.",
        ]
        draw_lines(draw, lines, (margin, 650), f2, INK, 18, max_width=w - margin * 2)
        draw.line((margin, 900, margin + 150, 900), fill=PRIMARY, width=8)

    elif index == 3:
        # reference point motif
        cx, cy = w - margin - 160, 360
        draw.ellipse((cx - 150, cy - 150, cx + 150, cy + 150), outline=BORDER, width=3)
        draw.ellipse((cx - 80, cy - 80, cx + 80, cy + 80), outline=BORDER, width=3)
        draw.ellipse((cx - 12, cy - 12, cx + 12, cy + 12), fill=PRIMARY)
        f = font(EXTRA, 88)
        draw.text((margin, 300), "Vậy app tính", font=f, fill=INK)
        draw.text((margin, 300 + f.size + 10), "để làm gì?", font=f, fill=PRIMARY)
        f2 = font(MED, 46)
        draw.text((margin, 640), "Để bạn có một điểm tham chiếu.", font=f2, fill=INK)
        f3 = font(REG, 40)
        draw_lines(
            draw,
            ["Biết mình đang ăn quanh mức nào,", "thay vì đoán mò."],
            (margin, 730),
            f3,
            MUTED,
            16,
        )
        draw.line((margin, 890, margin + 150, 890), fill=PRIMARY, width=8)

    elif index == 4:
        # adjustment arrow motif
        f = font(EXTRA, 82)
        draw.text((margin, 300), "Đừng dùng con số", font=f, fill=INK)
        draw.text((margin, 300 + f.size + 10), "để tự trách.", font=f, fill=PRIMARY)
        f2 = font(MED, 48)
        draw.text((margin, 620), "Dùng nó để điều chỉnh:", font=f2, fill=INK)
        f3 = font(REG, 40)
        draw_lines(
            draw,
            ["bữa sau bớt một chút,", "ngày mai cân bằng lại."],
            (margin, 710),
            f3,
            MUTED,
            16,
        )
        # gentle arrow
        ax, ay = margin + 30, 940
        draw.line((ax, ay, ax + 260, ay), fill=PRIMARY, width=5)
        draw.line((ax + 210, ay - 30, ax + 265, ay), fill=PRIMARY, width=5)
        draw.line((ax + 210, ay + 30, ax + 265, ay), fill=PRIMARY, width=5)

    elif index == 5:
        draw.rounded_rectangle((margin, 230, w - margin, 1110), radius=36, fill=WHITE, outline=BORDER, width=2)
        bowl_icon(draw, w // 2, 380, 95, PRIMARY)
        f = font(EXTRA, 64)
        for i, line in enumerate(["NutriTrack —", "đếm calo món Việt,", "ghi bữa trong vài thao tác."]):
            tw = text_width(draw, line, f)
            draw.text(((w - tw) / 2, 520 + i * (f.size + 12)), line, font=f, fill=INK if i < 2 else PRIMARY)
        # CTA pill
        f_cta = font(SEMI, 30)
        pill_left, pill_right = margin + 40, w - margin - 40
        inner = pill_right - pill_left - 64
        lines = wrap(draw, CTA + " — link ở bio", f_cta, inner)
        pill_h = 54 + len(lines) * (f_cta.size + 8)
        pill_top = 900
        draw.rounded_rectangle((pill_left, pill_top, pill_right, pill_top + pill_h), radius=pill_h // 2, fill=PRIMARY)
        y = pill_top + 24
        for line in lines:
            tw = text_width(draw, line, f_cta)
            draw.text(((w - tw) / 2, y), line, font=f_cta, fill=WHITE)
            y += f_cta.size + 8

    else:
        f = font(EXTRA, 72)
        draw.text((margin, 300), "Số liệu mang tính", font=f, fill=INK)
        draw.text((margin, 300 + f.size + 12), "tham khảo.", font=f, fill=PRIMARY)
        f2 = font(REG, 34)
        y = draw_lines(
            draw,
            [LONG_DISCLAIMER],
            (margin, 560),
            f2,
            INK,
            18,
            max_width=w - margin * 2,
        )
        draw.line((margin, y + 36, margin + 150, y + 36), fill=PRIMARY, width=8)
        # logo block bottom
        tracked(draw, (margin, h - 210), "NUTRITRACK", font(EXTRA, 34), INK, 8)
        f_t = font(REG, 30)
        draw.text((margin, h - 160), "Ăn gì, biết ngay.", font=f_t, fill=MUTED)
        bowl_icon(draw, w - margin - 50, h - 165, 42, PRIMARY)

    img.convert("RGB").save(out_path, "PNG", optimize=True)


# ---------------------------------------------------------------- Asset B
def s02_video(frames_dir: str, out_mp4: str, out_srt: str):
    w, h, fps = 1080, 1920, 30
    duration = 28
    total = duration * fps

    scenes = [
        (0, 3, "Vì sao tìm phở trong app bạn đang dùng lại khó?"),
        (3, 9, "Bạn phải tự tạo món. Tự đoán khẩu phần. Rồi bỏ."),
        (9, 16, "Món Việt. Khẩu phần kiểu Việt: bát, tô, suất."),
        (16, 23, "Vài thao tác. Xong bữa trưa."),
        (23, 28, "NutriTrack — ăn gì, biết ngay. Link ở bio."),
    ]

    os.makedirs(frames_dir, exist_ok=True)
    f_head = font(EXTRA, 92)
    f_head_sm = font(EXTRA, 78)
    f_body = font(MED, 52)
    f_sub = font(MED, 44)
    f_small = font(REG, 30)
    f_brand = font(EXTRA, 74)
    f_tag = font(REG, 38)

    def ease(t: float) -> float:
        return t * t * (3 - 2 * t)

    for n in range(total):
        t = n / fps
        img = Image.new("RGB", (w, h), BG)
        draw = ImageDraw.Draw(img)

        # subtle vertical wash
        for yy in range(0, h, 4):
            mix = yy / h
            col = (
                int(BG[0] * (1 - 0.05 * mix) + PRIMARY[0] * 0.05 * mix),
                int(BG[1] * (1 - 0.05 * mix) + PRIMARY[1] * 0.05 * mix),
                int(BG[2] * (1 - 0.05 * mix) + PRIMARY[2] * 0.05 * mix),
            )
            draw.line((0, yy, w, yy), fill=col, width=4)

        # find active scene
        if t < 3:
            idx = 0
        elif t < 9:
            idx = 1
        elif t < 16:
            idx = 2
        elif t < 23:
            idx = 3
        else:
            idx = 4
        scene_start = [0, 3, 9, 16, 23][idx]
        local = (t - scene_start) / (scenes[idx][1] - scene_start)
        fade = min(1.0, (t - scene_start) / 0.45)
        slide = int(26 * (1 - ease(min(1.0, (t - scene_start) / 0.6))))

        # top progress dots
        for i in range(5):
            col = PRIMARY if i <= idx else BORDER
            x = w // 2 - 54 + i * 27
            draw.rounded_rectangle((x, 150, x + 18, 158), radius=4, fill=col)

        if idx == 0:
            # big hook on green panel
            draw.rounded_rectangle((70, 250, w - 70, 1260), radius=40, fill=PRIMARY)
            bowl_icon(draw, w // 2, 430, 110, WHITE)
            f = f_head_sm
            lines = wrap(draw, scenes[0][2], f, w - 240)
            y = 640
            for line in lines:
                tw = text_width(draw, line, f)
                draw.text(((w - tw) / 2, y + slide), line, font=f, fill=WHITE)
                y += f.size + 16
            f2 = font(MED, 40)
            draw.text((w // 2 - text_width(draw, "Một bữa ăn Việt, không phải một phép tính.", f2) / 2, 1090), "Một bữa ăn Việt, không phải một phép tính.", font=f2, fill=(220, 238, 229))

        elif idx == 1:
            draw.text((90, 330), "Ghi một bữa,", font=f_head, fill=INK)
            draw.text((90, 330 + f_head.size + 12), "ba lần vấp.", font=f_head, fill=PRIMARY)
            steps = [("Tự tạo món.", 620), ("Tự đoán khẩu phần.", 780), ("Rồi bỏ.", 940)]
            for i, (txt, y) in enumerate(steps):
                draw.ellipse((92, y + 8, 122, y + 38), fill=PRIMARY)
                draw.text((150, y), txt, font=f_body, fill=INK)
                if i < 2:
                    draw.line((150, y + 98, w - 120, y + 98), fill=BORDER, width=3)

        elif idx == 2:
            draw.text((80, 320), "Món Việt.", font=font(EXTRA, 132), fill=PRIMARY)
            draw.text((80, 500), "Khẩu phần", font=f_head, fill=INK)
            draw.text((80, 500 + f_head.size + 10), "kiểu Việt.", font=f_head, fill=INK)
            chips = ["1 bát", "1 tô", "1 suất"]
            x = 80
            for chip in chips:
                f_chip = font(SEMI, 46)
                tw = text_width(draw, chip, f_chip) + 64
                draw.rounded_rectangle((x, 880, x + tw, 980), radius=50, fill=WHITE, outline=PRIMARY, width=3)
                draw.text((x + 32, 892), chip, font=f_chip, fill=PRIMARY)
                x += tw + 20
            draw.text((80, 1070), "Không cần quy đổi sang cup hay oz.", font=font(REG, 38), fill=MUTED)

        elif idx == 3:
            draw.text((80, 340), "Vài thao tác.", font=font(EXTRA, 118), fill=INK)
            draw.text((80, 500), "Xong bữa trưa.", font=font(EXTRA, 118), fill=PRIMARY)
            # progress line
            draw.line((85, 760, w - 85, 760), fill=BORDER, width=8)
            draw.line((85, 760, 85 + (w - 170) * min(1.0, local * 1.15), 760), fill=PRIMARY, width=8)
            draw.text((80, 830), "Không thêm bước nào ngoài việc ăn.", font=font(REG, 38), fill=MUTED)

        else:
            # brand close, logo only in last 3s
            draw.rounded_rectangle((70, 520, w - 70, 1330), radius=42, fill=WHITE, outline=BORDER, width=2)
            bowl_icon(draw, w // 2, 700, 105, PRIMARY)
            f_b = font(EXTRA, 86)
            tw = text_width(draw, "NutriTrack", f_b)
            draw.text(((w - tw) / 2, 870 + slide), "NutriTrack", font=f_b, fill=INK)
            f_tg = font(SEMI, 52)
            tw = text_width(draw, "Ăn gì, biết ngay.", f_tg)
            draw.text(((w - tw) / 2, 1000), "Ăn gì, biết ngay.", font=f_tg, fill=PRIMARY)
            f_link = font(MED, 42)
            tw = text_width(draw, "Link ở bio", f_link)
            draw.text(((w - tw) / 2, 1120), "Link ở bio", font=f_link, fill=MUTED)
            f_d = font(REG, 26)
            line = "Số liệu dinh dưỡng mang tính tham khảo, không thay thế tư vấn y tế."
            tw = text_width(draw, line, f_d)
            draw.text(((w - tw) / 2, 1240), line, font=f_d, fill=MUTED)

        # subtitle band (inside safe area, above bottom 420)
        f_sub_line = f_sub
        lines = wrap(draw, scenes[idx][2], f_sub_line, w - 200)
        band_h = 22 + len(lines) * (f_sub_line.size + 8)
        band_top = 1400 - band_h
        draw.rounded_rectangle((70, band_top, w - 70, band_top + band_h), radius=18, fill=(23, 33, 27))
        y = band_top + 12
        for line in lines:
            tw = text_width(draw, line, f_sub_line)
            draw.text(((w - tw) / 2, y), line, font=f_sub_line, fill=WHITE)
            y += f_sub_line.size + 8

        # watermark-free
        img.save(os.path.join(frames_dir, f"frame-{n:04d}.png"), "PNG")

    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-framerate",
            str(fps),
            "-i",
            os.path.join(frames_dir, "frame-%04d.png"),
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
            "-profile:v",
            "high",
            "-crf",
            "18",
            "-movflags",
            "+faststart",
            "-an",
            out_mp4,
        ],
        check=True,
    )

    srt_lines = []
    for i, (start, end, text) in enumerate(scenes, 1):
        def ts(sec):
            hh = int(sec // 3600)
            mm = int((sec % 3600) // 60)
            ss = int(sec % 60)
            ms = int(round((sec - int(sec)) * 1000))
            return f"{hh:02d}:{mm:02d}:{ss:02d},{ms:03d}"

        srt_lines.append(f"{i}\n{ts(start)} --> {ts(end)}\n{text}\n")
    with open(out_srt, "w", encoding="utf-8") as fh:
        fh.write("\n".join(srt_lines))


def main():
    out_dir = sys.argv[1] if len(sys.argv) > 1 else "/tmp/nt-social-assets"
    os.makedirs(out_dir, exist_ok=True)

    s01_dir = os.path.join(out_dir, "S01-diary")
    s02_dir = os.path.join(out_dir, "S02-video")
    s03_dir = os.path.join(out_dir, "S03-carousel")
    for d in (s01_dir, s02_dir, s03_dir):
        os.makedirs(d, exist_ok=True)

    s01(1080, 1350, os.path.join(s01_dir, "NT_launch_S01_diary_1080x1350_v1.png"))
    s01(1080, 1080, os.path.join(s01_dir, "NT_launch_S01_diary_1080x1080_v1.png"))
    for i in range(1, 7):
        s03_slide(i, os.path.join(s03_dir, f"NT_launch_S03_slide-{i:02d}_1080x1350_v1.png"))

    frames = os.path.join(out_dir, "_frames")
    s02_video(
        frames,
        os.path.join(s02_dir, "NT_launch_S02_vertical_1080x1920_v1.mp4"),
        os.path.join(s02_dir, "NT_launch_S02_captions.srt"),
    )
    shutil.rmtree(frames, ignore_errors=True)
    print("built:", out_dir)


if __name__ == "__main__":
    main()
