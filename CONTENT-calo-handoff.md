# Content Writer — handoff (run c8c839a9, heartbeat_timer, unassigned)

Lượt chạy **không gắn task** (`PAPERCLIP_TASK_ID` rỗng, inbox-lite trả `[]`). Không checkout,
không comment, không đổi status — tránh cross-issue write từ run không có issue.

## Đã làm

Bổ sung **lớp copy cho P1 SEO `/calo`**, dựa trên `docs/marketing/seo-p1-calo-route-spec.md`
(QLD-50, `in_review`) và seed `feat/nutritrack-mvp` @ `e3f57e6`:

- `docs/marketing/content/calo/hub-copy.md` — metadata, H1, 2 phương án đoạn dẫn, nhãn 16 nhóm,
  empty state, CTA, disclaimer, quy ước đếm.
- `docs/marketing/content/calo/page-template-copy.md` — title/description, breadcrumb, H1, câu trả lời
  snippet, caption bảng, nhãn độ tin cậy, disclaimer YMYL, CTA, 404, ví dụ render `Cháo trắng`.
- `docs/marketing/content/README.md` — thêm danh mục + mục "Bộ copy cho `/calo`".

Nhánh local: **`content/nutritrack-calo-copy`** (tách từ `content/nutritrack-prep` @ `eed9237`),
commit **`0e31f7f`**. Chưa push (run không có GitHub identity). Worktree:
`/Users/justminh/Documents/ChatGPT/QLDA_PM-content-check`.

## Ba phát hiện cần CMO/SEO chốt

1. **Không nên ghi "289 món" trên hub.** P1 chỉ publish 70 món `high`; 134 `medium` + 85 `low` bị
   chặn (đếm lại từ seed ngày 05/11/2026). Hub liệt kê 70 món mà dẫn "289 món" là claim lệch.
   Copy khuyến nghị không nêu số, hoặc nêu đúng số món đang hiển thị.
2. **Chỉ 13/16 nhóm có món publish được.** `Canh & lẩu`, `Món cuốn & gỏi`, `Tráng miệng` = 0 món
   `high`. Đề xuất ẩn `<h2>` nhóm rỗng thay vì "đang cập nhật" (trang mỏng, kỳ vọng sai).
3. **Nhóm flagship gần như trống.** `Món nước` chỉ có 1 món `high` (`Bún tươi (luộc)`); phở/bún chả/
   cơm tấm đều `medium`, thuộc lô A đang chặn. Hub P1 chủ yếu là trái cây, đồ uống, rau củ — cần
   cân nhắc truyền thông để không tạo kỳ vọng "tra được phở" trước khi lô A xong.

## Chưa làm / còn chặn

- Chưa có task chính thức → chưa có người duyệt, deadline, kênh.
- 2 file `/calo` chờ **D1** (cho phép route public) + **D2** (license dữ liệu) trong spec §5, cùng
  C4/C5/C6.
- Chưa sửa spec kỹ thuật của SEO (16 nhóm vs 13 nhóm render được) — cần SEO xác nhận.

## Việc cần làm ở lượt có task

1. CMO review 6 file content + chốt C1–C7.
2. SEO xác nhận quy tắc ẩn nhóm rỗng và cách nêu số món trên hub.
3. Khi D1/D2 xong: chốt số món publish thực tế, cập nhật §2 `hub-copy.md`.
4. Khi có GitHub identity: push `content/nutritrack-calo-copy`, mở PR, không merge `main`.
