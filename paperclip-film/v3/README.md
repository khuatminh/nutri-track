# Paperclip v3: phim giới thiệu (2:21,4) · BẢN NHÁP, CHƯA ĐĂNG

**Sửa 19/11/2026 theo yêu cầu Board:** rút khoảng nghỉ giữa các hồi, cảnh mở nói về dự án chạy trên Paperclip thay vì ý tưởng NutriTrack, thêm hồi 8 về đồng bộ Plane/Jira. Chi tiết ở mục "Sửa 19/11/2026" cuối file.

Phim tiếng Việt, 1920×1080, 30 fps, H.264 + AAC, có giọng đọc AI, nhạc nền, SFX và phụ đề gắn cứng.

- **Thành phẩm:** `output/Paperclip-V3-1080p.mp4`, poster `output/poster.jpg`, contact sheet `output/contact-sheet.jpg`
- **Kịch bản đã duyệt:** `KICH-BAN.md` (CMO duyệt ở QLD-58), nguồn số liệu `NGUON-SO-LIEU.json`
- **Kết quả kiểm tra:** `REVIEW.md`

## Cách dựng

| Phần | Engine | Nguồn |
|---|---|---|
| Mở · Đội ngũ 21 agent · Kết | HyperFrames (GSAP) | `hf/compositions/{open,team,end}.html` → `assets/hf-scenes.mp4` |
| Hồi 1, 3, 4, 5, 6, 7, 8, timeline tổng, giọng, nhạc, SFX, phụ đề | Remotion | `../studio/src/v3/Film.tsx`, composition `Paperclip-V3` |

Remotion cắt `hf-scenes.mp4` theo frame: open từ 0, team từ 418, end từ 1222. Mốc các hồi và phụ đề lấy từ `assets/vo/timing.json` (bản sao ở `../studio/src/v3/timing.json`).

## Chạy lại

Cần `ffmpeg`, `jq`, `ELEVENLABS_API_KEY` (chỉ khi tạo lại giọng), Paperclip ở localhost:3100.

```sh
# 1. Giọng đọc: chỉ gọi API cho hồi có lời đổi (cache theo hash trong assets/vo/alignment/)
python3 tools/vo.py
cp assets/vo/timing.json ../studio/src/v3/timing.json

# 2. Chụp màn hình và quay 3D
cd capture && npm install
node shoot.mjs && cp ../assets/screens/rects.json ../../studio/src/v3/
DRYRUN=1 PORT=8799 python3 ../../../sim3d/server.py &   # bắt buộc DRYRUN=1
node rec3d.mjs                                          # rồi tắt server
ffmpeg -y -i raw/*.webm -c:v libx264 -crf 20 -pix_fmt yuv420p -r 30 -an ../assets/sim3d/office.mp4
cd ..

# 3. Cảnh HyperFrames
cd hf && npx hyperframes render -o ../assets/hf-scenes.mp4 -q delivery && cd ..

# 4. Đưa tư liệu vào Remotion
rsync -a assets/screens assets/vo assets/music ../studio/public/v3/ --exclude original --exclude alignment
cp assets/hf-scenes.mp4 assets/sim3d/office.mp4 ../studio/public/v3/
mkdir -p ../studio/public/v3/sfx && cp assets/sfx/*.wav ../studio/public/v3/sfx/

# 5. Render
cd ../studio
npx remotion render src/index.ts Paperclip-V3 ../v3/output/Paperclip-V3-1080p.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p --audio-codec=aac
```

## Tư liệu và mức độ thật

