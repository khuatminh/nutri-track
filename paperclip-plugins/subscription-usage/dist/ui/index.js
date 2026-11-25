// Viết thẳng ESM + React.createElement nên không cần bước build; host cung cấp react và plugin-sdk/ui.
import React, { useState } from "react";
// TimeseriesChart có trong tài liệu SDK nhưng host bản 2026.1023 không cung cấp, nên biểu đồ tự vẽ.
import { usePluginData, useHostNavigation, DataTable, Spinner } from "@paperclipai/plugin-sdk/ui";

const h = React.createElement;
const NAMES = { claude: "Claude", codex: "Codex", opencode: "OpenCode" };
const perProvider = (o) => Object.entries(NAMES).map(([k, n]) => `${n} ${fmt(o[k] ?? 0)}`).join(" · ");
const fmt = (n) => (n >= 1e9 ? `${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : String(n ?? 0));

function resetText(iso) {
  if (!iso) return "";
  const ms = new Date(iso).getTime() - Date.now();
  if (!Number.isFinite(ms)) return "";
  if (ms <= 0) return "đã reset";
  const hrs = Math.floor(ms / 3600000);
  return hrs >= 24 ? `reset sau ${Math.floor(hrs / 24)}n ${hrs % 24}g` : `reset sau ${hrs}g ${Math.floor((ms % 3600000) / 60000)}p`;
}

function Bar({ w }) {
  const pct = w.usedPercent;
  const color = pct == null ? "currentColor" : pct >= 90 ? "#dc2626" : pct >= 70 ? "#d97706" : "#16a34a";
  return h("div", { style: { display: "grid", gap: 4 } },
    h("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, gap: 8 } },
      h("span", null, w.label),
      h("span", { style: { opacity: 0.7, whiteSpace: "nowrap" } },
        pct != null ? `${Math.round(pct)}%` : w.valueLabel ?? "—", w.resetsAt ? ` · ${resetText(w.resetsAt)}` : "")),
    pct != null && h("div", {
      role: "progressbar", "aria-label": w.label, "aria-valuenow": Math.round(pct), "aria-valuemin": 0, "aria-valuemax": 100,
      style: { height: 6, borderRadius: 3, background: "rgba(127,127,127,0.2)", overflow: "hidden" },
    }, h("div", { style: { width: `${Math.min(100, pct)}%`, height: "100%", background: color } })));
}

function DailyBars({ title, daily, field, color }) {
  const max = Math.max(1, ...daily.map((d) => d[field]));
  return h("figure", { style: { margin: 0, display: "grid", gap: 6 } },
    h("figcaption", { style: { fontSize: 13, fontWeight: 600 } }, title),
    h("div", { style: { display: "flex", alignItems: "flex-end", gap: 3, height: 140, borderBottom: "1px solid rgba(127,127,127,0.3)" } },
      daily.map((d) => h("div", {
        key: d.day, title: `${d.day}: ${fmt(d[field])} token`, "aria-label": `${d.day}: ${fmt(d[field])} token`,
        style: { flex: 1, minWidth: 4, height: `${(d[field] / max) * 100}%`, background: color, borderRadius: "2px 2px 0 0", opacity: d[field] ? 1 : 0.15, minHeight: 1 },
      }))),
    h("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 11, opacity: 0.6 } },
      h("span", null, daily[0]?.day ?? ""), h("span", null, `cao nhất ${fmt(max)}/ngày`), h("span", null, daily.at(-1)?.day ?? "")));
}

function Limits({ limits }) {
  return h("div", { style: { display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" } },
    limits.map((p) => h("div", { key: p.provider, style: { display: "grid", gap: 8, alignContent: "start" } },
      h("strong", { style: { fontSize: 13 } }, p.label),
      p.ok && p.windows.length
        ? p.windows.map((w) => h(Bar, { key: w.label, w }))
        : h("div", { style: { fontSize: 12, opacity: 0.7 } }, p.error ? `Không đọc được: ${p.error.slice(0, 160)}` : "Chưa có dữ liệu"))));
}

function useUsage() {
  const [nonce, setNonce] = useState(0);
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const res = usePluginData("usage", nonce ? { timeZone, refresh: nonce } : { timeZone });
  return { ...res, reload: () => setNonce(Date.now()) };
}

function Header({ data, reload, title }) {
  return h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } },
    h("strong", null, title),
    h("span", { style: { fontSize: 11, opacity: 0.6 } },
      data ? `cập nhật ${new Date(data.checkedAt).toLocaleTimeString()} ` : "",
      h("button", { type: "button", onClick: reload, style: { font: "inherit", cursor: "pointer", background: "none", border: "none", textDecoration: "underline", color: "inherit" } }, "làm mới")));
}

function Body({ loading, error, data, children }) {
  if (loading && !data) return h(Spinner, null);
  if (error && !data) return h("div", { style: { fontSize: 12 } }, `Lỗi: ${error.message}`);
  return children;
}

export function UsageWidget() {
  const { data, loading, error, reload } = useUsage();
  return h("div", { style: { display: "grid", gap: 12 } },
    h(Header, { data, reload, title: "Subscription usage" }),
    h(Body, { loading, error, data },
      data && h(React.Fragment, null,
        h(Limits, { limits: data.limits }),
        data.tokens && h("div", { style: { fontSize: 12, opacity: 0.8 } },
          `Token hôm nay — ${perProvider(data.tokens.today)}`))));
}

export function UsagePage() {
  const { data, loading, error, reload } = useUsage();
  const t = data?.tokens;
  return h("div", { style: { display: "grid", gap: 24, padding: 16, maxWidth: 1100 } },
    h(Header, { data, reload, title: "Subscription usage" }),
    h(Body, { loading, error, data },
      data && h(React.Fragment, null,
        h(Limits, { limits: data.limits }),
        t
          ? h(React.Fragment, null,
              h("div", { style: { fontSize: 13 } },
                `Từ ${t.since}: ${perProvider(t.total)} token (gồm cả cache)`),
              h(DailyBars, { title: "Claude — token/ngày", daily: t.daily, field: "claude", color: "#d97757" }),
              h(DailyBars, { title: "Codex — token/ngày", daily: t.daily, field: "codex", color: "#10a37f" }),
              h(DailyBars, { title: "OpenCode — token/ngày", daily: t.daily, field: "opencode", color: "#6366f1" }),
              h(DataTable, {
                columns: [
                  { key: "provider", header: "Gói", render: (v) => NAMES[v] ?? v },
                  { key: "model", header: "Model" },
                  { key: "tokens", header: "Tổng token", render: fmt },
                  { key: "output", header: "Output", render: fmt },
                ],
                rows: t.models,
                emptyMessage: "Chưa có phiên nào trong 30 ngày",
              }),
              h("div", { style: { fontSize: 11, opacity: 0.6 } }, "Số token quét từ log Claude Code (~/.claude), Codex (~/.codex) và OpenCode (opencode.db) trên máy này."))
          : null)));
}

export function UsageSidebarLink() {
  const nav = useHostNavigation();
  return h("a", { ...nav.linkProps("/usage"), style: { display: "block", padding: "6px 12px", fontSize: 14, color: "inherit", textDecoration: "none" } }, "Usage");
}
