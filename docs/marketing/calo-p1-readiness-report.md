# `/calo/[slug]` — Kiểm tra sẵn sàng dữ liệu trước khi publish (P1)

> **Task:** [QLD-50](/QLD/issues/QLD-50) · **Người lập:** SEO & Growth · **Ngày:** 05/11/2026
> **Bản dữ liệu đo:** `feat/nutritrack-mvp` @ `e3f57e6` (16 file `prisma/seed/data/foods.vi.*.json`, 289 món)
> **Công cụ:** `docs/marketing/tools/check-calo-seo-ready.py` · **Kết quả thô:** `calo-seo-readiness.csv`
> **Trạng thái:** chỉ đọc seed, không sửa số liệu, không gọi DB, không publish gì.

---

## 1. Kết luận trong 3 dòng

1. **Dữ liệu render được, không có món nào bị chặn.** 70/70 món `confidence = high` có slug hợp lệ, đủ khẩu phần và dinh dưỡng để dựng trang; title 29–51 ký tự, description 83–107 ký tự — không trang nào bị cắt.
2. **Nhưng 70 trang đó gần như không chứa từ khoá đầu phễu.** 19 trang là trái cây, 11 là đồ uống; **1 trang món nước, 0 trang cơm & xôi, 0 trang món cuốn/gỏi**. Trong 30 URL ứng viên, chỉ **12** nằm trong tập publish; **18/18 món lô A vẫn `medium`**.
3. **Rào cản duy nhất để P1 chạy là quyết định, không phải code/dữ liệu:** D1 (cho phép route public) và D2 (license nguồn). Thêm một quyết định kỹ thuật nhỏ: cách xử lý "3 món cùng nhóm" ở 9 món thuộc nhóm có <4 món publish.

---

## 2. Kết quả kiểm tra (70 món `high`)

```
Dữ liệu: 16 file · 289 món
Tập publish: 70 món (confidence=high)
Kết quả: 61 ok · 9 cảnh báo · 0 CHẶN
Title: 29–51 ký tự · Description: 83–107 ký tự
```

| Hạng mục | Kết quả | Ý nghĩa |
|---|---|---|
| Slug hợp lệ + không trùng | 70/70 | URL `/calo/[slug]` dựng được ngay |
| Đủ 7 chỉ số dinh dưỡng | 70/70 | Không phải hiển thị "—" trên 70 trang |
| Khẩu phần mặc định + grams | 70/70 | Câu trả lời "1 … có … kcal" luôn dựng được |
| Title ≤60 ký tự (gồm `· NutriTrack`) | 70/70, max 51 | Không bị Google cắt |
| Description 70–160 ký tự | 70/70, 83–107 | Đủ ngữ cảnh, không bị cắt |
| Lệch kcal vs Atwater >20% | 0 | Không có món nào lộ lỗi đơn vị |
| **Đủ 3 món cùng nhóm để link** | **61/70** | 9 món thuộc nhóm mỏng (xem §3) |

Kiểm tra chéo 30 URL trong `calo-launch-candidates.csv`: 12 URL đã ở tập publish, title/description sinh ra **khớp 100%** với bản nháp (khác duy nhất hậu tố `· NutriTrack` do template thêm vào). 18 URL còn lại đều là món lô A, chưa publish.

### 2.1 Nếu mở thêm `medium` (khi lô A được duyệt)

```
Tập publish: 204 món (high + medium)
Kết quả: 198 ok · 6 cảnh báo · 0 CHẶN
```

Tức là **không có lỗi kỹ thuật nào** khi mở rộng; việc mở hay không thuần tuý là quyết định về độ tin cậy dữ liệu và license. Script chạy lại bằng:

```bash
python3 docs/marketing/tools/check-calo-seo-ready.py \
  --data-dir /path/to/QLDA_PM-seo/prisma/seed/data \
  --confidence high,medium \
  --output docs/marketing/calo-seo-readiness.csv
```

---

