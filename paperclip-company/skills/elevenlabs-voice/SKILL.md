---
name: elevenlabs-voice
description: Tạo giọng đọc tiếng Việt và nhạc nền bằng ElevenLabs REST API cho video HyperFrames/Remotion, theo đúng workflow phim Paperclip v2 (giọng TVC Ái Hạnh, eleven_v4, tăng tốc 1,1 lần, timing.json theo hồi). Dùng khi task cần voiceover, nhạc nền hoặc mốc thời gian giọng đọc.
---

# ElevenLabs: giọng đọc và nhạc nền cho video

Khoá API nằm trong biến môi trường `ELEVENLABS_API_KEY` (secret Paperclip, gắn vào agent qua `env.ELEVENLABS_API_KEY`).
Không in, không ghi khoá ra file, comment hay log.

Nếu `ELEVENLABS_API_KEY` chưa có: comment trên task là thiếu khoá ElevenLabs, chuyển task sang **Blocked**, rồi dừng.
**Không** tự thay bằng Kokoro, HeyGen hay giọng khác, vì phim sẽ lệch giọng so với các phim trước.

## Mặc định (giống phim v2)

| | |
|---|---|
| Giọng | **TVC Ái Hạnh**, `voice_id` = `pGapy9MNHCukzJtjavF0` |
| Model | `eleven_v4` (lỗi model → thử `eleven_multilingual_v2` và ghi lại trong README) |
| Tốc độ | tăng 1,1 lần bằng ffmpeg `atempo=1.1` (giữ cao độ) |
| Định dạng | `mp3_44100_192` |
| Khoảng cách | giọng vào sau mốc hồi 0,5 s (hồi mở: 1 s), nghỉ 1,3 s trước hồi sau, màn kết giữ 4 s |

Chỉ đổi giọng khi task hoặc kịch bản yêu cầu, và ghi lý do vào README của phim.

## 1. Giọng đọc theo từng hồi

Đầu vào là kịch bản do Video Scriptwriter viết (`KICH-BAN.md`). Mỗi hồi một file, đặt tên `NN-ten-hoi.mp3`.

```bash
mkdir -p assets/vo/original
synth() {  # synth <file-name> <text>
  jq -n --arg t "$2" '{text:$t, model_id:"eleven_v4",
        voice_settings:{stability:0.5, similarity_boost:0.8, style:0.2}}' |
  curl -sS --fail-with-body -X POST \
    "https://api.elevenlabs.io/v1/text-to-speech/pGapy9MNHCukzJtjavF0?output_format=mp3_44100_192" \
    -H "xi-api-key: $ELEVENLABS_API_KEY" -H "Content-Type: application/json" \
    --data-binary @- -o "assets/vo/original/$1.mp3"
}
synth 00-mo "Mọi sản phẩm đều bắt đầu từ một dòng chữ."
# ... một lệnh cho mỗi hồi

# Tăng tốc 1,1 lần
for f in assets/vo/original/*.mp3; do
  ffmpeg -y -loglevel error -i "$f" -filter:a "atempo=1.1" -b:a 192k "assets/vo/$(basename "$f")"
done
```

Cần mốc từng từ để làm phụ đề: gọi `.../text-to-speech/<voice_id>/with-timestamps`. Phản hồi là JSON gồm `audio_base64` và `alignment` (mốc theo ký tự). Giải mã audio, ghép ký tự thành từ, rồi **chia mọi mốc cho 1,1** sau khi tăng tốc.

## 2. timing.json

Đo độ dài bằng `ffprobe -v error -show_entries format=duration -of csv=p=0 <file>` rồi ghi `assets/vo/timing.json`:

```json
{ "total": 149.25,
  "acts": [ { "file": "00-mo", "start": 0.0, "vo": 1.0, "end": 14.5, "dur": 12.2 } ] }
```

- `start` của hồi sau = `end` của hồi trước. `vo` = `start + 0.5` (hồi mở: `1.0`).
- `end` = `vo + dur + 1.3`. Hồi cuối: `end` = `vo + dur + 4`.
- Composition Remotion/HyperFrames đọc file này để đặt cảnh. Cảnh đổi khi giọng bắt đầu câu mới, không đổi giữa câu.

## 3. Nhạc nền

```bash
jq -n --arg p "Nhạc điện tử nhẹ cho phim ra mắt sản phẩm, 120 BPM, nhịp tăng dần, không lời" \
      --argjson ms 150000 '{prompt:$p, music_length_ms:$ms}' |
curl -sS --fail-with-body -X POST "https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192" \
  -H "xi-api-key: $ELEVENLABS_API_KEY" -H "Content-Type: application/json" \
  --data-binary @- -o assets/music/bgm-a.mp3
```

- Lấy `music_length_ms` từ `timing.json.total`, làm tròn lên.
- Tạo 2 bản (`bgm-a`, `bgm-b`) để Board chọn.
- Nếu API báo lỗi tham số (ví dụ `model_id`), đọc https://elevenlabs.io/docs/api-reference rồi sửa. Không đoán mò nhiều lần.
- Lúc trộn: nhạc khoảng −20 LUFS, hạ xuống khoảng −28 LUFS khi có giọng đọc.

## 4. Kiểm tra trước khi báo xong

- Nghe lại toàn bộ: ghép tất cả VO thành `assets/vo/preview-full.mp3` theo đúng mốc `timing.json`.
- Kiểm tra cách đọc tên riêng (Paperclip, NutriTrack, QLD-…, agent). Đọc sai thì viết lại theo cách đọc (ví dụ "Pây-pơ-clíp") rồi tạo lại.
- Ghi vào README của phim: giọng, `voice_id`, model, tốc độ, model nhạc, ngày tạo.
- Mỗi lần gọi API đều tốn credit ElevenLabs. Chỉ tạo lại những hồi bị sửa.
