# PRD NutriTrack — Web quản lý dinh dưỡng cá nhân (MVP) — bản nháp v0.1

Tác giả: Business Analyst · Task: QLD-13 · Duyệt: CPO (QLD-6)

## 1. Tổng quan, mục tiêu, chỉ số thành công

**Tổng quan.** NutriTrack là web app (responsive, mobile-first) giúp người Việt đặt mục tiêu cân nặng, tự tính mục tiêu kcal/macro, ghi nhật ký ăn uống nhanh với CSDL món Việt, theo dõi nước/cân nặng và xem báo cáo tuần/tháng.

**Mục tiêu sản phẩm**
1. Ghi một bữa ăn thông thường trong ≤ 30 giây (≤ 4 thao tác khi dùng món gần đây/hay dùng).
2. Người dùng thấy ngay "còn bao nhiêu kcal/macro hôm nay".
3. Dữ liệu dinh dưỡng món Việt đủ dùng hằng ngày.
4. Mục tiêu tính theo công thức minh bạch, có giới hạn an toàn.

**Chỉ số thành công (đo sau 8 tuần kể từ launch; định nghĩa đo lường cần Data/Analytics xác nhận — xem Câu hỏi mở Q1)**

| Mã | Chỉ số | Mục tiêu |
|---|---|---|
| M1 | Hoàn tất onboarding (đăng ký → có mục tiêu kcal) | ≥ 70% người đăng ký |
| M2 | Thời gian từ mở app đến lưu 1 món (median) | ≤ 30 giây |
| M3 | Người dùng ghi ≥ 1 bữa vào ngày 1 sau đăng ký (D1 log rate) | ≥ 50% |
| M4 | Retention D7 (có ghi nhật ký ≥ 1 lần ở ngày 7–8) | ≥ 30% |
| M5 | Số ngày có ghi nhật ký / 7 ngày (người dùng hoạt động) | ≥ 4 ngày |
| M6 | Tìm món có kết quả (không rỗng) | ≥ 90% truy vấn |
| M7 | Tìm món p95 | < 300 ms |
| M8 | Lighthouse Accessibility trang chính | ≥ 90 |

## 2. Persona

**P1 — Lan, 28 tuổi, nhân viên văn phòng Hà Nội (giảm cân).** Nữ, 160 cm, 62 kg, vận động ít. Muốn xuống 56 kg trong ~5 tháng. Ăn cơm văn phòng, phở, bún, trà sữa; không biết gram. Cần: ước lượng theo khẩu phần ("1 bát", "1 tô"), món Việt có sẵn, cảnh báo khi ăn vượt, nhắc ghi bữa. Dùng chủ yếu điện thoại.

**P2 — Hùng, 24 tuổi, sinh viên/đi tập gym TP.HCM (tăng cơ).** Nam, 175 cm, 66 kg, tập 5 buổi/tuần. Muốn tăng 4 kg nạc. Cần: mục tiêu protein cao, chỉnh tay macro, món tự nấu (ức gà, trứng, whey) lưu thành công thức, xem xu hướng cân nặng và protein theo tuần. Dùng cả laptop và điện thoại.

**P3 — Bà Mai, 52 tuổi, nội trợ Đà Nẵng (giữ sức khỏe).** Nữ, 155 cm, 55 kg, vận động nhẹ. Muốn giữ cân, hạn chế đường và natri (huyết áp biên giới). Cần: giao diện chữ lớn, dễ dùng, báo cáo đường/natri/chất xơ, lập thực đơn tuần thủ công cho gia đình, dark mode không bắt buộc nhưng cỡ chữ lớn.

## 3–5. User stories, Acceptance criteria, MoSCoW

Quy ước: AC dạng Given/When/Then. Ưu tiên: **M**ust / **S**hould / **C**ould.

### 3.0 Quy tắc nghiệp vụ dùng chung (nguồn duy nhất cho CTO/QA)

**BMR (Mifflin-St Jeor)**, đơn vị kcal/ngày:
- Nam: `BMR = 10·cân_nặng(kg) + 6.25·chiều_cao(cm) − 5·tuổi + 5`
- Nữ: `BMR = 10·cân_nặng(kg) + 6.25·chiều_cao(cm) − 5·tuổi − 161`

**Hệ số vận động (TDEE = BMR × hệ số)**

| Mức | Mô tả | Hệ số |
|---|---|---|
| sedentary | Ít vận động (văn phòng, không tập) | 1.2 |
| light | Nhẹ (tập 1–3 buổi/tuần) | 1.375 |
| moderate | Vừa (3–5 buổi/tuần) | 1.55 |
| active | Nhiều (6–7 buổi/tuần) | 1.725 |
| very_active | Rất nhiều (lao động nặng/tập 2 lần/ngày) | 1.9 |

**Mục tiêu kcal** `kcal_mục_tiêu = TDEE + điều_chỉnh`
- Giảm cân: điều chỉnh −500 (mặc định); người dùng chọn −250 / −500 / −750.
- Giữ cân: 0.
- Tăng cân: +300 (mặc định); chọn +250 / +300 / +500.

**Giới hạn an toàn**
- Sàn kcal: nữ 1200, nam 1500 (mục tiêu không bao giờ thấp hơn, kể cả chỉnh tay → bị chặn).
- Mức thâm hụt tối đa 25% TDEE: nếu `TDEE − kcal_mục_tiêu > 0.25·TDEE`, tự nâng mục tiêu lên `0.75·TDEE` (rồi áp sàn); hiển thị thông báo.
- Hồ sơ hợp lệ: tuổi 16–80 (dưới 18: hiện cảnh báo "nên tham khảo bác sĩ", vẫn cho dùng), chiều cao 120–230 cm, cân nặng 30–300 kg.
- Mục tiêu cân nặng: giảm → mục tiêu < cân hiện tại; tăng → mục tiêu > cân hiện tại; BMI mục tiêu ≥ 18.5 (nếu thấp hơn: chặn, thông báo).
- Có dòng disclaimer: "Thông tin chỉ mang tính tham khảo, không thay thế tư vấn y tế".

