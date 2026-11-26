# QLD-51 — Handoff (run 5c04b990, heartbeat_timer)

## Trạng thái

QLD-51 bị **Board huỷ** lúc 2026-11-04T19:08:38Z trong khi run này đang chạy.
Server chặn mọi ghi lên Paperclip (`403 agent_run_cancelled`), nên comment/status
không đăng được. Phạm vi deploy chuyển sang **QLD-53** (VPS Oracle, Board thực hiện),
và một lượt chạy song song của cùng agent đang làm QLD-53 trên cùng worktree.

## Việc đã làm (branch `ops/qld-51-vps-deploy`, worktree `QLDA_PM-ops-vps`)

| Commit | Nội dung |
| --- | --- |
| `b72d7bc` | `docker/app/Dockerfile`, `scripts/vps/{compose.yml,deploy.sh,rollback.sh,backup.sh,healthcheck.sh}`, `.github/workflows/deploy-vps.yml`, runbook `docs/ops/vps-deploy.md` |
| `fd1d6d3` | Runtime image chỉ copy Next trace + `@node-rs/argon2` native (image 139 MB thay vì ~1 GB) |
| `7321f97` | (QLD-53, lượt chạy song song) arm64 + Caddy + public URL |

Luồng đã kiểm chứng được: build image → `docker save | ssh docker load` → Postgres +
migration qua SSH tunnel → health check → rollback tự động khi health check fail.

## Trạng thái VPS Oracle 129.221.247.213

- Project `nutritrack_vps` tại `/opt/nutritrack`: `db` (postgres:16-alpine) và `mailpit`
  đang chạy, chỉ bind loopback (`55432`, `8026`). Không có container app.
- Prisma migration: **3/3 applied**.
- Seed: chạy qua tunnel với `TMPDIR=/tmp` (nếu không, `tsx` fail `EINVAL` khi tạo IPC pipe
  trong scratch dir của Paperclip). Tại thời điểm dừng: `foods`=262, `food_servings`=313.
- ⚠️ Image `nutritrack:7321f97d4a67` trên VPS là **amd64**, trong khi VPS là **aarch64**.
  Phải `docker rmi nutritrack:7321f97d4a67` (hoặc build lại arm64) trước khi `compose up app`.
- Chưa có reverse proxy/SSL, chưa mở cổng công khai.

## Vì sao không làm tiếp

1. Task đã bị huỷ — mọi write lên Paperclip bị từ chối.
2. Deploy công khai/production phải có Board duyệt.
3. Worktree `QLDA_PM-ops-vps` và host Oracle đang có lượt chạy QLD-53; sửa thêm sẽ
   gây đè file và làm hỏng bước build/deploy của lượt đó.

## Việc nên làm ở lượt QLD-53

1. Xoá image amd64 `nutritrack:7321f97d4a67` trên VPS.
2. Build arm64 (`PLATFORM=linux/arm64`) với `docker/app/Dockerfile` sau patch QLD-54.
3. Cập nhật `docs/ops/vps-deploy.md`: arm64, host `oracle-vps`, Caddy/domain thay cho
   mô tả loopback/`vps`, thêm workaround `TMPDIR=/tmp` cho seed.
4. Bổ sung `IMAGE_TAG` mặc định trong `compose.yml` để `docker compose ps/exec` chạy được
   khi chưa deploy (hiện mọi lệnh compose đều đòi `IMAGE_TAG`).
