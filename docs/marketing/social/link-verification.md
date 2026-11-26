# Kiểm tra link đích + UTM trước launch (05/11/2026)

> **Kết quả: TRƯỢT.** Chưa thể dùng link social cho launch. `BASE_URL` đã có, nhưng trang đích
> public chưa tồn tại và UTM không được lưu/đọc để báo cáo.

## 1. Nguồn `BASE_URL`

| Hạng mục | Giá trị | Nguồn |
|---|---|---|
| Domain chính thức | `https://nutritrack.khuatminh.com` | `SEO-handoff.md` (audit live 05/11), `live-seo-audit-2026-11-05.md` |
| SHA đang chạy | `271caaa774e4` | SEO audit 05/11 |
| Trạng thái trang chủ | `307` → `/dang-nhap` | Kiểm tra bên dưới |

Không dùng domain staging/IP trong bài đăng.

## 2. Lệnh kiểm tra và kết quả

Thiết bị giả lập: iPhone Safari user-agent. Thời điểm: 05/11/2026.

```bash
curl -s -D - -o /dev/null -A "Mozilla/5.0 (iPhone; ...) Mobile/15E148" \
  'https://nutritrack.khuatminh.com/?utm_source=facebook&utm_medium=social&utm_campaign=launch&utm_content=S-01'
```

| Kiểm tra | Kết quả | Đạt? |
|---|---|---|
| Trang chủ mở được trên mobile | `307` → `https://nutritrack.khuatminh.com/dang-nhap` | ⚠️ chuyển hướng |
| Query UTM còn sau chuyển hướng | **Mất** — `location: /dang-nhap`, không có query | ❌ |
| Trang đích là landing/CTA | Không; là trang **đăng nhập** (`<title>Đăng nhập · NutriTrack</title>`) | ❌ |
| `utm_content` đọc được ở trang đích | `0` lần xuất hiện trong HTML | ❌ |
| Trang giới thiệu/landing khác | `/gioi-thieu` 404, `/landing` 404, `/calo` 404, `/faq` 404 | ❌ |
| Trang đăng ký | `/dang-ky` 200 | ✅ |

### 2.1. Riêng `/dang-ky` có giữ tham số

```bash
curl -sL -A "Mozilla/5.0 (iPhone; ...) Mobile/15E148" \
  'https://nutritrack.khuatminh.com/dang-ky?utm_source=facebook&utm_medium=social&utm_campaign=launch&utm_content=S-01'
```

- HTTP 200, `<title>Đăng ký · NutriTrack</title>`.
- Payload server có `utm_source=facebook`, `utm_medium=social`, `utm_campaign=launch`,
  `utm_content=S-01` (tham số được Next.js parse).
- **Nhưng** không có JS chunk nào tham chiếu `utm_content`; không có bằng chứng trang lưu tham số
  vào tài khoản, gửi lên API đăng ký, hay đưa vào báo cáo. Vì vậy **chưa được coi là "đọc được"**.

## 3. Kết luận

| Acceptance trong QLD-66 | Trạng thái |
|---|---|
| Lấy `BASE_URL` từ Frontend/SEO | ✅ có |
| Trang đích mở đúng trên mobile | ❌ chuyển về đăng nhập |
| UTM hoạt động, `utm_content` đọc được | ❌ mất ở `/`; `/dang-ky` có nhận nhưng không lưu/không có báo cáo |

## 4. Việc phải làm trước khi đăng

1. **Frontend/SEO** cung cấp **một trang đích public** (landing giới thiệu + CTA đăng ký) trên
   domain chính, không yêu cầu đăng nhập trước.
2. Trang đích phải **giữ nguyên query** `utm_source`/`utm_medium`/`utm_campaign`/`utm_content`
   qua mọi chuyển hướng, và chuyển được sang bước đăng ký.
3. Xác nhận nơi **lưu + đọc** `utm_content` (analytics/DB) và xuất được số click theo mã bài.
4. Kiểm tra lại trên **điện thoại thật**; chụp màn hình trang đích + URL còn UTM làm bằng chứng.
5. Chỉ khi 1–4 đạt mới được gắn link vào caption/bio.

## 5. Link tạm để kiểm tra kỹ thuật (không dùng để đăng)

Các link dưới đây đúng định dạng UTM nhưng **chưa đạt** điều kiện đăng:

```text
https://nutritrack.khuatminh.com/dang-ky?utm_source=facebook&utm_medium=social&utm_campaign=launch&utm_content=S-01
https://nutritrack.khuatminh.com/dang-ky?utm_source=instagram&utm_medium=social&utm_campaign=launch&utm_content=S-03-carousel
https://nutritrack.khuatminh.com/dang-ky?utm_source=tiktok&utm_medium=social&utm_campaign=launch&utm_content=S-02
```

Không thay `utm_content` sau khi đăng; nếu đổi nội dung, tạo mã mới.

## 6. Ghi chú bảo mật

- Không đặt email, số điện thoại, tên người dùng hoặc nội dung bình luận vào UTM.
- Không dùng link rút gọn chưa kiểm tra.
- Không đưa URL nội bộ/staging vào asset hoặc caption.
