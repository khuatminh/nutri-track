---
khoa: Công nghệ thông tin
loai_tai_lieu: Báo cáo
mon: Quản lý dự án phần mềm
de_tai: Xây dựng công ty agent AI "QLDA Agent Co." trên nền tảng mã nguồn mở Paperclip
lop: "……………………"
nhom: "……"
giang_vien: TS. Nguyễn Quốc Uy
dia_diem: Hà Nội
thoi_gian: Tháng 11/2026
thanh_vien:
  - [Khuất Quang Minh, B23DCCN547, Nhóm trưởng]
  - [Nguyễn Đỗ Đăng Khải, B23DCCN421, ""]
  - [Nguyễn Hữu Bằng, B23DCCN065, ""]
  - [Đinh Thế Lĩnh, B23DCCN497, ""]
  - [Nguyễn Văn Khiêm, B23DCCN435, ""]
viet_tat:
  - [AI, Artificial Intelligence – Trí tuệ nhân tạo]
  - [Agent, Tác tử AI – chương trình AI tự nhận việc và tự thực hiện]
  - [Board, Ban quản trị – người dùng thật điều hành công ty agent]
  - [CEO, Chief Executive Officer – Giám đốc điều hành]
  - [CPO, Chief Product Officer – Giám đốc sản phẩm]
  - [CTO, Chief Technology Officer – Giám đốc công nghệ]
  - [CMO, Chief Marketing Officer – Giám đốc marketing]
  - [PM, Project Manager – Quản lý dự án]
  - [BA, Business Analyst – Chuyên viên phân tích nghiệp vụ]
  - [QA, Quality Assurance – Đảm bảo chất lượng]
  - [MVP, Minimum Viable Product – Sản phẩm khả dụng tối thiểu]
  - [Heartbeat, Nhịp đánh thức định kỳ để agent kiểm tra và làm việc]
  - [Plugin, Phần mở rộng cài thêm vào Paperclip]
  - [Digital twin, Bản sao số – mô hình mô phỏng trực quan một hệ thống thật]
---

# Lời mở đầu {-}

Một AI đơn lẻ có thể viết tài liệu, lập trình hay kiểm thử, nhưng khó tự đảm nhận trọn một dự án phần mềm, vì dự án cần nhiều vai trò: người lập kế hoạch, người làm, người kiểm tra và người duyệt. Nhóm đặt câu hỏi: nếu tổ chức nhiều AI thành một công ty có phòng ban, cấp bậc và quy trình như doanh nghiệp thật, chúng có tự vận hành được một dự án hay không.

Để trả lời, nhóm dùng Paperclip, một nền tảng mã nguồn mở để điều hành các agent AI như một công ty, và dựng "QLDA Agent Co." gồm 21 agent trong 5 phòng ban. Người dùng giữ vai trò Ban quản trị (Board). Trên nền Paperclip, nhóm tự phát triển thêm ba thành phần: văn phòng 3D để quan sát công ty theo thời gian thực, chatbot Telegram để điều hành từ điện thoại, và plugin đồng bộ nhiệm vụ hai chiều với Plane và Jira. Ứng dụng quản lý dinh dưỡng NutriTrack được dùng làm dự án demo để kiểm chứng toàn bộ hệ thống.

# Giới thiệu

## Bài toán và mục tiêu

Các công cụ AI phổ biến hoạt động theo kiểu "một AI, một cuộc trò chuyện": người dùng phải tự chia việc, tự nhắc từng bước và tự kiểm tra kết quả. Đề tài đặt mục tiêu dựng một công ty agent có thể:

- Nhận một yêu cầu ở mức ý tưởng từ Board và tự chia thành nhiệm vụ cụ thể.
- Giao việc đúng phòng ban, đúng vai trò; cấp trên duyệt kết quả của cấp dưới.
- Báo cáo tiến độ và xin Board phê duyệt ở các quyết định quan trọng.
- Cho Board theo dõi, điều hành công ty ở bất cứ đâu và nối được với công cụ quản lý dự án quen thuộc.

