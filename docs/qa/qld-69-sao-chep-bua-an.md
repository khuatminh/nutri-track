# Báo cáo QA — prototype sao chép bữa ăn

- Kết luận: **PASS trong phạm vi demo local**; không phát hiện lỗi trong các trường hợp đã chạy.
- Bản kiểm tra: commit `2498ce8a58ef41e08d9e64779adb1e6a718589e0`, `prototypes/copy-meal/index.html`, branch `product/qld-68-copy-meal`, worktree `/Users/justminh/Documents/ChatGPT/QLDA_PM-qld68`. HEAD khớp commit bàn giao và worktree sạch trước khi sao chép.
- Ngày kiểm tra: 05/11/2026. Chromium 156.0.8078.4, desktop 1366×1000 và mobile 390×844. Chạy độc lập trên bản sao local bằng Playwright; sử dụng lại `prototypes/copy-meal/verify.cjs` do CPO bàn giao, không phải bộ test độc lập được viết mới.

## Kết quả

| Kịch bản | Kết quả và bằng chứng quan sát |
|---|---|
| Chọn nguồn → đích → xem lại → xác nhận | PASS: nguồn 3 món, định lượng 150 g, 150 g, 200 g, tổng 480 kcal; đích trống khớp nội dung nguồn sau xác nhận, nguồn không đổi. |
| Hủy và Escape | PASS: đóng xem lại không ghi vào đích, nguồn giữ nguyên. |
| Xác nhận liên tiếp | PASS: gọi nút xác nhận liên tiếp trong cùng lượt xem lại chỉ ghi một lần. |
| Đích có dữ liệu | PASS: hiển thị cảnh báo thêm, khóa xác nhận trước khi đồng ý; giữ canh 45 kcal, thêm 3 món thành 4 món/525 kcal; hủy giữ nguyên món cũ. |
| Reset | PASS: khôi phục dữ liệu mẫu và đích trống; tải lại cũng khôi phục mẫu. |
| Mobile 390×844 | PASS: không tràn ngang ở trạng thái ban đầu và hộp xem lại; đồng ý và xác nhận được. |
| Điều kiện khác | PASS: cùng ngày, nguồn trống và ngày không hợp lệ bị chặn; nguồn và ngày đích khác hoạt động; mở trực tiếp qua file URL hoạt động. |

Log máy đọc và ảnh được lưu tại `docs/qa/evidence/qld-69/`: `verification.json`, `02-desktop-success.png`, `03-desktop-append-review.png`, `05-mobile-review.png`. 12/12 kiểm tra PASS, không có lỗi console/JavaScript được ghi nhận. Bài kiểm tra xác nhận liên tiếp dùng nhiều lệnh `click()` DOM trong cùng lượt, không đo tốc độ nhấp vật lý.

## Phạm vi quyết định

Đạt cho kịch bản demo local với dữ liệu mẫu trên Chromium. Chưa kiểm tra Safari/Firefox, backend, tích hợp hay toàn bộ MVP; kết quả không phải quyết định phát hành production. Không có lỗi cần tái hiện trong phạm vi đã chạy.
