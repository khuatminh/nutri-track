# QA — Handoff đóng QLD-23..28 sau smoke MVP

## HOÀN TẤT — run QLD-52 `c290bb08-2ae7-46fe-8881-294b2162fd83` (05/11/2026)

Cả 6 bug đã checkout → PATCH `done` kèm comment, và đã `GET` đọc lại xác nhận status `done`:

| Bug | Status | Comment ID |
|---|---|---|
| QLD-23 | done | `d5bbe66a-09fa-499f-9676-717245bc341a` |
| QLD-24 | done (phần còn lại hoãn) | `c9c0e604-3f51-42e9-bf14-5e21305fdafb` |
| QLD-25 | done (onboarding hoãn) | `3169139d-2400-403f-8999-521f623a79a4` |
| QLD-26 | done | `1cf7fcaf-7538-429f-ac2c-72f1272633a5` |
| QLD-27 | done | `650da164-2ded-4bd7-8f06-eae24dd9986d` |
| QLD-28 | done | `9fe5fc84-a45d-4bb9-a88e-8f6b0839a357` |

QLD-4 vẫn `done`, không sửa. Chưa push `qa/nutritrack-plan` (run không có GitHub identity):
`cd /Users/justminh/Documents/ChatGPT/QLDA_PM-qa && git push origin qa/nutritrack-plan`
(hiện có `c8c2e4b` + `10a3ea1` ghi kết quả đóng bug).

## Trạng thái trước đó (run `4b390e9d-ccec-40f2-baf9-faa5fe037170`)

- Run này cũng là heartbeat **không gắn issue** → vẫn 403
  `cross_issue_influence_run_context_required` khi PATCH/comment. Đã release QLD-23 về `todo`
  sau khi checkout thử, không để trạng thái giả.
- Đã tạo task **QLD-52** `35c53053-d30e-4972-9651-6a4aedf2aacf`
  (“[QA] Đóng QLD-23..28 sau smoke MVP tại 9c59002”), giao cho QA Lead, chứa đầy đủ
  ID 6 bug + trỏ về file này. Paperclip đã xếp run `c290bb08-2ae7-46fe-8881-294b2162fd83`
  (`scopeKind: issue`, `issueId: QLD-52`) — run đó có issue context nên PATCH được
  (cross-issue cap 20, chỉ cần 6).
- **Việc của run QLD-52:** checkout QLD-52 → PATCH 6 bug sang `done` với comment bên dưới →
  PATCH QLD-52 `done`. Không cần làm lại phần phân tích.
- Commit `c8c2e4b` vẫn **chưa push** (run không có GitHub identity). Nếu run sau có identity:
  `cd /Users/justminh/Documents/ChatGPT/QLDA_PM-qa && git push origin qa/nutritrack-plan`.

---

Run `1708e383-b1e5-4837-ab59-73a98efaa6a8` là heartbeat **không gắn issue**
(`heartbeat_timer`, không có `PAPERCLIP_TASK_ID`). Checkout chạy được nhưng mọi
`PATCH /api/issues/{id}` và `POST .../comments` trả **403
`cross_issue_influence_run_context_required`** ("request arrived without a valid run").
Đã `release` cả 6 issue về `todo`/unassigned để không để lại trạng thái giả.

Kết quả thật của lượt này nằm trong worktree QA
`/Users/justminh/Documents/ChatGPT/QLDA_PM-qa`:

- File: `docs/qa/nutritrack-mvp-smoke.md` — thêm mục **"Đóng bug QLD-23..28 sau smoke"**.
- Commit local: **`c8c2e4b`** trên nhánh `qa/nutritrack-plan`.
- **Chưa push được**: run không có GitHub identity (`could not read Username for github.com`).
  Việc cần làm: `cd /Users/justminh/Documents/ChatGPT/QLDA_PM-qa && git push origin qa/nutritrack-plan`.

