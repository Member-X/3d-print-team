// FitWhereShort.tsx: "Where's the fit test in Layerling?" (reply to a viewer comment), 1080x1920.
// One continuous take of the real UI (layerling-recorder/fitwhere-short.mjs), with a camera that zooms to the gear
// in the window's top-right corner and to the settings window. Cards at the top, word captions at y 1330.
import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, pop, H1, Pill } from '../adaptive/kit';
import { FW } from './fitwhereTimeline';

// Camera keys: [time, scale, footage x, footage y, screen x, screen y] (footage point drawn at screen point).
type Key = [number, number, number, number, number, number];
const GEAR = [1.8, 1049, 18, 880, 560];
const DLG = [1.42, 535, 400, 540, 860];
const TOP = [1.05, 560, 1005, 540, 960];
const k = (t: number, v: number[]): Key => [t, ...v] as Key;
const KEYS: Key[] = [
  k(0, [1, 540, 960, 540, 960]), k(6.4, [1, 540, 960, 540, 960]),
  k(7.2, GEAR), k(8.95, GEAR),
  k(9.45, DLG), k(23.25, DLG),
  k(23.31, TOP), k(39.2, TOP),
  k(39.75, GEAR), k(40.6, GEAR),
  k(41.0, DLG), k(49.7, DLG),
  k(50.3, TOP), k(52.9, TOP),
  k(53.6, GEAR), k(99, GEAR),
];
const smooth = (x: number) => x * x * (3 - 2 * x);
function cam(t: number) {
  let i = KEYS.findIndex((q) => q[0] > t); if (i <= 0) i = i === 0 ? 1 : KEYS.length - 1;
  const a = KEYS[i - 1], b = KEYS[i];
  const f = b[0] - a[0] < 0.1 ? (t >= b[0] ? 1 : 0) : smooth(Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))));
  // interpolate in log-scale for the zoom so it feels even
  const s = Math.exp(Math.log(a[1]) + (Math.log(b[1]) - Math.log(a[1])) * f);
  const L = (j: number) => a[j] + (b[j] - a[j]) * f;
  return { s, fx: L(2), fy: L(3), sx: L(4), sy: L(5) };
}

const Footage: React.FC = () => {
  const t = useT(); const { s, fx, fy, sx, sy } = cam(t);
  return (
    <div style={{ position: 'absolute', left: sx - fx * s, top: sy - fy * s, width: 1080 * s, height: 1920 * s, borderRadius: 14 * s, overflow: 'hidden', boxShadow: '0 18px 60px rgba(0,0,0,.55)' }}>
      <OffthreadVideo src={staticFile('layerling/fitwhere/FW_MAIN.mp4')} muted style={{ width: '100%', height: '100%' }} />
    </div>
  );
};

const StepCard: React.FC<{ n: string; title: string; value: string; t0: number }> = ({ n, title, value, t0 }) => {
  const t = useT() - t0; const kk = pop(t, 0.05, 0.45); if (t < 0) return null;
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 150, display: 'flex', alignItems: 'center', gap: 28, scale: `${kk}`, transformOrigin: 'left center', opacity: Math.min(1, kk * 1.5) }}>
      {n && <div style={{ width: 120, height: 120, flexShrink: 0, borderRadius: 60, background: C.orange, color: C.bg, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,0,0,.25)' }}>{n}</div>}
      <div style={{ background: C.bg, borderRadius: 30, padding: '18px 34px', boxShadow: '0 8px 24px rgba(0,0,0,.35)', border: '3px solid rgba(255,255,255,.12)' }}>
        <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: C.ink, lineHeight: 1.05 }}>{title}</div>
        {value && <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 42, color: C.yellow, marginTop: 4 }}>{value}</div>}
      </div>
    </div>
  );
};

const CommentCard: React.FC = () => {
  const t = useT(); const kk = pop(t, 0.6, 0.45); if (t < 0.6) return null;
  return (
    <div style={{ position: 'absolute', left: 90, right: 90, top: 560, background: '#ffffff', borderRadius: 28, padding: '28px 34px', boxShadow: '0 14px 40px rgba(0,0,0,.35)', display: 'flex', gap: 26, scale: `${kk}`, opacity: Math.min(1, kk * 1.5) }}>
      <div style={{ width: 92, height: 92, borderRadius: 46, background: C.teal, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: '#fff' }}>?</div>
      <div>
        <div style={{ fontFamily: 'Nunito', fontWeight: 800, fontSize: 34, color: '#606060' }}>A viewer asked:</div>
        <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 50, color: '#0f0f0f', lineHeight: 1.15, marginTop: 6 }}>Where is the fit test in Layerling?</div>
      </div>
    </div>
  );
};

