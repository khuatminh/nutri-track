# NutriTrack — SEO Baseline & Kế hoạch từ khoá

> **Trạng thái:** bản nháp nội bộ, chuẩn bị trước. Chưa phải task chính thức, chưa đăng public, chưa chi tiền.
> **Cập nhật 05/11/2026:** đã thành task chính thức [QLD-50](/QLD/issues/QLD-50). Patch P0 + spec P1: `seo-p1-calo-route-spec.md` (nhánh `seo/qld-50-p0` @ `47c82a4`).
> **Người lập:** SEO & Growth (Growth Marketer) · **Ngày đo:** 05/11/2026 · **Bản dựng đo:** `feat/nutritrack-mvp` @ `5293671`
> **Phạm vi:** audit kỹ thuật on-page + nghiên cứu từ khoá + kế hoạch thử nghiệm. Không bao gồm nội dung public (cần Board duyệt).

---

## 1. Kết luận trong 3 dòng

1. **Hiện tại NutriTrack không có bề mặt nào cho SEO.** `/` trả `307 → /dang-nhap`; toàn bộ trang nội dung nằm sau đăng nhập. Google chỉ thấy 4 trang auth mỏng, gần như trùng nhau.
2. **Tài sản lớn nhất chưa được dùng:** 289 món Việt đã có `slug` sạch, kcal, macro, khẩu phần gram (đã kiểm chứng 289/289 — §2.2). Nhưng **chỉ 70 món ở mức tin cậy `high`**, và toàn bộ món đầu phễu (phở, bún chả, cơm tấm, bánh mì) chỉ ở mức `medium` → phải xác thực nguồn trước khi public nhóm đó.
3. **Chưa nên chạy growth experiment trả phí.** Ưu tiên 2–3 tuần tới là mở đúng 1 lớp trang public + đo bằng Search Console; mọi chỉ số volume dưới đây là **giả thuyết chưa kiểm chứng** (không có quyền truy cập Keyword Planner/Ahrefs).

---

## 2. Hiện trạng kỹ thuật (đo được, không suy đoán)

Đo trên bản dựng local đang chạy (`http://127.0.0.1:3000`), code tại `QLDA_PM-mvp`.

| # | Hạng mục | Kết quả | Bằng chứng |
|---|---|---|---|
| 1 | Trang chủ `/` | `307` → `/dang-nhap` | `curl -D - /` → `location: /dang-nhap` |
| 2 | Trang nội dung public | **Không có**. `(app)/*` đều `requireUser()` | `src/app/(app)/layout.tsx:11`, `src/app/(app)/cong-thuc/page.tsx:13` |
| 3 | `robots.txt` | **404** (rơi vào trang 404 HTML 9.6 KB) | `curl /robots.txt` → `404 text/html` |
| 4 | `sitemap.xml` | **404** | `curl /sitemap.xml` → `404 text/html` |
| 5 | `<title>` | Có, theo template `%s · NutriTrack` | `<title>Đăng nhập · NutriTrack</title>` |
| 6 | `<meta description>` | Dùng chung 1 câu cho mọi trang | `"Quản lý dinh dưỡng cá nhân cho người Việt"` |
| 7 | Canonical | **Không có** | không có `<link rel="canonical">` |
| 8 | Open Graph / Twitter card | **Không có** | không có `og:*`, `twitter:*` |
| 9 | `metadataBase` | **Không có** | `src/app/layout.tsx:14-17` |
| 10 | Structured data (JSON-LD) | **Không có** | không có `application/ld+json` |
| 11 | `lang` | `vi` ✓ | `<html lang="vi">` |
| 12 | Indexability trang auth | **Đang cho index** (mặc định), 4 trang gần trùng nội dung | không có `robots: { index: false }` |
| 13 | Font preload | **8 file woff2** preload ở mọi trang | header `link: …woff2` ×8 |
| 14 | Ảnh | Không dùng `<img>` (icon là SVG inline) → không có vấn đề alt | grep `src/**/*.tsx` |
| 15 | Bảo mật liên quan crawl | HSTS, CSP nonce, `X-Frame-Options: DENY` ✓ | response headers |

### 2.1 Hệ quả

