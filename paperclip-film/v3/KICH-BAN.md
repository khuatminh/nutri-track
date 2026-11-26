# Kịch bản — “Paperclip: Một ý tưởng, cả một công ty AI” (v3)

**Thời lượng dự kiến:** 2:30 · **Khung hình:** 1920×1080 · 30 fps · tiếng Việt, có phụ đề.
**Giọng kể:** giữ v2: giọng AI tiếng Việt kiểu phim ra mắt sản phẩm, đứng ngoài câu chuyện, nói với người xem (“bạn”), câu ngắn, chắc, có khoảng lặng.
**Giọng mong muốn:** TVC Ái Hạnh; model eleven_v4, tăng tốc 1,1 lần, giữ cao độ như v2. Chưa tạo audio cho v3 trong task này.
**Engine:** HF = HyperFrames (GSAP, chữ/thẻ/camera); RM = Remotion (UI thật, ghép tổng, nhạc/SFX). Hồi 6 dùng tư liệu sim3d thật, ghép trong RM như cách dựng v2.
**Lời dẫn:** 346 từ theo đơn vị tách khoảng trắng (không tính nhãn, nguồn, chỉ dẫn). Với tiếng Việt đây là đơn vị kiểm đếm, không thay cho đo audio. Mục tiêu khoảng 150 từ/phút sau tăng tốc; 346 từ tương đương khoảng 138,4 giây, còn khoảng 11,6 giây cho nhịp nghỉ và logo. Producer đo từng file VO; cảnh quá chật thì trả câu cụ thể để Scriptwriter rút, giữ tổng khoảng 2:30.
**Nguồn hiện trạng:** snapshot API lúc 2026-11-05T15:02:36+07:00 (giờ Việt Nam). Đếm trước khi QLD-57 hoàn thành, nên 40 done chưa gồm task này. Không tự tăng bộ đếm khi dựng.
**Bàn giao:** chờ CMO duyệt ở QLD-58 trước khi QLD-59 dựng. Không sửa v2; chưa có duyệt xuất bản.

## Phong cách hình ảnh: phim ra mắt sản phẩm


Tham khảo nhịp và cách dựng của phim launch Apple (keynote reveal), Linear, Vercel, Arc, Raycast. Chỉ học cách chuyển động, không sao chép hình ảnh hay âm nhạc của họ.

- **Chữ là nhân vật chính.** Câu ngắn xuất hiện từng từ hoặc từng dòng, chữ đậm 120–180 px trên nền tối, giữ 1–1,5 giây rồi trượt đi. Mỗi lúc chỉ một ý trên màn hình.
- **Sản phẩm nổi trong không gian.** Màn hình Paperclip thật đặt trên nền tối có chiều sâu, bo góc, đổ bóng mềm, có một vệt sáng lướt ngang khi xuất hiện. Camera đẩy vào (dolly) chậm và đều tới đúng phần đang nói, không rung, không xoay nghiêng giao diện.
- **Chuyển cảnh có lý do.** Cảnh sau sinh ra từ một vật của cảnh trước: dòng chữ vỡ thành các thẻ việc, logo kẹp giấy mở ra thành Dashboard, task QLD-1 tách thành nhiều task, danh sách task gập lại thành sàn văn phòng 3D, thông báo trên điện thoại phóng to thành trang duyệt. Dùng 4–5 kiểu chuyển cảnh trong cả phim.
- **Chuyển động mượt, dứt khoát.** Vào hình 0,4–0,8 giây với ease-out mạnh (.16,1,.3,1). Đổi vị trí dùng ease-in-out (.65,0,.35,1). Không nảy (bounce), không rung lắc, không hạt bay lung tung.
- **Số liệu đếm lên.** 21, 59, 40 chạy từ 0 và dừng đúng nhịp nhạc; nguồn [S1–S2].
- **Nhịp theo nhạc và giọng đọc.** Cắt cảnh rơi vào phách nhạc. Hình chính đổi khi giọng đọc bắt đầu câu mới, không đổi giữa câu.
- **Màu và chữ:** nền #101411, chữ #F2F4EF, điểm nhấn #C3F85C (giữ từ bản cũ). Ba màu nhỏ phân biệt Codex, Claude và OpenCode. Font Be Vietnam Pro.
- **Âm thanh:** (chọn bài nhạc cụ thể khi bắt đầu dựng, khớp độ dài ~2:30 và nhịp các hồi) nhạc nền điện tử nhẹ, nhịp tăng dần tới phần Kết; tiếng "whoosh" nhỏ ở mỗi chuyển cảnh lớn, tiếng "tick" khi thẻ hoặc tin nhắn xuất hiện; nhạc hạ xuống khi giọng đọc nói.