## 3. Phát hiện cần quyết định: "3 món cùng nhóm"

Spec §3.3 yêu cầu mỗi trang có **3 món cùng nhóm**. Với tập `high`, yêu cầu này không thoả được ở 9 món vì cả nhóm chỉ có 1–2 món publish:

| Nhóm | Publish / tổng seed | Hệ quả |
|---|---|---|
| Món nước | 1 / 38 | 1 trang, 0 món cùng nhóm |
| Thịt & chế biến | 1 / 30 | 1 trang, 0 món cùng nhóm |
| Cháo & súp | 1 / 9 | 1 trang, 0 món cùng nhóm |
| Cơm & xôi | 2 / 20 | 2 trang, 0 món cùng nhóm |
| Cá & hải sản | 2 / 19 | 2 trang, 0 món cùng nhóm |
| Hạt & ăn vặt | 2 / 5 | 2 trang, 0 món cùng nhóm |
| Canh & lẩu | 0 / 17 | không có trang |
| Món cuốn & gỏi | 0 / 8 | không có trang |
| Tráng miệng | 0 / 10 | không có trang |

**Đề xuất (không tự đổi spec):** hạ yêu cầu thành **"tối đa 3, tối thiểu 1 link cùng nhóm; nếu nhóm <2 món publish thì thay bằng link về hub `/calo`"**. Lý do: 3 related link là tín hiệu crawl phụ, không phải điều kiện index; ép đủ 3 sẽ phải publish món `medium`/`low` chỉ để lấp chỗ — đánh đổi sai. Hub `/calo` đã là đường crawl bắt buộc (§3.8).

Nếu Board muốn giữ nguyên "đủ 3", cách duy nhất là mở `medium` (204 món) sau khi lô A xác thực xong; khi đó cảnh báo này biến mất.

---

## 4. Việc script KHÔNG kiểm tra (giới hạn có chủ đích)

- **License nguồn (D2):** `source` vẫn là một câu chung cho 289 món; script không đánh giá quyền sử dụng.
- **Chất lượng cảm quan / độ chính xác dinh dưỡng:** chỉ bắt lệch Atwater >20%, không thay chuyên gia duyệt số.
- **Render thật của route:** route P1 chưa tồn tại; script kiểm tra dữ liệu đầu vào, không kiểm tra HTML/canonical/JSON-LD.
- **Trùng lặp nội dung giữa các trang:** tên món đều duy nhất (289/289) nên không có nguy cơ trùng title trong tập publish.

---

## 5. Cách dùng lại

```bash
# Mặc định: chỉ high, đúng phạm vi P1
python3 docs/marketing/tools/check-calo-seo-ready.py \
  --data-dir /Users/justminh/Documents/ChatGPT/QLDA_PM-seo/prisma/seed/data

# Sau khi lô A được duyệt
python3 docs/marketing/tools/check-calo-seo-ready.py \
  --data-dir /Users/justminh/Documents/ChatGPT/QLDA_PM-seo/prisma/seed/data \
  --confidence high,medium
```

- Exit `0` = không có lỗi chặn; `1` = có món chặn (in rõ slug + lý do); `2` = lỗi đọc dữ liệu.
- File CSV dùng UTF-8 BOM để mở trực tiếp bằng Excel, có cột `loi_chan` / `canh_bao` để lọc.
- Khi Tech Lead thêm route, chạy lại script trong CI sau bước seed — cùng một cổng chặn cho mọi lần mở rộng.

---

## 6. Cập nhật cần làm ở lượt có scope QLD-50

1. Đính kèm báo cáo này + CSV vào QLD-50 (run hiện tại không gắn issue nên không comment được).
2. Nêu đề xuất §3 với Board/CMO cùng lúc với D1/D2 — không mở thêm quyết định mới, chỉ là cách hiểu "3 món cùng nhóm".
3. Không cần sửa code P0; patch `47c82a4` vẫn độc lập với phát hiện này.
