# NutriTrack — Brief sản xuất 3 asset ra mắt (NHÁP NỘI BỘ)

> **Trạng thái: chưa duyệt, chưa sản xuất, chưa đăng.**
> Tài liệu này biến 3 asset trong `posts-launch.md` thành brief đủ để designer/editor làm ngay,
> không phải tự diễn giải lại nội dung. Mọi câu chữ trên asset lấy **nguyên văn** từ
> `posts-launch.md`; không thêm số liệu, không thêm cam kết.
>
> Chỉ bắt đầu sản xuất khi có xác nhận cho các mục liên quan ở `approval-packet.md`.
> Asset làm xong vẫn là **nháp chờ duyệt**, không phải bản được đăng.

## Biến thể an toàn (dùng khi F2/F3/S2/S5 chưa chốt)

`claims-register.md` đánh 🔴 cho câu so sánh đối thủ (CR-02/CR-03), "ba thao tác"/"3 bước"
(CR-04/CR-05), câu giá (CR-18) và câu độ tuổi (CR-19). Brief này **không** được dùng nguyên văn
các câu đó khi chưa có quyết định. Dùng đúng các câu thay thế dưới đây, và giữ nguyên phần còn lại:

| Vị trí | Câu gốc trong `posts-launch.md` (đang 🔴) | Câu dùng thay (chưa cần duyệt thêm) |
|---|---|---|
| Video 0–3 s | "Tại sao app đếm calo nước ngoài không có phở?" | "Vì sao tìm phở trong app bạn đang dùng lại khó?" |
| Video 16–23 s | "Ba thao tác. Xong bữa trưa." | "Vài thao tác. Xong bữa trưa." |
| Lời thoại | "Ba thao tác là xong bữa trưa." | "Vài thao tác là xong bữa trưa." |
| CTA cuối | "Dùng thử miễn phí trong giai đoạn MVP" | "Tìm hiểu NutriTrack" |
| Disclaimer độ tuổi | "…từ 16 tuổi…" | **Không đưa lên asset** cho tới khi Q1 chốt (F1) |

Không thay các câu này bằng một biến thể tự viết khác. Nếu CMO chốt F2/F3 theo hướng khác, sửa
bảng này trước rồi mới sửa asset — không sửa trực tiếp trong file thiết kế.

## 0. Điều kiện chung trước khi mở file thiết kế

| Điều kiện | Vì sao | Nếu chưa có |
|---|---|---|
| S1 chốt tên + tagline | Tên/logo xuất hiện trên cả 3 asset | Làm bố cục, để vùng logo trống, chưa đóng gói |
| S5 chốt disclaimer | Chữ disclaimer nằm trong ảnh/video/slide | Dùng nguyên câu nháp, đánh dấu `[chờ S5]` |
| S2 chốt câu giá | Chỉ ảnh hưởng CTA cuối video/slide 5 | Bỏ chữ "miễn phí", dùng "Tìm hiểu NutriTrack" |
| C4 chốt nguồn số liệu | Ảnh/video chụp màn hình có thể lộ calo từng món | Xem quy tắc che số ở §1.3 |
| Có tài khoản demo | Không dùng dữ liệu người thật | Tạo tài khoản demo riêng, chỉ nhập món mẫu |

**Không dùng** ảnh trong `docs/design/nutritrack/png/` làm ảnh đăng cuối: đó là mockup có số liệu
minh họa, không phải ảnh sản phẩm thật. Chỉ dùng để tham chiếu màu, font, khoảng cách.

## 1. Quy tắc dùng dữ liệu trên asset

### 1.1 Dữ liệu mẫu được phép
- Tên món Việt thông dụng: phở bò, bún chả, cơm tấm, bánh mì trứng, canh rau, trái cây.
- Khẩu phần theo cách nói quen thuộc: `1 bát`, `1 tô`, `1 suất`, `1 ly`.
- Ngày giờ trong ảnh: một ngày bất kỳ trong tuần trước, không dùng ngày thật của lần chụp nếu
  không cần.

### 1.2 Dữ liệu tuyệt đối không lên asset
- Tên, email, số điện thoại, ảnh đại diện, cân nặng, chiều cao, tuổi, mục tiêu của người thật.
- Thông báo hệ thống, mã lỗi nội bộ, URL staging, tên tài khoản nội bộ, token.
- Bất kỳ con số người dùng, lượt tải, rating, đánh giá nào.

