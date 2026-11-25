# NutriTrack — Quy ước UTM & kiểm tra link cho social (NHÁP NỘI BỘ)

> Tài liệu bàn giao cho Frontend/SEO và người đăng bài. **Chưa có link thật, chưa đăng.**
> Mục tiêu: mỗi bài social có một link đo được, không trùng nhau, không lộ dữ liệu cá nhân.

## 1. Quy ước tham số

Chỉ dùng 4 tham số, viết thường, không dấu, không khoảng trắng:

| Tham số | Giá trị | Ghi chú |
|---|---|---|
| `utm_source` | `facebook`, `instagram`, `tiktok`, `threads`, `zalo` | Nền tảng, không phải tên người đăng |
| `utm_medium` | `social` | Cố định cho mọi bài organic |
| `utm_campaign` | `launch` | Đổi khi có đợt mới, ví dụ `beta`, `feature-report` |
| `utm_content` | mã bài, ví dụ `S-01`, `S-03-carousel`, `bio` | Duy nhất trong cùng một campaign |

Không dùng `utm_term` cho bài organic (chỉ dùng khi chạy quảng cáo có từ khóa).
Không đặt email, số điện thoại, tên người dùng hoặc nội dung bình luận vào UTM.

## 2. Link đích

Trang đích do Frontend/SEO cung cấp. Social không tự đoán domain.

- Base URL: `{{BASE_URL}}` — điền domain thật trước khi đăng (ví dụ môi trường staging hoặc tên miền chính thức).
- Trang đích mặc định: trang chủ/landing có CTA đăng ký.
- Trang đích thay thế khi đã có: trang giới thiệu tính năng hoặc bài blog tương ứng.
- Mọi link phải mở được trên mobile, không qua trung gian rút gọn nếu chưa kiểm tra.

## 3. Bản đồ link theo lịch 2 tuần

| Mã | Kênh | `utm_source` | `utm_content` | Link đầy đủ (điền `BASE_URL`) |
|---|---|---|---|---|
| S-01 | FB Page | `facebook` | `S-01` | `{{BASE_URL}}/?utm_source=facebook&utm_medium=social&utm_campaign=launch&utm_content=S-01` |
| S-02 | TikTok/Reels | `tiktok` | `S-02` | `{{BASE_URL}}/?utm_source=tiktok&utm_medium=social&utm_campaign=launch&utm_content=S-02` |
| S-03 | IG Carousel | `instagram` | `S-03-carousel` | `{{BASE_URL}}/?utm_source=instagram&utm_medium=social&utm_campaign=launch&utm_content=S-03-carousel` |
| S-04 | Threads | `threads` | `S-04` | Không gắn link trong bài; chỉ dùng khi trả lời có dẫn link |
| S-05 | FB Group | `facebook` | `S-05-group` | `{{BASE_URL}}/?utm_source=facebook&utm_medium=social&utm_campaign=launch&utm_content=S-05-group` |
| S-06 | IG Story | `instagram` | `S-06-story` | `{{BASE_URL}}/?utm_source=instagram&utm_medium=social&utm_campaign=launch&utm_content=S-06-story` |
| S-07 | FB Page | `facebook` | `S-07` | `{{BASE_URL}}/?utm_source=facebook&utm_medium=social&utm_campaign=launch&utm_content=S-07` |
| S-08 | TikTok/Reels | `tiktok` | `S-08` | `{{BASE_URL}}/?utm_source=tiktok&utm_medium=social&utm_campaign=launch&utm_content=S-08` |
| S-09 | IG Carousel | `instagram` | `S-09-carousel` | `{{BASE_URL}}/?utm_source=instagram&utm_medium=social&utm_campaign=launch&utm_content=S-09-carousel` |
| S-10 | Zalo OA | `zalo` | `S-10` | `{{BASE_URL}}/?utm_source=zalo&utm_medium=social&utm_campaign=launch&utm_content=S-10` |
| S-11 | FB Page | `facebook` | `S-11` | `{{BASE_URL}}/?utm_source=facebook&utm_medium=social&utm_campaign=launch&utm_content=S-11` |
| S-12 | Threads | `threads` | `S-12` | `{{BASE_URL}}/faq?utm_source=threads&utm_medium=social&utm_campaign=launch&utm_content=S-12` (nếu FAQ đã có; chưa có thì dẫn trang chủ) |
| Bio | TikTok/IG | theo kênh | `bio` | `{{BASE_URL}}/?utm_source=tiktok&utm_medium=social&utm_campaign=launch&utm_content=bio` |

**Lưu ý:**

- Link trong bio chỉ có một; nếu cần đo riêng từng kênh, dùng link khác nhau cho TikTok và Instagram.
- Không đổi `utm_content` sau khi đã đăng; nếu đổi nội dung, tạo mã mới (ví dụ `S-03-carousel-v2`).
- Nếu nền tảng tự thêm tham số, giữ nguyên tham số gốc; không sửa tay trên bài đã đăng.

## 4. Kiểm tra trước khi đăng (làm trên điện thoại thật)

- [ ] Link mở đúng trang đích, không 404, không chuyển hướng vòng.
- [ ] Trang đích hiển thị CTA đăng ký trong 1 màn hình đầu trên mobile.
- [ ] UTM hiển thị đúng trong URL sau khi mở (không bị nền tảng cắt).
- [ ] Không có tham số thừa, không có dấu tiếng Việt, không có khoảng trắng.
- [ ] Link trong bio và link trong bài không trùng mã nếu muốn tách số liệu.
- [ ] Đã chụp ảnh màn hình trang đích làm bằng chứng nội bộ (không đăng kèm).
- [ ] Người duyệt đã thấy đúng link sẽ đăng, không chỉ thấy chữ.

## 5. Cách đọc số liệu tuần đầu

- So sánh **cùng một chỉ số** giữa các bài: click theo `utm_content`, không cộng dồn nếu chưa khử trùng.
- Không suy ra số người đăng ký từ chênh lệch tổng truy cập; chỉ đếm khi có bước đăng ký gắn được với UTM.
- Nếu chưa có công cụ analytics, ghi nhận thủ công số click từ Insights từng nền tảng và ghi rõ "số liệu nền tảng".
- Không đặt mục tiêu tăng trưởng bằng số khi chưa có baseline 2–4 tuần.

## 6. Việc cần Frontend/SEO xác nhận

1. `BASE_URL` chính thức và việc giữ nguyên tham số UTM qua các bước đăng ký.
2. Trang đích nào nhận traffic launch (trang chủ hay landing riêng).
3. Có sẵn analytics để đọc `utm_content` chưa; nếu chưa, câu trả lời là "chưa" để Social không báo cáo sai.
4. Thời điểm trang đích sẵn sàng trên mobile — trước ngày đăng bài đầu tiên.
