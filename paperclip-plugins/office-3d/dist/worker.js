import { definePlugin, runWorker } from "@paperclipai/plugin-sdk";
import { execFile } from "node:child_process";
import { tmpdir, userInfo } from "node:os";
import { cleanSpec, designPrompt, extractJson } from "./spec.js";

const CLAUDE = process.env.CLAUDE_BIN || "claude";
// Haiku: the host gives a bridge call 30 s and plugin state can't be written after the call returns.
const MODEL = process.env.OFFICE_DESIGN_MODEL || "claude-haiku-5-5";
const key = (companyId) => ({ scopeKind: "company", scopeId: companyId, stateKey: "spec" });

function claude(prompt) {
  return new Promise((resolve, reject) => {
    const child = execFile(CLAUDE, ["-p", prompt, "--model", MODEL, "--output-format", "text"],
      // The host starts workers with almost no env; the CLI needs HOME/USER to find its sign-in (Keychain).
      { timeout: 27_000, cwd: tmpdir(), maxBuffer: 1 << 20, env: { ...process.env, HOME: userInfo().homedir, USER: userInfo().username, LOGNAME: userInfo().username } },
      (err, out, stderr) => {
        if (!err) return resolve(out);
        reject(new Error(err.killed ? "AI dựng quá lâu (>27 giây), thử lại hoặc mô tả ngắn hơn" : String(stderr || out || err.message).trim().slice(-300)));
      });
    child.stdin.end(); // claude -p waits for EOF on a piped stdin
  });
}

const plugin = definePlugin({
  async setup(ctx) {
    // companyId below is the one the host already checked against the caller's company access.
    ctx.data.register("spec", async ({ companyId }) => (companyId && (await ctx.state.get(key(companyId)))) || {});

    ctx.actions.register("design", async ({ companyId, prompt }) => {
      if (!companyId) throw new Error("Thiếu công ty");
      prompt = String(prompt ?? "").trim().slice(0, 500);
      if (!prompt) throw new Error("Hãy mô tả phong cách văn phòng");
      const spec = cleanSpec(extractJson(await claude(designPrompt(prompt))));
      if (!Object.keys(spec).length) throw new Error("AI trả về JSON nhưng không có trường hợp lệ");
      await ctx.state.set(key(companyId), { ...spec, prompt });
      ctx.logger.info("office designed", { companyId, name: spec.name });
      return spec;
    });
  },
});

export default plugin;
runWorker(plugin, import.meta.url);