- **Organic traffic kỳ vọng hiện tại = 0.** Không có URL nào vừa public vừa có nội dung.
- **Rủi ro index rác:** 4 trang auth (`/dang-nhap`, `/dang-ky`, `/quen-mat-khau`, `/dat-lai-mat-khau`) có thể được index thành 4 bản gần giống nhau, description trùng nhau.
- **Không có `metadataBase`** → khi thêm OG image, URL sẽ là tương đối và trình thu thập bỏ qua.
- **8 font preload** trên mọi trang là chi phí LCP không cần thiết (4 weight × 2 subset). Với trang nội dung dài, đây là điểm trừ Core Web Vitals.

### 2.2 Kiểm chứng dữ liệu món (đo trên seed, 05/11/2026)

Đo trực tiếp 16 file `prisma/seed/data/foods.vi.*.json` của bản dựng `feat/nutritrack-mvp` @ `5293671`.

| Hạng mục | Kết quả | Ý nghĩa cho SEO |
|---|---|---|
| Số bản ghi | **289** | Khớp con số đã dùng trong toàn bộ tài liệu |
| `slug` duy nhất / hợp lệ (`[a-z0-9-]`) | **289 / 289**, 0 trùng, 0 lỗi | URL `/calo/[slug]` dựng được ngay, không cần chuẩn hoá |
| 7 trường dinh dưỡng (kcal, protein, carb, fat, fiber, sugar, sodium) | **đủ 289/289** | Bảng macro render được cho mọi trang |
| Khẩu phần (`servings`) có `grams` | **289/289**, luôn có 1 khẩu phần `isDefault` | Tính được "1 tô = 550 g → 397 kcal", đúng khoảng trống SERP §4.1 |
| Độ tin cậy `confidence` | **high 70 · medium 134 · low 85** | Chỉ 24% dữ liệu đủ chắc để public không kèm cảnh báo |
| Nguồn `source` | **1 câu chung cho cả 289 món**, không có URL/trang nguồn riêng | Không đạt E-E-A-T nếu chỉ copy nguyên văn; cần citation theo món |
| Tên món dài nhất | 2 tên vượt 60 ký tự nếu ghép title cũ | Đã xử lý bằng mẫu title mới (§4.4) |

**Phát hiện quan trọng — xung đột giữa nhu cầu tìm kiếm và độ tin cậy dữ liệu:**

| Nhóm | Ví dụ | `confidence` |
|---|---|---|
| Món được search nhiều nhất (K1 đầu phễu) | Phở bò tái, Bún chả, Bánh mì thịt, Cơm tấm sườn nướng, Bánh xèo, Gỏi cuốn | **toàn bộ `medium`** |
| Trái cây, đồ uống, nguyên liệu | Chuối, Cơm trắng, Trứng gà luộc, Sữa tươi, Cá hồi nướng | phần lớn `high` |

Hệ quả: **không thể vừa "chỉ public dữ liệu high" vừa "launch 30 món phổ biến nhất"**. Phải chọn một trong hai, hoặc làm bước xác thực nguồn cho 18 món đầu phễu (đề xuất bên dưới). Đây là rào cản nội dung thật, không phải rào cản kỹ thuật.


---

## 3. Đề xuất kỹ thuật (theo thứ tự làm)

### P0 — Trước khi có bất kỳ nội dung public nào (0.5–1 ngày công)

**a. `metadataBase` + OG mặc định** — `src/app/layout.tsx`

```ts
export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL ?? "https://nutritrack.vn"),
  title: { default: "NutriTrack — Đếm calo món Việt", template: "%s · NutriTrack" },
  description:
    "Tra calo và macro của 289 món Việt, ghi bữa ăn trong 30 giây. Số liệu tham khảo từ Viện Dinh dưỡng và USDA FDC.",
  openGraph: { type: "website", locale: "vi_VN", siteName: "NutriTrack" },
  twitter: { card: "summary_large_image" },
};
```

**b. Chặn index trang auth + app** — thêm vào `src/app/(auth)/layout.tsx` và `src/app/(app)/layout.tsx`:

```ts
export const metadata: Metadata = { robots: { index: false, follow: false } };
```

