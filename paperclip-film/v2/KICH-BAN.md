# Kịch bản — "Paperclip: Một ý tưởng, cả một công ty AI" (v2)

**Thời lượng:** ~2:29.3 · 1920×1080 · 30 fps · tiếng Việt
**Giọng kể:** giọng đọc AI tiếng Việt kiểu phim ra mắt sản phẩm: người dẫn đứng ngoài câu chuyện, nói với người xem ("bạn"), câu ngắn, chắc, có khoảng lặng giữa các ý. Có phụ đề.
**Engine:** `HF` = HyperFrames (cảnh nặng chuyển động, GSAP) · `RM` = Remotion (UI thật, ghép tổng, nhạc/SFX)
**Nguyên tắc:** chỉ dùng màn hình thật, số liệu thật (đã lấy từ Paperclip ngày 05/11/2026). Không dựng giao diện giả.

## Phong cách hình ảnh: phim ra mắt sản phẩm

Tham khảo nhịp và cách dựng của phim launch Apple (keynote reveal), Linear, Vercel, Arc, Raycast. Chỉ học cách chuyển động, không sao chép hình ảnh hay âm nhạc của họ.

- **Chữ là nhân vật chính.** Câu ngắn xuất hiện từng từ hoặc từng dòng, chữ đậm 120–180 px trên nền tối, giữ 1–1,5 giây rồi trượt đi. Mỗi lúc chỉ một ý trên màn hình.
- **Sản phẩm nổi trong không gian.** Màn hình Paperclip thật đặt trên nền tối có chiều sâu, bo góc, đổ bóng mềm, có một vệt sáng lướt ngang khi xuất hiện. Camera đẩy vào (dolly) chậm và đều tới đúng phần đang nói, không rung, không xoay nghiêng giao diện.
- **Chuyển cảnh có lý do.** Cảnh sau sinh ra từ một vật của cảnh trước: dòng chữ vỡ thành các thẻ việc, logo kẹp giấy mở ra thành Dashboard, task QLD-1 tách thành nhiều task, danh sách task gập lại thành sàn văn phòng 3D, thông báo trên điện thoại phóng to thành trang duyệt. Dùng 4–5 kiểu chuyển cảnh trong cả phim.
- **Chuyển động mượt, dứt khoát.** Vào hình 0,4–0,8 giây với ease-out mạnh (.16,1,.3,1). Đổi vị trí dùng ease-in-out (.65,0,.35,1). Không nảy (bounce), không rung lắc, không hạt bay lung tung.
- **Số liệu đếm lên.** 19, 55, 40 chạy từ 0 và dừng đúng nhịp nhạc.
- **Nhịp theo nhạc và giọng đọc.** Cắt cảnh rơi vào phách nhạc. Hình chính đổi khi giọng đọc bắt đầu câu mới, không đổi giữa câu.
- **Màu và chữ:** nền #101411, chữ #F2F4EF, điểm nhấn #C3F85C (giữ từ bản cũ). Ba màu nhỏ phân biệt Codex, Claude và OpenCode. Font Be Vietnam Pro.
- **Âm thanh:** (chọn bài nhạc cụ thể khi bắt đầu dựng, khớp độ dài ~2:30 và nhịp các hồi) nhạc nền điện tử nhẹ, nhịp tăng dần tới Hồi 8; tiếng "whoosh" nhỏ ở mỗi chuyển cảnh lớn, tiếng "tick" khi thẻ hoặc tin nhắn xuất hiện; nhạc hạ xuống khi giọng đọc nói.

---

## MỞ — Một ý tưởng (0:00.0 – 0:14.5) · HF

