# Phân công trực bình luận — bản chờ điền (S6)

> **Trạng thái: CHƯA KÍCH HOẠT.** QLD-65 xác nhận chưa mở kênh và chưa chốt người giữ tài khoản,
> người đăng, người trực 24h hay người dự phòng. Bảng dưới đây **không được coi là đã có ca trực**.
> Không kênh nào được mở khi bảng còn ô trống.

## 1. Vai trò

| Vai trò | Tên | Phạm vi | Trạng thái |
|---|---|---|---|
| Người giữ tài khoản công ty | **chưa chốt** | Quyền quản trị FB Page/IG/TikTok/Threads; không dùng tài khoản cá nhân | ❌ |
| Người soạn nội dung | Social Media | Soạn caption, asset, lịch | ✅ |
| Người duyệt nội dung nội bộ | CMO | Duyệt từng bài trước khi đăng | ✅ (QLD-65) |
| Người duyệt public | Board | Duyệt gói public cụ thể | ❌ chưa có |
| Người đăng bài | **chưa chốt** | Đăng bằng tài khoản công ty, đúng lịch | ❌ |
| Người trực bình luận 24h | **chưa chốt** | Trả lời mức A, soạn nháp mức B, báo C | ❌ |
| Người dự phòng ca trực | **chưa chốt** | Thay khi người trực ốm/vắng; lịch cuối tuần | ❌ |
| Người duyệt mức B | CMO | Duyệt câu trả lời chạm giá/dữ liệu/tuổi/số liệu | ✅ (QLD-65) |
| Người nhận mức C | CMO | Sức khỏe/tâm lý, dữ liệu cá nhân, pháp lý, báo chí, khiếu nại | ✅ (QLD-65) |

## 2. Khung kiểm tra đề xuất (chờ người trực xác nhận)

Các mốc dưới đây **không bao phủ trực liên tục 24 giờ**. Cần bổ sung ca và người dự phòng
cho toàn bộ khoảng trống, kể cả cuối tuần, trước khi coi điều kiện mở kênh là đạt.

| Ca | Giờ Việt Nam | Việc |
|---|---|---|
| Sáng | 08:00–12:00 | Kiểm tra bình luận/tin nhắn; trả lời mức A; gom mức B |
| Chiều | 13:30–18:00 | Trả lời tiếp; gửi mức B cho CMO; báo C ngay |
| Tối | 20:00–22:00 | Kiểm tra lần cuối; ghi việc còn chờ |
| Cuối tuần | T7/CN, 1 lần/ngày | Tối thiểu kiểm tra và báo C; không để quá 24h |

Thời hạn: A trong 24h giờ làm việc; B trong 48h; C báo CMO trong cùng ngày. Nếu ca chưa có người,
**không đăng bài** — không dựa vào việc "sẽ có người xem sau".

## 3. Luồng chuyển cấp

```text
Bình luận mới
  ├─ A: câu đã có trong posts-launch.md §8, không số liệu → trả lời ngay
  ├─ B: giá / dữ liệu / tuổi / số liệu / câu chưa có → soạn nháp → CMO duyệt → trả lời
  └─ C: sức khỏe, tâm lý, dữ liệu cá nhân, pháp lý, báo chí, khiếu nại
         → không tranh luận, không tư vấn → báo CMO ngay → chụp bằng chứng nếu ẩn/xoá
```

Câu tuổi (Q1-C): dùng đúng câu đã chốt, không đoán 13/16/18:
> Chính sách độ tuổi sử dụng NutriTrack đang được rà soát và chưa được công bố chính thức.

## 4. Bằng chứng và bàn giao

- Chụp màn hình **trước** khi ẩn/xoá (giờ, handle, nội dung); lưu ngoài repo nếu có dữ liệu cá nhân.
- Bàn giao ca: số đã trả lời, số chờ B (kèm link), số C đã báo CMO, câu hỏi mới.
- `faq-log.md`: **chỉ tạo khi có câu hỏi thật đầu tiên**, theo mẫu trong
  `comment-response-playbook.md` §5. Không điền trước, không bịa câu hỏi.
- Không trả lời bằng tài khoản cá nhân; không xin cân nặng/ảnh cơ thể/email trong bình luận công khai.

## 5. Điều kiện mở kênh

Chỉ mở khi các ô ❌ ở §1 đã có tên thật và người đó xác nhận trên task. Khi đó cập nhật bảng này,
ghi ngày bắt đầu ca, rồi mới đặt lịch đăng.
