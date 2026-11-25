// Phần thuần dữ liệu: đọc dòng log Claude Code / Codex thành các lượt dùng token, rồi gom theo ngày và model.

/** Log Claude Code (~/.claude/projects/**.jsonl): một message stream ra nhiều dòng cùng usage, nên khử trùng theo message.id + requestId. */
export function parseClaudeLog(text, seen = new Set()) {
  const out = [];
  for (const line of text.split("\n")) {
    if (!line.includes('"usage"')) continue;
    let e;
    try { e = JSON.parse(line); } catch { continue; }
    const u = e.message?.usage;
    if (e.type !== "assistant" || !u || !e.timestamp) continue;
    const key = `${e.message.id}:${e.requestId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const tokens = (u.input_tokens ?? 0) + (u.output_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0);
    if (tokens) out.push({ provider: "claude", key, ts: e.timestamp, model: e.message.model ?? "unknown", tokens, output: u.output_tokens ?? 0 });
  }
  return out;
}

/** Log Codex (~/.codex/sessions/**.jsonl): mỗi event token_count mang last_token_usage; event lặp lại cùng tổng thì bỏ. */
export function parseCodexLog(text) {
  const out = [];
  let model = "unknown";
  let lastTotal = -1;
  for (const line of text.split("\n")) {
    if (!line.includes('"turn_context"') && !line.includes('"token_count"')) continue;
    let e;
    try { e = JSON.parse(line); } catch { continue; }
    if (e.type === "turn_context") { model = e.payload?.model ?? model; continue; }
    const info = e.payload?.type === "token_count" ? e.payload.info : null;
    const total = info?.total_token_usage?.total_tokens;
    const last = info?.last_token_usage;
    if (!last || !e.timestamp || total === lastTotal) continue;
    lastTotal = total;
    if (last.total_tokens) out.push({ provider: "codex", ts: e.timestamp, model, tokens: last.total_tokens, output: last.output_tokens ?? 0 });
  }
  return out;
}

/** Gom các lượt dùng trong `days` ngày gần nhất, ngày tính theo múi giờ `timeZone` của người xem. */
export function summarizeTokens(entries, { days = 30, now = new Date(), timeZone = "UTC" } = {}) {
  const dayOf = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  const todayKey = dayOf.format(now);
  const since = dayOf.format(new Date(now.getTime() - (days - 1) * 86400000));
  const byDay = new Map();
  const byModel = new Map();
  const seen = new Set(); // phiên --resume chép lại lịch sử sang file mới
  for (const r of entries) {
    const day = dayOf.format(new Date(r.ts));
    if (day < since || (r.key && seen.has(r.key))) continue;
    if (r.key) seen.add(r.key);
    const d = byDay.get(day) ?? { day, claude: 0, codex: 0 };
    d[r.provider] += r.tokens;
    byDay.set(day, d);
    const key = `${r.provider}:${r.model}`;
    const m = byModel.get(key) ?? { id: key, provider: r.provider, model: r.model, tokens: 0, output: 0 };
    m.tokens += r.tokens;
    m.output += r.output;
    byModel.set(key, m);
  }
  const daily = [...byDay.values()].sort((a, b) => a.day.localeCompare(b.day));
  const today = byDay.get(todayKey) ?? { claude: 0, codex: 0 };
  return {
    since,
    daily,
    models: [...byModel.values()].sort((a, b) => b.tokens - a.tokens),
    today: { claude: today.claude, codex: today.codex },
    total: { claude: daily.reduce((s, d) => s + d.claude, 0), codex: daily.reduce((s, d) => s + d.codex, 0) },
  };
}
