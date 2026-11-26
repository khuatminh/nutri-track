import { agentKeyFromLabels } from "../sync.js";

// Adapter Plane: chuyển task Plane sang dạng chuẩn hoá mà sync.js dùng.
const PRIORITY_TO_PLANE = { critical: "urgent", high: "high", medium: "medium", low: "low" };
export const PRIORITY_FROM_PLANE = { urgent: "critical", high: "high", medium: "medium", low: "low", none: "medium" };
const GROUP_FROM_PLANE = { backlog: "backlog", triage: "backlog", unstarted: "todo", started: "in_progress", completed: "done", cancelled: "cancelled" };
const GROUP_TO_PLANE = { backlog: "backlog", todo: "unstarted", in_progress: "started", in_review: "started", done: "completed", cancelled: "cancelled" };

const norm = (s) => (s ?? "").replace(/\r/g, "").replace(/[ \t]+\n/g, "\n").trim();

export function textToHtml(text) {
  const esc = norm(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  if (!esc) return "<p></p>"; // Plane trả 400 "Invalid HTML passed" với chuỗi rỗng
  return esc.split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, "<br />")}</p>`).join("");
}

export function htmlToText(html) {
  return norm(
    (html ?? "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>\s*<p[^>]*>/gi, "\n\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&nbsp;/g, " ")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/&amp;/g, "&"),
  );
}

export function statusFromPlane(state) {
  if (!state) return null;
  const name = (state.name ?? "").toLowerCase();
  if (name === "in review") return "in_review";
  if (name === "blocked") return "blocked";
  return GROUP_FROM_PLANE[state.group] ?? null;
}

// Chọn state Plane cho status Paperclip; null = giữ nguyên state hiện tại.
export function pickPlaneState(status, states, currentStateId) {
  const current = states.find((s) => s.id === currentStateId);
  if (current && statusFromPlane(current) === status) return current.id;
  const byName = (n) => states.find((s) => (s.name ?? "").toLowerCase() === n);
  if (status === "in_review" && byName("in review")) return byName("in review").id;
  if (status === "blocked") return byName("blocked")?.id ?? null;
  const group = GROUP_TO_PLANE[status];
  if (!group) return null;
  if (current && current.group === group) return current.id;
  const inGroup = states.filter((s) => s.group === group);
  return (inGroup.find((s) => s.default) ?? inGroup[0])?.id ?? null;
}

/** api: { listStates, listLabels, list, create, update, listComments, createComment } trên Plane REST. */
export function planeRemote(api) {
  let statesPromise = null;
  const states = () => (statesPromise ??= api.listStates());
  // Plane trả label của issue dưới dạng id; tên lấy từ /labels/ (mỗi lượt sync dựng remote mới nên không cũ).
  let labelsPromise = null;
  const labelNames = () => (labelsPromise ??= Promise.resolve(api.listLabels?.() ?? []).then((ls) => new Map(ls.map((l) => [l.id, l.name]))));
  const view = async (i) => {
    const [st, names] = await Promise.all([states(), labelNames()]);
    return {
      id: i.id,
      title: i.name ?? "",
      desc: htmlToText(i.description_html),
      statusRaw: i.state,
      status: statusFromPlane(st.find((s) => s.id === i.state)),
      priority: PRIORITY_FROM_PLANE[i.priority] ?? "medium",
      agentKey: agentKeyFromLabels((i.labels ?? i.label_ids ?? []).map((l) => (typeof l === "object" ? l?.name : names.get(l) ?? l))),
    };
  };
  const toPlane = async (fields, currentStateId) => {
    const out = {};
    if ("title" in fields) out.name = fields.title;
    if ("desc" in fields) out.description_html = textToHtml(fields.desc);
    if ("priority" in fields) out.priority = PRIORITY_TO_PLANE[fields.priority] ?? "none";
    if ("status" in fields) {
      const target = pickPlaneState(fields.status, await states(), currentStateId);
      if (target && target !== currentStateId) out.state = target;
    }
    return out;
  };
  return {
    name: "Plane",
    list: async () => Promise.all((await api.list()).map(view)),
    create: async (fields) => view(await api.create(await toPlane(fields, null))),
    update: async (id, fields, current) => {
      const patch = await toPlane(fields, current?.statusRaw);
      return Object.keys(patch).length ? view(await api.update(id, patch)) : current;
    },
    listComments: async (id) => (await api.listComments(id)).map((c) => ({ id: c.id, text: htmlToText(c.comment_html) })),
    createComment: async (id, text) => api.createComment(id, textToHtml(text)),
  };
}