| Hình | Lời dẫn (VO) |
|---|---|
| Nền tối. Một dòng chữ được gõ ra giữa màn hình: *"Làm một web quản lý dinh dưỡng cho người Việt."* | *"Mọi sản phẩm đều bắt đầu từ một dòng chữ."* |
| Câu chữ tách thành các mảnh nhỏ — "PRD", "thiết kế", "code", "kiểm thử", "marketing"… — bay toả ra, mỗi mảnh là một việc. | *"Để dòng chữ ấy thành sản phẩm thật, cần người viết yêu cầu, người thiết kế, người viết code, người kiểm thử và người làm marketing."* |
| Các mảnh dừng lại giữa không trung, rồi cùng xoay về một điểm sáng. | *"Giờ, tất cả có thể nằm trong một công ty."* |

## HỒI 1 — Giới thiệu Paperclip (0:14.5 – 0:26.1) · HF → RM

| Hình | Lời dẫn (VO) |
|---|---|
| Logo kẹp giấy (file SVG thật của app) "kẹp" các mảnh việc lại thành một khối. Wordmark **Paperclip** hiện ra. | *"Đây là Paperclip."* |
| Camera bay xuyên logo vào **Dashboard thật** (localhost:3100). Zoom vào tên công ty *QLDA Agent Co.* | *"Nơi bạn dựng cả một công ty với nhân viên là agent AI. Có phòng ban, có ngân sách, có lịch làm việc. Còn bạn ngồi ghế hội đồng quản trị."* |

## HỒI 2 — Gặp gỡ đội ngũ: 19 agent (0:26.1 – 0:52.5) · HF

**Cách dựng:** lướt nhanh bằng animation, không dừng đọc từng thẻ. Mỗi phòng ban là một "đợt": các thẻ agent nhỏ (icon + tên vai trò + chấm màu model) bay vào theo nhịp nhạc, mỗi thẻ cách nhau ~4 frame, lật nhẹ rồi xếp vào vị trí trên sơ đồ tổ chức. Một dòng chữ lớn nêu việc của cả phòng. Camera trượt liên tục từ trái sang phải qua 5 phòng, không cắt.

| Nhịp | Hình (animation) | Lời dẫn (VO) |
|---|---|---|
| 1 | Trang **Agents thật** lướt qua 19 dòng → các dòng bay ra thành 19 chấm sáng. | *"Mười chín agent. Năm phòng ban."* |
| 2 | Chấm lớn nhất thành thẻ **CEO**, nối lên ô **Board (bạn)**. | *"CEO nhận mục tiêu và chia cho từng trưởng phòng."* |
| 3 | **Sản phẩm** bay vào: CPO · BA · Designer · PM. Chữ: *"Hiểu người dùng → viết PRD → thiết kế → chia việc"*. | *"Phòng Sản phẩm viết yêu cầu và thiết kế từng màn hình."* |
| 4 | **Kỹ thuật** bay vào: CTO · Tech Lead · Backend ×2 · Frontend ×2 · DevOps. Chữ: *"Kiến trúc → code → review → triển khai"*. | *"Phòng Kỹ thuật dựng kiến trúc, viết code và review."* |
| 5 | **QA** bay vào: QA Lead · Tester · Automation Tester. Một con dấu nhỏ **PASS / FAIL** nháy. | *"Phòng QA kiểm tra mọi thứ, và có quyền chặn một bản phát hành."* |
| 6 | **Marketing** bay vào: CMO · SEO · Content · Social. Chữ: *"Định vị → nội dung → kênh → chờ duyệt"*. | *"Phòng Marketing chuẩn bị cho ngày ra mắt. Bài đăng nào cũng chờ bạn duyệt."* |
| 7 | Camera lùi ra thấy cả sơ đồ. Chấm màu trên thẻ tách thành chú thích: **Codex · Claude · OpenCode**. Các đường báo cáo sáng lên từ dưới lên tới Board. | *"Mỗi vị trí chạy một model hợp với việc của nó. Codex, Claude và OpenCode."* |

## HỒI 3 — Nhịp tim & ngân sách (0:52.5 – 1:04.8) · RM

