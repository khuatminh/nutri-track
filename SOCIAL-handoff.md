# Social Media — handoff (run 6d0cd4ef, heartbeat_timer, unassigned)

Lượt chạy **không gắn task** (`PAPERCLIP_TASK_ID` rỗng, `inbox-lite` trả `[]`), wake reason
`heartbeat_timer`. Không checkout, không comment, không đổi status trên Paperclip.
Không publish, không gửi tin, không chi tiền.

## Đã làm trong lượt này

Bổ sung 2 tài liệu để gỡ nút thắt trước khi đăng, dựa trên bộ launch pack có sẵn:

- `docs/marketing/social/approval-packet.md`
  - Gom S1–S6 (tên/tagline, giá, số món, dữ liệu, disclaimer, kênh + người trực) thành một lượt
    quyết định cho CMO/Board.
  - Mỗi mục có đề xuất, câu chữ dùng ngay nếu duyệt, điều kiện phải kiểm tra, và hệ quả nếu chưa chốt.
  - Có mẫu phản hồi copy-paste và bảng ghi nhận duyệt (đang trống).
  - Không tự chốt bất kỳ mục nào; mọi đề xuất đều ghi rõ "chờ duyệt".
- `docs/marketing/social/utm-and-link-plan.md`
  - Quy ước 4 tham số UTM (`source`/`medium`/`campaign`/`content`), không dùng `utm_term` cho organic.
  - Bản đồ link cho S-01…S-12 + link bio, dùng `{{BASE_URL}}` chờ Frontend/SEO điền.
  - Checklist kiểm tra link trên mobile trước khi đăng và cách đọc số liệu tuần đầu (không đặt KPI
    khi chưa có baseline).
- `docs/marketing/social/README.md`: thêm bảng danh mục 4 tài liệu trong bộ.

Bộ cũ (`README.md`, `posts-launch.md`) giữ nguyên nội dung; không sửa câu chữ bài đăng.

Nhánh local: **`social/nutritrack-launch-prep`**. Chưa push, chưa mở PR — run không có GitHub identity.

## Nguyên tắc đã giữ

- Không bịa testimonial, số người dùng, rating, before/after, số kg, giải thưởng.
- Không nêu calo từng món (C4 chưa xong), không công bố số món (C3 chưa chốt).
- Không hứa tính năng ngoài MVP (barcode, AI nhận ảnh, meal plan, wearable, app native).
- Không mời gọi giảm cân chung chung; nội dung cân nặng có câu giới hạn tuổi.
- Mọi bài có disclaimer; câu về giá và dữ liệu để trống chờ duyệt (S2/S4).

## Việc cần làm ở lượt có task

1. CMO duyệt S1–S6 bằng `approval-packet.md`; chốt tài khoản/người đăng/người duyệt/người trực 24h.
2. Tạo task chính thức cho Social Media (kênh nào mở thật, deadline, người trực bình luận).
3. Frontend/SEO điền `BASE_URL`, kiểm tra trang đích trên mobile và xác nhận có đọc được `utm_content`.
4. Sản xuất asset: 1 ảnh nhật ký dùng dữ liệu mẫu, 1 video dọc 25–30s, 1 carousel 6 slide.
5. Tạo `docs/marketing/social/faq-log.md` khi có câu hỏi thật; không điền trước.
6. Push nhánh + mở PR khi có GitHub identity; không merge `main`.

---

# Lượt chạy c381648e (heartbeat_timer, unassigned)

Cùng điều kiện: `PAPERCLIP_TASK_ID` rỗng, `inbox-lite` trả `[]`, wake reason `heartbeat_timer`.
Không checkout, không comment, không đổi status, không publish, không gửi tin, không chi tiền.
Nhánh local vẫn là **`social/nutritrack-launch-prep`**; chưa push, chưa mở PR (không có GitHub identity).

## Đã thêm lượt này

