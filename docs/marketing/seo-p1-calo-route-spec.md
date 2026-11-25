# NutriTrack — Spec triển khai SEO P0 + route public `/calo/[slug]` (P1)

> **Task:** [QLD-50](/QLD/issues/QLD-50) · **Người lập:** SEO & Growth · **Ngày:** 05/11/2026
> **Nhánh patch P0:** `seo/qld-50-p0` @ `47c82a4` (tách từ `feat/nutritrack-mvp` @ `e3f57e6`)
> **Trạng thái:** P0 đã code + verify build. P1 là spec chờ Board/CMO chốt phạm vi, **chưa code**.
> **Kiểm tra sẵn sàng dữ liệu P1:** `calo-p1-readiness-report.md` + `tools/check-calo-seo-ready.py` (70 món `high`, 0 lỗi chặn).
> **Liên quan:** `seo-baseline-audit.md` (audit gốc), `calo-launch-candidates.csv` (30 URL + title/meta), `lot-a-source-verification.md` (chặn dữ liệu lô A).

---

## 1. Tóm tắt cho người duyệt (30 giây)

| Hạng mục | Trước | Sau P0 |
|---|---|---|
| `/robots.txt` | 404 | 200 `text/plain`, chặn 8 nhóm route sau đăng nhập |
| `/sitemap.xml` | 404 | 200 `application/xml` (rỗng có chủ đích — chưa có trang public) |
| `metadataBase` | không có | có, lấy từ `APP_URL` |
| 4 trang auth | cho index, description trùng nhau | `noindex, nofollow, nocache` + `googlebot: noindex, noimageindex` |
| OG/Twitter mặc định | không có | có (title/description/site_name/locale/card) |
| Index được trang nào có nội dung | **0** | **0** — P0 chỉ dọn nền, chưa tạo traffic |

**P0 không tạo ra traffic.** Giá trị thật nằm ở P1 (`/calo/[slug]`). P0 là điều kiện cần để P1 không bị Google coi là bản sao/trang rác.

---

## 2. P0 — thay đổi đã làm (verify được)

Nhánh `seo/qld-50-p0`, commit `47c82a4`. Không merge, không deploy, không đụng logic nghiệp vụ.

| File | Thay đổi |
|---|---|
| `src/lib/seo.ts` | **Mới.** `APP_URL` (chuẩn hoá bỏ `/` cuối), `absoluteUrl()`, hằng `NOINDEX`, mảng `PUBLIC_ROUTES` |
| `src/app/robots.ts` | **Mới.** `Allow: /`, `Disallow` 8 nhóm route app/auth/API. Chỉ phát `Sitemap:` khi `PUBLIC_ROUTES` không rỗng |
| `src/app/sitemap.ts` | **Mới.** Sinh từ `PUBLIC_ROUTES`; hiện rỗng vì chưa có route public |
| `src/app/layout.tsx` | `metadataBase`, `applicationName`, title/description mới, `openGraph`, `twitter` |
| `src/app/(auth)/layout.tsx` | `export const metadata = { robots: NOINDEX }` |
| `src/app/(app)/layout.tsx` | `export const metadata = { robots: NOINDEX }` |
| `src/app/onboarding/page.tsx` | thêm `robots: NOINDEX` vào metadata sẵn có |

### 2.1 Bằng chứng (chạy lại được)

```bash
cd QLDA_PM-seo && git checkout seo/qld-50-p0 && npx next build   # ✓ Compiled, 22/22 static pages
npx next start -p 3123
curl -s -o /dev/null -w '%{http_code} %{content_type}\n' localhost:3123/robots.txt   # 200 text/plain
curl -s localhost:3123/dang-nhap | grep -o '<meta name="robots"[^>]*>'               # noindex, nofollow, nocache
curl -s -o /dev/null -w '%{http_code}\n' localhost:3123/robots.txt                    # 8 dòng Disallow
curl -s localhost:3123/sitemap.xml                                                    # urlset rỗng, hợp lệ
```

Kết quả đo thực tế ngày 05/11/2026:

```
robots 200 text/plain
sitemap 200 application/xml
<title>Đăng nhập · NutriTrack</title>
<meta name="robots" content="noindex, nofollow, nocache"/>
<meta name="googlebot" content="noindex, nofollow, noimageindex"/>
```

`npx eslint` trên 7 file đã sửa: 0 lỗi. `tsc --noEmit`: **exit 0** (đo lại 05/11/2026 trên worktree có đủ `@axe-core/playwright`; 3 lỗi cũ ở `e2e/qld-44.spec.ts` chỉ do thiếu dependency trong môi trường, không liên quan patch).

### 2.2 Lưu ý khi tích hợp

