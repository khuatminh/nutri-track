# Lô A — Quy trình xác thực nguồn 18 món đầu phễu

Trạng thái: **chờ BA/Product thực thi + duyệt**. Người đề xuất: SEO & Growth (05/11/2026).
Liên quan: `docs/marketing/seo-baseline-audit.md` §2.2, §3 P1, §7 rủi ro #2b.
Tệp làm việc: `docs/marketing/lot-a-source-worksheet.csv` (18 dòng, cột trống để điền).

## 1. Vì sao phải làm bước này

Toàn bộ 18 món được tìm kiếm nhiều nhất (phở, bún chả, bánh mì, cơm tấm…) đang có
`confidence = medium` và dùng **một câu `source` chung cho cả 289 món**, không có
URL/trang nguồn riêng. Với nội dung YMYL, public số liệu không có citation theo món
là rủi ro E-E-A-T và rủi ro pháp lý (license nguồn — §7.2 của audit).

Hệ quả đã đo: **không thể vừa “chỉ public dữ liệu `high`” vừa “launch 30 món phổ biến
nhất”**. Bước này là cách duy nhất để mở khoá 18 trang đầu phễu mà không nới tiêu chuẩn.

**Đây không phải việc của SEO tự làm.** SEO cung cấp quy trình, worksheet và script
kiểm tra; BA/Product điền nguồn và duyệt; người có chuyên môn dinh dưỡng ký nội dung.

## 2. Phạm vi

- 18 món lô A (danh sách dưới). Lô B (12 món `high`) **không** cần bước này.
- Mỗi món phải xác thực **hai thứ độc lập**, đừng gộp:
  1. **Thành phần trên 100 g** — kcal, protein, carb, fat (+ fiber/sugar/sodium nếu nguồn có).
  2. **Khối lượng khẩu phần** (`FoodServing.grams`, ví dụ “1 tô = 550 g”) — **không có**
     trong bảng thành phần dinh dưỡng. Đây là giả định của người biên soạn và là nguồn
     sai số lớn nhất của trang (“397 kcal/tô” đúng hay sai phụ thuộc 550 g).
- 7 trường dinh dưỡng hiện đã đủ 289/289 bản ghi (§2.2), nên bước này chỉ **thay số đã
  có bằng số có nguồn**, không bổ sung trường mới.

## 3. Nguồn được chấp nhận

| Mã | Nguồn | Dùng cho | Ghi chú |
|---|---|---|---|
| S1 | Bảng thành phần dinh dưỡng thực phẩm Việt Nam (Viện Dinh dưỡng) | Món Việt nấu chín, ăn như thực tế | Bắt buộc ghi số trang/mục |
| S2 | USDA FoodData Central (FDC) — mục gần nhất | Món có tương đương quốc tế; kiểm tra chéo | Ghi FDC ID, không ghi tên món |
| S2′ | Nhãn dinh dưỡng nhà sản xuất | Món đóng gói (bánh mì công nghiệp, chả lụa) | Chỉ khi S1/S2 không có |
| S3 | Công thức + cân đo của người thử | Khối lượng khẩu phần | Ghi rõ: số mẫu, cân gì, ở đâu |

**Quy tắc độc lập:** S1 và S2 phải khác tổ chức. Hai trang web cùng dẫn một bảng gốc
không tính là hai nguồn. Không dùng blog, app đếm calo khác, hay nội dung do AI sinh.

**Quy tắc khẩu phần:** ưu tiên (a) cân thực tế ≥5 suất ở 2–3 quán phổ biến, ghi trung vị;
(b) khẩu phần chuẩn trong tài liệu dinh dưỡng; (c) công thức định lượng rồi cộng khối
lượng nguyên liệu. Ghi rõ đã dùng cách nào — người đọc cần biết con số đến từ đâu.

## 4. Ngưỡng chấp nhận và cách quyết định

So sánh **giá trị hiện tại trong seed** với từng nguồn, tính lệch %:

```
lech_pct = |hien_tai - nguon| / nguon * 100
```

| Trường | Ngưỡng coi là khớp | Khi vượt ngưỡng |
|---|---|---|
| kcal | ±10% | Lấy **trung vị** của 2 nguồn làm giá trị đề xuất |
| protein / carb / fat | ±15% mỗi trường | Lấy trung vị theo từng trường |
| sodium | ±20% (dao động tự nhiên cao) | Lấy trung vị, ghi chú |
| fiber / sugar | ±20% | Nếu nguồn không có, ghi “nguồn không công bố”, **không** bịa |
| Khối lượng khẩu phần | ±10% | Sửa `FoodServing.grams` theo S3, tính lại kcal/khẩu phần |

**Luật quyết định (điền cột `quyet_dinh`):**

| Giá trị | Nghĩa |
|---|---|
| `giu` | Seed khớp cả 2 nguồn trong ngưỡng → giữ số, chỉ thêm citation |
| `cap_nhat` | Lệch > ngưỡng → đề xuất trung vị, **chờ duyệt** rồi mới sửa seed |
| `khong_public` | Hai nguồn lệch nhau >25% kcal, hoặc không tìm được nguồn thứ hai → giữ `low`, loại khỏi sitemap |

**Ánh xạ `confidence` sau khi duyệt:**

- `high` — có 2 nguồn độc lập + citation đầy đủ + mọi trường trong ngưỡng + khẩu phần có nguồn + người duyệt ký.
- `medium` — thiếu 1 trong các điều kiện trên (ví dụ chỉ có 1 nguồn, hoặc khẩu phần vẫn là ước lượng).
- `low` — `khong_public`.

Không được nâng lên `high` chỉ vì “số trông hợp lý”. Thiếu citation = giữ `medium`.

## 5. Việc phải làm, theo thứ tự

1. **BA/Product** mở `lot-a-source-worksheet.csv`, điền cho từng dòng: `nguon_1_*`, `nguon_2_*` (loại, tham chiếu, kcal, protein, carb, fat). Giữ nguyên các cột `*_hien_tai`.
2. Chạy script kiểm tra (mục 7) → nó tính trung vị, % lệch, và gắn cờ dòng chưa đủ điều kiện.
3. Điền `quyet_dinh`, `confidence_moi`, `ghi_chu` cho từng dòng.
4. **Người có chuyên môn dinh dưỡng** rà 18 dòng, ký `nguoi_duyet` + `ngay_duyet`.
5. **Tech Lead** nhận danh sách `cap_nhat` đã duyệt, sửa seed + thêm citation, chạy lại test dữ liệu.
6. SEO cập nhật `calo-launch-candidates.csv` (cột `do_tin_cay`) và bật các trang đã `high` vào sitemap.

Ước lượng: 18 dòng × ~12 phút tra cứu = **3,5–4 giờ** cho BA/Product, cộng 1 giờ rà soát
chuyên môn. Không chặn lô B (12 trang `high` đã sẵn sàng pilot kỹ thuật).

## 6. Danh sách 18 món và số hiện tại (đơn vị /100 g)