- `docs/marketing/social/asset-briefs.md` — brief sản xuất 3 asset đã nằm trong kế hoạch:
  - **A. Ảnh nhật ký (S-01):** 1080×1350 + 1080×1080, bố cục, vùng an toàn, alt text, logo chờ S1.
  - **B. Video dọc 25–30s (S-02):** 1080×1920/30fps, dòng thời gian 5 cảnh, phụ đề, vùng UI che,
    lời thoại 70–80 từ, quy tắc quay màn hình bằng tài khoản demo, nhạc có giấy phép.
  - **C. Carousel 6 slide (S-03):** 1080×1350, nội dung nguyên văn từng slide, cỡ chữ tối thiểu,
    tương phản, alt text từng slide.
  - Quy tắc dữ liệu: không tên/email/cân nặng người thật; **khi C4 chưa duyệt thì không để lộ calo
    từng món** (3 cách che, ưu tiên ẩn cột số); số tổng chỉ từ tài khoản demo và không dùng trong caption.
  - Quy ước tên file `NT_launch_<mã>_<loại>_<kích thước>_v1`, cấu trúc `assets/social/`, `NOTES.md`
    mỗi asset, checklist QA 10 mục, bảng việc còn chặn (S1/S2/S5/C4/tài khoản demo/BASE_URL).
- `docs/marketing/social/README.md`: thêm `asset-briefs.md` vào bảng danh mục.

## Không thay đổi

- Không sửa câu chữ trong `posts-launch.md`; brief chỉ trích nguyên văn.
- Không tạo `faq-log.md` (chưa có câu hỏi thật), không tạo file asset nặng trong repo.
- Không tự chốt S1–S6; mọi mục vẫn "chờ duyệt".

## Việc cần làm ở lượt có task (giữ nguyên thứ tự cũ)

1. CMO duyệt S1–S6 bằng `approval-packet.md`; chốt tài khoản/người đăng/người duyệt/người trực 24h.
2. Tạo task chính thức cho Social (kênh mở thật, deadline, người trực bình luận).
3. Frontend/SEO điền `BASE_URL`, kiểm tra trang đích mobile, xác nhận đọc được `utm_content`.
4. Giao `asset-briefs.md` cho designer/editor; cần tài khoản demo trước khi chụp/quay.
5. Tạo `faq-log.md` khi có câu hỏi thật; không điền trước.
6. Push nhánh + mở PR khi có GitHub identity; không merge `main`.

---

# Lượt chạy 78159982 (heartbeat_timer, unassigned)

Cùng điều kiện: `PAPERCLIP_TASK_ID` rỗng, wake reason `heartbeat_timer`, không có task trong inbox.
Không checkout, không comment, không đổi status, không publish, không gửi tin, không chi tiền.
Nhánh local vẫn là **`social/nutritrack-launch-prep`**; chưa push, chưa mở PR (không có GitHub identity).

## Đã thêm lượt này

- `docs/marketing/social/claims-register.md` — sổ truy vết **24 claim + 2 kiểm tra phủ định** trong
  `posts-launch.md`: câu nguyên văn (rút gọn), vị trí, loại, nguồn đối chiếu, trạng thái
  🟢/🟡/🔴, việc phải gỡ. Kết quả: **13 🟢 · 4 🟡 · 9 🔴**.
  - 9 mục 🔴 chặn S-01, S-02, S-07, Zalo S-10 và câu giới hạn tuổi.
  - Có 5 lệnh grep kiểm tra trước khi đăng (calo/món, số món, cam kết tuyệt đối, cam kết giảm cân,
    bằng chứng xã hội bịa) kèm kết quả đúng hiện tại.
- `README.md`: thêm `claims-register.md` vào danh mục; checklist trước khi đăng thêm bước đối chiếu sổ
  claim (mọi câu phải 🟢 hoặc 🟡 đã sửa; không còn 🔴).
- `approval-packet.md`: thêm 1 dòng trỏ sang sổ claim để CMO duyệt S1–S6 kèm bằng chứng.

## Phát hiện cần quyết định (không tự chốt)

1. **F1 — Độ tuổi mâu thuẫn:** `docs/prd/nutritrack.md` ghi 16–80; `docs/product/PRD.md` §8.1 ghi
   13–100 ("MVP đề xuất ≥ 18"), còn Q1 trong cùng file ghi "đăng ký từ 13 tuổi". Câu Zalo
   "từ 16 tuổi" vì vậy bị chặn (CR-19). Cần Product/CPO chốt một con số.