- **Màn hình Paperclip:** chụp bằng Playwright từ localhost:3100 ngày 05/11/2026 lúc 15:18 (`assets/screens/`, script `capture/shoot.mjs`). Trên hình có nhãn thời điểm chụp.
  - **Có ẩn thông tin:** theo mô tả QLD-59 và cách làm v2, banner và nhãn "paused", dòng "N running, N paused", khối "Budget control plane" và dòng "await accounting" được ẩn bằng CSS lúc chụp. Danh sách ẩn theo từng trang ở `assets/screens/hidden-log.json`. Khi chụp, 18/21 agent thực ra đang tạm dừng (S1).
  - **Số trên ảnh khác snapshot:** ảnh chụp sau snapshot nên có thể hiện số mới hơn (có cả QLD-60, QLD-61). Số đếm và trạng thái dựng trong phim theo snapshot 15:02 (21 agent, 59 task, 40 hoàn thành), có ghi nhãn. Không sửa pixel ảnh.
- **Các hàng task ở Hồi 4 và 5:** cắt trực tiếp từ ảnh chụp danh sách task (`issues-tall.png`), không vẽ lại. Sáu thẻ lỗi được cắt bỏ biểu tượng trạng thái, vì hiện tại các lỗi đã done trong khi cảnh này kể lúc lỗi mới phát hiện.
- **Văn phòng 3D:** quay `sim3d` ở chế độ phát lại các lượt chạy thật, proxy chạy `DRYRUN=1`. Lệnh giao việc duy nhất bị chặn, log ghi "DRYRUN, not forwarded", nên không có gì được ghi vào Paperclip. Khác v2: nhãn phát lại được giữ và có thêm chú thích "Phát lại lịch sử", "Thao tác thử · không ghi phân công". Con trỏ chuột là lớp phủ vì bản quay không có con trỏ. Chuyển ngày sang đêm là đồng hồ phát lại chạy nhanh qua giờ thật 15:30–20:48, chế độ Auto.
- **Telegram (Hồi 7):** Khung chat Telegram dựng lại theo định dạng tin thật, nội dung minh hoạ. Không tiếp tục chờ ảnh chat thật. Làm theo chỉ đạo Board trên QLD-59 (05/11/2026, 08:40:57 UTC), chỉ đạo này thay quy định "không dựng tin mới" của `KICH-BAN.md` riêng cho hồi này. Định dạng lấy từ `~/.paperclip/notify/bot.mjs`.
  - **Trên hình:** nhãn "Minh hoạ" và dòng "Khung chat dựng lại · nội dung minh hoạ" hiện suốt lúc có khung chat. Khung chat không phải bằng chứng một sự kiện đã xảy ra.
  - **Có thật:** QLD-54 và tiêu đề (trạng thái blocked theo `NGUON-SO-LIEU.json`), QLD-61 là kênh Board ↔ CEO, agent Video Producer, các lệnh và định dạng của bot.
  - **Minh hoạ:** việc các tin này xuất hiện cùng nhau trong một chat, yêu cầu `hire_agent` đang chờ duyệt (yêu cầu tuyển Video Producer thật đã được duyệt trong lịch sử, tiêu đề đầy đủ "Video Producer / Motion Designer"), lời CEO, lệnh `/status` của Board. Mã approval trong link được bỏ, thay bằng "…". Không có câu trả lời `/status` trên hình để không tạo thêm số liệu.
  - **Không phát sinh:** không gửi tin Telegram thật, không tạo approval thật.
  - **Trang duyệt bên cạnh chat:** ảnh chụp thật trang Approvals, nhãn "Trang thật · Lịch sử".
- **Mockup:** `docs/design/screenshots` và mockup desktop/mobile của Designer, ghi nhãn "Mockup". Phim không có cảnh quay app NutriTrack đang chạy; thẻ "Code · bản dùng thử" ở màn Kết là trang QLD-39.

## Giọng, nhạc, SFX, giấy phép

