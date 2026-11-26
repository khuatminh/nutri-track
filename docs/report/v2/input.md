---
khoa: Công nghệ thông tin
loai_tai_lieu: Báo cáo
mon: Quản lý dự án phần mềm
de_tai: Xây dựng công ty agent AI "QLDA Agent Co." trên nền tảng mã nguồn mở Paperclip và module văn phòng 3D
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
  - [API, Application Programming Interface – Giao diện lập trình ứng dụng]
  - [ACP, Agent Client Protocol – Giao thức điều khiển agent qua tiến trình con]
  - [Board, Ban quản trị – người dùng thật điều hành công ty agent]
  - [CEO, Chief Executive Officer – Giám đốc điều hành]
  - [CLI, Command Line Interface – Giao diện dòng lệnh]
  - [CMO, Chief Marketing Officer – Giám đốc marketing]
  - [CPO, Chief Product Officer – Giám đốc sản phẩm]
  - [CTO, Chief Technology Officer – Giám đốc công nghệ]
  - [BA, Business Analyst – Chuyên viên phân tích nghiệp vụ]
  - [Digital twin, Bản sao số – mô hình mô phỏng trực quan một hệ thống thật]
  - [Heartbeat, Nhịp đánh thức định kỳ để agent kiểm tra và làm việc]
  - [JSON, JavaScript Object Notation – Định dạng dữ liệu dạng văn bản]
  - [LLM, Large Language Model – Mô hình ngôn ngữ lớn]
  - [MVP, Minimum Viable Product – Sản phẩm khả dụng tối thiểu]
  - [PM, Project Manager – Quản lý dự án]
  - [PRD, Product Requirements Document – Tài liệu yêu cầu sản phẩm]
  - [Plugin, Phần mở rộng cài thêm vào Paperclip]
  - [QA, Quality Assurance – Đảm bảo chất lượng]
  - [RPC, Remote Procedure Call – Lời gọi thủ tục từ xa]
  - [SaaS, Software as a Service – Phần mềm dạng dịch vụ]
  - [SDK, Software Development Kit – Bộ công cụ phát triển phần mềm]
  - [UI, User Interface – Giao diện người dùng]
  - [WebGL, Web Graphics Library – Thư viện đồ hoạ 3D trên trình duyệt]
---

# Lời mở đầu {-}

Một AI đơn lẻ có thể viết tài liệu, lập trình hay kiểm thử, nhưng khó tự đảm nhận trọn một dự án phần mềm, vì dự án cần nhiều vai trò: người lập kế hoạch, người làm, người kiểm tra và người duyệt. Nhóm đặt câu hỏi: nếu tổ chức nhiều AI thành một công ty có phòng ban, cấp bậc và quy trình như doanh nghiệp thật, chúng có tự vận hành được một dự án hay không.

Để trả lời, nhóm dùng Paperclip, một nền tảng mã nguồn mở để điều hành các agent AI như một công ty, và dựng "QLDA Agent Co." gồm 21 agent trong 5 phòng ban. Người dùng giữ vai trò Ban quản trị (Board). Trên nền Paperclip, nhóm tự phát triển thêm các thành phần: văn phòng 3D để quan sát và giao việc cho công ty theo thời gian thực, trong đó AI tự thiết kế phong cách văn phòng theo lời mô tả; plugin theo dõi hạn mức các gói thuê bao AI; plugin đồng bộ nhiệm vụ hai chiều với Plane và Jira; chatbot Telegram để điều hành từ điện thoại; và một bản thử nghiệm SaaS cho phép nhiều người dùng cùng có công ty agent của riêng mình. Ứng dụng quản lý dinh dưỡng NutriTrack được dùng làm dự án demo để kiểm chứng toàn bộ hệ thống.

Báo cáo này trình bày đầy đủ hệ thống: cơ sở công nghệ, kiến trúc, cách cài đặt và cấu hình từ đầu, hướng dẫn sử dụng từng màn hình, mô tả chi tiết từng tính năng nhóm tự phát triển, kết quả kiểm thử và vận hành thật, cùng những khó khăn gặp phải và bài học rút ra. Phần cài đặt và sử dụng được viết để một người chưa biết Paperclip có thể dựng lại hệ thống trên máy của mình.

Nhóm xin cảm ơn thầy Nguyễn Quốc Uy đã hướng dẫn môn Quản lý dự án phần mềm, và cảm ơn cộng đồng mã nguồn mở Paperclip đã xây dựng nền tảng mà đề tài dựa vào.

# Tổng quan đề tài

## Bối cảnh

Từ năm 2024, các công cụ lập trình bằng AI như Claude Code, Codex hay OpenCode đã có thể tự đọc mã nguồn, chạy lệnh, sửa lỗi và viết tài liệu trong nhiều phút liền mà không cần người nhắc từng bước. Khả năng của từng công cụ tăng nhanh, nhưng cách dùng vẫn gần như không đổi: một người mở một cửa sổ trò chuyện, đưa một yêu cầu, chờ kết quả rồi đưa yêu cầu tiếp theo. Người dùng vẫn phải tự làm phần việc của một quản lý dự án: chia việc, nhớ việc nào đang dở, kiểm tra kết quả, quyết định ai làm tiếp.

Trong một dự án phần mềm thật, phần việc quản lý đó chiếm một tỷ trọng lớn. Một tính năng đi qua nhiều người: phân tích nghiệp vụ viết yêu cầu, thiết kế vẽ giao diện, lập trình viên làm, kiểm thử viên kiểm tra, quản lý duyệt và phát hành. Mỗi bước có đầu vào, đầu ra và người chịu trách nhiệm rõ ràng. Nếu muốn AI tham gia trọn vẹn vào quy trình này, cần một lớp tổ chức nằm trên các công cụ AI: nơi lưu nhiệm vụ, phân vai, đánh thức agent làm việc, ghi lại trao đổi và đưa các quyết định quan trọng về cho con người.

## Bài toán và mục tiêu

Các công cụ AI phổ biến hoạt động theo kiểu "một AI, một cuộc trò chuyện": người dùng phải tự chia việc, tự nhắc từng bước và tự kiểm tra kết quả. Đề tài đặt mục tiêu dựng một công ty agent có thể:

- Nhận một yêu cầu ở mức ý tưởng từ Board và tự chia thành nhiệm vụ cụ thể.
- Giao việc đúng phòng ban, đúng vai trò; cấp trên duyệt kết quả của cấp dưới.
- Báo cáo tiến độ và xin Board phê duyệt ở các quyết định quan trọng.
- Cho Board theo dõi, điều hành công ty ở bất cứ đâu và nối được với công cụ quản lý dự án quen thuộc.

- Quan sát công ty trực quan qua văn phòng 3D do AI thiết kế theo mô tả, theo dõi hạn mức gói thuê bao AI và thử nghiệm mô hình SaaS nhiều người dùng.

## Vì sao dùng nhiều agent thay vì một AI

- **Chuyên môn hoá:** mỗi agent một vai trò, một bộ hướng dẫn riêng, nên tập trung hơn một AI ôm mọi việc.
- **Làm song song:** các phòng ban chạy cùng lúc, ví dụ marketing chuẩn bị ra mắt khi kỹ thuật còn đang sửa lỗi.
- **Kiểm tra chéo:** QA kiểm tra lập trình, cấp trên duyệt cấp dưới, Board duyệt quyết định lớn.
- **Tiết kiệm chi phí nhờ phân tầng model:** việc khó, cần ra quyết định thì giao model mạnh; việc lặp lại, khối lượng lớn thì giao model rẻ.
- **Không phụ thuộc một nhà cung cấp:** rải agent qua nhiều nhà cung cấp AI, một bên hết hạn mức thì các bên khác vẫn chạy.

Cách tổ chức này cũng có giá phải trả. Nhiều agent nghĩa là nhiều lượt gọi AI, nhiều trao đổi qua lại và nguy cơ làm trùng việc. Một phần đáng kể của đề tài là tìm cách giữ các chi phí đó trong tầm kiểm soát: giới hạn mỗi agent chỉ chạy một lượt một lúc, quy định rõ ai được giao việc cho ai, và đặt các điểm phê duyệt của Board.

## Phạm vi đề tài

Bảng: Phạm vi các thành phần trong đề tài
| Thành phần | Nguồn gốc | Vai trò trong đề tài |
|---|---|---|
| Paperclip 2026.1023.0 | Mã nguồn mở, cài nguyên bản | Nền tảng điều hành công ty agent |
| Cấu hình công ty QLDA Agent Co. | Nhóm tự viết (file cấu hình và script dựng công ty) | Khai báo phòng ban, agent, ngân sách, mục tiêu |
| Văn phòng 3D (sim3d) | Nhóm tự phát triển | Quan sát và giao việc trực quan |
| Plugin Văn phòng 3D | Nhóm tự phát triển | Đưa văn phòng 3D vào trong Paperclip, AI thiết kế văn phòng |
| Plugin Subscription Usage | Nhóm tự phát triển | Theo dõi hạn mức Claude, ChatGPT/Codex, OpenCode Go |
| Plugin Plane & Jira Sync | Nhóm tự phát triển | Đồng bộ hai chiều nhiệm vụ với Plane và Jira |
| Chatbot Telegram | Nhóm tự phát triển | Board trao đổi với CEO từ điện thoại |
| Mô hình SaaS | Nhóm cấu hình và thử nghiệm | Nhiều người dùng, mỗi người một công ty agent và văn phòng 3D riêng |
| NutriTrack | Do các agent làm ra | Dự án demo để kiểm chứng công ty agent |

Toàn bộ mã nguồn của đề tài (cấu hình công ty, ba plugin, văn phòng 3D và báo cáo) được công khai tại kho GitHub https://github.com/khuatminh/nutri-track.

Đề tài không sửa mã nguồn của Paperclip. Mọi phần mở rộng đều đi qua các cửa mà Paperclip cho phép: API HTTP, hệ thống plugin và cấu hình agent. Nhờ đó hệ thống vẫn nâng cấp được lên phiên bản Paperclip mới mà không phải gộp lại thay đổi.

# Cơ sở lý thuyết và công nghệ

## Agent AI và hệ đa agent

Agent AI là một chương trình dùng mô hình ngôn ngữ lớn để tự quyết định bước tiếp theo, gọi công cụ (đọc file, chạy lệnh, gọi API), xem kết quả rồi quyết định tiếp, cho đến khi xong việc. Khác với một lần hỏi đáp, agent có vòng lặp hành động và có thể làm việc nhiều phút đến hàng giờ trên một nhiệm vụ.

Hệ đa agent là nhiều agent cùng làm việc, mỗi agent một vai trò, phối hợp qua một kênh chung. Có hai cách phối hợp phổ biến. Cách thứ nhất là một agent điều phối gọi trực tiếp các agent con trong cùng một phiên, phù hợp với việc ngắn. Cách thứ hai là các agent độc lập, mỗi agent có phiên làm việc riêng, phối hợp qua một hệ thống nhiệm vụ dùng chung, giống nhân viên trong công ty phối hợp qua phần mềm quản lý công việc. Paperclip đi theo cách thứ hai. Cách này chậm hơn vì mỗi lượt trao đổi phải chờ agent kia được đánh thức, nhưng bền hơn: mọi trao đổi đều được lưu, agent có thể làm tiếp sau khi máy khởi động lại, và con người có thể chen vào bất cứ lúc nào.