---

## MỞ — Một ý tưởng (0:00–0:15) · HF

| Hình | Lời dẫn (VO) |
|---|---|
| Nền tối. Gõ câu mở của v2: “Làm một web quản lý dinh dưỡng cho người Việt.” | Mọi sản phẩm bắt đầu từ một dòng chữ. |
| Chữ tách thành PRD, thiết kế, code, kiểm thử, marketing; mỗi mảnh thành một việc. | Để thành sản phẩm, bạn cần yêu cầu, thiết kế, code, kiểm thử và marketing. |
| Các mảnh dừng, cùng xoay về một điểm sáng. | Giờ, tất cả có thể nằm trong một công ty. |

## HỒI 1 — Giới thiệu Paperclip (0:15–0:29) · HF → RM

| Hình | Lời dẫn (VO) |
|---|---|
| Logo SVG thật kẹp các mảnh việc; hiện wordmark Paperclip. | Đây là Paperclip. |
| Xuyên logo vào Dashboard chụp mới từ localhost:3100. Đẩy máy tới QLDA Agent Co.; hiện Board (bạn). [S1, S3] | Nơi bạn dựng cả công ty với nhân viên là agent AI. Có phòng ban, ngân sách, lịch làm việc. Còn bạn ngồi ghế hội đồng quản trị. |

## HỒI 2 — Gặp gỡ đội ngũ: 21 agent (0:29–0:58) · HF

| Hình | Lời dẫn (VO) |
|---|---|
| Trang Agents chụp mới → 21 chấm; chia 5 khối: Ban điều hành, Sản phẩm, Kỹ thuật, QA, Marketing. Ban điều hành là một khối riêng, không gọi là 5 phòng chuyên môn. [S1, S3] | Hai mươi mốt agent. Năm khối. |
| CEO nối Board; Sản phẩm: CPO, BA, Designer, PM. Lướt thẻ liên tục, không đọc từng tên. [S1] | CEO nhận mục tiêu, chia cho từng trưởng phòng. Phòng Sản phẩm viết yêu cầu, thiết kế từng màn hình. |
| Kỹ thuật: CTO, Tech Lead, Backend ×2, Frontend ×2, DevOps. QA: QA Lead, Tester, Automation Tester. [S1] | Phòng Kỹ thuật viết code, review. QA kiểm thử và có quyền chặn phát hành. |
| Marketing: CMO, SEO, Content, Social, Video Scriptwriter, Video Producer. Hai thẻ video sáng cạnh dòng “Kịch bản → Dựng phim”; chèn QLD-57 và QLD-59 đúng trạng thái snapshot. Ghi nhỏ “Phim v3 do hai agent video thực hiện; CMO duyệt”. Không gắn dấu đã dựng xong. [S1–S2] | Marketing chuẩn bị ra mắt, chờ bạn duyệt. Video Scriptwriter viết, Video Producer dựng chính phim này. |
| Lùi ra toàn sơ đồ; chú giải 6 Codex · 6 Claude · 9 OpenCode, ghi “adapter hiện tại”, không gọi đây là tên model hoặc cấu hình lịch sử NutriTrack. [S1] | Mỗi vị trí dùng model phù hợp, qua Codex, Claude và OpenCode. |

## HỒI 3 — Nhịp tim & ngân sách (0:58–1:10) · RM

| Hình | Lời dẫn (VO) |
|---|---|
| Nhịp sáng “Heartbeat · 300 giây · agent có lịch”. Hai thẻ video ghi “Theo task”; không làm sáng toàn công ty như đang chạy đồng loạt. [S1] | Agent có lịch năm phút nhận việc, làm tiếp, ghi kết quả. |
| Budgets chụp mới: $300/tháng toàn công ty; hạn mức agent $10–30/tháng. Nhãn “Hạn mức”, không nhầm với tiền đã chi. [S1, S3] | Mỗi lượt có chi phí, mỗi agent có hạn mức. |
| Màn Approvals thật hoặc tài liệu tuyển agent có yêu cầu Board duyệt. Chỉ quay yêu cầu có thật; nếu không có yêu cầu đang chờ, dùng màn lịch sử và ghi “Lịch sử”. [S4] | Tuyển thêm phải được bạn duyệt. |

