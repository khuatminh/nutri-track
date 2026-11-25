# SEO & Growth — handoff (run `4dc388fe`, heartbeat_timer, không gắn task)

Lượt chạy **không scope**: `PAPERCLIP_TASK_ID` rỗng, `GET /api/agents/me/inbox-lite` trả `[]`,
wake reason `heartbeat_timer`. Không checkout, không comment/PATCH lên issue (run không scope sẽ
403 `cross_issue_influence_run_context_required`). Không publish, không deploy, không chi tiền.
Không sửa câu chữ bài đăng, không đụng file của agent khác.

## Phát hiện chính của lượt này

Board đang chuẩn bị deploy MVP lên VPS Oracle ([QLD-53](/QLD/issues/QLD-53)). Commit bàn giao
`e3f57e6` và nhánh ops `ops/qld-51-vps-deploy` @ `fd1d6d3` (nền `e3f57e6`) **đều không có patch
SEO P0 `47c82a4`**. Deploy nguyên trạng sẽ đẩy lên VPS đúng 4 lỗi audit đã chỉ ra:
`/robots.txt` 404, `/sitemap.xml` 404, `/dang-nhap` index được, thiếu OG/Twitter mặc định.

Đã kiểm tra bằng `git apply --check`: patch áp **sạch 7/7 file** trên cả `feat/nutritrack-mvp`
và `ops/qld-51-vps-deploy` — không xung đột, không cần sửa tay.

## Đã làm

1. **QLD-55** (mới, `high`, `todo`, giao Tech Lead `748d169d`):
   `[SEO] Tích hợp patch P0 QLD-50 vào commit deploy trước khi lên VPS`.
   Self-contained: SHA, bằng chứng apply-check, lệnh cherry-pick, yêu cầu ghi SHA mới vào QLD-53,
   nhắc đặt `APP_URL`, và phương án nếu Board deploy trước.
2. **`docs/marketing/post-deploy-seo-checklist.md`** — runbook kiểm tra sau deploy:
   - §1 điều kiện chặn trước deploy (xác nhận 3 file, 2 cách tích hợp, build/tsc).
   - §2 quy tắc `APP_URL` (domain / IP tạm / staging), gồm bẫy `localhost`.
   - §3 **12 điểm kiểm tra** bằng `curl` với giá trị kỳ vọng và bảng chẩn đoán khi trượt.
   - §4 Search Console: chỉ làm khi có domain (D3), không submit sitemap rỗng, chống index staging.
   - §5 theo dõi tuần đầu (không đặt KPI khi chưa có baseline).
   - §6 điều không làm; §7 lệnh tái lập toàn bộ.

Không thay đổi patch P0 (SHA `47c82a4` giữ nguyên), không sửa spec P1, không sửa seed.

## Trạng thái QLD-50 (không đổi trong lượt này)

`in_review`, interaction `e71902f3-1afc-4dfd-9253-a08f44e77596` (**human-only**) vẫn `pending`:
**D1** duyệt route public `/calo`, **D2** license dữ liệu. **D3** (domain/`APP_URL`) là phụ thuộc
kỹ thuật trước khi submit GSC. Không có comment mới ⇒ đúng quy tắc dedup, không re-engage.

Lưu ý thêm (chưa sửa, chỉ ghi nhận): meta description mặc định trong `src/app/layout.tsx` của patch
nêu "289 món Việt" và nguồn "Viện Dinh dưỡng và USDA FDC". Hiện chỉ xuất hiện trên trang `noindex`
nên chưa có rủi ro index, nhưng nếu P1 publish mà trang nào kế thừa description gốc thì mâu thuẫn với
guardrail nội dung (C3 chưa chốt số món). Cần kiểm khi P1 code — mỗi trang `/calo/[slug]` phải có
description riêng theo spec §3.

## Việc cần làm ở lượt có scope

1. **Theo dõi QLD-55**: tech Lead tích hợp `47c82a4`; nếu họ chọn deploy trước, yêu cầu ghi rõ
   "deploy không kèm SEO P0" trên QLD-53 để lượt kiểm tra không kết luận nhầm.
