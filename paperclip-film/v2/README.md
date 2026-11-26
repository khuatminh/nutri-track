# Paperclip v2: phim giới thiệu (~2:29)

Phim tiếng Việt, Full HD 1920×1080, 30 fps, H.264 + AAC. Có giọng đọc AI, nhạc nền và SFX.

- **Thành phẩm:** `output/Paperclip-V2-1080p.mp4`
- **Kịch bản và lời dẫn:** `KICH-BAN.md`

## Cách dựng: kết hợp HyperFrames và Remotion

| Phần | Engine | Nguồn |
|---|---|---|
| Mở · Đội ngũ 19 agent · Màn kết | HyperFrames (GSAP) | `hf/compositions/{open,team,end}.html` → render ra `assets/hf-scenes.mp4` |
| Paperclip · Heartbeat · NutriTrack · No-Go · 3D · Telegram, cùng timeline tổng, giọng đọc, nhạc | Remotion | `../studio/src/v2/Film.tsx` (composition `Paperclip-V2`) |

Remotion cắt `hf-scenes.mp4` theo mốc: open 0–14,5 s · team 14,5–40,9 s · end 40,9–58,5 s.
Thời gian các hồi lấy từ `assets/vo/timing.json`, tính theo độ dài giọng đọc.

## Chạy lại

Cần `ffmpeg` trong PATH (`brew install ffmpeg`).

```sh
# 1. Cảnh HyperFrames
cd hf && npx hyperframes render -o ../assets/hf-scenes.mp4 -q delivery
cp ../assets/hf-scenes.mp4 ../../studio/public/v2/

# 2. Xem trước / chỉnh trong Remotion Studio
cd ../../studio && npm run dev -- --port 3200   # chọn Paperclip-V2

# 3. Render bản cuối
npx remotion render src/index.ts Paperclip-V2 ../v2/output/Paperclip-V2-1080p.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p
```

Đổi nhạc nền: trong Studio, đổi prop `music` thành `bgm-b`.

## Tư liệu

- **Màn hình Paperclip:** chụp thật bằng Playwright từ localhost:3100 ngày 05/11/2026 (`assets/screens/`). Theo yêu cầu, các banner và nhãn báo "agent đang tạm dừng" được ẩn bằng CSS lúc chụp (script `capture/shoot-clean*.mjs`, `capture/shoot-budget.mjs`): banner Dashboard, dòng "0 running, 19 paused", khối "Budget control plane", nhãn PAUSED trên ngân sách từng agent, banner "… is paused" trên trang task. Số liệu trong phim (19 agent, 55 task, 40 hoàn thành, các mã QLD) lấy từ API cùng ngày.
- **Văn phòng 3D:** quay `sim3d` ở chế độ phát lại các lượt chạy thật, đoạn đông nhất có 19 lượt chạy cùng lúc. Server chạy `DRYRUN=1`, nên thao tác giao QLD-54 trong phim không ghi vào Paperclip. Nhãn "phát lại" được ẩn theo yêu cầu, để cảnh trông như đang chạy trực tiếp.
- **Telegram:** khung chat dựng lại theo đúng định dạng tin nhắn của `~/.paperclip/notify/notify.sh`. Tin QLD-54 là thật. Tin "agent lỗi" và "cần duyệt tuyển agent" là minh hoạ.
- **Mockup NutriTrack:** cắt từ `docs/design/screenshots/dashboard.png`, do agent Designer làm.
- **Giọng đọc:** ElevenLabs, giọng "TVC Ái Hạnh" (`pGapy9MNHCukzJtjavF0`), model eleven_v4, tăng tốc 1,1 lần. Bản gốc ở `assets/vo/original/`.
- **Nhạc nền:** ElevenLabs Music (eleven_music_v2_5), tạo riêng cho phim, có 2 bản: `assets/music/bgm-a.mp3` và `bgm-b.mp3`.
- **SFX:** whoosh.wav, whip.wav (remotion.media, dùng lại từ bản v1).
- **Font:** Be Vietnam Pro (SIL OFL). Logo Paperclip lấy từ SVG favicon của ứng dụng.
