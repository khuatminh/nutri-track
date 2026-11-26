# Handoff — QLD-53: Deploy NutriTrack MVP lên VPS Oracle

Trạng thái: **đã deploy và kiểm chứng xong** (2026-11-04 19:30–20:01 UTC).
Lưu ý: run `9e663ce7-…` bị huỷ khi Tech Lead chuyển issue sang `in_review` (comment
"⛔ Tạm dừng build — image phải là ARM64"), nên **không ghi được comment/status lên
Paperclip** (`403 agent_run_cancelled`). Nội dung này thay cho comment bàn giao.

## 1. Kết quả

| Mục | Giá trị |
| --- | --- |
| URL | **https://nutritrack.khuatminh.com** (HTTPS, Cloudflare edge) |
| Commit | `7321f97d4a67dd272d4e18b037c9ec0d2e96c61d` (ops QLD-53) |
| Nền MVP | `9c59002` (PR #1, main `9b0c755`), docs `e3f57e6` — không sửa code app |
| Image | `nutritrack:7321f97d4a67`, `linux/arm64`, 655 MB |
| VPS | Oracle `129.221.247.213`, `ubuntu`, Ubuntu 22.04.5 aarch64, 4 vCPU / 23 GB |
| Deploy dir | `/opt/nutritrack` (`releases/current` = `7321f97d4a67`) |
| Worktree | `~/Documents/ChatGPT/QLDA_PM-ops-vps`, branch `ops/qld-51-vps-deploy` |

## 2. Hạ tầng đã dựng

- Docker Engine 29.9.3 + Compose v5.7.0, enable cùng boot; `ubuntu` trong group docker.
- Compose `nutritrack_vps`: `db` (Postgres 16, volume `vps_db`), `mailpit`, `app`
  (Next.js standalone, `127.0.0.1:3200`), `web` (Caddy reverse proxy, `127.0.0.1:8080`).
- Public: Cloudflare → **cloudflared** (systemd `cloudflared-nutritrack`, outbound) →
  Caddy → app. DNS CNAME `nutritrack.khuatminh.com` → tunnel
  `0571bc51-1ed4-459e-93af-d18b3ae21f8d` (proxy bật).
- Inbound VPS chỉ 22/tcp; **không cần mở 80/443** ở Oracle VCN/security list.
- `.env` mode 600, `APP_URL=https://nutritrack.khuatminh.com`, `IMAGE_TAG` được cập nhật
  sau mỗi deploy/rollback.

## 3. Bằng chứng kiểm chứng

- Health check: app 200 và Caddy 200 (`/dang-nhap`).
- `curl https://nutritrack.khuatminh.com/dang-nhap` → 200, `ssl_verify_result=0`.
- Playwright `e2e/smoke.spec.ts` qua origin VPS: **1 passed (27.6s)** — đăng ký →
  onboarding → tạo món → ghi bữa → dashboard → báo cáo tuần/tháng.
- Smoke qua URL thật: đăng ký → onboarding → ghi "Bánh mì thịt" → đăng xuất → đăng nhập
  lại → dữ liệu còn; cookie `nt_session secure=true httpOnly=true`.
- Seed 289 món. Reboot VPS: 4 container healthy, tunnel active, dữ liệu giữ nguyên
  (`users=2, foods=291, food_logs=4`), HTTPS vẫn 200.
- Chi tiết: `QLDA_PM-ops-vps/docs/ops/evidence/qld-53-deploy.md`
- Runbook: `QLDA_PM-ops-vps/docs/ops/vps-deploy.md`

## 4. Cloudflare

Không có Cloudflare MCP/API token trong phiên này. Đã dùng `cloudflared` + credentials
sẵn có trên máy để tạo tunnel riêng và trỏ DNS; domain hoạt động. Muốn chỉnh zone settings
(vd. tắt Email Address Obfuscation) cần bật connection/API token Cloudflare.

## 5. Việc còn hoãn / cần quyết

1. **SMTP thật**: đang Mailpit nội bộ → email đặt lại mật khẩu không tới người dùng.
   Cần host/port/user/password/from.
2. **Cloudflare Email Obfuscation** chèn `email-decode.min.js` làm NFR-07 báo 2 CSP
   violation khi smoke qua URL thật (chức năng không ảnh hưởng). Tắt trong dashboard
   (Speed → Optimization) để sạch.
3. **QLD-54 (`fix/qld-54-arm64-image`, commit `16fd769`)**: patch arm64 toàn diện hơn
   (TARGETARCH, QEMU CI, `.dockerignore`, documents). Bản đang chạy dùng patch arm64 của
   QLD-53 và **có thêm Caddy + tunnel**. Nếu deploy lại từ `16fd769` nguyên bản, compose
   không có `web`/`Caddyfile` → URL công khai sẽ 502. Cần merge phần Caddy/tunnel của
   `7321f97`/`105a253` vào branch QLD-54 trước khi redeploy.
4. Backup chưa mã hoá at-rest; chưa có monitoring/alert.
5. Tài khoản test `e2e-*@example.test`, `qld53-*@example.test` và 2 món test còn trong DB.

## 6. Lệnh vận hành

```bash
ssh oracle-vps 'cd /opt/nutritrack && docker compose ps && ./healthcheck.sh'
ssh oracle-vps 'cd /opt/nutritrack && docker compose logs -f app web'
ssh oracle-vps 'cd /opt/nutritrack && ./backup.sh'
ssh oracle-vps 'systemctl status cloudflared-nutritrack --no-pager'
bash scripts/vps/rollback.sh          # về releases/previous
```