- `APP_URL` phải là origin production (ví dụ `https://nutritrack.vn`) trước khi submit sitemap; nếu để `localhost` thì `og:url`/`Sitemap:` sẽ sai. **Đây là biến môi trường, không phải code.**
- `robots.ts` cố ý **không** phát `Sitemap:` khi chưa có trang public — tránh đẩy Google tới sitemap rỗng.
- Chưa thêm canonical: chưa có trang public nào để canonical. Canonical là việc của từng trang ở P1 (mục 3.5), không đặt ở root layout (đặt ở root sẽ lan sang mọi trang và gây canonical sai).

---

## 3. P1 — Spec route public `/calo/[slug]`

Mục tiêu: biến 289 bản ghi `Food` sẵn có thành trang tra cứu có thể index, mỗi trang là một truy vấn long-tail ("phở bò bao nhiêu calo"), không phải "viết bài".

### 3.1 Phạm vi phát hành (đề xuất, cần Board duyệt)

| Lô | Nội dung | Số trang | Điều kiện |
|---|---|---|---|
| Hub | `/calo` — danh sách theo 16 nhóm, chỉ món đã publish | 1 | không |
| Lô B (pilot) | `/calo/[slug]` cho món `confidence = high` | **70** | không — dữ liệu đã đủ chắc |
| Lô A | 18 món đầu phễu (phở, bún chả, cơm tấm, bánh mì…) | 18 | **chặn** tới khi xác thực nguồn xong (`lot-a-source-verification.md`) |

Khuyến nghị kỹ thuật: code route **một lần**, publish theo cờ `PUBLISHED_CONFIDENCE = new Set(["high"])`. Khi lô A được duyệt, chỉ cần thêm `"medium"` — không sửa template.

**Không publish `confidence = low`** kể cả sau này, trừ khi có người chuyên môn duyệt lại số liệu.

### 3.2 Hợp đồng dữ liệu

```ts
// src/server/foods/public.ts
import { db } from "@/server/db";

export const PUBLISHED_CONFIDENCE = new Set(["high"]); // mở "medium" sau khi duyệt lô A

export async function getPublicFood(slug: string) {
  const food = await db.food.findUnique({
    where: { slug },
    select: {
      id: true, slug: true, name: true, category: true, brand: true,
      isVietnamese: true, energyKcal: true, proteinG: true, carbG: true, fatG: true,
      fiberG: true, sugarG: true, sodiumMg: true, source: true, confidence: true,
      updatedAt: true,
      servings: { select: { id: true, label: true, grams: true, isDefault: true } },
    },
  });
  if (!food || !food.slug) return null;
  if (!food.confidence || !PUBLISHED_CONFIDENCE.has(food.confidence)) return null;
  return food;
}
```

Điều kiện bắt buộc (nếu thiếu một cái là lỗi bảo mật/dữ liệu):

- `slug` là `@unique` nên `findUnique` an toàn; vẫn phải chặn `slug == null`.
- **Món của người dùng (`ownerId != null`) không bao giờ được public.** `slug` chỉ tồn tại trên món hệ thống, nhưng vẫn phải kiểm tra `ownerId === null` để phòng seed sai.
- **Món đã xoá mềm (`deletedAt != null`) phải trả `notFound()`** — thêm `deletedAt: true` vào `select` và chặn.
- Không lộ `id`, `ownerId`, `nameUnaccented` ra response/JSON-LD.

### 3.3 Cấu trúc trang (thứ tự block)

Giữ đúng thứ tự này; mỗi block có lý do SEO, không trang trí thêm.

1. **Breadcrumb** (text + `BreadcrumbList`): `Trang chủ > Tra calo > {tên món}`. Chỉ link `/calo`, chưa link nhóm vì chưa có trang nhóm.
2. **H1 — `{tên món} bao nhiêu calo?`** (khớp truy vấn, không phải tên món trần).
3. **Câu trả lời trực tiếp (1 câu, in đậm):** `1 {nhãn khẩu phần} {tên món} ({grams} g) có {kcal} kcal.` — đây là đoạn Google trích làm snippet; phải nằm trong 200 ký tự đầu.
4. **Bảng theo khẩu phần** (tối đa 3 dòng — dữ liệu thực tế: 236 món có 1 khẩu phần, 52 món có 2, 1 món có 3): nhãn · gram · kcal · protein · carb · fat.
5. **Bảng trên 100 g** đầy đủ 7 chỉ số (kcal, protein, carb, fat, fiber, sugar, sodium). Ghi rõ "trên 100 g" trong caption.
6. **Nguồn & độ tin cậy:** `source` (nguyên văn), `confidence` hiển thị bằng lời ("Độ tin cậy: cao"), `updatedAt` dạng `dd/MM/yyyy`.
7. **Disclaimer YMYL** (bắt buộc, chữ nhỏ, không ẩn): "Số liệu tham khảo, không thay thế tư vấn y tế. Khẩu phần thực tế có thể khác theo cách chế biến."
8. **CTA:** `Ghi món này vào nhật ký` → chưa đăng nhập: `/dang-ky`; đã đăng nhập: `/nhat-ky/them`.
9. **3 món cùng nhóm** (internal link): cùng `category`, `confidence` đã publish, ổn định theo `name` — không random mỗi request (random làm loãng internal link + khó đo).

