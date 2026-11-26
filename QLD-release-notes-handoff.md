# Handoff — Release notes & rollback runbook MVP (DevOps)

Run `252f7f23-1281-4177-a59d-1714e06ad6ad` là heartbeat **không gắn issue**
(`heartbeat_timer`, không có `PAPERCLIP_TASK_ID`, inbox rỗng). Không thể comment/PATCH
Paperclip từ run này. Kết quả nằm ở worktree riêng, chưa push (run không có GitHub identity).

## Đã làm

Nhánh: `release/qld-mvp-notes`, tách từ `feat/nutritrack-mvp` tại `e3f57e6`.
Commit local: **`0b4b5c8`** — `docs(release): MVP release notes and rollback runbook (v0.1.0-mvp draft)`.

- `docs/release/nutritrack-mvp-release-notes.md`
  - Phạm vi 8 fix QLD-40..47, SHA code `9c59002`, commit tài liệu `e3f57e6`, PR #1.
  - Bằng chứng: CI 5 tầng Pass tại `9c59002`; QA verdict Go tại QLD-4 (2026-11-04).
  - Điều kiện bắt buộc: Board duyệt merge `main` + duyệt deploy; chưa có môi trường production.
  - Danh sách hoãn sau MVP và rủi ro đã biết.
- `docs/release/nutritrack-mvp-release-runbook.md`
  - Pre-flight checklist, các bước phát hành, smoke hậu deploy.
  - Điều kiện rollback, quy trình quay lui app + dữ liệu, giới hạn hiện tại.

## Việc cần làm ở lượt chạy có task context

1. `cd /Users/justminh/Documents/ChatGPT/QLDA_PM-release && git push origin release/qld-mvp-notes`
   (cần GitHub identity), rồi mở PR vào `feat/nutritrack-mvp` hoặc `main` theo chỉ đạo Board.
2. Nếu Board chưa yêu cầu phát hành: coi đây là tài liệu chuẩn bị, chưa tạo tag, chưa merge,
   chưa deploy.
3. Khi có quyết định phát hành: điền môi trường đích vào mục 4/7 của runbook trước khi chạy.

## Ràng buộc đã tuân thủ

- Không merge `main`, không deploy, không tạo tag, không đăng nội dung public.
- Không sửa code sản phẩm; chỉ thêm tài liệu.