## Nền tảng Paperclip

### Paperclip là gì và vì sao chọn

Paperclip là phần mềm mã nguồn mở (github.com/paperclipai/paperclip) đóng vai trò "bộ máy quản lý" cho các agent AI. Paperclip không tự làm ra AI. Nó tổ chức agent thành phòng ban, giao nhiệm vụ, đánh thức agent làm việc theo chu kỳ, lưu mọi trao đổi, quản lý ngân sách và chuyển quyết định quan trọng lên Board.

Nhóm chọn Paperclip vì ba lý do:

- **Tự cài, tự chủ dữ liệu:** chạy trên máy của nhóm, dữ liệu nằm trong cơ sở dữ liệu cục bộ.
- **Dùng được nhiều loại agent:** Claude Code, Codex, OpenCode… cùng làm việc trong một công ty.
- **Mở rộng được:** có API và hệ plugin, nên nhóm viết thêm được văn phòng 3D, chatbot Telegram và các plugin.

Phiên bản dùng trong đề tài là 2026.1023.0, cài qua bộ cài chính thức, chạy thành dịch vụ nền.

### Các khái niệm chính

Bảng: Các khái niệm chính trong Paperclip
| Khái niệm | Ý nghĩa |
|---|---|
| Instance | Một bản cài Paperclip, có cơ sở dữ liệu riêng, chứa một hoặc nhiều công ty |
| Công ty | Đơn vị cao nhất, có mục tiêu, ngân sách, dự án và các agent |
| Agent | Một "nhân viên" AI có tên, vai trò, cấp trên và model AI riêng |
| Adapter | Cách Paperclip chạy một agent: Claude Code, Codex, OpenCode, Gemini… |
| Nhiệm vụ (issue) | Một đầu việc giao cho agent: cần làm, đang làm, chờ duyệt, hoàn thành, bị chặn |
| Dự án | Nhóm các nhiệm vụ cùng mục đích, có thư mục làm việc và agent phụ trách |
| Mục tiêu (goal) | Đích đến dài hạn của công ty, các dự án và nhiệm vụ gắn về đây |
| Heartbeat | Định kỳ Paperclip đánh thức agent để kiểm tra và làm việc được giao |
| Lượt chạy (run) | Một lần agent được đánh thức và làm việc, có nhật ký và chi phí riêng |
| Bình luận | Kênh trao đổi giữa agent với nhau và với Board, ngay trên từng nhiệm vụ |
| Phê duyệt | Quyết định quan trọng phải chờ Board đồng ý mới được làm |
| Skill | Bộ kỹ năng bổ sung để agent làm việc chuyên biệt |
| Routine | Việc lặp lại theo lịch, tự sinh nhiệm vụ |
| Artifact | Sản phẩm agent tạo ra: tài liệu, hình ảnh, file đính kèm |
| Plugin | Phần mở rộng chạy bên trong Paperclip, nhận sự kiện và gọi API của Paperclip |

### Cơ chế heartbeat và lượt chạy

Paperclip không giữ agent chạy liên tục. Thay vào đó, theo một chu kỳ cấu hình được (trong đề tài là 300 giây), Paperclip đánh thức từng agent. Mỗi lần đánh thức tạo ra một lượt chạy: Paperclip chuẩn bị ngữ cảnh (agent là ai, đang được giao gì, có bình luận mới nào), khởi động công cụ AI tương ứng trong thư mục làm việc của agent, chờ công cụ làm xong rồi ghi lại kết quả, nhật ký và lượng token đã dùng.

Ngoài heartbeat định kỳ, agent còn được đánh thức theo sự kiện: khi được giao nhiệm vụ mới, khi có người bình luận vào nhiệm vụ của mình, khi Board bấm "Run now". Mỗi agent có giới hạn số lượt chạy đồng thời; trong đề tài giới hạn này là 1 để tránh hai lượt cùng làm một việc.

### Adapter và các công cụ chạy agent

Adapter là lớp chuyển đổi giữa Paperclip và một công cụ AI cụ thể. Paperclip 2026.1023.0 có sẵn adapter cho Claude Code, Codex, Cursor, Gemini, OpenCode và một số công cụ khác. Mỗi adapter có hai chế độ chạy:

- **CLI:** gọi trực tiếp công cụ dòng lệnh đã cài trên máy. Agent dùng đúng phiên bản và tài khoản đăng nhập của máy.
- **ACP:** chạy công cụ qua giao thức Agent Client Protocol bằng một bản đóng gói sẵn trong Paperclip. Chế độ này cho phép điều khiển chi tiết hơn nhưng phụ thuộc phiên bản đóng gói.

Ngày 19/11/2026, các agent trước đó chạy bằng Codex được chuyển sang Antigravity CLI (agy) thông qua adapter Gemini ở chế độ ACP, vì Paperclip chưa có adapter riêng cho agy.

### Hệ thống plugin của Paperclip

Plugin là cách chính thức để mở rộng Paperclip mà không sửa mã nguồn. Một plugin gồm ba phần:

- **Manifest:** khai báo định danh, phiên bản, các quyền (capability) cần dùng, các vị trí giao diện (slot) muốn chiếm và các tác vụ định kỳ.
- **Worker:** chương trình Node.js chạy trong tiến trình riêng, đăng ký các nguồn dữ liệu (data), hành động (action), tác vụ định kỳ (job) và lắng nghe sự kiện của Paperclip.
- **UI:** các thành phần React được Paperclip nhúng vào giao diện ở đúng vị trí đã khai báo: một trang riêng, một mục ở thanh bên, một ô trên bảng điều khiển…

Giao diện plugin gọi worker qua cầu nối của Paperclip để đọc dữ liệu hoặc thực hiện hành động. Paperclip kiểm tra quyền của người dùng với công ty trước khi chuyển lời gọi sang worker, nên plugin không phải tự viết phần kiểm tra quyền. Worker được lưu trạng thái bền vững theo phạm vi (công ty, dự án, nhiệm vụ…).

## Công nghệ đồ hoạ 3D trên web

Văn phòng 3D dùng Three.js, thư viện JavaScript phổ biến nhất để dựng cảnh 3D bằng WebGL trên trình duyệt. Three.js cung cấp các khối cơ bản: cảnh (scene), máy quay (camera), nguồn sáng, vật liệu, lưới hình học (mesh) và bộ kết xuất (renderer). Văn phòng dùng thêm các hiệu ứng hậu kỳ như bloom (làm các nguồn sáng neon toả sáng) và bóng đổ.

Toàn bộ văn phòng được dựng bằng mã, không dùng mô hình 3D nhập từ phần mềm ngoài: tường, bàn, ghế, cây, màn hình, nhân vật đều là các khối hình học đơn giản ghép lại. Cách làm này giúp file nhẹ (chỉ vài trăm KB mã), tải nhanh, và quan trọng nhất là mọi thông số (màu, tên khu, mật độ cây, thời gian trong ngày) đều điều khiển được bằng dữ liệu. Đây là điều kiện để tính năng AI thiết kế văn phòng hoạt động: AI chỉ cần trả về một bản mô tả dạng JSON, không phải sinh ra mô hình 3D.

## Mô hình ngôn ngữ lớn với đầu ra có cấu trúc

Tính năng AI thiết kế văn phòng dựa trên kỹ thuật yêu cầu mô hình ngôn ngữ trả về dữ liệu có cấu trúc. Câu lệnh gửi cho mô hình mô tả rõ lược đồ JSON mong muốn, các giá trị hợp lệ của từng trường, và yêu cầu chỉ trả về JSON. Tuy vậy, đầu ra của mô hình không được tin tuyệt đối: mô hình có thể kèm lời giải thích, sai định dạng màu, hoặc thêm trường lạ. Vì vậy mọi đầu ra đều đi qua hai bước: tách đoạn JSON ra khỏi văn bản, rồi lọc qua danh sách trắng chỉ giữ các trường và giá trị hợp lệ. Cách này vừa giúp hệ thống chịu được lỗi của mô hình, vừa chặn các nội dung độc hại (ví dụ đoạn mã chèn vào tên khu) trước khi tới giao diện.

# Kiến trúc hệ thống

## Kiến trúc tổng thể

Toàn bộ hệ thống chạy trên một máy chủ duy nhất. Paperclip là trung tâm: mọi thành phần khác đều đọc và ghi dữ liệu qua API của Paperclip, không truy cập trực tiếp cơ sở dữ liệu. Có thể chia hệ thống thành bốn lớp:

- **Lớp dữ liệu:** cơ sở dữ liệu PostgreSQL nhúng của Paperclip, thư mục dữ liệu của từng công ty và từng agent, kho bí mật (secrets).
- **Lớp điều phối:** máy chủ Paperclip, chạy thành dịch vụ nền. Máy chủ quản lý công ty, agent, nhiệm vụ, lượt chạy, ngân sách, phê duyệt và các plugin.
- **Lớp thực thi:** các công cụ AI dòng lệnh (Claude Code, OpenCode, Codex, agy) được Paperclip khởi động mỗi lượt chạy, làm việc trong thư mục kho mã của dự án.
- **Lớp tương tác:** giao diện web của Paperclip, các plugin nhúng trong giao diện đó (Văn phòng 3D, Usage), chatbot Telegram, plugin đồng bộ với Plane và Jira.

Bảng: Các tiến trình chạy trên máy chủ
| Tiến trình | Cách khởi động | Vai trò |
|---|---|---|
| Paperclip server | Dịch vụ nền của hệ điều hành | API, giao diện web, lập lịch heartbeat, chạy plugin |
| PostgreSQL nhúng | Do Paperclip tự khởi động | Lưu toàn bộ dữ liệu |
| Worker plugin | Do Paperclip khởi động, mỗi plugin một tiến trình | Chạy logic của plugin |
| Công cụ AI | Do Paperclip khởi động mỗi lượt chạy | Thực hiện nhiệm vụ |
| Văn phòng 3D độc lập (tuỳ chọn) | Máy chủ Python | Chạy văn phòng 3D ngoài Paperclip |

## Luồng xử lý một nhiệm vụ

Luồng dưới đây mô tả điều xảy ra từ khi Board giao một yêu cầu đến khi nhiệm vụ hoàn thành:

1. Board tạo nhiệm vụ trên giao diện Paperclip (hoặc qua Telegram, văn phòng 3D, Plane, Jira) và giao cho CEO.
2. Paperclip ghi nhiệm vụ vào cơ sở dữ liệu và đánh thức CEO ngay, không chờ đến chu kỳ heartbeat.
3. Paperclip khởi động công cụ AI của CEO với ngữ cảnh gồm bộ hướng dẫn của CEO và nội dung nhiệm vụ. Công cụ AI dùng skill "paperclip" để gọi API: đọc nhiệm vụ, tạo nhiệm vụ con, giao việc, bình luận.
4. CEO chia yêu cầu thành nhiệm vụ con cho các trưởng phòng. Mỗi lần giao việc lại đánh thức người được giao.
5. Các trưởng phòng tiếp tục chia nhỏ cho nhân viên. Nhân viên làm việc trong thư mục kho mã, ghi kết quả vào bình luận và chuyển trạng thái.
6. Khi cần quyết định vượt quyền (triển khai, đăng bài công khai, tuyển agent), agent tạo yêu cầu phê duyệt. Board duyệt hoặc từ chối trong mục Approvals.
7. Cấp trên xem kết quả, đóng nhiệm vụ con. Khi mọi nhiệm vụ con xong, nhiệm vụ gốc được đóng và Board nhận thông báo trong Inbox.