### 1.3 Quy tắc riêng cho calo hiển thị trên màn hình
Khi C4 chưa duyệt, **không để lộ calo từng món** trong ảnh/video. Chọn một trong ba cách, theo thứ tự
ưu tiên:

1. Chụp màn hình ở trạng thái không hiển thị cột/số calo (danh sách tên món + khẩu phần).
2. Che số calo từng món bằng khối màu nền, **không che bằng blur** dễ trông như ảnh chỉnh sửa.
3. Chỉ dùng tổng quan không có số (ví dụ trạng thái trống, hoặc màn hình chọn món chưa chọn gì).

Tổng calo trong ngày (nếu buộc phải hiện) phải là số của **tài khoản demo**, và ghi chú rõ trong
file bàn giao: "số minh họa, không phải dữ liệu người dùng". Không dùng con số đó trong caption.

## 2. Asset A — Ảnh nhật ký bữa ăn (S-01, Facebook Page)

**Mục đích:** cho người xem thấy ngay "món Việt + khẩu phần bát/tô" trông như thế nào, không cần đọc hết caption.

| Hạng mục | Yêu cầu |
|---|---|
| Kích thước | `1080 × 1350` (4:5) là bản chính; xuất thêm `1080 × 1080` cho feed vuông |
| Định dạng | PNG cho ảnh chụp màn hình; JPG chất lượng ≥ 90 nếu có nền ảnh |
| Nội dung | Ảnh chụp màn hình nhật ký một ngày, 3–4 bữa, có ít nhất 2 món Việt quen thuộc |
| Bo góc / khung | Giữ nguyên UI, không bẻ cong, không ghép vào khung điện thoại giả có tai thỏ sai tỉ lệ |
| Vùng an toàn | Chừa 80 px trên/dưới nếu đăng Story; bản feed không đặt chữ sát mép |
| Chữ thêm trên ảnh | Tối đa 1 dòng hook, dùng đúng câu: `Ăn gì, biết ngay.` — không thêm badge "hot", "miễn phí" |
| Logo | Góc dưới trái, cao 48–56 px, chỉ đặt sau khi S1 chốt |
| Màu nền khi ghép | `--bg` `#F6F8F5`; không dùng gradient tự phát minh |

**Alt text (dùng nguyên):**
> Ảnh màn hình NutriTrack hiển thị nhật ký một ngày với các bữa ăn Việt và vòng tròn calo còn lại.

Nếu đã che calo từng món, sửa alt text cho khớp thực tế:
> Ảnh màn hình NutriTrack hiển thị nhật ký một ngày với các món Việt quen thuộc và khẩu phần theo bát, tô, suất.

**Không làm:** ảnh trước–sau, ảnh người cầm điện thoại có mặt thật, ảnh stock người tập thể dục
ghép cạnh app, ảnh cân điện tử.

## 3. Asset B — Video dọc 25–30 giây (S-02, TikTok/Reels/Shorts)

**Mục đích:** nêu vấn đề "tìm phở trong app bạn đang dùng thật khó" và chỉ ra cách NutriTrack xử lý,
trong một lần xem không cần bật tiếng.

### 3.1 Thông số kỹ thuật
| Hạng mục | Yêu cầu |
|---|---|
| Khung hình | `1080 × 1920`, 9:16, 30 fps |
| Thời lượng | 25–30 s, không quá 30 s |
| Định dạng xuất | MP4 (H.264), audio AAC 128 kbps trở lên |
| Phụ đề | Toàn bộ lời thoại, chữ ≥ 42 px ở 1080p, tương phản ≥ 4.5:1, không đặt trong 2 vùng UI |
| Vùng an toàn | Trên 220 px và dưới 420 px có thể bị UI nền tảng che; chữ chính nằm trong khoảng giữa |
| Nhạc | Chỉ dùng nhạc có giấy phép thương mại rõ ràng, hoặc không nhạc. Ghi nguồn vào file bàn giao |
| Logo | Chỉ ở 3 giây cuối, không che phụ đề |

### 3.2 Dòng thời gian (giữ đúng thứ tự, không thêm cảnh)
| Thời gian | Hình ảnh | Chữ trên màn hình / lời thoại |
|---|---|---|
| 0–3 s | Cận tô phở bốc khói | "Vì sao tìm phở trong app bạn đang dùng lại khó?" *(thay cho câu so sánh đối thủ — xem bảng biến thể an toàn)* |
| 3–9 s | Mở app khác, gõ "pho", không ra kết quả (che logo app đó) | "Bạn phải tự tạo món. Tự đoán khẩu phần. Rồi bỏ." |
| 9–16 s | Chuyển sang NutriTrack, gõ "phở", chọn "1 tô" | "Món Việt. Khẩu phần kiểu Việt: bát, tô, suất." |
| 16–23 s | Bấm lưu bữa, vòng calo cập nhật | "Vài thao tác. Xong bữa trưa." |
| 23–28 s | Màn hình kết thúc có tên sản phẩm | "NutriTrack — ăn gì, biết ngay. Link ở bio." |

