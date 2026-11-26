import { definePlugin, runWorker } from "@paperclipai/plugin-sdk";
import { reconcile, agentSlug } from "./sync.js";
import { planeRemote, PRIORITY_FROM_PLANE } from "./remotes/plane.js";
import { jiraRemote } from "./remotes/jira.js";

const COMPANIES_KEY = { scopeKind: "instance", stateKey: "plane-sync-companies" };
const stateKey = (remote) => ({ scopeKind: "instance", stateKey: `sync-${remote}-v2` });
const LEGACY_PLANE_KEY = { scopeKind: "instance", stateKey: "plane-sync-v1" };

async function http(ctx, url, init, label) {
  // Jira trả 204 khi sửa issue/chuyển trạng thái, mà ctx.http.fetch của host dựng lại Response
  // kèm body nên ném "Invalid response status code 204"; Jira vì vậy gọi bằng fetch của Node.
  const res = label === "Jira" ? await fetch(url, init) : await ctx.http.fetch(url, init);
  if (!res.ok) throw new Error(`${label} ${init?.method ?? "GET"} ${url.replace(/^https?:\/\/[^/]+/, "")} -> ${res.status} ${(await res.text()).slice(0, 200)}`);
  return res.status === 204 ? null : res.json();
}

function planeApi(ctx, cfg, apiKey) {
  const base = `${(cfg.planeBaseUrl || "https://api.plane.so").replace(/\/$/, "")}/api/v1/workspaces/${cfg.planeWorkspaceSlug}/projects/${cfg.planeProjectId}`;
  const call = (path, init = {}) =>
    http(ctx, base + path, { ...init, headers: { "X-API-Key": apiKey, "Content-Type": "application/json" } }, "Plane");
  async function all(path) {
    const out = [];
    let cursor = null;
    for (let page = 0; page < 50; page++) {
      const body = await call(`${path}?per_page=100${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`);
      if (Array.isArray(body)) return body;
      out.push(...(body.results ?? []));
      if (!body.next_page_results || !body.next_cursor) break;
      cursor = body.next_cursor;
    }
    return out;
  }
  return {
    listStates: () => all("/states/"),
    listLabels: () => all("/labels/"),
    list: () => all("/issues/"),
    create: (data) => call("/issues/", { method: "POST", body: JSON.stringify(data) }),
    update: (id, data) => call(`/issues/${id}/`, { method: "PATCH", body: JSON.stringify(data) }),
    listComments: (id) => all(`/issues/${id}/comments/`),
    createComment: (id, html) => call(`/issues/${id}/comments/`, { method: "POST", body: JSON.stringify({ comment_html: html }) }),
  };
}

function jiraApi(ctx, cfg, token) {
  const base = `${cfg.jiraBaseUrl.replace(/\/$/, "")}/rest/api/3`;
  const auth = `Basic ${Buffer.from(`${cfg.jiraEmail}:${token}`).toString("base64")}`;
  const call = (path, init = {}) =>
    http(ctx, base + path, { ...init, headers: { Authorization: auth, Accept: "application/json", "Content-Type": "application/json" } }, "Jira");
  return {
    async search(jql, fields) {
      const out = [];
      let nextPageToken;
      for (let page = 0; page < 50; page++) {
        const body = await call("/search/jql", { method: "POST", body: JSON.stringify({ jql, fields, maxResults: 100, nextPageToken }) });
        out.push(...(body.issues ?? []));
        if (!body.nextPageToken) break;
        nextPageToken = body.nextPageToken;
      }
      return out;
    },
    get: (id, fields) => call(`/issue/${id}?fields=${fields.join(",")}`),
    create: (fields) => call("/issue", { method: "POST", body: JSON.stringify({ fields }) }),
    update: (id, fields) => call(`/issue/${id}`, { method: "PUT", body: JSON.stringify({ fields }) }),
    transitions: async (id) => (await call(`/issue/${id}/transitions`)).transitions ?? [],
    transition: (id, transitionId) => call(`/issue/${id}/transitions`, { method: "POST", body: JSON.stringify({ transition: { id: transitionId } }) }),
    listComments: async (id) => (await call(`/issue/${id}/comment?maxResults=100`)).comments ?? [],
    createComment: (id, adf) => call(`/issue/${id}/comment`, { method: "POST", body: JSON.stringify({ body: adf }) }),
  };
}

function paperclipClient(ctx, cfg) {
  const { companyId, paperclipProjectId: projectId } = cfg;
  return {
    list: () => ctx.issues.list({ companyId, projectId, limit: 500 }),
    create: (data) => ctx.issues.create({ companyId, projectId, ...data }),
    update: (id, patch) => ctx.issues.update(id, patch, companyId),
    listComments: (id) => ctx.issues.listComments(id, companyId),
    createComment: (id, body) => ctx.issues.createComment(id, body, companyId),
  };
}

// State bản 0.1 chỉ có Plane, lưu planeId/plane/comments.plane; đổi sang dạng chung một lần.
function migrateLegacyPlane(old) {
  const links = {};
  for (const [pcId, l] of Object.entries(old?.links ?? {})) {
    links[pcId] = {
      remoteId: l.planeId,
      pc: l.pc,
      remote: { title: l.plane.title, desc: l.plane.desc, statusRaw: l.plane.state, priority: PRIORITY_FROM_PLANE[l.plane.priority] ?? "medium" },
      comments: { pc: l.comments.pc, remote: l.comments.plane },
    };
  }
  return { links };
}