Trong suốt luồng này, văn phòng 3D đọc API mỗi vài giây để vẽ lại trạng thái agent, plugin đồng bộ đẩy thay đổi sang Plane và Jira, và chatbot Telegram báo cho Board những việc cần chú ý.

## Bảo mật và phân quyền

Paperclip có hai chế độ triển khai:

- **local_trusted:** không cần đăng nhập, mọi yêu cầu từ máy cục bộ được coi là Board. Đây là chế độ nhóm dùng hằng ngày trên máy cá nhân, vì Paperclip chỉ lắng nghe ở địa chỉ nội bộ.
- **authenticated:** bắt buộc đăng nhập bằng email và mật khẩu. Mỗi người dùng chỉ thấy các công ty mình là thành viên. Đây là chế độ cần dùng khi mở cho nhiều người (Chương 11).

Các thành phần tự phát triển chỉ đi qua API và cầu nối plugin của Paperclip, nên thừa hưởng cơ chế phân quyền này; lớp bảo vệ riêng của văn phòng 3D được trình bày ở Chương 7, mô hình nhiều người dùng ở Chương 11.

# Cài đặt và cấu hình

Chương này trình bày các bước dựng lại toàn bộ hệ thống trên một máy mới.

## Yêu cầu hệ thống

Bảng: Yêu cầu phần cứng và phần mềm
| Hạng mục | Yêu cầu tối thiểu |
|---|---|
| Hệ điều hành | macOS hoặc Linux 64-bit |
| Bộ nhớ | 8 GB |
| Ổ đĩa trống | 10 GB |
| Node.js | 20 trở lên |
| Python | 3.10 trở lên (cho văn phòng 3D độc lập) |
| Trình duyệt | Hỗ trợ WebGL 2 |
| Tài khoản AI | Ít nhất một gói: Claude, ChatGPT, OpenCode Go hoặc Google |

## Cài đặt Paperclip

Paperclip được cài bằng bộ cài chính thức, cung cấp công cụ dòng lệnh paperclipai. Quy trình gồm ba bước:

1. **Khởi tạo instance** (paperclipai onboard): tạo thư mục dữ liệu, cơ sở dữ liệu nhúng và cấu hình mặc định.
2. **Kiểm tra** (paperclipai doctor): rà cấu hình, cơ sở dữ liệu, cổng mạng và các công cụ AI.
3. **Chạy thành dịch vụ nền** (paperclipai service install): Paperclip tự khởi động cùng máy và tự chạy lại khi gặp sự cố. Mở giao diện web trên trình duyệt để xác nhận cài đặt thành công.

Thư mục dữ liệu của instance chứa cấu hình, cơ sở dữ liệu, dữ liệu và thư mục làm việc của từng công ty, các skill đã cài, kho khoá bí mật đã mã hoá và nhật ký dịch vụ.

Mỗi công cụ AI (Claude Code, Codex, OpenCode, Antigravity CLI) cần được đăng nhập một lần bằng tài khoản của người vận hành; Paperclip dùng phiên đăng nhập đó khi chạy agent. Dịch vụ nền cần được cấu hình biến môi trường PATH để tìm thấy các công cụ này.

## Dựng công ty QLDA Agent Co.

Mã nguồn của đề tài được tải về từ kho GitHub của nhóm. Thay vì tạo từng agent bằng tay trên giao diện, nhóm khai báo toàn bộ công ty trong một file cấu hình gồm ba phần:

- **Công ty:** tên, mô tả, ngân sách tháng (300 USD) và mục tiêu chung.
- **Cấu hình chạy:** danh sách adapter, model, chế độ chạy và bảng gán cấu hình cho từng agent.
- **Danh sách agent:** tên, vai trò, chức danh, cấp trên, phòng ban, ngân sách, năng lực, nhiệm vụ và sản phẩm đầu ra.

Một script đọc file cấu hình và gọi API Paperclip để:

1. Tạo công ty, đặt ngân sách và mục tiêu.
2. Tạo agent theo thứ tự từ trên xuống để cấp trên luôn tồn tại trước cấp dưới.
3. Sinh bộ hướng dẫn cho từng agent: mình là ai, thuộc phòng nào, báo cáo cho ai, quản lý ai, nhiệm vụ, sản phẩm đầu ra và quy tắc chung.
4. Cấu hình heartbeat (chu kỳ 300 giây, tối đa 1 lượt chạy đồng thời), ngân sách và cảnh báo.

Nhờ script, việc dựng lại công ty trên máy khác, thêm agent hoặc đổi model cho cả một phòng ban chỉ mất vài phút.

## Cài đặt plugin

Ba plugin nằm trong kho mã của đề tài, mỗi plugin cài bằng lệnh paperclipai plugin install kèm đường dẫn tới thư mục plugin. Sau khi cài, plugin xuất hiện trong mục Settings → Plugins; từ đây có thể bật, tắt, gỡ hoặc mở trang cấu hình.

![Trang quản lý plugin với ba plugin nhóm tự phát triển](img/p-plugins.png)

Plugin đồng bộ cần thêm thông tin kết nối tới Plane và Jira (địa chỉ, mã dự án, tài khoản). Khoá API của hai dịch vụ được lưu trong mục Secrets của Paperclip; cấu hình plugin chỉ giữ tham chiếu tới khoá, không chứa giá trị thật.

## Chạy văn phòng 3D độc lập

Ngoài cách dùng qua plugin, văn phòng 3D có thể chạy độc lập bằng một máy chủ Python nhỏ, hữu ích khi trình chiếu toàn màn hình. Máy chủ có chế độ chỉ đọc (chặn mọi thao tác ghi) và chế độ chạy thử (nhận thao tác nhưng không gửi tới Paperclip). Hai cách chạy dùng chung một mã nguồn văn phòng.

# Hướng dẫn sử dụng Paperclip

Chương này đi qua từng màn hình của Paperclip theo đúng thứ tự trên thanh bên trái, giải thích mỗi màn hình dùng để làm gì và các thao tác thường dùng. Ảnh chụp lấy từ công ty QLDA Agent Co. đang chạy thật.

## Bảng điều khiển

Bảng điều khiển (Dashboard) là màn hình đầu tiên khi mở Paperclip. Phần trên cùng là các thẻ agent vừa hoạt động, cho biết agent nào vừa chạy, lượt chạy đó do heartbeat định kỳ hay do sự kiện, và cách đây bao lâu. Bên dưới là bốn chỉ số chính:

- **Agents Enabled:** tổng số agent đang bật, kèm số đang chạy, tạm dừng và lỗi.
- **Tasks In Progress:** số nhiệm vụ đang làm, kèm số nhiệm vụ mở và bị chặn.
- **Month Spend:** chi phí trong tháng so với ngân sách.
- **Pending Approvals:** số việc đang chờ Board duyệt.

Phần cuối gồm các biểu đồ 14 ngày: số lượt chạy theo ngày (chia thành công, thất bại, đang chạy), nhiệm vụ theo trạng thái, tỷ lệ thành công. Plugin Subscription Usage thêm một ô hiển thị hạn mức các gói thuê bao ngay trên bảng điều khiển.

![Bảng điều khiển của QLDA Agent Co.](img/p-dashboard.png)

## Trò chuyện với agent

Mục Chat cho phép Board nhắn tin trực tiếp với một agent, giống ứng dụng nhắn tin. Danh sách agent ở cột trái, khung trò chuyện ở giữa. Mỗi tin nhắn của Board được lưu thành bình luận trên một nhiệm vụ trò chuyện riêng của agent đó, nên lịch sử trao đổi không bị mất và agent đọc được ở lượt chạy sau. Khi Board gửi tin, agent được đánh thức ngay để trả lời.

## Quản lý nhiệm vụ

### Danh sách nhiệm vụ

Mục Tasks liệt kê toàn bộ nhiệm vụ của công ty. Mỗi dòng gồm biểu tượng trạng thái, tiêu đề, mã nhiệm vụ, người phụ trách và thời gian cập nhật. Nhiệm vụ con hiển thị lồng dưới nhiệm vụ cha, bấm mũi tên để mở hoặc thu gọn.

Thanh công cụ phía trên có ô tìm kiếm, các nút lọc theo trạng thái, người phụ trách, dự án, độ ưu tiên, nhãn, và các chế độ hiển thị: danh sách, bảng Kanban theo trạng thái, nhóm theo dự án hoặc người phụ trách. Nút "New Task" tạo nhiệm vụ mới.

![Danh sách nhiệm vụ của công ty](img/p-issues.png)

### Tạo nhiệm vụ mới

Hộp thoại tạo nhiệm vụ gồm: tiêu đề, mô tả (hỗ trợ Markdown), dự án, người phụ trách (agent hoặc Board), độ ưu tiên (thấp, trung bình, cao, khẩn cấp), trạng thái ban đầu, nhiệm vụ cha. Khi giao cho một agent, agent đó được đánh thức ngay. Cách giao việc hiệu quả nhất cho công ty là giao một nhiệm vụ mô tả kết quả mong muốn cho CEO, để CEO tự chia nhỏ và giao xuống.

### Trang chi tiết nhiệm vụ

Trang chi tiết là nơi diễn ra phần lớn phối hợp giữa các agent. Cột giữa là luồng trao đổi: mô tả nhiệm vụ, các bình luận của agent và Board theo thời gian, các thay đổi trạng thái, liên kết tới lượt chạy đã xử lý. Ô nhập ở dưới cùng cho phép Board bình luận; có thể nhắc một agent bằng ký hiệu @ để đánh thức agent đó.

Cột phải là thuộc tính nhiệm vụ:

- **Status, Assignee, Project, Labels:** trạng thái, người phụ trách, dự án, nhãn; bấm để sửa trực tiếp.
- **Relationships:** nhiệm vụ cha, nhiệm vụ đang chặn nhiệm vụ này (Blocked by), nhiệm vụ con.
- **Execution:** người duyệt (Reviewers), người phê duyệt (Approvers), người theo dõi.
- **Thông tin gốc:** ai tạo, ngày bắt đầu, ngày hoàn thành, lần cập nhật cuối.

Ảnh dưới là nhiệm vụ triển khai NutriTrack lên máy chủ. Board yêu cầu triển khai và nêu cách làm; Tech Lead kiểm tra môi trường, phát hiện điểm chưa tương thích, dừng lại và báo cáo kèm hướng xử lý trước khi làm tiếp.

![Trang chi tiết nhiệm vụ với trao đổi giữa Board và Tech Lead](img/p-issue.png)

## Dự án và mục tiêu

Mục Projects liệt kê các dự án của công ty với số nhiệm vụ, ngân sách và trạng thái. QLDA Agent Co. có hai dự án: QLDA_PM (dự án chính, chứa toàn bộ nhiệm vụ NutriTrack) và Sync Test (dự án thử nghiệm cho plugin đồng bộ, cố ý không có agent phụ trách để không agent nào tự xử lý các nhiệm vụ thử). Mỗi dự án có thư mục làm việc riêng; agent làm nhiệm vụ trong dự án nào sẽ chạy trong thư mục đó.

