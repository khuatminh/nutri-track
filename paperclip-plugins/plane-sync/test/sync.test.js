import test from "node:test";
import assert from "node:assert/strict";
import { reconcile } from "../dist/sync.js";
import { planeRemote, htmlToText, textToHtml } from "../dist/remotes/plane.js";
import { jiraRemote, adfToText, textToAdf } from "../dist/remotes/jira.js";
import { agentSlug, agentKeyFromLabels } from "../dist/sync.js";

let n = 0;
const nid = (p) => `${p}${++n}`;

function fakePaperclip({ strict = false } = {}) {
  const issues = new Map(), comments = new Map();
  const check = (i) => {
    if (strict && ["in_progress", "in_review"].includes(i.status) && !i.assigneeAgentId) throw new Error("in_progress issues require an assignee");
  };
  return {
    issues, comments,
    list: async () => [...issues.values()],
    create: async (d) => { const i = { id: nid("pc"), status: "todo", priority: "medium", ...d }; check(i); issues.set(i.id, i); return i; },
    update: async (id, patch) => { const i = { ...issues.get(id), ...patch }; check(i); issues.set(id, i); return i; },
    listComments: async (id) => comments.get(id) ?? [],
    createComment: async (id, body) => { const c = { id: nid("pcc"), body }; comments.set(id, [...(comments.get(id) ?? []), c]); return c; },
  };
}

const PLANE_STATES = [
  { id: "s-back", name: "Backlog", group: "backlog" },
  { id: "s-todo", name: "Todo", group: "unstarted", default: true },
  { id: "s-prog", name: "In Progress", group: "started" },
  { id: "s-done", name: "Done", group: "completed" },
  { id: "s-canc", name: "Cancelled", group: "cancelled" },
];

function fakePlaneApi() {
  const issues = new Map(), comments = new Map();
  return {
    issues, comments,
    labels: [{ id: "lb-ceo", name: "agent:ceo" }, { id: "lb-ui", name: "frontend" }],
    listStates: async () => PLANE_STATES,
    listLabels: async function () { return this.labels; },
    list: async () => [...issues.values()],
    create: async (d) => { const i = { id: nid("pl"), state: "s-todo", priority: "none", ...d }; issues.set(i.id, i); return i; },
    update: async (id, patch) => { const i = { ...issues.get(id), ...patch }; issues.set(id, i); return i; },
    listComments: async (id) => comments.get(id) ?? [],
    createComment: async (id, html) => { const c = { id: nid("plc"), comment_html: html }; comments.set(id, [...(comments.get(id) ?? []), c]); return c; },
  };
}

const JIRA_STATUSES = {
  backlog: { id: "10068", name: "Backlog", statusCategory: { key: "new" } },
  sel: { id: "10066", name: "Selected for Development", statusCategory: { key: "new" } },
  prog: { id: "3", name: "In Progress", statusCategory: { key: "indeterminate" } },
  done: { id: "10067", name: "Done", statusCategory: { key: "done" } },
};

function fakeJiraApi() {
  const issues = new Map(), comments = new Map();
  const PRIOS = { Highest: 1, High: 2, Medium: 3, Low: 4, Lowest: 5 };
  return {
    issues, comments,
    search: async () => [...issues.values()],
    get: async (id) => structuredClone(issues.get(id)),
    create: async (fields) => {
      const id = nid("j");
      issues.set(id, { id, fields: { summary: fields.summary, description: fields.description, priority: fields.priority ?? { name: "Medium" }, status: JIRA_STATUSES.backlog } });
      assert.ok(PRIOS[(fields.priority ?? { name: "Medium" }).name]);
      return { id };
    },
    update: async (id, fields) => { const i = issues.get(id); Object.assign(i.fields, fields); return null; },
    transitions: async () => Object.values(JIRA_STATUSES).map((s) => ({ id: `t-${s.id}`, name: s.name, to: s })),
    transition: async (id, tid) => { issues.get(id).fields.status = Object.values(JIRA_STATUSES).find((s) => `t-${s.id}` === tid); return null; },
    listComments: async (id) => comments.get(id) ?? [],
    createComment: async (id, body) => { const c = { id: nid("jc"), body }; comments.set(id, [...(comments.get(id) ?? []), c]); return c; },
  };
}

const zeroStats = async () => ({ created: 0, imported: 0, pushed: 0, pulled: 0, commentsOut: 0, commentsIn: 0, statusSkipped: 0, agentUnknown: 0 });
const total = (s) => Object.values(s).reduce((a, b) => a + b, 0);

test("format round trips", () => {
  const t = "Dòng 1\nDòng 2\n\nĐoạn <2> & ok";
  assert.equal(htmlToText(textToHtml(t)), t);
  assert.equal(adfToText(textToAdf(t)), t);
});

