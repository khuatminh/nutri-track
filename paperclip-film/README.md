# Paperclip — Một ý tưởng. Cả đội ngũ AI.

Video giới thiệu bằng tiếng Việt, 60 giây, Full HD 1920×1080, 30 fps; H.264 + AAC stereo. Nhạc nền và SFX, không voiceover.

- Thành phẩm: `output/Paperclip-Intro-1080p.mp4`
- Trang xem: `output/index.html` (serve bằng HTTP để video và ảnh được tải đúng).
- Preview / chỉnh sửa: http://localhost:3200/Paperclip-Intro
- Mã nguồn: `studio/src/Composition.tsx`; đăng ký composition: `studio/src/Root.tsx`.
- Tư liệu gốc: `public/screenshots/`.
- Kịch bản, shot list, nguồn và quy tắc thiết kế: `SPEC.md`.
- Kiểm tra: `REVIEW.md`.

Chạy lại:

```sh
cd studio
npm install
npm run dev -- --port 3200
npx remotion render src/index.ts Paperclip-Intro ../output/Paperclip-Intro-1080p.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p --concurrency=4
```

Ảnh chụp được thực hiện từ workspace QLDA Agent Co. trên localhost:3100. Số 19 agent và 17 task là trạng thái lúc chụp, 04.11.2026. Sơ đồ vai trò là minh họa, không khẳng định quan hệ báo cáo thực tế. 3 persona / 26 user story được dẫn từ ghi nhận duyệt của CPO trên QLD-2; đây không phải chứng nhận MVP đã triển khai. Cảnh báo ngân sách và agent tạm dừng được giữ nguyên.

Các skill được tham khảo và áp dụng:
- https://github.com/remotion-dev/skills — dựng và render bằng Remotion.
- https://github.com/heygen-com/hyperframes — cách kể chuyện, màn hình thật và nhịp motion.
- https://github.com/iart-ai/motion-skills — motion art direction, animation principles, kinetic typography (các pack được README dẫn tới).

## Music attribution — giữ khi đăng video

“Cipher” Kevin MacLeod (incompetech.com)
Licensed under Creative Commons: By Attribution 4.0 License
https://creativecommons.org/licenses/by/4.0/
Source: https://incompetech.com/music/royalty-free/index.html?Search=Search&isrc=USUAN1100844
Changes: excerpt from 00:24, loudness normalization, end fade, SFX overlay.

SFX: whoosh.wav and whip.wav from documented Remotion media examples, https://remotion.media/ .
Typeface: Be Vietnam Pro — Google Fonts (SIL Open Font License).
Paperclip mark: original SVG favicon from running application.
