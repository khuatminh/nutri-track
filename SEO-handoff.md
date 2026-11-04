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