**c. `src/app/robots.ts`**

```ts
import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/onboarding", "/hom-nay", "/nhat-ky", "/can-nang", "/ho-so", "/bao-cao", "/cong-thuc"] }],
    sitemap: `${process.env.APP_URL}/sitemap.xml`,
  };
}
```

**d. `src/app/sitemap.ts`** — sinh từ danh sách route public (xem P1), `lastModified` lấy từ `Food.updatedAt`.

### P1 — Lớp trang public đầu tiên (2–4 ngày công, cần Board duyệt phạm vi)

**Route đề xuất:** `/calo/[slug]` (ví dụ `/calo/pho-bo-tai`), đọc `Food` có `ownerId = null` và `slug != null`.

- `export const revalidate = 86400;` (dữ liệu dinh dưỡng đổi rất chậm, không cần SSR mỗi request).
- **Nội dung mỗi trang tối thiểu:** tên món + danh mục; bảng trên 100 g; bảng theo khẩu phần thực tế (dùng `FoodServing.grams`, ví dụ "1 bát = 450 g"); macro + fiber/sugar/sodium; nguồn dữ liệu và độ tin cậy (`Food.source`, `Food.confidence`); ngày cập nhật; 3 món cùng nhóm (internal link); CTA sang công cụ tính.
- **Structured data:** `BreadcrumbList` + `Product` với thuộc tính `nutrition` (`NutritionInformation`: `calories`, `proteinContent`, `carbohydrateContent`, `fatContent`, `servingSize`). Lưu ý trung thực: Google **không** có rich result riêng cho nutrition — đây là tín hiệu ngữ nghĩa, không phải đòn bẩy xếp hạng. `FAQPage` chỉ dùng khi Q&A thật sự có trên trang.
- **Canonical** tuyệt đối trên từng trang; **không** tạo trang phân trang mỏng.

**Điều kiện dữ liệu (đã kiểm chứng — §2.2):**

- **Lô B — pilot kỹ thuật (12 trang, làm được ngay):** chỉ dùng món `confidence = high` (Cơm trắng, Trứng gà luộc, Ức gà, Cá hồi, Đậu hũ, Khoai lang, Khoai tây chiên, Sữa tươi, Sữa chua, Nước mía, Cam, Xoài). Mục tiêu là kiểm tra index + template, không phải thắng traffic.
- **Lô A — 18 món đầu phễu (phở bò tái/chín, phở gà, bún bò Huế, bún chả, bánh mì thịt, cơm tấm ×2, bánh xèo, gỏi cuốn, chả giò, xôi xéo, bún chả cá, mì Quảng, bánh mì ×3, phở xào):** đang `medium`, **chặn cho tới khi có xác thực nguồn**. Quy trình: 2 nguồn độc lập (bảng TPTP Viện Dinh dưỡng + USDA FDC/bảng thành phần nhà sản xuất cho món đóng gói) → ghi URL nguồn vào từng bản ghi → lệch >10% thì lấy trung vị và hạ `confidence` → BA/Product duyệt. Không tự sửa số liệu trong seed.
- Danh sách 30 URL, title/meta nháp và cờ dữ liệu: `docs/marketing/calo-launch-candidates.csv`.
- Bộ xác thực lô A (quy trình + worksheet 18 dòng + script kiểm tra): `docs/marketing/lot-a-source-verification.md`.
- **License nguồn** vẫn là điều kiện chặn cuối (Marketing Kit mục 7).


### P2 — Sau khi có dữ liệu Search Console (tuần 4+)

- OG image động (`opengraph-image.tsx`, `ImageResponse`) cho trang món.
- Giảm font preload: chỉ preload weight 400 + 700, hoặc chuyển sang variable font.
- Trang công cụ: `/cong-cu/tinh-tdee`, `/cong-cu/tinh-bmi`, `/cong-cu/tinh-calo`.
- `hreflang` chỉ thêm khi thực sự có phiên bản EN — hiện chưa cần.

---

## 4. Nghiên cứu từ khoá

