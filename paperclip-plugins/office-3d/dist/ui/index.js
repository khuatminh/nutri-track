// Plain ESM + React.createElement (no build step); the host provides react and plugin-sdk/ui.
import React, { useEffect, useState } from "react";
import { usePluginData, usePluginAction, useHostNavigation } from "@paperclipai/plugin-sdk/ui";

const h = React.createElement;
// sim3d is served from this plugin's ui folder, same origin as Paperclip, so it reads the API with the user's session.
// The host imports this file from a blob: URL, so import.meta.url can't locate it; look the plugin id up instead.
let officeUrl = null;
const officeUrlPromise = fetch("/api/plugins/ui-contributions", { credentials: "same-origin" })
  .then((r) => r.json())
  .then((list) => {
    const me = list.find((p) => p.pluginKey === "qlda.office-3d");
    return (officeUrl = me ? `/_plugins/${me.pluginId}/ui/office/index.html` : null);
  })
  .catch(() => null);
function useOfficeUrl() {
  const [url, setUrl] = useState(officeUrl);
  useEffect(() => { if (!url) officeUrlPromise.then(setUrl); }, []);
  return url;
}
const PRESETS = ["Quán cà phê gỗ ấm cúng, nhiều cây, hoàng hôn", "Cyberpunk neon ban đêm", "Văn phòng Bắc Âu tối giản, tuyết rơi", "Rừng nhiệt đới với đom đóm"];

const label = { margin: 0, fontSize: 10, fontWeight: 500, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--muted-foreground)" };
const muted = { margin: 0, fontSize: 13, color: "var(--muted-foreground)" };
const box = { border: "1px solid var(--border)", borderRadius: "var(--radius, 8px)" };

export function OfficePage({ context }) {
  const companyId = context?.companyId;
  const OFFICE = useOfficeUrl();
  const spec = usePluginData("spec", {});
  const design = usePluginAction("design");
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState(null);
  const [running, setRunning] = useState(false);
  const [version, setVersion] = useState(0);

  async function submit(e) {
    e.preventDefault();
    setError(null);
    setRunning(true);
    try { await design({ prompt }); spec.refresh(); setVersion((v) => v + 1); }
    catch (err) { setError(err?.message || String(err)); }
    finally { setRunning(false); }
  }

  if (!companyId) return h("p", { style: muted }, "Chọn một công ty để xem văn phòng.");
  if (!OFFICE) return h("p", { style: muted }, "Đang tải văn phòng…");
  const s = spec.data || {};

  return h("div", { style: { display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start" } },
    h("section", { "aria-label": "Văn phòng 3D", style: { ...box, flex: "999 1 520px", minWidth: 0, height: "calc(100vh - 140px)", minHeight: 480, overflow: "hidden", position: "relative", background: "#0f0f10" } },
      h("iframe", { key: version, src: `${OFFICE}?company=${encodeURIComponent(companyId)}`, title: "Văn phòng 3D", style: { width: "100%", height: "100%", border: 0, display: "block" } }),
      running && h("div", { role: "status", style: { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(23,23,23,.8)", fontWeight: 500 } },
        "AI đang dựng văn phòng… (khoảng 10–20 giây)")),
    h("section", { style: { ...box, flex: "1 1 280px", padding: 16, display: "grid", gap: 12 } },
      h("p", { style: label }, "Thiết kế văn phòng"),
      h("p", { style: muted }, "Mô tả phong cách bạn muốn. AI chọn màu, ánh sáng, cây cối và đặt tên các khu."),
      h("form", { onSubmit: submit, style: { display: "grid", gap: 10 } },
        h("label", { htmlFor: "office-prompt", style: { fontSize: 13, fontWeight: 500 } }, "Mô tả"),
        h("textarea", {
          id: "office-prompt", rows: 4, maxLength: 500, value: prompt, onChange: (e) => setPrompt(e.target.value),
          placeholder: "Ví dụ: văn phòng trên tàu vũ trụ, đèn neon tím, ban đêm",
          style: { ...box, padding: "8px 12px", background: "transparent", color: "inherit", font: "inherit", resize: "vertical" },
        }),
        h("div", { style: { display: "flex", flexWrap: "wrap", gap: 6 } },
          PRESETS.map((p) => h("button", {
            key: p, type: "button", onClick: () => setPrompt(p),
            style: { height: 28, padding: "0 10px", borderRadius: 999, border: "1px solid var(--border)", background: "transparent", color: "inherit", font: "inherit", fontSize: 12, cursor: "pointer" },
          }, p))),
        error && h("p", { role: "alert", style: { margin: 0, fontSize: 13, color: "var(--destructive)" } }, error),
        h("button", {
          type: "submit", disabled: running || !prompt.trim(),
          style: { height: 36, border: 0, borderRadius: "var(--radius, 8px)", background: "var(--primary)", color: "var(--primary-foreground)", font: "inherit", fontWeight: 500, cursor: running ? "wait" : "pointer", opacity: running || !prompt.trim() ? 0.5 : 1 },
        }, running ? "Đang dựng…" : "Dựng văn phòng")),
      h("div", { style: { borderTop: "1px solid var(--border)", paddingTop: 12, fontSize: 12, color: "var(--muted-foreground)" } },
        s.name ? h(React.Fragment, null, "Hiện tại: ", h("span", { style: { color: "var(--foreground)" } }, s.name), s.prompt ? h("div", null, `“${s.prompt}”`) : null)
          : "Đang dùng văn phòng mặc định."),
      h("div", { style: { borderTop: "1px solid var(--border)", paddingTop: 12, fontSize: 12, color: "var(--muted-foreground)" } },
        h("p", { style: { ...label, marginBottom: 4 } }, "Giao việc"),
        "Bấm vào một agent trong văn phòng rồi chọn “Giao việc”, hoặc kéo issue lên agent."),
      h("a", { href: `${OFFICE}?company=${encodeURIComponent(companyId)}`, target: "_blank", rel: "noopener noreferrer", style: { fontSize: 13, color: "inherit" } }, "Mở toàn màn hình ↗")));
}

export function OfficeSidebarLink() {
  const nav = useHostNavigation();
  return h("a", { ...nav.linkProps("/office"), style: { display: "block", padding: "6px 12px", fontSize: 14, color: "inherit", textDecoration: "none" } }, "Văn phòng 3D");
}