## HỒI 4 — NutriTrack: từ ý tưởng đến kế hoạch (1:10–1:30) · RM

| Hình | Lời dẫn (VO) |
|---|---|
| Câu mở trở thành QLD-1 thật, tiếp đến mockup NutriTrack có nhãn “Mockup”. [S2, S5] | NutriTrack, ứng dụng đếm calo cho người Việt, bắt đầu từ QLD-1. |
| QLD-1 → QLD-2, QLD-3, QLD-5 → QLD-10, QLD-11, QLD-12; thẻ thật bay về từng đội. Đây là trình tự lịch sử. [S2] | CEO chia việc cho từng phòng. Các trưởng phòng chia tiếp cho đội của mình. |
| PRD thật: 3 persona · 26 user story; design system và mockup thật; màn tìm món/bộ seed đã bàn giao. Ghi “hơn 200 món Việt · theo hồ sơ bàn giao”, không đổi mục tiêu PRD thành tính năng đã có. [S5] | PRD có ba chân dung, hai mươi sáu user story. Có design system, mockup, hơn hai trăm món Việt. |

## HỒI 5 — Khi mọi thứ không suôn sẻ (1:30–1:44) · RM

| Hình | Lời dẫn (VO) |
|---|---|
| Sáu thẻ QLD-23…QLD-28. Giữ mức High/Medium đúng hồ sơ. Sau đó dấu NO-GO trên QLD-29, ghi “Kết luận ở thời điểm kiểm thử”. [S2] | QA phát hiện sáu lỗi. Kết luận: No-Go. |
| Chuỗi QLD-40…QLD-47 chuyển sang done theo lịch sử; QLD-48 “Thu hẹp về MVP”. [S2] | CEO điều phối sửa lỗi, thu gọn phạm vi về đúng bản MVP. |
| QLD-52 và bằng chứng QA: phần đã smoke, phần hoãn sau MVP. Không ngụ ý mọi phạm vi PRD đã kiểm chứng. [S2, S6] | QA kiểm lại; phần hoãn được ghi rõ trước khi đóng. |

## HỒI 6 — Văn phòng 3D (1:44–2:00) · HF + RM

| Hình | Lời dẫn (VO) |
|---|---|
| Từ bảng task lùi vào sim3d thật: bàn, phòng họp, quầy cà phê, khu nghỉ. [S7] | Cả công ty, trong một văn phòng 3D. |
| Quay dữ liệu thật hoặc phát lại lượt chạy thật; giữ chú thích “Phát lại lịch sử” khi dùng replay. Cảnh chuyển ngày/đêm theo chế độ Auto hoặc ghi “Tua thời gian” nếu dùng override. [S7] | Dữ liệu từ Paperclip. Agent làm ở bàn, rảnh ra cà phê. Sáng tối theo giờ thật. |
| Cận kéo/thả task rồi tua thanh lịch sử. Dùng DRYRUN=1, chèn “Thao tác thử · không ghi phân công”; không diễn lại như đã giao việc thành công. [S7] | Kéo task để giao việc. Phát lại để xem lịch sử. |

## HỒI 7 — Telegram: công ty báo cáo cho bạn (2:00–2:15) · RM

| Hình | Lời dẫn (VO) |
|---|---|
| Ảnh/quay chat Telegram thật, che định danh cá nhân. Chọn tin QLD-54 bị blocked nếu còn trong chat; không tái dùng khung chat dựng của v2 làm bằng chứng. [S8] | Khi bạn rời máy tính, công ty vẫn liên lạc được với bạn. |
| Chạm link yêu cầu duyệt có thật → trang Approvals tương ứng trên thiết bị truy cập được máy chủ. Nếu thiếu tin phù hợp, giữ ảnh chat thật và cắt sang trang Approvals thật; không giả thao tác chạm. Nhãn nhỏ “Thông báo kiểm tra định kỳ”. [S8] | Telegram báo task bị chặn, agent lỗi, việc chờ duyệt. Link dẫn tới trang duyệt khi bạn truy cập được máy chủ. |

## KẾT — Kết quả (2:15–2:30) · HF → RM

