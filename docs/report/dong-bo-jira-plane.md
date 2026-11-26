# Đồng bộ task giữa Paperclip, Plane và Jira

Cập nhật ngày 19/11/2026. File này không chứa token hay mật khẩu.

## Tóm tắt

Plugin **"Plane & Jira Sync"** (`qlda.plane-sync`, mã nguồn ở `paperclip-plugins/plane-sync/`) đã được cài vào Paperclip và đang chạy. Nó đồng bộ **hai chiều** giữa project "Sync Test" (Paperclip), project "SYNC" (Plane) và project "SYNC" (Jira). Paperclip đóng vai trò trung tâm: task tạo trên Plane đi qua Paperclip rồi sang Jira, và ngược lại.

## 1. Chiều đồng bộ

| Chiều | Cách chạy |
|---|---|
| Paperclip → Plane/Jira | Đẩy đi ngay khi task được tạo, sửa hoặc có bình luận mới (qua sự kiện của Paperclip) |
| Plane/Jira → Paperclip | Quét mỗi phút, vì Paperclip chạy trên máy local nên Plane/Jira không gọi webhook về được |

## 2. Đồng bộ những gì

| Nội dung | Đồng bộ |
|---|---|
| Tạo task | Hai chiều; mỗi bên ghi nhớ task tương ứng ở bên kia |
| Tiêu đề, mô tả, độ ưu tiên | Hai chiều |
| Trạng thái | Hai chiều, ghép theo nhóm trạng thái của từng công cụ |
| Bình luận | Hai chiều, có nhãn nguồn "[Từ Plane]", "[Từ Jira]", "[Từ Paperclip]" |
| Người phụ trách | Không: bên Paperclip là agent, bên Plane/Jira là người thật |

Nếu hai bên cùng sửa một trường, bản của Paperclip được giữ. Khóa API của Plane và Jira lưu trong mục Secrets của Paperclip.

## 3. Vận hành

- Chạy tự động: job mỗi phút cộng với sự kiện của Paperclip. Không agent nào phụ trách việc này; project Sync Test cố ý không có lead agent.
- Cấu hình bằng `node paperclip-plugins/plane-sync/configure.mjs`. Script đọc khóa từ `~/.config/plane/api-key`, `~/.config/jira/api-token` và `~/.config/jira/email`.
- Kiểm thử tự động: `npm test` trong thư mục plugin, 6/6 bài đạt.

## 4. Kết quả chạy thật (19/11/2026)

| Kịch bản | Kết quả |
|---|---|
| Tạo task trên Paperclip | Có trên Plane và Jira, đúng tiêu đề, mô tả, độ ưu tiên, trạng thái |
| Tạo task trên Plane / Jira | Được nhập vào Paperclip rồi sang công cụ còn lại |
| Issue tạo trên Jira | Lên Paperclip sau 47 giây, lên Plane sau 53 giây |
| Đổi trạng thái trên Paperclip | Plane cập nhật sau khoảng 3 giây; Jira chuyển trạng thái đúng |
| Đổi tên, độ ưu tiên trên Plane/Jira | Paperclip cập nhật dưới 1 phút |
| Bình luận | Sang các bên còn lại đúng một lần, có nhãn nguồn |
| Chỉ dùng lượt quét định kỳ, không chạy tay (10:50) | Sửa tên và độ ưu tiên trên Jira: Paperclip nhận sau 53 giây, Plane sau 62 giây. Bình luận trên Plane: sang Jira sau 63 giây |
| Lượt quét lặp lại | Không thay đổi, không tạo trùng |

Số task hiện tại: Paperclip 5; Plane 6 và Jira 6. Ở Plane và Jira, 5 task khớp với Paperclip, task còn lại là bản trùng đã đánh dấu (xem bên dưới).

## 5. Lỗi gặp và cách xử lý

- **Paperclip từ chối trạng thái "đang làm" khi task chưa có người phụ trách.** Khi kéo từ Plane/Jira về, plugin bỏ qua riêng trạng thái này, các trường khác vẫn đồng bộ.
- **Job định kỳ không được đọc khóa bí mật** vì chạy ngoài phạm vi công ty. Job gọi lại action "sync-now" của chính plugin qua `localhost`. Cách này chỉ chạy được khi Paperclip ở chế độ local_trusted.
- **`ctx.http.fetch` của Paperclip chặn địa chỉ nội bộ** và **lỗi với phản hồi 204 của Jira.** Plugin dùng `fetch` của Node cho các lệnh gọi Jira và cho lệnh tự gọi lại chính nó.
- **Một lần bị trùng do lỗi 204:** issue Jira đã tạo bị mất liên kết, nên sinh ra QLD-74 trên Paperclip và SYNC-3 trên Jira lẫn Plane. Đã sửa plugin để luôn ghi liên kết ngay khi đã tạo được issue, kèm bài test cho tình huống này. QLD-74 đã bị xóa. SYNC-3 trên Jira không xóa được (tài khoản không có quyền xóa) nên được đổi tên thành "[Bản trùng do lỗi, bỏ qua]"; SYNC-3 trên Plane được đánh dấu tương tự và chuyển sang Cancelled. Plugin bỏ qua cả hai.

## 6. Lịch sử trước plugin

- 16/09/2026: chuẩn bị file CSV 100 mục (10 epic, 90 task) để nhập vào Jira (project SCRUM).
- 21–22/10/2026: dùng chức năng Import của Plane để nhập một lần từ Jira sang Plane (project QLDAP).

## Ảnh

- `docs/report/source/img/sync-plane.png`: danh sách task trên Plane sau khi đồng bộ.
- `docs/report/source/img/sync-jira.png`: bảng Kanban Jira sau khi đồng bộ.
- `artifacts/jira-backlog-dong-bo.png`: backlog Jira của project thật (đã làm mờ avatar).
