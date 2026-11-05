# NutriTrack — Checklist SEO sau triển khai (post-deploy)

> **Người lập:** SEO & Growth · **Ngày:** 05/11/2026
> **Liên quan:** [QLD-50](/QLD/issues/QLD-50) (patch P0 `47c82a4`), [QLD-53](/QLD/issues/QLD-53) (deploy VPS), [QLD-54](/QLD/issues/QLD-54) (ARM64)
> **Tài liệu gốc:** `seo-baseline-audit.md` (audit trước sửa) · `seo-p1-calo-route-spec.md` (spec P1)
> **Trạng thái:** runbook cho lượt deploy. Không thay đổi code, không deploy, không submit gì lên Google.

---

## 0. Tình trạng tại thời điểm viết (05/11/2026 — cập nhật sau deploy)

> **Đã deploy xong.** Bản live <https://nutritrack.khuatminh.com> chạy SHA `271caaa774e4`
> (`release/qld-vps-full`), có đủ patch P0, `APP_URL` đúng. Kết quả 12 điểm: **10 đạt ·
> 1 đạt một phần · 1 thiếu** (`og:url`). Chi tiết + bằng chứng:
> `live-seo-audit-2026-11-05.md`.

| Hạng mục | Giá trị đang chạy | Ghi chú |
|---|---|---|
| URL | `https://nutritrack.khuatminh.com` | Cloudflare Tunnel → Caddy → Next.js |
| SHA deploy | `271caaa774e4` | ghi trong `releases/current`, khớp label image |
| `APP_URL` | `https://nutritrack.khuatminh.com` | đúng, không phải `localhost` |
| Patch SEO P0 | **có** (7/7 file) | `robots.txt` 200, `sitemap.xml` 200, auth/app noindex |
| Sitemap | rỗng có chủ đích | chưa submit Search Console |
| Việc còn chặn | **HTTP chưa redirect HTTPS** | `http://…/dang-nhap` trả 200; xem audit §3.1 |

Lịch sử: trước khi `release/qld-vps-full` được dựng, `feat/nutritrack-mvp` @ `e3f57e6` và
`ops/qld-51-vps-deploy` @ `fd1d6d3` **không** có patch; `git apply --check` khi đó pass sạch 7/7 file.
Nay không cần áp patch thủ công nữa — bản đang chạy đã có.

**Việc cần làm trước khi coi là “SEO xong”:** bật Always Use HTTPS (§3.1 của audit), thêm
`og:image`/`og:url`, và thay meta description gốc có “289 món”/“30 giây” trước khi mở trang public P1.

---

## 1. Trước khi deploy — điều kiện chặn (5 phút)

> Bản đang chạy (`271caaa`) **đã có** patch, nên mục này chỉ dùng khi deploy lại một nhánh
> khác hoặc rollback về commit cũ.

### 1.1 Xác nhận patch đã có trên nhánh sẽ deploy

```bash
cd <worktree-deploy>
git ls-tree -r --name-only HEAD | grep -E 'src/(lib/seo|app/(robots|sitemap))'
```

Kỳ vọng **3 dòng**: `src/lib/seo.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`.
Thiếu dòng nào ⇒ patch chưa có, dừng và xử lý theo §1.2.

### 1.2 Cách tích hợp (chọn một)

```bash
# Cách A — cherry-pick (giữ nguyên tác giả/commit)
git checkout feat/nutritrack-mvp
git cherry-pick 47c82a4df38e9b3fb1ea1625ba0f6c2503bc66f1

# Cách B — áp artifact patch đi kèm QLD-50
git am /path/to/qld-50-seo-p0.patch
```

Sau khi tích hợp, chạy lại kiểm tra tối thiểu của repo (không cần bộ test mới):

```bash
npx tsc --noEmit          # kỳ vọng exit 0
npx next build            # kỳ vọng build thành công, không lỗi route mới
```

Nếu `robots.ts`/`sitemap.ts` báo lỗi import `@/lib/seo`, kiểm tra `tsconfig.json` có alias `@/*` → `src/*`
(repo hiện có). Không sửa gì khác trong patch.

### 1.3 Ghi SHA deploy

Board ghi SHA **sau khi** tích hợp vào comment bàn giao QLD-53 (không dùng SHA `e3f57e6` cũ).
Nếu Board quyết định deploy trước rồi mới tích hợp, ghi rõ "deploy không kèm SEO P0" để lượt sau
không kiểm tra nhầm.

---

## 2. Biến môi trường — `APP_URL`

