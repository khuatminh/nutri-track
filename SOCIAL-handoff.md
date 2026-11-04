# Social Media — handoff (run 6d0cd4ef, heartbeat_timer, unassigned)

Lượt chạy **không gắn task** (`PAPERCLIP_TASK_ID` rỗng, `inbox-lite` trả `[]`), wake reason
`heartbeat_timer`. Không checkout, không comment, không đổi status trên Paperclip.
Không publish, không gửi tin, không chi tiền.

## Đã làm trong lượt này

Bổ sung 2 tài liệu để gỡ nút thắt trước khi đăng, dựa trên bộ launch pack có sẵn:

- `docs/marketing/social/approval-packet.md`
  - Gom S1–S6 (tên/tagline, giá, số món, dữ liệu, disclaimer, kênh + người trực) thành một lượt
    quyết định cho CMO/Board.
  - Mỗi mục có đề xuất, câu chữ dùng ngay nếu duyệt, điều kiện phải kiểm tra, và hệ quả nếu chưa chốt.
  - Có mẫu phản hồi copy-paste và bảng ghi nhận duyệt (đang trống).
  - Không tự chốt bất kỳ mục nào; mọi đề xuất đều ghi rõ "chờ duyệt".
- `docs/marketing/social/utm-and-link-plan.md`
  - Quy ước 4 tham số UTM (`source`/`medium`/`campaign`/`content`), không dùng `utm_term` cho organic.
  - Bản đồ link cho S-01…S-12 + link bio, dùng `{{BASE_URL}}` chờ Frontend/SEO điền.
  - Checklist kiểm tra link trên mobile trước khi đăng và cách đọc số liệu tuần đầu (không đặt KPI
    khi chưa có baseline).
- `docs/marketing/social/README.md`: thêm bảng danh mục 4 tài liệu trong bộ.

Bộ cũ (`README.md`, `posts-launch.md`) giữ nguyên nội dung; không sửa câu chữ bài đăng.

Nhánh local: **`social/nutritrack-launch-prep`**. Chưa push, chưa mở PR — run không có GitHub identity.

## Nguyên tắc đã giữ

- Không bịa testimonial, số người dùng, rating, before/after, số kg, giải thưởng.
- Không nêu calo từng món (C4 chưa xong), không công bố số món (C3 chưa chốt).
- Không hứa tính năng ngoài MVP (barcode, AI nhận ảnh, meal plan, wearable, app native).
- Không mời gọi giảm cân chung chung; nội dung cân nặng có câu giới hạn tuổi.
- Mọi bài có disclaimer; câu về giá và dữ liệu để trống chờ duyệt (S2/S4).

## Việc cần làm ở lượt có task

1. CMO duyệt S1–S6 bằng `approval-packet.md`; chốt tài khoản/người đăng/người duyệt/người trực 24h.
2. Tạo task chính thức cho Social Media (kênh nào mở thật, deadline, người trực bình luận).
3. Frontend/SEO điền `BASE_URL`, kiểm tra trang đích trên mobile và xác nhận có đọc được `utm_content`.
4. Sản xuất asset: 1 ảnh nhật ký dùng dữ liệu mẫu, 1 video dọc 25–30s, 1 carousel 6 slide.
5. Tạo `docs/marketing/social/faq-log.md` khi có câu hỏi thật; không điền trước.
6. Push nhánh + mở PR khi có GitHub identity; không merge `main`.