test("Plane: two-way create, field merge, comments without echo", async () => {
  const pc = fakePaperclip(), api = fakePlaneApi(), remote = planeRemote(api), state = {};
  const a = await pc.create({ title: "Task A", description: "mô tả", status: "in_progress", priority: "high" });
  await api.create({ name: "Task B", description_html: "<p>từ Plane</p>", state: "s-done", priority: "urgent" });

  let s = await reconcile({ pc, remote, state });
  assert.equal(s.created, 1);
  assert.equal(s.imported, 1);
  const aPl = api.issues.get(state.links[a.id].remoteId);
  assert.equal(aPl.state, "s-prog");
  assert.equal(aPl.priority, "high");
  const b = [...pc.issues.values()].find((i) => i.title === "Task B");
  assert.deepEqual([b.status, b.priority, b.description], ["done", "critical", "từ Plane"]);

  assert.equal(total(await reconcile({ pc, remote, state })), 0);

  await pc.update(a.id, { status: "done" });
  await api.update(aPl.id, { name: "Task A (sửa trên Plane)" });
  await reconcile({ pc, remote, state });
  assert.equal(api.issues.get(aPl.id).state, "s-done");
  assert.equal(pc.issues.get(a.id).title, "Task A (sửa trên Plane)");

  await pc.createComment(a.id, "hỏi từ Paperclip");
  await api.createComment(aPl.id, "<p>trả lời từ Plane</p>");
  s = await reconcile({ pc, remote, state });
  assert.deepEqual([s.commentsOut, s.commentsIn], [1, 1]);
  assert.ok(pc.comments.get(a.id).some((c) => c.body === "[Từ Plane] trả lời từ Plane"));
  assert.equal(total(await reconcile({ pc, remote, state })), 0);
});

test("Plane In Progress on an unassigned task is skipped, not an error", async () => {
  const pc = fakePaperclip({ strict: true }), api = fakePlaneApi(), remote = planeRemote(api), state = {};
  const a = await pc.create({ title: "U", status: "todo" });
  await reconcile({ pc, remote, state });
  const pid = state.links[a.id].remoteId;
  await api.update(pid, { state: "s-prog", name: "U2" });
  const s = await reconcile({ pc, remote, state });
  assert.equal(s.statusSkipped, 1);
  assert.deepEqual([pc.issues.get(a.id).status, pc.issues.get(a.id).title], ["todo", "U2"]);
  // Vẫn chờ: chỉ đếm lại statusSkipped, không đổi gì khác.
  assert.deepEqual(await reconcile({ pc, remote, state }), { ...(await zeroStats()), statusSkipped: 1 });
  // Giao task xong, lượt sau kéo được In Progress về.
  pc.issues.set(a.id, { ...pc.issues.get(a.id), assigneeAgentId: "agent-1" });
  const s3 = await reconcile({ pc, remote, state });
  assert.equal(s3.pulled, 1);
  assert.equal(pc.issues.get(a.id).status, "in_progress");
  assert.equal(total(await reconcile({ pc, remote, state })), 0);
});

test("empty description becomes valid Plane HTML", () => {
  assert.equal(textToHtml(""), "<p></p>");
  assert.equal(htmlToText(textToHtml("")), "");
});

test("Jira: create with transition, pull status/priority, comments in ADF", async () => {
  const pc = fakePaperclip(), api = fakeJiraApi(), remote = jiraRemote(api, { projectKey: "SYNC" }), state = {};
  const a = await pc.create({ title: "J1", description: "dòng 1\n\ndòng 2", status: "done", priority: "critical" });
  await reconcile({ pc, remote, state });
  const j = api.issues.get(state.links[a.id].remoteId);
  assert.equal(j.fields.status.name, "Done");
  assert.equal(j.fields.priority.name, "Highest");
  assert.equal(adfToText(j.fields.description), "dòng 1\n\ndòng 2");

  j.fields.status = JIRA_STATUSES.sel;
  j.fields.priority = { name: "Low" };
  await reconcile({ pc, remote, state });
  assert.deepEqual([pc.issues.get(a.id).status, pc.issues.get(a.id).priority], ["todo", "low"]);

  await api.createComment(j.id, textToAdf("ghi chú trên Jira"));
  const s = await reconcile({ pc, remote, state });
  assert.equal(s.commentsIn, 1);
  assert.equal(total(await reconcile({ pc, remote, state })), 0);
});

test("Jira transition failing on create keeps the link and retries status next pass", async () => {
  const pc = fakePaperclip(), api = fakeJiraApi(), remote = jiraRemote(api, { projectKey: "SYNC" }), state = {};
  const realTransition = api.transition;
  api.transition = async () => { throw new Error("Invalid response status code 204"); };
  const a = await pc.create({ title: "T", status: "done" });
  await reconcile({ pc, remote, state });
  assert.equal(api.issues.size, 1);
  assert.ok(state.links[a.id]);
  api.transition = realTransition;
  const s = await reconcile({ pc, remote, state });
  assert.equal(s.created + s.imported, 0);
  assert.equal(api.issues.size, 1);
  assert.equal(pc.issues.size, 1);
  assert.equal([...api.issues.values()][0].fields.status.name, "Done");
});

