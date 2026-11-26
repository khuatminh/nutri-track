// Logic đồng bộ thuần giữa Paperclip (trung tâm) và MỘT hệ thống ngoài (Plane hoặc Jira).
// Mỗi hệ thống ngoài là một "remote" adapter trả về dữ liệu đã chuẩn hoá:
//   { id, title, desc, status, statusRaw, priority }
// trong đó status/priority dùng từ vựng Paperclip, statusRaw là id trạng thái gốc để
// phát hiện thay đổi. Mỗi cặp task giữ snapshot lần đồng bộ trước của từng phía:
// phía nào khác snapshot là phía vừa sửa; hai phía cùng sửa một trường thì Paperclip thắng.

export const prefixFrom = (name) => `[Từ ${name}] `;
const norm = (s) => (s ?? "").replace(/\r/g, "").replace(/[ \t]+\n/g, "\n").trim();

// Paperclip từ chối in_progress/in_review khi task chưa có người phụ trách. Người phụ trách
// chỉ đi một chiều remote → Paperclip, qua label "agent:<tên>" (xem agentIdFor).
const needsAssignee = (status) => status === "in_progress" || status === "in_review";
const hasAssignee = (i) => Boolean(i.assigneeAgentId || i.assigneeUserId);

const pcView = (i) => ({ title: i.title ?? "", desc: norm(i.description), status: i.status, priority: i.priority ?? "medium" });
const remoteView = (r) => ({ title: r.title ?? "", desc: norm(r.desc), statusRaw: r.statusRaw, priority: r.priority ?? "medium", agentKey: r.agentKey ?? null });

// Label "agent:<tên>" (vd. agent:ceo, agent:backend-dev-1) chọn agent nhận task trong Paperclip.
export const agentKeyFromLabels = (labels) => {
  for (const l of labels ?? []) {
    const m = /^agent[:_-](.+)$/i.exec(l);
    if (m) return m[1].toLowerCase();
  }
  return null;
};