**Macro mặc định**
- Protein (g) = hệ số × cân nặng hiện tại: giảm 2.0 g/kg · giữ 1.6 g/kg · tăng 1.8 g/kg.
- Fat = 25% kcal_mục_tiêu ÷ 9.
- Carb = (kcal_mục_tiêu − 4·protein − 9·fat) ÷ 4; nếu < 50 g thì đặt carb = 50 g và giảm fat tương ứng nhưng không dưới 20% kcal.
- Năng lượng: P = 4, C = 4, F = 9 kcal/g.

**Làm tròn**: BMR và TDEE làm tròn số nguyên gần nhất; kcal_mục_tiêu làm tròn bội số 10 gần nhất (sau áp giới hạn); gram macro làm tròn số nguyên; dinh dưỡng của món/lượt ăn lưu 1 chữ số thập phân và hiển thị kcal số nguyên, gram 1 chữ số thập phân (≥100 g hiển thị số nguyên); cân nặng 1 chữ số thập phân (bước 0.1 kg); nước làm tròn 10 ml.

**Ngày nhật ký** tính theo múi giờ của người dùng (mặc định Asia/Ho_Chi_Minh), ngày bắt đầu 00:00.

---

### 3.1 Tài khoản & hồ sơ (AUTH, PRF)

**US-AUTH-01 (M)** Là người dùng mới, tôi muốn đăng ký bằng email và mật khẩu, để có tài khoản lưu dữ liệu riêng.
- AC1: Given email chưa tồn tại và mật khẩu ≥ 8 ký tự gồm chữ và số, When gửi đăng ký, Then tài khoản được tạo, tôi được đăng nhập và chuyển tới onboarding hồ sơ.
- AC2: Given email đã tồn tại, When đăng ký, Then hiển thị "Email này đã được đăng ký" và không tạo tài khoản.
- AC3: Given email sai định dạng hoặc mật khẩu < 8 ký tự, When gửi, Then lỗi nằm ngay dưới trường tương ứng ("Email không hợp lệ" / "Mật khẩu tối thiểu 8 ký tự, gồm chữ và số") và form không gửi.
- AC4: Given đăng ký thành công, When kiểm tra dữ liệu, Then mật khẩu chỉ lưu dạng băm (không lưu plaintext) (QA kiểm bằng DB/API).

**US-AUTH-02 (M)** Là người dùng, tôi muốn đăng nhập/đăng xuất, để truy cập dữ liệu của mình an toàn.
- AC1: Given thông tin đúng, When đăng nhập, Then vào Dashboard hôm nay trong < 2 giây (p95) và phiên giữ 30 ngày trên thiết bị tin cậy ("Ghi nhớ tôi") hoặc hết khi đóng trình duyệt.
- AC2: Given email hoặc mật khẩu sai, When đăng nhập, Then hiển thị "Email hoặc mật khẩu không đúng" (không tiết lộ trường nào sai).
- AC3: Given đăng nhập sai 5 lần liên tiếp trong 15 phút, When thử lần 6, Then khóa 15 phút với thông báo "Thử lại sau 15 phút".
- AC4: Given đã đăng nhập, When bấm Đăng xuất, Then phiên bị hủy và truy cập trang cần đăng nhập chuyển về màn Đăng nhập.

**US-AUTH-03 (S)** Là người dùng, tôi muốn đặt lại mật khẩu qua email, để lấy lại tài khoản khi quên.
- AC1: Given email đã đăng ký, When yêu cầu đặt lại, Then gửi liên kết hiệu lực 60 phút và hiển thị thông báo trung tính "Nếu email tồn tại, chúng tôi đã gửi hướng dẫn" (cả khi email không tồn tại).
- AC2: Given liên kết hết hạn hoặc đã dùng, When mở, Then hiện "Liên kết đã hết hạn" kèm nút yêu cầu lại.

**US-PRF-01 (M)** Là người dùng mới, tôi muốn nhập hồ sơ (tuổi/ngày sinh, giới tính, chiều cao, cân nặng, mức vận động, mục tiêu giảm/giữ/tăng), để app tính mục tiêu cho tôi.
- AC1: Given hồ sơ đầy đủ và hợp lệ theo 3.0, When lưu, Then hồ sơ được lưu và chuyển tới màn xem mục tiêu tự tính (US-TGT-01).
- AC2: Given giá trị ngoài khoảng (tuổi 16–80, cao 120–230 cm, nặng 30–300 kg), When lưu, Then hiển thị lỗi cụ thể ("Chiều cao phải từ 120 đến 230 cm") và không lưu.
- AC3: Given mục tiêu = giảm/tăng, When nhập cân nặng mục tiêu không hợp lý (giảm mà ≥ cân hiện tại, hoặc BMI mục tiêu < 18.5), Then chặn lưu với thông báo giải thích.
- AC4: Given chưa hoàn tất hồ sơ, When vào Dashboard, Then bị chuyển về onboarding hồ sơ.

**US-PRF-02 (M)** Là người dùng, tôi muốn sửa hồ sơ sau này, để mục tiêu luôn đúng khi cân nặng/vận động thay đổi.
- AC1: Given hồ sơ đã có, When đổi cân nặng/mức vận động và lưu, Then mục tiêu kcal/macro được tính lại và hiện bản xem trước "cũ → mới" để xác nhận trước khi áp dụng.
- AC2: Given lịch sử nhật ký đã có, When đổi mục tiêu, Then dữ liệu các ngày trước giữ nguyên mục tiêu cũ của ngày đó (áp mục tiêu mới từ hôm nay).
- AC3: Given người dùng ghi cân nặng mới ở US-WGT-01, When ghi, Then hệ thống hỏi "Cập nhật mục tiêu theo cân nặng mới?" (đồng ý → tính lại).