> **Kiểm tra 05/11/2026:** với tập `high`, 9/70 món thuộc nhóm có <4 món publish (Món nước 1, Thịt & chế biến 1, Cháo & súp 1, Cơm & xôi 2, Cá & hải sản 2, Hạt & ăn vặt 2) nên không đủ 3 link. Đề xuất hạ thành "tối đa 3, tối thiểu 1; nhóm <2 thì link về hub" thay vì mở `medium` chỉ để lấp chỗ — xem `calo-p1-readiness-report.md` §3. Chưa đổi spec khi chưa có quyết định.

Không thêm: popup, carousel, "bài viết liên quan" tự sinh, phân trang mỏng.

### 3.4 Route & cache

```ts
// src/app/calo/[slug]/page.tsx
export const revalidate = 86400;        // dữ liệu dinh dưỡng đổi rất chậm
export const dynamicParams = true;      // slug mới không cần rebuild

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { ... }
```

- **Không dùng `generateStaticParams`** cho 70+ slug ở giai đoạn này: build CI không có DB (`docs/handoff/QLD-39-mvp-handoff.md`), prerender sẽ fail. Dùng ISR runtime + `revalidate`.
- Layout public riêng: `src/app/calo/layout.tsx` (header tối giản + link đăng nhập + footer disclaimer). **Không** đặt dưới `(app)` vì `(app)/layout.tsx` gọi `requireUser()` và đã `noindex`.

### 3.5 `generateMetadata` (mẫu đã kiểm tra độ dài)

```ts
const label = serving?.label ?? "phần";
const kcal = Math.round(food.energyKcal * (serving?.grams ?? 100) / 100);
const title = `${food.name}: ${kcal} kcal/${label}`;           // vd "Phở bò tái: 397 kcal/tô"
const description =
  `1 ${label} ${food.name.toLowerCase()} (${grams} g) có ${kcal} kcal và ${protein} g protein. ` +
  `Xem bảng calo, macro và nguồn dữ liệu.`;
return {
  title,
  description,
  alternates: { canonical: `/calo/${food.slug}` },              // metadataBase đã có → tuyệt đối
  openGraph: { title, description, type: "article", url: `/calo/${food.slug}` },
  robots: { index: true, follow: true },
};
```

- Tên món dài nhất trong seed là 28 ký tự → title tối đa ~52 ký tự trước template, vẫn dưới 60. **Không** cắt tên món; nếu vượt 60 thì rút phần `· NutriTrack` (đã nằm trong template, không cộng vào title).
- Dùng dấu phẩy thập phân khi hiển thị (`30,2 g`), dấu chấm trong JSON-LD (`30.2`).

### 3.6 JSON-LD

Chèn 2 block, không hơn:

```jsonc
// 1) BreadcrumbList — Trang chủ / Tra calo / {tên món}
{ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [/* 3 item */] }

// 2) Product + NutritionInformation (tín hiệu ngữ nghĩa, KHÔNG có rich result riêng)
{
  "@context": "https://schema.org", "@type": "Product",
  "name": "Phở bò tái",
  "nutrition": {
    "@type": "NutritionInformation",
    "servingSize": "550 g",
    "calories": "397 kcal",
    "proteinContent": "30.2 g",
    "carbohydrateContent": "46.8 g",
    "fatContent": "9.9 g"
  }
}
```

- **Không** thêm `FAQPage` nếu trang không có Q&A thật (vi phạm chính sách structured data).
- **Không** thêm `AggregateRating`/`Review` giả.
- Nếu Product không phù hợp ngữ nghĩa (đây là món ăn, không phải hàng bán), phương án thay thế đã cân nhắc: `Dataset`. Khuyến nghị giữ `Product` + `NutritionInformation` vì Google parse được `nutrition`; ghi rõ trong code comment đây là semantic signal.

### 3.7 Sitemap & robots sau P1

```ts
// src/lib/seo.ts
export const PUBLIC_ROUTES = ["/calo"];   // P1: thêm hub; slug sinh động bên dưới
```