**Ghi chú khi quay màn hình:**
- Dùng tài khoản demo, tắt thông báo, bật chế độ không làm phiền, xoá thanh trạng thái nếu có tên thiết bị.
- Quay ở tốc độ 1x; nếu cần tua nhanh thì chỉ tua phần chờ, không tua phần chọn món.
- Không quay lại màn hình đăng nhập, màn hình nhập cân nặng, hay bất kỳ ô nào có dữ liệu thật.
- Nếu chưa có bản build để quay: dùng ảnh tĩnh + chuyển động nhẹ đúng như ghi chú trong
  `posts-launch.md` §4; **không** dựng giả lập sản phẩm trông như thật.

### 3.3 Lời thoại (đọc ~70–80 từ, khớp 25–30 s)
> Bạn thử đếm calo một tô phở bằng app bạn đang dùng chưa? Gõ "pho" — không có. Bạn phải tự tạo món,
> tự đoán khẩu phần, rồi vài hôm là bỏ. NutriTrack làm khác: có món Việt, chọn khẩu phần kiểu
> một bát, một tô, một suất. Vài thao tác là xong bữa trưa. Ăn gì, biết ngay.

Không thêm câu "chính xác", "chuẩn", "nhanh nhất", "30 giây" vào lời thoại. Không đọc con số
thao tác ("ba"/"3") cho tới khi có biên bản usability test (F2).

**Caption:** lấy nguyên văn ở `posts-launch.md` §4, kèm disclaimer ngắn.

## 4. Asset C — Carousel 6 slide (S-03, Instagram)

**Mục đích:** giải thích calo là ước tính, giảm áp lực con số. Đây là bài "hiểu con số, không ám ảnh".

| Hạng mục | Yêu cầu |
|---|---|
| Kích thước | `1080 × 1350` cho cả 6 slide (cùng tỉ lệ để không bị cắt khi vuốt) |
| Số slide | Đúng 6, theo thứ tự dưới đây; không gộp, không thêm slide bán hàng |
| Font | Be Vietnam Pro (đủ dấu tiếng Việt); tiêu đề ≥ 64 px, thân ≥ 40 px, disclaimer ≥ 28 px |
| Màu | Nền `#F6F8F5` hoặc `#FFFFFF`, chữ `#17211B`, nhấn `#0B6E4F`; không dùng đỏ để nói về calo |
| Tương phản | Chữ/nền ≥ 4.5:1; chữ disclaimer không dùng xám nhạt dưới 4.5:1 |
| Logo | Slide 1 và slide 6, cùng vị trí |
| Vùng an toàn | Cách mép 72 px; không đặt chữ dưới 120 px tính từ đáy (thanh vuốt của IG) |

### Nội dung từng slide (nguyên văn từ `posts-launch.md` §3)

| Slide | Chữ trên slide | Ghi chú thiết kế |
|---|---|---|
| 1 | `Calo bạn tính được` / `là một ước tính.` / `Và điều đó hoàn toàn ổn.` | Hook lớn nhất bộ; không thêm số |
| 2 | `Cùng một tô phở, mỗi quán một khác.` / `Thịt nhiều hay ít, nước dùng bao nhiêu, có thêm dầu mỡ hay không —` / `tất cả đều đổi con số.` | Có thể dùng ảnh tô phở chụp thật |
| 3 | `Vậy app tính để làm gì?` / `Để bạn có một điểm tham chiếu.` / `Biết mình đang ăn quanh mức nào, thay vì đoán mò.` | Tránh vẽ biểu đồ có số |
| 4 | `Đừng dùng con số để tự trách.` / `Dùng nó để điều chỉnh:` / `bữa sau bớt một chút, ngày mai cân bằng lại.` | Không minh họa người buồn/vui theo cân nặng |
| 5 | `NutriTrack — đếm calo món Việt,` / `ghi bữa trong vài thao tác.` / `[Dùng thử — link ở bio]` | CTA chờ S2; nếu chưa duyệt dùng "Tìm hiểu NutriTrack — link ở bio" |
| 6 | `Số liệu mang tính tham khảo, có thể sai lệch theo khẩu phần, nguyên liệu và cách chế biến.` / `Không thay thế tư vấn y tế.` | Chữ nhỏ nhưng **không nhỏ hơn 28 px**, tương phản đạt chuẩn |