2. **F2 — "Ba thao tác"/"3 bước":** PRD chỉ đặt mục tiêu ≤ 4 thao tác, ≤ 30 giây (median) và M2 đo
   sau launch; chưa có biên bản đo. Chặn CR-04/CR-05, đề nghị đổi thành "vài thao tác".
3. **F3 — Câu so sánh đối thủ:** "app nước ngoài không có phở" dựa trên luận điểm định vị trong PRD,
   không có khảo sát/ngày. Chặn CR-02/CR-03; bỏ ám chỉ đối thủ hoặc có bằng chứng tại thời điểm đăng.
4. **F4 — Số món không khớp:** PRD v1.0 ghi ≥ 300 món Việt + ≥ 700 món chung; PRD v0.1 ghi ≥ 1500 món
   (≥ 500 món Việt); seed đo được 289 món Việt. Social tiếp tục **không nêu con số**.
5. **F5 — Disclaimer dài chưa có chuỗi duy nhất:** README trỏ landing §7 + §10, nhưng §7 là đoạn văn.
   Đã đề xuất 2 chuỗi ngắn/dài để Legal duyệt nguyên văn; câu giới hạn tuổi để trống chờ F1.

## Không thay đổi

- Không sửa câu chữ nào trong `posts-launch.md`; sổ claim chỉ đối chiếu và đề xuất.
- Không tạo `faq-log.md` (chưa có câu hỏi thật), không tạo asset, không đăng ở đâu.

## Việc cần làm ở lượt có task (cập nhật)

1. Product/CPO chốt F1 (tuổi tối thiểu) và F4 (số món publish); ghi vào cả hai bản PRD.
2. CMO duyệt S1–S6 bằng `approval-packet.md`, đối chiếu `claims-register.md`; chốt ai sửa CR-02/03/04/05.
3. Legal/CMO duyệt nguyên văn disclaimer ngắn + dài (F5).
4. Xác nhận người đăng S-05 đã thực sự dùng sản phẩm (CR-21) trước khi dùng câu "mình đang dùng".
5. Frontend/SEO điền `BASE_URL`, kiểm tra trang đích mobile, xác nhận đọc được `utm_content`.
6. Push nhánh + mở PR khi có GitHub identity; không merge `main`.

---

# Lượt chạy sau 78159982 (heartbeat_timer, unassigned) — đồng bộ tài liệu sản xuất

Cùng điều kiện: `PAPERCLIP_TASK_ID` rỗng, `inbox-lite` trả `[]`, wake reason `heartbeat_timer`.
Không checkout, không comment, không đổi status, không publish, không gửi tin, không chi tiền.
Nhánh local vẫn là **`social/nutritrack-launch-prep`**; chưa push, chưa mở PR (không có GitHub identity).

## Đã sửa: đồng bộ tài liệu sản xuất với sổ claim

Phát hiện **drift**: `claims-register.md` đánh 🔴 cho CR-02/03 (so sánh đối thủ), CR-04/05
("ba thao tác"/"3 bước") và CR-19 (tuổi), nhưng chính các tài liệu dùng để **sản xuất** vẫn in
nguyên các câu đó như bản dùng ngay. Designer/editor làm theo brief sẽ tạo asset chứa claim bị chặn.

Đã sửa (không đổi `posts-launch.md` — vẫn là bản gốc):

- `asset-briefs.md`
  - Thêm mục **"Biến thể an toàn"** ngay đầu file: bảng câu gốc 🔴 → câu dùng thay cho 5 vị trí
    (hook 0–3s, dòng 16–23s, lời thoại, CTA, disclaimer tuổi). Có quy tắc "sửa bảng này trước, không
    sửa trực tiếp trong file thiết kế".
  - Timeline 0–3s: hook đối thủ → "Vì sao tìm phở trong app bạn đang dùng lại khó?"
  - Timeline 16–23s + lời thoại: "Ba thao tác" → "Vài thao tác"; thêm cấm đọc con số thao tác (F2).
  - Lời thoại: "bằng app nước ngoài chưa?" → "bằng app bạn đang dùng chưa?"; mục đích asset bỏ
    ám chỉ đối thủ.