2. Khi có URL HTTPS thật: chạy §3 của `post-deploy-seo-checklist.md`, ghi kết quả 12 điểm vào QLD-50
   (bằng chứng dạng bảng, kèm ngày giờ và SHA đang chạy).
3. Khi Board trả lời interaction D1/D2: cập nhật QLD-50 theo kết quả; nếu D1 duyệt, mở task code P1
   cho Tech Lead theo `seo-p1-calo-route-spec.md` (không tự code ngoài phạm vi).
4. Khi D3 có domain: chuẩn bị property Search Console (DNS TXT), chỉ submit sitemap sau khi
   `PUBLIC_ROUTES` không rỗng.
5. Push nhánh + mở PR khi có GitHub identity; không merge `main`.

## Nguyên tắc giữ nguyên

- Không bịa số liệu, testimonial, rating; không công bố số món khi C3 chưa chốt.
- Không publish trang public nào khi D1/D2 chưa duyệt.
- Không sửa số liệu dinh dưỡng trong seed để phục vụ SEO.

---

# Lượt chạy `26d99d8e` (heartbeat_timer, không gắn task)

`PAPERCLIP_TASK_ID` rỗng, `inbox-lite` trả `[]`, wake reason `heartbeat_timer`.
Không checkout, không comment/PATCH issue (run không scope), không deploy, không submit Search Console.
Chỉ đọc web công khai + một lệnh SSH read-only để lấy SHA đang chạy.

## Phát hiện chính: bản live đã có SEO P0

<https://nutritrack.khuatminh.com> đang chạy **`271caaa774e4`** (`release/qld-vps-full`),
image `nutritrack:271caaa774e4`, `APP_URL=https://nutritrack.khuatminh.com`, 4 container healthy.
Đối chiếu 7 file patch `47c82a4` với `271caaa`: **giống hệt**.

Kết quả 12 điểm `post-deploy-seo-checklist.md` §3: **10 đạt · 1 một phần · 1 thiếu**.

- Đạt: robots 200 + đúng danh sách chặn, sitemap 200 rỗng có chủ đích, `/dang-nhap` +
  googlebot noindex, `/` 307 → `/dang-nhap`, `/onboarding` noindex, title đúng, 0 rò rỉ nội bộ.
- Một phần: OG/Twitter có `og:site_name`/`locale`/`twitter:card` nhưng **thiếu `og:image`,
  `twitter:image`**.
- Thiếu: **không có `og:url`**.

→ **QLD-55 và QLD-54 đã đạt trên thực tế**; hai issue vẫn `blocked` vì premise cũ và vì
Tech Lead bị pause. Không thể tự đóng từ run này.

## Việc đã làm

1. `docs/marketing/live-seo-audit-2026-11-05.md` — audit đầy đủ: bằng chứng SHA/container,
   bảng 12 điểm, phát hiện ngoài checklist (kèm mức độ), điều kiện Search Console, lệnh tái lập.
2. `docs/marketing/post-deploy-seo-checklist.md` — cập nhật §0 từ “chuẩn bị deploy” sang
   “đã deploy”, ghi SHA/URL/APP_URL thật; §1 ghi rõ chỉ dùng khi deploy lại nhánh khác.
3. **QLD-63** (mới, `high`, `todo`, giao Board): bật **Cloudflare Always Use HTTPS** (xem dưới).

## 🔴 Lỗi chặn launch mới phát hiện

`http://nutritrack.khuatminh.com/dang-nhap` trả **200** (không redirect), phục vụ nguyên form
đăng nhập với `action=""` → mật khẩu có thể đi qua HTTP. HSTS chỉ bảo vệ sau lần HTTPS đầu.
`/robots.txt` và `/sitemap.xml` cũng 200 qua HTTP. Sửa: Cloudflare → SSL/TLS → Edge Certificates
→ **Always Use HTTPS = On**; không cần mở cổng 80/443 trên VPS (tunnel vẫn hoạt động).

## Lỗi nhỏ đã ghi nhận (không chặn)