**Cảnh báo phương pháp:** không có quyền Keyword Planner/Ahrefs/Semrush trong phiên này. Mọi mức ưu tiên dưới đây dựa trên (a) cấu trúc SERP quan sát được, (b) mức khớp với dữ liệu đang có, (c) mục tiêu sản phẩm — **không** dựa trên volume đo được. Cần xác thực volume trước khi cam kết KPI.

### 4.1 Quan sát SERP (đo ngày 05/11/2026)

Truy vấn mẫu: `calo phở bò 1 bát bao nhiêu calo`.

| Hạng | Loại đối thủ | Ví dụ | Hàm ý |
|---|---|---|---|
| 1–4 | Cổng y tế/nhà thuốc (authority cao, YMYL) | Pharmacity, Nhà thuốc Long Châu, Dân trí | Khó thắng bằng "bài viết hay"; phải thắng bằng **dữ liệu cụ thể + minh bạch nguồn** |
| 5 | Báo lớn | ngoisao.vn | Nội dung dạng tin, ít cấu trúc |
| 6–8 | Blog đối thủ trực tiếp | **Nutree AI** (app đếm calo) | Đối thủ cùng mô hình đã làm content marketing → kênh này có giá trị |
| — | Kết quả dạng bảng số liệu | Viện Dinh dưỡng (được trích dẫn lại) | Không có trang gốc nào trình bày **theo khẩu phần gram** |

**Khoảng trống nội dung (content gap) NutriTrack có thể chiếm:**
1. Số liệu **theo khẩu phần thực tế** (bát/tô/ổ) chứ không chỉ "350–500 kcal".
2. **Bảng macro đầy đủ** (protein/carb/fat/fiber/sugar/sodium) trên cùng một màn hình.
3. **Nguồn + độ tin cậy** ghi rõ từng món (đối thủ gần như không làm).
4. Điểm khác biệt cốt lõi: từ trang tra cứu bấm một nút là **ghi vào nhật ký** — đối thủ chỉ có bài viết.

### 4.2 Cụm từ khoá và URL đích

| # | Cụm | Intent | Ví dụ truy vấn | URL đích | Ưu tiên | Vì sao |
|---|---|---|---|---|---|---|
| K1 | Calo món Việt (long-tail) | Informational | calo phở bò, 1 bát cơm bao nhiêu calo, calo bánh mì thịt, calo bún chả | `/calo/[slug]` | **P0** | Có sẵn 289 slug + số liệu; nội dung không phải "viết" mà là render |
| K2 | Công cụ tính | Transactional | tính calo hàng ngày, tính TDEE, tính BMI | `/cong-cu/*` | **P0** | Link magnet, chuyển đổi cao, đối thủ yếu về UX |
| K3 | Giảm cân / thâm hụt calo | Informational (YMYL) | thâm hụt calo là gì, 1 ngày ăn bao nhiêu calo để giảm cân | `/huong-dan/*` | P1 | Volume lớn nhưng cần E-E-A-T + người duyệt chuyên môn |
| K4 | Macro / gym | Informational | tính macro tăng cơ, bao nhiêu protein mỗi ngày | `/huong-dan/*` | P1 | Nhóm B trong Marketing Kit; ít cạnh tranh hơn K3 |
| K5 | Thương hiệu / so sánh | Commercial | app đếm calo miễn phí, web theo dõi dinh dưỡng | `/` (landing) | P2 | Cần landing public trước đã |
| K6 | Món ăn + biến thể | Informational | phở bò tái bao nhiêu calo, cơm tấm sườn bao nhiêu calo | `/calo/[slug]` | P1 | Đã nằm trong 289 slug, chỉ cần title/description đúng biến thể |

Bảng chi tiết 60 từ khoá: `docs/marketing/keyword-map.csv`.

### 4.3 Ưu tiên thực thi

`K1 → K2 → K4 → K3 → K5`. Lý do: K1 dùng dữ liệu đã có (chi phí biên gần 0), K2 tạo internal link và chuyển đổi, K3 là YMYL nên để sau khi đã có tín hiệu tin cậy.

### 4.4 Mẫu title/meta cho `/calo/[slug]` (đã kiểm tra độ dài)

Mẫu dùng `FoodServing` mặc định để đưa con số vào title — đây là điểm khác biệt so với đối thủ (họ ghi khoảng "350–500 kcal"):

