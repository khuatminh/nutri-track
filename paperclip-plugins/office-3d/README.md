# Văn phòng 3D — plugin Paperclip

Một module trong Paperclip: mục **Văn phòng 3D** ở sidebar mở văn phòng 3D trực tiếp của công ty đang chọn
(agent ngồi vào bàn khi chạy, giao việc ngay trong văn phòng) và khung **Thiết kế văn phòng**: mô tả phong cách,
AI (`claude -p`, Haiku) trả về bản thiết kế JSON, được lọc qua `dist/spec.js` rồi lưu theo công ty.

- `dist/ui/index.js` — trang + link sidebar (React, không cần build).
- `dist/ui/office/` — văn phòng 3D (Three.js). `../../sim3d` là link tới thư mục này.
- `dist/worker.js` — data `spec`, action `design`. Paperclip kiểm tra quyền công ty trước khi gọi worker.

```bash
paperclipai plugin install ./paperclip-plugins/office-3d   # cài vào instance đang chạy
node --test paperclip-plugins/office-3d/test/               # kiểm tra bộ lọc spec
```

## Giới hạn đã biết
- Paperclip cho mỗi lệnh gọi plugin 30 giây và không cho ghi state sau khi lệnh trả về, nên việc dựng phải xong trong 27 giây (dùng Haiku; đổi bằng `OFFICE_DESIGN_MODEL`).
- Worker chạy CLI `claude` của máy chủ với HOME/USER của chủ máy: mọi người dùng dùng chung subscription đó.

## Chạy kiểu SaaS (nhiều người dùng)
Đã thử trên instance riêng: chế độ `authenticated` tách công ty theo người dùng (A không đọc/ghi được công ty, agent,
issue hay văn phòng của B, đều 403). Nhưng **chỉ instance admin được tạo công ty**: admin tạo công ty cho người
dùng rồi gửi invite (vai trò `owner`); người dùng đăng ký, mở link invite và dùng toàn bộ Paperclip của công ty đó.