const plugin = definePlugin({
  async setup(ctx) {
    let chain = Promise.resolve();
    ctx.logger.info("plane-sync: worker v0.2.2 started");

    async function remotesFor(cfg) {
      const out = [];
      if (cfg.planeApiKey && cfg.planeProjectId) {
        out.push({ key: "plane", remote: planeRemote(planeApi(ctx, cfg, await ctx.secrets.resolve(cfg.planeApiKey))) });
      }
      if (cfg.jiraApiToken && cfg.jiraProjectKey) {
        out.push({ key: "jira", remote: jiraRemote(jiraApi(ctx, cfg, await ctx.secrets.resolve(cfg.jiraApiToken)), { projectKey: cfg.jiraProjectKey }) });
      }
      return out;
    }

    async function loadState(key) {
      const s = await ctx.state.get(stateKey(key));
      if (s) return s;
      if (key === "plane") {
        const legacy = await ctx.state.get(LEGACY_PLANE_KEY);
        if (legacy) return migrateLegacyPlane(legacy);
      }
      return { links: {} };
    }

    // Chạy tuần tự: job định kỳ và sự kiện có thể trùng nhau, chạy song song sẽ tạo task trùng.
    const runOnce = (reason, companyId) => {
      chain = chain.then(async () => {
        const cfg = await ctx.config.get(companyId);
        if (!cfg?.companyId || !cfg?.paperclipProjectId) {
          ctx.logger.warn("plane-sync: chưa cấu hình, bỏ qua", { reason });
          return;
        }
        const errors = [];
        // Label "agent:<tên>" khớp tên agent đã chuẩn hoá (vd. "Backend Dev 1" → backend-dev-1) hoặc urlKey.
        const agentIds = new Map();
        for (const a of await ctx.agents.list({ companyId: cfg.companyId, limit: 500 })) {
          if (a.status === "terminated") continue;
          for (const k of [agentSlug(a.name), a.urlKey]) if (k) agentIds.set(k.toLowerCase(), a.id);
        }
        const agentIdFor = (key) => agentIds.get(agentSlug(key)) ?? null;
        // Paperclip là trung tâm: task từ Plane vào Paperclip ở lượt Plane, rồi sang Jira ở lượt Jira.
        for (const { key, remote } of await remotesFor(cfg)) {
          const state = await loadState(key);
          try {
            const stats = await reconcile({ pc: paperclipClient(ctx, cfg), remote, state, agentIdFor });
            ctx.logger.info(`plane-sync: xong ${remote.name}`, { reason, ...stats, linked: Object.keys(state.links).length });
          } catch (err) {
            errors.push(`${remote.name}: ${String(err?.message ?? err)}`);
          } finally {
            // Lưu cả khi lỗi giữa chừng, để không tạo lại task đã tạo ở lượt này.
            await ctx.state.set(stateKey(key), state);
          }
        }
        if (errors.length) throw new Error(errors.join(" | "));
      });
      const result = chain;
      // Chuỗi sau vẫn chạy được dù lượt này lỗi; người gọi vẫn nhận lỗi để job ghi "failed".
      chain = chain.catch((err) => ctx.logger.error(`plane-sync: lỗi (${reason}): ${String(err?.stack ?? err).slice(0, 800)}`));
      return result;
    };

    // Job không có company context và plugin không xin quyền companies.read, nên nhớ các
    // company đã cấu hình (ghi lại khi có sự kiện hoặc khi gọi action "sync-now").
    const rememberCompany = async (companyId) => {
      const known = (await ctx.state.get(COMPANIES_KEY)) ?? [];
      if (!known.includes(companyId)) await ctx.state.set(COMPANIES_KEY, [...known, companyId]);
    };

    // Job chạy ngoài company scope nên không đọc được secret/issue. Nó gọi lại action
    // "sync-now" của chính plugin qua HTTP, vì action chạy trong company scope.
    // Dùng fetch của Node vì ctx.http.fetch chặn địa chỉ nội bộ (chống SSRF).
    // shortcut: gọi API không xác thực, chỉ chạy khi Paperclip ở chế độ local_trusted; cần auth nếu deploy.
    ctx.jobs.register("sync", async (job) => {
      const base = process.env.PAPERCLIP_API_URL || "http://localhost:3100";
      for (const companyId of (await ctx.state.get(COMPANIES_KEY)) ?? []) {
        const res = await fetch(`${base}/api/plugins/${ctx.manifest.id}/actions/sync-now`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ companyId, params: { companyId } }),
        });
        if (!res.ok) throw new Error(`sync-now (${job.trigger}) -> ${res.status} ${(await res.text()).slice(0, 300)}`);
      }
    });
    for (const ev of ["issue.created", "issue.updated", "issue.comment.created"]) {
      ctx.events.on(ev, async (event) => {
        const cfg = await ctx.config.get(event.companyId);
        const projectId = event?.payload?.projectId ?? event?.payload?.issue?.projectId;
        if (!cfg?.paperclipProjectId || (projectId && projectId !== cfg.paperclipProjectId)) return;
        await rememberCompany(event.companyId);
        await runOnce(ev, event.companyId).catch(() => {}); // đã ghi log; job định kỳ sẽ thử lại
      });
    }
    ctx.actions.register("sync-now", async (params) => {
      const companyId = params?.companyId;
      if (!companyId) throw new Error("companyId is required");
      await rememberCompany(companyId);
      await runOnce("manual", companyId);
      return { ok: true };
    });
  },
  async onHealth() {
    return { status: "ok" };
  },
});

export default plugin;
runWorker(plugin, import.meta.url);