const Title: React.FC<{ a: string; b: string }> = ({ a, b }) => (
  <div style={{ position: 'absolute', left: 60, right: 60, top: 150, background: C.bg, borderRadius: 34, padding: '26px 30px 34px', boxShadow: '0 8px 24px rgba(0,0,0,.35)' }}>
    <div style={{ position: 'relative', height: 230 }}>
      <H1 text={a} center y={0} size={96} />
      <H1 text={b} center y={112} size={96} color={C.yellow} t0={0.25} />
    </div>
  </div>
);

/** Ring sliding along the holes from the tightest, stopping on 0.15 (an example), then the tag. */
const HoleScan: React.FC<{ t0: number }> = ({ t0 }) => {
  const t = useT() - t0; if (t < 0) return null;
  const [s, fx, fy, sx, sy] = TOP;
  const P = FW.holes.map(([x, y]) => [sx + (x - fx) * s, sy + (y - fy) * s]);
  const stop = 2, p = Math.min(stop, Math.max(0, (t - 0.3) / 0.9));
  const i = Math.floor(p), fr = p - i, a = P[i], b = P[Math.min(P.length - 1, i + 1)];
  const x = a[0] + (b[0] - a[0]) * fr, y = a[1] + (b[1] - a[1]) * fr, done = p >= stop, r = 50;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <circle cx={x} cy={y} r={r} fill="none" stroke={C.bg} strokeWidth={18} />
        <circle cx={x} cy={y} r={r} fill="none" stroke={done ? C.green : C.yellow} strokeWidth={10} />
      </svg>
      {done && <Pill text="EXAMPLE: 0.15 mm PER SIDE" x={540} y={1150} anchor="center" t0={t0 + 2.4} bg={C.yellow} size={48} />}
    </>
  );
};

const Captions: React.FC<{ words: [string, number, number][] }> = ({ words }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const groups = React.useMemo(() => { const g: number[][] = []; let cur: number[] = [], chars = 0; words.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; }, [words]);
  const i = words.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = groups.find((g) => g.includes(i)) ?? [i];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 80 }}>
      {group.map((q) => <span key={q} style={{ color: q === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{words[q][0]}</span>)}
    </div>
  );
};

const between = (t: number, a: number, b: number) => t >= a && t < b;
export const FitWhereShort: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const t = useT();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Footage />
      {between(t, 0, 4.5) && <><Title a="WHERE'S THE" b="FIT TEST?" /><CommentCard /><Pill text="LAYERLING v1.195 · SAME IN v1.201" x={540} y={900} anchor="center" t0={1.0} bg={C.teal} size={44} /></>}
      {between(t, 4.5, 9.4) && <StepCard t0={4.5} n="1" title="OPEN A DESIGN" value="then the gear, top right" />}
      {between(t, 9.4, 22.2) && <StepCard t0={9.4} n="2" title="WORKPLANE" value="› Printer play › Make fit test" />}
      {between(t, 22.2, 30.7) && <StepCard t0={22.2} n="3" title="PRINT IT" value="7 holes · 5 mm pin" />}
      {between(t, 30.7, 39.2) && <StepCard t0={30.7} n="4" title="READ IT" value="snuggest hole it turns in" />}
      {between(t, 34.0, 39.2) && <HoleScan t0={34.0} />}
      {between(t, 39.2, 49.1) && <StepCard t0={39.2} n="5" title="CLICK YOUR NUMBER" value="gear › Workplane › Printer play" />}
      {t >= 49.1 && <><StepCard t0={49.1} n="" title="GEAR › WORKPLANE" value="› Printer play › Make fit test" /><Pill text="LAYERLING v1.195 · SAME IN v1.201" x={540} y={420} anchor="center" t0={49.6} bg={C.teal} size={40} /></>}
      <Captions words={FW.words} />
      {withAudio && <Audio src={staticFile('layerling/fitwhere/mix.wav')} />}
    </AbsoluteFill>
  );
};