`src/lib/seo.ts` lấy `process.env.APP_URL`, mặc định `http://localhost:3000` nếu thiếu.

| Tình huống | `APP_URL` đúng | Ghi chú |
|---|---|---|
| Có domain HTTPS | `https://nutritrack.vn` | origin, **không** có dấu `/` cuối, không có path |
| Chỉ có IP tạm | `http://129.221.247.213` | chỉ để chạy thử; **không** submit Search Console |
| Subdomain staging | `https://staging.nutritrack.vn` | phải `noindex` (xem §4.3) |

Quy tắc:

- Sai `APP_URL` ⇒ `metadataBase`, `og:url` và (khi có trang public) `Sitemap:` trỏ sai origin.
- Không đặt `APP_URL` ở giá trị `localhost` trên môi trường thật.
- Đổi `APP_URL` phải **restart/redeploy**; không chỉ sửa file `.env` đang chạy.
- Không commit giá trị thật vào repo; chỉ đặt trong `.env` của VPS.

---

## 3. Sau khi deploy — 12 điểm kiểm tra

Chạy sau khi có URL HTTPS. Thay `BASE` bằng origin thật.

```bash
BASE="https://<origin-that>"
```

| # | Kiểm tra | Lệnh | Đạt khi |
|---|---|---|---|
| 1 | robots.txt tồn tại | `curl -s -o /dev/null -w '%{http_code} %{content_type}\n' "$BASE/robots.txt"` | `200 text/plain` |
| 2 | robots.txt chặn đúng | `curl -s "$BASE/robots.txt"` | có `Disallow: /api/`, `/hom-nay`, `/nhat-ky`, `/can-nang`, `/ho-so`, `/bao-cao`, `/cong-thuc`, `/onboarding`; **không** có dòng `Sitemap:` khi chưa có trang public |
| 3 | sitemap.xml hợp lệ | `curl -s -o /dev/null -w '%{http_code} %{content_type}\n' "$BASE/sitemap.xml"` | `200 application/xml` |
| 4 | sitemap rỗng có chủ đích | `curl -s "$BASE/sitemap.xml"` | `<urlset ...></urlset>` không có `<url>`; **không** 404, không lỗi XML |
| 5 | Trang đăng nhập noindex | `curl -s "$BASE/dang-nhap" \| grep -o '<meta name="robots"[^>]*>'` | `noindex, nofollow, nocache` |
| 6 | Googlebot cũng bị chặn | `curl -s "$BASE/dang-nhap" \| grep -o '<meta name="googlebot"[^>]*>'` | `noindex, nofollow, noimageindex` |
| 7 | `/` không index | `curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' "$BASE/"` | `307`/`308` → `/dang-nhap` (hoặc `/hom-nay` nếu có session) |
| 8 | Onboarding noindex | `curl -s "$BASE/onboarding" \| grep -c 'noindex'` | ≥ 1 (nếu 307 về đăng nhập cũng đạt) |
| 9 | Title/description mặc định | `curl -s "$BASE/dang-nhap" \| grep -o '<title>[^<]*</title>'` | `Đăng nhập · NutriTrack` |
| 10 | OG/Twitter có mặt | `curl -s "$BASE/dang-nhap" \| grep -o 'property="og:[^"]*"\|name="twitter:[^"]*"' \| sort -u` | có `og:site_name`, `og:locale`, `twitter:card` |
| 11 | `og:url` đúng origin | `curl -s "$BASE/dang-nhap" \| grep -o 'property="og:url" content="[^"]*"'` | origin = `$BASE` (không `localhost`) |
| 12 | Không lộ dữ liệu nội bộ | `curl -s "$BASE/dang-nhap" \| grep -ci 'ownerId\|nameUnaccented'` | `0` |

### 3.1 Kết quả mẫu khi patch ĐÃ tích hợp

```
robots 200 text/plain
sitemap 200 application/xml
<title>Đăng nhập · NutriTrack</title>
<meta name="robots" content="noindex, nofollow, nocache"/>
<meta name="googlebot" content="noindex, nofollow, noimageindex"/>
```

### 3.2 Nếu 1–12 trượt

| Triệu chứng | Nguyên nhân thường gặp | Xử lý |
|---|---|---|
| `/robots.txt` 404 | chưa tích hợp patch, hoặc build cũ còn chạy | kiểm tra SHA đang chạy; rebuild từ commit có `src/app/robots.ts` |
| `/sitemap.xml` 404 | như trên | như trên |
| `og:url` ra `localhost:3000` | thiếu `APP_URL` lúc chạy | đặt biến + restart |
| robots.txt có `Sitemap:` trỏ sitemap rỗng | `PUBLIC_ROUTES` bị sửa sớm | để rỗng tới khi P1 publish (xem `seo-p1-calo-route-spec.md`) |
| `/dang-nhap` vẫn indexable | layout nhóm `(auth)` chưa có `NOINDEX` | kiểm tra file đã áp đủ 7 file của patch |
| Trang lỗi 500 | CSP/middleware chặn route mới | xem log app; `robots.txt`/`sitemap.xml` không cần nonce |