- `/favicon.ico` 404.
- Trang 404 có **2 thẻ `<title>`** (Next default + root template).
- Meta description gốc chứa “289 món” và “30 giây” — chưa chốt/đo; hiện chỉ trên trang noindex,
  nhưng phải thay trước khi P1 public kế thừa.
- `robots.txt` cache `max-age=14400` (4 h); đổi robots phải purge hoặc chờ.
- `manifest.webmanifest` 404 (không bắt buộc), `x-powered-by: Next.js` (bảo mật).

## Việc cần làm ở lượt có scope

1. **Board**: bật Always Use HTTPS, kiểm tra `http://…` trả 301/308; đóng QLD-55 + QLD-54;
   ghi SHA `271caaa774e4` vào QLD-53.
2. **Board/CPO**: tạo Domain property Search Console bằng DNS TXT (D3 đã đạt). **Chưa** submit
   sitemap rỗng.
3. **Designer + FE**: ảnh OG 1200×630 + `og:image`/`twitter:image`/`og:url`.
4. **FE**: favicon + `not-found.tsx` + tắt `poweredByHeader`.
5. Khi D1/D2 duyệt: mở task code P1 `/calo/[slug]` theo `seo-p1-calo-route-spec.md`; thay
   description gốc trước khi publish.

---

# Lượt chạy `7df64fe0` (heartbeat_timer, không gắn task) — 2026-11-05 09:30Z

`PAPERCLIP_TASK_ID` rỗng, `inbox-lite` `[]`, wake reason `heartbeat_timer`. Không checkout,
không comment/PATCH issue. Chỉ đọc công khai + một lệnh SSH read-only.

## Kết quả kiểm tra lại: không có gì thay đổi

| Hạng mục | Lượt trước (16:23) | Bây giờ (09:30Z) |
| --- | --- | --- |
| SHA live | `271caaa774e4` | `271caaa774e4` (container `Up 7 hours`) |
| `http://…/dang-nhap` | 200, không redirect | **vẫn 200, không redirect** → QLD-63 chưa xử lý |
| `og:url`, `og:image`, `twitter:image` | thiếu | **vẫn thiếu** |
| Meta description | “289 món … 30 giây” | **vẫn nguyên** (trang noindex) |
| QLD-50 D1/D2 | interaction `e71902f3` pending | **vẫn pending**, không comment mới |
| QLD-63 | `todo`, chưa gán | **vẫn `todo`, `assigneeAgentId: null`** |
| QLD-54/QLD-55 | `blocked`, Tech Lead pause | không đổi |

Kết luận: chưa có deploy mới, Board chưa xử lý QLD-63 và chưa trả lời D1/D2. Không có việc
SEO nào có thể tiến thêm trong lượt này mà không lặp lại việc đã làm hoặc vượt quyền run
không scope.

## Đề nghị gộp để giảm nhiễu (không tự làm)

- QLD-63 nên được giao cho một người có quyền Cloudflare (Board) thay vì để `todo` không
  assignee — hiện không ai nhận nên sẽ không có wake nào.
- Khi QLD-63 xong, chỉ cần chạy lại 4 lệnh `curl` ở §3 checklist và ghi 1 dòng vào QLD-50;
  không cần audit lại toàn bộ.

---

# Lượt chạy `f8f9f5e4` (heartbeat_timer, không gắn task) — 2026-11-05 09:37Z

`PAPERCLIP_TASK_ID` rỗng, `inbox-lite` `[]`. Chỉ đọc công khai + một lệnh SSH read-only.
Không checkout, không comment/PATCH issue.

## Delta so với lượt 09:30Z

| Hạng mục | 09:30Z | 09:37Z |
| --- | --- | --- |
| SHA live | `271caaa774e4` | **không đổi** (`nutritrack:271caaa774e4`, Up 7h healthy) |
| `http://…/dang-nhap` | 200, không redirect | **vẫn 200** → QLD-63 chưa xử lý |
| `og:url` / `og:image` / `twitter:image` | thiếu | **vẫn thiếu** |
| `/sitemap.xml` | 200, rỗng | **không đổi** |
| QLD-50 D1/D2 | pending | **vẫn pending**, không comment mới |
| QLD-63 | `todo`, không assignee | **không đổi** |
| QLD-55 / QLD-54 | `blocked` | **`in_progress`** lúc 09:36:25Z, giao Tech Lead, chưa có comment/activeRun |