```ts
// src/app/sitemap.ts
export const dynamic = "force-dynamic";   // tránh build-time DB (CI không có Postgres)
export default async function sitemap() {
  const foods = await db.food.findMany({
    where: { ownerId: null, deletedAt: null, slug: { not: null },
             confidence: { in: ["high"] } },        // mở rộng khi duyệt lô A
    select: { slug: true, updatedAt: true },
  });
  return [
    { url: `${APP_URL}/calo`, changeFrequency: "weekly", priority: 1 },
    ...foods.map((f) => ({ url: `${APP_URL}/calo/${f.slug}`, lastModified: f.updatedAt, priority: 0.8 })),
  ];
}
```

`robots.ts` giữ nguyên logic: có `PUBLIC_ROUTES` → tự phát `Sitemap:`.

### 3.8 Trang hub `/calo`

- H1: `Tra calo món Việt` + 1 đoạn 2 câu nêu rõ 289 món, nguồn, cách tính.
- 16 nhóm, mỗi nhóm là `<h2>` + danh sách link món đã publish (tên + kcal/khẩu phần mặc định). Không phân trang ở 70 món.
- Hub là **đường crawl bắt buộc**: không có hub thì 70 trang là orphan, Google khó phát hiện dù có trong sitemap.
- Không index trang lọc/sắp xếp (`?nhom=`, `?sort=`) — nếu thêm, phải canonical về `/calo`.

### 3.9 Xử lý lỗi & biên

| Tình huống | Hành vi |
|---|---|
| Slug không tồn tại | `notFound()` → 404 thật (không redirect về `/calo`, tránh soft-404) |
| Slug tồn tại nhưng `confidence` chưa publish | `notFound()` — không render trang "sắp ra mắt" |
| Món đã xoá mềm | `notFound()` |
| Món không có `servings` | fallback khẩu phần 100 g, nhãn "100 g" |
| `fiber/sugar/sodium` null | hiển thị "—", không hiển thị 0 (sai số liệu) |
| Truy cập từ thiết bị chậm | không có JS bắt buộc để đọc bảng; trang phải đọc được khi tắt JS |

### 3.10 Ước lượng công

| Việc | Ước lượng |
|---|---|
| `getPublicFood` + layout public + `/calo` hub | 0,5 ngày |
| `[slug]` page + metadata + JSON-LD + internal link | 1 ngày |
| Sitemap động + kiểm thử + accessibility (bảng có `<caption>`, `<th scope>`) | 0,5 ngày |
| Viết test: 404 cho slug sai/low-confidence, canonical đúng, JSON-LD parse được | 0,5 ngày |

Tổng ~2,5 ngày công kỹ thuật. **Không bao gồm** xác thực nguồn lô A (3,5–4 h của BA/Product).

---

## 4. Đo lường sau khi P1 lên

1. GSC: verify domain (DNS TXT), submit `sitemap.xml`, dùng URL Inspection cho 3 URL đại diện (1 món `high`, hub, 1 URL 404).
2. Kiểm tra trong 72 h: `robots.txt` không chặn `/calo`; `sitemap.xml` liệt kê đúng số URL; canonical tự trỏ (không phải `localhost`).
3. GA4 (khi được duyệt): `view_food_page`, `cta_click` (`placement=recipe_footer`), `sign_up`. Chưa cài GA4 thì **không** cam kết KPI chuyển đổi.
4. Ngưỡng quyết định (đã nêu trong audit §5 E1): sau 6 tuần < 20% URL được index → lỗi kỹ thuật, không phải nội dung.

---

## 5. Hai quyết định cần Board/CMO chốt (chặn P1)

| # | Quyết định | Vì sao chặn | Đề xuất |
|---|---|---|---|
| D1 | **Có cho phép route public `/calo` + `/calo/[slug]` trong MVP không?** | Toàn bộ giá trị SEO nằm ở đây; hiện app bắt đăng nhập ngay nên organic = 0 | Duyệt P1, chỉ publish 70 món `high` trước |
| D2 | **License dữ liệu dinh dưỡng** (nguồn Viện Dinh dưỡng/USDA, `source` hiện là 1 câu chung cho 289 món) | Public số liệu không rõ quyền sử dụng là rủi ro pháp lý | BA/Product xác nhận bằng văn bản trước khi public |

Phụ thuộc kỹ thuật (không cần Board nhưng cần trước khi submit): **domain/brand chốt** để đặt `APP_URL`; nếu chưa chốt, P1 vẫn code được nhưng không submit GSC.

---

## 6. Việc KHÔNG làm ở giai đoạn này

- Không mua backlink, không đăng bài hàng loạt, không chạy ads (cần ngân sách + duyệt).
- Không sinh trang mỏng kiểu "100 món ăn ít calo" từ template — doorway page, rủi ro bị phạt.
- Không thêm `hreflang` (chưa có bản EN).
- Không tự sửa số liệu dinh dưỡng trong seed.
- Không public ảnh món ăn khi chưa có ảnh có quyền sử dụng.
