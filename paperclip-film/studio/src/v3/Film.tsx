// Paperclip v3: launch film (~2:25 trước, ngắn lại từ 19/11/2026). Remotion is the master timeline: it cuts the three HyperFrames scenes
// (public/v3/hf-scenes.mp4), stages the real UI captures, and mixes voice, music and SFX. Acts and captions follow timing.json.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {Audio} from '@remotion/media';
import {loadFont} from '@remotion/fonts';
import timing from './timing.json';
import rectsJson from './rects.json';
import marks from './marks.json';

loadFont({family: 'Be Vietnam Pro', url: staticFile('fonts/BeVietnamPro-Regular.ttf'), weight: '400'});
loadFont({family: 'Be Vietnam Pro', url: staticFile('fonts/BeVietnamPro-Bold.ttf'), weight: '700'});

const CAPTURED_AT = 'Chụp 05/11/2026 · 15:18';

export const FPS = 30;
const C = {ground: '#101411', ink: '#F2F4EF', acc: '#C3F85C', mut: '#8A938C', red: '#FF6B5A', green: '#4ADE80'};
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const inOut = Easing.bezier(0.65, 0, 0.35, 1);
const F = (s: number) => Math.round(s * FPS);
const acts = timing.acts;
const rects = rectsJson as unknown as Record<string, Record<string, [number, number, number, number]>>;
export const TOTAL_V3 = F(timing.total);
const v = (t: number, a: number, b: number, x = 0, y = 1, e = ease) =>
  interpolate(t, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const useT = () => useCurrentFrame() / FPS;
const font: React.CSSProperties = {fontFamily: 'Be Vietnam Pro', color: C.ink};

/* ---------- building blocks ---------- */

const Words: React.FC<{text: string; at: number; size: number; color?: string; stagger?: number; weight?: number}> = ({text, at, size, color = C.ink, stagger = 0.06, weight = 700}) => {
  const t = useT();
  return (
    <div style={{...font, fontSize: size, fontWeight: weight, color, letterSpacing: -size * 0.03, lineHeight: 1.15, whiteSpace: 'nowrap'}}>
      {text.split(' ').map((w, i) => {
        const a = at + i * stagger;
        return (
          <span key={i} style={{display: 'inline-block', marginRight: size * 0.26, opacity: v(t, a, a + 0.35), translate: `0 ${v(t, a, a + 0.6, size * 0.45, 0)}px`, filter: `blur(${v(t, a, a + 0.45, 8, 0)}px)`}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

type Key = [number, number, number, number, number?]; // [t, focusX, focusY, scale, transitionSec]
type HL = {a: number; b: number; x: number; y: number; w: number; h: number; label?: string; c?: string; right?: boolean};

const camAt = (t: number, keys: Key[]) => {
  let [, fx, fy, s] = keys[0];
  for (let i = 1; i < keys.length; i++) {
    const [kt, kx, ky, ks, kd = 0.9] = keys[i];
    const p = v(t, kt - kd, kt, 0, 1, inOut);
    fx += (kx - fx) * p;
    fy += (ky - fy) * p;
    s += (ks - s) * p;
  }
  return {fx, fy, s};
};

// A real Paperclip capture floating on the ground, with a camera that dollies to what the voice names.
const Shot: React.FC<{src: string; keys: Key[]; enter: number; exit: number; hl?: HL[]; note?: string}> = ({src, keys, enter, exit, hl = [], note}) => {
  const t = useT();
  if (t < enter - 0.05 || t > exit + 0.05) return null;
  const {fx, fy, s} = camAt(t, keys);
  const tx = 960 - fx * s, ty = 540 - fy * s;
  const op = v(t, enter, enter + 0.4) * v(t, exit - 0.3, exit, 1, 0);
  const rise = v(t, enter, enter + 0.8, 60, 0);
  const sw = v(t, enter + 0.2, enter + 1.3, -0.3, 1.3, inOut);
  return (
    <AbsoluteFill style={{opacity: op, translate: `0 ${rise}px`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,.55), 0 0 0 1px rgba(242,244,239,.10)'}}>
          <Img src={staticFile(`v3/screens/${src}.png`)} style={{width: 1920, height: 1080, display: 'block'}} />
          <div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, transparent ${sw * 100 - 12}%, rgba(255,255,255,.10) ${sw * 100}%, transparent ${sw * 100 + 12}%)`}} />
        </div>
      </div>
      {hl.map((h, i) => {
        const o = v(t, h.a, h.a + 0.3) * v(t, h.b - 0.25, h.b, 1, 0);
        if (o <= 0) return null;
        const col = h.c ?? C.acc;
        const x = tx + h.x * s, y = ty + h.y * s, w = h.w * s, hh = h.h * s;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: hh, opacity: o, transform: `scale(${v(t, h.a, h.a + 0.45, 1.05, 1)})`}}>
            <div style={{position: 'absolute', inset: -6, borderRadius: 12, border: `3px solid ${col}`, boxShadow: `0 0 28px ${col}66, inset 0 0 18px ${col}22`}} />
            {h.label && <div style={{...font, position: 'absolute', left: h.right ? w + 18 : -6, top: h.right ? -8 : -58, padding: '6px 16px', borderRadius: 10, background: col, color: C.ground, fontSize: 30, fontWeight: 700, whiteSpace: 'nowrap'}}>{h.label}</div>}
          </div>
        );
      })}
      <div style={{...font, position: 'absolute', right: 34, top: 26, padding: '6px 16px', borderRadius: 10, background: 'rgba(16,20,17,.85)', color: C.mut, fontSize: 28}}>{note ?? CAPTURED_AT}</div>
    </AbsoluteFill>
  );
};

// One real row cropped out of the captured task list: nothing is redrawn, only the QLD id chip is set beside it.
const Row: React.FC<{id: string; x0: number; w?: number; scale?: number; left: number; top: number; at: number; out?: number; from?: [number, number]; bar?: string; tag?: string}> = ({id, x0, w = 900, scale = 1.55, left, top, at, out = 999, from = [0, 40], bar, tag}) => {
  const t = useT();
  const o = v(t, at, at + 0.3) * v(t, out - 0.25, out, 1, 0);
  if (o <= 0) return null;
  const y = rects['issues-tall'][`id:${id}`][1] - 10; // the row is 36 px tall around its 16 px id label
  const dx = v(t, at, at + 0.6, from[0], 0, ease), dy = v(t, at, at + 0.6, from[1], 0, ease);
  return (
    <div style={{position: 'absolute', left, top, opacity: o, translate: `${dx}px ${dy}px`, display: 'flex', alignItems: 'center', gap: 16}}>
      <div style={{...font, width: 130, fontSize: 30, fontWeight: 700, color: bar ?? C.acc, textAlign: 'right', flex: 'none'}}>{id}</div>
      <div style={{position: 'relative', width: w * scale, height: 36 * scale, overflow: 'hidden', borderRadius: 10, background: '#181818', boxShadow: `0 16px 44px rgba(0,0,0,.45), 0 0 0 1.5px ${bar ?? 'rgba(242,244,239,.14)'}`, flex: 'none'}}>
        <Img src={staticFile('v3/screens/issues-tall.png')} style={{position: 'absolute', left: -x0 * scale, top: -y * scale, width: 1920 * scale, height: 3400 * scale, maxWidth: 'none'}} />
      </div>
      {tag && <div style={{...font, fontSize: 30, fontWeight: 700, color: C.acc, whiteSpace: 'nowrap'}}>{tag}</div>}
    </div>
  );
};

const PaperclipMark: React.FC<{size: number; draw: number; color?: string}> = ({size, draw, color = C.acc}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{overflow: 'visible'}}>
    <path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"
      pathLength={1} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - draw} opacity={draw > 0.001 ? 1 : 0} />
  </svg>
);

const Glow: React.FC<{o?: number; x?: number; y?: number}> = ({o = 1, x = 960, y = 540}) => (
  <div style={{position: 'absolute', left: x - 800, top: y - 800, width: 1600, height: 1600, borderRadius: '50%', opacity: o, background: 'radial-gradient(circle, rgba(195,248,92,.09) 0%, rgba(195,248,92,0) 60%)'}} />
);

const Chip: React.FC<{children: React.ReactNode; o: number; y?: number; c?: string; size?: number}> = ({children, o, y = 0, c = C.acc, size = 36}) => (
  <div style={{...font, display: 'inline-flex', alignItems: 'center', gap: 14, padding: '14px 30px', borderRadius: 40, border: `2px solid ${c}55`, background: 'rgba(16,20,17,.88)', fontSize: size, fontWeight: 700, opacity: o, translate: `0 ${y}px`, whiteSpace: 'nowrap'}}>
    <i style={{width: 14, height: 14, borderRadius: 7, background: c, display: 'block'}} />
    {children}
  </div>
);

/* ---------- Act 1 · Paperclip ---------- */
const A1: React.FC = () => {
  const t = useT();
  const draw = v(t, 0.1, 1.1, 0, 1, inOut);
  const lockUp = v(t, 1.7, 2.6, 0, 1, inOut);
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Glow o={1 - lockUp * 0.6} />
      {/* the point of light from the opening becomes the mark */}
      <div style={{position: 'absolute', left: 960 - 22, top: 540 - 22, width: 44, height: 44, borderRadius: 22, background: C.acc, boxShadow: '0 0 40px 10px rgba(195,248,92,.45)', opacity: v(t, 0.2, 0.55, 1, 0, Easing.linear), transform: `scale(${v(t, 0, 0.55, 1, 0.4, inOut)})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 1080, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40,
        transform: `translateX(${v(t, 0.5, 1.25, 410, 0, inOut)}px) translateY(${-lockUp * 430}px) scale(${1 - lockUp * 0.55})`, opacity: v(t, 2.8, 3.2, 1, 0)}}>
        <div style={{transform: `rotate(${v(t, 0.1, 1.1, -30, 0)}deg) scale(${v(t, 0.1, 1.1, 0.7, 1)})`}}><PaperclipMark size={190} draw={draw} /></div>
        <div style={{...font, fontSize: 168, fontWeight: 700, letterSpacing: -7, clipPath: `inset(0 ${v(t, 0.5, 1.15, 100, 0, inOut)}% 0 0)`}}>Paperclip</div>
      </div>
      <Shot src="dashboard" enter={1.8} exit={12.86}
        keys={[[0, 960, 540, 0.74], [2.9, 960, 540, 0.8, 1.0], [4.1, 330, 170, 1.7, 1.1], [5.5, 960, 480, 0.94, 1.0], [8.5, 330, 860, 1.75, 1.0], [12.8, 300, 900, 2.0, 3.6]]}
        hl={[
          {a: 3.8, b: 5.0, x: 26, y: 12, w: 190, h: 36, label: 'QLDA Agent Co.', right: true},
          {a: 5.3, b: 7.6, x: 264, y: 309, w: 392, h: 91, label: 'Phòng ban · 21 agent'},
          {a: 6.14, b: 7.6, x: 1083, y: 309, w: 392, h: 91, label: 'Ngân sách'},
          {a: 6.79, b: 7.6, x: 26, y: 322, w: 190, h: 30, label: 'Lịch làm việc'},
          {a: 8.5, b: 12.7, x: 22, y: 1037, w: 190, h: 32, label: 'Bạn · Board', right: true},
        ]} />
    </AbsoluteFill>
  );
};

/* ---------- Act 3 · Heartbeat, budget, approval ---------- */
const A3: React.FC = () => {
  const t = useT();
  const ringO = v(t, 0.0, 0.4) * v(t, 3.5, 3.85, 1, 0);
  const R = 200, cy = 420;
  // One pulse travels around the 19 scheduled agents: they are not all shown running at once.
  const head = v(t, 0.3, 3.8, 0, 19 * 1.15, Easing.linear);
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Glow o={ringO} y={cy} />
      <div style={{position: 'absolute', inset: 0, opacity: ringO}}>
        <div style={{position: 'absolute', left: 960 - R, top: cy - R, width: R * 2, height: R * 2, borderRadius: '50%', border: '2px solid rgba(242,244,239,.18)'}} />
        {Array.from({length: 19}).map((_, i) => {
          const ang = (i / 19) * Math.PI * 2 - Math.PI / 2;
          const d = ((head - i) % 19 + 19) % 19;
          const on = head > i ? Math.max(0, 1 - d / 3) : 0;
          return <div key={i} style={{position: 'absolute', left: 960 + Math.cos(ang) * R - 9, top: cy + Math.sin(ang) * R - 9, width: 18, height: 18, borderRadius: 9, background: on > 0 ? C.acc : '#3a403b', opacity: 0.45 + on * 0.55, boxShadow: on > 0.5 ? '0 0 18px rgba(195,248,92,.7)' : 'none'}} />;
        })}
        <div style={{position: 'absolute', left: 0, right: 0, top: cy - 75, textAlign: 'center'}}><Words text="5 phút" at={0.5} size={110} /></div>
        <div style={{...font, position: 'absolute', left: 0, right: 0, top: 110, textAlign: 'center', fontSize: 36, color: C.mut, opacity: v(t, 0.2, 0.6)}}>Heartbeat · 300 giây · agent có lịch</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 680, display: 'flex', justifyContent: 'center', gap: 26}}>
          {([['Nhận việc', 1.6], ['Làm tiếp', 2.36], ['Ghi kết quả', 3.0]] as [string, number][]).map(([s, a], i) => (
            <Chip key={i} o={v(t, a, a + 0.3)} y={v(t, a, a + 0.45, 24, 0)}>{s}</Chip>
          ))}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 790, display: 'flex', justifyContent: 'center', gap: 22}}>
          <Chip o={v(t, 0.9, 1.2)} c={C.mut} size={28}>Video Scriptwriter · Theo task</Chip>
          <Chip o={v(t, 0.9, 1.2)} c={C.mut} size={28}>Video Producer · Theo task</Chip>
        </div>
      </div>
      <Shot src="budgets" enter={3.5} exit={6.95}
        keys={[[0, 800, 500, 0.86], [4.6, 700, 470, 1.25, 0.9], [6.2, 900, 780, 1.05, 0.9]]}
        hl={[
          {a: 4.0, b: 5.25, x: 670, y: 440, w: 370, h: 90, label: 'Hạn mức công ty · $300/tháng'},
          {a: 5.4, b: 6.9, x: 264, y: 900, w: 1620, h: 170, label: 'Hạn mức từng agent · $10–30/tháng'},
        ]} />
      <Shot src="approvals-all" enter={6.75} exit={11.25} note={`Lịch sử · ${CAPTURED_AT}`}
        keys={[[0, 960, 400, 0.95], [8.0, 1075, 330, 1.1, 1.1]]}
        hl={[{a: 7.3, b: 11.1, x: 262, y: 128, w: 1628, h: 410, label: 'Board đã duyệt tuyển · Lịch sử'}]} />
    </AbsoluteFill>
  );
};

/* ---------- Act 4 · NutriTrack ---------- */
const A4: React.FC = () => {
  const t = useT();
  const title = v(t, 0.2, 0.6) * v(t, 3.1, 3.45, 1, 0);
  const treeO = v(t, 5.0, 5.3) * v(t, 9.15, 9.45, 1, 0);
  const design = v(t, 12.75, 13.2) * v(t, 18.45, 18.75, 1, 0);
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <div style={{position: 'absolute', inset: 0, opacity: title}}>
        <Glow />
        <div style={{position: 'absolute', left: 0, right: 0, top: 350, textAlign: 'center'}}><Words text="NutriTrack" at={0.45} size={190} color={C.acc} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center'}}><Words text="Ứng dụng đếm calo cho người Việt" at={1.5} size={54} stagger={0.05} /></div>
      </div>
      <Shot src="qld-1-top" enter={3.3} exit={5.25}
        keys={[[0, 800, 30, 2.0]]}
        hl={[{a: 3.7, b: 5.15, x: 384, y: 74, w: 820, h: 36, label: 'QLD-1'}]} />
      {/* Real rows from the task list. Historical order; each child flies out of its parent. */}
      <div style={{position: 'absolute', inset: 0, opacity: treeO}}>
        <div style={{...font, position: 'absolute', right: 34, top: 26, color: C.mut, fontSize: 28}}>Trình tự lịch sử</div>
        <Row id="QLD-1" x0={300} w={620} scale={2.1} left={100} top={110} at={5.05} from={[0, 0]} />
        <Row id="QLD-2" x0={320} w={560} scale={2.1} left={220} top={240} at={5.3} from={[0, -100]} tag="Sản phẩm" />
        <Row id="QLD-3" x0={320} w={560} scale={2.1} left={220} top={330} at={5.5} from={[0, -180]} tag="Kỹ thuật" />
        <Row id="QLD-5" x0={320} w={560} scale={2.1} left={220} top={420} at={5.7} from={[0, -260]} tag="Marketing" />
        <Row id="QLD-10" x0={340} w={470} scale={2.1} left={340} top={560} at={7.25} from={[0, -300]} tag="BA" />
        <Row id="QLD-11" x0={340} w={470} scale={2.1} left={340} top={650} at={7.45} from={[0, -380]} tag="Designer" />
        <Row id="QLD-12" x0={340} w={470} scale={2.1} left={340} top={740} at={7.65} from={[0, -460]} tag="PM" />
      </div>
      <Shot src="qld-10" enter={9.2} exit={12.9}
        keys={[[0, 800, 500, 1.0], [10.2, 700, 540, 1.5, 0.9]]}
        hl={[
          {a: 10.1, b: 12.8, x: 430, y: 529, w: 90, h: 24, label: '3 persona', right: true},
          {a: 11.2, b: 12.8, x: 430, y: 554, w: 510, h: 24, label: '26 user story', right: true},
        ]} />
      <div style={{position: 'absolute', inset: 0, opacity: design}}>
        <div style={{position: 'absolute', left: 110, top: 120, width: 1120, height: 700, borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,.6)', translate: `${v(t, 12.75, 13.6, -80, 0)}px 0`}}>
          <Img src={staticFile('v3/design/desktop-dark.png')} style={{width: 1120, height: 700}} />
        </div>
        <div style={{position: 'absolute', left: 1290, top: 80, width: 380, height: 823, borderRadius: 28, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,.6)', translate: `0 ${v(t, 12.9, 13.8, 90, 0)}px`}}>
          <Img src={staticFile('v3/design/mobile-dark.png')} style={{width: 380, height: 823}} />
        </div>
        <div style={{position: 'absolute', left: 110, top: 846}}><Chip o={v(t, 13.3, 13.7)}>Mockup · design system</Chip></div>
        <div style={{position: 'absolute', left: 660, top: 846}}><Chip o={v(t, 14.83, 15.2)} c={C.mut} size={30}>Hơn 200 món Việt · theo hồ sơ bàn giao</Chip></div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Act 5 · No-Go ---------- */
const BUGS: [string, string][] = [['QLD-23', 'High'], ['QLD-24', 'High'], ['QLD-25', 'High'], ['QLD-26', 'Medium'], ['QLD-27', 'Medium'], ['QLD-28', 'High']];
const A5: React.FC = () => {
  const t = useT();
  const stamp = v(t, 3.05, 3.27, 0, 1, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill style={{background: C.ground}}>
      {/* the status icon is cropped out: at this point in history the bugs were still open */}
      {BUGS.map(([id], i) => <Row key={id} id={id} x0={382} w={1040} scale={1.42} left={20} top={190 + i * 92} at={0.5 + i * 0.16} out={2.6} bar={C.red} />)}
      <Shot src="qld-29-top" enter={2.35} exit={4.1} note="Kết luận ở thời điểm kiểm thử"
        keys={[[0, 760, 200, 1.35]]} />
      <AbsoluteFill style={{background: `rgba(16,20,17,${0.55 * stamp * v(t, 3.75, 4.05, 1, 0)})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', opacity: stamp * v(t, 3.75, 4.05, 1, 0)}}>
        <div style={{...font, color: C.red, border: `10px solid ${C.red}`, borderRadius: 26, padding: '14px 60px', fontSize: 200, fontWeight: 700, letterSpacing: 6,
          transform: `scale(${v(t, 3.05, 3.27, 2.2, 1, Easing.out(Easing.cubic))}) rotate(-7deg)`, boxShadow: `0 0 80px ${C.red}55`}}>NO-GO</div>
      </div>
      {['QLD-40', 'QLD-41', 'QLD-42', 'QLD-43', 'QLD-44', 'QLD-45', 'QLD-46', 'QLD-47'].map((id, i) => <Row key={id} id={id} x0={360} w={460} scale={2.1} left={380} top={130 + i * 90} at={4.05 + i * 0.18} out={6.1} />)}
      <Shot src="qld-48-top" enter={5.95} exit={8.4}
        keys={[[0, 760, 190, 1.35], [8.4, 760, 200, 1.42, 2.4]]}
        hl={[{a: 6.3, b: 8.25, x: 366, y: 40, w: 880, h: 46, label: 'QLD-48 · Thu hẹp về MVP'}]} />
      <Shot src="qld-52" enter={8.25} exit={14.45}
        keys={[[0, 800, 450, 1.05], [9.5, 800, 270, 1.5, 1.0]]}
        hl={[{a: 9.7, b: 14.3, x: 378, y: 193, w: 680, h: 66, label: 'Phần hoãn sau MVP · ghi rõ khi đóng'}]} />
    </AbsoluteFill>
  );
};

/* ---------- Act 6 · 3D office (recorded from sim3d, proxy in DRYRUN) ---------- */
const Clip: React.FC<{from: number; to: number; src: number; rate?: number; zoom?: [number, number, number]}> = ({from, to, src, rate = 1, zoom}) => {
  const t = useT();
  if (t < from - 0.01 || t >= to) return null;
  const z = zoom ? v(t, from, to, 1, zoom[2], Easing.inOut(Easing.sin)) : 1;
  return (
    <AbsoluteFill style={{opacity: v(t, from, from + 0.2)}}>
      <Sequence from={F(from)} layout="none">
        <OffthreadVideo src={staticFile('v3/office.mp4')} startFrom={F(src)} playbackRate={rate} muted
          style={{width: 1920, height: 1080, transformOrigin: zoom ? `${zoom[0]}px ${zoom[1]}px` : '960px 540px', transform: `scale(${z})`}} />
      </Sequence>
    </AbsoluteFill>
  );
};
const DRAG_RATE = 1.5;
const A6: React.FC = () => {
  const t = useT();
  const titleO = v(t, 0.3, 0.7) * v(t, 2.6, 3.0, 1, 0);
  // The recording has no pointer: this overlay follows the real drag and the confirm click. Source time ↔ act time.
  const m = marks.marks as Record<string, number>;
  const dragStart = 8.75, ct = m.drag - 0.25 + (t - dragStart) * DRAG_RATE;
  const tgt = marks.tgt as {x: number; y: number};
  const toTarget = ct < m.modal - 0.3;
  const cx = toTarget ? v(ct, m.drag, m.modal - 0.5, 145, tgt.x, inOut) : v(ct, m.modal, m.confirm - 0.1, tgt.x, 1120, inOut);
  const cy = toTarget ? v(ct, m.drag, m.modal - 0.5, 298, tgt.y, inOut) : v(ct, m.modal, m.confirm - 0.1, tgt.y, 600, inOut);
  const curO = v(t, dragStart, dragStart + 0.2) * v(t, 10.2, 10.4, 1, 0);
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Clip from={0} to={4.8} src={9.0} zoom={[1000, 560, 1.08]} />
      <Clip from={4.8} to={5.95} src={26.0} zoom={[940, 470, 1.5]} />
      <Clip from={5.95} to={7.3} src={36.0} rate={0.4} zoom={[1560, 720, 2.1]} />
      <Clip from={7.3} to={8.75} src={32.15} rate={6} />
      <Clip from={8.75} to={10.4} src={m.drag - 0.25} rate={DRAG_RATE} />
      <Clip from={10.4} to={15.05} src={m.history} rate={1.8} zoom={[1000, 560, 1.06]} />
      <AbsoluteFill style={{background: `rgba(16,20,17,${0.55 * titleO})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', opacity: titleO}}>
        <Words text="Cả công ty," at={0.5} size={110} />
        <Words text="trong một văn phòng 3D." at={1.4} size={110} color={C.acc} />
      </div>
      <div style={{position: 'absolute', left: 400, bottom: 130}}>
        {t > 3.0 && t < 7.3 && <Chip o={v(t, 3.0, 3.3) * v(t, 7.05, 7.3, 1, 0)} size={32}>Dữ liệu từ Paperclip · Phát lại lịch sử</Chip>}
        {t >= 7.3 && t < 8.75 && <Chip o={v(t, 7.3, 7.5) * v(t, 8.55, 8.75, 1, 0)} size={32}>Phát lại · sáng tối theo giờ của lượt chạy</Chip>}
        {t >= 8.75 && t < 10.4 && <Chip o={v(t, 8.75, 8.95) * v(t, 10.2, 10.4, 1, 0)} size={32} c={C.red}>Thao tác thử · không ghi phân công</Chip>}
        {t >= 10.4 && <Chip o={v(t, 10.4, 10.7) * v(t, 14.7, 15.0, 1, 0)} size={32}>Phát lại lịch sử · lượt chạy thật</Chip>}
      </div>
      <div style={{position: 'absolute', left: cx, top: cy, opacity: curO}}>
        <svg width="54" height="54" viewBox="0 0 24 24"><path d="M4 2l14 9-6.5 1.5L15 20l-3 1.5-3.5-7.5L4 18z" fill="#fff" stroke="#101411" strokeWidth="1.3" strokeLinejoin="round" /></svg>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Act 7 · Telegram: staged chat in the real bot format, labelled "Minh hoạ" (Board direction on QLD-59) ---------- */
// Message text follows ~/.paperclip/notify/bot.mjs: alerts(), approvalText()/approvalButtons(), forwardReplies(), /status.
// QLD-54 and its title are real; nothing here was sent to Telegram and no approval was created. Not evidence of an event.
const TG = {bg: '#0E1621', head: '#17212B', inBubble: '#182533', outBubble: '#2B5278', btn: '#24384C', link: '#6AB3F3', mut: '#7F91A4'};
const UI_HOST = '127.0.0.1:3100'; // bot.mjs default UI; the approval id is left out on purpose

const Msg: React.FC<{at: number; out?: boolean; children: React.ReactNode; buttons?: string[]}> = ({at, out, children, buttons}) => {
  const t = useT();
  const p = v(t, at, at + 0.35);
  if (p <= 0) return null;
  return (
    // grid 0fr→1fr lets the chat push older messages up without measuring heights
    <div style={{display: 'grid', gridTemplateRows: `${p}fr`, opacity: v(t, at, at + 0.2), flex: 'none'}}>
      <div style={{minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: out ? 'flex-end' : 'flex-start', paddingTop: 14}}>
        <div style={{...font, maxWidth: 590, padding: '12px 20px', borderRadius: 18, background: out ? TG.outBubble : TG.inBubble, fontSize: 27, lineHeight: 1.36, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere'}}>{children}</div>
        {buttons && (
          <div style={{display: 'flex', gap: 8, width: 590, marginTop: 8}}>
            {buttons.map((b) => <div key={b} style={{...font, flex: 1, padding: '12px 0', borderRadius: 14, background: TG.btn, textAlign: 'center', fontSize: 26, fontWeight: 700}}>{b}</div>)}
          </div>
        )}
      </div>
    </div>
  );
};

const Chat: React.FC<{o: number}> = ({o}) => {
  const t = useT();
  const link = v(t, 7.7, 8.0) * v(t, 9.2, 9.5, 1, 0); // the voice names the link; it glows, nobody taps it
  return (
    <div style={{position: 'absolute', left: 1200, top: 40, width: 660, height: 900, borderRadius: 28, overflow: 'hidden', background: TG.bg, opacity: o, translate: `${v(t, 3.55, 4.1, 60, 0)}px 0`, boxShadow: '0 50px 140px rgba(0,0,0,.6), 0 0 0 1px rgba(242,244,239,.12)', display: 'flex', flexDirection: 'column'}}>
      <div style={{flex: 'none', height: 84, background: TG.head, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px'}}>
        <div style={{width: 52, height: 52, borderRadius: 26, background: C.ground, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><PaperclipMark size={30} draw={1} /></div>
        <div style={{flex: 1}}>
          <div style={{...font, fontSize: 28, fontWeight: 700, lineHeight: 1.2}}>Paperclip</div>
          <div style={{...font, fontSize: 22, color: TG.mut, lineHeight: 1.2}}>bot</div>
        </div>
        <div style={{...font, padding: '6px 20px', borderRadius: 12, background: C.acc, color: C.ground, fontSize: 30, fontWeight: 700}}>Minh hoạ</div>
      </div>
      <div style={{...font, flex: 'none', padding: '8px 22px', background: 'rgba(195,248,92,.10)', color: C.acc, fontSize: 23, textAlign: 'center'}}>Khung chat dựng lại · nội dung minh hoạ</div>
      <div style={{flex: 1, minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 20px 22px'}}>
        <Msg at={4.5}>
          {'⚠️ QLD-54 → blocked\n[Backend → Deploy] Cảnh báo: image deploy QLD-53 build amd64 trong khi VPS Oracle là ARM64\n'}
          <span style={{color: TG.link}}>{`${UI_HOST}/QLD/issues/QLD-54`}</span>
        </Msg>
        <Msg at={6.54} buttons={['✅ Duyệt', '❌ Từ chối']}>
          {'📝 Cần duyệt (hire_agent): Video Producer\n'}
          <span style={{color: TG.link, borderRadius: 6, background: `rgba(195,248,92,${0.28 * link})`, boxShadow: `0 0 0 ${3 * link}px rgba(195,248,92,${0.55 * link})`}}>{`${UI_HOST}/QLD/approvals/…`}</span>
        </Msg>
        <Msg at={9.7}>{'🤖 CEO · QLD-61\n\nĐã nhận. Tôi chia việc cho đúng người và báo lại ở đây.'}</Msg>
        <Msg at={11.0} out>/status</Msg>
      </div>
    </div>
  );
};

const A7: React.FC = () => {
  const t = useT();
  const leadO = v(t, 0.3, 0.6) * v(t, 3.35, 3.7, 1, 0);
  const listO = v(t, 3.55, 3.85) * v(t, 8.1, 8.45, 1, 0);
  const chatO = v(t, 3.55, 3.9) * v(t, 12.5, 12.86, 1, 0);
  const pageO = v(t, 8.4, 8.8) * v(t, 12.5, 12.86, 1, 0);
  const pageScale = 1070 / 1920; // real Approvals capture, inset beside the chat
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Glow o={0.8} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', opacity: leadO}}>
        <Words text="Khi bạn rời máy tính," at={0.5} size={84} color={C.mut} />
        <Words text="công ty vẫn liên lạc được với bạn." at={1.75} size={84} />
      </div>
      <div style={{position: 'absolute', left: 110, top: 300, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'flex-start', opacity: listO}}>
        <Chip o={v(t, 3.7, 4.0)} c={C.mut} size={30}>Telegram · Thông báo kiểm tra định kỳ</Chip>
        <Chip o={v(t, 4.5, 4.8)} c={C.red} size={44}>Task bị chặn</Chip>
        <Chip o={v(t, 5.59, 5.9)} c={C.red} size={44}>Agent lỗi</Chip>
        <Chip o={v(t, 6.54, 6.85)} size={44}>Việc chờ duyệt</Chip>
      </div>
      <div style={{position: 'absolute', left: 70, top: 200, width: 1070, opacity: pageO, translate: `0 ${v(t, 8.4, 9.0, 40, 0)}px`}}>
        <div style={{...font, display: 'inline-block', marginBottom: 16, padding: '6px 16px', borderRadius: 10, background: C.acc, color: C.ground, fontSize: 30, fontWeight: 700, whiteSpace: 'nowrap'}}>Trang duyệt · cần đường truy cập tới máy chủ</div>
        <div style={{position: 'relative', width: 1070, height: 1080 * pageScale, borderRadius: 14, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,.55), 0 0 0 1px rgba(242,244,239,.10)'}}>
          <Img src={staticFile('v3/screens/approvals-all.png')} style={{width: 1070, display: 'block'}} />
        </div>
        <div style={{...font, marginTop: 12, color: C.mut, fontSize: 26}}>{`Trang thật · Lịch sử · ${CAPTURED_AT}`}</div>
      </div>
      <Chat o={chatO} />
    </AbsoluteFill>
  );
};

/* ---------- Act 8 · Plane/Jira sync (thêm 19/11/2026): plugin qlda.plane-sync, ảnh chụp thật QLD-77 và project Sync Test ---------- */
const SYNC_CAPTURED = 'Chụp 19/11/2026';
const Node: React.FC<{label: string; sub: string; x: number; o: number; hub?: boolean}> = ({label, sub, x, o, hub}) => (
  <div style={{position: 'absolute', left: x - 210, top: 300, width: 420, height: 200, borderRadius: 28, opacity: o, translate: `0 ${(1 - o) * 30}px`,
    background: hub ? 'rgba(195,248,92,.08)' : 'rgba(242,244,239,.04)', border: `2px solid ${hub ? C.acc : 'rgba(242,244,239,.22)'}`,
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
      {hub && <PaperclipMark size={56} draw={1} />}
      <div style={{...font, fontSize: 64, fontWeight: 700, letterSpacing: -2}}>{label}</div>
    </div>
    <div style={{...font, fontSize: 26, color: C.mut}}>{sub}</div>
  </div>
);
// Dots run both ways along a link, one cycle per 1.6 s: plain timeline time, no state.
const Link: React.FC<{x0: number; x1: number; o: number; t: number}> = ({x0, x1, o, t}) => (
  <div style={{position: 'absolute', left: x0, top: 398, width: x1 - x0, height: 4, opacity: o, background: 'rgba(242,244,239,.16)', borderRadius: 2}}>
    {[0, 0.5].map((ph) => {
      const p = ((t / 1.6 + ph) % 1 + 1) % 1;
      return <React.Fragment key={ph}>
        <div style={{position: 'absolute', left: p * (x1 - x0) - 9, top: -7, width: 18, height: 18, borderRadius: 9, background: C.acc, boxShadow: '0 0 16px rgba(195,248,92,.7)'}} />
        <div style={{position: 'absolute', left: (1 - p) * (x1 - x0) - 7, top: -5, width: 14, height: 14, borderRadius: 7, background: C.ink, opacity: 0.8}} />
      </React.Fragment>;
    })}
  </div>
);
const A8: React.FC<{act: (typeof acts)[number]}> = ({act}) => {
  const t = useT();
  const at = (i: number) => act.vo - act.start + act.sentences[i].t0; // sentence start, act-local
  const s1 = at(0), s2 = at(1), s3 = at(2);
  const leadO = v(t, s1, s1 + 0.3) * v(t, s2 - 0.3, s2, 1, 0);
  const diaO = v(t, s2, s2 + 0.4) * v(t, s3 - 0.35, s3, 1, 0);
  const fields = ['Tiêu đề', 'Trạng thái', 'Độ ưu tiên', 'Bình luận'];
  const fStep = (act.sentences[1].t1 - act.sentences[1].t0) * 0.55 / fields.length;
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Glow o={0.8} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, textAlign: 'center', opacity: leadO}}>
        <Words text="Không bị khoá" at={s1 + 0.1} size={96} color={C.mut} />
        <Words text="trong Paperclip." at={s1 + 0.6} size={96} />
      </div>
      <div style={{position: 'absolute', inset: 0, opacity: diaO}}>
        <div style={{...font, position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontSize: 36, color: C.mut}}>Plugin qlda.plane-sync · đồng bộ hai chiều, mỗi phút</div>
        <Node label="Jira" sub="project SYNC" x={420} o={v(t, s2 + 0.2, s2 + 0.6)} />
        <Node label="Paperclip" sub="project Sync Test" x={960} o={v(t, s2, s2 + 0.4)} hub />
        <Node label="Plane" sub="project SYNC" x={1500} o={v(t, s2 + 0.35, s2 + 0.75)} />
        <Link x0={630} x1={750} o={v(t, s2 + 0.6, s2 + 0.9)} t={t} />
        <Link x0={1170} x1={1290} o={v(t, s2 + 0.75, s2 + 1.05)} t={t} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 600, display: 'flex', justifyContent: 'center', gap: 24}}>
          {fields.map((f, i) => { const a = s2 + 1.2 + i * fStep; return <Chip key={f} o={v(t, a, a + 0.3)} y={v(t, a, a + 0.45, 24, 0)}>{f}</Chip>; })}
        </div>
      </div>
      <Shot src="sync-test" enter={s2 + 3.0} exit={s3 + 0.1} note={`${SYNC_CAPTURED} · project Sync Test`}
        keys={[[0, 760, 400, 1.0], [s3 - 0.4, 760, 380, 1.12, 1.2]]}
        hl={[
          {a: s2 + 3.5, b: s3, x: 300, y: 328, w: 900, h: 36, label: 'Tạo từ Jira', c: C.acc, right: true},
          {a: s2 + 3.9, b: s3, x: 300, y: 436, w: 900, h: 36, label: 'Tạo từ Plane', c: C.acc, right: true},
        ]} />
      <Shot src="qld-77" enter={s3} exit={act.end - act.start} note={`${SYNC_CAPTURED} · task tạo trên Jira`}
        keys={[[0, 1100, 380, 0.95], [s3 + 1.6, 1120, 260, 1.12, 1.2]]}
        hl={[
          {a: s3 + 0.5, b: act.end - act.start, x: 400, y: 76, w: 250, h: 40, label: 'Jira SYNC-8 · nhãn agent:ceo', right: true},
          {a: s3 + 1.9, b: act.end - act.start, x: 1612, y: 134, w: 190, h: 36, label: 'Tự giao cho CEO'},
        ]} />
    </AbsoluteFill>
  );
};

/* ---------- HyperFrames scenes (open / team / end) ---------- */
const HF: React.FC<{fromFrame: number}> = ({fromFrame}) => (
  <OffthreadVideo src={staticFile('v3/hf-scenes.mp4')} startFrom={fromFrame} muted style={{width: 1920, height: 1080}} />
);

/* ---------- captions ---------- */
const splitCaption = (s: string): string[] => {
  if (s.length <= 58) return [s];
  const mid = s.length / 2;
  const commas = [...s.matchAll(/, /g)].map((x) => x.index + 1);
  const spaces = [...s.matchAll(/ /g)].map((x) => x.index);
  const near = (arr: number[]) => arr.reduce((b, x) => (Math.abs(x - mid) < Math.abs(b - mid) ? x : b), arr[0]);
  const c = commas.length ? near(commas) : -1;
  const at = c > 0 && Math.abs(c - mid) < s.length * 0.2 ? c : near(spaces);
  return [s.slice(0, at).trim(), s.slice(at).trim()];
};
const CUES = acts.flatMap((a) => a.sentences.map((s) => ({from: a.vo + s.t0 - 0.05, to: a.vo + s.t1 + 0.2, lines: splitCaption(s.text)})));
const Captions: React.FC = () => {
  const t = useT();
  const q = CUES.find((c) => t >= c.from && t < c.to);
  if (!q) return null;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 44, display: 'flex', justifyContent: 'center'}}>
      <div style={{...font, padding: '10px 26px', borderRadius: 14, background: 'rgba(16,20,17,.82)', fontSize: 34, fontWeight: 400, lineHeight: 1.3, textAlign: 'center', opacity: v(t, q.from, q.from + 0.12)}}>
        {q.lines.map((l, i) => <div key={i}>{l}</div>)}
      </div>
    </div>
  );
};

/* ---------- audio ---------- */
const musicVolume = (f: number) => {
  const t = f / FPS;
  let duck = 0;
  for (const a of acts) duck = Math.max(duck, v(t, a.vo - 0.35, a.vo, 0, 1) * v(t, a.vo + a.dur, a.vo + a.dur + 0.6, 1, 0));
  const base = 0.5 - duck * 0.34;
  return base * v(t, 0, 1.2) * v(t, timing.total - 4, timing.total, 1, 0, Easing.linear);
};
type Fx = [number, string, number];
const a = (i: number, s = 0) => acts[i].start + s;
const SFX: Fx[] = [
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i): Fx => [a(i) - 0.2, 'audio/whoosh.wav', 0.3]),
  [a(0, 4.7), 'v3/sfx/tick.wav', 0.2], [a(0, 5.35), 'v3/sfx/tick.wav', 0.2], [a(0, 6.25), 'v3/sfx/tick.wav', 0.2], [a(0, 6.68), 'v3/sfx/tick.wav', 0.2], [a(0, 7.42), 'v3/sfx/tick.wav', 0.2],
  [a(3, 1.6), 'v3/sfx/tick.wav', 0.2], [a(3, 2.36), 'v3/sfx/tick.wav', 0.2], [a(3, 3.0), 'v3/sfx/tick.wav', 0.2],
  [a(4, 5.3), 'v3/sfx/tick.wav', 0.18], [a(4, 5.5), 'v3/sfx/tick.wav', 0.18], [a(4, 5.7), 'v3/sfx/tick.wav', 0.18], [a(4, 7.25), 'v3/sfx/tick.wav', 0.18], [a(4, 7.45), 'v3/sfx/tick.wav', 0.18], [a(4, 7.65), 'v3/sfx/tick.wav', 0.18],
  ...BUGS.map((_, i): Fx => [a(5, 0.5 + i * 0.16), 'v3/sfx/tick.wav', 0.18]),
  [a(5, 3.05), 'v3/sfx/thud.wav', 0.8], [a(5, 3.0), 'audio/whip.wav', 0.3],
  [a(7, 4.5), 'v3/sfx/tick.wav', 0.2], [a(7, 5.59), 'v3/sfx/tick.wav', 0.2], [a(7, 6.54), 'v3/sfx/tick.wav', 0.2], [a(7, 9.7), 'v3/sfx/tick.wav', 0.2], [a(7, 11.0), 'v3/sfx/tick.wav', 0.2],
  [a(9, 10.75), 'v3/sfx/chime.wav', 0.3],
];

// Mỗi hồi mờ dần 0,35 s cuối: khoảng nghỉ đã rút ngắn nên một số "exit" bên trong hồi nằm sau điểm cắt.
const ActFade: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => {
  const t = useT();
  return <AbsoluteFill style={{opacity: v(t, len - 0.35, len, 1, 0, Easing.linear)}}>{children}</AbsoluteFill>;
};

export const PaperclipV3: React.FC = () => {
  const seg = (i: number) => ({from: F(acts[i].start), durationInFrames: F(acts[i].end - acts[i].start) + 1});
  return (
    <AbsoluteFill style={{background: C.ground}}>
      {[<HF fromFrame={0} />, <A1 />, <HF fromFrame={418} />, <A3 />, <A4 />, <A5 />, <A6 />, <A7 />, <A8 act={acts[8]} />].map((el, i) => (
        <Sequence key={i} {...seg(i)}><ActFade len={acts[i].end - acts[i].start}>{el}</ActFade></Sequence>
      ))}
      <Sequence {...seg(9)}><HF fromFrame={1222} /></Sequence>
      <Captions />

      <Audio src={staticFile('v3/music/bgm-a.mp3')} volume={musicVolume} />
      {acts.map((act, i) => (
        <Sequence key={i} from={F(act.vo)} layout="none"><Audio src={staticFile(`v3/vo/${act.file}.mp3`)} volume={1} /></Sequence>
      ))}
      {SFX.map(([s, n, vol], i) => (
        <Sequence key={'s' + i} from={Math.max(0, F(s))} layout="none"><Audio src={staticFile(n)} volume={vol} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