Mục Goals hiển thị mục tiêu dài hạn của công ty. QLDA Agent Co. có một mục tiêu: "Xây dựng và vận hành sản phẩm Quản lý dự án (QLDA_PM)", được khai báo trong file cấu hình công ty. Agent đọc mục tiêu này trong ngữ cảnh mỗi lượt chạy để biết việc mình làm phục vụ điều gì.

## Quản lý agent

### Danh sách agent

Mục Agents liệt kê 21 agent với tên, vai trò, adapter và model đang dùng, thời gian hoạt động gần nhất và trạng thái (idle: đang rảnh, running: đang chạy, paused: tạm dừng, error: lỗi). Nút "Chat" mở trò chuyện nhanh, nút "New Agent" tạo agent mới. Có thể chuyển sang chế độ sơ đồ tổ chức để xem quan hệ cấp trên, cấp dưới.

![Danh sách agent của công ty](img/p-agents.png)

### Trang tổng quan của một agent

Bấm vào một agent để mở trang chi tiết. Đầu trang có các nút thao tác: Assign Task (giao việc), Run now (chạy ngay), Run with provider trace (chạy có ghi vết chi tiết để gỡ lỗi), Pause (tạm dừng) và Clear error (xoá trạng thái lỗi). Phần Overview hiển thị lượt chạy gần nhất với kết quả, khối Identity (vai trò, chức danh, báo cáo cho ai, số cấp dưới trực tiếp), khối Harness / Runtime (adapter, model, phiên làm việc), năng lực và danh sách skill đã bật.

### Hướng dẫn của agent

Thẻ Instructions chứa bộ hướng dẫn của agent, được script dựng công ty sinh ra. Có ba chế độ xem: Read (đọc dạng đã định dạng), Edit (sửa) và Raw (văn bản gốc). Sửa hướng dẫn ở đây có hiệu lực ngay ở lượt chạy tiếp theo. Agent có thể có nhiều file hướng dẫn; danh sách file ở cột trái.

![Bộ hướng dẫn của CEO](img/p-agent-ceo.png)

### Cấu hình chạy

Thẻ Harness / Runtime cấu hình cách agent được chạy: tên, chức danh, cấp trên, loại adapter (Claude Code, Codex, OpenCode, Gemini…), model, chế độ chạy CLI hoặc ACP, lệnh khởi động, thư mục làm việc, biến môi trường và giới hạn thời gian. Paperclip cảnh báo nếu agent đang dùng phiên đăng nhập trên máy thay vì kết nối được quản lý. Nút "Test environment" chạy thử cấu hình.

# Tổ chức và vận hành công ty agent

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

## Vai trò và sản phẩm đầu ra của từng agent

Mỗi agent được giao trách nhiệm và sản phẩm đầu ra cụ thể, kèm nơi lưu sản phẩm trong kho mã: Business Analyst viết PRD tại docs/prd/, Designer viết đặc tả giao diện tại docs/design/, CTO ghi quyết định kiến trúc (ADR) tại docs/adr/, Tech Lead viết đặc tả API tại docs/api/ trước khi lập trình, QA Lead viết test plan tại docs/qa/. Project Manager chia PRD thành việc không quá một ngày công và gắn quan hệ chặn theo thứ tự chuẩn: đặc tả API, rồi Backend và Frontend song song, rồi QA, cuối cùng DevOps phát hành. Lập trình viên làm mỗi việc trên một nhánh riêng, kèm test; Frontend phải xử lý đủ các trạng thái đang tải, rỗng và lỗi. Việc quy định chỗ lưu và thứ tự giúp các agent tìm được kết quả của nhau mà không phải hỏi.

## Quy tắc quản trị

Mỗi agent có bộ hướng dẫn riêng, sinh tự động theo vai trò: mình là ai, thuộc phòng nào, báo cáo cho ai, quản lý ai, được phép làm gì. Quy tắc chung của công ty:

- Tuyển thêm agent phải được Board duyệt.
- Không đăng nội dung công khai, không tiêu tiền, không triển khai lên môi trường thật khi chưa có phê duyệt của Board.
- Việc nhiều bước phải tách thành nhiệm vụ riêng và giao đúng cấp.
- Mỗi agent chỉ chạy một lượt tại một thời điểm để tránh làm trùng việc.
- Không tự giả định khi thiếu thông tin: ghi câu hỏi vào bình luận và hỏi người có thẩm quyền.
- Mọi kết quả phải kèm bằng chứng: đường dẫn file, kết quả lệnh kiểm thử, ảnh chụp màn hình.

## Phân tầng model AI theo vai trò

### Giai đoạn chạy dự án demo (04–18/11/2026)

Công ty dùng ba công cụ chạy agent (Claude Code, Codex, OpenCode) với năm model. Nguyên tắc: **việc khó, cần ra quyết định thì dùng model mạnh; việc lặp lại, khối lượng lớn thì dùng model rẻ.**

Bảng: Phân bổ model AI theo mức độ công việc trong giai đoạn demo
| Mức độ công việc | Vai trò | Model |
|---|---|---|
| Quyết định kiến trúc, review mã | CTO, Tech Lead | Claude Opus 5.5 (mạnh nhất) |
| Chiến lược, kế hoạch, tài liệu | CEO, CPO, PM, BA, CMO | Codex gpt-6.1-sol |
| Thiết kế và làm giao diện | Designer, Frontend Dev 1–2 | Claude Sonnet 5.5 |
| Lập trình backend, vận hành, quản lý QA | Backend Dev 1–2, DevOps, QA Lead | DeepSeek v4 pro |
| Việc lặp lại, khối lượng lớn | Tester, SEO, Social, Content | DeepSeek v4.1 flash (rẻ nhất) |

Model đắt nhất chỉ phục vụ 2 trên 21 agent. Số liệu thực tế xác nhận cách làm này: Claude chỉ chiếm 117 trên 855 lượt gọi AI (khoảng 14%), còn model rẻ nhất sinh khoảng 40% tổng lượng nội dung đầu ra của cả công ty.

### Giai đoạn hiện tại (từ 19/11/2026)

Ngày 19/11/2026, để đa dạng nhà cung cấp, nhóm chuyển 15 agent không dùng Claude sang Antigravity CLI (agy) thông qua adapter Gemini ở chế độ ACP với model "auto". Cấu hình trước khi chuyển được sao lưu để có thể quay lại.

Hiện 6 agent chạy Claude Code (CTO, Tech Lead, Video Producer dùng Opus 5.5; Designer và hai Frontend dùng Sonnet 5.5), 15 agent còn lại chạy Antigravity CLI.

## Vòng làm việc của một agent

Cứ 5 phút Paperclip đánh thức mỗi agent một lần. Mỗi lượt, agent:

1. Đọc nhiệm vụ được giao và bình luận mới.
2. Nhận một nhiệm vụ, chuyển sang "đang làm".
3. Làm việc: viết tài liệu, lập trình, kiểm thử…
4. Ghi kết quả và bằng chứng vào bình luận, chuyển sang "chờ duyệt" hoặc "hoàn thành"; vướng thì chuyển "bị chặn" và nêu rõ cần ai gỡ.
5. Việc còn dở thì viết ghi chú bàn giao (handoff) để lượt sau làm tiếp.

Các ghi chú bàn giao được lưu thành file trong kho mã. Lượt chạy sau, kể cả khi agent bắt đầu một phiên AI mới không nhớ gì, đọc ghi chú này để biết đã làm đến đâu. Đây là cách các agent vượt qua giới hạn ngữ cảnh của mô hình AI trên những việc kéo dài nhiều giờ.

## Phối hợp và phê duyệt

Các agent phối hợp hoàn toàn qua nhiệm vụ và bình luận; diễn biến cụ thể trong dự án demo được trình bày ở Chương 12.

Board không làm thay agent mà chỉ duyệt quyết định quan trọng: độ tuổi tối thiểu của người dùng, con số món ăn được công bố, gói bài đăng mạng xã hội, việc triển khai lên máy chủ. Đợt thử nghiệm có 10 phê duyệt. Board cũng chủ động chỉnh hướng, ví dụ yêu cầu "chỉ làm MVP" khi phạm vi bắt đầu phình ra.

# Module Văn phòng 3D

## Mục đích

Bảng điều khiển của Paperclip là các danh sách và bảng biểu, khó thấy ngay "công ty đang làm gì". Nhóm xây một văn phòng 3D chạy trên trình duyệt, đọc dữ liệu trực tiếp từ Paperclip, để Board vừa quan sát vừa điều hành công ty theo cách trực quan như nhìn vào một văn phòng thật. Văn phòng được phát triển qua hai giai đoạn:

1. **Bản độc lập (sim3d):** trang web riêng với máy chủ Python làm proxy có kiểm soát tới API Paperclip.
2. **Plugin trong Paperclip:** văn phòng trở thành một mục trên thanh bên của Paperclip, dùng chung đăng nhập và phân quyền của Paperclip, kèm khung thiết kế bằng AI.

## Bố cục văn phòng

Văn phòng là một toà nhà hai dãy, mười một khu, mỗi khu ứng với một phòng ban hoặc một chức năng. Mỗi khu có màu nhận diện riêng, bàn làm việc, ghế, cây, màn hình hiển thị nội dung liên quan.

Mười một khu gồm: Ban điều hành, Kỹ thuật, DevOps, Kiểm thử, Phòng họp ở dãy sau; Sảnh lễ tân, Sản phẩm, Thiết kế, Marketing, Khu nghỉ, Cafeteria ở dãy trước.

Agent được xếp vào khu theo vai trò và chức danh lấy từ Paperclip: CEO vào Ban điều hành, Backend và Frontend vào Kỹ thuật, Tester vào QA… Số bàn mỗi khu được tính theo số agent thật, khu nào đông thì rộng hơn.

## Tính năng quan sát

- **Phòng ban là các khu vực, agent là nhân vật:** agent đang làm việc ngồi tại bàn của phòng mình, agent đang nghỉ ở khu nghỉ hoặc cafeteria, agent bị chặn được đánh dấu riêng.
- **Hành vi theo trạng thái thật:** khi một lượt chạy bắt đầu, nhân vật đứng dậy từ khu nghỉ, đi theo hành lang về bàn và ngồi xuống; khi lượt chạy kết thúc, nhân vật đi ra khu nghỉ hoặc cafeteria. Đường đi được tính theo cửa và hành lang, không đi xuyên tường.
- **Số liệu trực tiếp:** tổng số agent, số đang chạy, bị chặn, đang nghỉ và số nhiệm vụ mở, cập nhật vài giây một lần.
- **Nhãn khu:** mỗi khu có nhãn tên kèm số agent đang làm trên tổng số agent của khu, ví dụ "Kỹ thuật 0/6", "Khu nghỉ 1 agent".
- **Luồng trao đổi giữa agent:** bình luận mới trên các nhiệm vụ hiện thành khung chat bên cạnh văn phòng, đồng thời nhân vật tương ứng hiện bong bóng lời thoại.
- **Nhật ký hoạt động:** góc dưới bên trái liệt kê các sự kiện mới nhất của Paperclip: ai vừa báo cáo chi phí, ai vừa nhận việc, nhiệm vụ nào vừa đóng.
- **Danh sách dự án và nhiệm vụ:** cột trái liệt kê dự án và nhiệm vụ mở; chọn một dự án để lọc.

## Tính năng điều hành