| Hình | Lời dẫn (VO) |
|---|---|
| Một vòng tròn "nhịp tim" đập mỗi nhịp; chữ *"Heartbeat · 300 giây"*. Các agent lần lượt sáng lên khi tới lượt. | *"Cứ năm phút, cả công ty thức dậy. Nhận việc, làm tiếp, ghi lại kết quả."* |
| Trang **Budgets thật**: $300/tháng cho công ty, $10–30 mỗi agent, vạch cảnh báo 80%. | *"Lượt chạy nào cũng được tính chi phí, và mỗi agent có hạn mức riêng."* |
| Một yêu cầu **tuyển agent mới** hiện lên, chờ con dấu *"Board duyệt"*. | *"Muốn tuyển thêm agent, phải có bạn duyệt."* |

## HỒI 4 — NutriTrack: từ ý tưởng đến kế hoạch (1:04.8 – 1:28.1) · RM

| Hình | Lời dẫn (VO) |
|---|---|
| Quay lại câu mở đầu. Nó trở thành task **QLD-1** trên trang Tasks thật. | *"Đây là thứ công ty ấy đã làm ra: NutriTrack, ứng dụng đếm calo cho người Việt. Tất cả bắt đầu từ một task duy nhất, QLD-1."* |
| QLD-1 tách ra thành QLD-2, 3, 5 → rồi QLD-10, 11, 12… các thẻ task bay vào cột của từng agent. | *"CEO chia việc cho từng phòng. Các trưởng phòng chia tiếp cho đội của mình."* |
| Tài liệu **PRD thật** cuộn qua; nổi bật: *3 persona · 26 user story*. Sau đó **mockup thiết kế** + **bộ seed ≥ 200 món Việt**. | *"Một bản PRD với ba chân dung người dùng và hai mươi sáu user story. Một bộ design system và mockup. Một ứng dụng có sẵn hơn hai trăm món ăn Việt."* |

## HỒI 5 — Khi mọi thứ không suôn sẻ (1:28.1 – 1:43.1) · RM

| Hình | Lời dẫn (VO) |
|---|---|
| Sáu thẻ bug đỏ rơi xuống: QLD-23 … QLD-28 (*tràn ngang trên mobile, thiếu sửa/xoá, offline làm treo app…*). | *"Rồi QA vào cuộc, và tìm ra sáu lỗi nặng."* |
| Con dấu lớn **"NO-GO"** đóng xuống — task thật QLD-29 *"QA → CEO: NutriTrack No-Go"*. | *"Kết luận gửi thẳng tới CEO: No-Go."* |
| Các task sửa lỗi QLD-40 → 47 lần lượt chuyển xanh "done". QLD-48: *"Thu hẹp về MVP"*. | *"CEO điều phối việc sửa lỗi và thu gọn phạm vi về đúng bản MVP. Lỗi nào sửa xong, QA kiểm lại rồi mới đóng."* |

## HỒI 6 — Văn phòng 3D (1:43.1 – 2:00.3) · HF (quay `sim3d` + camera bay)

| Hình | Lời dẫn (VO) |
|---|---|
| Từ bảng task, camera "lùi" ra và xuyên vào **văn phòng 3D**: bàn làm việc, phòng họp, cafeteria, khu nghỉ. Mỗi agent là một nhân vật có nhãn tên. | *"Cả công ty, trong một văn phòng 3D."* |
| Agent đang làm việc ngồi ở bàn; agent rảnh đi lấy cà phê; vài agent vào phòng họp. Trời chuyển từ ngày sang đêm. | *"Dữ liệu lấy trực tiếp từ Paperclip. Agent có việc thì ngồi ở bàn, rảnh thì ra quầy cà phê. Trời sáng tối theo giờ thật."* |
| Con trỏ **kéo một task** từ danh sách thả vào một agent trong 3D → nhân vật đứng dậy. Sau đó bật chế độ **phát lại lịch sử** — thanh thời gian tua nhanh. | *"Kéo một task, thả vào một agent, thế là giao việc xong. Tua lại lịch sử để xem cả ngày đã diễn ra thế nào."* |