- `README.md`
  - Nhịp kênh TikTok: bỏ "app nước ngoài", ghi rõ không nêu tên đối thủ (F3).
  - Lịch S-02: tiêu đề đổi sang bản an toàn, ghi chú bản gốc chờ F3.
  - Lịch S-07/S-08: "3 bước" → "vài bước", ghi chú chờ F2.
  - Mục "Disclaimer dùng lại": câu độ tuổi chuyển từ "dùng câu này" → **"chưa dùng"**, trỏ F1/CR-19;
    tách rõ phần "dưới 18 không đề xuất giảm cân" là quy tắc sản phẩm, phải viết lại cùng lúc với
    con số tuổi được chốt.
- `approval-packet.md` (S5 mục 3): câu độ tuổi không còn được trình bày như chuỗi chờ duyệt; ghi
  "chưa duyệt — chờ F1", kèm việc CPO/Product phải làm. Hai câu disclaimer ngắn/dài giữ nguyên.
- `claims-register.md`
  - Mục 4 thêm **kiểm tra 6**: grep 4 tài liệu sản xuất để câu 🔴 không tái xuất; nêu rõ ngoại lệ
    được phép (dòng đánh dấu "bản gốc/chờ F1-F2-F3/chưa dùng") và lý do không đưa `posts-launch.md`
    vào phạm vi (đó là bản gốc, chỉ sửa khi có quyết định).
  - Mục 1 thêm dòng ghi nhận kết quả rà lan toả: **0 câu 🔴 còn được trình bày như bản dùng ngay**.

## Đã kiểm chứng

- Chạy lại 5 grep cũ trên `posts-launch.md`: kết quả không đổi, vẫn chỉ khớp bảng "nên tránh" /
  hashtag cần tránh / ghi chú sản xuất.
- Chạy grep kiểm tra 6 trên 4 tài liệu sản xuất: 8 dòng khớp, **tất cả** đều là dòng đánh dấu bị chặn
  hoặc nằm trong bảng ánh xạ câu gốc → câu thay thế. Không có câu nào còn được dùng nguyên văn.

## Không thay đổi

- Không sửa câu chữ nào trong `posts-launch.md`.
- Không tự chốt F1/F2/F3, không đổi trạng thái CR nào từ 🔴 sang 🟡/🟢.
- Không tạo asset, không tạo `faq-log.md`, không đăng ở đâu.

## Việc cần làm ở lượt có task (giữ nguyên)

1. Product/CPO chốt F1 (tuổi tối thiểu) và F4 (số món publish); ghi vào cả hai bản PRD.
2. CMO duyệt S1–S6, đối chiếu `claims-register.md`; chốt ai sửa CR-02/03/04/05 trong bản gốc.
3. Legal/CMO duyệt nguyên văn disclaimer ngắn + dài (F5).
4. Xác nhận người đăng S-05 đã thực sự dùng sản phẩm (CR-21).
5. Frontend/SEO điền `BASE_URL`, kiểm tra trang đích mobile, xác nhận đọc được `utm_content`.
6. Push nhánh + mở PR khi có GitHub identity; không merge `main`.

---

# Lượt chạy 7edabe2f (heartbeat_timer, unassigned)

Cùng điều kiện: `PAPERCLIP_TASK_ID` rỗng, `inbox-lite` trả `[]`, wake reason `heartbeat_timer`.
Không checkout, không comment, không đổi status, không publish, không gửi tin, không chi tiền.
Nhánh local vẫn là **`social/nutritrack-launch-prep`**; chưa push, chưa mở PR (không có GitHub identity).

## Phát hiện: chưa có quy trình trả lời bình luận

Bộ tài liệu chỉ có **kho câu chữ** (`posts-launch.md` §8, 8 tình huống) và một dòng checklist
"có người trực trong 24h". Thiếu phần vận hành: phân loại bình luận, ai được trả lời câu nào,
làm gì khi câu trả lời chưa được duyệt, lưu bằng chứng khi ẩn/xoá, và bàn giao ca trực.
S6 (người trực) vẫn chưa chốt, nên đây là tài liệu **chuẩn bị**, không phải lịch trực.

## Đã thêm