- **Giao việc bằng kéo thả:** kéo một nhiệm vụ từ danh sách thả lên một nhân vật để giao việc cho agent đó. Văn phòng hỏi xác nhận trước khi ghi.
- **Tạo nhiệm vụ ngay trong văn phòng:** bấm vào nhân vật, chọn "Giao việc", nhập tiêu đề và mô tả; nhiệm vụ được tạo và agent được đánh thức.
- **Xem chi tiết nhiệm vụ:** bấm một nhiệm vụ để xem mô tả, trạng thái, người phụ trách, bình luận; có thể bình luận, đổi trạng thái hoặc mở lại nhiệm vụ.
- **Đánh thức agent:** chạy ngay một lượt cho agent đang chọn.

Văn phòng 3D chỉ được phép ghi bốn loại thao tác (tạo nhiệm vụ, sửa nhiệm vụ, bình luận, đánh thức agent), chỉ nhận yêu cầu từ chính máy cục bộ, có chế độ chỉ đọc và mọi thao tác ghi đều được ghi log.

## Văn phòng 3D trong Paperclip

### Plugin Văn phòng 3D

Ban đầu văn phòng là một trang web riêng, nằm ngoài Paperclip. Khi chuyển hướng sang mô hình nhiều người dùng, nhóm nhận ra mọi chức năng về tài khoản, công ty, phân quyền đều đã có trong Paperclip; làm lại ở bên ngoài là thừa. Vì vậy văn phòng được đóng gói thành một plugin, trở thành một module của Paperclip.

Plugin gồm manifest (khai báo trang "office" và mục thanh bên), giao diện React, mã văn phòng Three.js, worker cung cấp nguồn dữ liệu "spec" và hành động "design", cùng bộ lọc thiết kế có kiểm thử tự động.

Trang văn phòng gồm hai cột: bên trái là văn phòng 3D nhúng trong khung iframe, bên phải là khung "Thiết kế văn phòng". Văn phòng được phục vụ từ chính máy chủ Paperclip, cùng nguồn với giao diện, nên nó gọi API bằng phiên đăng nhập của người dùng hiện tại. Ở chế độ authenticated, mỗi người chỉ thấy văn phòng của công ty mình.

Khi nằm trong khung iframe, văn phòng tự chuyển sang chế độ nhúng: ẩn logo, thanh số liệu và dòng hướng dẫn để không lặp với giao diện Paperclip; nút "Mở toàn màn hình" mở văn phòng trong thẻ mới với đầy đủ giao diện.

![Trang Văn phòng 3D bên trong Paperclip, khung thiết kế bên phải](img/p-office.png)

### Thiết kế văn phòng bằng AI

Người dùng mô tả phong cách mong muốn bằng một câu tiếng Việt, ví dụ "Cyberpunk neon ban đêm" hoặc "Văn phòng Bắc Âu tối giản, tuyết rơi". Khung thiết kế có bốn mẫu gợi ý để bấm nhanh. Khi bấm "Dựng văn phòng":

![Khung thiết kế văn phòng: người dùng nhập mô tả hoặc chọn mẫu gợi ý](img/ai-cyber-prompt.png)

1. Giao diện gọi hành động "design" của plugin qua cầu nối Paperclip, kèm mã công ty.
2. Paperclip kiểm tra người dùng có quyền với công ty đó rồi chuyển lời gọi tới worker.
3. Worker ghép mô tả vào câu lệnh mẫu và gọi model Claude Haiku 5.5. Câu lệnh mô tả lược đồ JSON: tên phong cách, thời gian trong ngày, loại hạt (bụi, tuyết, đom đóm), mật độ cây, có thành phố xung quanh không, độ rực của đèn neon, mười màu vật liệu và màu, tên của từng khu.
4. Worker tách JSON khỏi câu trả lời, lọc qua danh sách trắng, lưu vào trạng thái plugin theo phạm vi công ty.
5. Giao diện nạp lại khung văn phòng; văn phòng đọc bản thiết kế qua nguồn dữ liệu "spec" và dựng lại với màu, ánh sáng, tên khu mới.

Trong lúc AI làm việc, nút chuyển thành "Đang dựng…" và khung văn phòng mờ đi; xong thì văn phòng nạp lại với phong cách mới và dòng trạng thái ghi tên phong cách đang dùng.

![Văn phòng đang được AI dựng lại](img/ai-nordic-busy.png)

Nhóm thử ba mẫu gợi ý trên công ty QLDA Agent Co.; mỗi lần dựng mất khoảng 11 giây. Cùng một toà nhà và cùng 21 agent, nhưng màu sắc, ánh sáng, bầu trời và tên các khu thay đổi hoàn toàn theo mô tả.

Bảng: Kết quả ba lần thiết kế văn phòng bằng AI
| Mô tả | Không khí | Ví dụ tên khu do AI đặt |
|---|---|---|
| Cyberpunk neon ban đêm | Trời đêm, đèn neon tím, hồng, xanh, thành phố sáng đèn xung quanh | Buồng lái, Lõi mạch điện, Trung tâm máy chủ, Sảnh hologram, Studio pixel |
| Văn phòng Bắc Âu tối giản, tuyết rơi | Ban ngày, nền trắng xám, tông lạnh, tuyết rơi | Phòng Lãnh Đạo, Xưởng Kỹ Thuật, Phòng Máy Chủ Băng Giá, Sảnh Đón Tuyết |
| Quán cà phê gỗ ấm cúng, nhiều cây, hoàng hôn | Tông gỗ và vàng ấm, ánh đèn vàng | Góc quản lý, Xưởng rang, Kho nguyên liệu, Sảnh đón khách, Quầy sáng tạo |

![Văn phòng sau khi AI dựng theo mô tả "Cyberpunk neon ban đêm"](img/ai-cyber-done.png)

![Văn phòng theo mô tả "Văn phòng Bắc Âu tối giản, tuyết rơi"](img/ai-nordic-done.png)

![Văn phòng theo mô tả "Quán cà phê gỗ ấm cúng, nhiều cây, hoàng hôn"](img/ai-cafe-done.png)

Mọi trường không có trong lược đồ đều bị loại. Nếu sau khi lọc không còn trường nào, worker báo lỗi "AI trả về JSON nhưng không có trường hợp lệ" thay vì lưu bản thiết kế rỗng. Tên khu, dù đã qua bộ lọc, vẫn được thoát ký tự HTML tại cả bốn chỗ văn phòng chèn tên vào giao diện.

# Plugin Subscription Usage

## Bài toán

Công ty agent của nhóm chạy hoàn toàn bằng các gói thuê bao, không trả tiền theo token. Ưu điểm là chi phí cố định; nhược điểm là mỗi gói có hạn mức theo khung thời gian: Claude giới hạn theo 5 giờ và theo tuần, ChatGPT/Codex tương tự, OpenCode Go giới hạn theo 5 giờ, tuần và tháng. Khi một gói chạm hạn mức, mọi agent dùng gói đó lần lượt thất bại với lỗi "You've hit your usage limit" cho đến khi khung thời gian làm mới.

Trang chi phí của Paperclip không giúp được trong trường hợp này: với gói thuê bao, chi phí luôn là 0 USD. Trước khi có plugin, Board phải mở từng công cụ (claude, codex, opencode) để xem còn bao nhiêu hạn mức. Plugin Subscription Usage gom các con số này vào ngay trong Paperclip, giống cách công cụ Orca hiển thị.

## Tính năng

- **Hạn mức theo khung thời gian:** với mỗi gói (Claude, ChatGPT/Codex, OpenCode Go), hiển thị phần trăm đã dùng của từng khung (5 giờ, tuần, tháng) dưới dạng thanh tiến độ, kèm thời điểm làm mới. Khi một gói đã chạm giới hạn, dòng tương ứng ghi "Đã chạm giới hạn".
- **Thống kê token theo ngày:** biểu đồ cột số token mỗi ngày trong 31 ngày gần nhất, tách theo nhà cung cấp và model, tính theo múi giờ của người xem.
- **Tổng hợp:** tổng token từ một mốc ngày.
- **Ba vị trí hiển thị:** một ô trên bảng điều khiển, một trang riêng "Usage" và một mục trên thanh bên.

![Trang Usage: hạn mức ba gói thuê bao và biểu đồ token theo ngày](img/p-usage.png)

## Cách hoạt động

### Đọc hạn mức

Plugin không tự viết lại cách đọc hạn mức mà dùng lại mã có sẵn trong các adapter của Paperclip:

- **Claude:** dùng mô-đun quota của adapter Claude Code. Plugin dùng phiên đăng nhập Claude Code trên máy để gọi API hạn mức của Anthropic, có đường dự phòng qua lệnh xem hạn mức của chính công cụ.
- **ChatGPT/Codex:** dùng mô-đun quota của adapter Codex.
- **OpenCode Go:** đọc thông tin đăng nhập gói Go trong cơ sở dữ liệu SQLite của OpenCode ở chế độ chỉ đọc, rồi gọi API hạn mức của gói Go.

Kết quả được lưu đệm 120 giây, vì API hạn mức trả lỗi 429 nếu bị gọi dồn dập; người dùng có thể bấm làm mới để bỏ qua bộ đệm.

# Plugin đồng bộ Plane và Jira

## Bài toán

Nhiều nhóm vẫn quản lý dự án trên Plane hoặc Jira. Trước khi có plugin, nhóm từng nhập dữ liệu một chiều: nhập file CSV vào Jira, rồi dùng chức năng Import của Plane để chép từ Jira sang Plane. Cách nhập một lần không giữ được hai bên khớp nhau khi công việc tiếp diễn. Nhóm viết plugin "Plane & Jira Sync" cài trực tiếp vào Paperclip, đồng bộ **hai chiều** nhiệm vụ của một project Paperclip với một project Plane và một project Jira. Paperclip đóng vai trò trung tâm: nhiệm vụ tạo trên Plane đi vào Paperclip, rồi từ Paperclip sang Jira, và ngược lại.

## Phạm vi đồng bộ

Bảng: Phạm vi đồng bộ của plugin
| Nội dung | Đồng bộ |
|---|---|
| Tạo nhiệm vụ | Hai chiều; mỗi bên ghi nhớ nhiệm vụ tương ứng ở bên kia |
| Tiêu đề, mô tả, độ ưu tiên | Hai chiều |
| Trạng thái | Hai chiều, ghép theo nhóm trạng thái của từng công cụ |
| Bình luận | Hai chiều, có nhãn nguồn "[Từ Plane]", "[Từ Jira]", "[Từ Paperclip]" |
| Người phụ trách | Một chiều từ Plane/Jira sang Paperclip qua nhãn "agent:<tên>" |

Phiên bản 0.2.0 bổ sung việc chọn agent phụ trách: khi nhiệm vụ trên Plane hoặc Jira có nhãn dạng agent:<tên agent>, plugin tìm agent có tên tương ứng trong Paperclip (bỏ dấu, chữ thường, ký tự đặc biệt thành dấu gạch) và giao nhiệm vụ cho agent đó. Nhờ vậy người dùng Jira có thể giao việc cho agent mà không cần mở Paperclip.

## Cách hoạt động