**US-PRF-03 (S)** Là người dùng, tôi muốn xóa tài khoản và xuất dữ liệu của mình, để kiểm soát dữ liệu sức khỏe.
- AC1: Given đã đăng nhập, When chọn "Xuất dữ liệu", Then nhận file CSV/JSON gồm hồ sơ, nhật ký, cân nặng, nước trong ≤ 30 giây (với ≤ 1 năm dữ liệu).
- AC2: Given chọn "Xóa tài khoản" và nhập lại mật khẩu, When xác nhận, Then toàn bộ dữ liệu cá nhân bị xóa vĩnh viễn trong ≤ 30 ngày (xóa mềm ngay, người dùng không đăng nhập lại được) và gửi email xác nhận.
- AC3: Given nhập sai mật khẩu khi xóa, Then không xóa, hiện "Mật khẩu không đúng".

### 3.2 Tính mục tiêu tự động (TGT)

**US-TGT-01 (M)** Là người dùng, tôi muốn app tự tính BMR, TDEE, kcal và macro mục tiêu, để biết mình nên ăn bao nhiêu mỗi ngày.
- AC1: Given nữ, 28 tuổi, 160 cm, 62 kg, mức sedentary, mục tiêu giảm (−500), When tính, Then BMR = 10·62+6.25·160−5·28−161 = **1319**; TDEE = 1319×1.2 = **1583**; kcal mục tiêu = 1083 → bị nâng lên sàn nữ **1200**; hiển thị thông báo "Mục tiêu được nâng lên mức tối thiểu an toàn 1200 kcal".
- AC2: Given nam, 24 tuổi, 175 cm, 66 kg, mức active (1.725), mục tiêu tăng (+300), When tính, Then BMR = 660+1093.75−120+5 = 1638.75 → **1639**; TDEE = 1638.75×1.725 ≈ **2827**; kcal = 3127 → làm tròn **3130**; protein = 1.8×66 = **119 g**; fat = 0.25×3130÷9 = **87 g**; carb = (3130−476−783)÷4 = **468 g** (làm tròn gram số nguyên).
- AC3: Given kết quả, When hiển thị, Then thấy từng bước: BMR, hệ số vận động, TDEE, mức điều chỉnh, kcal mục tiêu, P/C/F (g và % kcal), kèm nút "Công thức tính" giải thích ngắn.
- AC4: Given mọi tổ hợp đầu vào hợp lệ, When tính, Then kcal mục tiêu ≥ sàn (nữ 1200/nam 1500) và thâm hụt ≤ 25% TDEE; kiểm bằng unit test với ≥ 20 ca (QA/CTO).
- AC5: Given tỷ lệ macro tính ra có carb < 50 g, When tính, Then áp quy tắc 3.0 (carb = 50 g, fat giảm nhưng ≥ 20% kcal).

**US-TGT-02 (M)** Là người dùng, tôi muốn chỉnh tay kcal và macro mục tiêu, để phù hợp lời khuyên riêng của bác sĩ/HLV.
- AC1: Given màn mục tiêu, When nhập kcal tay trong [sàn, 6000] và macro, Then lưu mục tiêu "tùy chỉnh", kèm nhãn "Tùy chỉnh" và nút "Khôi phục mặc định".
- AC2: Given kcal nhập < sàn an toàn, When lưu, Then chặn với "Mục tiêu tối thiểu là 1200 kcal (nữ) / 1500 kcal (nam)".
- AC3: Given nhập macro (g), When tổng kcal macro (4P+4C+9F) lệch kcal mục tiêu > 5%, Then hiển thị cảnh báo "Tổng macro (X kcal) lệch mục tiêu (Y kcal)" và cho lưu nếu người dùng xác nhận; ≤ 5% thì không cảnh báo.
- AC4: Given đã chỉnh tay, When hồ sơ đổi (PRF-02), Then không tự ghi đè mục tiêu tùy chỉnh mà hỏi người dùng giữ hay tính lại.

**US-TGT-03 (S)** Là người dùng giảm/tăng cân, tôi muốn chọn tốc độ (thâm hụt/thặng dư), để cân bằng giữa tốc độ và độ khó.
- AC1: Given mục tiêu giảm, When chọn −250/−500/−750, Then kcal tính lại ngay và hiển thị tốc độ ước tính (≈ 0.25/0.5/0.75 kg/tuần; công thức 7700 kcal ≈ 1 kg).
- AC2: Given lựa chọn khiến vượt giới hạn 25% TDEE hoặc dưới sàn, When chọn, Then áp giới hạn an toàn và hiển thị lý do.

### 3.3 Nhật ký ăn uống (LOG)

Bữa: sáng, trưa, tối, phụ (4 loại cố định).

**US-LOG-01 (M)** Là người dùng, tôi muốn tìm món trong CSDL (gồm món Việt), để ghi nhanh thứ tôi ăn.
- AC1: Given CSDL ≥ 1500 món trong đó ≥ 500 món Việt (phở bò, bún chả, cơm tấm, bánh mì…), When gõ "pho bo" (không dấu) hoặc "phở bò", Then kết quả gồm "Phở bò" trong top 5 (tìm không phân biệt dấu/hoa thường), p95 < 300 ms.
- AC2: Given từ khóa không có kết quả, When tìm, Then hiện trạng thái rỗng "Không tìm thấy "xyz"" kèm 2 nút "Tạo món mới" và "Xem món gần đây".
- AC3: Given mỗi kết quả, Then hiển thị tên, khẩu phần mặc định, kcal/khẩu phần; kết quả phân trang/cuộn vô hạn 20 mục mỗi lần.
- AC4: Given mất mạng/lỗi server, When tìm, Then hiện "Không tải được. Thử lại" với nút Thử lại, không mất từ khóa.