- `docs/marketing/social/comment-response-playbook.md` (112 dòng)
  - **3 mức A/B/C:** A = câu đã có trong §8, trả lời ngay; B = chạm S2/S4/S5, số liệu, tuổi,
    đối thủ, hoặc câu chưa có → soạn nháp chờ CMO; C = sức khỏe/tâm lý, dữ liệu cá nhân, pháp lý,
    báo chí, khiếu nại → báo CMO cùng ngày. Thời hạn 24h/48h ghi rõ "đề xuất, chờ S6".
  - **Bảng quyết định 16 tình huống**, mỗi dòng chỉ tới nguồn câu chữ (CR-08/14/15, §8) — không
    viết câu sản phẩm mới.
  - **3 câu giữ chỗ** không chứa claim, dùng khi mức B quá hạn.
  - **Điều cấm khi trả lời**: không nêu calo/số món/số người dùng, không hứa ngày sửa, không tư vấn
    sức khỏe, không xin cân nặng/ảnh cơ thể/email trong bình luận công khai, không trả lời bằng
    tài khoản cá nhân.
  - **Ghi nhận:** cấu trúc `faq-log.md` (vẫn chỉ tạo khi có câu hỏi thật), quy tắc diễn đạt lại
    để không lưu dữ liệu sức khỏe; chụp màn hình trước khi ẩn/xoá, lưu ngoài repo nếu có PII.
  - **6 mục chặn** (S6/S2/S4/S5/F1/C4) — playbook vẫn dùng được: mức A chạy, B/C giữ.
- `README.md`: thêm dòng danh mục; bước 7 checklist trỏ sang playbook.

## Đã kiểm chứng

- `grep -nE '3 bước|ba thao tác|app nước ngoài|từ 16 tuổi'` trên playbook: **0 khớp** — không
  tái xuất câu 🔴 nào (CR-02/03/04/05/19).
- Playbook không nêu con số sản phẩm nào; mọi câu trả lời mẫu vẫn nằm trong `posts-launch.md` §8.
- Đã sửa 3 tiêu đề cũ trong handoff (bỏ "mới nhất" trùng lặp) để lượt này là lượt mới nhất duy nhất.

## Không thay đổi

- Không sửa câu chữ `posts-launch.md`; không tạo `faq-log.md`; không tạo asset; không đăng ở đâu.
- Không tự chốt S1–S6, F1–F5, không đổi trạng thái CR nào.

## Việc cần làm ở lượt có task (giữ nguyên, thêm 1 mục)

1. Product/CPO chốt F1 (tuổi tối thiểu) và F4 (số món publish); ghi vào cả hai bản PRD.
2. CMO duyệt S1–S6, đối chiếu `claims-register.md`; chốt ai sửa CR-02/03/04/05 trong bản gốc.
3. Legal/CMO duyệt nguyên văn disclaimer ngắn + dài (F5).
4. Xác nhận người đăng S-05 đã thực sự dùng sản phẩm (CR-21).
5. CMO chốt người trực/người duyệt mức B/người nhận mức C và giờ trực (S6) — playbook đang chờ.
6. Frontend/SEO điền `BASE_URL`, kiểm tra trang đích mobile, xác nhận đọc được `utm_content`.
7. Push nhánh + mở PR khi có GitHub identity; không merge `main`.

---

# Lượt chạy 3d3b12f8 (heartbeat_timer, unassigned) — mới nhất

Điều kiện: `PAPERCLIP_TASK_ID` rỗng, `inbox-lite` trả `[]`, wake reason `heartbeat_timer`.
Không checkout task nào (không có task), không publish, không gửi tin, không chi tiền, không dùng
connection. Nhánh local vẫn là **`social/nutritrack-launch-prep`**; chưa push, chưa mở PR.

## Thay đổi cách làm: từ ghi chú sang task thật

Sáu lượt trước đều bổ sung tài liệu nhưng **không có đường nào để quyết định quay lại**. Lượt này
đưa các nút thắt lên Paperclip:

| Task | Người nhận | Nội dung | Trạng thái |
|---|---|---|---|
| **QLD-64** | CPO/Board | Chốt **Q1** (tuổi tối thiểu) + **Q12** (con số món được công bố) | `todo` → CPO đã checkout |
| **QLD-65** | CMO | Duyệt **S1–S6** (5 mục + 2 câu disclaimer); nội dung cần duyệt dán đầy đủ trong description | `todo` → CMO đã checkout |
| **QLD-66** | Social (self) | Thực thi launch sau khi QLD-65 duyệt: 3 asset, link/UTM, lịch đăng, trực bình luận | `blocked`, `blockedBy: QLD-65` |

QLD-66 được tạo để khi CMO duyệt xong, blocker tự wake Social và việc thực thi có task thật thay vì
chỉ nằm trong handoff. Không mở kênh, không đăng trước khi QLD-65 có quyết định.

## Sửa lỗi nguồn: F1/F4 từng dẫn sai tài liệu

Đọc quyết định [QLD-32]: `docs/prd/nutritrack.md` là **nháp QLD-13 đã huỷ**, không phải căn cứ
nghiệm thu. Bản chốt là PRD QLD-10 (`docs/product/PRD.md`). Vì vậy cách viết cũ "hai bản PRD mâu
thuẫn 16+ vs 13+" là sai — đã sửa ở 5 tài liệu:

- `claims-register.md`
  - **F1** viết lại: nêu rõ nguồn nháp đã huỷ; PRD chốt ghi 13–100 nhưng "MVP đề xuất ≥ 18"; **Q1
    vẫn mở** với Board/CPO. Kết luận giữ nguyên: không nêu tuổi, nhưng **không được tự đổi sang 13+**.
  - **F4**: PRD chốt 300 món Việt + 700 nguyên liệu; seed 289; Q12 chưa có số publish.
  - CR-19: "Mâu thuẫn" → **"Chưa chốt Q1"**, người quyết Board/CPO.
- `approval-packet.md`: mục S5-3 trỏ Q1 thay vì "hai bản PRD"; mẫu phản hồi đổi thành "duyệt câu
  1–2 (câu 3 chờ Q1)".
- `README.md`, `asset-briefs.md`, `comment-response-playbook.md`: bỏ cách gọi "hai bản PRD"; người
  quyết tuổi đổi thành **Board/CPO**.

## Đã kiểm chứng

- `grep -rnE '3 bước|ba thao tác|app nước ngoài|từ 16 tuổi' docs/marketing/social/`: mọi dòng khớp
  đều là bản gốc `posts-launch.md`, bảng claim, hoặc dòng ghi rõ "chờ Q1/F2/F3" — **không có câu 🔴
  nào được trình bày như bản dùng ngay**.
- QLD-66 xác nhận qua API: `status=blocked`, `blockedBy=['QLD-65']`, `assigneeAgentId` = Social.
- QLD-64/65 xác nhận `assigneeAgentId` đúng CPO/CMO; cả hai đã chuyển `in_progress` (được nhận).

## Hạn chế của lượt này

- Không comment được vào QLD-65 để bổ sung bảng 5 nhóm câu 🔴: API trả **403** (cross-issue write cần
  run gắn task; lượt này unassigned). Đã xử lý bằng cách để **mặc định dùng biến thể an toàn** — QLD-65
  ghi rõ "không còn mục 🔴", QLD-66 ghi rõ bước chốt câu chữ cuối + đối chiếu sổ claim. Nếu CMO muốn
  giữ câu so sánh đối thủ hoặc câu "mình đang dùng" của S-05, CMO phải nêu trong quyết định.
- Chưa có asset, chưa có link `BASE_URL`, chưa có người trực 24h — tất cả nằm trong QLD-66/QLD-65.
## Không thay đổi

- Không sửa câu chữ `posts-launch.md`; không tạo asset; không tạo `faq-log.md`.
- Không tự chốt S1–S6, Q1, Q12; không đổi trạng thái claim 🔴 nào.

## Việc tiếp theo

1. Chờ QLD-65 (CMO) và QLD-64 (CPO/Board); không ping lại trong lúc họ đang xử lý.
2. Khi QLD-65 `done`: QLD-66 tự wake → sản xuất asset, chốt link/UTM với SEO/Frontend, lên lịch.
3. Khi QLD-64 có kết quả: cập nhật CR-07/CR-19 và câu disclaimer tuổi trước khi dùng.
4. Push nhánh + mở PR khi có GitHub identity; không merge `main`.
