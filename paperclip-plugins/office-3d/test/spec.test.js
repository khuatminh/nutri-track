import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanSpec, extractJson } from "../dist/spec.js";

test("cleanSpec keeps only whitelisted, well-formed fields", () => {
  const s = cleanSpec({
    name: "x".repeat(99), time: "noon", particles: "snow", plants: 9, city: "yes", neon: -3,
    desk: "#AABBCC", chair: "red", evil: "<script>",
    zones: { eng: { color: "#112233", name: "  Buồng máy  " }, hack: { color: "#000000" }, qa: "x" },
  });
  assert.deepEqual(s, {
    name: "x".repeat(40), particles: "snow", plants: 3, neon: 0, desk: "#AABBCC",
    zones: { eng: { color: "#112233", name: "Buồng máy" } },
  });
  assert.deepEqual(cleanSpec({ zones: [] }), {});
  assert.deepEqual(cleanSpec(null), {});
});

test("extractJson pulls the object out of chatty output", () => {
  assert.deepEqual(extractJson('Here:\n{"name":"A"}\nDone'), { name: "A" });
  assert.throws(() => extractJson("no json"));
});