| # | Món | Slug | Khẩu phần | kcal | Protein | Carb | Fat | Sodium (mg) |
|---|---|---|---|---|---|---|---|---|
| 1 | Phở bò tái | `pho-bo-tai` | tô (550 g) | 72 | 5.5 | 8.5 | 1.8 | 260.0 |
| 2 | Phở bò chín | `pho-bo-chin` | tô (550 g) | 75 | 5.8 | 8.5 | 2.0 | 260.0 |
| 3 | Phở gà | `pho-ga` | tô (550 g) | 68 | 5.0 | 8.5 | 1.5 | 250.0 |
| 4 | Bún bò Huế | `bun-bo-hue` | tô (600 g) | 83 | 5.5 | 8.5 | 3.0 | 300.0 |
| 5 | Bún chả | `bun-cha` | suất (450 g) | 140 | 7.5 | 14.0 | 6.0 | 340.0 |
| 6 | Bánh mì thịt | `banh-mi-thit` | ổ (150 g) | 256 | 9.5 | 33.0 | 9.5 | 520.0 |
| 7 | Cơm tấm sườn nướng | `com-tam-suon-nuong` | đĩa (400 g) | 195 | 9.0 | 24.0 | 7.0 | 360.0 |
| 8 | Cơm tấm sườn bì chả | `com-tam-suon-bi-cha` | đĩa (450 g) | 208 | 10.0 | 23.0 | 8.5 | 420.0 |
| 9 | Bánh xèo | `banh-xeo` | cái (200 g) | 227 | 6.5 | 21.0 | 13.0 | 350.0 |
| 10 | Gỏi cuốn | `goi-cuon` | cuốn (70 g) | 96 | 5.5 | 14.0 | 2.0 | 250.0 |
| 11 | Chả giò (nem rán) | `cha-gio-nem-ran` | cái (40 g) | 238 | 8.0 | 20.0 | 14.0 | 420.0 |
| 12 | Xôi xéo | `xoi-xeo` | gói (150 g) | 230 | 5.0 | 38.0 | 6.5 | 180.0 |
| 13 | Bún chả cá | `bun-cha-ca` | tô (550 g) | 76 | 5.5 | 9.0 | 2.0 | 280.0 |
| 14 | Mì Quảng | `mi-quang` | tô (450 g) | 122 | 6.5 | 14.0 | 4.5 | 300.0 |
| 15 | Bánh mì trứng ốp la | `banh-mi-trung-op-la` | ổ (140 g) | 239 | 9.5 | 30.0 | 9.0 | 480.0 |
| 16 | Bánh mì chả lụa | `banh-mi-cha-lua` | ổ (150 g) | 244 | 10.0 | 33.0 | 8.0 | 560.0 |
| 17 | Phở xào bò | `pho-xao-bo` | đĩa (350 g) | 186 | 6.5 | 22.0 | 8.0 | 380.0 |
| 18 | Bánh mì pate | `banh-mi-pate` | ổ (130 g) | 260 | 8.5 | 34.0 | 10.0 | 560.0 |

**Rủi ro cao nhất — khẩu phần, không phải thành phần:** gỏi cuốn (70 g/cuốn), chả giò
(40 g/cái), bánh xèo (200 g/cái), bánh mì (130–150 g/ổ). Bốn nhóm này biến thiên 30–50%
giữa các quán; nếu không cân được thì phải ghi rõ “khẩu phần ước lượng” trên trang.

**Rủi ro thứ hai — món nước:** kcal/100 g của phở phụ thuộc tỉ lệ nước dùng/thịt/bánh.
Nếu S1 và S2 lệch >25% kcal, dùng `khong_public` thay vì chọn bừa một bên.

## 7. Kiểm tra tự động

```bash
python3 docs/marketing/tools/verify-lot-a-sources.py docs/marketing/lot-a-source-worksheet.csv
```

Script kiểm tra: đủ 2 nguồn khác tổ chức, đủ 4 trường số mỗi nguồn, tính trung vị kcal,
tính % lệch kcal/protein/carb/fat, gắn cờ dòng vượt ngưỡng, và từ chối `confidence_moi=high`
khi còn thiếu citation/duyệt. Script **không sửa** file gốc; xuất báo cáo + `*.checked.csv`.

## 8. Việc cần Board/CMO quyết

1. Giao bước này cho BA/Product hay thuê ngoài? (3,5–4 h công, không cần công cụ trả phí)
2. Ai là người có chuyên môn ký duyệt dinh dưỡng (điều kiện E-E-A-T, §7.3)?
3. Nếu license nguồn chưa xong: có chấp nhận public **chỉ lô B 12 món `high`** để pilot
   kỹ thuật, và giữ lô A chờ không? — đây là phương án tôi đề xuất để không chặn toàn bộ launch.
