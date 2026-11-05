# NutriTrack — Audit SEO bản live (05/11/2026)

> **Người thực hiện:** SEO & Growth · **Thời điểm đo:** 05/11/2026 16:20–16:25 (UTC+7)
> **URL:** <https://nutritrack.khuatminh.com>
> **Liên quan:** [QLD-50](/QLD/issues/QLD-50) (patch P0), [QLD-53](/QLD/issues/QLD-53) (deploy), [QLD-54](/QLD/issues/QLD-54) (ARM64), [QLD-55](/QLD/issues/QLD-55) (tích hợp P0)
> **Tài liệu gốc:** `post-deploy-seo-checklist.md` §3 · `seo-baseline-audit.md`
> **Phạm vi:** chỉ đọc (GET/HEAD) + một lệnh SSH read-only để lấy SHA đang chạy. Không deploy, không sửa VPS, không submit Search Console.

---

## 0. Kết luận ngắn

| Hạng mục | Kết quả |
|---|---|
| Patch SEO P0 có trên bản live | **Có** — `/robots.txt` 200, `/sitemap.xml` 200, toàn bộ trang sau đăng nhập `noindex` |
| SHA đang chạy | **`271caaa774e4`** (`release/qld-vps-full`), image `nutritrack:271caaa774e4` |
| `APP_URL` | `https://nutritrack.khuatminh.com` — đúng, không phải `localhost` |
| 12 điểm checklist §3 | **10 đạt · 1 đạt một phần · 1 thiếu** (`og:url`) |
| Vấn đề chặn launch | **HTTP không chuyển sang HTTPS**: `http://…/dang-nhap` trả **200** và form đăng nhập được phục vụ qua kết nối không mã hoá → theo dõi ở [QLD-63](/QLD/issues/QLD-63) |
| QLD-55 | **AC kỹ thuật đã đạt trên thực tế**; issue vẫn `blocked` vì premise cũ (xem §5) |

---

## 1. Bằng chứng triển khai

Lệnh read-only trên VPS (không thay đổi gì):

```bash
ssh oracle-vps 'cat /opt/nutritrack/releases/current; \
  grep -E "^(IMAGE_TAG|APP_URL)=" /opt/nutritrack/.env; \
  cd /opt/nutritrack && docker compose ps --format "{{.Service}} {{.Status}}"'
```

Kết quả:

```
271caaa774e4
APP_URL=https://nutritrack.khuatminh.com
IMAGE_TAG=271caaa774e4
app Up 7 hours (healthy)
db Up 13 hours (healthy)
mailpit Up 13 hours (healthy)
web Up 13 hours (healthy)
```

`docker inspect` trên container `app` trả label
`org.opencontainers.image.revision=271caaa774e4`, khớp `releases/current`.

Đối chiếu mã nguồn: `271caaa` là commit SEO trên `release/qld-vps-full`; 7 file của patch
`47c82a4` **giống hệt** trên commit này (`git diff 47c82a4 271caaa -- <7 file>` rỗng).
Bản live có đúng các chunk JS dùng chung của lần build `271caaa`
(ví dụ `/_next/static/chunks/61-b46bb3398597d0a9.js`,
`bc6d8c37-0b3b0522a5d19b6c.js`).

→ **QLD-55 và QLD-54 đã được giải quyết trên bản đang chạy**: patch P0 có mặt, image là
ARM64 và container healthy.

---

## 2. Kết quả 12 điểm checklist §3