| Hình | Lời dẫn (VO) |
|---|---|
| Đếm lên 59 task · 40 hoàn thành · 21 agent, ghi “Snapshot 05/11/2026” và giờ lấy [S1–S2]. Ghép PRD, mockup, bản dùng thử và tài liệu nội dung/SEO thật. | Năm mươi chín task. Bốn mươi hoàn thành. |
| Hiện QLD-53 in_review cùng QLD-54/55 blocked, rồi thu về logo; không dùng câu “đã ra mắt”. [S2] | Từ PRD, thiết kế, code, kiểm thử đến nội dung, SEO. NutriTrack đang trên đường lên server. |
| Chữ kết “Một ý tưởng. Cả một công ty AI.” Giữ logo, ghi công nhạc theo nguồn thực tế; không gắn CC BY khi chưa có căn cứ. | Paperclip. Một ý tưởng, cả một công ty AI. |

---

## Cách đọc và quy ước thu giọng

Chỉ đọc cột VO; không đọc mã nguồn [S…] hoặc chỉ dẫn hình. Viết số bằng chữ trong bản thu. Mã QLD chỉ đọc mã được viết trong VO, không đọc tất cả thẻ chạy qua.

| Tên / thuật ngữ | Cách đọc gợi ý |
|---|---|
| Paperclip | “Pây-pờ-clip”, liền nhịp |
| NutriTrack | “Niu-tri-trắc” |
| QLD-1 | “quy e-lờ đê, một” |
| QLD-… | “quy e-lờ đê” rồi đọc số đầy đủ; QLD-57: “quy e-lờ đê, năm mươi bảy” |
| Video Scriptwriter / Video Producer | “vi-đi-ô skríp-rai-tờ” / “vi-đi-ô prờ-đu-sờ” |
| Codex / Claude / OpenCode | “cô-đéc-x” / “clốt” / “âu-pần cô-đ” |
| CEO / QA / PRD / MVP | “xi i ô” / “kiu ây” / “pi a đi” / “em vi pi” |
| No-Go / review / user story / task | “nâu gâu” / “ri-viu” / “iu-dờ sto-ri” / “tásk” |
| AI / SEO / code / model | “ây ai” / “ét i ô” / “cô-đ” / “mo-đồ” |
| 3D | “ba đê” |

Các cách đọc là gợi ý thu giọng, cần nghe lại để tiếng Việt rõ và nhịp tự nhiên. Giữ nguyên tên đúng trên hình và phụ đề. Không lấy thời lượng MP3 v2 làm kết quả đo của v3.

## Lời dẫn đọc liền một mạch

**MỞ.** Mọi sản phẩm bắt đầu từ một dòng chữ. Để thành sản phẩm, bạn cần yêu cầu, thiết kế, code, kiểm thử và marketing. Giờ, tất cả có thể nằm trong một công ty.

**HỒI 1.** Đây là Paperclip. Nơi bạn dựng cả công ty với nhân viên là agent AI. Có phòng ban, ngân sách, lịch làm việc. Còn bạn ngồi ghế hội đồng quản trị.

**HỒI 2.** Hai mươi mốt agent. Năm khối. CEO nhận mục tiêu, chia cho từng trưởng phòng. Phòng Sản phẩm viết yêu cầu, thiết kế từng màn hình. Phòng Kỹ thuật viết code, review. QA kiểm thử và có quyền chặn phát hành. Marketing chuẩn bị ra mắt, chờ bạn duyệt. Video Scriptwriter viết, Video Producer dựng chính phim này. Mỗi vị trí dùng model phù hợp, qua Codex, Claude và OpenCode.

**HỒI 3.** Agent có lịch năm phút nhận việc, làm tiếp, ghi kết quả. Mỗi lượt có chi phí, mỗi agent có hạn mức. Tuyển thêm phải được bạn duyệt.

**HỒI 4.** NutriTrack, ứng dụng đếm calo cho người Việt, bắt đầu từ QLD-1. CEO chia việc cho từng phòng. Các trưởng phòng chia tiếp cho đội của mình. PRD có ba chân dung, hai mươi sáu user story. Có design system, mockup, hơn hai trăm món Việt.

**HỒI 5.** QA phát hiện sáu lỗi. Kết luận: No-Go. CEO điều phối sửa lỗi, thu gọn phạm vi về đúng bản MVP. QA kiểm lại; phần hoãn được ghi rõ trước khi đóng.