test("hub: a Plane task reaches Jira through Paperclip, comment labels kept", async () => {
  const pc = fakePaperclip();
  const pApi = fakePlaneApi(), jApi = fakeJiraApi();
  const plane = planeRemote(pApi), jira = jiraRemote(jApi, { projectKey: "SYNC" });
  const sp = {}, sj = {};
  const t = await pApi.create({ name: "Từ Plane", description_html: "<p>x</p>", state: "s-todo", priority: "high" });
  await pApi.createComment(t.id, "<p>hello</p>");
  await reconcile({ pc, remote: plane, state: sp });
  await reconcile({ pc, remote: jira, state: sj });
  const [ji] = jApi.issues.values();
  assert.equal(ji.fields.summary, "Từ Plane");
  assert.equal(adfToText(jApi.comments.get(ji.id)[0].body), "[Từ Plane] hello");
  assert.equal(total(await reconcile({ pc, remote: plane, state: sp })), 0);
  assert.equal(total(await reconcile({ pc, remote: jira, state: sj })), 0);
});

test("Jira label agent:<tên> assigns the Paperclip task and lets In Progress through", async () => {
  const pc = fakePaperclip({ strict: true }), api = fakeJiraApi(), remote = jiraRemote(api, { projectKey: "SYNC" }), state = {};
  const agents = { ceo: "agent-ceo", "backend-dev-1": "agent-be1" };
  const agentIdFor = (k) => agents[agentSlug(k)] ?? null;

  // 1) Tạo trên Jira đã gắn label và đang In Progress → vào Paperclip có người nhận, giữ in_progress.
  const { id: j1 } = await api.create({ summary: "Có label" });
  Object.assign(api.issues.get(j1).fields, { labels: ["agent:CEO"], status: JIRA_STATUSES.prog });
  let s = await reconcile({ pc, remote, state, agentIdFor });
  const t1 = [...pc.issues.values()].find((i) => i.title === "Có label");
  assert.deepEqual([t1.assigneeAgentId, t1.status, s.imported], ["agent-ceo", "in_progress", 1]);

  // 2) Task đã link, chưa giao: thêm label + chuyển In Progress cùng lúc → giao rồi lên in_progress.
  const { id: j2 } = await api.create({ summary: "Gắn label sau" });
  await reconcile({ pc, remote, state, agentIdFor });
  Object.assign(api.issues.get(j2).fields, { labels: ["agent-backend-dev-1"], status: JIRA_STATUSES.prog });
  s = await reconcile({ pc, remote, state, agentIdFor });
  const t2 = [...pc.issues.values()].find((i) => i.title === "Gắn label sau");
  assert.deepEqual([t2.assigneeAgentId, t2.status, s.statusSkipped], ["agent-be1", "in_progress", 0]);

  // 3) Label không khớp agent nào: không giao, đếm agentUnknown, và thử lại khi agent xuất hiện.
  const { id: j3 } = await api.create({ summary: "Sai tên" });
  await reconcile({ pc, remote, state, agentIdFor });
  api.issues.get(j3).fields.labels = ["agent:designer"];
  s = await reconcile({ pc, remote, state, agentIdFor });
  const t3 = () => [...pc.issues.values()].find((i) => i.title === "Sai tên");
  assert.deepEqual([t3().assigneeAgentId, s.agentUnknown], [undefined, 1]);
  agents.designer = "agent-ux";
  await reconcile({ pc, remote, state, agentIdFor });
  assert.equal(t3().assigneeAgentId, "agent-ux");
  assert.equal(total(await reconcile({ pc, remote, state, agentIdFor })), 0);
});

test("agent label parsing and name slugs", () => {
  assert.equal(agentKeyFromLabels(["frontend", "agent:QA-Lead"]), "qa-lead");
  assert.equal(agentKeyFromLabels(["frontend"]), null);
  assert.equal(agentSlug("Tester (Manual/Exploratory)"), "tester-manual-exploratory");
  assert.equal(agentSlug("SEO & Growth"), "seo-growth");
});

test("Plane label agent:<tên> (label ids) assigns the Paperclip task and lets In Progress through", async () => {
  const pc = fakePaperclip({ strict: true }), state = {};
  const api = fakePlaneApi();
  const agentIdFor = (k) => ({ ceo: "agent-ceo", "qa-lead": "agent-qa" })[agentSlug(k)] ?? null;
  const run = () => reconcile({ pc, remote: planeRemote(api), state, agentIdFor }); // remote mới mỗi lượt như worker

  await api.create({ name: "P1", labels: ["lb-ui", "lb-ceo"], state: "s-prog" });
  let s = await run();
  const t1 = [...pc.issues.values()].find((i) => i.title === "P1");
  assert.deepEqual([t1.assigneeAgentId, t1.status, s.imported], ["agent-ceo", "in_progress", 1]);

  // Label tạo sau trên Plane (id mới) vẫn được nhận ở lượt sau.
  const p2 = await api.create({ name: "P2" });
  await run();
  api.labels.push({ id: "lb-qa", name: "agent:QA-Lead" });
  await api.update(p2.id, { labels: ["lb-qa"], state: "s-prog" });
  s = await run();
  const t2 = [...pc.issues.values()].find((i) => i.title === "P2");
  assert.deepEqual([t2.assigneeAgentId, t2.status, s.statusSkipped], ["agent-qa", "in_progress", 0]);
  assert.equal(total(await run()), 0);
});
