// Office design spec: what the LLM may set, and the whitelist its output goes through before sim3d uses it.
export const ZONE_IDS = ["exec", "eng", "ops", "qa", "meet", "lobby", "prod", "design", "mkt", "lounge", "cafe"];
const COLOR_KEYS = ["ground", "slab", "corridor", "desk", "deskLeg", "chair", "wood", "fabric", "leaf", "pot"];
const HEX = /^#[0-9a-fA-F]{6}$/;
const isHex = (v) => typeof v === "string" && HEX.test(v);
const num = (v) => typeof v === "number" && Number.isFinite(v);

export function cleanSpec(raw) {
  const s = {};
  if (!raw || typeof raw !== "object") return s;
  if (typeof raw.name === "string" && raw.name.trim()) s.name = raw.name.trim().slice(0, 40);
  if (["auto", "day", "night", "sunset"].includes(raw.time)) s.time = raw.time;
  if (["dust", "snow", "fireflies", "none"].includes(raw.particles)) s.particles = raw.particles;
  if (num(raw.plants)) s.plants = Math.max(0, Math.min(3, Math.trunc(raw.plants)));
  if (typeof raw.city === "boolean") s.city = raw.city;
  if (num(raw.neon)) s.neon = Math.max(0, Math.min(2, raw.neon));
  for (const k of COLOR_KEYS) if (isHex(raw[k])) s[k] = raw[k];
  if (raw.zones && typeof raw.zones === "object" && !Array.isArray(raw.zones)) {
    const zones = {};
    for (const id of ZONE_IDS) {
      const z = raw.zones[id];
      if (!z || typeof z !== "object") continue;
      const zz = {};
      if (isHex(z.color)) zz.color = z.color;
      if (typeof z.name === "string" && z.name.trim()) zz.name = z.name.trim().slice(0, 30);
      if (Object.keys(zz).length) zones[id] = zz;
    }
    if (Object.keys(zones).length) s.zones = zones;
  }
  return s;
}

export function extractJson(text) {
  const i = text.indexOf("{"), j = text.lastIndexOf("}");
  if (i < 0 || j < i) throw new Error("LLM không trả về JSON");
  return JSON.parse(text.slice(i, j + 1));
}

export const designPrompt = (prompt) => `Bạn là kiến trúc sư nội thất cho một văn phòng 3D (Three.js). Người dùng mô tả phong cách:
<<<${prompt}>>>
Trả về DUY NHẤT một object JSON (không markdown, không giải thích) theo schema:
{"name": "tên phong cách ≤40 ký tự",
 "time": "auto|day|night|sunset",
 "particles": "dust|snow|fireflies|none",
 "plants": 0-3 (mật độ cây),
 "city": true|false (thành phố quanh toà nhà),
 "neon": 0-2 (độ rực của đèn neon/bloom, 1 = mặc định),
 "ground": "#rrggbb", "slab": "#rrggbb", "corridor": "#rrggbb", "desk": "#rrggbb", "deskLeg": "#rrggbb",
 "chair": "#rrggbb", "wood": "#rrggbb", "fabric": "#rrggbb", "leaf": "#rrggbb", "pot": "#rrggbb",
 "zones": { "<id>": {"color": "#rrggbb", "name": "tên khu tiếng Việt ≤30 ký tự"} } }
Các id khu: exec (ban điều hành), eng (kỹ thuật), ops (devops/server), qa (kiểm thử), meet (phòng họp), lobby (sảnh),
prod (sản phẩm), design (thiết kế), mkt (marketing), lounge (khu nghỉ), cafe (cafeteria).
Đặt tên khu theo phong cách (ví dụ phong cách vũ trụ: "Buồng lái" cho exec) nhưng vẫn dễ hiểu. Màu phải hài hoà và đủ tương phản.`;
