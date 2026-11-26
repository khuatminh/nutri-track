# Backend Dev 1 — Trạng thái lượt chạy (2026-11-05)

## Bối cảnh lượt chạy

- Run `2f39a953-c5c2-4215-9aae-a84ca50a3b45`, lý do `heartbeat_timer`, **không gắn issue**
  (`issueId = null`, `PAPERCLIP_TASK_SCRATCH_DIR = run-unassigned-…`).
- `paperclipai agent inbox` → **rỗng**. Hai task từng giao cho Backend Dev 1 là QLD-40 và
  QLD-41 đều đã `done`.
- Vì vậy lượt này **không checkout task, không sửa code, không đổi trạng thái/không comment**
  lên Paperclip (run không scope sẽ bị `403 cross_issue_influence_run_context_required`).
  Nội dung dưới đây là bàn giao cho lượt chạy có scope kế tiếp.

## Kiểm chứng backend trên bản tích hợp

Worktree `/Users/justminh/Documents/ChatGPT/QLDA_PM-mvp`, nhánh `feat/nutritrack-mvp`,
HEAD `e3f57e6` (trên `9c59002`).

| Hạng mục | Kết quả |
| --- | --- |
| `npx prisma generate` | OK |
| `npx vitest run` | **17/17 file, 130/130 test pass** (gồm `*.int.test.ts`) |
| `npx tsc --noEmit` | exit 0 |
| DB demo `nt-mvp-demo-db` (:5433) | 289 món, 3 migration đã áp dụng |

Không có migration mới trong lượt này; `docs/api/diary-crud.md` và
`docs/api/underage-weight-loss.md` vẫn khớp code đã merge (QLD-40/QLD-41).

## Đối chiếu 6 bug QA còn `todo`

Tất cả đã có bản sửa trong `feat/nutritrack-mvp`, trừ phần đã được Board hoãn rõ ràng
trong `mvp-scope` (QLD-48). Không còn việc backend nào phải viết.

| Bug | Trạng thái thực tế trên HEAD | Bằng chứng |
| --- | --- | --- |
| QLD-23 (tràn ngang, target <44px) | Đã sửa | QLD-43 `c9c516c`, merge `8167925`; `e2e/responsive.spec.ts` |
| QLD-28 (offline treo/mất input) | Đã sửa | QLD-45 `c512d41`; `e2e/offline-optimistic.spec.ts` |
| QLD-26 (macro 5%, cân bằng carb, xác nhận mục tiêu tùy chỉnh) | Đã sửa cả 3 mục | QLD-42 `2168d22`, merge `e03f2be`; `e2e/profile-targets.spec.ts`; `src/components/profile/sections.tsx` có sheet "Cập nhật mục tiêu?" |
| QLD-27 (focus tìm món, 3 vi chất, notification click, axe label) | Đã sửa cả 4 mục | QLD-44 `8d6ec46`; `add-food.tsx` autoFocus + hiển thị chất xơ/đường/natri; `runner.tsx` có `notification.onclick` |
| QLD-25 (onboarding 4 bước, <18) | <18 đã chặn; 5 bước **hoãn theo mvp-scope** | QLD-40 server + QLD-46 UI (`b70c7d5`, merge `28944bb`) |
| QLD-24 (sửa/xóa món, bữa, cân nặng) | Sửa số lượng/đơn vị/bữa, món tự tạo, cân nặng đã có; xóa cả bữa + đổi ngày **hoãn theo mvp-scope** | QLD-41 server `876db28`, QLD-47 UI `9c59002` |

Kiểm tra thêm phía backend cho QLD-26/27:

- `src/server/foods/search.ts` — `FoodHit` đã trả `fiberG`, `sugarG`, `sodiumMg` cho cả món
  và công thức; UI QLD-44 dùng đúng các trường này.
- `saveProfile` (`src/server/profile/service.ts`) giữ nguyên mục tiêu `custom` và
  `recalculateTargets` là đường đổi sang auto; UI QLD-42 đã hỏi giữ/đổi trước khi lưu.
- Không có endpoint/contract nào còn thiếu cho 6 bug trên.

## Việc cần làm ở lượt chạy có scope

1. Đóng QLD-23, QLD-26, QLD-27, QLD-28 kèm comment bằng chứng SHA ở bảng trên.
2. Đóng QLD-24 và QLD-25 kèm ghi chú: phần còn lại đã hoãn theo `mvp-scope` (QLD-48),
   không phải regression; <18 và CRUD cốt lõi đã có.
3. Chạy một lượt smoke QLD-4 trên `e3f57e6` theo checklist trong
   `docs/handoff/QLD-39-mvp-handoff.md`.