**HỒI 6.** Cả công ty, trong một văn phòng 3D. Dữ liệu từ Paperclip. Agent làm ở bàn, rảnh ra cà phê. Sáng tối theo giờ thật. Kéo task để giao việc. Phát lại để xem lịch sử.

**HỒI 7.** Khi bạn rời máy tính, công ty vẫn liên lạc được với bạn. Telegram báo task bị chặn, agent lỗi, việc chờ duyệt. Link dẫn tới trang duyệt khi bạn truy cập được máy chủ.

**KẾT.** Năm mươi chín task. Bốn mươi hoàn thành. Từ PRD, thiết kế, code, kiểm thử đến nội dung, SEO. NutriTrack đang trên đường lên server. Paperclip. Một ý tưởng, cả một công ty AI.

## Tư liệu cần chuẩn bị

| Tư liệu / shot list | Nguồn và yêu cầu bàn giao cho Producer |
|---|---|
| Dashboard, Agents, trang agent, Tasks, Budgets, Approvals | Chụp lại localhost:3100 bằng cách của `../v2/capture/`. Cần tổng 21 agent, 59 task theo snapshot, sơ đồ có đủ hai vai trò video. Nếu UI tại lúc chụp đổi số, giữ số thật trên ảnh và chú thích thời điểm; báo CMO cập nhật đồng bộ thay vì sửa pixel. |
| Task lịch sử và task video | Cận QLD-1, 2, 3, 5, 10–12; QLD-23–29; QLD-40–48, 52; trạng thái deploy QLD-53–55; QLD-57 và QLD-59. Link từng task trong [S2]. Đủ nét để thấy tiêu đề và trạng thái. |
| PRD, thiết kế, seed và app NutriTrack | `docs/product/PRD.md`, `docs/design/`, mockup dashboard và hồ sơ QLD-20/32. Phân biệt “Mockup” với màn app chạy thật. Cảnh app lấy từ bản dùng thử đã bàn giao; không quay tính năng chỉ mới nằm trong PRD. |
| Văn phòng 3D | Quay mới `sim3d`: toàn cảnh → bàn → quầy cà phê → họp → ngày/đêm → kéo/thả → replay. Replay chỉ lấy lượt chạy thật, có chú thích; không gán 21 người đang chạy khi snapshot chỉ có 1 running. Không thay đổi phân công task thật để lấy cảnh. |
| Telegram | Cần ảnh hoặc clip chat thật chứa thông báo blocked, lỗi hoặc chờ duyệt, ưu tiên tin QLD-54 đã có trong lịch sử. V2 README xác nhận khung chat cũ được dựng, không đủ tiêu chuẩn dùng làm màn hình thật. Nếu Producer chưa có ảnh, báo CMO xin tư liệu; không dựng tin mới. Che dữ liệu riêng trước khi dùng. |
| Logo, font, cảnh HF | Logo SVG thật của app; Be Vietnam Pro; kế thừa bố cục `../v2/hf/` nhưng cập nhật thẻ, số và mã QLD. |
| Nhạc | Ưu tiên `../v2/assets/music/bgm-a.mp3`, nguồn ElevenLabs Music theo v2 README. Điện tử nhẹ, tăng dần tới Kết, hạ dưới VO; fade khớp 2:30. Chưa tạo nhạc mới hoặc phát sinh chi phí trong task kịch bản. |
| SFX | Whoosh nhỏ khi chuyển hồi, tick khi thẻ/tin xuất hiện, nhấn trầm cho NO-GO, kết logo nhẹ. Kế thừa file whoosh/whip có nguồn trong v2, Producer xác nhận điều kiện sử dụng; không sao chép âm thanh phim tham khảo. |

## Nguồn, ngày lấy và ghi chú trung thực

Các nguồn API dưới đây được đọc ngày **05/11/2026**, cùng lượt lấy snapshot ở đầu tài liệu. Bản rút gọn để đối soát: [NGUON-SO-LIEU.json](NGUON-SO-LIEU.json). Chỉ lưu trường cần thiết, không chứa token hay cấu hình bí mật.