## Vì sao dùng nhiều agent thay vì một AI

- **Chuyên môn hoá:** mỗi agent một vai trò, một bộ hướng dẫn riêng, nên tập trung hơn một AI ôm mọi việc.
- **Làm song song:** các phòng ban chạy cùng lúc, ví dụ marketing chuẩn bị ra mắt khi kỹ thuật còn đang sửa lỗi.
- **Kiểm tra chéo:** QA kiểm tra lập trình, cấp trên duyệt cấp dưới, Board duyệt quyết định lớn.
- **Tiết kiệm chi phí nhờ phân tầng model:** việc khó, cần ra quyết định thì giao model mạnh; việc lặp lại, khối lượng lớn thì giao model rẻ.
- **Không phụ thuộc một nhà cung cấp:** rải agent qua nhiều nhà cung cấp AI, một bên hết hạn mức thì các bên khác vẫn chạy.

# Nền tảng mã nguồn mở Paperclip

## Paperclip là gì và vì sao chọn

Paperclip là phần mềm mã nguồn mở (github.com/paperclipai/paperclip) đóng vai trò "bộ máy quản lý" cho các agent AI. Paperclip không tự làm ra AI. Nó tổ chức agent thành phòng ban, giao nhiệm vụ, đánh thức agent làm việc theo chu kỳ, lưu mọi trao đổi, quản lý ngân sách và chuyển quyết định quan trọng lên Board.

Nhóm chọn Paperclip vì ba lý do:

- **Tự cài, tự chủ dữ liệu:** chạy trên máy của nhóm, dữ liệu nằm trong cơ sở dữ liệu cục bộ.
- **Dùng được nhiều loại agent:** Claude Code, Codex, OpenCode… cùng làm việc trong một công ty.
- **Mở rộng được:** có API và hệ plugin, nên nhóm viết thêm được văn phòng 3D, chatbot Telegram và plugin đồng bộ.

Paperclip được cài thành dịch vụ chạy nền, tự bật khi khởi động máy, quản lý qua giao diện web.

![Bảng điều khiển của QLDA Agent Co. trên Paperclip](img/dashboard.png)

## Các khái niệm chính

Bảng: Các khái niệm chính trong Paperclip
| Khái niệm | Ý nghĩa |
|---|---|
| Công ty | Đơn vị cao nhất, có mục tiêu, ngân sách, dự án và các agent |
| Agent | Một "nhân viên" AI có tên, vai trò, cấp trên và model AI riêng |
| Nhiệm vụ (issue) | Một đầu việc giao cho agent: cần làm, đang làm, chờ duyệt, hoàn thành, bị chặn |
| Heartbeat | Định kỳ Paperclip đánh thức agent để kiểm tra và làm việc được giao |
| Bình luận | Kênh trao đổi giữa agent với nhau và với Board, ngay trên từng nhiệm vụ |
| Phê duyệt | Quyết định quan trọng phải chờ Board đồng ý mới được làm |
| Skill | Bộ kỹ năng bổ sung để agent làm việc chuyên biệt |
| Plugin | Phần mở rộng chạy bên trong Paperclip, nhận sự kiện và gọi API của Paperclip |

# Tổ chức công ty agent

## Sơ đồ tổ chức

QLDA Agent Co. được tổ chức như một công ty phần mềm nhỏ: 21 agent trong 5 phòng ban, Board đứng trên CEO. Toàn bộ cơ cấu (phòng ban, cấp trên, ngân sách, nhiệm vụ) được khai báo trong một file cấu hình và tạo tự động trên Paperclip bằng một script, nên dựng lại hay thêm agent chỉ mất vài phút.