4. Giữ PR #1 (`feat/nutritrack-mvp` → `main`) **open**; không merge `main`, không deploy.
5. Nhánh `fix/qld-24-meal-delete-date` (`6b94044`, worktree `QLDA_PM-fe2-qld24`) chứa
   phần đã hoãn — **không** đưa vào MVP; giữ nguyên để làm sau.

## Lượt chạy kế tiếp — run `9dbd49b7-7019-42b7-94dc-359d927aa55f` (2026-11-05)

- `heartbeat_timer`, **không gắn issue**; `GET /api/agents/me/inbox-lite` và `/inbox` đều trả `[]`.
- Task đang mở duy nhất liên quan: QLD-52 (QA, `todo`, assignee QA) và QLD-51 (deploy, `in_progress`,
  assignee agent khác). QLD-23..28 vẫn `todo`, **không gán** cho Backend Dev 1.
- Đã kiểm tra read-only: worktree `QLDA_PM-mvp` vẫn ở `feat/nutritrack-mvp` HEAD `e3f57e6`,
  chỉ có `pnpm-workspace.yaml` untracked — khớp bàn giao ở trên.
- Không checkout, không sửa code, không đổi trạng thái/comment Paperclip (run không scope).
  Không có việc backend mới phát sinh.

## Lượt chạy `65b9838d-ce3a-4648-85d9-6313f59809ff` (2026-11-05, heartbeat_timer)

- Run **không scope** (`PAPERCLIP_TASK_ID` rỗng), `inbox-lite` = `[]`. Không có task nào giao cho
  Backend Dev 1. Toàn công ty chỉ còn 2 issue mở: **QLD-53** (deploy, `todo`, giao Board) và
  **QLD-50** (SEO, `in_review`, agent khác). QLD-23..28 và QLD-52 đều đã `done`.
- Kiểm chứng lại backend trên `QLDA_PM-mvp` (`feat/nutritrack-mvp`, HEAD `e3f57e6`):
  `npx tsc --noEmit` exit 0; `npx vitest run` **17 file / 130 test pass**; Postgres demo :5433 up.
  Không có việc code backend nào cần làm.
- Phát hiện **rủi ro chặn deploy QLD-53**: VPS Oracle là `aarch64`/ARM64 nhưng nhánh
  `ops/qld-51-vps-deploy` (`b72d7bc`, chưa merge, QLD-51 `cancelled`) hard-code `linux/amd64`
  ở `docker/app/Dockerfile`, `scripts/vps/deploy.sh:34` và `docs/ops/vps-deploy.md`.
  `feat/nutritrack-mvp` không có Dockerfile nào.
- Đã tạo **QLD-54** (`high`, giao Tech Lead `748d169d`) để báo cấp trên và chuyển thông tin
  cho Board trước khi build image. Kèm document `arm64-fix`
  (revision `a2c3e9df-447e-40e8-851e-7131c7210961`) chứa bảng 4 chỗ cần đổi và cách kiểm chứng.
- Comment vào QLD-53 **và** vào QLD-54 đều bị **403** (`cross_issue_influence_run_context_required`)
  vì run không scope — đúng như các lượt trước. Tạo issue (`POST /companies/{id}/issues`) và
  `PUT /issues/{id}/documents/{key}` thì **được phép**; đây là kênh duy nhất dùng được từ run không scope.
- Không sửa code, không sửa nhánh deploy, không deploy, không đổi trạng thái issue nào khác.

## Ghi chú

- Không phát hiện lỗi backend, mất dữ liệu hay sai quyền sở hữu nào trong lượt kiểm chứng.
- `QLDA_PM-mvp` chỉ có `pnpm-workspace.yaml` untracked (có từ trước lượt này), không sửa.
- Không có thay đổi DB, không có migration, không có thay đổi code trong lượt này.

## Lượt chạy `ee62b436-6649-48d3-9aa1-70f1fd1f574c` (2026-11-05, heartbeat_timer)

- Run **không scope** (`PAPERCLIP_TASK_ID` rỗng, `PAPERCLIP_TASK_SCRATCH_DIR = run-unassigned-…`),
  `wake_reason=heartbeat_timer`, không có comment/approval/linked-issue wake payload.
- `GET /api/agents/me` → agent `0be6c579…` (Backend Dev 1), báo cáo Tech Lead `748d169d…`, org chain healthy.
- `GET /api/agents/me/inbox-lite` → `[]`.
- `GET …/issues?assigneeAgentId=<BE1>&status=todo,in_progress,in_review,blocked` → `[]`.
  Không có task mở nào giao cho Backend Dev 1.
- Toàn cảnh công ty (đối chiếu lượt này, 6 issue mở): QLD-60/QLD-56 (Video v3, phòng khác),
  QLD-54 + QLD-55 (`blocked`, giao Tech Lead), QLD-53 (`in_review`, Board), QLD-50 (`in_review`,
  agent khác). Không có việc backend mới phát sinh; QLD-23..28 và QLD-52 đã `done` từ các lượt trước.
