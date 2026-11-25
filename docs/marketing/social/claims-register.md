# NutriTrack — Sổ đăng ký claim cho bài social (NHÁP NỘI BỘ)

> **Trạng thái (05/11/2026): CMO đã duyệt nội dung S1–S5; CPO/Board chốt Q1-C + Q12; S6 hoãn mở
> kênh; chưa đăng.** Đây vẫn là bản đối chiếu nội bộ, chưa phải phê duyệt public của Board.
>
> Mục đích: mỗi câu trong `posts-launch.md` có một dòng truy vết — câu đó dựa trên nguồn nào,
> đã đủ cơ sở chưa, ai phải gỡ. Không thay thế `approval-packet.md`; đây là phần bằng chứng
> để CMO duyệt S1–S6 nhanh hơn.
>
> Nguồn quyết định: [QLD-65](/QLD/issues/QLD-65#document-cmo-social-decision) (S1–S5, S6 hoãn),
> [QLD-64](/QLD/issues/QLD-64) (Q1-C: không nêu tuổi; Q12: không công bố số món).
> Câu chữ cuối: `final-copy.md`.

**Quy ước trạng thái**

| Ký hiệu | Nghĩa | Được đăng? |
|---|---|---|
| 🟢 | Có cơ sở trong tài liệu sản phẩm hiện có, không phóng đại | Được, sau khi Board duyệt public + kênh/S6 được duyệt |
| 🟡 | Dùng được nhưng phải sửa câu chữ hoặc kèm điều kiện | Chỉ sau khi sửa đúng như cột "Việc phải làm" |
| 🔴 | Chưa có cơ sở, mâu thuẫn nguồn, hoặc cần người có thẩm quyền chốt | **Không đăng** |
| ⚪ | Bỏ — không dùng câu gốc; đã thay bằng biến thể an toàn | Không còn chặn vì câu gốc không được dùng |

## 1. Tổng hợp nhanh

- **26 mục** được rà trong `posts-launch.md` (24 claim + 2 mục kiểm tra phủ định).
- **19 🟢 · 0 🟡 · 1 🔴 · 6 ⚪ bỏ.**
- Mục 🔴 còn lại: **CR-23** ("NutriTrack đã mở dùng thử" ở Zalo S-10) — chưa có mốc launch thật,
  nên Zalo **không gửi**. Không còn 🔴 nào chặn S-01/S-02/S-03.
- 6 mục ⚪ là các câu gốc không được dùng: so sánh đối thủ (CR-02/03), "ba thao tác"/"3 bước"
  (CR-04/05), "mình đang dùng NutriTrack" (CR-21), câu khẳng định dinh dưỡng chung (CR-22).
  Tất cả đã có câu thay trong `final-copy.md` hoặc bị bỏ khỏi bài.
- 5 phát hiện F1–F5 **đã chốt** ngày 05/11 (xem mục 3): Q1-C không nêu tuổi, Q12 không nêu số món,
  dùng "vài thao tác", bỏ so sánh đối thủ, S5 duyệt nguyên văn 2 câu disclaimer.
- **Rà lan toả 05/11:** đã quét `README.md`, `asset-briefs.md`, `approval-packet.md`,
  `utm-and-link-plan.md`, và bản sản xuất `final-copy.md`. Không còn câu 🔴 nào được trình bày như
  bản dùng ngay. `posts-launch.md` vẫn là bản gốc để truy vết; câu cuối nằm ở `final-copy.md`.

## 2. Bảng claim

| ID | Claim (rút gọn) | Vị trí | Loại | Nguồn đối chiếu | Trạng thái | Việc phải làm |
|---|---|---|---|---|---|---|
| CR-01 | "NutriTrack — Ăn gì, biết ngay." | S-01, S-02, slide 5, bio | Thương hiệu | Marketing Kit QLD-5 (phương án 1); PRD dùng cùng tên | 🔴 | Chờ S1: CMO + Board kiểm tra tên/nhãn hiệu và tên pháp nhân |
| CR-02 | "Phở, bún, cơm tấm… không có trong mấy app nước ngoài." | S-01 | So sánh đối thủ | PRD §1 nêu MyFitnessPal/Cronometer thiếu món Việt — nhưng là **định vị**, không phải khảo sát có ngày/phiên bản | 🔴 | Bỏ câu so sánh hoặc đổi thành trải nghiệm ngôi thứ nhất có thật; nếu giữ, CMO/Legal phải có bằng chứng |
| CR-03 | "Tại sao app đếm calo nước ngoài không có phở?" | S-02 hook 0–3s | So sánh đối thủ | Như CR-02 | 🔴 | Viết lại hook không nêu đối thủ: "Vì sao tìm phở trong app bạn đang dùng lại khó?" |
| CR-04 | "Ba thao tác. Xong bữa trưa." | S-02 16–23s | Hiệu năng | PRD mục tiêu 1: ≤ 30 giây, **≤ 4 thao tác** khi dùng món gần đây; M2 là mục tiêu đo sau launch, chưa có số thực | 🔴 | Đổi thành "vài thao tác"; chỉ nói "ba" khi có biên bản usability test |
| CR-05 | "3 bước ghi một bữa" | S-07 tiêu đề | Hiệu năng | Như CR-04 | 🔴 | Đổi thành "Các bước ghi một bữa" hoặc "vài bước" |
| CR-06 | "Dùng ngay trên trình duyệt điện thoại, không cần tải app." | S-01, Zalo | Tính năng | PRD: web app responsive, mobile-first; app native ngoài phạm vi MVP | 🟢 | Giữ; không thêm "PWA", "offline", "như app native" |
| CR-07 | "tìm món Việt quen thuộc" | S-01 | Dữ liệu | Seed 289 món Việt (báo cáo `/calo` 05/11); PRD US-06.2/06.5; trường `is_vietnamese` | 🟢 | Không kèm con số (xem F4) |
| CR-08 | "chọn khẩu phần theo cách mình ăn" · "bát/tô/suất" | S-01, S-05, Zalo, S-12 | Tính năng | PRD US-LOG-02 (khẩu phần + gram); báo cáo `/calo`: 70/70 món publish có khẩu phần mặc định + gram | 🟢 | Không nêu gram/kcal cụ thể |
| CR-09 | "xem mình còn bao nhiêu cho ngày hôm nay" | S-01 | Tính năng | PRD US-13.1 (vòng "Còn lại X kcal") | 🟢 | Giữ |
| CR-10 | "Calo bạn tính được là một ước tính." | S-03 slide 1 | Phương pháp | PRD US-05.7 ("Ước tính, không thay thế tư vấn y tế"); landing §7 (nháp, chỉ tham khảo) | 🟢 | Giữ; không biến thành "mọi app đều sai" |
| CR-11 | "không app nào chính xác tuyệt đối" | S-12 | So sánh tuyệt đối | Không có nguồn cho phát ngôn về **mọi** app | 🟡 | Đổi thành "không có con số nào chính xác tuyệt đối, kể cả khi tự cân" (đã có ở kho bình luận) |
| CR-12 | "Có, ưu tiên món Việt." | S-12 | Tìm kiếm | PRD US-06.3: món Việt/món đã dùng được ưu tiên trong kết quả | 🟢 | Giữ |
| CR-13 | "Có cần cân không? → Không" | S-12 | Hướng dẫn dùng | Có khẩu phần mặc định, nhưng món tự tạo/nhập gram vẫn cần cân nếu muốn chính xác | 🟡 | Đổi thành "Không bắt buộc — bắt đầu bằng bát/tô/suất" |
| CR-14 | "báo cáo theo tuần" | Zalo | Tính năng | PRD US-19 (P0) | 🟢 | Có thể nói "báo cáo tuần"; báo cáo tháng là P0 nhưng không cần nêu |
| CR-15 | "công thức tự tạo" | Zalo | Tính năng | PRD US-22 (P0) | 🟢 | Giữ |
| CR-16 | "ghi bữa và nước" | Zalo | Tính năng | PRD US-15/16 (nước), US-07/08 (nhật ký) | 🟢 | Giữ |
| CR-17 | "mục tiêu calo–macro" | Zalo, S-01 | Tính năng | PRD US-05 | 🟢 | Giữ |
| CR-18 | "Trong giai đoạn MVP, NutriTrack miễn phí." | S-01 CTA, FAQ, Zalo | Thương mại | PRD: thanh toán/gói trả phí ngoài phạm vi MVP; không cam kết vĩnh viễn | 🔴 | Chờ S2 (CMO + Product); tuyệt đối không thêm "mãi mãi/trọn đời/100%" |
| CR-19 | "từ 16 tuổi; dưới 18 không đề xuất giảm cân" | Zalo | An toàn/độ tuổi | **Chưa chốt Q1** — xem F1 | 🔴 | Board/CPO chốt Q1; sau đó viết lại đúng một câu |
| CR-20 | "Số liệu dinh dưỡng mang tính tham khảo, không thay thế tư vấn y tế." | Cuối mọi bài | Disclaimer | `docs/product/PRD.md` §5.5 + US-05.7; `docs/prd/nutritrack.md` §3.0; landing §10/§11 | 🟡 | Chờ S5/Legal duyệt **nguyên văn**; chốt câu ngắn + câu dài (F5) |
| CR-21 | "Mình đang dùng NutriTrack cho việc này…" | S-05 | Trải nghiệm cá nhân | Không có bằng chứng trong tài liệu | 🔴 | Chỉ dùng nếu người đăng thật sự đã dùng; nếu không, đổi sang "Mình đang thử một công cụ…" hoặc bỏ |
| CR-22 | "thường chỉ vài món là phủ phần lớn bữa ăn" | S-05 | Dinh dưỡng | Không có nguồn nội bộ; là quan sát phổ biến nhưng chưa được chuyên gia duyệt | 🟡 | Ghi là trải nghiệm cá nhân ("với mình") hoặc bỏ; nếu giữ như một khẳng định chung, cần chuyên gia dinh dưỡng |
| CR-23 | "NutriTrack đã mở dùng thử" | Zalo S-10 | Mốc ra mắt | Chưa có ngày launch/go-live được chốt trong tài liệu | 🔴 | Chỉ gửi sau khi có mốc thật và CMO xác nhận; không dùng như tin "sắp ra mắt" |
| CR-24 | Không có calo từng món | Toàn bộ `posts-launch.md` | Kiểm tra phủ định | Đã grep: 0 câu trong caption; chỉ 1 ví dụ trong bảng "nên tránh" | 🟢 | Giữ; mọi số calo mới phải chờ C4 |
| CR-25 | Không có testimonial/số người dùng/rating/giải thưởng | Toàn bộ | Kiểm tra phủ định | Đã grep: không có; các câu liên quan chỉ nằm trong bảng "nên tránh" | 🟢 | Giữ |
| CR-26 | "đếm calo món Việt" | Slide 5, hashtag | Tính năng | Máy tính calo/macro + CSDL món Việt (PRD US-05, US-06) | 🟢 | Giữ |

## 3. Năm điểm phát hiện khi đối chiếu

### F1 — Độ tuổi tối thiểu chưa có quyết định cuối (chặn CR-19)

**Đối chiếu lại 05/11/2026 với quyết định [QLD-32](/QLD/issues/QLD-32#document-decision):**

| Nguồn | Câu | Trạng thái |
|---|---|---|
| `docs/prd/nutritrack.md` §3.0 | "tuổi 16–80 (dưới 18: cảnh báo…)" | **Nháp QLD-13 đã huỷ** — không phải căn cứ nghiệm thu, không dùng để đối chiếu |
| PRD QLD-10 (`docs/product/PRD.md`) §8.1 | "Tuổi 13–100 (MVP đề xuất cho người ≥ 18…; 13–17 hiện cảnh báo)" | Bản chốt |
| PRD QLD-10, câu hỏi mở Q1 | "Cho đăng ký từ 13 tuổi nhưng < 18 chỉ cảnh báo…"; người quyết: **Board/CPO** | **Chưa chốt** |

QLD-32 §4 đã có quy tắc tạm cho Engineering (13–17 dùng được, ẩn mục tiêu giảm cân; <13 chặn) để
sửa QLD-25, nhưng Q1 **vẫn mở** và được xếp vào cổng "trước phát hành công khai". Vì vậy:

- Câu "từ 16 tuổi" **chắc chắn sai** ở mọi phương án.
- Nhưng **không được tự đổi thành "từ 13 tuổi"**: Q1 chưa chốt, và §8.1 đang đề xuất ≥ 18 cho MVP.

**Đề nghị:** Board/CPO chốt Q1 và cập nhật PRD QLD-10 trước khi Social viết lại CR-19. Trong lúc
chờ: không nêu con số tuổi trong caption/asset; Zalo/S-10 không gửi; câu hỏi tuổi xử lý mức B
(`comment-response-playbook.md`).

### F2 — "Ba thao tác" là mục tiêu, chưa phải kết quả (chặn CR-04, CR-05)

PRD đặt mục tiêu **≤ 4 thao tác** và **≤ 30 giây** (median) khi dùng món gần đây/hay dùng; M2 còn
ghi rõ "đo sau 8 tuần kể từ launch". Chưa có biên bản đo nào trong repo. Vì vậy không được viết
"ba thao tác" hay "3 bước" như thể đã kiểm chứng.

**Đề nghị:** dùng "vài thao tác" (đã có trong S-03) cho tới khi có số đo thật.

### F3 — Câu so sánh đối thủ chưa có bằng chứng (chặn CR-02, CR-03)

PRD §1 nói các app phổ biến thiếu món Việt, nhưng đó là **luận điểm định vị**, không kèm khảo sát
phiên bản/ngày. Social không nên biến luận điểm thành câu khẳng định về sản phẩm khác.

**Đề nghị:** bỏ tên/ám chỉ đối thủ khỏi hook và caption; kể trải nghiệm của người đăng nếu có thật.
Nếu CMO muốn giữ, cần bằng chứng kiểm tra tại thời điểm đăng.

### F4 — Số món: PRD chốt 300/700, seed mới 289, chưa có số được công bố

- PRD QLD-10, Q12: **≥ 300 món Việt + ≥ 700 thực phẩm/nguyên liệu chung**.
- Seed đo tại SHA `5293671`: **289 mục**, 100% gắn `isVietnamese=true`; **0 mục nguyên liệu chung
  (USDA)** — xem [QLD-32](/QLD/issues/QLD-32#document-decision).
- `docs/prd/nutritrack.md` (≥ 1500 món / ≥ 500 món Việt) là **nháp QLD-13 đã huỷ**, không dùng.
- CPO khuyến nghị bổ sung đủ trước Go; nếu giảm ngưỡng thì phải Board duyệt. Q12 vì vậy **chưa có
  con số publish**.

Social hiện **không nêu con số nào** — giữ nguyên như vậy. Khi Product chốt con số publish, cập nhật
CR-07 và chỉ dùng đúng con số đã chốt, kèm ngày đo.

### F5 — Chưa có câu disclaimer "dài" duy nhất để Legal duyệt (chặn CR-20)

`README.md` đang trỏ "dùng nguyên câu trong landing-copy.md §7 và §10", nhưng §7 là đoạn văn nhiều
câu, không phải một chuỗi cố định. Đề xuất chốt 2 chuỗi (chờ Legal duyệt, **chưa phải bản chính thức**):

- **Ngắn (mọi caption):**
  `Số liệu dinh dưỡng mang tính tham khảo, không thay thế tư vấn y tế.`
- **Dài (bài có nội dung sức khỏe/cân nặng):**
  `NutriTrack là công cụ theo dõi dinh dưỡng, không phải dịch vụ tư vấn y tế. Số liệu dinh dưỡng mang tính tham khảo và có thể sai lệch theo khẩu phần, nguyên liệu, cách chế biến.`

Câu dài ghép từ 2 bullet ở landing §10; không thêm nội dung mới. Câu giới hạn tuổi **để trống**
cho tới khi Q1 được chốt.

## 4. Kiểm tra tự động trước khi đăng

Chạy trong thư mục repo. Mỗi lệnh chỉ được trả về các dòng nằm trong bảng "nên tránh", ghi chú
sản xuất hoặc hashtag cần tránh — **không** được có câu nào trong caption/bài đăng thật.

**1. Không có calo từng món**
```bash
grep -nE '[0-9]+[[:space:]]*(calo|kcal)' docs/marketing/social/posts-launch.md
```
Hiện tại: chỉ dòng ví dụ "Phở bò chỉ có 350 calo" trong bảng "nên tránh".

**2. Không có số món**
```bash
grep -nE '\b(289|300|500|700|1500)\b' docs/marketing/social/posts-launch.md
```
Hiện tại: không có dòng nào.

**3. Không có cam kết tuyệt đối**
```bash
grep -niE 'mãi mãi|trọn đời|free 100|chính xác 100|chuẩn y khoa|số 1|thần tốc|detox' docs/marketing/social/posts-launch.md
```
Hiện tại: chỉ các dòng nhắc "không được dùng", bảng "nên tránh" và hashtag cần tránh.

**4. Không có cam kết giảm cân**
```bash
grep -niE 'giảm [0-9]+([.,][0-9]+)?[[:space:]]?kg|kg/tuần|before/after|trước.*sau' docs/marketing/social/posts-launch.md
```
Hiện tại: chỉ dòng "Giảm 3kg trong 2 tuần…" trong bảng "nên tránh".

**5. Không có bằng chứng xã hội bịa**
```bash
grep -niE 'người dùng|rating|đánh giá [0-9]|giải thưởng|bác sĩ khuyên' docs/marketing/social/posts-launch.md
```
Hiện tại: chỉ ghi chú sản xuất và bảng "nên tránh"; không có trong caption.

Nếu lệnh trả về dòng mới ngoài các ngoại lệ trên: dừng, thêm dòng vào bảng claim trước, không đăng.

**6. Không để câu 🔴 lọt vào tài liệu sản xuất** (README, brief asset, gói duyệt, kế hoạch link)
```bash
grep -nE '3 bước|ba thao tác|Ba thao tác|app nước ngoài|app đếm calo nước ngoài|từ 16 tuổi' \
  docs/marketing/social/README.md docs/marketing/social/asset-briefs.md \
  docs/marketing/social/approval-packet.md docs/marketing/social/utm-and-link-plan.md
```
Được phép trả về: dòng ghi rõ "bản gốc", "đang chờ F1/F2/F3", "chưa dùng", hoặc câu thay thế an toàn
trong bảng của `asset-briefs.md`. **Không** được trả về một câu đang được trình bày như bản dùng ngay.
`posts-launch.md` là bản gốc nên không đưa vào phạm vi lệnh này; câu 🔴 ở đó chỉ được sửa khi có
quyết định, không tự sửa.

## 5. Cách cập nhật sổ này

1. Mỗi claim mới (bài mới, comment mới, asset mới) phải có ID `CR-xx` trước khi vào lịch đăng.
2. Chỉ đổi 🟡/🔴 → 🟢 khi có **nguồn + ngày + người chốt**. Ghi vào cột "Nguồn đối chiếu".
3. Khi CMO duyệt S1–S6, ghi kết quả vào bảng duyệt ở `approval-packet.md`, rồi cập nhật các dòng
   liên quan ở đây (không sửa ngược bảng duyệt).
4. Không xoá dòng đã bị bỏ; đổi trạng thái thành "bỏ" và ghi lý do, để giữ lịch sử.
5. Sổ này **không** thay thế việc kiểm tra câu chữ cuối cùng của người duyệt.

## 6. Việc chặn đăng ngay bây giờ

- S-01, S-02, S-07, S-10 và câu giới hạn tuổi: chờ F1/F2/F3 + S1/S2.
- S-05: chờ xác nhận người đăng đã thực sự dùng sản phẩm (CR-21).
- Mọi bài: chờ S5/Legal duyệt disclaimer (CR-20) và S6 chốt kênh/người trực.
- Không publish, không gửi tin, không chi tiền cho tới khi có các mục trên.