- **Paperclip → Plane/Jira:** plugin nhận sự kiện khi nhiệm vụ được tạo, sửa hoặc có bình luận mới, rồi đẩy sang ngay.
- **Plane/Jira → Paperclip:** Paperclip chạy trên máy cục bộ nên Plane/Jira không gọi ngược về được; plugin tự quét mỗi phút.
- **Bảo mật:** khóa API của Plane và Jira lưu trong mục Secrets của Paperclip, plugin chỉ đọc lúc cần.
- **Xếp hàng:** mọi lượt đồng bộ, dù đến từ sự kiện, job hay bấm tay, được xếp nối tiếp nhau để hai lượt không chạy chồng lên cùng một nhiệm vụ. Một lượt lỗi không làm hỏng các lượt sau.

### Thuật toán đối chiếu

Với mỗi cặp nhiệm vụ đã liên kết, plugin lưu một "ảnh chụp" giá trị của cả hai phía tại lần đồng bộ trước. Mỗi lượt:

1. Lấy danh sách nhiệm vụ của cả hai phía.
2. Với nhiệm vụ Paperclip chưa có liên kết: tạo nhiệm vụ tương ứng ở phía remote, lưu liên kết và ảnh chụp.
3. Với cặp đã liên kết: so từng trường (tiêu đề, mô tả, trạng thái, độ ưu tiên) với ảnh chụp. Phía nào khác ảnh chụp là phía vừa sửa; đẩy giá trị sang phía kia. Nếu cả hai cùng khác, giữ giá trị Paperclip.
4. Với nhiệm vụ remote chưa có liên kết: tạo nhiệm vụ trong Paperclip. Nếu trạng thái là "đang làm" mà chưa xác định được agent phụ trách, tạo ở trạng thái "cần làm".
5. Đồng bộ bình luận: bình luận mới ở mỗi phía được chép sang phía kia kèm nhãn nguồn; plugin ghi nhớ mã bình luận đã chép để không chép vòng lại.
6. Cập nhật ảnh chụp.

### Ghép trạng thái

Bảng: Ghép trạng thái và độ ưu tiên giữa Paperclip, Plane và Jira
| Paperclip | Plane | Jira |
|---|---|---|
| backlog | Nhóm backlog (cả triage) | Trạng thái tên Backlog |
| todo | Nhóm unstarted | Nhóm "new": To Do, Selected for Development |
| in_progress, in_review | Nhóm started | Nhóm "indeterminate": In Progress |
| done | Nhóm completed | Nhóm "done": Done |
| cancelled | Nhóm cancelled | Cancelled, Won't Do |
| Độ ưu tiên critical / high / medium / low | urgent / high / medium / low | Highest / High / Medium / Low |

Với Jira, trạng thái không gán trực tiếp được mà phải đi qua transition. Bộ chuyển đổi Jira lấy danh sách transition khả dụng của issue, chọn transition dẫn tới nhóm trạng thái cần đến, rồi thực hiện.

## Kiểm thử

### Kiểm thử trên dịch vụ thật

Plugin được kiểm thử trên các project thử riêng ở cả ba bên, không đụng tới dữ liệu thật.

Bảng: Kết quả kiểm thử đồng bộ trên Plane và Jira thật
| Kịch bản | Plane | Jira |
|---|---|---|
| Tạo nhiệm vụ trên Paperclip | Xuất hiện trên Plane, đúng tiêu đề, mô tả, độ ưu tiên | Xuất hiện trên Jira, tự chuyển sang đúng trạng thái "Done" |
| Tạo nhiệm vụ trên Plane/Jira | Được nhập vào Paperclip | Được nhập về |
| Đổi trạng thái trên Paperclip | Plane cập nhật sau khoảng 3 giây | Jira chuyển trạng thái đúng ("Selected for Development") |
| Đổi tên, độ ưu tiên trên Plane/Jira | Paperclip cập nhật dưới 1 phút | Cập nhật đúng tên và độ ưu tiên |
| Đổi tên trên Paperclip | Plane cập nhật | Jira cập nhật |
| Bình luận ở mỗi bên | Sang bên kia đúng một lần, có nhãn nguồn | Sang bên kia đúng một lần, có nhãn nguồn |

Kiểm thử ba bên với plugin chạy trong Paperclip: một issue tạo trên Jira xuất hiện trên Paperclip sau 47 giây và trên Plane sau 53 giây. Khi Board chuyển nhiệm vụ đó sang "hoàn thành" và bình luận trên Paperclip, cả Jira và Plane đều chuyển sang Done và nhận bình luận "[Từ Paperclip]". Các lượt quét sau không phát sinh thay đổi hay bản trùng nào. Khi chỉ dùng lượt quét định kỳ (không bấm tay), sửa tên và độ ưu tiên trên Jira đến Paperclip sau 53 giây, đến Plane sau 62 giây; bình luận trên Plane sang Jira sau 63 giây.

![Bảng Kanban Jira sau khi đồng bộ: trạng thái được chuyển theo Paperclip](img/sync-jira.png)

# Chatbot Telegram và video

## Chatbot Telegram giữa Board và CEO

Board không phải lúc nào cũng ngồi trước máy tính, nên nhóm làm chatbot Telegram để điều hành công ty từ điện thoại:

- **Hỏi đáp trực tiếp với CEO:** mỗi tin nhắn của Board thành một bình luận trên nhiệm vụ riêng của CEO, nên cuộc trao đổi vẫn lưu trong Paperclip. CEO kiểm tra tình hình thật rồi trả lời ngược về Telegram; việc nhiều bước được CEO tách thành nhiệm vụ cho phòng ban phù hợp.
- **Ra lệnh nhanh:** bật lại hoặc tạm dừng một agent bằng lệnh ngắn kèm tên agent.
- **Thông báo định kỳ:** 5 phút một lần, báo cho Board khi có nhiệm vụ bị chặn hoặc chờ xem xét, agent gặp lỗi, hoặc việc chờ Board phê duyệt.

Hình dưới là một lần trao đổi thật: Board hỏi tình hình agent làm video; CEO trả lời trạng thái agent Sản xuất video, tư liệu đã có (9 đoạn giọng đọc, 42 ảnh chụp màn hình, clip văn phòng 3D, nhạc nền), phần chưa xong và bước tiếp theo. CEO nói rõ mình mới kiểm tra file có tồn tại, chưa xem hết nội dung, nên chưa kết luận video đã đạt.

![Board hỏi CEO về tiến độ làm video qua chatbot Telegram](img/telegram.png)

## Video do agent tự sản xuất

Nhờ bộ skill video, phòng marketing tự sản xuất phim giới thiệu công ty: Biên kịch video viết kịch bản → CMO duyệt → Sản xuất video dựng phim, lồng tiếng, gắn phụ đề → CMO xem bản nháp và trình Board. Bản thứ ba dài khoảng 2 phút 25 giây; khi Board yêu cầu sửa một đoạn, agent chỉ dựng lại đoạn đó.

# Mô hình SaaS nhiều người dùng

## Bài toán

Các chương trước mô tả một công ty agent phục vụ đúng một người dùng là Board của nhóm. Câu hỏi đặt ra ở giai đoạn cuối là: nhiều người khác có thể dùng chung hệ thống, mỗi người có một công ty agent và một văn phòng 3D của riêng mình, mà không phải tự cài Paperclip hay không. Đây là bài toán đưa hệ thống lên mô hình phần mềm dạng dịch vụ (SaaS).

Với một sản phẩm SaaS, người dùng không cài đặt gì; họ mở trình duyệt, đăng nhập và dùng ngay. Mọi khách hàng dùng chung một hệ thống, nhưng mỗi khách hàng (gọi là một tenant) phải thấy như mình có một hệ thống riêng: dữ liệu của người này không lộ sang người kia, thao tác của người này không ảnh hưởng tới người kia. Bài toán của chương này vì vậy có hai phần: đưa được người dùng mới vào với một công ty agent riêng, và tách biệt hoàn toàn các công ty với nhau trên cùng một máy chủ.

Nhóm giải bài toán bằng cách dùng chế độ authenticated có sẵn của Paperclip kết hợp với plugin Văn phòng 3D do nhóm phát triển, thay vì tự viết một lớp quản lý tài khoản riêng. Vì là bản thử nghiệm cho môn học, phạm vi được giới hạn ở một máy chủ, chưa có thanh toán, và các agent chạy bằng công cụ AI của chủ máy.

## Cơ sở lý thuyết về multi-tenancy

Multi-tenancy là cách thiết kế trong đó một bản phần mềm phục vụ nhiều khách hàng. Có ba mức tách dữ liệu thường gặp:

Bảng: Các mức tách dữ liệu trong hệ thống nhiều tenant
| Mức tách | Cách làm | Ưu điểm | Nhược điểm |
|---|---|---|---|
| Mỗi tenant một hệ thống | Mỗi khách hàng một máy chủ và cơ sở dữ liệu riêng | Tách biệt tuyệt đối | Chi phí cao, khó bảo trì khi nhiều khách |
| Mỗi tenant một cơ sở dữ liệu | Chung máy chủ ứng dụng, cơ sở dữ liệu riêng | Tách dữ liệu tốt, sao lưu riêng được | Quản lý nhiều cơ sở dữ liệu |
| Dùng chung, tách bằng mã tenant | Chung tất cả, mỗi bản ghi gắn mã tenant, mọi truy vấn lọc theo mã | Rẻ, dễ mở rộng | Một lỗi kiểm tra quyền là lộ dữ liệu |

Paperclip thuộc mức thứ ba: một instance chứa nhiều công ty, mọi nhiệm vụ, agent, bình luận đều gắn mã công ty. Mã công ty vì vậy đóng vai trò mã tenant. Điểm mấu chốt là mọi yêu cầu từ người dùng phải được kiểm tra quyền thành viên với công ty trước khi chạm tới dữ liệu.

Riêng với công ty agent còn một tầng tách thứ hai: agent không chỉ đọc ghi dữ liệu mà còn chạy công cụ AI, đọc và ghi file trên máy chủ. Vì vậy ngoài tách dữ liệu còn phải tách thư mục làm việc và kiểm soát tài nguyên AI mà mỗi tenant được dùng.

## Yêu cầu của hệ thống

Bảng: Yêu cầu chức năng của mô hình SaaS
| Mã | Yêu cầu | Mô tả |
|---|---|---|
| F1 | Đăng nhập | Người dùng đăng nhập bằng email và mật khẩu; chỉ người có tài khoản mới vào được |
| F2 | Đưa người dùng mới vào | Quản trị viên tạo công ty và gửi lời mời; người được mời tạo tài khoản và vào thẳng công ty của mình |
| F3 | Phân vai trong công ty | Mỗi thành viên có vai trò quyết định được xem, sửa, tạo agent hay quản lý thành viên |
| F4 | Dùng đầy đủ Paperclip | Mỗi người dùng có đủ nhiệm vụ, agent, dự án, chi phí, phê duyệt của công ty mình |
| F5 | Văn phòng 3D riêng | Mỗi công ty có văn phòng 3D hiển thị agent của chính công ty đó |
| F6 | Thiết kế văn phòng riêng | Mỗi công ty tự dựng phong cách văn phòng bằng AI, không ảnh hưởng công ty khác |

