# Agent Office: SaaS demo (môn học)

Lớp SaaS đa người dùng chạy trên một instance Paperclip local, kèm văn phòng 3D (`../sim3d`) do LLM thiết kế theo lời mô tả.

- Đăng ký → chọn mẫu (`templates.json`) → server tạo công ty + agent trên Paperclip.
- Mỗi tài khoản sở hữu đúng 1 công ty. Paperclip vẫn ở `local_trusted` trên loopback; **server này là cửa duy nhất**, mọi `/api` đều được kiểm tra companyId trước khi chuyển tiếp.
- "Dựng văn phòng": gọi `claude -p` (CLI của máy chủ). JSON trả về được lọc qua whitelist (`clean_spec`), lưu SQLite. sim3d đọc `/office-spec`.

## Chạy
```bash
paperclipai service start                          # Paperclip :3100
python3 office-saas/server.py                      # http://localhost:8800
python3 office-saas/server.py link EMAIL d8dab672-c300-4eed-a4ec-04b1000b73d0   # gắn QLDA Co vào tài khoản của bạn
python3 office-saas/test_spec.py                   # self-check bộ lọc spec
```
Mở cho người khác qua Tailscale: `HOST=0.0.0.0 python3 office-saas/server.py`, rồi truy cập `http://<máy>.ts.net:8800`.

## Giới hạn demo (cố ý)
- Mọi agent chạy bằng CLI/subscription của chủ máy. Agent mới: heartbeat TẮT (chỉ chạy khi được giao việc), tối đa `MAX_COMPANIES` (10) công ty.
- Agent của tenant làm việc trong `~/office-saas-workspaces/<companyId>` nhưng **không bị sandbox**: Claude CLI vẫn có quyền shell trên máy bạn. Chỉ cho người tin cậy đăng ký.
- Gói cước chỉ là trang tĩnh, chưa có thanh toán.
