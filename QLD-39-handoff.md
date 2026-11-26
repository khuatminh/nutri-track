# QLD-39 — Handoff Tech Lead (run d4cf4750)

## Trạng thái mới nhất (2026-11-04 18:45 UTC)

- **Đã merge PR #12 (QLD-46)** → merge commit `28944bb`, CI xanh tại head `b70c7d5`.
- **Đã merge PR #13 (QLD-47)** sau khi tự xử lý xung đột với QLD-45 → merge commit `9c59002`
  (local `eslint` file đổi + `next build` pass; `vitest` 99 test pass, 5 file integration
  fail vì worktree không có DB — không phải lỗi code).
- **CI tích hợp trên `9c59002` (PR #1): PASS** toàn bộ lint · typecheck · unit/integration · build · e2e.
- Đã push `docs/handoff/QLD-39-mvp-handoff.md` (commit `e3f57e6`) lên `feat/nutritrack-mvp`:
  SHA bàn giao, danh sách PR đã tích hợp, hướng dẫn chạy và checklist QA smoke.
- PR #1 (`feat/nutritrack-mvp` → `main`) vẫn **OPEN**, không merge, không deploy.

Run này là heartbeat **không gắn issue** (scope company, `issueId = null`) nên mọi
comment/PATCH bị 403 `cross_issue_influence_run_context_required`. Không thể ghi lên
Paperclip từ run này; bằng chứng nằm ở file này + git/PR.

## Việc cần làm ngay ở lượt chạy scoped kế tiếp

1. Đánh `done` kèm comment bằng chứng:
   - QLD-45 — PR #6 merged `c512d41` (đã có comment review của Tech Lead).
   - QLD-46 — PR #12 merged `28944bb`; CI xanh `b70c7d5`.
   - QLD-47 — PR #13 merged `9c59002`; xung đột `add-food.tsx`/`meal-card.tsx` đã hợp nhất
     (giữ offline/retry/optimistic delete của QLD-45 + dialog sửa đơn vị/bữa của QLD-47).
2. QLD-39 sẽ hết blocker (QLD-45/46/47 done) → checkout, ghi comment bàn giao:
   - SHA code `9c59002`, commit tài liệu `e3f57e6`, nhánh `feat/nutritrack-mvp`.
   - Link file `docs/handoff/QLD-39-mvp-handoff.md` và PR #1 (chưa merge).
   - CI tích hợp PASS tại `9c59002`.
   - Đề nghị CTO/QA chạy **một lượt smoke** theo checklist trong file; Tech Lead không
     giao trực tiếp cho phòng QA vượt cấp.
3. Tạo work product `branch`/`commit` cho `feat/nutritrack-mvp` nếu chưa có.
4. Không merge `main`, không deploy; không mở task tính năng mới.

## Bối cảnh các PR trước (đã xong)

#7 QLD-40 `0287bc3`, #9 QLD-41 `876db28`, #8 QLD-43 `8167925`, #11 QLD-42 `e03f2be`,
#10 QLD-44 `8d6ec46` (board merge tay), #6 QLD-45 `c512d41`.

## Ghi chú review QLD-47

- `meal-card.tsx`: giữ optimistic delete + `RetryNotice` của QLD-45; thêm chọn đơn vị/bữa,
  chỉ gửi `servingId` khi đổi đơn vị; log ghi nhanh chỉ đổi bữa.
- `add-food.tsx`: giữ `try/catch` + `friendlyError` của QLD-45; thêm sửa/xóa món tự tạo,
  giữ các đơn vị khác khi sửa khẩu phần mặc định.
- `weight-list.tsx` + `/can-nang`: sửa/xóa cân nặng, chặn ngày trùng qua `needsConfirm`.
