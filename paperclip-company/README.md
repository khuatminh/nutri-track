# QLDA Agent Co. — công ty agent trên Paperclip

- UI: http://localhost:3100 (local_trusted, không cần đăng nhập)
- Dữ liệu: `~/.paperclip/instances/default/`
- Phiên bản: paperclipai 2026.1023.0

## Server (đã cài thành service launchd, tự bật khi đăng nhập)
- CLI: `~/.local/bin/paperclipai` (managed install, pinned 2026.1023.0)
- Service: `ing.paperclip.paperclipai` — plist `~/Library/LaunchAgents/ing.paperclip.paperclipai.plist`
- Log: `~/.paperclip/instances/default/logs/service.log`

```bash
paperclipai service status
paperclipai service restart
paperclipai service logs
```

**Lưu ý PATH:** launchd không có `~/.local/bin` trong PATH nên server không thấy lệnh `claude`.
Đã thêm `EnvironmentVariables.PATH` vào plist. Nếu chạy lại `paperclipai service install`
(hoặc nâng cấp) mà plist bị ghi đè, thêm lại:
```bash
plutil -insert EnvironmentVariables.PATH -string "$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin" ~/Library/LaunchAgents/ing.paperclip.paperclipai.plist
launchctl bootout gui/$(id -u) ~/Library/LaunchAgents/ing.paperclip.paperclipai.plist
launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/ing.paperclip.paperclipai.plist
```

CLI đã trỏ vào instance + công ty (`~/.paperclip/context.json`):
```bash
paperclipai company list
paperclipai agent list -C d8dab672-c300-4eed-a4ec-04b1000b73d0
```

## Sửa tổ chức
- `org.mjs`: phòng ban, agent, cấp trên, ngân sách, nhiệm vụ.
- `node setup-company.mjs`: tạo những gì còn thiếu (bỏ qua agent đã có cùng tên).
- `agents/*.md`: bản sao AGENTS.md của từng agent. Sửa instructions đang chạy thì làm trong UI → Agent → Instructions.

## Mặc định an toàn
- Heartbeat BẬT cho toàn bộ 19 agent theo yêu cầu Board: chu kỳ 300 giây, tối đa 1 lượt chạy cùng lúc trên mỗi agent.
- Ngân sách: công ty $300/tháng, mỗi agent $10–30/tháng. **Hard stop TẮT**, chỉ cảnh báo ở 80%
  (`unpricedUsagePolicy: allow`). Lý do: agent chạy bằng subscription nên chi phí luôn $0, và lượt chạy
  bị hủy giữa chừng không có hoá đơn sẽ làm hard stop dừng oan cả công ty. Chuyển sang API key thì bật lại.
- Codex chạy `engine: "cli"` (CLI cài trên máy).
- Agent muốn tuyển agent mới cần Board duyệt.
- Runtime (sửa trong `org.mjs` → `RUNTIME_BY_KEY`, rồi chạy lại `node setup-company.mjs` để đồng bộ):
  - Phân bổ hiện tại (05/11/2026), dùng cả 3 runtime:
    - Codex / gpt-6.1-sol: CEO, CPO, PM, BA, CMO (lập kế hoạch, tài liệu)
    - Claude / claude-opus-5-5: CTO, Tech Lead (kiến trúc, review code)
    - Claude / claude-sonnet-5-5: UI/UX Designer, Frontend Dev 1–2 (UI)
    - OpenCode / opencode-go/deepseek-v4-pro: Backend Dev 1–2, DevOps, QA Lead
    - OpenCode / opencode-go/deepseek-v4.1-flash: Tester (Manual), Automation Tester, SEO & Growth, Social Media, Content Writer
  - Claude chỉ giữ 5 vai trò để tránh hết quota như lần trước. Gói OpenCode Go có giới hạn theo 5 giờ, dùng chung cho cả 9 agent OpenCode.
- Thư mục làm việc của agent: repo `QLDA_PM`.