Căn cứ: chỉ đạo Board tại QLD-48 ("phần đã sửa thì đóng sau smoke, phần đã hoãn ghi rõ là
hoãn sau MVP"), verdict Go QLD-4 tại SHA `9c59002`, CI tích hợp PASS tại `9c59002`.

## Việc cần làm ở lượt chạy có task context

Với từng issue: `POST /api/issues/{id}/checkout` → `PATCH` `{status:"done", comment:"..."}`
(hoặc dùng `scripts/paperclip-issue-update.sh`). Nội dung comment đã soạn sẵn bên dưới.
Mốc: SHA `9c59002`, CI tích hợp PASS (lint · typecheck · unit/integration · build · e2e).

| Issue | ID | Kết luận |
|---|---|---|
| QLD-23 | `a7a7e00e-5e3a-4810-8e14-e29bc98aa1f4` | done |
| QLD-24 | `38dbf224-1b0b-45d2-8b21-5989d64b65c2` | done (phần còn lại hoãn sau MVP) |
| QLD-25 | `ddc349c4-0534-4be8-8df4-30dffe0ca7fe` | done (phần onboarding hoãn) |
| QLD-26 | `8c697358-13ee-4dd5-a702-afce3a33f565` | done |
| QLD-27 | `04b01f62-7d13-4195-ba97-e3fdfbfb7914` | done |
| QLD-28 | `3e27ced9-7107-4dcd-b5f3-7c238a3f36a6` | done |

Không đóng QLD-4 (đã done) và không mở task mới. Không merge `main`, không deploy.

## Comment QLD-23

**Đóng sau smoke MVP — đã sửa và kiểm chứng tại `9c59002`.**

- Tràn ngang 360/393: `MacroBar` cho wrap + `min-w-0`; smoke S8 đo `scrollWidth=360`.
- Target ≥44px: `e2e/responsive.spec.ts` (NFR-01) assert `scrollWidth=innerWidth` và mọi control ≥44×44 trên 7 route × 5 viewport (360/393/768/1440/720); CI tích hợp PASS tại `9c59002`.
- Không còn phần hoãn của bug này.

Bằng chứng: `docs/qa/nutritrack-mvp-smoke.md`, commit `c8c2e4b` trên nhánh `qa/nutritrack-plan`.

## Comment QLD-24

**Đóng phần đã sửa sau smoke; phần còn lại hoãn sau MVP (không chặn Go).**

- Đã sửa & kiểm chứng tại `9c59002`: sửa log số lượng/đơn vị/bữa + xóa log (smoke S4/S5 Pass; `src/server/diary-crud.int.test.ts`); món tự tạo sửa/xóa, cân nặng sửa/xóa (`src/server/crud-actions.test.ts`, `diary-crud.int.test.ts`).
- Hoãn sau MVP theo [QLD-48](/QLD/issues/QLD-48): xóa cả bữa + hoàn tác, chuyển log sang ngày khác (nhánh `fix/qld-24-meal-delete-date` commit `6b94044` đã có nhưng **chưa tích hợp** vào `9c59002`), cảnh báo kcal US-09.2.
- Không đánh Pass cho phần chưa kiểm.

Bằng chứng: `docs/qa/nutritrack-mvp-smoke.md`, commit `c8c2e4b`.

## Comment QLD-25

**Đóng phần an toàn; cấu trúc onboarding hoãn sau MVP.**

- Đã sửa & kiểm chứng tại `9c59002`: người <18 bị chặn mục tiêu giảm cân — smoke S2 Pass (radio “Giảm cân” `disabled=true`, có cảnh báo); `src/lib/nutrition/underage-weight-loss.test.ts`, `src/server/profile/underage-weight-loss.int.test.ts`.
- Hoãn sau MVP theo [QLD-48](/QLD/issues/QLD-48): onboarding vẫn 4 bước thay vì 5 bước đúng thứ tự (US-03.1).
- Phần sai an toàn sức khỏe đã hết; phần cấu trúc không chặn Go tại `9c59002`.

Bằng chứng: `docs/qa/nutritrack-mvp-smoke.md`, commit `c8c2e4b`.

## Comment QLD-26

**Đóng — đã sửa và kiểm chứng tại `9c59002`.**

- Ngưỡng cảnh báo 5% (`CUSTOM_MACRO_MISMATCH_FRACTION = 0.05`) + câu “Macro không khớp kcal” + nút “Áp dụng cân bằng carb”.
- Đang ở mục tiêu Tùy chỉnh, sửa hồ sơ ảnh hưởng mục tiêu → hỏi giữ/đổi trước khi lưu.
- Bằng chứng: `e2e/profile-targets.spec.ts` (QLD-42), `src/server/profile/profile.int.test.ts`, `src/lib/nutrition/custom-targets.test.ts`; CI tích hợp PASS.

Bằng chứng tổng: `docs/qa/nutritrack-mvp-smoke.md`, commit `c8c2e4b`.

## Comment QLD-27

**Đóng — đã sửa và kiểm chứng tại `9c59002`.**

- Autofocus ô tìm món, tab đổi tên “Món của tôi”, CTA rỗng điền sẵn tên đã gõ, sheet chi tiết có xơ/đường/natri.
- Notification click mở màn hình hành động (nước +250 ml hoặc màn thêm món đúng bữa).
- axe WCAG 2.1 AA sạch trên /nhat-ky (đã sửa `label-content-name-mismatch` bằng sr-only “Sửa”).
- Bằng chứng: `e2e/qld-44.spec.ts` (US-06.1/06.4/07.1, US-26.2, NFR-03); CI tích hợp PASS.

Bằng chứng tổng: `docs/qa/nutritrack-mvp-smoke.md`, commit `c8c2e4b`.

## Comment QLD-28

**Đóng — đã sửa và kiểm chứng tại `9c59002`.**

- Offline: không crash, giữ sheet + input, báo lỗi tiếng Việt + “Thử lại”; online lại lưu đúng một bản ghi (idempotency `clientRequestId`).
- Smoke S9 Pass (DB đúng 1 water log 250 ml sau retry); `e2e/offline-optimistic.spec.ts` (NFR-09/QLD-28) pass trong CI tích hợp.

Bằng chứng tổng: `docs/qa/nutritrack-mvp-smoke.md`, commit `c8c2e4b`.

## Ghi chú kỹ thuật đã xác minh trong lượt này

- `9c59002` **không chứa** fix xóa cả bữa/đổi ngày của QLD-24; commit `6b94044`
  (`fix/qld-24-meal-delete-date`) nằm trên `e3f57e6` nhưng **không phải** ancestor của
  `feat/nutritrack-mvp`. Vì vậy QLD-24 chỉ đóng phần đã có trong bản bàn giao.
- `e2e/responsive.spec.ts` phủ 5 viewport (360/393/768/1440/720) × 7 route, assert
  `scrollWidth = innerWidth` và mọi control ≥44×44 → đủ bằng chứng cho QLD-23.
- `playwright.config.ts` tách project `responsive-*` cho spec này; CI tích hợp PASS tại
  `9c59002` theo handoff QLD-39.