---

## 4. Search Console & indexing — chỉ sau khi có domain

Điều kiện: có domain HTTPS ổn định (D3 trong QLD-50). **Không** làm mục này khi chỉ có IP.

### 4.1 Xác minh quyền sở hữu

- Ưu tiên **Domain property** (DNS TXT) — phủ cả `www` và non-`www`, không phụ thuộc file HTML.
- Phương án dự phòng: **URL prefix** + file HTML ở `public/` hoặc meta tag trong layout.
- Người có quyền DNS: chủ dự án/Board. SEO không tự thêm bản ghi DNS.

### 4.2 Submit sitemap

- Chỉ submit `https://<domain>/sitemap.xml` **khi** `PUBLIC_ROUTES` không rỗng (P1 đã publish).
- Sitemap rỗng hiện tại **không cần** submit; submit sitemap rỗng chỉ tạo tín hiệu "site không có trang".

### 4.3 Chống index nhầm môi trường phụ

Nếu có staging/subdomain:

- Đặt `APP_URL` đúng origin staging (không dùng chung domain production).
- Thêm `X-Robots-Tag: noindex` ở reverse proxy cho host staging, **hoặc** chặn bằng Basic Auth.
- Không dùng `robots.txt` làm lớp bảo vệ duy nhất cho staging.

### 4.4 Việc chỉ làm khi P1 được duyệt (D1)

- Publish `/calo` + `/calo/[slug]` theo `seo-p1-calo-route-spec.md`.
- Thêm route vào `PUBLIC_ROUTES`, kiểm tra lại §3 (lúc đó sitemap **phải** có `<url>`).
- Canonical từng trang, JSON-LD `NutritionInformation`, internal link hub ↔ detail.

---

## 5. Theo dõi tuần đầu sau deploy

Không đặt KPI khi chưa có baseline; chỉ ghi nhận.

| Chỉ số | Lấy ở đâu | Cách đọc |
|---|---|---|
| Số trang được index | Search Console → Pages | Kỳ vọng: rất ít/0 (đúng thiết kế — chưa có trang public) |
| Trang bị loại trừ "Excluded by noindex" | Pages → chi tiết | Phải thấy `/dang-nhap`, `/hom-nay`… Đây là **tín hiệu tốt** |
| Lỗi robots.txt | Settings → robots.txt | Phải là "Success" / đọc được |
| Lỗi crawl 5xx/4xx | Pages | 0 lỗi 5xx; 404 chỉ chấp nhận với asset cũ |
| Core Web Vitals (field) | CWV report | Trống là bình thường (chưa đủ traffic) |

Ghi chú: Google có thể mất vài ngày mới đọc lại `robots.txt`/`noindex`. Không "kiểm tra lại sau 1 giờ"
rồi kết luận patch sai.

---

## 6. Điều không làm ở bước này

- Không submit sitemap rỗng, không gửi "Request indexing" cho trang sau đăng nhập.
- Không tạo trang public nào (`/calo`, blog, landing) khi D1/D2 chưa được duyệt.
- Không dùng IP tạm làm property chính trong Search Console.
- Không thêm `canonical` ở root layout (sẽ lan sang mọi trang và gây canonical sai).
- Không sửa số liệu dinh dưỡng trong seed để "đẹp SEO".

---

## 7. Lệnh tái lập toàn bộ (copy-paste)

```bash
# 1) Patch có sẵn trên nhánh?
git ls-tree -r --name-only HEAD | grep -E 'src/(lib/seo|app/(robots|sitemap))'

# 2) Áp thử patch vào bản sạch (không sửa file)
git apply --check docs/marketing/qld-50-seo-p0.patch

# 3) Sau deploy
BASE="https://<origin>"
for p in /robots.txt /sitemap.xml /dang-nhap /onboarding /; do
  printf '%-14s ' "$p"
  curl -s -o /dev/null -w '%{http_code} %{content_type} -> %{redirect_url}\n' "$BASE$p"
done
curl -s "$BASE/dang-nhap" | grep -o '<meta name="\(robots\|googlebot\)"[^>]*>'
```