Bảng: Cơ cấu tổ chức QLDA Agent Co.
| Phòng ban | Agent | Báo cáo cho |
|---|---|---|
| Ban điều hành | CEO | Board |
| Sản phẩm | CPO | CEO |
| Sản phẩm | Project Manager, Business Analyst, UI/UX Designer | CPO |
| Kỹ thuật | CTO | CEO |
| Kỹ thuật | Tech Lead, DevOps Engineer | CTO |
| Kỹ thuật | Backend Dev 1–2, Frontend Dev 1–2 | Tech Lead |
| QA | QA Lead | CEO |
| QA | Tester (thủ công), Automation Tester | QA Lead |
| Marketing | CMO | CEO |
| Marketing | Content Writer, SEO & Growth, Social Media, Biên kịch video, Sản xuất video | CMO |

![Danh sách agent của công ty trên Paperclip](img/agents.png)

## Quy tắc quản trị

Mỗi agent có bộ hướng dẫn riêng, sinh tự động theo vai trò: mình là ai, thuộc phòng nào, báo cáo cho ai, quản lý ai, được phép làm gì. Quy tắc chung của công ty:

- Tuyển thêm agent phải được Board duyệt.
- Không đăng nội dung công khai, không tiêu tiền, không triển khai lên môi trường thật khi chưa có phê duyệt của Board.
- Việc nhiều bước phải tách thành nhiệm vụ riêng và giao đúng cấp.
- Mỗi agent chỉ chạy một lượt tại một thời điểm để tránh làm trùng việc.

## Phân tầng model AI theo vai trò

Công ty dùng ba công cụ chạy agent (Claude Code, Codex, OpenCode) với năm model. Nguyên tắc: **việc khó, cần ra quyết định thì dùng model mạnh; việc lặp lại, khối lượng lớn thì dùng model rẻ.**

Bảng: Phân bổ model AI theo mức độ công việc
| Mức độ công việc | Vai trò | Model |
|---|---|---|
| Quyết định kiến trúc, review mã | CTO, Tech Lead | Claude Opus 5.5 (mạnh nhất) |
| Chiến lược, kế hoạch, tài liệu | CEO, CPO, PM, BA, CMO | Codex gpt-6.1-sol |
| Thiết kế và làm giao diện | Designer, Frontend Dev 1–2 | Claude Sonnet 5.5 |
| Lập trình backend, vận hành, quản lý QA | Backend Dev 1–2, DevOps, QA Lead | DeepSeek v4 pro |
| Việc lặp lại, khối lượng lớn | Tester, SEO, Social, Content | DeepSeek v4.1 flash (rẻ nhất) |

Model đắt nhất chỉ phục vụ 2 trên 21 agent. Số liệu thực tế xác nhận cách làm này: Claude chỉ chiếm 117 trên 855 lượt gọi AI (khoảng 14%), còn model rẻ nhất sinh khoảng 40% tổng lượng nội dung đầu ra của cả công ty.

# Cách công ty vận hành

## Vòng làm việc của một agent

Cứ 5 phút Paperclip đánh thức mỗi agent một lần. Mỗi lượt, agent:

1. Đọc nhiệm vụ được giao và bình luận mới.
2. Nhận một nhiệm vụ, chuyển sang "đang làm".
3. Làm việc: viết tài liệu, lập trình, kiểm thử…
4. Ghi kết quả và bằng chứng vào bình luận, chuyển sang "chờ duyệt" hoặc "hoàn thành"; vướng thì chuyển "bị chặn" và nêu rõ cần ai gỡ.
5. Việc còn dở thì viết ghi chú bàn giao (handoff) để lượt sau làm tiếp.

![Danh sách nhiệm vụ của công ty](img/tasks.png)

## Phối hợp và phê duyệt

Các agent phối hợp hoàn toàn qua nhiệm vụ và bình luận. Ví dụ trong dự án demo: CEO tạo nhiệm vụ gốc và giao cho CPO, CTO, QA Lead, CMO; CPO giao tiếp cho BA, PM, Designer; QA Lead mở 6 lỗi và báo CEO "chưa nên phát hành"; CEO điều phối CTO sửa, Tech Lead chia việc cho Backend và Frontend, QA kiểm lại rồi đóng lỗi.

