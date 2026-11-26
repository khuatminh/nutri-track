# Manifest 3 asset ra mắt — v1 (05/11/2026)

> **Trạng thái: đã sản xuất bản nháp v1, chưa được duyệt public, chưa đăng.**
> Các file trong bảng là bản dựng có thể tái lập bằng `tools/build-launch-assets.py`;
> hiện chưa có file đính kèm trên task QLD-66.
> Mọi câu chữ lấy từ `final-copy.md`, đã đối chiếu `claims-register.md`.

## 1. Danh sách file

| Mã | File | Kích thước | Dung lượng | SHA-256 |
|---|---|---|---|---|
| S-01 | `S01-diary/NT_launch_S01_diary_1080x1350_v1.png` | 1080×1350 | 84 KB | `e23e903bca957a53b899ece7073cf7e70dc3328892859eba093d73bf10230276` |
| S-01 | `S01-diary/NT_launch_S01_diary_1080x1080_v1.png` | 1080×1080 | 74 KB | `4ff8d961aa964108111ff1ce8ecf743d60758b49df096c8f832565201eace4bb` |
| S-02 | `S02-video/NT_launch_S02_vertical_1080x1920_v1.mp4` | 1080×1920, 28 s, 30 fps, H.264 | 293 KB | `2e251f2a417ec9b86cac037a6443e7fa28859b1d09653fdbaab597353e6831a5` |
| S-02 | `S02-video/NT_launch_S02_captions.srt` | 5 mốc thời gian | 438 B | `f8bb0eccc63f1ac509bd60e5485dc723cd21bcf59ab699a3f8f56eb97b4b393b` |
| S-03 | `S03-carousel/NT_launch_S03_slide-01_1080x1350_v1.png` | 1080×1350 | 46 KB | `90c3088a93acb01c3dd8f787d63572caf8f151b0adcd3cb34ec1a0c246db4aac` |
| S-03 | `S03-carousel/NT_launch_S03_slide-02_1080x1350_v1.png` | 1080×1350 | 64 KB | `5a31d66eab393d5b74d39e5743552acfec264792c5f5bb14e9b7d25c6a635a5f` |
| S-03 | `S03-carousel/NT_launch_S03_slide-03_1080x1350_v1.png` | 1080×1350 | 56 KB | `3a2a733f33ab598d6d2e13a335079494414f4d992a117f466edd337d97268f17` |
| S-03 | `S03-carousel/NT_launch_S03_slide-04_1080x1350_v1.png` | 1080×1350 | 56 KB | `2f4372f1e98419bf2b025e7e2b079b8b3d9971f18a3b40db756f2a029a3e12f0` |
| S-03 | `S03-carousel/NT_launch_S03_slide-05_1080x1350_v1.png` | 1080×1350 | 49 KB | `286a7f90ca1176ec1a873d611d6e667a54bcf29195ea62b5f2cf1574e9e07250` |
| S-03 | `S03-carousel/NT_launch_S03_slide-06_1080x1350_v1.png` | 1080×1350 | 69 KB | `85858493b310f7c3ee5e8d86a6034350ee4eb6448dbb402f1f0ba12c91acfd01` |

Tái lập:

```bash
python3 docs/marketing/social/tools/build-launch-assets.py /tmp/nt-social-assets
```

## 2. Nguồn và giấy phép

| Hạng mục | Dùng gì | Giấy phép / ghi chú |
|---|---|---|
| Font | Be Vietnam Pro (Regular/Medium/SemiBold/Bold/ExtraBold) | SIL Open Font License; đã cài trên máy dựng |
| Hình minh hoạ | Hình bát/chén vẽ bằng code (PIL) | Nội bộ, không dùng ảnh stock |
| Ảnh món ăn | **Không dùng** | Không có ảnh có giấy phép; tránh ảnh stock gây hiểu nhầm |
| Nhạc | **Không có** | Brief cho phép "không nhạc"; tránh rủi ro bản quyền |
| Voiceover | **Không có** | Video đọc bằng phụ đề; có thể bổ sung sau khi có bản thu duyệt |

## 3. Alt text

### S-01
`Ảnh minh hoạ nhật ký một ngày với các món Việt quen thuộc và khẩu phần theo bát, tô, suất. Dữ liệu minh hoạ, không phải tài khoản người thật.`