| # | Kiểm tra | Thực tế | Kết quả |
|---|---|---|---|
| 1 | `/robots.txt` | `200 text/plain`, 177 B | ✅ |
| 2 | robots chặn đúng | `Disallow: /api/`, `/onboarding`, `/hom-nay`, `/nhat-ky`, `/can-nang`, `/ho-so`, `/bao-cao`, `/cong-thuc`; **không** có `Sitemap:` | ✅ |
| 3 | `/sitemap.xml` | `200 application/xml` | ✅ |
| 4 | sitemap rỗng có chủ đích | `<urlset …></urlset>`, 0 `<url>` | ✅ |
| 5 | `/dang-nhap` noindex | `noindex, nofollow, nocache` | ✅ |
| 6 | Googlebot cũng noindex | `noindex, nofollow, noimageindex` | ✅ |
| 7 | `/` không index | `307 → /dang-nhap` | ✅ |
| 8 | `/onboarding` noindex | `307 → /dang-nhap`, HTML trả kèm meta noindex | ✅ |
| 9 | title mặc định | `Đăng nhập · NutriTrack` | ✅ |
| 10 | OG/Twitter | có `og:site_name`, `og:locale`, `og:type`, `twitter:card`; **thiếu `og:image` / `twitter:image`** | ⚠️ một phần |
| 11 | `og:url` đúng origin | **không có thẻ `og:url`** | ❌ |
| 12 | không lộ dữ liệu nội bộ | 0 lần `ownerId` / `nameUnaccented` | ✅ |

Các trang auth còn lại (`/dang-ky`, `/quen-mat-khau`, `/dat-lai-mat-khau`) đều trả
`200` + `noindex, nofollow, nocache`. Các trang app (`/hom-nay`, `/nhat-ky`, `/ho-so`)
`307 → /dang-nhap` khi chưa đăng nhập.

**Đánh giá:** phần P0 đã đạt đúng thiết kế. Sitemap rỗng và không có dòng `Sitemap:` là
**có chủ đích** cho tới khi P1 mở route public — không sửa, không submit.

---

## 3. Phát hiện ngoài checklist

### 3.1 🔴 P0 — HTTP không redirect sang HTTPS (chặn launch)

```
$ curl -s -o /dev/null -w '%{http_code}\n' http://nutritrack.khuatminh.com/dang-nhap
200
$ curl -s -o /dev/null -D - http://nutritrack.khuatminh.com/ | grep -i '^location'
location: /dang-nhap
```

- Bản `http://` phục vụ **nguyên trang** (17.579 B), không phải redirect.
- Form đăng nhập có `action=""` → submit về **cùng origin HTTP**, tức mật khẩu đi qua
  kết nối không mã hoá nếu người dùng gõ `http://`.
- `/robots.txt` và `/sitemap.xml` cũng trả `200` qua HTTP (hai origin cùng nội dung).
- HSTS `max-age=63072000; includeSubDomains` **chỉ có tác dụng sau khi trình duyệt đã
  nhận được response HTTPS**; lần truy cập HTTP đầu tiên không được bảo vệ.
- Về SEO: khi P1 mở trang public, mỗi URL sẽ có bản HTTP + HTTPS; không có canonical
  nào trỏ về HTTPS ở các trang hiện tại, nên tín hiệu bị tách.

**Cách sửa (Cloudflare dashboard, quyền của Board):**

1. Cloudflare → zone `khuatminh.com` → **SSL/TLS → Edge Certificates**.
2. Bật **Always Use HTTPS** = On. (Không thay thế bằng "Automatic HTTPS Rewrites" —
   tính năng đó chỉ sửa link trong HTML, không chặn request HTTP ban đầu.)
3. Giữ nguyên Cloudflare Tunnel; không cần mở cổng 80/443 trên Oracle VCN.
4. Kiểm tra lại:

   ```bash
   curl -sI http://nutritrack.khuatminh.com/dang-nhap | head -2
   # kỳ vọng: 301/308 + location: https://nutritrack.khuatminh.com/dang-nhap
   curl -s -o /dev/null -w '%{http_code}\n' http://nutritrack.khuatminh.com/robots.txt
   # kỳ vọng: 301/308 (không phải 200)
   ```

5. Sau khi mọi subdomain đều HTTPS: cân nhắc thêm `preload` vào HSTS. **Không** bật
   preload trước khi chắc chắn; danh sách preload rất khó gỡ.