Board không làm thay agent mà chỉ duyệt quyết định quan trọng: độ tuổi tối thiểu của người dùng, con số món ăn được công bố, gói bài đăng mạng xã hội, việc triển khai lên máy chủ. Đợt thử nghiệm có 10 phê duyệt. Board cũng chủ động chỉnh hướng, ví dụ yêu cầu "chỉ làm MVP" khi phạm vi bắt đầu phình ra.

# Các tính năng nhóm phát triển thêm trên Paperclip

## Văn phòng 3D (digital twin)

Bảng điều khiển của Paperclip là các danh sách và bảng biểu, khó thấy ngay "công ty đang làm gì". Nhóm xây một văn phòng 3D chạy trên trình duyệt, đọc dữ liệu trực tiếp từ Paperclip:

- **Phòng ban là các khu vực, agent là nhân vật:** agent đang làm việc ngồi tại bàn của phòng mình, agent đang nghỉ ở khu nghỉ hoặc cafeteria, agent bị chặn được đánh dấu riêng.
- **Số liệu trực tiếp:** tổng số agent, số đang chạy, bị chặn, đang nghỉ và số nhiệm vụ mở, cập nhật vài giây một lần.
- **Luồng trao đổi giữa agent:** bình luận mới trên các nhiệm vụ hiện thành khung chat bên cạnh văn phòng.
- **Giao việc bằng kéo thả:** kéo một nhiệm vụ lên một agent để giao việc, hoặc tạo nhiệm vụ mới ngay trong văn phòng.
- **Trình chiếu:** đồng hồ ngày/đêm, tour camera tự động, nhiều góc nhìn.

Văn phòng 3D chỉ được phép ghi bốn loại thao tác (tạo nhiệm vụ, sửa nhiệm vụ, bình luận, đánh thức agent), chỉ nhận yêu cầu từ chính máy cục bộ, có chế độ chỉ đọc và mọi thao tác ghi đều được ghi log.

![Văn phòng 3D của QLDA Agent Co.](img/sim3d.png)

## Chatbot Telegram giữa Board và CEO

Board không phải lúc nào cũng ngồi trước máy tính, nên nhóm làm chatbot Telegram để điều hành công ty từ điện thoại:

- **Hỏi đáp trực tiếp với CEO:** mỗi tin nhắn của Board thành một bình luận trên nhiệm vụ riêng của CEO, nên cuộc trao đổi vẫn lưu trong Paperclip. CEO kiểm tra tình hình thật rồi trả lời ngược về Telegram; việc nhiều bước được CEO tách thành nhiệm vụ cho phòng ban phù hợp.
- **Ra lệnh nhanh:** bật lại hoặc tạm dừng một agent bằng lệnh `/bat`, `/tat` kèm tên agent.
- **Thông báo định kỳ:** 5 phút một lần, báo cho Board khi có nhiệm vụ bị chặn hoặc chờ xem xét, agent gặp lỗi, hoặc việc chờ Board phê duyệt.

Hình 5 là một lần trao đổi thật ngày 05/11/2026. Board hỏi tình hình agent làm video; CEO trả lời trong nhiệm vụ QLD-61: trạng thái agent Sản xuất video, tư liệu đã có (9 đoạn giọng đọc, 42 ảnh chụp màn hình, clip văn phòng 3D, nhạc nền), phần chưa xong và bước tiếp theo. CEO nói rõ mình mới kiểm tra file có tồn tại, chưa xem hết nội dung, nên chưa kết luận video đã đạt.

![Board hỏi CEO về tiến độ làm video qua chatbot Telegram](img/telegram.png)

## Plugin đồng bộ nhiệm vụ với Plane và Jira

Nhiều nhóm vẫn quản lý dự án trên Plane hoặc Jira. Nhóm viết plugin "Plane & Jira Sync" cài trực tiếp vào Paperclip, đồng bộ **hai chiều** nhiệm vụ của một project Paperclip với một project Plane và một project Jira. Paperclip đóng vai trò trung tâm: nhiệm vụ tạo trên Plane đi vào Paperclip, rồi từ Paperclip sang Jira, và ngược lại.