**US-LOG-02 (M)** Là người dùng, tôi muốn thêm món vào một bữa với khẩu phần hoặc gram, để dinh dưỡng được tính đúng.
- AC1: Given món có khẩu phần (vd "1 tô = 450 g"), When chọn 1.5 tô, Then lượng = 675 g và kcal/macro = giá trị trên 100 g × 6.75; hiển thị xem trước trước khi lưu.
- AC2: Given nhập gram, When giá trị không nằm trong (0, 5000] hoặc số khẩu phần ngoài (0, 20], Then lỗi "Nhập số lớn hơn 0 và tối đa 5000 g" và không lưu.
- AC3: Given bấm Lưu, When thành công, Then món xuất hiện trong bữa đã chọn, tổng kcal/macro bữa và ngày cập nhật ≤ 1 giây, kèm snackbar "Đã thêm vào Bữa trưa" có nút Hoàn tác (5 giây).
- AC4: Given món lưu, Then giá trị dinh dưỡng được lưu "chụp lại" tại thời điểm ghi (đổi dữ liệu món sau này không làm đổi nhật ký cũ).

**US-LOG-03 (M)** Là người dùng, tôi muốn sửa hoặc xóa một món đã ghi, để chỉnh khi ghi nhầm.
- AC1: Given món trong nhật ký, When đổi lượng và lưu, Then tổng cập nhật đúng; đổi sang bữa khác được.
- AC2: Given bấm xóa, When xác nhận hoặc không hoàn tác trong 5 giây, Then món bị xóa và tổng ngày giảm tương ứng.
- AC3: Given mất mạng khi lưu, Then thao tác báo lỗi rõ và không để dữ liệu nửa chừng (giao dịch nguyên tử).

**US-LOG-04 (M)** Là người dùng, tôi muốn xem nhật ký theo ngày và đổi ngày, để ghi bù hoặc xem lại.
- AC1: Given màn Nhật ký, When chọn ngày bất kỳ trong quá khứ hoặc hôm nay, Then thấy 4 bữa với món, kcal từng bữa và tổng ngày so mục tiêu.
- AC2: Given ngày tương lai, When chọn, Then không cho ghi (lưu ý: có thể xem), hiện "Không thể ghi nhật ký cho ngày chưa đến".
- AC3: Given ngày/bữa chưa có món, Then hiện trạng thái rỗng "Chưa có món nào — Thêm món" với nút thêm.

**US-LOG-05 (S)** Là người dùng, tôi muốn xem "gần đây" và "hay dùng", để thêm lại món quen chỉ với 1–2 chạm.
- AC1: Given đã ghi món trong 30 ngày qua, When mở Thêm món, Then tab "Gần đây" hiện tối đa 20 món sắp theo mới nhất, tab "Hay dùng" hiện 20 món theo số lần ghi giảm dần (30 ngày), mỗi mục kèm khẩu phần dùng lần trước.
- AC2: Given bấm "+" ở món gần đây, When nhấn, Then thêm ngay đúng khẩu phần lần trước vào bữa đang chọn (≤ 2 thao tác).
- AC3: Given người dùng mới, Then hai tab hiện trạng thái rỗng hướng dẫn "Món bạn ăn sẽ hiện ở đây".

**US-LOG-06 (S)** Là người dùng, tôi muốn sao chép bữa hôm trước, để ghi nhanh khi ăn lặp lại.
- AC1: Given hôm qua có bữa sáng với 3 món, When chọn "Sao chép bữa hôm qua" vào bữa sáng hôm nay, Then 3 món được thêm với cùng lượng, tôi có thể bỏ chọn từng món trước khi xác nhận.
- AC2: Given nguồn rỗng, Then nút bị vô hiệu hoá/hiện "Hôm qua chưa ghi bữa này".
- AC3: Given chọn ngày nguồn khác (chọn ngày), When sao chép, Then hoạt động tương tự.

**US-LOG-07 (M)** Là người dùng, tôi muốn tạo món tự tạo (nhập tay dinh dưỡng), để ghi món không có trong CSDL.
- AC1: Given form món, When nhập tên (1–80 ký tự), khẩu phần mặc định (g) và kcal, protein, carb, fat (≥ 0, trên 100 g hoặc trên khẩu phần), Then lưu món vào "Món của tôi" và tìm được ngay.
- AC2: Given thiếu tên hoặc kcal, Then lỗi theo trường; giá trị âm bị chặn; nếu 4P+4C+9F lệch kcal > 20% thì cảnh báo mềm.
- AC3: Given món tự tạo, Then chỉ chủ sở hữu thấy; có thể sửa/xóa (xóa không ảnh hưởng nhật ký cũ — xem LOG-02 AC4).
- AC4: Given trùng tên, Then cảnh báo "Bạn đã có món tên này" nhưng cho phép lưu.

### 3.4 Dashboard hôm nay (DSH)

**US-DSH-01 (M)** Là người dùng, tôi muốn thấy vòng kcal còn lại và thanh macro, để biết hôm nay còn được ăn bao nhiêu.
- AC1: Given mục tiêu 1800 kcal, đã ăn 1200, When mở Dashboard, Then vòng hiển thị "Còn lại 600 kcal" (= mục tiêu − đã ăn), phần trăm vòng = 66.7% (làm tròn hiển thị 67%).
- AC2: Given đã ăn 2000/1800, Then vòng chuyển trạng thái "Vượt 200 kcal" (màu cảnh báo + icon/văn bản, không chỉ dựa vào màu).
- AC3: Given 3 thanh macro P/C/F, Then mỗi thanh hiện "đã ăn / mục tiêu (g)" và %; vượt mục tiêu hiện trạng thái vượt; có `aria-label` đọc được bằng screen reader.
- AC4: Given chưa ghi gì, Then vòng hiện "Còn lại = mục tiêu", macro 0, và CTA "Ghi bữa đầu tiên hôm nay".
- AC5: Given thêm/xóa món, Then Dashboard cập nhật ≤ 1 giây không cần tải lại trang; tải ban đầu LCP < 2.5 s trên 4G.