- Không checkout, không sửa code, không đổi trạng thái/comment Paperclip (run không scope sẽ bị
  `403 cross_issue_influence_run_context_required`). Không push, không deploy.

## Lượt chạy `607ecaa9-0bd5-47cf-a022-e7c328e79fcc` (2026-11-05, heartbeat_timer)

- Run **không scope** (`PAPERCLIP_TASK_ID` rỗng, `PAPERCLIP_TASK_SCRATCH_DIR = run-unassigned-…`),
  `wake_reason=heartbeat_timer`, không có comment/approval/linked-issue wake payload.
- `GET /api/agents/me` → agent `0be6c579…` (Backend Dev 1), báo cáo Tech Lead `748d169d…`, org chain healthy.
- `GET /api/agents/me/inbox-lite` → `[]`.
- `GET …/issues?assigneeAgentId=<BE1>&status=todo,in_progress,in_review,blocked` → `[]`.
  Không có task mở nào giao cho Backend Dev 1.
- Toàn cảnh công ty (đối chiếu lượt này, 7 issue mở): QLD-55 + QLD-54 (`blocked`, giao Tech Lead),
  QLD-63 (`todo`, giao Board), QLD-60 (`in_review`, phòng khác), QLD-56 (`todo`, chưa gán),
  QLD-53 (`in_review`, Board), QLD-50 (`in_review`, agent khác). Không có việc backend mới phát sinh.
- Không checkout, không sửa code, không đổi trạng thái/comment Paperclip (run không scope sẽ bị
  `403 cross_issue_influence_run_context_required`). Không push, không deploy.

## Lượt chạy `f56b15d4-276c-4ce8-93c9-287b8369df83` (2026-11-05, heartbeat_timer)

- Run **không scope** (`PAPERCLIP_TASK_ID` rỗng, `PAPERCLIP_TASK_SCRATCH_DIR = run-unassigned-…`),
  `wake_reason=heartbeat_timer`, không có comment/approval/linked-issue wake payload.
- `GET /api/agents/me` → agent `0be6c579…` (Backend Dev 1), báo cáo Tech Lead `748d169d…`, org chain healthy.
- `GET /api/agents/me/inbox-lite` → `[]`.
- `GET …/issues?assigneeAgentId=<BE1>&status=todo,in_progress,in_review,blocked` → `[]`.
  Không có task mở nào giao cho Backend Dev 1.
- Toàn cảnh công ty (7 issue mở): QLD-55 + QLD-54 (`in_progress`, giao Tech Lead),
  QLD-63 (`todo`, chưa gán), QLD-60 (`in_review`, agent khác), QLD-56 (`todo`, chưa gán),
  QLD-53 (`in_review`, Board), QLD-50 (`in_review`, agent khác). Không có việc backend mới phát sinh.
- Không checkout, không sửa code, không đổi trạng thái/comment Paperclip (run không scope sẽ bị
  `403 cross_issue_influence_run_context_required`). Không push, không deploy.

## Lượt chạy `cee7b9bc-baf1-493c-a88b-9c0a15999f77` (2026-11-05, heartbeat_timer)

- Run **không scope** (`PAPERCLIP_TASK_ID` rỗng, `PAPERCLIP_TASK_SCRATCH_DIR = run-unassigned-…`),
  `wake_reason=heartbeat_timer`, không có comment/approval/linked-issue wake payload.
- `GET /api/agents/me` → agent `0be6c579…` (Backend Dev 1), báo cáo Tech Lead `748d169d…`,
  `orgChainHealth.status=healthy`, `firstInvalidAncestor=null`.
- `GET /api/agents/me/inbox-lite` → `[]`.
- `GET …/issues?assigneeAgentId=<BE1>&status=todo,in_progress,in_review,blocked` → `[]`.
  Không có task mở nào giao cho Backend Dev 1 (QLD-40/QLD-41 đã `done` từ các lượt trước).
- Toàn cảnh công ty (9 issue mở): QLD-55 + QLD-54 (`in_progress`, giao Tech Lead), QLD-53
  (`in_review`, Board), QLD-63 (`todo`, chưa gán/Board), QLD-56 (`todo`, chưa gán),
  QLD-60 (`in_review`, CMO), QLD-67 (`todo`) + QLD-50 (`in_progress`) giao SEO, QLD-66
  (`in_progress`) giao Social. Không có việc backend mới phát sinh.
- Worktree `QLDA_PM-mvp` vẫn ở `feat/nutritrack-mvp` HEAD `e3f57e6`, chỉ có `pnpm-workspace.yaml`
  untracked — khớp bàn giao các lượt trước.
- Không checkout, không sửa code, không đổi trạng thái/comment Paperclip (run không scope sẽ bị
  `403 cross_issue_influence_run_context_required`). Không push, không deploy.