| Trường | Mẫu | Ví dụ | Giới hạn |
|---|---|---|---|
| `<title>` | `{tên món}: {kcal khẩu phần} kcal/{nhãn khẩu phần}` + template `%s · NutriTrack` | `Phở bò tái: 397 kcal/tô · NutriTrack` | 16–33 ký tự trước template, không vượt 60 sau template |
| `<meta description>` | `1 {nhãn} {tên món} ({gram} g) có {kcal} kcal và {protein} g protein. Xem bảng calo, macro và nguồn dữ liệu.` | `1 tô phở bò tái (550 g) có 397 kcal và 30,2 g protein…` | 90–102 ký tự |
| `H1` | `{tên món} bao nhiêu calo?` | `Phở bò tái bao nhiêu calo?` | khớp truy vấn |
| Canonical | `https://{domain}/calo/{slug}` | | tuyệt đối, không tham số |

Toàn bộ 30 title/meta nháp đã sinh và kiểm tra độ dài trong `docs/marketing/calo-launch-candidates.csv`. Dùng dấu phẩy thập phân khi hiển thị cho người đọc (`30,2 g`), giữ dấu chấm trong dữ liệu.


---

## 5. Kế hoạch thử nghiệm tăng trưởng

Chỉ chạy khi P1 đã lên. Mỗi thử nghiệm có giả thuyết, chỉ số, và điều kiện dừng.

### E1 — Trang tra cứu theo mẫu có thắng SERP không?
- **Giả thuyết:** trang có bảng khẩu phần gram + nguồn minh bạch sẽ đạt CTR ≥ 3% ở vị trí 8–15 trong 8 tuần.
- **Cách làm:** phát hành theo 2 lô — 12 trang lô B (dữ liệu `high`) trước, 18 trang lô A sau khi xác thực nguồn (§3 P1); submit sitemap sau mỗi lô.
- **Đo:** GSC impression/click/position theo từng URL; tỷ lệ trang được index; so sánh tỷ lệ index lô B và lô A.
- **Dừng nếu:** sau 6 tuần < 20% số trang được index → vấn đề kỹ thuật, không phải nội dung.

### E2 — Công cụ tính TDEE có phải lead magnet tốt hơn landing?
- **Giả thuyết:** tỷ lệ đăng ký từ `/cong-cu/tinh-tdee` ≥ 8%, cao hơn landing tĩnh (giả định ≤ 3%).
- **Đo:** `calculator_used` → `sign_up` (GA4 funnel), UTM `utm_source=organic&utm_medium=tool`.
- **Bảo vệ:** không chặn kết quả sau paywall/đăng ký — sẽ phá niềm tin và tăng bounce.

### E3 — Internal link từ trang món sang công cụ có tăng phiên?
- **Giả thuyết:** module "Tính mục tiêu calo của bạn" cuối trang món tăng CTR sang `/cong-cu` ≥ 5%.
- **Đo:** event `cta_click` với `placement=recipe_footer`.
- **Bảo vệ:** không dùng popup chặn nội dung (ảnh hưởng CWV + trải nghiệm).

**Không làm ở giai đoạn này:** quảng cáo trả phí, mua backlink, đăng bài hàng loạt lên group Facebook (cần Board duyệt + có rủi ro thương hiệu).

---

## 6. Đo lường & KPI

**Thiết lập tối thiểu (miễn phí):**
- Google Search Console: xác thực domain, submit `sitemap.xml`, theo dõi Coverage + Core Web Vitals.
- GA4: `sign_up`, `onboarding_complete`, `meal_logged` (đếm tới bữa thứ 3), `calculator_used`, `cta_click`.
- UTM taxonomy cố định: `utm_source` ∈ {organic, social, email, referral}; `utm_medium` ∈ {tool, blog, recipe, post}.

**KPI theo giai đoạn** (mốc, không phải cam kết — cần volume thật để hiệu chỉnh):