// Tên agent → khoá so với label: bỏ dấu, chữ thường, ký tự khác chữ/số thành "-".
export const agentSlug = (name) =>
  (name ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Một lượt đồng bộ Paperclip ↔ một remote. state: { links: { [pcIssueId]: link } } lưu bền.
 * remote.name dùng để gắn nhãn bình luận ("[Từ Plane] ...").
 */
export async function reconcile({ pc, remote, state, agentIdFor = () => null }) {
  const stats = { created: 0, imported: 0, pushed: 0, pulled: 0, commentsOut: 0, commentsIn: 0, statusSkipped: 0, agentUnknown: 0 };
  const resolveAgent = (key) => {
    if (!key) return null;
    const id = agentIdFor(key);
    if (!id) stats.agentUnknown++;
    return id;
  };
  state.links ??= {};
  const [pcIssues, remoteIssues] = await Promise.all([pc.list(), remote.list()]);
  const remoteById = new Map(remoteIssues.map((i) => [i.id, i]));
  const linkedRemoteIds = new Set(Object.values(state.links).map((l) => l.remoteId));

  for (const issue of pcIssues) {
    let link = state.links[issue.id];
    let r = link ? remoteById.get(link.remoteId) : null;
    if (!link) {
      const v = pcView(issue);
      r = await remote.create(v);
      // Nếu remote chưa nhận đúng trạng thái (vd. Jira chuyển trạng thái lỗi), ghi snapshot Paperclip
      // theo trạng thái remote để lượt sau thấy "Paperclip khác" và đẩy lại.
      const pcSnap = r.status && r.status !== v.status ? { ...v, status: r.status } : v;
      link = state.links[issue.id] = { remoteId: r.id, pc: pcSnap, remote: remoteView(r), comments: { pc: [], remote: [] } };
      linkedRemoteIds.add(r.id);
      stats.created++;
    } else if (r) {
      await mergeFields({ issue, r, link, pc, remote, stats, resolveAgent });
    }
    if (r) await syncComments({ pcId: issue.id, link, pc, remote, stats });
  }

  for (const r of remoteIssues) {
    if (linkedRemoteIds.has(r.id)) continue;
    const assigneeAgentId = resolveAgent(r.agentKey);
    const created = await pc.create({
      title: r.title,
      description: norm(r.desc),
      status: !r.status || (needsAssignee(r.status) && !assigneeAgentId) ? "todo" : r.status,
      priority: r.priority ?? "medium",
      ...(assigneeAgentId ? { assigneeAgentId } : {}),
    });
    const link = state.links[created.id] = { remoteId: r.id, pc: pcView(created), remote: remoteView(r), comments: { pc: [], remote: [] } };
    if (!assigneeAgentId) link.remote.agentKey = null; // label chưa khớp agent: lượt sau thử lại
    stats.imported++;
    await syncComments({ pcId: created.id, link, pc, remote, stats });
  }
  return stats;
}

async function mergeFields({ issue, r, link, pc, remote, stats, resolveAgent }) {
  const p = pcView(issue);
  const q = remoteView(r);
  const toRemote = {};
  const toPc = {};
  let pendingStatusRaw;
  let pendingAgentKey;
  for (const f of ["title", "desc", "priority"]) {
    if (p[f] !== link.pc[f]) toRemote[f] = p[f];
    else if (q[f] !== link.remote[f]) toPc[f === "desc" ? "description" : f] = q[f];
  }
  // Label agent mới trên remote → giao task trong Paperclip (một chiều; bỏ label không gỡ người nhận).
  if (q.agentKey && q.agentKey !== link.remote.agentKey) {
    const agentId = resolveAgent(q.agentKey);
    if (!agentId) pendingAgentKey = link.remote.agentKey; // chưa có agent khớp: lượt sau thử lại
    else if (agentId !== issue.assigneeAgentId) toPc.assigneeAgentId = agentId;
  }
  const assigned = hasAssignee(issue) || Boolean(toPc.assigneeAgentId);
  if (p.status !== link.pc.status) {
    if (r.status !== p.status) toRemote.status = p.status;
  } else if (q.statusRaw !== link.remote.statusRaw && r.status && r.status !== p.status) {
    // Thiếu người nhận: giữ statusRaw cũ để lượt sau thử lại khi task đã được giao.
    if (needsAssignee(r.status) && !assigned) { stats.statusSkipped++; pendingStatusRaw = link.remote.statusRaw; }
    else toPc.status = r.status;
  }

  let newPc = issue;
  let newR = r;
  if (Object.keys(toRemote).length) { newR = await remote.update(r.id, toRemote, r); stats.pushed++; }
  if (Object.keys(toPc).length) { newPc = await pc.update(issue.id, toPc); stats.pulled++; }
  link.pc = pcView(newPc);
  link.remote = remoteView(newR);
  if (pendingStatusRaw !== undefined) link.remote.statusRaw = pendingStatusRaw;
  if (pendingAgentKey !== undefined) link.remote.agentKey = pendingAgentKey;
}

async function syncComments({ pcId, link, pc, remote, stats }) {
  const seenPc = new Set(link.comments.pc);
  const seenRemote = new Set(link.comments.remote);
  const own = prefixFrom(remote.name);
  const [pcComments, remoteComments] = await Promise.all([pc.listComments(pcId), remote.listComments(link.remoteId)]);
  for (const c of pcComments) {
    if (seenPc.has(c.id)) continue;
    seenPc.add(c.id);
    const body = c.body ?? "";
    if (body.startsWith(own)) continue; // vốn đến từ chính remote này
    // Bình luận chuyển từ hệ thống khác (đã có nhãn "[Từ ...]") giữ nguyên nhãn gốc.
    const made = await remote.createComment(link.remoteId, body.startsWith("[Từ ") ? body : prefixFrom("Paperclip") + body);
    seenRemote.add(made.id);
    stats.commentsOut++;
  }
  for (const c of remoteComments) {
    if (seenRemote.has(c.id)) continue;
    seenRemote.add(c.id);
    if (c.text.startsWith("[Từ ")) continue; // do plugin tạo ở lượt trước khi state chưa kịp lưu
    const made = await pc.createComment(pcId, own + c.text);
    seenPc.add(made.id);
    stats.commentsIn++;
  }
  link.comments = { pc: [...seenPc], remote: [...seenRemote] };
}