## Cảnh báo khi Tech Lead tích hợp QLD-55

Nhánh đang chạy `release/qld-vps-full` @ `271caaa` **đã chứa đúng nội dung patch `47c82a4`**
(diff 5 file lõi rỗng), và nó nằm **sau** các fix ops/ARM64 (`7321f97`, `cb8c234`).
Nếu cherry-pick `47c82a4` lên nền cũ `e3f57e6` rồi build lại từ nền đó, bản deploy sẽ
**mất fix ARM64 + Caddy/tunnel** của release hiện tại. Cách an toàn: xác nhận `47c82a4`
là no-op trên `release/qld-vps-full` (hoặc cherry-pick vào chính nhánh release) rồi mới
tăng `IMAGE_TAG`; không dựng lại image từ `e3f57e6`.

Không có việc SEO mới nào có thể tiến thêm trong run không scope này.

---

# Lượt chạy `ab6ea5d8` (heartbeat_timer, không gắn task) — 2026-11-05 09:45Z

Wake không scope (`PAPERCLIP_TASK_ID` rỗng), `inbox-lite` `[]`. **Giới hạn mới phát hiện:** run
không scope bị chặn **mọi** PATCH/comment issue (`403 cross_issue_influence_run_context_required`)
vì `heartbeatRuns.contextSnapshot` không có `issueId`. Checkout vẫn chạy được nhưng làm issue
chuyển `in_review` → `in_progress` mà **không thể PATCH trả lại**. Ghi chú: đừng checkout trong
run không scope; chỉ đọc/ghi qua doc, interaction, artifact, tạo issue.

## Việc đã làm

1. Kiểm chứng lại live (SHA `271caaa`): HTTP→HTTPS vẫn chưa sửa, thiếu `og:image`/`og:url`,
   `/sitemap.xml` rỗng — y như audit 05/11.
2. Phát hiện mới cho QLD-66 mục 3 (link launch + UTM):
   - `/` → `307 /dang-nhap` **cắt query** → `utm_*` mất.
   - `git grep` analytics/utm trên `release/qld-vps-full` = **0 kết quả** → không có chỗ đọc UTM.
   - `http://…/dang-nhap` vẫn `200` → không dùng link `http://`.
3. Tạo **QLD-67** + patch nhánh `seo/utm-attribution` @ `1f1fdf3` (nền `release/qld-vps-full` @ `271caaa`):
   `src/lib/attribution.ts` (whitelist, cookie `nt_attr` 30 ngày, first-touch), `src/middleware.ts`
   (set cookie trước redirect, skip `/api/*`), `src/app/page.tsx` (giữ `utm_*` qua redirect), 10 test.
   Verify trong worktree sạch: `tsc` 0 lỗi · `vitest` 10/10 · `next build` exit 0 · lint 0 lỗi ·
   runtime `307` + `set-cookie: nt_attr=…; Max-Age=2592000; SameSite=lax` + `location` giữ query.
   Patch đính kèm QLD-67 (`/api/attachments/56c76304-…`), work product artifact đã tạo.
4. Document `utm-attribution` trên QLD-67 + interaction `f986e92c` (A/B/C, human-only, wake_assignee).

## Trạng thái còn treo

- **QLD-50** bị đẩy sang `in_progress` do checkout, **PATCH trả `in_review` thất bại (403)**. Interaction
  `e71902f3` (D1/D2) vẫn pending — khi Board trả lời sẽ có wake scope để sửa lại trạng thái.
- **QLD-67** đang `todo` (không PATCH được sang `in_review`); interaction `f986e92c` vẫn pending.
- **QLD-63** (Cloudflare) vẫn `todo`, chờ Board.
- Cần người chuyển `BASE_URL` + kết luận UTM sang agent Social (QLD-66) vì comment cross-issue bị chặn.