| Mã | Số liệu / sự thật được dùng | Nguồn và ngày đối chiếu |
|---|---|---|
| S1 | 21 agent; 18 paused, 2 idle, 1 running; adapter 6 Codex, 6 Claude, 9 OpenCode; 19 agent có lịch 300 giây, hai agent video không bật heartbeat định kỳ; hạn mức agent $10–30/tháng | `GET /api/companies/d8dab672-c300-4eed-a4ec-04b1000b73d0/agents`, trường `id`, `reportsTo`, `status`, `adapterType`, `runtimeConfig.heartbeat`, `budgetMonthlyCents`; lấy 05/11/2026. Hai agent video cùng báo cáo CMO. |
| S2 | 59 task: 40 done, 11 cancelled, 4 blocked, 2 in_review, 1 in_progress, 1 todo; mọi mã QLD trên hình tồn tại | `GET /api/companies/d8dab672-c300-4eed-a4ec-04b1000b73d0/issues`, lấy 05/11/2026; đếm toàn bộ phản hồi gồm cả cancelled, không đếm mỗi dự án riêng. Xem snapshot để có title/status từng mã. Trang thật: `/QLD/issues/QLD-1`, thay mã cuối để mở task khác. |
| S3 | 5 khối gồm Ban điều hành và 4 phòng chuyên môn; ngân sách công ty $300/tháng | `GET /api/companies/d8dab672-c300-4eed-a4ec-04b1000b73d0`, trường `description`, `budgetMonthlyCents=30000`; đối chiếu `paperclip-company/org.mjs`, đọc 05/11/2026. Sửa cách gọi “năm phòng ban” của v2 để khớp sơ đồ. |
| S4 | Tuyển agent cần Board duyệt; nội dung marketing phải chờ duyệt | `paperclip-company/org.mjs` (nhiệm vụ CEO và Marketing), chỉ dẫn agent hiện hành; đọc 05/11/2026. Không tạo yêu cầu tuyển mới để quay. |
| S5 | PRD có 3 persona P1–P3 và 26 user story US-01…US-26; hồ sơ seed hơn 200 món, QLD-32 ghi 289 | `docs/product/PRD.md` và hồ sơ API QLD-20, QLD-32; đối chiếu 05/11/2026. Đây là PRD và hồ sơ bàn giao, không phải xác nhận mọi story đã phát hành hoặc kiểm kê database production hôm nay. Không đọc mục tiêu 300 món/700 nguyên liệu như kết quả. |
| S6 | 6 bug QLD-23–28 gồm 4 High, 2 Medium; QLD-29 No-Go lịch sử; QLD-52 đóng sau smoke và ghi phần hoãn | API issues, tiêu đề QLD-23–29 và mô tả QLD-52, đọc 05/11/2026; đối chiếu `QLD-QA-bug-closure-handoff.md`. Sửa “sáu lỗi nặng” thành “sáu lỗi”; không nói đã giải quyết toàn bộ phạm vi PRD. |
| S7 | sim3d có dữ liệu Paperclip, chế độ bàn/cà phê, ngày/đêm, kéo/thả và phát lại | `sim3d/main.js` (`renderIssueList`, handler `drop`, `setMode`, `applyTime`) và `sim3d/server.py`; đọc 05/11/2026. `../v2/README.md` cho biết cảnh v2 dùng replay và DRYRUN; cảnh v3 phải chú thích đúng chế độ. |
| S8 | Telegram kiểm tra task blocked/in_review, agent error, approvals pending; vòng kiểm tra 300 giây; link duyệt trỏ 127.0.0.1 | `~/.paperclip/notify/notify.sh`, đọc 05/11/2026 (chỉ đối chiếu logic, không đưa cấu hình riêng vào phim). Không nói “báo ngay”; chưa xác minh giao tin mới trong task này. “Một chạm” chỉ hợp lệ trên thiết bị có đường truy cập máy chủ, vì localhost trên điện thoại không tự trỏ về máy tính. |
| S9 | Deploy chưa xác nhận hoàn tất; QLD-53 in_review, QLD-54 và QLD-55 blocked | API issues, lấy 05/11/2026. Giữ ý “đang trên đường lên server”; không gọi là production đã chạy. |

Thông số 1920×1080, 30 fps, 1,1 lần, nhịp chữ và mã màu là yêu cầu dựng kế thừa v2, không phải số liệu kinh doanh. Số đếm hiển thị dừng tại giá trị snapshot; không giấu trạng thái bằng cách biến replay hoặc thao tác thử thành bằng chứng live. Producer đo VO trước khi khóa timing; khi câu vượt cảnh, gửi Scriptwriter rút lời dẫn.