**US-DSH-02 (M)** Là người dùng, tôi muốn thấy tóm tắt 4 bữa và nước uống trên Dashboard, để nắm nhanh trong ngày.
- AC1: Given dữ liệu hôm nay, Then thấy 4 thẻ bữa (sáng/trưa/tối/phụ) mỗi thẻ có kcal và số món, bấm vào thẻ mở bữa đó; có nút "+" thêm món vào đúng bữa.
- AC2: Given thẻ nước, Then hiện "X / mục tiêu ml" với nút +250 ml nhanh (xem US-WTR-01).
- AC3: Given bữa rỗng, Then thẻ hiện "Chưa ghi" và nút thêm.

**US-DSH-03 (C)** Là người dùng, tôi muốn thấy lời nhắc/lời khen ngắn dựa trên tiến độ, để có động lực.
- AC1: Given ăn trong 90–100% kcal mục tiêu, Then hiện thông điệp tích cực; vượt > 10% hiện gợi ý nhẹ nhàng (không chê trách).
- AC2: Given người dùng tắt gợi ý trong Cài đặt, Then thông điệp không hiện.

### 3.5 Theo dõi nước & cân nặng (WTR, WGT)

**US-WTR-01 (M)** Là người dùng, tôi muốn ghi nước uống nhanh, để theo dõi đủ nước.
- AC1: Given mục tiêu nước mặc định = 35 ml × cân nặng (làm tròn 100 ml; chỉnh tay 500–6000 ml), When bấm +250 ml (hoặc chọn 150/330/500/tùy nhập), Then tổng nước hôm nay tăng đúng lượng ≤ 1 giây.
- AC2: Given nhập tùy ý ngoài (0, 2000] ml một lần, Then lỗi "Nhập từ 10 đến 2000 ml".
- AC3: Given ghi nhầm, When bấm Hoàn tác/xóa lượt, Then tổng giảm tương ứng, không âm.
- AC4: Given đạt ≥ 100% mục tiêu, Then hiển thị trạng thái hoàn thành; vẫn cho ghi thêm.

**US-WGT-01 (M)** Là người dùng, tôi muốn ghi cân nặng theo ngày và xem biểu đồ xu hướng, để biết tiến độ.
- AC1: Given nhập cân 30.0–300.0 kg (bước 0.1), When lưu, Then lưu cho ngày chọn (mỗi ngày một giá trị; ghi lại cùng ngày thì cập nhật).
- AC2: Given ≥ 2 điểm dữ liệu, Then biểu đồ đường hiển thị 7/30/90 ngày kèm đường xu hướng (trung bình trượt 7 ngày) và đường cân mục tiêu; có bảng dữ liệu thay thế cho screen reader.
- AC3: Given 0–1 điểm, Then trạng thái rỗng "Ghi thêm cân nặng để xem xu hướng" kèm nút ghi.
- AC4: Given thay đổi so với lần trước > 5 kg trong ≤ 7 ngày, When lưu, Then hỏi xác nhận "Bạn có chắc? Thay đổi rất lớn".

**US-WGT-02 (S)** Là người dùng, tôi muốn xem chênh lệch cân nặng so với đầu kỳ và mục tiêu, để biết còn bao xa.
- AC1: Given cân đầu kỳ 62.0, hiện tại 60.8, mục tiêu 56.0, Then hiển thị "−1.2 kg so với đầu kỳ · còn 4.8 kg đến mục tiêu".
- AC2: Given chưa đặt cân mục tiêu (giữ cân), Then phần "còn đến mục tiêu" ẩn.

### 3.6 Báo cáo tuần/tháng (RPT)

**US-RPT-01 (M)** Là người dùng, tôi muốn báo cáo tuần/tháng về kcal, macro, chất xơ, đường, natri, để đánh giá thói quen.
- AC1: Given chọn "Tuần" (T2–CN) hoặc "Tháng" (tháng dương lịch), Then hiển thị biểu đồ cột kcal theo ngày so với đường mục tiêu, và trung bình/ngày cho kcal, P, C, F, chất xơ (g), đường (g), natri (mg).
- AC2: Given kỳ có một số ngày chưa ghi, Then trung bình chỉ tính trên các ngày có ghi (hiện "Dựa trên N/7 ngày có ghi") và ngày không ghi thể hiện rỗng chứ không là 0.
- AC3: Given kỳ không có dữ liệu, Then trạng thái rỗng "Chưa có dữ liệu cho tuần này".
- AC4: Given mốc tham chiếu, Then đường/nhãn: chất xơ ≥ 25 g/ngày, đường tự do ≤ 50 g/ngày (khoảng 10% kcal), natri ≤ 2000 mg/ngày (WHO) — hiển thị "đạt/vượt" bằng chữ và icon. (Số tham chiếu cần xác nhận, xem Q4.)
- AC5: Given báo cáo, Then tải ≤ 2 giây (p95) với 90 ngày dữ liệu.

**US-RPT-02 (S)** Là người dùng, tôi muốn xem báo cáo cân nặng cùng kỳ và so sánh với kỳ trước, để thấy xu hướng.
- AC1: Given kỳ hiện tại và kỳ trước đều có dữ liệu, Then hiển thị thay đổi cân nặng (kg) và chênh lệch kcal trung bình (±%) so với kỳ trước.
- AC2: Given kỳ trước thiếu dữ liệu, Then hiện "Chưa có dữ liệu kỳ trước để so sánh".