Bảng: Phạm vi đồng bộ của plugin
| Nội dung | Đồng bộ |
|---|---|
| Tạo nhiệm vụ | Hai chiều; mỗi bên ghi nhớ nhiệm vụ tương ứng ở bên kia |
| Tiêu đề, mô tả, độ ưu tiên | Hai chiều |
| Trạng thái | Hai chiều, ghép theo nhóm trạng thái của từng công cụ |
| Bình luận | Hai chiều, có nhãn nguồn "[Từ Plane]", "[Từ Jira]", "[Từ Paperclip]" |
| Người phụ trách | Không đồng bộ: bên Paperclip là agent, bên Plane/Jira là người thật |

Cách hoạt động:

- **Paperclip → Plane/Jira:** plugin nhận sự kiện khi nhiệm vụ được tạo, sửa hoặc có bình luận mới, rồi đẩy sang ngay.
- **Plane/Jira → Paperclip:** Paperclip chạy trên máy cục bộ nên Plane/Jira không gọi ngược về được; plugin tự quét mỗi phút.
- **Chống lặp và xung đột:** plugin ghi nhớ giá trị lần đồng bộ trước của từng bên để biết bên nào vừa sửa; hai bên cùng sửa một trường thì bản của Paperclip được giữ. Bình luận do plugin tạo không bị gửi vòng lại.
- **Bảo mật:** khóa API của Plane và Jira lưu trong mục Secrets của Paperclip, plugin chỉ đọc lúc cần.

Plugin được kiểm thử ngày 19/11/2026 trên các project thử "Sync Test" (Paperclip), "SYNC" (Plane) và "SYNC" (Jira), không đụng tới dữ liệu thật. Ngoài 6 bài kiểm thử tự động, nhóm chạy các kịch bản sau trên dịch vụ thật:

Bảng: Kết quả kiểm thử đồng bộ trên Plane và Jira thật
| Kịch bản | Plane | Jira |
|---|---|---|
| Tạo nhiệm vụ trên Paperclip | Xuất hiện trên Plane, đúng tiêu đề, mô tả, độ ưu tiên | Xuất hiện trên Jira, tự chuyển sang đúng trạng thái "Done" |
| Tạo nhiệm vụ trên Plane/Jira | Được nhập vào Paperclip | Được nhập về |
| Đổi trạng thái trên Paperclip | Plane cập nhật sau khoảng 3 giây | Jira chuyển trạng thái đúng ("Selected for Development") |
| Đổi tên, độ ưu tiên trên Plane/Jira | Paperclip cập nhật dưới 1 phút | Cập nhật đúng tên và độ ưu tiên |
| Đổi tên trên Paperclip | Plane cập nhật | Jira cập nhật |
| Bình luận ở mỗi bên | Sang bên kia đúng một lần, có nhãn nguồn | Sang bên kia đúng một lần, có nhãn nguồn |

Kiểm thử ba bên với plugin chạy trong Paperclip: một issue tạo trên Jira xuất hiện trên Paperclip sau 47 giây và trên Plane sau 53 giây. Khi Board chuyển nhiệm vụ đó sang "hoàn thành" và bình luận trên Paperclip, cả Jira và Plane đều chuyển sang Done và nhận bình luận "[Từ Paperclip]". Các lượt quét sau không phát sinh thay đổi hay bản trùng nào.

![Nhiệm vụ trên Plane sau khi đồng bộ: một tạo từ Paperclip, một tạo trên Plane rồi đổi tên](img/sync-plane.png)

![Bảng Kanban Jira sau khi đồng bộ: trạng thái được chuyển theo Paperclip](img/sync-jira.png)

Khi chạy thật, nhóm gặp và xử lý ngay trong plugin các vấn đề sau:

- Paperclip bắt buộc nhiệm vụ "đang làm" phải có agent phụ trách; vì người phụ trách không đồng bộ, plugin bỏ qua riêng trạng thái này khi kéo từ Plane/Jira về và vẫn đồng bộ các trường khác.
- Jira cập nhật kết quả tìm kiếm chậm vài giây; plugin ghép nhiệm vụ theo mã định danh nên không tạo trùng, lượt quét sau tự bắt kịp.
- Lượt quét định kỳ của Paperclip chạy ngoài phạm vi công ty nên không được đọc khóa bí mật; plugin cho lượt quét gọi lại thao tác "đồng bộ ngay" của chính nó, vốn chạy trong phạm vi công ty.
- Hàm gọi mạng của Paperclip lỗi với phản hồi rỗng (mã 204) mà Jira trả về khi chuyển trạng thái. Lỗi này làm một issue Jira đã tạo bị mất liên kết và sinh bản trùng. Nhóm chuyển lệnh gọi Jira sang hàm gọi mạng của Node, sửa plugin để luôn ghi liên kết ngay khi đã tạo được issue, thêm bài kiểm thử cho tình huống này và đánh dấu bản trùng.

## Skill và video do agent tự sản xuất

Các agent được trang bị hơn 50 skill: lập kế hoạch và chia nhiệm vụ, quy trình pull request, nghiệm thu QA, điều khiển trình duyệt để kiểm thử, dựng phim bằng Remotion và HyperFrames, lồng tiếng AI bằng ElevenLabs.

Nhờ bộ skill video, phòng marketing tự sản xuất phim giới thiệu công ty: Biên kịch video viết kịch bản → CMO duyệt → Sản xuất video dựng phim, lồng tiếng, gắn phụ đề → CMO xem bản nháp và trình Board. Bản thứ ba dài khoảng 2 phút 25 giây; khi Board yêu cầu sửa một đoạn, agent chỉ dựng lại đoạn đó.

![Ảnh bìa video giới thiệu Paperclip do agent sản xuất](img/video-v3.jpg)

# Kiểm chứng qua dự án demo NutriTrack

Board giao cho công ty đúng một câu: "làm một web quản lý dinh dưỡng cá nhân, yêu cầu đẹp, dễ sử dụng, đầy đủ tính năng; hãy phân cho các phòng ban/agent phù hợp". Toàn bộ phần còn lại do agent tự làm, trong hai ngày 04–05/11/2026.

Bảng: Sản phẩm từng phòng ban làm ra
| Phòng ban | Sản phẩm |
|---|---|
| Sản phẩm | Tài liệu yêu cầu (persona, user story, tiêu chí nghiệm thu), backlog MoSCoW, đề xuất nguồn dữ liệu món Việt |
| Thiết kế | Hệ thống giao diện, wireframe, 9 màn hình mẫu cho điện thoại và máy tính |
| Kỹ thuật | Ứng dụng MVP, dữ liệu hơn 200 món Việt, môi trường chạy thử, các bản sửa lỗi |
| QA | Kiểm thử chức năng, giao diện, đa trình duyệt; 6 lỗi được phát hiện và đóng |
| Marketing | Kiểm tra SEO, nội dung landing/blog/email, 12 bài đăng mạng xã hội, lịch đăng |

![Màn hình tổng quan NutriTrack do agent thiết kế](img/nutritrack-dashboard.png)

Bảng: Số liệu hoạt động của công ty trong đợt thử nghiệm
| Chỉ số | Giá trị |
|---|---|
| Nhiệm vụ được tạo | 69 |
| Hoàn thành | 48 (70%) |
| Huỷ do trùng hoặc thu hẹp phạm vi | 11 |
| Lượt chạy thành công của agent | 790 |
| Bình luận trao đổi | 262 |
| Tài liệu được tạo | 103 |
| Phê duyệt của Board | 10 |

Kiểm tra chéo hoạt động thật: QA Lead từ chối phát hành bản đầu tiên vì 6 lỗi (4 lỗi mức cao); phòng marketing tự lập sổ đối chiếu để không đăng con số chưa kiểm chứng và đưa mâu thuẫn số liệu lên CPO, Board quyết định.

# Khó khăn và bài học

