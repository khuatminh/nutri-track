# Kiểm tra phim v3 (bản nháp, chưa đăng)

Kiểm tra ngày 05/11/2026 trên `output/Paperclip-V3-1080p.mp4`, bản sửa Hồi 7 (QLD-62).

- **Bản này:** SHA-256 `e37637b6012712fc45322cbd4fa8828862d0eee65fc5c7b99294300f38f2914b`, 44.809.695 byte.
- **Bản trước (QLD-59):** SHA-256 `f0bbc1aa5d6f60d51107f0b7106bec87109affc9eb48aadd8e956dcf4fa9435a`.

## Sửa Hồi 7 (QLD-62)

Khung chat Telegram dựng lại theo định dạng tin thật, nội dung minh hoạ. Không tiếp tục chờ ảnh chat thật. Không sửa hồi khác, VO, timing, số liệu, v2; không tạo credit mới, không nâng gói. Chat dựng không phải bằng chứng một sự kiện đã xảy ra. Không gửi tin Telegram thật, không tạo approval thật.

Một lượt render trước đó bị ngắt ở frame 656/4365 do run lỗi adapter, chưa ghi đè file (hash vẫn là bản cũ). Lượt render hoàn tất và bàn giao là một lần duy nhất.

| So với bản QLD-59 | Kết quả | Cách đo |
|---|---|---|
| Hình ngoài Hồi 7 (3.978 frame) | Không khác thực chất: SSIM thấp nhất 0,999995 | ffmpeg `ssim` từng frame; Hồi 7 là frame 3391–3777 |
| Hình trong Hồi 7 (387 frame) | Có đổi: SSIM thấp nhất 0,80. Đoạn câu mở (đến khoảng 3,3 s của hồi) gần như giữ nguyên | Như trên |
| Âm thanh | Khác duy nhất ở 122,73–124,08 s, lệch tối đa −32,4 dBFS: thêm 2 tiếng tick SFX khi tin CEO và `/status` xuất hiện (cùng file, cùng mức 0,2 với tick đã có). Phần còn lại lệch 0 sau khi giải mã | So PCM từng mẫu |
| Âm lượng | Cả phim −16,3 LUFS, LRA 5,1 LU, đỉnh −0,9 dBFS. Hồi 7 −16,4 LUFS, bằng bản cũ | `ebur128` |
| VO, timing, số liệu, v2, HF | Không đổi: 0 file trong `v2/`, `assets/`, `hf/`, `NGUON-SO-LIEU.json`, `KICH-BAN.md` mới hơn lúc bắt đầu sửa. Bản studio của timing và MP3 khớp `assets/vo/` | `find -newer`, `diff`, `cmp` |
| File đổi | `../studio/src/v3/Film.tsx` (chỉ Hồi 7 và 2 tick), `README.md`, `REVIEW.md`, `output/*` | |

## Kết quả

| Hạng mục | Kết quả | Bằng chứng |
|---|---|---|
| Thông số | Đạt: 1920×1080, 30 fps, H.264 High yuv420p, AAC LC stereo 48 kHz, crf 18, 44,8 MB. ffmpeg giải mã hết, exit 0 | `ffprobe`, 4365 frame |
| Độ dài khớp `timing.json` (±0,5 s) | Đạt: 145,515 s so với 145,499 s, lệch 0,016 s | `ffprobe`, `assets/vo/timing.json` |
| Lời đọc khớp kịch bản | Đạt khi đo bằng máy trên bản QLD-59: mọi từ đều được nhận ra. **Không chạy lại Scribe** để không tốn credit; lời đọc không đổi vì âm thanh chỉ khác ở 2 tiếng tick | Scribe trên bản trước: `assets/vo/scribe-final-mix.json`, so PCM ở trên |
| Giọng khớp timing | Đạt (đo trên bản QLD-59): từ đầu ở 1,06 s (timing 1,00 s), từ cuối hết ở 139,76 s (timing 140,00 s) | Như trên |
| Âm lượng | Giọng rõ, nhạc không lấn khi đo: tổng −16,3 LUFS, LRA 5,1 LU, đỉnh −0,9 dBFS. Đoạn có giọng khoảng −16 LUFS. Nhạc trong khoảng nghỉ thường khoảng −19 đến −21 LUFS (khoảng nghỉ đầu phim −31,9), và được hạ thêm khoảng 10 dB khi có giọng | `ebur128` từng đoạn |
| Khung hình | Bản này: đã xem contact sheet 43 khung (mỗi câu lời một khung) và khung cỡ lớn trích từ MP4 tại 01:58,5 và 02:04,5; ảnh tĩnh Hồi 7 trước render. Đây là lấy mẫu, không phải xem liên tục. Kiểm tra khung đen (`blackdetect`) làm trên bản QLD-59, không chạy lại | `output/contact-sheet.jpg` |
| Cảnh HyperFrames | `hyperframes check`: 0 lỗi, 9 cảnh báo về thời gian đọc và cỡ chữ nhỏ của nhãn phụ | Log `check` |
| Không sửa v2 | Đạt: không file nào trong `v2/` đổi. Composition `Paperclip-V2` giữ nguyên; `Root.tsx` chỉ thêm `Paperclip-V3` | `find -newer`, `Root.tsx` |
| Không ghi vào Paperclip khi quay 3D | Đạt: lệnh giao việc duy nhất bị DRYRUN chặn | Log server: "DRYRUN, not forwarded" |