### S-02
`Video dọc 28 giây: câu hỏi vì sao tìm phở trong app đang dùng lại khó, ba vấn đề khi ghi bữa, rồi giới thiệu NutriTrack với khẩu phần bát/tô/suất.`

### S-03
1. `Slide 1: Calo bạn tính được là một ước tính, và điều đó hoàn toàn ổn.`
2. `Slide 2: Cùng một tô phở, mỗi quán một khác, nên con số cũng khác.`
3. `Slide 3: App tính calo để làm điểm tham chiếu, không phải để đoán mò.`
4. `Slide 4: Đừng dùng con số để tự trách; dùng nó để điều chỉnh bữa sau.`
5. `Slide 5: NutriTrack — đếm calo món Việt, ghi bữa trong vài thao tác. Dùng thử miễn phí trong giai đoạn MVP.`
6. `Slide 6: Số liệu mang tính tham khảo, không thay thế tư vấn y tế.`

## 4. Kiểm tra QA

| # | Mục | Kết quả |
|---|---|---|
| 1 | Đúng kích thước, đúng số slide/số giây | ✅ 1080×1350, 1080×1080, 1080×1920/28 s/30 fps, 6 slide |
| 2 | Không có tên/email/cân nặng/ảnh người thật | ✅ không có |
| 3 | Không có calo từng món (C4 chưa duyệt) | ✅ không có số calo nào |
| 4 | Không có số món, số người dùng, rating, giải thưởng | ✅ không có |
| 5 | Không hứa tính năng ngoài MVP | ✅ không có barcode/AI ảnh/meal plan/wearable/native |
| 6 | Disclaimer đúng nguyên văn | ✅ S-01/S-02 câu ngắn; S-03 slide 6 câu dài; video frame cuối câu ngắn |
| 7 | Tên/tagline khớp S1; giá khớp S2 | ✅ "NutriTrack", "Ăn gì, biết ngay.", "miễn phí trong giai đoạn MVP" |
| 8 | Không nêu tuổi | ✅ không có "16/18/13" hay câu tuổi |
| 9 | Chữ an toàn trên mobile | ✅ tiêu đề 64–132 px; phụ đề 44 px; disclaimer 26–28 px |
| 10 | Không có URL nội bộ/token | ✅ không có |
| 11 | Alt text đã điền | ✅ mục 3 |
| 12 | Đã xem trên điện thoại thật | ❌ chưa — cần người duyệt xem trên máy thật trước khi đăng |

## 5. Ghi chú sản xuất

- **S-01 không phải ảnh chụp màn hình sản phẩm.** Chưa có tài khoản demo, nên bản này là
  **minh hoạ bố cục** với dữ liệu mẫu (bánh mì trứng, phở bò, trái cây, cơm tấm; 1 ổ/1 tô/1 đĩa/
  1 suất). Trên ảnh có dòng "Dữ liệu minh hoạ cho bản nháp · chưa phải ảnh sản phẩm".
  Khi có tài khoản demo, thay bằng ảnh thật, bỏ dòng này, giữ nguyên hook + disclaimer.
- **S-02 không có screen-record sản phẩm.** Chưa có bản build + tài khoản demo; video dùng cảnh
  chữ động, không dựng giả lập UI. Khi có bản build, thay cảnh 3–4 bằng screen-record thật.
- **Không có nhạc/voiceover** để tránh rủi ro bản quyền và chưa có bản thu được duyệt. Video có
  phụ đề đầy đủ, xem được khi tắt tiếng.
- **S-03 slide 5** dùng CTA đã duyệt S2; chưa có link thật trong ảnh (link nằm ở bio/caption).

## 6. Việc còn chặn

| Việc | Ai gỡ | Ảnh hưởng |
|---|---|---|
| Board duyệt public gói cụ thể | Board | Không được đăng bất kỳ asset nào |
| S6: người giữ tài khoản/đăng/trực 24h/dự phòng | CMO | Không mở kênh |
| Trang đích public + UTM đọc được | Frontend/SEO | Không gắn link/bio |
| Tài khoản demo | Product/Engineering | S-01/S-02 chỉ là bản minh hoạ |
| C4 nguồn calo từng món | Product/Data | Tiếp tục không hiện số calo |
| Xem lại trên điện thoại thật | Người duyệt | Chưa đạt QA mục 12 |
