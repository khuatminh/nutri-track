// Cấu hình plugin: đọc khóa Plane (~/.config/plane/api-key) và token Jira
// (~/.config/jira/api-token, email ở ~/.config/jira/email), lưu vào Secrets của Paperclip,
// rồi ghép project Paperclip "Sync Test" với Plane "SYNC" và Jira "SYNC".
// Khóa không bao giờ được in ra. Thiếu file Jira thì chỉ cấu hình Plane.
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";

const API = "http://localhost:3100/api";
const COMPANY = "d8dab672-c300-4eed-a4ec-04b1000b73d0";
const PC_PROJECT = "df42b440-6b53-4bc3-8739-395c03c1d40f"; // Sync Test
const PLANE = { planeBaseUrl: "https://api.plane.so", planeWorkspaceSlug: "qldapm123", planeProjectId: "fc802257-c4bf-4a53-a8de-db7d38789971" }; // SYNC
const JIRA = { jiraBaseUrl: "https://qldapm2026123.atlassian.net", jiraProjectKey: "SYNC" };

const read = (p) => (existsSync(`${homedir()}/${p}`) ? readFileSync(`${homedir()}/${p}`, "utf8").trim() : "");

async function api(path, init = {}) {
  const res = await fetch(API + path, { ...init, headers: { "Content-Type": "application/json" } });
  const body = await res.text();
  if (!res.ok) throw new Error(`${init.method ?? "GET"} ${path} -> ${res.status} ${body.slice(0, 300)}`);
  return body ? JSON.parse(body) : null;
}

async function upsertSecret(name, value, description) {
  const list = await api(`/companies/${COMPANY}/secrets`);
  const found = (list.secrets ?? list).find((s) => s.name === name);
  if (found) {
    await api(`/secrets/${found.id}/rotate`, { method: "POST", body: JSON.stringify({ value }) });
    return found;
  }
  return api(`/companies/${COMPANY}/secrets`, { method: "POST", body: JSON.stringify({ name, value, description }) });
}

const config = { companyId: COMPANY, paperclipProjectId: PC_PROJECT };

const planeKey = read(".config/plane/api-key");
if (planeKey) {
  const probe = await fetch(`${PLANE.planeBaseUrl}/api/v1/workspaces/${PLANE.planeWorkspaceSlug}/projects/${PLANE.planeProjectId}/states/`, { headers: { "X-API-Key": planeKey } });
  if (!probe.ok) throw new Error(`Khóa Plane không dùng được: HTTP ${probe.status}`);
  const s = await upsertSecret("plane-api-key", planeKey, "Plane API key cho plugin qlda.plane-sync");
  Object.assign(config, PLANE, { planeApiKey: { type: "secret_ref", secretId: s.id } });
}

const jiraToken = read(".config/jira/api-token");
const jiraEmail = read(".config/jira/email");
if (jiraToken && jiraEmail) {
  const auth = `Basic ${Buffer.from(`${jiraEmail}:${jiraToken}`).toString("base64")}`;
  const probe = await fetch(`${JIRA.jiraBaseUrl}/rest/api/3/project/${JIRA.jiraProjectKey}`, { headers: { Authorization: auth, Accept: "application/json" } });
  if (!probe.ok) throw new Error(`Token Jira không dùng được: HTTP ${probe.status}`);
  const s = await upsertSecret("jira-api-token", jiraToken, "Jira API token cho plugin qlda.plane-sync");
  Object.assign(config, JIRA, { jiraEmail, jiraApiToken: { type: "secret_ref", secretId: s.id } });
}

const plugins = await api("/plugins");
const plugin = (plugins.plugins ?? plugins).find((p) => p.pluginKey === "qlda.plane-sync");
if (!plugin) throw new Error("Chưa cài plugin qlda.plane-sync");
await api(`/plugins/${plugin.id}/config`, { method: "POST", body: JSON.stringify({ companyId: COMPANY, configJson: config }) });
console.log(`OK: plugin ${plugin.id} -> Plane ${config.planeApiKey ? "bật" : "tắt"}, Jira ${config.jiraApiToken ? "bật" : "tắt"}`);