## HỒI 7 — Telegram: công ty báo cáo cho bạn (2:00.3 – 2:11.7) · RM

| Hình | Lời dẫn (VO) |
|---|---|
| Khung điện thoại (ảnh chụp chat Telegram thật). Tin nhắn hiện lần lượt: ⚠️ *"QLD-54 → blocked"*, 📝 *"Cần duyệt: …"*, 🔴 *"Agent … lỗi"*. | *"Khi bạn rời khỏi máy tính, công ty vẫn liên lạc được với bạn."* |
| Ngón tay chạm vào link duyệt → chuyển sang màn hình Approvals. | *"Bot Telegram báo ngay khi có task bị chặn, agent gặp lỗi hay việc đang chờ duyệt. Một chạm là tới trang duyệt."* |

## HỒI 8 — Kết quả (2:11.7 – 2:29.3) · HF → RM

| Hình | Lời dẫn (VO) |
|---|---|
| Bộ đếm chạy lên: **55 task · 40 hoàn thành · 19 agent**. Nền là ghép nhanh: PRD, mockup, app NutriTrack, 12 bài social, bài blog, checklist SEO. | *"Năm mươi lăm task. Bốn mươi đã hoàn thành. Từ PRD, thiết kế, code, kiểm thử đến nội dung và SEO. NutriTrack đang trên đường lên server."* |
| Mọi thứ thu về logo kẹp giấy. Câu kết: **"Một ý tưởng. Cả một công ty AI."** | *"Paperclip. Một ý tưởng, cả một công ty AI."* |
| Ghi công nhạc (CC BY 4.0). | — |

## Giọng đọc đã tạo (ElevenLabs)

Giọng **TVC Ái Hạnh** (`pGapy9MNHCukzJtjavF0`), model eleven_v4, tăng tốc 1,1 lần (giữ cao độ) bằng ffmpeg `atempo`. Bản gốc ở `assets/vo/original/`. Nghe thử cả bài: `assets/vo/preview-full.mp3`.

Mỗi hồi: giọng bắt đầu sau điểm vào hồi 0,5 giây (phần Mở là 1 giây), nghỉ 1,3 giây trước hồi sau, màn kết giữ 4 giây.

| Hồi | File | Độ dài giọng | Giọng bắt đầu |
|---|---|---|---|
| MỞ | `00-mo.mp3` | 12.2 s | 0:01.0 |
| HỒI 1 | `01-paperclip.mp3` | 9.8 s | 0:15.0 |
| HỒI 2 | `02-doi-ngu.mp3` | 24.6 s | 0:26.6 |
| HỒI 3 | `03-heartbeat.mp3` | 10.5 s | 0:53.0 |
| HỒI 4 | `04-nutritrack.mp3` | 21.5 s | 1:05.3 |
| HỒI 5 | `05-no-go.mp3` | 13.1 s | 1:28.6 |
| HỒI 6 | `06-3d.mp3` | 15.4 s | 1:43.6 |
| HỒI 7 | `07-telegram.mp3` | 9.6 s | 2:00.8 |
| HỒI 8 | `08-ket.mp3` | 13.1 s | 2:12.2 |

---

## Lời dẫn đọc liền một mạch

**MỞ.** Mọi sản phẩm đều bắt đầu từ một dòng chữ. Để dòng chữ ấy thành sản phẩm thật, cần người viết yêu cầu, người thiết kế, người viết code, người kiểm thử và người làm marketing. Giờ, tất cả có thể nằm trong một công ty.

**HỒI 1.** Đây là Paperclip. Nơi bạn dựng cả một công ty với nhân viên là agent AI. Có phòng ban, có ngân sách, có lịch làm việc. Còn bạn ngồi ghế hội đồng quản trị.