| Hạng mục | Nguồn | Ghi chú |
|---|---|---|
| Giọng đọc | ElevenLabs, TVC Ái Hạnh `pGapy9MNHCukzJtjavF0`, `eleven_v4`, tăng tốc 1,1 lần bằng `atempo`, tạo 05/11/2026 | Xuất `mp3_44100_128` (mặc định là 192 kbps nhưng gói Starter không cho phép). Bản gốc ở `assets/vo/original/` |
| Nhạc nền | Dùng lại `v2/assets/music/bgm-a.mp3`, ElevenLabs Music (`eleven_music_v2_5`) | 150 s, cắt còn 145,5 s và fade 4 s cuối |
| SFX | `whoosh.wav`, `whip.wav` từ remotion.media (dùng lại từ v1) · `tick`, `thud`, `chime` tự tổng hợp bằng ffmpeg | `assets/sfx/` |
| Font | Be Vietnam Pro (SIL OFL) | |
| Logo | SVG favicon của ứng dụng Paperclip | |
| Remotion | Xem `../studio/README.md` | Một số tổ chức cần company license |

**Chưa xác nhận:** quyền dùng thương mại của nhạc và giọng ElevenLabs theo gói hiện tại, và điều kiện dùng SFX từ remotion.media. Cần xác nhận trước khi đăng. Phim chỉ ghi "Giọng đọc và nhạc nền tạo bằng ElevenLabs", không gắn CC BY.

## Sai khác so với mặc định

- **Khoảng nghỉ giữa các hồi 0,9 s, giữ màn kết 3,5 s** (từ 19/11/2026; trước đó 3 s và 5,5 s, Board thấy quá dài). Mỗi hồi mờ dần 0,35 s cuối vì một số chuyển động bên trong hồi được canh theo độ dài cũ. Điểm vào mỗi hồi vẫn canh vào phách nhạc (0,5358 s, khoảng 112 BPM). Nhạc `bgm-a` dài hơn phim, fade 4 s cuối.
- **Câu mở trên màn hình** là "Một công ty phần mềm, nhân viên là agent AI.", dòng nhỏ "dự án QLDA · chạy trên Paperclip" (từ 19/11/2026; trước đó là ý tưởng NutriTrack "Làm một web quản lý dinh dưỡng cho người Việt.").
- **Phát âm:** chỉ viết lại theo cách đọc `QLD-1` ("quy e-lờ đê một") và `3D` ("ba đê"). Các tên riêng khác giữ nguyên chữ vì model đọc được.

## Sửa 19/11/2026

- **Giọng mới, cùng giọng TVC Ái Hạnh, `eleven_v4`:** `00-mo` ("Dự án này là một công ty phần mềm, nhân viên toàn là agent AI. Có đủ yêu cầu, thiết kế, code, kiểm thử và marketing. Tất cả chạy trên một nền tảng.") và `08-sync`. Các hồi khác dùng lại bản cũ. Hồi kết đổi tên file thành `09-ket`. `tools/vo.py` đọc key từ `ELEVENLABS_API_KEY` hoặc `~/.config/elevenlabs/api-key`.
- **Cảnh mở (`hf/compositions/open.html`):** đổi dòng chữ và canh lại mốc theo alignment của giọng mới. `hf-scenes.mp4` render lại, vẫn 60,33 s nên mốc cắt 418 và 1222 không đổi.
- **Hồi 8 · Sync Plane/Jira (`A8` trong `Film.tsx`):** sơ đồ Jira ⇄ Paperclip ⇄ Plane là hình vẽ (không dùng logo hãng). Hai ảnh là chụp thật bằng `capture/shoot-sync.mjs` ngày 19/11/2026: danh sách project Sync Test (`sync-test.png`) và QLD-77 (`qld-77.png`). QLD-77 tạo trên Jira là SYNC-8 có nhãn `agent:ceo` (đã kiểm tra qua Jira API), plugin `qlda.plane-sync` giao cho CEO. Không ẩn gì khi chụp.
- **Kiểm tra STT (ElevenLabs Scribe, 19/11/2026):** hai file giọng mới khớp kịch bản; "Plane", "Jira", "agent CEO" nhận đúng.