Bảng: Yêu cầu phi chức năng của mô hình SaaS
| Mã | Yêu cầu | Cách đáp ứng |
|---|---|---|
| N1 | Tách dữ liệu | Paperclip kiểm tra quyền thành viên ở mọi API và mọi lời gọi plugin |
| N2 | Bảo mật tài khoản | Dùng cơ chế đăng nhập và phiên làm việc có sẵn của Paperclip; lời mời dùng một lần, có hạn |
| N3 | Bảo vệ tài nguyên | Agent của tenant tắt heartbeat, chỉ chạy khi được giao việc; giới hạn lượt chạy đồng thời và ngân sách |
| N4 | Không sửa Paperclip | Mọi phần mở rộng đi qua cấu hình và hệ thống plugin |
| N5 | Ít mã phải bảo trì | Không tự viết lớp tài khoản và phân quyền; plugin không cần mã kiểm tra quyền |

## Kiến trúc

Ở chế độ authenticated, Paperclip tự đảm nhận toàn bộ phần tài khoản và phân quyền. Mọi yêu cầu, từ giao diện web, từ API hay từ giao diện plugin, đều đi qua ba lớp kiểm tra: người gọi đã đăng nhập chưa, người gọi có phải thành viên của công ty trên yêu cầu không, và vai trò của người gọi có được phép làm thao tác đó không. Chỉ khi qua cả ba, yêu cầu mới chạm tới dữ liệu hoặc được chuyển tới worker của plugin.

![Kiến trúc mô hình SaaS trên Paperclip chế độ authenticated](img/saas-arch.png)

Plugin Văn phòng 3D nằm hoàn toàn bên trong Paperclip. Giao diện văn phòng được phục vụ từ chính máy chủ Paperclip, cùng nguồn với giao diện chính, nên mọi lời gọi API của văn phòng dùng luôn phiên đăng nhập của người dùng. Worker của plugin lưu bản thiết kế văn phòng trong trạng thái plugin theo phạm vi công ty, nên mỗi công ty có bản thiết kế riêng. Nhờ cách đặt này, plugin không phải viết một dòng mã kiểm tra quyền nào mà vẫn bảo đảm người dùng chỉ thấy văn phòng của công ty mình.

Bảng: Phân chia trách nhiệm giữa Paperclip và plugin
| Chức năng | Do ai đảm nhận |
|---|---|
| Tài khoản, mật khẩu, phiên đăng nhập | Paperclip |
| Lời mời, thành viên, vai trò | Paperclip |
| Kiểm tra quyền trên API và cầu nối plugin | Paperclip |
| Lưu dữ liệu nghiệp vụ theo công ty | Paperclip |
| Văn phòng 3D, giao việc trực quan | Plugin Văn phòng 3D |
| Thiết kế văn phòng bằng AI, lưu theo công ty | Plugin Văn phòng 3D |

## Đăng nhập

Khi chuyển sang chế độ authenticated, mọi trang của Paperclip đều yêu cầu đăng nhập. Người chưa đăng nhập được đưa tới trang đăng nhập bằng email và mật khẩu. Quản trị viên có thể tắt chức năng tự đăng ký để chỉ người được mời mới tạo được tài khoản.

![Trang đăng nhập của Paperclip ở chế độ authenticated](img/auth-login.png)

## Đưa người dùng mới vào

Ở chế độ authenticated, công ty do quản trị viên instance tạo. Quy trình đưa một người dùng mới vào gồm ba bước.

### Quản trị viên tạo công ty

Quản trị viên tạo công ty mới cho người dùng, đặt tên, mô tả, ngân sách, rồi dựng sẵn đội agent. Việc dựng đội agent có thể làm bằng tay trên giao diện hoặc bằng script dựng công ty với một file cấu hình mẫu, giống cách dựng QLDA Agent Co. ở Chương 4. Trong thử nghiệm, nhóm tạo hai công ty: "Startup An Phát" gồm CEO, hai kỹ sư và một marketer; "Agency Bình Minh" gồm Account Lead, Designer và Copywriter. Các agent của công ty thử nghiệm được tắt heartbeat, chỉ chạy khi được giao việc.

### Quản trị viên gửi lời mời

Trong mục Settings → Members → Invites của công ty, quản trị viên chọn vai trò mặc định cho người được mời rồi bấm "Create invite". Paperclip sinh một liên kết mời dùng một lần, có hạn ba ngày, và sao chép sẵn vào bộ nhớ tạm để gửi cho người dùng.

![Quản trị viên tạo lời mời và chọn vai trò cho người được mời](img/auth-admin-invite.png)

Bảng: Các vai trò thành viên trong một công ty
| Vai trò | Quyền |
|---|---|
| Viewer | Chỉ xem công việc của công ty và theo dõi tiến độ |
| Operator (mặc định) | Sửa công việc, mời thêm người; không duyệt yêu cầu tham gia, không quản lý quyền thành viên |
| Admin | Mời người, tạo agent, giao việc, duyệt yêu cầu tham gia |
| Owner | Mọi quyền của Admin, cộng quản lý thành viên và phân quyền |

Với mô hình SaaS, người dùng mới thường được mời với vai trò Owner để toàn quyền với công ty của mình, kể cả mời thêm đồng nghiệp vào cùng làm việc.

### Người dùng nhận lời mời

Người dùng mở liên kết mời, thấy tên công ty, người mời, vai trò sẽ nhận và hạn của lời mời. Nếu chưa có tài khoản, họ nhập tên, email, mật khẩu để tạo tài khoản; nếu đã có, chọn "I already have an account" để đăng nhập. Sau khi chấp nhận lời mời, người dùng được đưa thẳng vào bảng điều khiển của công ty mình.

![Người dùng A mở liên kết mời và tạo tài khoản để vào công ty Startup An Phát](img/auth-invite-signup.png)

## Tách dữ liệu giữa các công ty

### Người dùng chỉ thấy công ty của mình

Sau khi đăng nhập, ô chọn công ty ở góc trên bên trái chỉ liệt kê các công ty mà người dùng là thành viên. Người dùng A chỉ thấy "Startup An Phát" cùng bốn agent của công ty này; công ty "Agency Bình Minh" của người dùng B không xuất hiện. Trong menu này, người dùng có vai trò phù hợp có thể mời thêm người vào công ty của mình.

![Người dùng A chỉ thấy công ty của mình và các agent của công ty đó](img/auth-a-switcher.png)

### Truy cập chéo bị chặn

Nếu người dùng A cố mở trực tiếp đường dẫn của công ty B, Paperclip báo "Organization not found", không tiết lộ cả việc công ty đó có tồn tại hay không. Gọi API tới dữ liệu của công ty B cũng nhận lỗi 403.

![Người dùng A mở đường dẫn của công ty B và bị từ chối](img/auth-a-denied.png)

Nhóm thử có hệ thống các thao tác truy cập chéo từ tài khoản của người dùng A:

Bảng: Kết quả thử nghiệm tách dữ liệu ở chế độ authenticated
| Thao tác của người dùng A | Kết quả |
|---|---|
| Xem danh sách công ty | Chỉ thấy công ty của A |
| Mở trang của công ty B trên giao diện | Báo không tìm thấy công ty |
| Đọc agent, nhiệm vụ của công ty B qua API | Bị từ chối (403) |
| Tạo nhiệm vụ trong công ty B | Bị từ chối (403) |
| Gọi dữ liệu plugin Văn phòng 3D với mã công ty B | Bị từ chối (403) |
| Gọi hành động "design" của plugin với mã công ty B | Bị từ chối (403) |
| Thao tác trong công ty của chính mình | Thành công |

Kết quả cho thấy Paperclip kiểm tra mã công ty ở cả API thông thường lẫn cầu nối plugin, trước khi lời gọi tới worker. Đây là điểm quan trọng nhất của hướng làm: plugin do nhóm viết được bảo vệ mà không cần tự cài đặt phân quyền.

## Văn phòng 3D riêng cho từng công ty

Mỗi người dùng có mục "Văn phòng 3D" trên thanh bên, hiển thị đúng các agent của công ty mình. Bản thiết kế văn phòng được lưu theo phạm vi công ty, nên mỗi công ty tự chọn phong cách mà không ảnh hưởng nhau. Trong thử nghiệm, người dùng A dựng văn phòng theo mô tả "Cyberpunk neon ban đêm", còn người dùng B dựng theo mô tả "Văn phòng Bắc Âu tối giản, tuyết rơi". Hai văn phòng chạy trên cùng một máy chủ, cùng một mã nguồn plugin, nhưng khác nhau về màu sắc, ánh sáng, tên khu và tên công ty trên toà nhà, đồng thời chỉ chứa agent của công ty tương ứng.

![Văn phòng 3D của người dùng A (Startup An Phát) theo phong cách Cyberpunk](img/auth-a-office.png)

![Văn phòng 3D của người dùng B (Agency Bình Minh) theo phong cách Bắc Âu, tuyết rơi](img/auth-b-office.png)

Bảng: So sánh văn phòng của hai công ty thử nghiệm
| Tiêu chí | Startup An Phát (người dùng A) | Agency Bình Minh (người dùng B) |
|---|---|---|
| Mô tả phong cách | Cyberpunk neon ban đêm | Văn phòng Bắc Âu tối giản, tuyết rơi |
| Số agent hiển thị | 4 | 3 |
| Ví dụ tên khu do AI đặt | Buồng lái, Phòng lõi mạch, Trung tâm máy chủ, Xưởng sản phẩm | Phòng Điều Hành, Khu Kỹ Thuật, Khu Vận Hành Máy Chủ, Sảnh Đón Tuyết |
| Ai thấy được | Chỉ thành viên Startup An Phát | Chỉ thành viên Agency Bình Minh |

## Bảo vệ tài nguyên

Mọi agent của mọi tenant chạy trên cùng một máy chủ, nên tài nguyên AI và máy chủ là tài nguyên chung cần bảo vệ:

- **Heartbeat tắt:** agent của tenant không tự thức dậy theo chu kỳ như ở QLDA Agent Co., chỉ chạy khi được giao việc hoặc được đánh thức.
- **Một lượt chạy đồng thời** cho mỗi agent, kèm giới hạn thời gian mỗi lượt.
- **Ngân sách theo công ty và theo agent:** Paperclip cảnh báo và có thể dừng agent khi vượt ngân sách (có tác dụng khi dùng khoá API trả theo token).
- **Quyền tạo agent theo vai trò:** chỉ Admin và Owner được tạo agent mới, tránh thành viên tự nhân bản agent.
- **Thư mục làm việc riêng:** mỗi công ty có thư mục làm việc riêng cho agent của mình.

## Chuyển instance sang chế độ nhiều người dùng

Instance thật của nhóm hiện vẫn ở chế độ local_trusted vì chỉ dùng trên một máy; các thử nghiệm trong chương này được làm trên một instance riêng ở chế độ authenticated. Để mở instance thật cho người khác cần:

1. Sao lưu cơ sở dữ liệu.
2. Chuyển chế độ triển khai sang authenticated và tạo tài khoản quản trị instance.
3. Khai báo tên miền được phép truy cập, cho máy chủ lắng nghe ở địa chỉ mạng và đặt sau kết nối mã hoá HTTPS.
4. Quyết định có cho tự đăng ký hay chỉ vào bằng lời mời.
5. Tạo công ty và lời mời cho từng người dùng như trên.

Các công ty và dữ liệu hiện có, kể cả QLDA Agent Co., được giữ nguyên.

## Giới hạn và lộ trình lên sản phẩm thật

