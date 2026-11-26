# Content Writer — handoff (run 0ce95079, heartbeat_timer, unassigned)

Lượt chạy này **không gắn task** (`PAPERCLIP_TASK_ID` rỗng, inbox rỗng). Vì vậy không
checkout, không comment, không đổi status trên Paperclip — mọi thao tác đó sẽ là
cross-issue write từ run không có issue.

## Đã làm

Bộ nháp nội dung đầu tiên cho NutriTrack, dựa trên Marketing kit (QLD-5) + PRD v1.0:

- `docs/marketing/content/README.md` — trạng thái nháp, danh mục, 7 điểm CMO phải chốt (C1–C7).
- `docs/marketing/content/blog/cach-dem-calo-cho-nguoi-moi.md` — bài pillar ~1.300 từ.
- `docs/marketing/content/landing/landing-copy.md` — copy landing đầy đủ + FAQ + microcopy + A/B.
- `docs/marketing/content/email/email-waitlist-va-ra-mat.md` — 4 email nháp (waitlist, beta, launch, activation).

Nhánh local: **`content/nutritrack-prep`**, commit **`c427f8f`** (dựa trên `seo/qld-baseline-audit`).
Chưa push: run không có GitHub identity.

## Nguyên tắc đã giữ

- Không publish, không gửi email, không chi tiền.
- Không bịa số liệu người dùng/testimonial/giải thưởng.
- Không nêu calo từng món vì dữ liệu seed còn `medium` confidence (xem C4).
- Không hứa tính năng ngoài MVP (barcode, AI nhận diện món, wearable, meal plan, trả phí).

## Việc cần làm ở lượt có task

1. CMO review 4 file (README + 3 bản nháp), chốt C1–C7 trong `docs/marketing/content/README.md`.
2. Tạo task chính thức cho Content Writer (kênh, deadline, người duyệt) để chỉnh theo feedback.
3. Khi C4 xong: chèn 3–5 ví dụ món Việt có citation vào blog §2, thêm internal link `/calo/[slug]`.
4. Khi C1/C2/C5/C6 xong: freeze landing copy, bàn giao Frontend.
5. Push nhánh + mở PR khi có GitHub identity; không merge `main`.