**US-RPT-03 (C)** Là người dùng, tôi muốn xuất báo cáo (CSV/in PDF), để chia sẻ với bác sĩ/HLV.
- AC1: Given đang xem báo cáo, When chọn Xuất CSV, Then tải file có các cột ngày, kcal, P, C, F, chất xơ, đường, natri, cân nặng, nước.
- AC2: Given kỳ không có dữ liệu, Then nút xuất vô hiệu hoá.

### 3.7 Công thức / món tự tạo từ nguyên liệu & thực đơn tuần (RCP, MNU)

**US-RCP-01 (M)** Là người dùng, tôi muốn tạo công thức từ nhiều nguyên liệu và tự tính dinh dưỡng, để ghi món nấu tại nhà.
- AC1: Given công thức có 1–30 nguyên liệu (từ CSDL, mỗi nguyên liệu kèm gram) và số phần ăn (1–20), When lưu, Then dinh dưỡng tổng = tổng nguyên liệu, dinh dưỡng mỗi phần = tổng ÷ số phần; ví dụ 200 g ức gà (165 kcal/100 g) + 150 g cơm (130 kcal/100 g) , 1 phần → 330+195 = **525 kcal**.
- AC2: Given thiếu tên (1–80 ký tự), < 1 nguyên liệu hoặc số phần ngoài khoảng, Then lỗi theo trường và không lưu; tối đa 30 nguyên liệu/công thức.
- AC3: Given công thức đã lưu, Then tìm thấy trong "Món của tôi" và ghi được vào nhật ký như món thường theo phần hoặc gram (LOG-02).
- AC4: Given sửa nguyên liệu, Then dinh dưỡng tính lại; nhật ký cũ không đổi (LOG-02 AC4).
- AC5: Given nguyên liệu bị thiếu dữ liệu chất xơ/đường/natri, Then các giá trị đó tính như 0 và có chú thích "một số nguyên liệu thiếu dữ liệu".

**US-RCP-02 (S)** Là người dùng, tôi muốn sửa, nhân bản, xóa công thức, để quản lý bộ sưu tập.
- AC1: Given công thức, When nhân bản, Then tạo bản sao tên "… (bản sao)".
- AC2: Given xóa công thức đang nằm trong thực đơn tuần, Then cảnh báo liệt kê các ô thực đơn bị ảnh hưởng và yêu cầu xác nhận.

**US-MNU-01 (S)** Là người dùng, tôi muốn lập thực đơn tuần thủ công, để chuẩn bị trước bữa ăn.
- AC1: Given lưới 7 ngày × 4 bữa, When thêm món/công thức vào ô, Then ô hiển thị tên và kcal; tổng kcal/ngày hiện cạnh mục tiêu.
- AC2: Given một ngày thực đơn, When bấm "Ghi vào nhật ký" ở ngày đó, Then toàn bộ món được thêm vào nhật ký ngày tương ứng (chỉ hôm nay hoặc quá khứ).
- AC3: Given tuần chưa có thực đơn, Then trạng thái rỗng "Chưa có thực đơn — Thêm món"; không có gợi ý tự động (ngoài MVP).

### 3.8 Nhắc nhở (RMD)

**US-RMD-01 (S)** Là người dùng, tôi muốn bật nhắc uống nước và nhắc ghi bữa, để duy trì thói quen.
- AC1: Given bật "Nhắc uống nước" với khoảng 1–4 giờ và khung giờ 07:00–22:00 (chỉnh được), When tới giờ và web đang mở, Then hiện thông báo in-app/trình duyệt "Đến giờ uống nước" (không quá 1 thông báo/khoảng).
- AC2: Given bật nhắc ghi bữa với giờ cho từng bữa (mặc định 07:30, 12:00, 18:30), When tới giờ mà bữa chưa có món, Then hiện nhắc; nếu đã có món thì không nhắc.
- AC3: Given người dùng chưa cấp quyền thông báo trình duyệt, Then hiện lời giải thích trước khi xin quyền; bị từ chối thì dùng banner in-app và hiển thị hướng dẫn bật lại.
- AC4: Given nước đạt 100% mục tiêu, Then dừng nhắc uống nước trong ngày.

**US-RMD-02 (C)** Là người dùng, tôi muốn tạm dừng hoặc tắt nhắc, để không bị làm phiền.
- AC1: Given nhắc đang bật, When chọn "Tạm dừng hôm nay", Then không có nhắc đến 00:00 ngày sau.
- AC2: Given tắt toàn bộ, Then không còn thông báo nào và lựa chọn được lưu giữa các phiên.

### 3.9 Giao diện chung (UX)

**US-UX-01 (M)** Là người dùng điện thoại, tôi muốn giao diện responsive mobile-first, để dùng một tay.
- AC1: Given viewport 360–1440 px, Then không cuộn ngang, mọi chức năng 1–8 dùng được; breakpoint tối thiểu 360/768/1024.
- AC2: Given màn hình cảm ứng, Then vùng chạm ≥ 44×44 px và các hành động chính nằm tầm ngón cái (thanh điều hướng dưới trên mobile).
- AC3: Given mạng 4G chậm (1.6 Mbps), Then LCP Dashboard < 2.5 s, trang tương tác được < 3.5 s.

**US-UX-02 (M)** Là người dùng, tôi muốn giao diện tiếng Việt, để dễ hiểu.
- AC1: Given mọi chuỗi UI, thông báo lỗi, email hệ thống, Then bằng tiếng Việt, không còn khoá i18n thô; chuỗi nằm trong tệp i18n (sẵn sàng thêm ngôn ngữ).
- AC2: Given định dạng, Then số dùng dấu phẩy thập phân (62,5 kg), ngày dd/MM/yyyy, tuần bắt đầu thứ Hai.