| Mốc | Chỉ số dẫn dắt | Mục tiêu tham khảo |
|---|---|---|
| Tuần 2 | Trang public được index | ≥ 25/30 |
| Tuần 4 | Impression GSC/ngày | ≥ 300 |
| Tuần 8 | Từ khoá K1 trong top 20 | ≥ 8 |
| Tuần 12 | Organic click/tháng | ≥ 1.000 |
| Tuần 12 | Organic → sign_up | ≥ 5% |

---

## 7. Rủi ro & cần Board quyết định

| # | Rủi ro / quyết định | Ảnh hưởng | Đề xuất |
|---|---|---|---|
| 1 | **Chưa có landing public** — sản phẩm hiện bắt đăng nhập ngay | SEO = 0 cho tới khi có route public | Board chốt: có cho phép route public trong MVP không |
| 2 | **License dữ liệu dinh dưỡng** (nguồn Viện Dinh dưỡng/USDA) | Rủi ro pháp lý nếu public số liệu | BA/Product xác nhận quyền sử dụng trước khi public |
| 2b | **Độ tin cậy dữ liệu không đều** — 85 món `low`, 134 món `medium`; 18 món đầu phễu đều `medium` (§2.2) | Public ẩn số sẽ đổi độ tin cậy lấy traffic trên nội dung YMYL | Xác thực nguồn 18 món lô A trước khi launch; chỉ public `high` trong lô pilot |
| 3 | **YMYL** — nội dung sức khỏe bị đánh giá nghiêm | Cần E-E-A-T: tác giả, người duyệt, ngày cập nhật, disclaimer | Cần 1 người có chuyên môn duyệt nội dung K3 |
| 4 | **Tên miền/brand chưa chốt** (Marketing Kit mục 2) | Canonical, OG, GSC property đều phụ thuộc | Chốt trước khi public |
| 5 | Claim y tế | Rủi ro tuân thủ | Giữ disclaimer "chỉ hỗ trợ theo dõi, không thay thế tư vấn y tế" |
| 6 | Volume từ khoá chưa kiểm chứng | KPI có thể sai | Mua/được cấp quyền công cụ SEO trước khi cam kết |

---

## 8. Việc tôi đề nghị làm tiếp (cần task chính thức)

1. Board/CMO tạo task "SEO kỹ thuật P0" (0.5–1 ngày) — giao Tech Lead thực thi theo §3.
2. Board chốt phạm vi route public `/calo/[slug]` (§3 P1) — nếu đồng ý, tôi viết spec nội dung từng trường cho Tech Lead.
3. Product/BA xác nhận license dữ liệu (§7.2) — chặn mọi việc public.
4. Product/BA xác thực nguồn 18 món lô A theo quy trình §3 P1 — **bộ công cụ đã sẵn sàng**:
   `lot-a-source-verification.md` (quy trình, ngưỡng, luật quyết định),
   `lot-a-source-worksheet.csv` (18 dòng chờ điền), `tools/verify-lot-a-sources.py`
   (tính trung vị/% lệch, chặn `high` khi thiếu citation). Ước lượng 3,5–4 h công BA/Product.
5. Khi có quyền công cụ SEO: tôi cập nhật `keyword-map.csv` bằng volume thật và chốt KPI.

---

## Phụ lục — Lệnh tái lập bằng chứng

```bash
# trạng thái redirect & headers
curl -sS -o /dev/null -D - http://127.0.0.1:3000/ | head -5
# robots / sitemap
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3000/robots.txt
curl -sS -o /dev/null -w '%{http_code}\n' http://127.0.0.1:3000/sitemap.xml
# thẻ head của trang đăng nhập
curl -sS http://127.0.0.1:3000/dang-nhap | grep -o '<title>[^<]*</title>\|rel="canonical"\|property="og:[^"]*"'
# số món seed
grep -o '"slug"' prisma/seed/data/*.json | wc -l   # 289
# kiểm chứng slug + confidence (§2.2), chạy trong QLDA_PM-mvp
python3 -c "import json,glob,collections; f=[x for p in glob.glob('prisma/seed/data/*.json') for x in json.load(open(p))]; print(len(f), len({x['slug'] for x in f}), collections.Counter(x['confidence'] for x in f))"
#   -> 289 289 Counter({'medium': 134, 'low': 85, 'high': 70})
```
