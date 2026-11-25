import { test } from "node:test";
import assert from "node:assert/strict";
import { parseClaudeLog, parseCodexLog, parseOpencodeRows, summarizeTokens } from "../dist/usage.js";

const j = (o) => JSON.stringify(o);

test("Claude: khử trùng message stream nhiều dòng, cộng cả cache", () => {
  const msg = { type: "assistant", timestamp: "2026-11-19T01:00:00Z", requestId: "r1",
    message: { id: "m1", model: "opus", usage: { input_tokens: 1, output_tokens: 2, cache_read_input_tokens: 3, cache_creation_input_tokens: 4 } } };
  const rows = parseClaudeLog([j(msg), j(msg), j({ type: "user", message: { usage: {} } }), "not json"].join("\n"));
  assert.deepEqual(rows, [{ provider: "claude", key: "m1:r1", ts: msg.timestamp, model: "opus", tokens: 10, output: 2 }]);
  // cùng message xuất hiện ở file khác (resume) chỉ được tính một lần
  assert.equal(summarizeTokens([...rows, ...rows], { now: new Date(msg.timestamp) }).total.claude, 10);
});

test("Codex: lấy model từ turn_context, bỏ event lặp tổng", () => {
  const tc = (total, last) => j({ timestamp: "2026-11-18T05:00:00Z", type: "event_msg",
    payload: { type: "token_count", info: { total_token_usage: { total_tokens: total }, last_token_usage: { total_tokens: last, output_tokens: 1 } } } });
  const rows = parseCodexLog([j({ type: "turn_context", payload: { model: "gpt" } }), tc(100, 100), tc(100, 100), tc(150, 50)].join("\n"));
  assert.deepEqual(rows.map((r) => [r.model, r.tokens]), [["gpt", 100], ["gpt", 50]]);
});

test("gom theo ngày ở múi giờ người xem, bỏ ngày ngoài khoảng", () => {
  const now = new Date("2026-11-19T10:00:00Z");
  const s = summarizeTokens([
    { provider: "claude", ts: "2026-11-18T20:00:00Z", model: "opus", tokens: 10, output: 1 }, // 19/11 ở giờ VN
    { provider: "codex", ts: "2026-11-18T05:00:00Z", model: "gpt", tokens: 50, output: 5 },
    { provider: "claude", ts: "2026-09-01T00:00:00Z", model: "opus", tokens: 999, output: 0 },
  ], { now, timeZone: "Asia/Ho_Chi_Minh" });
  assert.deepEqual(s.today, { claude: 10, codex: 0, opencode: 0 });
  assert.deepEqual(s.total, { claude: 10, codex: 50, opencode: 0 });
  assert.deepEqual(s.daily.map((d) => d.day), ["2026-11-18", "2026-11-19"]);
  assert.equal(s.models[0].id, "codex:gpt");
});

test("OpenCode: cộng cả reasoning và cache, model kèm provider", () => {
  const rows = parseOpencodeRows([
    { time_created: Date.parse("2026-11-19T01:00:00Z"), data: JSON.stringify({ model: { id: "glm", providerID: "opencode-go" }, tokens: { input: 1, output: 2, reasoning: 3, cache: { read: 4, write: 5 } } }) },
    { time_created: 0, data: "{bad" },
    { time_created: 0, data: JSON.stringify({ text: "no tokens" }) },
  ]);
  assert.deepEqual(rows, [{ provider: "opencode", ts: "2026-11-19T01:00:00.000Z", model: "opencode-go/glm", tokens: 15, output: 5 }]);
});