**US-UX-03 (S)** Là người dùng, tôi muốn chế độ tối (dark mode), để dễ nhìn ban đêm.
- AC1: Given Cài đặt chọn Sáng/Tối/Theo hệ thống, Then giao diện đổi ngay không tải lại và nhớ lựa chọn; mặc định "Theo hệ thống".
- AC2: Given cả hai theme, Then tỷ lệ tương phản đạt WCAG AA (văn bản thường ≥ 4.5:1, thành phần UI/chữ lớn ≥ 3:1), kể cả biểu đồ.

**US-UX-04 (M)** Là người dùng cần hỗ trợ tiếp cận, tôi muốn app đạt WCAG 2.1 AA cơ bản, để dùng bằng bàn phím/screen reader.
- AC1: Given điều hướng bằng bàn phím, Then mọi điều khiển tới được bằng Tab, có focus rõ (viền ≥ 2 px), thứ tự hợp lý, không bẫy bàn phím.
- AC2: Given trường form, Then có nhãn gắn kết, lỗi gắn `aria-describedby`, trạng thái không chỉ truyền đạt bằng màu.
- AC3: Given kiểm tra axe-core trên các màn chính, Then 0 lỗi mức serious/critical.
- AC4: Given người dùng bật cỡ chữ 200%, Then nội dung vẫn dùng được, không mất chức năng.

## 6. Yêu cầu phi chức năng

| Nhóm | Yêu cầu |
|---|---|
| Hiệu năng | Tìm món p95 < 300 ms (CSDL ≥ 1500 món, 100 req/s); API ghi/đọc nhật ký p95 < 500 ms; Dashboard LCP < 2.5 s (4G); báo cáo 90 ngày < 2 s; hỗ trợ 1000 người dùng đồng thời cho MVP |
| Bảo mật | HTTPS/TLS 1.2+ bắt buộc; mật khẩu băm bcrypt/argon2; chống brute force (AUTH-02); CSRF/XSS/SQLi theo OWASP Top 10; phân quyền theo chủ sở hữu (người dùng chỉ truy cập dữ liệu của mình — QA kiểm IDOR); phiên cookie HttpOnly + Secure + SameSite; rate limit API |
| Riêng tư dữ liệu sức khỏe | Dữ liệu sức khỏe là dữ liệu nhạy cảm: chỉ thu thập trường cần thiết; mã hóa at-rest cho DB/backup; không chia sẻ cho bên thứ ba/quảng cáo; đồng ý rõ ràng (checkbox) với Điều khoản & Chính sách quyền riêng tư khi đăng ký; quyền xuất/xóa (PRF-03); tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân (pháp chế xác nhận — Q5); log truy cập không chứa dữ liệu sức khỏe |
| Độ tin cậy | Uptime mục tiêu 99.5%; sao lưu hằng ngày, RPO ≤ 24 h, RTO ≤ 4 h; không mất dữ liệu đã báo "đã lưu" |
| i18n | Tiếng Việt mặc định; chuỗi tách tệp tài nguyên; Unicode đầy đủ; tìm kiếm không dấu; múi giờ người dùng |
| A11y | WCAG 2.1 AA cơ bản (UX-04) |
| Trình duyệt hỗ trợ | 2 phiên bản mới nhất của Chrome, Edge, Firefox, Safari (macOS/iOS ≥ 15), Chrome Android; Samsung Internet bản mới nhất; không hỗ trợ IE |
| Tương thích | Hoạt động từ 360 px; PWA/offline là ngoài MVP |
| Chất lượng dữ liệu món | Nguồn dữ liệu dinh dưỡng có ghi nguồn (vd Bảng thành phần thực phẩm Việt Nam); mỗi món có kcal, P, C, F; chất xơ/đường/natri nếu có |
| Quan sát | Log lỗi, đo chỉ số M1–M7 qua analytics ẩn danh (không dữ liệu sức khỏe) |

## 7. Mô hình dữ liệu khái niệm

Thực thể chính và quan hệ:
- **User** (1) — (1) **Profile**: tuổi/ngày sinh, giới tính, chiều cao, mức vận động, mục tiêu, múi giờ.
- **User** (1) — (n) **Target**: lịch sử mục tiêu theo thời điểm hiệu lực (kcal, P, C, F, nước, loại: tự tính/tùy chỉnh, tốc độ).
- **User** (1) — (n) **WeightEntry**: ngày, cân nặng (duy nhất theo ngày).
- **User** (1) — (n) **WaterEntry**: thời điểm, ml.
- **User** (1) — (n) **DiaryDay** (ngày) — (n) **MealEntry** (loại bữa: sáng/trưa/tối/phụ) — (n) **FoodLog**: tham chiếu **Food**, lượng (g), số khẩu phần, **ảnh chụp dinh dưỡng** (kcal, P, C, F, xơ, đường, natri tại thời điểm ghi).
- **Food**: tên, tên không dấu, nguồn (hệ thống/người dùng), chủ sở hữu (nếu tự tạo), dinh dưỡng /100 g, khẩu phần mặc định; (1) — (n) **ServingUnit** (tên đơn vị, gram).
- **Recipe**: thuộc User; (n) — (n) **Food** qua **RecipeIngredient** (gram); có số phần ăn; dinh dưỡng suy ra; Recipe xuất hiện như một Food khi ghi nhật ký.
- **WeeklyMenu** (User, tuần) — (n) **MenuSlot** (ngày, bữa) tham chiếu Food/Recipe + lượng.
- **ReminderSetting**: loại (nước/bữa), bật/tắt, giờ/khoảng, tạm dừng đến.
- **Consent**: phiên bản điều khoản, thời điểm đồng ý.
- Báo cáo là dữ liệu suy ra (aggregate) từ FoodLog/WeightEntry/WaterEntry, không là thực thể lưu riêng.

## 8. Ngoài phạm vi, giả định, câu hỏi mở