**HỒI 2.** Mười chín agent. Năm phòng ban. CEO nhận mục tiêu và chia cho từng trưởng phòng. Phòng Sản phẩm viết yêu cầu và thiết kế từng màn hình. Phòng Kỹ thuật dựng kiến trúc, viết code và review. Phòng QA kiểm tra mọi thứ, và có quyền chặn một bản phát hành. Phòng Marketing chuẩn bị cho ngày ra mắt. Bài đăng nào cũng chờ bạn duyệt. Mỗi vị trí chạy một model hợp với việc của nó. Codex, Claude và OpenCode.

**HỒI 3.** Cứ năm phút, cả công ty thức dậy. Nhận việc, làm tiếp, ghi lại kết quả. Lượt chạy nào cũng được tính chi phí, và mỗi agent có hạn mức riêng. Muốn tuyển thêm agent, phải có bạn duyệt.

**HỒI 4.** Đây là thứ công ty ấy đã làm ra: NutriTrack, ứng dụng đếm calo cho người Việt. Tất cả bắt đầu từ một task duy nhất, QLD-1. CEO chia việc cho từng phòng. Các trưởng phòng chia tiếp cho đội của mình. Một bản PRD với ba chân dung người dùng và hai mươi sáu user story. Một bộ design system và mockup. Một ứng dụng có sẵn hơn hai trăm món ăn Việt.

**HỒI 5.** Rồi QA vào cuộc, và tìm ra sáu lỗi nặng. Kết luận gửi thẳng tới CEO: No-Go. CEO điều phối việc sửa lỗi và thu gọn phạm vi về đúng bản MVP. Lỗi nào sửa xong, QA kiểm lại rồi mới đóng.

**HỒI 6.** Cả công ty, trong một văn phòng 3D. Dữ liệu lấy trực tiếp từ Paperclip. Agent có việc thì ngồi ở bàn, rảnh thì ra quầy cà phê. Trời sáng tối theo giờ thật. Kéo một task, thả vào một agent, thế là giao việc xong. Tua lại lịch sử để xem cả ngày đã diễn ra thế nào.

**HỒI 7.** Khi bạn rời khỏi máy tính, công ty vẫn liên lạc được với bạn. Bot Telegram báo ngay khi có task bị chặn, agent gặp lỗi hay việc đang chờ duyệt. Một chạm là tới trang duyệt.

**HỒI 8.** Năm mươi lăm task. Bốn mươi đã hoàn thành. Từ PRD, thiết kế, code, kiểm thử đến nội dung và SEO. NutriTrack đang trên đường lên server. Paperclip. Một ý tưởng, cả một công ty AI.

---

## Ghi chú trung thực (sẽ thể hiện đúng trong video)

- **Trạng thái hiện tại:** 19 agent đang **tạm dừng (paused)**. Các cảnh "agent đang làm việc" dùng ảnh/quay từ lúc agent chạy, hoặc chế độ phát lại lịch sử của sim3d — không giả lập lượt chạy thành công.
- **Deploy chưa xong:** QLD-53 (deploy VPS) đang *in review*, QLD-54/55 đang *blocked*. Video nói "đang trên đường lên server", không nói "đã ra mắt".
- **Màu model trên thẻ agent** là cấu hình hiện tại (đổi ngày 05/11/2026: 5 Codex · 5 Claude · 9 OpenCode). Trong lúc làm NutriTrack, các agent đã chạy trên model khác (Claude, rồi GPT Sol và DeepSeek). Chú thích sẽ ghi nhỏ "cấu hình hiện tại" để không ngụ ý NutriTrack được làm bằng đúng các model này.
- **Số liệu:** 55 task = 40 done, 11 cancelled, 2 in_review, 2 blocked (lấy từ API ngày 05/11/2026).
- **Ảnh cần bạn cung cấp:** 2–3 ảnh chụp chat Telegram trên điện thoại (che chat ID nếu muốn). Nếu không có, Hồi 7 dùng khung tin nhắn được dựng đúng nội dung `notify.sh` và ghi rõ là minh hoạ.
- **Ảnh tôi sẽ tự chụp/quay:** Dashboard, Agents, Instructions, Tasks, PRD, Budgets, Approvals (localhost:3100), và quay màn hình `sim3d`.