**Alt text cho từng slide** (điền khi xuất file, không để trống):
1. `Slide 1: Calo bạn tính được là một ước tính, và điều đó hoàn toàn ổn.`
2. `Slide 2: Cùng một tô phở, mỗi quán một khác, nên con số cũng khác.`
3. `Slide 3: App tính calo để làm điểm tham chiếu, không phải để đoán mò.`
4. `Slide 4: Đừng dùng con số để tự trách; dùng nó để điều chỉnh bữa sau.`
5. `Slide 5: NutriTrack — đếm calo món Việt, ghi bữa trong vài thao tác.`
6. `Slide 6: Số liệu mang tính tham khảo, không thay thế tư vấn y tế.`

**Không làm:** slide before/after, ảnh số đo cơ thể, biểu đồ giảm cân, số calo cụ thể của món,
câu "đốt cháy", "detox", "thần tốc".

## 5. Đặt tên file & bàn giao

Cấu trúc thư mục đề xuất (chưa tạo trong repo để tránh file nặng):

```text
assets/social/
  S01-diary/
    NT_launch_S01_diary_1080x1350_v1.png
    NT_launch_S01_diary_1080x1080_v1.png
    NT_launch_S01_source.(psd|fig|png)
    NOTES.md
  S02-video/
    NT_launch_S02_vertical_1080x1920_v1.mp4
    NT_launch_S02_captions.srt
    NT_launch_S02_source.(prproj|capcut|aep)
    NOTES.md
  S03-carousel/
    NT_launch_S03_slide-01_1080x1350_v1.png
    ...
    NT_launch_S03_slide-06_1080x1350_v1.png
    NT_launch_S03_source.(psd|fig)
    NOTES.md
```

Quy ước:
- `v1`, `v2`… tăng khi có sửa nội dung; không ghi đè file đã gửi duyệt.
- `NOTES.md` mỗi asset ghi: ngày làm, người làm, tài khoản demo dùng, nhạc/nguồn ảnh, các mục S còn
  chờ, và ảnh chụp màn hình trang đích nếu có link.
- Không commit file nguồn nặng vào git nếu chưa thống nhất; đính kèm vào task/issue khi bàn giao.

## 6. Checklist QA trước khi gửi duyệt

- [ ] Đúng kích thước, đúng số slide/số giây, không bị nền tảng cắt chữ.
- [ ] Không có dữ liệu cá nhân, không có token, không có URL nội bộ.
- [ ] Không có calo từng món chưa duyệt (C4); nếu có số, đã ghi rõ là dữ liệu demo.
- [ ] Không có testimonial, số người dùng, rating, giải thưởng.
- [ ] Không hứa tính năng ngoài MVP (barcode, nhận diện ảnh, meal plan, wearable, app native).
- [ ] Disclaimer đúng nguyên văn, đủ lớn để đọc trên điện thoại.
- [ ] Tên/tagline khớp S1; câu giá khớp S2; nếu chưa chốt thì đã dùng phương án thay thế.
- [ ] Alt text đã điền cho ảnh và từng slide.
- [ ] Đã xem lại trên màn hình điện thoại thật, không chỉ trên desktop.
- [ ] File gửi duyệt kèm `NOTES.md` và không ghi đè bản trước.

## 7. Việc còn chặn (ghi rõ để không ai tưởng đã xong)

| Việc | Ai gỡ | Ảnh hưởng asset |
|---|---|---|
| Duyệt S1 tên/tagline | CMO + Board | Logo, slide 5, 3 giây cuối video |
| Duyệt S2 câu giá | CMO + Product | CTA slide 5, caption S-01 |
| Duyệt S5 disclaimer | Legal/CMO | Slide 6, disclaimer caption, chữ cuối video |
| Duyệt C4 nguồn calo | Product/Data | Việc có được hiện số calo trên ảnh/video hay không |
| Có tài khoản demo | Product/Engineering | Toàn bộ ảnh chụp màn hình và screen-record |
| `BASE_URL` + link UTM | Frontend/SEO | Link ở bio, caption, chữ cuối video (không nằm trong file ảnh) |

Không có mục nào ở trên được tự coi là đã duyệt. Khi một mục được chốt, ghi vào bảng duyệt của
`approval-packet.md` rồi mới sửa asset.