## Chưa đạt hoặc cần người quyết

1. **Chưa có người nghe lại bằng tai, Producer cũng không nghe bản này.** Phạm vi của Producer chỉ gồm số đo và so sánh mẫu âm thanh ở trên; hai tiếng tick mới cũng chưa ai nghe. Agent chỉ đo được bằng máy và chuyển giọng thành chữ. Scribe nhận đúng từ, nhưng không chứng minh được cách đọc tên riêng tự nhiên, cũng không đánh giá được cảm giác nhạc. **CMO cần nghe:** Paperclip, NutriTrack, QLD-1, Video Scriptwriter, Video Producer, Codex, Claude, OpenCode, No-Go.
2. **Cảnh chat Hồi 7 trôi nhanh:** tin `/status` chỉ hiện khoảng 1,5 s trước khi hồi mờ dần, tin CEO khoảng 2,8 s. Cần người xem kiểm tra có kịp đọc không.
3. **Quyền sử dụng chưa xác nhận:** nhạc và giọng ElevenLabs theo gói Starter, SFX từ remotion.media. Phải xác nhận trước khi đăng.
4. **Banner "paused" bị ẩn** theo mô tả task, dù 18/21 agent đang tạm dừng lúc snapshot. Hồi 3 ("Agent có lịch năm phút nhận việc") vì vậy mô tả cách hệ thống hoạt động, không phải trạng thái lúc chụp. Danh sách phần bị ẩn ở `assets/screens/hidden-log.json`. CMO cân nhắc trước khi xuất bản.

## Sai khác và hạn chế đã biết

- **Độ dài 2:25,5**, không phải 2:30: giọng đo được 131 s, đã nới khoảng nghỉ lên khoảng 3 s. Nhạc `bgm-a` lệch 4,5 s, trong ngưỡng cho phép, cắt và fade cuối.
- **Giọng xuất 128 kbps** vì gói Starter không cho 192 kbps. File `assets/vo/*.mp3` đo được 192 kbps vì mã hoá lại sau bước `atempo`; chất lượng nguồn vẫn là 128 kbps ở `assets/vo/original/`. Không đổi trong QLD-62.
- **Ảnh chụp lúc 15:18, sau snapshot 15:02:** có thể lộ số mới hơn số dựng trong phim (ví dụ QLD-60, QLD-61). Trên ảnh có nhãn thời điểm chụp; số đếm trong phim giữ theo snapshot như CMO yêu cầu.
- **QLD-1:** comment lỗi "ACP agent reported a terminal service failure" là thật và có trên trang. Camera đẩy sát tiêu đề nên gần như không thấy, nhưng nó không bị xoá khỏi ảnh.
- **Không có cảnh app NutriTrack chạy thật:** thẻ "Code · bản dùng thử" ở màn Kết là trang QLD-39.
- **Hơi nhanh:** cảnh "21 agent → 5 khối" và cảnh ngày sang đêm (khoảng 1,5 s) theo sát lời đọc nên trôi nhanh; nhãn phụ ở đây có thể không kịp đọc.
- **Hơn 200 món Việt:** chỉ là nhãn chữ "theo hồ sơ bàn giao" trên nền mockup, không có màn tìm món riêng.
- **Cắt theo phách:** chỉ điểm vào mỗi hồi được canh vào phách nhạc. Các cắt trong hồi đi theo câu đọc.
