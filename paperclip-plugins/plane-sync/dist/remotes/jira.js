import { agentKeyFromLabels } from "../sync.js";

// Adapter Jira Cloud: chuyển issue Jira sang dạng chuẩn hoá mà sync.js dùng.
// Mô tả và bình luận Jira dùng định dạng ADF; trạng thái đổi qua "transition".
const PRIORITY_TO_JIRA = { critical: "Highest", high: "High", medium: "Medium", low: "Low" };
const PRIORITY_FROM_JIRA = { highest: "critical", high: "high", medium: "medium", low: "low", lowest: "low" };

const norm = (s) => (s ?? "").replace(/\r/g, "").replace(/[ \t]+\n/g, "\n").trim();

export function textToAdf(text) {
  const t = norm(text);
  const content = t
    ? t.split(/\n{2,}/).map((p) => ({
        type: "paragraph",
        content: p.split("\n").flatMap((line, i) => [...(i ? [{ type: "hardBreak" }] : []), ...(line ? [{ type: "text", text: line }] : [])]),
      }))
    : [];
  return { type: "doc", version: 1, content };
}

export function adfToText(adf) {
  if (!adf) return "";
  if (typeof adf === "string") return norm(adf);
  const walk = (n) => {
    if (n.type === "text") return n.text ?? "";
    if (n.type === "hardBreak") return "\n";
    return (n.content ?? []).map(walk).join("");
  };
  return norm((adf.content ?? []).map(walk).join("\n\n"));
}

export function statusFromJira(status) {
  if (!status) return null;
  const name = (status.name ?? "").toLowerCase();
  if (name === "in review") return "in_review";
  if (name === "blocked") return "blocked";
  if (name === "backlog") return "backlog";
  if (["cancelled", "canceled", "won't do"].includes(name)) return "cancelled";
  const cat = status.statusCategory?.key;
  if (cat === "new") return "todo";
  if (cat === "indeterminate") return "in_progress";
  if (cat === "done") return "done";
  return null;
}

// Tên trạng thái Jira ưu tiên cho từng status Paperclip (thử lần lượt theo transition có sẵn).
const TARGET_NAMES = {
  backlog: ["backlog"],
  todo: ["to do", "selected for development", "todo"],
  in_progress: ["in progress"],
  in_review: ["in review", "in progress"],
  blocked: ["blocked"],
  done: ["done"],
  cancelled: ["cancelled", "canceled", "won't do"],
};

const FIELDS = ["summary", "description", "status", "priority", "labels"];

/** api: { search, get, create, update, transitions, transition, listComments, createComment } trên Jira REST v3. */
export function jiraRemote(api, { projectKey, issueType = "Task" }) {
  const view = (i) => ({
    id: i.id,
    title: i.fields.summary ?? "",
    desc: adfToText(i.fields.description),
    statusRaw: i.fields.status?.id,
    status: statusFromJira(i.fields.status),
    priority: PRIORITY_FROM_JIRA[(i.fields.priority?.name ?? "").toLowerCase()] ?? "medium",
    agentKey: agentKeyFromLabels(i.fields.labels),
  });
  async function moveTo(id, status) {
    const names = TARGET_NAMES[status];
    if (!names) return;
    const transitions = await api.transitions(id);
    for (const n of names) {
      const t = transitions.find((x) => (x.to?.name ?? x.name ?? "").toLowerCase() === n);
      if (t) return api.transition(id, t.id);
    }
  }
  const toFields = (f) => {
    const out = {};
    if ("title" in f) out.summary = f.title;
    if ("desc" in f) out.description = textToAdf(f.desc);
    if ("priority" in f) out.priority = { name: PRIORITY_TO_JIRA[f.priority] ?? "Medium" };
    return out;
  };
  return {
    name: "Jira",
    list: async () => (await api.search(`project = "${projectKey}" ORDER BY created ASC`, FIELDS)).map(view),
    create: async (f) => {
      const { id } = await api.create({ project: { key: projectKey }, issuetype: { name: issueType }, ...toFields(f) });
      let issue = view(await api.get(id, FIELDS));
      if (f.status && issue.status !== f.status) {
        // Issue đã tồn tại: không được ném lỗi ở đây, nếu không sync.js mất liên kết và lượt
        // sau nhập nó về Paperclip thành task trùng. Trạng thái lệch sẽ được đẩy lại ở lượt sau.
        try {
          await moveTo(id, f.status);
          issue = view(await api.get(id, FIELDS));
        } catch { /* giữ issue với trạng thái hiện tại */ }
      }
      return issue;
    },
    update: async (id, f, current) => {
      const fields = toFields(f);
      if (Object.keys(fields).length) await api.update(id, fields);
      if ("status" in f && current?.status !== f.status) await moveTo(id, f.status);
      return view(await api.get(id, FIELDS));
    },
    listComments: async (id) => (await api.listComments(id)).map((c) => ({ id: c.id, text: adfToText(c.body) })),
    createComment: async (id, text) => api.createComment(id, textToAdf(text)),
  };
}
