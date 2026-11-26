import { definePlugin, runWorker } from "@paperclipai/plugin-sdk";
import { readFile, readdir, stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { parseClaudeLog, parseCodexLog, parseOpencodeRows, summarizeTokens } from "./usage.js";

// Host khởi động worker gần như không có env; claude CLI và Keychain cần HOME/USER để tìm phiên đăng nhập.
const me = os.userInfo();
process.env.HOME ||= me.homedir;
process.env.USER ||= me.username;
process.env.LOGNAME ||= me.username;

// Dùng lại bộ đọc quota có sẵn của Paperclip (đọc login CLI trên máy, giống Orca) thay vì tự viết lại.
const ADAPTERS = path.join(os.homedir(), ".paperclip/cli/current/node_modules/@paperclipai");
// shortcut: chỉ quét log CLI của tài khoản máy này; agent Paperclip chạy bằng CLAUDE_CONFIG_DIR riêng không nằm ở đây.
const CLAUDE_LOGS = path.join(os.homedir(), ".claude/projects");
const CODEX_LOGS = path.join(os.homedir(), ".codex/sessions");
const OPENCODE_DB = path.join(os.homedir(), ".local/share/opencode/opencode.db");

function openOpencode() {
  return new DatabaseSync(OPENCODE_DB, { readOnly: true });
}

// Cùng endpoint mà OpenCode CLI dùng để hiện giới hạn gói Go (rolling 5 giờ / tuần / tháng).
async function opencodeLimits() {
  const db = openOpencode();
  let row;
  try {
    row = db.prepare("select value from credential where integration_id = 'opencode-go' and active = 1 order by time_updated desc limit 1").get();
  } finally {
    db.close();
  }
  if (!row) return fail("opencode-go", "Chưa đăng nhập gói OpenCode Go trong OpenCode");
  let cred;
  try { cred = JSON.parse(row.value); } catch { cred = { key: row.value }; }
  const key = cred.key ?? cred.access;
  const res = await fetch("https://opencode.ai/zen/go/v1/usage", {
    headers: { Authorization: `Bearer ${key}` }, redirect: "error", signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) return fail("opencode-go", `OpenCode trả HTTP ${res.status}`);
  const { usage } = await res.json();
  const labels = { rolling: "5 hour limit", weekly: "Weekly limit", monthly: "Monthly limit" };
  return {
    provider: "opencode-go", source: "opencode-go-usage", ok: true,
    windows: Object.entries(labels).filter(([k]) => usage?.[k]).map(([k, label]) => ({
      label, usedPercent: usage[k].percent, resetsAt: usage[k].resetsAt, valueLabel: usage[k].status === "rate-limited" ? "Đã chạm giới hạn" : null,
    })),
  };
}

function opencodeRows(minTime) {
  try {
    const db = openOpencode();
    try {
      return parseOpencodeRows(db.prepare("select time_created, data from session_message where type = 'assistant' and time_created >= ?").all(minTime));
    } finally {
      db.close();
    }
  } catch {
    return []; // chưa cài OpenCode hoặc schema đổi
  }
}
const CACHE_MS = 120_000; // api/oauth/usage trả 429 nếu bị gọi dồn dập

const fail = (provider, error) => ({ provider, ok: false, error: error instanceof Error ? error.message : String(error), windows: [] });

async function claudeLimits() {
  const q = await import(path.join(ADAPTERS, "adapter-claude-local/dist/server/quota.js"));
  // Token `claude login` của chính người dùng (keychain) có quyền đọc usage; token setup-token của Paperclip thì không.
  const token = await q.readClaudeToken({ allowKeychain: true });
  if (token) {
    try {
      return { provider: "anthropic", label: "Claude", source: "claude-code-login", ok: true, windows: await q.fetchClaudeQuota(token) };
    } catch {
      // rơi xuống đường dự phòng /usage qua CLI
    }
  }
  return { label: "Claude", ...(await q.getQuotaWindows()) };
}

async function codexLimits() {
  const q = await import(path.join(ADAPTERS, "adapter-codex-local/dist/server/quota.js"));
  return { label: "ChatGPT / Codex", ...(await q.getQuotaWindows()) };
}

async function* jsonlFiles(dir, minMtime) {
  let items;
  try { items = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const it of items) {
    const p = path.join(dir, it.name);
    if (it.isDirectory()) yield* jsonlFiles(p, minMtime);
    else if (it.name.endsWith(".jsonl")) {
      const st = await stat(p).catch(() => null);
      if (st && st.mtimeMs >= minMtime) yield { p, sig: `${st.mtimeMs}:${st.size}` };
    }
  }
}

const parsed = new Map(); // file → { sig, rows }: chỉ đọc lại file đã đổi

async function scanLogs() {
  const minMtime = Date.now() - 31 * 86400000;
  const live = new Set();
  const rows = [];
  for (const [dir, parse] of [[CLAUDE_LOGS, parseClaudeLog], [CODEX_LOGS, parseCodexLog]]) {
    for await (const { p, sig } of jsonlFiles(dir, minMtime)) {
      live.add(p);
      let hit = parsed.get(p);
      if (hit?.sig !== sig) {
        hit = { sig, rows: parse(await readFile(p, "utf8").catch(() => "")) };
        parsed.set(p, hit);
      }
      rows.push(...hit.rows);
    }
  }
  for (const p of parsed.keys()) if (!live.has(p)) parsed.delete(p);
  rows.push(...opencodeRows(minMtime));
  return rows;
}

let limitsCache = null;

async function collect({ refresh, timeZone }) {
  if (refresh || !limitsCache || Date.now() - limitsCache.at > CACHE_MS) {
    const limits = await Promise.all([
      claudeLimits().catch((e) => ({ label: "Claude", ...fail("anthropic", e) })),
      codexLimits().catch((e) => ({ label: "ChatGPT / Codex", ...fail("openai", e) })),
      opencodeLimits().catch((e) => fail("opencode-go", e)).then((r) => ({ label: "OpenCode Go", ...r })),
    ]);
    limitsCache = { at: Date.now(), limits };
  }
  let tz = "UTC";
  try { if (timeZone) { new Intl.DateTimeFormat("en", { timeZone }); tz = timeZone; } } catch { /* múi giờ lạ → UTC */ }
  return {
    checkedAt: new Date(limitsCache.at).toISOString(),
    limits: limitsCache.limits,
    tokens: summarizeTokens(await scanLogs(), { timeZone: tz }),
  };
}

const plugin = definePlugin({
  async setup(ctx) {
    ctx.data.register("usage", async (params) => collect({ refresh: !!params?.refresh, timeZone: params?.timeZone }));
  },
});

export default plugin;
runWorker(plugin, import.meta.url);
