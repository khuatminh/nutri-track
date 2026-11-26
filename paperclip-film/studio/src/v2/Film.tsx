// Paperclip v2 — phim ra mắt ~2:29. Remotion là timeline tổng: ghép 3 cảnh HyperFrames
// (public/v2/hf-scenes.mp4), dựng các cảnh UI thật, giọng đọc ElevenLabs, nhạc nền và SFX.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {Audio} from '@remotion/media';
import {loadFont} from '@remotion/fonts';
import timing from './timing.json';

loadFont({family: 'Be Vietnam Pro', url: staticFile('fonts/BeVietnamPro-Regular.ttf'), weight: '400'});
loadFont({family: 'Be Vietnam Pro', url: staticFile('fonts/BeVietnamPro-Bold.ttf'), weight: '700'});

export const FPS = 30;
const C = {ground: '#101411', ink: '#F2F4EF', acc: '#C3F85C', mut: '#8A938C', red: '#FF6B5A', green: '#4ADE80'};
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const inOut = Easing.bezier(0.65, 0, 0.35, 1);
const F = (s: number) => Math.round(s * FPS);
const acts = timing.acts;
export const TOTAL = F(timing.total);
const v = (t: number, a: number, b: number, x = 0, y = 1, e = ease) =>
  interpolate(t, [a, b], [x, y], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const useT = () => useCurrentFrame() / FPS;
const font: React.CSSProperties = {fontFamily: 'Be Vietnam Pro', color: C.ink};

/* ---------- building blocks ---------- */

// Words that rise in one after another.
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

// A real Paperclip screenshot floating on the ground, with a camera that dollies to what the voice names.
const Shot: React.FC<{src: string; keys: Key[]; enter: number; exit: number; hl?: HL[]; sweep?: boolean}> = ({src, keys, enter, exit, hl = [], sweep = true}) => {
  const t = useT();
  const {fx, fy, s} = camAt(t, keys);
  const tx = 960 - fx * s, ty = 540 - fy * s;
  const op = v(t, enter, enter + 0.5) * v(t, exit - 0.35, exit, 1, 0);
  const rise = v(t, enter, enter + 0.9, 70, 0);
  const sw = v(t, enter + 0.25, enter + 1.4, -0.3, 1.3, inOut);
  return (
    <AbsoluteFill style={{opacity: op, translate: `0 ${rise}px`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,.55), 0 0 0 1px rgba(242,244,239,.10)'}}>
          <Img src={staticFile(`v2/screens/${src}.png`)} style={{width: 1920, height: 1080, display: 'block'}} />
          {sweep && (
            <div style={{position: 'absolute', inset: 0, background: `linear-gradient(105deg, transparent ${sw * 100 - 12}%, rgba(255,255,255,.10) ${sw * 100}%, transparent ${sw * 100 + 12}%)`}} />
          )}
        </div>
      </div>
      {hl.map((h, i) => {
        const o = v(t, h.a, h.a + 0.3) * v(t, h.b - 0.25, h.b, 1, 0);
        if (o <= 0) return null;
        const col = h.c ?? C.acc;
        const x = tx + h.x * s, y = ty + h.y * s, w = h.w * s, hh = h.h * s;
        const grow = v(t, h.a, h.a + 0.45, 1.06, 1);
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: w, height: hh, opacity: o, transform: `scale(${grow})`}}>
            <div style={{position: 'absolute', inset: -6, borderRadius: 12, border: `3px solid ${col}`, boxShadow: `0 0 28px ${col}66, inset 0 0 18px ${col}22`}} />
            {h.label && (
              <div style={{...font, position: 'absolute', left: h.right ? w + 18 : -6, top: h.right ? -8 : -58, padding: '6px 16px', borderRadius: 10, background: col, color: C.ground, fontSize: 30, fontWeight: 700, whiteSpace: 'nowrap'}}>{h.label}</div>
            )}
          </div>
        );
      })}
    </AbsoluteFill>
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

const Chip: React.FC<{children: React.ReactNode; o: number; y?: number; c?: string}> = ({children, o, y = 0, c = C.acc}) => (
  <div style={{...font, display: 'inline-flex', alignItems: 'center', gap: 14, padding: '14px 30px', borderRadius: 40, border: `2px solid ${c}55`, background: 'rgba(16,20,17,.82)', fontSize: 36, fontWeight: 700, opacity: o, translate: `0 ${y}px`}}>
    <i style={{width: 14, height: 14, borderRadius: 7, background: c, display: 'block'}} />
    {children}
  </div>
);

/* ---------- Hồi 1 · Paperclip (11.6 s) ---------- */
const A1: React.FC = () => {
  const t = useT();
  const draw = v(t, 0.15, 1.25, 0, 1, inOut);
  const lockUp = v(t, 1.9, 2.9, 0, 1, inOut);
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Glow o={1 - lockUp * 0.6} />
      {/* the dot from the opening turns into the mark */}
      <div style={{position: 'absolute', left: 960 - 22, top: 540 - 22, width: 44, height: 44, borderRadius: 22, background: C.acc, boxShadow: '0 0 40px 10px rgba(195,248,92,.45)', opacity: v(t, 0.25, 0.6, 1, 0, Easing.linear), transform: `scale(${v(t, 0, 0.6, 1, 0.4, inOut)})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 1080, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40,
        transform: `translateX(${v(t, 0.55, 1.35, 410, 0, inOut)}px) translateY(${-lockUp * 430}px) scale(${1 - lockUp * 0.55})`, opacity: v(t, 3.4, 3.9, 1, 0)}}>
        <div style={{transform: `rotate(${v(t, 0.15, 1.25, -30, 0)}deg) scale(${v(t, 0.15, 1.25, 0.7, 1)})`}}><PaperclipMark size={190} draw={draw} /></div>
        <div style={{...font, fontSize: 168, fontWeight: 700, letterSpacing: -7, clipPath: `inset(0 ${v(t, 0.55, 1.25, 100, 0, inOut)}% 0 0)`}}>Paperclip</div>
      </div>
      <Shot src="dashboard" enter={2.0} exit={11.6}
        keys={[[0, 960, 540, 0.74], [3.2, 960, 540, 0.8, 1.2], [5.1, 960, 520, 0.92, 1.6], [8.6, 330, 840, 1.75, 1.0], [11.6, 300, 900, 2.0, 2.8]]}
        hl={[
          {a: 5.4, b: 8.0, x: 264, y: 309, w: 392, h: 91, label: 'Phòng ban · 19 agent'},
          {a: 6.3, b: 8.0, x: 1083, y: 309, w: 253, h: 91, label: 'Ngân sách'},
          {a: 7.1, b: 8.0, x: 26, y: 322, w: 190, h: 30, label: 'Lịch làm việc'},
          {a: 8.9, b: 11.6, x: 22, y: 1037, w: 190, h: 32, label: 'Bạn · Board'},
        ]} />
    </AbsoluteFill>
  );
};

/* ---------- Hồi 3 · Heartbeat, ngân sách, quyền duyệt (12.3 s) ---------- */
const A3: React.FC = () => {
  const t = useT();
  const ringO = v(t, 0.0, 0.4) * v(t, 4.4, 4.9, 1, 0);
  const R = 230;
  const kin = v(t, 8.4, 8.9) * v(t, 11.9, 12.3, 1, 0);
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Glow o={ringO} y={470} />
      <div style={{position: 'absolute', inset: 0, opacity: ringO}}>
        {[0.5, 1.5, 2.5, 3.5].map((p, i) => (
          <div key={i} style={{position: 'absolute', left: 960 - R, top: 470 - R, width: R * 2, height: R * 2, borderRadius: '50%', border: `2px solid ${C.acc}`, opacity: v(t, p, p + 1.1, 0.7, 0, Easing.out(Easing.quad)), transform: `scale(${v(t, p, p + 1.1, 1, 1.6, Easing.out(Easing.quad))})`}} />
        ))}
        <div style={{position: 'absolute', left: 960 - R, top: 470 - R, width: R * 2, height: R * 2, borderRadius: '50%', border: '2px solid rgba(242,244,239,.18)'}} />
        {Array.from({length: 19}).map((_, i) => {
          const ang = (i / 19) * Math.PI * 2 - Math.PI / 2;
          const on = v(t, 1.3 + i * 0.05, 1.5 + i * 0.05);
          return <div key={i} style={{position: 'absolute', left: 960 + Math.cos(ang) * R - 9, top: 470 + Math.sin(ang) * R - 9, width: 18, height: 18, borderRadius: 9,
            background: on > 0.5 ? C.acc : '#3a403b', boxShadow: on > 0.5 ? '0 0 18px rgba(195,248,92,.7)' : 'none', transform: `scale(${1 + on * 0.25})`}} />;
        })}
        <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center'}}><Words text="5 phút" at={0.45} size={120} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 800, display: 'flex', justifyContent: 'center', gap: 26}}>
          {[['Nhận việc', 2.55], ['Làm tiếp', 3.2], ['Ghi lại kết quả', 3.95]].map(([s, a], i) => (
            <Chip key={i} o={v(t, a as number, (a as number) + 0.35)} y={v(t, a as number, (a as number) + 0.5, 24, 0)}>{s}</Chip>
          ))}
        </div>
      </div>
      <Shot src="budgets" enter={4.6} exit={8.6}
        keys={[[0, 960, 540, 0.8], [5.6, 700, 480, 1.3, 1.0], [7.4, 760, 660, 1.3, 1.1]]}
        hl={[
          {a: 5.4, b: 7.0, x: 286, y: 440, w: 762, h: 102, label: 'Ngân sách công ty · $300/tháng'},
          {a: 7.3, b: 8.5, x: 264, y: 898, w: 1622, h: 172, label: 'Hạn mức riêng từng agent'},
        ]} />
      <div style={{position: 'absolute', inset: 0, opacity: kin}}>
        <Glow o={0.8} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center'}}><Words text="Tuyển thêm agent?" at={8.6} size={120} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 590, display: 'flex', justifyContent: 'center'}}>
          <div style={{...font, padding: '18px 44px', borderRadius: 50, border: `3px solid ${C.acc}`, color: C.acc, fontSize: 52, fontWeight: 700,
            opacity: v(t, 9.6, 9.8), transform: `scale(${v(t, 9.6, 9.9, 1.6, 1, Easing.out(Easing.cubic))}) rotate(${v(t, 9.6, 9.9, -8, -3)}deg)`}}>Cần Board duyệt</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Hồi 4 · NutriTrack (23.3 s) ---------- */
const A4: React.FC = () => {
  const t = useT();
  const title = v(t, 0.3, 0.7) * v(t, 5.0, 5.5, 1, 0);
  const design = v(t, 17.3, 17.9) * v(t, 19.4, 19.8, 1, 0);
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <div style={{position: 'absolute', inset: 0, opacity: title}}>
        <Glow />
        <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center'}}><Words text="NutriTrack" at={2.6} size={190} color={C.acc} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 255, textAlign: 'center'}}><Words text="Sản phẩm đầu tiên của công ty" at={0.5} size={40} color={C.mut} weight={400} stagger={0.04} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center'}}><Words text="Ứng dụng đếm calo cho người Việt" at={3.7} size={54} stagger={0.05} /></div>
      </div>
      <Shot src="issues" enter={5.3} exit={13.2}
        keys={[[0, 960, 540, 0.8], [6.4, 820, 380, 1.45, 1.0], [9.6, 900, 470, 1.15, 1.0], [11.6, 900, 760, 1.15, 1.2]]}
        hl={[
          {a: 7.7, b: 9.4, x: 282, y: 348, w: 1600, h: 30, label: 'QLD-1 · một task duy nhất'},
          {a: 9.4, b: 11.4, x: 300, y: 384, w: 1580, h: 152, label: 'Kỹ thuật chia tiếp'},
          {a: 11.5, b: 13.1, x: 320, y: 640, w: 1560, h: 290, label: 'QA chia tiếp'},
        ]} />
      <Shot src="qld-10" enter={13.1} exit={17.4}
        keys={[[0, 900, 560, 1.0], [14.2, 760, 560, 1.55, 1.1]]}
        hl={[
          {a: 14.4, b: 17.3, x: 436, y: 528, w: 120, h: 28, label: '3 persona', right: true},
          {a: 15.6, b: 17.3, x: 436, y: 554, w: 520, h: 28, label: '26 user story', right: true},
        ]} />
      <div style={{position: 'absolute', inset: 0, opacity: design}}>
        <div style={{position: 'absolute', left: 150, top: 150, width: 1120, height: 700, borderRadius: 18, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,.6)',
          translate: `${v(t, 17.3, 18.2, -80, 0)}px 0`}}>
          <Img src={staticFile('v2/design/desktop-dark.png')} style={{width: 1120, height: 700}} />
        </div>
        <div style={{position: 'absolute', left: 1330, top: 120, width: 380, height: 823, borderRadius: 28, overflow: 'hidden', boxShadow: '0 40px 120px rgba(0,0,0,.6)',
          translate: `0 ${v(t, 17.5, 18.4, 90, 0)}px`}}>
          <Img src={staticFile('v2/design/mobile-dark.png')} style={{width: 380, height: 823}} />
        </div>
        <div style={{position: 'absolute', left: 150, top: 900}}><Chip o={v(t, 17.8, 18.2)}>Design system · mockup của Designer</Chip></div>
      </div>
      <Shot src="issues" enter={19.5} exit={23.3}
        keys={[[0, 700, 530, 1.2], [20.6, 640, 535, 1.7, 1.1]]}
        hl={[{a: 20.4, b: 23.2, x: 340, y: 520, w: 470, h: 30, label: 'Hơn 200 món Việt'}]} />
    </AbsoluteFill>
  );
};

/* ---------- Hồi 5 · No-Go (15 s) ---------- */
const BUG_Y = [722, 757, 794, 829, 866, 901];
const A5: React.FC = () => {
  const t = useT();
  const stamp = v(t, 5.4, 5.62, 0, 1, Easing.out(Easing.cubic));
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Shot src="issues" enter={0.1} exit={3.7}
        keys={[[0, 900, 800, 1.2], [1.6, 860, 812, 1.45, 1.2]]}
        hl={BUG_Y.map((y, i) => ({a: 1.95 + i * 0.16, b: 3.6, x: 360, y: y - 14, w: 1060, h: 28, c: C.red, label: i === 0 ? '6 lỗi nặng' : undefined}))} />
      <Shot src="qld-29" enter={3.6} exit={8.7}
        keys={[[0, 960, 300, 1.25], [7.0, 860, 520, 1.4, 1.2]]}
        hl={[
          {a: 3.9, b: 6.3, x: 340, y: 16, w: 640, h: 30, label: 'QA → CEO', c: C.red},
          {a: 7.0, b: 8.6, x: 384, y: 525, w: 720, h: 38, label: 'CEO điều phối sửa lỗi'},
        ]} />
      {/* NO-GO stamp */}
      <AbsoluteFill style={{background: `rgba(16,20,17,${0.55 * stamp * v(t, 6.4, 6.8, 1, 0)})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', opacity: stamp * v(t, 6.4, 6.8, 1, 0)}}>
        <div style={{...font, color: C.red, border: `10px solid ${C.red}`, borderRadius: 26, padding: '14px 60px', fontSize: 200, fontWeight: 700, letterSpacing: 6,
          transform: `scale(${v(t, 5.4, 5.62, 2.2, 1, Easing.out(Easing.cubic))}) rotate(-7deg)`, boxShadow: `0 0 80px ${C.red}55`}}>NO-GO</div>
      </div>
      <Shot src="qld-48" enter={8.6} exit={10.6}
        keys={[[0, 760, 300, 1.35], [10.6, 760, 280, 1.45, 2.0]]}
        hl={[{a: 8.9, b: 10.5, x: 364, y: 16, w: 470, h: 30, label: 'Thu gọn về MVP'}]} />
      <Shot src="issues" enter={10.5} exit={15.0}
        keys={[[0, 860, 812, 1.45]]}
        hl={BUG_Y.map((y, i) => ({a: 10.9 + i * 0.16, b: 14.9, x: 360, y: y - 14, w: 1060, h: 28, c: C.green, label: i === 0 ? 'Đã sửa · QA kiểm lại · đóng' : undefined}))} />
    </AbsoluteFill>
  );
};

/* ---------- Hồi 6 · Văn phòng 3D (17.2 s) ---------- */
// Recorded from sim3d at 1920×1080 (DRYRUN proxy: the assignment is real UI, nothing written to Paperclip).
const Clip: React.FC<{from: number; to: number; src: number; zoom?: [number, number, number]}> = ({from, to, src, zoom}) => {
  const t = useT();
  if (t < from - 0.01 || t >= to) return null;
  const z = zoom ? v(t, from, to, 1, zoom[2], Easing.inOut(Easing.sin)) : 1;
  const ox = zoom ? zoom[0] : 960, oy = zoom ? zoom[1] : 540;
  return (
    <AbsoluteFill style={{opacity: v(t, from, from + 0.25)}}>
      <Sequence from={F(from)} layout="none">
        <OffthreadVideo src={staticFile('v2/office.mp4')} startFrom={F(src)} muted
          style={{width: 1920, height: 1080, transformOrigin: `${ox}px ${oy}px`, transform: `scale(${z})`}} />
      </Sequence>
    </AbsoluteFill>
  );
};
const A6: React.FC = () => {
  const t = useT();
  const titleO = v(t, 0.3, 0.7) * v(t, 2.6, 3.1, 1, 0);
  // Cursor overlay (the recording has no pointer): list item → agent, then the confirm button.
  const ct = t - 10.0 + 37.0; // source time in the recording
  const cx = ct < 37.97 ? v(ct, 37.47, 37.97, 145, 941, inOut) : v(ct, 38.7, 39.5, 941, 1120, inOut);
  const cy = ct < 37.97 ? v(ct, 37.47, 37.97, 298, 293, inOut) : v(ct, 38.7, 39.5, 293, 600, inOut);
  const click = v(ct, 39.6, 39.95, 0, 1);
  const curO = v(t, 10.05, 10.3) * v(t, 13.0, 13.3, 1, 0);
  const rew = v(t, 13.5, 16.8, 0, 1, Easing.inOut(Easing.quad));
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Clip from={0} to={5.0} src={8.0} zoom={[960, 540, 1.08]} />
      <Clip from={5.0} to={8.2} src={19.5} />
      <Clip from={8.2} to={10.0} src={13.0} zoom={[300, 50, 2.6]} />
      <Clip from={10.0} to={13.3} src={37.0} />
      <Clip from={13.3} to={17.2} src={23.0} zoom={[960, 540, 1.12]} />
      <AbsoluteFill style={{background: `rgba(16,20,17,${0.55 * titleO})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 410, textAlign: 'center', opacity: titleO}}>
        <Words text="Cả công ty," at={0.45} size={110} />
        <Words text="trong một văn phòng 3D." at={1.35} size={110} color={C.acc} />
      </div>
      {t > 2.9 && t < 5.0 && <div style={{position: 'absolute', left: 120, bottom: 110}}><Chip o={v(t, 2.9, 3.2) * v(t, 4.7, 5.0, 1, 0)}>Dữ liệu trực tiếp từ Paperclip</Chip></div>}
      {/* cursor */}
      <div style={{position: 'absolute', left: cx, top: cy, opacity: curO, transform: `scale(${1 - click * 0.15 + v(ct, 39.95, 40.2, 0, 0.15)})`}}>
        <svg width="54" height="54" viewBox="0 0 24 24"><path d="M4 2l14 9-6.5 1.5L15 20l-3 1.5-3.5-7.5L4 18z" fill="#fff" stroke="#101411" strokeWidth="1.3" strokeLinejoin="round" /></svg>
        <div style={{position: 'absolute', left: -20, top: -20, width: 60, height: 60, borderRadius: 30, border: `3px solid ${C.acc}`, opacity: click * v(ct, 39.95, 40.4, 1, 0), transform: `scale(${1 + click})`}} />
      </div>
      {t > 13.3 && (
        <div style={{position: 'absolute', left: 560, right: 560, bottom: 90, opacity: v(t, 13.4, 13.7) * v(t, 16.9, 17.2, 1, 0)}}>
          <div style={{...font, fontSize: 34, fontWeight: 700, marginBottom: 16, display: 'flex', justifyContent: 'space-between'}}><span>⏪ Phát lại lịch sử</span><span style={{color: C.mut}}>×8</span></div>
          <div style={{height: 10, borderRadius: 5, background: 'rgba(242,244,239,.15)'}}><div style={{height: 10, width: `${rew * 100}%`, borderRadius: 5, background: C.acc}} /></div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- Hồi 7 · Telegram (11.4 s) ---------- */
const MSGS: {at: number; icon: string; head: string; body: string; link?: string}[] = [
  {at: 3.8, icon: '⚠️', head: 'QLD-54 → blocked', body: '[Backend → Deploy] Cảnh báo: image deploy QLD-53 build amd64 trong khi VPS Oracle là ARM64'},
  {at: 6.25, icon: '🔴', head: 'Agent Backend Dev 2 lỗi', body: 'Lượt chạy quá thời gian (timeout 1800s)'},
  {at: 7.15, icon: '📝', head: 'Cần duyệt (hire_agent)', body: 'Tuyển thêm Frontend Dev 3', link: '127.0.0.1:3100/QLD/approvals/…'},
];
const A7: React.FC = () => {
  const t = useT();
  const zoom = v(t, 9.0, 9.9, 0, 1, inOut);
  const phoneO = v(t, 0.6, 1.2) * v(t, 9.3, 9.8, 1, 0);
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Glow o={0.8} x={1300} />
      <div style={{position: 'absolute', left: 150, top: 380, opacity: v(t, 9.0, 9.4, 1, 0)}}>
        <Words text="Khi bạn rời máy tính," at={0.45} size={74} color={C.mut} />
        <Words text="công ty vẫn báo cho bạn." at={1.9} size={74} />
      </div>
      {/* phone */}
      <div style={{position: 'absolute', left: 1130, top: 90, width: 460, height: 920, borderRadius: 58, background: '#0b0f0c', border: '10px solid #2a302b', overflow: 'hidden', opacity: phoneO,
        transformOrigin: '1130px 760px', transform: `translateY(${v(t, 0.6, 1.4, 80, 0)}px) scale(${1 + zoom * 0.6})`, boxShadow: '0 50px 140px rgba(0,0,0,.6)'}}>
        <div style={{...font, height: 120, padding: '52px 26px 0', display: 'flex', alignItems: 'center', gap: 16, background: '#17201a', borderBottom: '1px solid #253027'}}>
          <div style={{width: 46, height: 46, borderRadius: 23, background: C.acc, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><PaperclipMark size={28} draw={1} color={C.ground} /></div>
          <div><div style={{fontSize: 26, fontWeight: 700}}>Paperclip Alerts</div><div style={{fontSize: 20, color: C.mut}}>bot</div></div>
        </div>
        <div style={{position: 'absolute', left: 18, right: 18, bottom: 40, display: 'flex', flexDirection: 'column', gap: 16}}>
          {MSGS.map((m, i) => {
            const o = v(t, m.at, m.at + 0.35);
            if (o <= 0) return null;
            const tap = m.link ? v(t, 8.5, 8.8) : 0;
            return (
              <div key={i} style={{...font, background: '#1f2a22', borderRadius: '22px 22px 22px 6px', padding: '16px 20px', opacity: o, translate: `0 ${v(t, m.at, m.at + 0.5, 30, 0)}px`, fontSize: 24, lineHeight: 1.35}}>
                <div style={{fontWeight: 700, marginBottom: 6}}>{m.icon} {m.head}</div>
                <div style={{color: '#cdd5cb'}}>{m.body}</div>
                {m.link && <div style={{marginTop: 8, color: '#7cc4ff', textDecoration: 'underline', position: 'relative'}}>{m.link}
                  <span style={{position: 'absolute', left: 120, top: -10, width: 50, height: 50, borderRadius: 25, background: 'rgba(124,196,255,.35)', opacity: tap * v(t, 8.8, 9.3, 1, 0), transform: `scale(${0.5 + tap})`}} /></div>}
                <div style={{textAlign: 'right', fontSize: 18, color: C.mut, marginTop: 4}}>{['10:42', '10:47', '10:52'][i]}</div>
              </div>
            );
          })}
        </div>
      </div>
      <Shot src="approvals-all" enter={9.4} exit={11.4} sweep={false}
        keys={[[0, 900, 330, 1.25], [11.4, 900, 320, 1.35, 2.0]]}
        hl={[{a: 9.9, b: 11.3, x: 272, y: 150, w: 1600, h: 80, label: 'Trang duyệt của Board'}]} />
    </AbsoluteFill>
  );
};

/* ---------- HyperFrames scenes (open / team / end) ---------- */
const HF: React.FC<{from: number}> = ({from}) => (
  <OffthreadVideo src={staticFile('v2/hf-scenes.mp4')} startFrom={F(from)} muted style={{width: 1920, height: 1080}} />
);

/* ---------- audio ---------- */
const VO_FILES = ['00-mo', '01-paperclip', '02-doi-ngu', '03-heartbeat', '04-nutritrack', '05-no-go', '06-3d', '07-telegram', '08-ket'];
const musicVolume = (f: number) => {
  const t = f / FPS;
  let duck = 0;
  for (const a of acts) duck = Math.max(duck, v(t, a.vo - 0.35, a.vo, 0, 1) * v(t, a.vo + a.dur, a.vo + a.dur + 0.6, 1, 0));
  const base = 0.5 - duck * 0.32;
  return base * v(t, 0, 1.2) * v(t, timing.total - 2.5, timing.total, 1, 0, Easing.linear);
};
const SFX: [number, string, number][] = [
  [acts[1].start, 'whoosh', 0.35], [acts[2].start, 'whoosh', 0.3], [acts[3].start, 'whoosh', 0.3], [acts[4].start, 'whoosh', 0.3],
  [acts[5].start + 5.4, 'whip', 0.5], [acts[6].start, 'whoosh', 0.35], [acts[7].start, 'whoosh', 0.3], [acts[8].start, 'whoosh', 0.3],
];

export const PaperclipV2: React.FC<{music?: string}> = ({music = 'bgm-a'}) => {
  const seg = (i: number) => ({from: F(acts[i].start), durationInFrames: F(acts[i].end - acts[i].start) + 1});
  return (
    <AbsoluteFill style={{background: C.ground}}>
      <Sequence {...seg(0)}><HF from={0} /></Sequence>
      <Sequence {...seg(1)}><A1 /></Sequence>
      <Sequence {...seg(2)}><HF from={14.5} /></Sequence>
      <Sequence {...seg(3)}><A3 /></Sequence>
      <Sequence {...seg(4)}><A4 /></Sequence>
      <Sequence {...seg(5)}><A5 /></Sequence>
      <Sequence {...seg(6)}><A6 /></Sequence>
      <Sequence {...seg(7)}><A7 /></Sequence>
      <Sequence {...seg(8)}><HF from={40.9} /></Sequence>

      <Audio src={staticFile(`v2/music/${music}.mp3`)} volume={musicVolume} />
      {acts.map((a, i) => (
        <Sequence key={i} from={F(a.vo)} layout="none"><Audio src={staticFile(`v2/vo/${VO_FILES[i]}.mp3`)} volume={1} /></Sequence>
      ))}
      {SFX.map(([s, n, vol], i) => (
        <Sequence key={'s' + i} from={Math.max(0, F(s) - 6)} layout="none"><Audio src={staticFile(`audio/${n}.wav`)} volume={vol} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
