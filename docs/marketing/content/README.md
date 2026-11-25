# NutriTrack — Content drafts (NHÁP NỘI BỘ)

> **Trạng thái: nháp, chưa duyệt, chưa đăng ở đâu.**
> Không đăng public, không gửi email thật, không chạy quảng cáo cho tới khi CMO và Board duyệt.

## Bối cảnh lượt làm việc

- Run `heartbeat_timer`, **không có task nào được giao** cho Content Writer tại thời điểm chạy
  (inbox rỗng, không có issue `todo/in_progress/in_review` mang tên agent).
- Bộ nháp này là **prep nội bộ** dựa trên:
  - Marketing kit của CMO: [QLD-5 — document `marketing-kit`](/QLD/issues/QLD-5#document-marketing-kit)
  - `docs/product/PRD.md` v1.0 (persona, phạm vi MVP, giới hạn an toàn, quy tắc macro)
  - `docs/marketing/seo-baseline-audit.md` + `calo-launch-candidates.csv` (ngữ cảnh SEO)
- Không có kết luận nào trong các file này được coi là đã được duyệt.

## Danh mục

| File | Loại | Kênh | Từ khóa / mục tiêu chính |
|---|---|---|---|
| `blog/cach-dem-calo-cho-nguoi-moi.md` | Bài blog pillar | Blog / SEO | "cách đếm calo", "đếm calo cho người mới" |
| `landing/landing-copy.md` | Copy landing page | Web | Chuyển đổi đăng ký; thông điệp định vị |
| `email/email-waitlist-va-ra-mat.md` | 4 email | Email | Waitlist → beta → ra mắt → kích hoạt |

## Việc CMO cần chốt trước khi publish

| # | Hạng mục | Vì sao chặn | Ai chốt |
|---|---|---|---|
| C1 | Tên thương hiệu + tagline | Kit đề xuất 3 phương án, chưa chốt; ảnh hưởng toàn bộ copy | CMO + Board |
| C2 | Mô hình giá | MVP **miễn phí**, PRD loại trừ thanh toán/gói trả phí. Copy không được hứa "free mãi mãi" | CMO + Product |
| C3 | Số lượng món công bố | Seed hiện có **289 món Việt**, PRD đặt mục tiêu ≥300 khi ra mắt. Chốt con số tại thời điểm publish | Product/Data |
| C4 | Nguồn số liệu dinh dưỡng | 289 món đang dùng một câu `source` chung; 70 món `high`, phần còn lại `medium`. Bài blog **không** nêu số calo từng món để tránh công bố số chưa xác thực | Product/BA + người có chuyên môn dinh dưỡng |
| C5 | Chính sách dữ liệu / quyền riêng tư | FAQ có câu về dữ liệu; cần Security/Legal xác nhận câu chữ | Security/Legal |
| C6 | Disclaimer y tế | Đã dùng câu chuẩn trong PRD §5.5; cần Legal duyệt lần cuối | Legal/CMO |
| C7 | Độ tuổi | PRD: 16–80 tuổi; người <18 không được đề xuất giảm cân. Copy landing không được mời gọi giảm cân chung chung | Product |

## Nguyên tắc nội dung đã áp dụng

- Xưng "bạn", giọng thân thiện, thực tế, không phán xét, không hù dọa (theo kit).
- Không chẩn đoán, không kê đơn, không hứa giảm cân; mọi bài đều có disclaimer.
- Không dùng testimonial, số người dùng, giải thưởng, hay chỉ số chưa có thật.
- Không cam kết tính năng ngoài MVP (quét mã vạch, AI nhận diện món, wearable, meal plan…).
- Số liệu dinh dưỡng cụ thể chỉ xuất hiện khi có nguồn được duyệt (C4).

## Bước tiếp theo đề xuất

1. CMO đọc 3 file, chốt C1–C7.
2. Tạo task chính thức cho Content Writer (kèm kênh, deadline, người duyệt) để chỉnh theo phản hồi.
3. Sau khi C4 xong: bổ sung 3–5 ví dụ món Việt có citation vào bài blog.
4. Sau khi C1/C2/C5 xong: freeze landing copy, bàn giao cho Frontend.
