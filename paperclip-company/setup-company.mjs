// Tạo công ty + mục tiêu + project + toàn bộ agent trong Paperclip (local_trusted).
// Chạy: node setup-company.mjs   (server Paperclip phải đang chạy ở :3100)
// Idempotent: bỏ qua công ty/agent đã tồn tại cùng tên.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { company, agents, buildInstructions, runtimeFor } from "./org.mjs";

const API = process.env.PAPERCLIP_API || "http://localhost:3100/api";
const HERE = dirname(fileURLToPath(import.meta.url));
const WORKSPACE = resolve(HERE, ".."); // repo QLDA_PM là nơi agent làm việc

async function api(method, path, body) {
  const res = await fetch(API + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${text.slice(0, 500)}`);
  return text ? JSON.parse(text) : null;
}
const list = (x) => (Array.isArray(x) ? x : x?.items || x?.data || []);

// 1. Công ty
let co = list(await api("GET", "/companies")).find((c) => c.name === company.name);
if (!co) {
  co = await api("POST", "/companies", {
    name: company.name,
    description: company.description,
    budgetMonthlyCents: company.budgetMonthlyCents,
  });
  console.log("✔ Tạo công ty", co.name, co.id);
} else console.log("• Công ty đã có", co.id);
const C = `/companies/${co.id}`;

// 2. Mục tiêu công ty
let goal = list(await api("GET", `${C}/goals`)).find((g) => g.title === company.goal.title);
if (!goal) {
  goal = await api("POST", `${C}/goals`, { ...company.goal, level: "company", status: "active" });
  console.log("✔ Tạo mục tiêu", goal.title);
}

// 3. Agents (theo thứ tự cấp trên trước)
const byKey = Object.fromEntries(agents.map((a) => [a.key, a]));
const existing = list(await api("GET", `${C}/agents`));
const ids = {};
mkdirSync(join(HERE, "agents"), { recursive: true });

for (const a of agents) {
  const instructions = buildInstructions(a, byKey);
  writeFileSync(join(HERE, "agents", `${a.key}.md`), instructions); // bản sao để xem/sửa
  const rt = runtimeFor(a.key);
  const { adapterType, ...rtConfig } = rt;
  const adapterConfig = { cwd: WORKSPACE, timeoutSec: 1800, ...rtConfig };
  const found = existing.find((x) => x.name === a.name);
  if (found) {
    ids[a.key] = found.id;
    // Đồng bộ runtime nếu org.mjs khác với agent đang chạy
    const differs = found.adapterType !== adapterType ||
      Object.entries(rtConfig).some(([k, v]) => found.adapterConfig?.[k] !== v);
    if (differs) {
      if (found.adapterType === adapterType) {
        // Cùng adapter: chỉ merge field runtime, giữ nguyên các field Paperclip tự thêm
        await api("PATCH", `/agents/${found.id}`, { adapterConfig: { ...found.adapterConfig, ...adapterConfig } });
      } else {
        await api("PATCH", `/agents/${found.id}`, { adapterType, adapterConfig, replaceAdapterConfig: true });
      }
      console.log(`↻ ${a.name}: ${found.adapterType}/${found.adapterConfig?.model}/${found.adapterConfig?.engine ?? "acp"} → ${adapterType}/${rt.model}/${rt.engine ?? "acp"}`);
    } else console.log("• Agent đã có", a.name);
    if (a.skills?.length) {
      await api("POST", `/agents/${found.id}/skills/sync`, { mode: "add", desiredSkills: a.skills });
    }
    continue;
  }
  const body = {
    name: a.name,
    role: a.role,
    title: a.title,
    reportsTo: a.reportsTo ? ids[a.reportsTo] : null,
    capabilities: a.capabilities,
    adapterType,
    adapterConfig,
    instructionsBundle: { entryFile: "AGENTS.md", files: { "AGENTS.md": instructions } },
    budgetMonthlyCents: a.budget,
    ...(a.skills?.length ? { desiredSkills: a.skills } : {}),
    metadata: { department: a.dept, orgKey: a.key },
  };
  let created;
  try {
    created = await api("POST", `${C}/agents`, body);
  } catch (e) {
    if (!String(e.message).includes("→ 409")) throw e;
    // Công ty bật "tạo agent cần Board duyệt": gửi yêu cầu tuyển, duyệt trong UI → Approvals.
    const hire = await api("POST", `${C}/agent-hires`, body);
    created = hire.agent ?? hire;
    console.log(`⏳ ${a.dept.padEnd(12)} ${a.name}: đã gửi yêu cầu tuyển, chờ Board duyệt`);
    ids[a.key] = created.id;
    continue;
  }
  ids[a.key] = created.id;
  console.log(`✔ ${a.dept.padEnd(12)} ${a.name} (${created.status ?? "created"})`);
}

// 4. Project gắn workspace là repo hiện tại, lead là CTO
const projects = list(await api("GET", `${C}/projects`));
if (!projects.find((p) => p.name === "QLDA_PM")) {
  await api("POST", `${C}/projects`, {
    name: "QLDA_PM",
    description: "Ứng dụng quản lý dự án",
    goalIds: [goal.id],
    status: "planned",
    leadAgentId: ids.cto,
    workspace: { name: "qlda-pm", cwd: WORKSPACE, isPrimary: true },
  });
  console.log("✔ Tạo project QLDA_PM");
}

// 5. Chính sách ngân sách: agent chạy bằng subscription (CLI) nên chi phí luôn $0
// và lượt chạy bị hủy giữa chừng không có hoá đơn → hard stop sẽ dừng oan cả công ty.
// Chỉ cảnh báo ở 80%, không dừng cứng. Bật lại hardStopEnabled nếu chuyển sang API key.
const overview = await api("GET", `${C}/budgets/overview`);
for (const p of overview.policies) {
  if (p.hardStopEnabled === false && p.unpricedUsagePolicy === "allow") continue;
  await api("POST", `${C}/budgets/policies`, {
    scopeType: p.scopeType, scopeId: p.scopeId, metric: p.metric, windowKind: p.windowKind,
    amount: p.amount, warnPercent: p.warnPercent, notifyEnabled: p.notifyEnabled,
    hardStopEnabled: false, unpricedUsagePolicy: "allow",
  });
  console.log(`↻ Ngân sách ${p.scopeName}: tắt hard stop`);
}

console.log(`\nXong. Mở http://localhost:3100 → công ty "${co.name}".`);