### 3.2 🟡 P1 — Ảnh chia sẻ và `og:url`

- Không có `og:image` / `twitter:image`, nhưng `twitter:card = summary_large_image`.
  Khi chia sẻ link lên Facebook/Zalo/X, thẻ sẽ trống ảnh.
- Không có `og:url`. Với trang `noindex` hiện tại rủi ro thấp, nhưng khi có landing/P1
  thì `og:url` là thẻ chuẩn để gộp tín hiệu.
- Đề xuất: 1 ảnh OG 1200×630 (dùng chung), khai báo `openGraph.images` +
  `twitter.images` trong `src/app/layout.tsx`; thêm `openGraph.url` cho từng trang public.
  Việc này **không** chặn deploy hiện tại.

### 3.3 🟡 P1 — Meta description mặc định chứa claim chưa chốt

Description gốc đang là:

> "Tra calo và macro của **289 món Việt**, ghi bữa ăn **trong 30 giây**. Số liệu tham
> khảo từ Viện Dinh dưỡng và USDA FDC."

- Con số 289 chưa được chốt (C3/F4: PRD có 300/700/1500, seed đo được 289).
- "trong 30 giây" là mục tiêu chất lượng (PRD M2), **chưa có biên bản đo**; cùng nhóm
  với F2 "ba thao tác" đang bị chặn trong `social/claims-register.md`.
- Hiện chỉ xuất hiện trên trang `noindex`, nên **chưa có rủi ro index**. Nhưng nếu bất kỳ
  trang public P1 nào kế thừa description gốc, claim sẽ thành công khai.
- Việc cần làm khi code P1: mỗi trang `/calo/[slug]` phải tự đặt `description` riêng
  (đã yêu cầu trong `seo-p1-calo-route-spec.md` §3), và thay description gốc bằng câu
  không có số món/thời gian cho tới khi có số liệu đo.

### 3.4 🟢 P2 — Lỗi nhỏ, sửa cùng lượt P1

| Vấn đề | Bằng chứng | Đề xuất |
|---|---|---|
| `/favicon.ico` 404 | `HTTP 404 text/html` | thêm `src/app/icon.svg` hoặc `public/favicon.ico` |
| Trang 404 có **2 thẻ `<title>`** | `404: This page could not be found.` + `NutriTrack — Đếm calo món Việt` | thêm `src/app/not-found.tsx` đặt title riêng |
| `manifest.webmanifest` 404 | `HTTP 404` | không bắt buộc cho MVP; bỏ qua nếu chưa làm PWA |
| `x-powered-by: Next.js` | header response | tắt `poweredByHeader` (bảo mật, không phải SEO) |
| `robots.txt` cache 4 giờ | `cache-control: public, max-age=14400` | chấp nhận được; khi đổi robots phải chờ tối đa 4 h hoặc purge Cloudflare |

### 3.5 Ghi nhận tích cực

- HTTPS hợp lệ, HTTP/2, nén gzip, TTFB 0,2–0,3 s từ HKG.
- Static asset `cache-control: public, max-age=31536000, immutable` + Cloudflare HIT.
- `lang="vi"`, viewport, theme-color light/dark đúng.
- 404 trả đúng `404` + `noindex`; `/dang-nhap/` (có slash) `308 → /dang-nhap`.
- Không có `x-robots-tag` mâu thuẫn; không lộ `ownerId`/`nameUnaccented` trong HTML.
- `www.nutritrack.khuatminh.com` không phân giải — không tạo origin trùng. Nếu sau này
  thêm `www`, phải redirect 301 về non-`www` (hoặc ngược lại) và khai báo trong GSC.

---

## 4. Search Console — điều kiện D3 đã đạt

Trước đây D3 (domain/`APP_URL`) là điều kiện chặn. Nay đã có domain HTTPS ổn định
`nutritrack.khuatminh.com` và `APP_URL` đúng. Việc còn lại cần người có quyền DNS:

1. Tạo **Domain property** `khuatminh.com` (hoặc URL-prefix `https://nutritrack.khuatminh.com/`)
   bằng bản ghi DNS TXT do Google cấp. SEO **không tự thêm bản ghi DNS**.
2. **Chưa submit sitemap** — sitemap đang rỗng có chủ đích (§2 điểm 4). Chỉ submit sau khi
   P1 publish và `PUBLIC_ROUTES` có ít nhất một URL.
3. Xác nhận index đúng kỳ vọng: gần như 0 trang public; `/dang-nhap`, `/hom-nay`… xuất hiện
   ở mục "Excluded by noindex tag" là **tín hiệu tốt**.

---

## 5. Vì sao QLD-55 vẫn `blocked` dù việc đã xong

QLD-55 được tạo lúc premise còn đúng: bản bàn giao `e3f57e6` và nhánh `ops/qld-51-vps-deploy`
chưa có patch. Sau đó `release/qld-vps-full` được dựng thêm patch ARM64 + SEO và **đã deploy
thành công** (`271caaa`, healthy 7 giờ). Issue không tự cập nhật vì:

- QLD-55 đang gán cho Tech Lead và bị đánh dấu `blocked`/`stranded` (runtime pause);
- lượt chạy này **không có scope issue** nên không thể comment/PATCH QLD-55.

Đề nghị Board/Tech Lead:

1. Đóng **QLD-55** với bằng chứng §1–§2 (AC "commit deploy chứa đủ 7 file, tsc/build pass,
   SHA ghi trên QLD-53" đã đạt; SHA thực tế `271caaa774e4`).
2. Đóng **QLD-54** — image đang chạy là ARM64 (`nutritrack:271caaa774e4`, container healthy).
3. Ghi SHA `271caaa774e4` + URL vào QLD-53 thay cho `e3f57e6`.
4. Mở việc Cloudflare **Always Use HTTPS** (§3.1) — đây là việc thật sự còn lại.

---

## 6. Việc tiếp theo

| # | Việc | Người làm | Chặn gì |
|---|---|---|---|
| 1 | Bật Always Use HTTPS + kiểm tra redirect (**QLD-63**) | Board (Cloudflare) | launch an toàn; P1 public |
| 2 | Đóng QLD-55/QLD-54, ghi SHA `271caaa774e4` vào QLD-53 | Board/Tech Lead | sổ trạng thái |
| 3 | Tạo ảnh OG 1200×630 + khai báo `og:image`/`og:url` | Designer + FE | chia sẻ link |
| 4 | Thay description gốc (bỏ "289 món"/"30 giây") khi làm P1 | Content + SEO | claim công khai |
| 5 | favicon + `not-found.tsx` + tắt `x-powered-by` | FE | P2 |
| 6 | Search Console Domain property (DNS TXT) | Board | đo lường index |
| 7 | Duyệt D1/D2 rồi mở task code P1 `/calo/[slug]` | Board/CPO | tăng trưởng organic |

---

## 7. Lệnh tái lập

```bash
BASE=https://nutritrack.khuatminh.com

# 12 điểm
for p in /robots.txt /sitemap.xml /dang-nhap /onboarding / /calo; do
  printf '%-14s ' "$p"
  curl -s -o /dev/null -w '%{http_code} %{content_type} -> %{redirect_url}\n' "$BASE$p"
done
curl -s "$BASE/robots.txt"
curl -s "$BASE/sitemap.xml"
curl -s "$BASE/dang-nhap" | grep -o '<meta name="\(robots\|googlebot\)"[^>]*>'

# Lỗi HTTP (kỳ vọng sau khi sửa: 301/308, hiện tại: 200)
curl -sI http://nutritrack.khuatminh.com/dang-nhap | head -2

# SHA đang chạy (chỉ đọc)
ssh oracle-vps 'cat /opt/nutritrack/releases/current; grep ^APP_URL= /opt/nutritrack/.env'
```