**Ngoài phạm vi MVP**: quét mã vạch; nhận diện ảnh món ăn; gợi ý thực đơn tự động; đồng bộ thiết bị đeo; ứng dụng native; đăng nhập mạng xã hội; push notification khi web đóng (service worker); chia sẻ xã hội/cộng đồng; tư vấn y tế/bệnh lý (tiểu đường, thai kỳ…); vi chất khác ngoài xơ/đường/natri; đa ngôn ngữ ngoài tiếng Việt; offline/PWA; thanh toán.

**Giả định**
1. Đăng ký bằng email + mật khẩu là đủ cho MVP; đối tượng 16–80 tuổi, miễn phí.
2. Có sẵn hoặc sẽ có nguồn CSDL thực phẩm (≥ 1500 món, ≥ 500 món Việt) với giấy phép sử dụng được; nhóm nội dung chịu trách nhiệm chuẩn bị.
3. Nhắc nhở chỉ chạy khi trang web đang mở (in-app/Notification API).
4. Công thức 7700 kcal ≈ 1 kg chỉ để ước tính, không cam kết kết quả.
5. Không thu thập thông tin bệnh lý/thai kỳ; người dùng thuộc nhóm đặc biệt cần tham khảo bác sĩ (disclaimer).
6. Đơn vị đo: metric (kg, cm, ml, g).

**Câu hỏi mở**

| Mã | Câu hỏi | Ảnh hưởng | Đề xuất tạm |
|---|---|---|---|
| Q1 | Mục tiêu chỉ số M1–M7 có được CPO/Board chấp thuận? Công cụ analytics nào? | Mục 1 | Giữ như bảng; dùng analytics ẩn danh |
| Q2 | Nguồn dữ liệu món Việt (Viện Dinh dưỡng QG / tự biên / OpenFoodFacts) và giấy phép? | LOG-01 | Dùng Bảng TPTP Việt Nam + bổ sung tay |
| Q3 | Cho phép người dưới 18 tuổi? Sàn 1200/1500 có phù hợp, cần chuyên gia dinh dưỡng duyệt? | TGT, PRF | 16+ kèm cảnh báo; chờ chuyên gia xác nhận |
| Q4 | Ngưỡng tham chiếu chất xơ/đường/natri (25 g/50 g/2000 mg) lấy theo WHO hay Bộ Y tế VN? | RPT-01 | WHO |
| Q5 | Pháp chế xác nhận yêu cầu Nghị định 13/2023 (đồng ý, DPIA, lưu trữ dữ liệu trong nước)? | Mục 6 | Lưu máy chủ trong nước nếu có thể |
| Q6 | Mô hình kinh doanh (miễn phí/premium) ảnh hưởng đến việc xóa/xuất? | Phạm vi | Miễn phí toàn bộ MVP |
| Q7 | Có cần xác minh email khi đăng ký? | AUTH-01 | Không bắt buộc ở MVP, bổ sung gửi email chào |
| Q8 | Có hiển thị vi chất ngoài xơ/đường/natri trong nhật ký không? | LOG | Không |

(Các câu hỏi trên đều có giả định tạm nên AC của story Must không phụ thuộc vào câu trả lời; không còn "TBD" trong AC Must.)

## 9. Màn hình ↔ User story

| Mã màn | Màn hình | User story |
|---|---|---|
| SCR-01 | Đăng ký | US-AUTH-01, US-UX-02 |
| SCR-02 | Đăng nhập / Quên mật khẩu / Đặt lại | US-AUTH-02, US-AUTH-03 |
| SCR-03 | Onboarding hồ sơ (nhiều bước) | US-PRF-01 |
| SCR-04 | Mục tiêu dinh dưỡng (kết quả tính + chỉnh tay + tốc độ) | US-TGT-01, US-TGT-02, US-TGT-03, US-PRF-02 |
| SCR-05 | Dashboard hôm nay | US-DSH-01, US-DSH-02, US-DSH-03, US-WTR-01 |
| SCR-06 | Nhật ký theo ngày | US-LOG-03, US-LOG-04, US-LOG-06 |
| SCR-07 | Thêm món (tìm kiếm, gần đây, hay dùng) | US-LOG-01, US-LOG-02, US-LOG-05 |
| SCR-08 | Chi tiết món & chọn khẩu phần | US-LOG-02, US-LOG-03 |
| SCR-09 | Tạo/sửa món tự tạo | US-LOG-07 |
| SCR-10 | Nước & cân nặng (ghi + biểu đồ xu hướng) | US-WTR-01, US-WGT-01, US-WGT-02 |
| SCR-11 | Báo cáo tuần/tháng | US-RPT-01, US-RPT-02, US-RPT-03 |
| SCR-12 | Danh sách "Món & công thức của tôi" | US-RCP-02, US-LOG-07 |
| SCR-13 | Tạo/sửa công thức (nguyên liệu) | US-RCP-01, US-RCP-02 |
| SCR-14 | Thực đơn tuần (thủ công) | US-MNU-01 |
| SCR-15 | Cài đặt: hồ sơ, nhắc nhở, giao diện (sáng/tối), dữ liệu & quyền riêng tư | US-PRF-02, US-PRF-03, US-RMD-01, US-RMD-02, US-UX-03 |
| SCR-16 | Thành phần dùng chung: điều hướng, thông báo/snackbar, trạng thái rỗng/lỗi | US-UX-01, US-UX-04, US-LOG-01 AC4 |

## Tổng hợp MoSCoW

- **Must (20):** AUTH-01, AUTH-02, PRF-01, PRF-02, TGT-01, TGT-02, LOG-01, LOG-02, LOG-03, LOG-04, LOG-07, DSH-01, DSH-02, WTR-01, WGT-01, RPT-01, RCP-01, UX-01, UX-02, UX-04.
- **Should:** AUTH-03, PRF-03, TGT-03, LOG-05, LOG-06, WGT-02, RPT-02, RCP-02, MNU-01, RMD-01, UX-03.
- **Could:** DSH-03, RPT-03, RMD-02.