Bảng: Khó khăn đã gặp và cách xử lý
| Khó khăn | Cách xử lý, bài học |
|---|---|
| Hết hạn mức của nhà cung cấp AI (Codex, Claude giới hạn 5 giờ, OpenCode giới hạn tuần) | Rải agent qua nhiều nhà cung cấp, giữ model đắt cho ít vai trò |
| Chức năng dừng theo ngân sách tạm dừng nhầm cả 19 agent, do gói thuê bao không ghi nhận chi phí | Tắt dừng cứng, chỉ giữ cảnh báo ở 80% ngân sách |
| CEO và CTO kẹt ở trạng thái "đang tạm dừng" sau một lần lỗi hạn mức | Sao lưu dữ liệu rồi gỡ thủ công; luôn sao lưu trước khi can thiệp |
| Từ 06/11 máy chủ không tìm thấy công cụ Codex, khoảng 35.600 lượt chạy lỗi trong gần hai tuần mà không ai biết | Cần cảnh báo khi agent lỗi liên tục, thay vì thử lại vô hạn |
| Nhiệm vụ bị tạo trùng, các phòng ban làm quá kỹ | Mỗi agent chạy một lượt một lúc; Board đặt phạm vi rõ từ đầu |

# Đánh giá và hướng phát triển

## Kết quả đạt được

- Dựng được công ty 21 agent trên Paperclip, có cơ cấu, quy tắc quản trị, phê duyệt và phân tầng model rõ ràng.
- Từ một câu yêu cầu, công ty tự chia thành 69 nhiệm vụ và hoàn thành 48 trong hai ngày, các phòng ban làm song song và kiểm tra chéo lẫn nhau.
- Mở rộng Paperclip bằng ba thành phần tự phát triển: văn phòng 3D, chatbot Telegram, plugin đồng bộ Plane và Jira.

## Hạn chế

- Phụ thuộc hạn mức của nhà cung cấp AI; hết hạn mức thì phòng ban liên quan dừng.
- Paperclip chưa tự báo động khi agent lỗi lặp lại kéo dài.
- Plugin đồng bộ chưa xử lý xoá nhiệm vụ và không đồng bộ người phụ trách; lượt quét định kỳ đang dựa vào chế độ chạy cục bộ không cần đăng nhập.
- Quyết định quan trọng vẫn cần con người kiểm tra.

## Hướng phát triển

- Cảnh báo qua Telegram và tự tạm dừng agent khi lỗi lặp lại.
- Đồng bộ thêm xoá nhiệm vụ, nhãn và người phụ trách (ghép agent với thành viên thật).
- Áp dụng công ty agent cho các dự án thật khác ngoài bản demo.

# Kết luận {-}

Nhóm đã dùng nền tảng mã nguồn mở Paperclip để vận hành 21 agent AI như một công ty thật: có phòng ban, cấp bậc, quy trình giao việc, kiểm tra chéo và Board phê duyệt. Trên nền đó, nhóm tự phát triển văn phòng 3D để quan sát công ty theo thời gian thực, chatbot Telegram để điều hành từ điện thoại, và plugin đồng bộ hai chiều với Plane và Jira. Dự án demo NutriTrack cho thấy công ty agent tự đi được từ một câu yêu cầu đến tài liệu, thiết kế, sản phẩm, kiểm thử và kế hoạch ra mắt, trong khi người dùng chỉ ra quyết định ở những điểm quan trọng. Việc cần làm tiếp là tăng khả năng tự giám sát của hệ thống để công ty chạy ổn định trong dự án thật.

# Tài liệu tham khảo

- Paperclip. (2026). *Paperclip: Open-source orchestration for AI agent companies* [Phần mềm]. https://github.com/paperclipai/paperclip
- Plane. (2026). *Plane API reference*. https://developers.plane.so
- Atlassian. (2026). *Jira Cloud platform REST API v3*. https://developer.atlassian.com/cloud/jira/platform/rest/v3
- Remotion. (2026). *Remotion documentation*. https://www.remotion.dev/docs