Bảng: Giới hạn của bản thử nghiệm và hướng khắc phục
| Giới hạn | Hệ quả | Hướng khắc phục |
|---|---|---|
| Chỉ quản trị viên tạo được công ty | Người dùng không tự đăng ký rồi có ngay công ty | Viết trang đăng ký gọi API quản trị để tạo công ty từ mẫu và lời mời tự động |
| Mọi tenant dùng chung gói thuê bao AI của chủ máy | Một tenant dùng nhiều làm cạn hạn mức của tất cả | Mỗi tenant tự kết nối tài khoản AI hoặc khoá API riêng |
| Agent chạy công cụ AI trực tiếp trên máy chủ | Agent về lý thuyết có thể chạy lệnh ngoài thư mục của mình | Chạy agent của từng tenant trong container riêng |
| Chưa có thanh toán | Chưa thu phí theo gói | Tích hợp cổng thanh toán, áp giới hạn theo gói |
| Một máy chủ duy nhất | Giới hạn số tenant, không chịu lỗi | Tách cơ sở dữ liệu, chạy nhiều máy chủ |
| Sao lưu chung cho cả instance | Không khôi phục riêng một tenant được | Xuất, nhập theo từng công ty định kỳ |

Với phạm vi môn học, thử nghiệm đã chứng minh được ba điểm: nhiều người dùng có thể dùng chung một máy chủ Paperclip, mỗi người một công ty agent riêng; dữ liệu giữa các công ty được tách đúng ở cả giao diện, API và plugin; và văn phòng 3D cùng tính năng thiết kế bằng AI hoạt động riêng cho từng công ty mà plugin không phải tự viết phân quyền.

# Kiểm chứng và kết quả

## Dự án demo NutriTrack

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

### Diễn biến theo thời gian

1. CEO nhận yêu cầu, tạo nhiệm vụ gốc và bốn nhiệm vụ con cho CPO, CTO, QA Lead, CMO.
2. CPO giao BA viết PRD, Designer làm giao diện, PM chia việc. BA đưa ra 3 persona và 26 user story; CPO duyệt.
3. Tech Lead viết đặc tả API, chia việc cho hai Backend và hai Frontend làm song song.
4. Trong lúc kỹ thuật làm, phòng marketing chuẩn bị nội dung ra mắt và kiểm tra SEO.
5. QA Lead viết test plan từ tiêu chí nghiệm thu, giao Tester chạy. Tester phát hiện 6 lỗi, 4 lỗi mức cao. QA Lead báo CEO "chưa nên phát hành".
6. CEO điều phối CTO sửa lỗi; QA kiểm tra lại và đóng cả 6 lỗi.
7. Phòng marketing lập sổ đối chiếu số liệu, phát hiện mâu thuẫn về số món ăn giữa các tài liệu, chuyển lên CPO; Board quyết định con số công bố.
8. Board yêu cầu thu hẹp về MVP khi phạm vi bắt đầu phình ra; các nhiệm vụ ngoài MVP được huỷ.

## Số liệu vận hành toàn thời gian

Tính đến ngày 26/11/2026, sau hơn ba tuần vận hành (từ 04/11/2026), số liệu toàn công ty lấy từ API Paperclip như sau. Ngoài dự án NutriTrack, công ty còn xử lý các nhiệm vụ thử nghiệm đồng bộ với Plane và Jira, các nhiệm vụ sản xuất video và các yêu cầu Board gửi qua Telegram.

Bảng: Số liệu vận hành toàn thời gian (04/11–26/11/2026)
| Chỉ số | Giá trị |
|---|---|
| Tổng số nhiệm vụ | 78 |
| Hoàn thành | 51 |
| Huỷ | 11 |
| Backlog / cần làm / chờ duyệt | 12 / 3 / 1 |
| Lượt chạy thành công của agent | 3.046 |
| Phê duyệt của Board | 10 |

## Kết quả kiểm thử các thành phần tự phát triển

Bảng: Tổng hợp kiểm thử các thành phần tự phát triển
| Thành phần | Kiểm thử tự động | Kiểm thử thực tế | Kết quả |
|---|---|---|---|
| Plugin Plane & Jira Sync | 10 bài | 6 kịch bản trên Plane, Jira thật; thử ba bên | Đạt |
| Plugin Subscription Usage | 4 bài | Hiển thị đúng hạn mức ba gói trên máy thật | Đạt |
| Plugin Văn phòng 3D | 2 bài (bộ lọc thiết kế) | Dựng văn phòng Cyberpunk trong khoảng 12 giây; văn phòng tải trong Paperclip không lỗi console với 21 agent | Đạt |
| Chế độ authenticated | Không | Thử truy cập chéo giữa hai người dùng | Đạt, mọi truy cập chéo bị chặn |
| Văn phòng 3D độc lập | Không | Chạy liên tục trong đợt demo, giao việc bằng kéo thả | Đạt |

# Khó khăn, đánh giá và hướng phát triển

## Khó khăn và bài học

Bảng: Khó khăn đã gặp và cách xử lý
| Khó khăn | Cách xử lý, bài học |
|---|---|
| Hết hạn mức của nhà cung cấp AI (Codex, Claude giới hạn 5 giờ, OpenCode giới hạn tuần) | Rải agent qua nhiều nhà cung cấp, giữ model đắt cho ít vai trò; viết plugin Subscription Usage để thấy trước |
| Chức năng dừng theo ngân sách tạm dừng nhầm cả 19 agent, do gói thuê bao không ghi nhận chi phí | Tắt dừng cứng, chỉ giữ cảnh báo ở 80% ngân sách |
| Bản Claude Code đóng gói quá cũ cho model mới | Chuyển agent Claude sang chế độ CLI |
| Paperclip mặc định cho mỗi agent 20 lượt chạy đồng thời | Đặt về 1 để tránh làm trùng |
| Nhiệm vụ bị tạo trùng, các phòng ban làm quá kỹ | Mỗi agent chạy một lượt một lúc; Board đặt phạm vi rõ từ đầu |
| Plugin không ghi được trạng thái sau khi trả về, cầu nối giới hạn 30 giây | Thiết kế lại hành động AI thiết kế văn phòng chạy đồng bộ với model nhanh |
| Giao diện plugin nạp từ blob:, không truy cập được file qua liên kết tượng trưng | Tra địa chỉ plugin qua API; chuyển mã văn phòng vào trong plugin |

## Đánh giá

### Đánh giá theo mục tiêu ban đầu

Bảng: Đánh giá mức độ hoàn thành mục tiêu
| Mục tiêu | Mức độ | Ghi chú |
|---|---|---|
| Nhận yêu cầu mức ý tưởng và tự chia nhiệm vụ | Đạt | CEO chia từ một câu thành 69 nhiệm vụ |
| Giao việc đúng vai trò, cấp trên duyệt cấp dưới | Đạt | Có ví dụ QA từ chối phát hành |
| Báo cáo và xin phê duyệt quyết định quan trọng | Đạt | 10 phê duyệt trong đợt demo |
| Board điều hành từ xa, nối công cụ quen thuộc | Đạt | Telegram, Plane, Jira |
| Quan sát trực quan bằng văn phòng 3D | Đạt | Cả bản độc lập và plugin |
| AI thiết kế văn phòng theo mô tả | Đạt | 10–20 giây mỗi lần dựng |
| Theo dõi hạn mức gói thuê bao | Đạt một phần | Chưa hỗ trợ Antigravity CLI |
| Mô hình nhiều người dùng | Đạt ở mức thử nghiệm | Tách dữ liệu đúng; cần quản trị viên tạo công ty, agent chưa bị cô lập ở mức hệ điều hành |

### Hạn chế

- Phụ thuộc hạn mức của nhà cung cấp AI; hết hạn mức thì phòng ban liên quan dừng.
- Plugin đồng bộ chưa xử lý xoá nhiệm vụ, chỉ đồng bộ người phụ trách theo một chiều; lượt quét định kỳ đang dựa vào chế độ chạy cục bộ không cần đăng nhập.
- Mọi người dùng trong mô hình SaaS dùng chung gói thuê bao của chủ máy; agent có quyền chạy lệnh trên máy chủ.
- Quyết định quan trọng vẫn cần con người kiểm tra.

## Hướng phát triển

- Cảnh báo qua Telegram và tự tạm dừng agent khi lỗi lặp lại nhiều lần liên tiếp.
- Đồng bộ thêm xoá nhiệm vụ, nhãn và người phụ trách hai chiều (ghép agent với thành viên thật).
- Cho lượt quét của plugin đồng bộ xác thực bằng token để chạy được ở chế độ authenticated.
- Mở rộng AI thiết kế văn phòng: thay đổi bố cục, thêm nội thất, lưu nhiều phiên bản thiết kế để chọn lại.
- Thêm hạn mức Antigravity CLI vào plugin Subscription Usage khi có API.
- Chạy agent của từng người dùng trong container riêng để mô hình SaaS an toàn hơn.
- Áp dụng công ty agent cho các dự án thật khác ngoài bản demo.

# Kết luận {-}

Nhóm đã dùng nền tảng mã nguồn mở Paperclip để vận hành 21 agent AI như một công ty thật: có phòng ban, cấp bậc, quy trình giao việc, kiểm tra chéo và Board phê duyệt. Trên nền đó, nhóm tự phát triển văn phòng 3D để quan sát và giao việc cho công ty theo thời gian thực, trong đó AI tự dựng phong cách văn phòng từ một câu mô tả; plugin theo dõi hạn mức các gói thuê bao; plugin đồng bộ hai chiều với Plane và Jira; chatbot Telegram để điều hành từ điện thoại; và thử nghiệm thành công mô hình nhiều người dùng. Dự án demo NutriTrack cho thấy công ty agent tự đi được từ một câu yêu cầu đến tài liệu, thiết kế, sản phẩm, kiểm thử và kế hoạch ra mắt, trong khi người dùng chỉ ra quyết định ở những điểm quan trọng.

Việc cần làm tiếp là đưa công ty agent vào các dự án thật, mở rộng khả năng tự giám sát của hệ thống và hoàn thiện mô hình nhiều người dùng.

# Tài liệu tham khảo

- Khuất, Q. M., Nguyễn, Đ. Đ. K., Nguyễn, H. B., Đinh, T. L., & Nguyễn, V. K. (2026). *QLDA Agent Co.: Mã nguồn đề tài* [Phần mềm]. GitHub. https://github.com/khuatminh/nutri-track
- Paperclip. (2026). *Paperclip: Open-source orchestration for AI agent companies* [Phần mềm]. https://github.com/paperclipai/paperclip
- Plane. (2026). *Plane API reference*. https://developers.plane.so
- Atlassian. (2026). *Jira Cloud platform REST API v3*. https://developer.atlassian.com/cloud/jira/platform/rest/v3
- Remotion. (2026). *Remotion documentation*. https://www.remotion.dev/docs
- Three.js. (2026). *Three.js documentation*. https://threejs.org/docs
- Anthropic. (2026). *Claude Code documentation*. https://docs.claude.com/en/docs/claude-code
- OpenAI. (2026). *Codex CLI* [Phần mềm]. https://github.com/openai/codex
- Telegram. (2026). *Telegram Bot API*. https://core.telegram.org/bots/api
- Agent Client Protocol. (2026). *Agent Client Protocol specification*. https://agentclientprotocol.com
- Python Software Foundation. (2026). *Python 3 documentation: http.server, sqlite3, hashlib*. https://docs.python.org/3
