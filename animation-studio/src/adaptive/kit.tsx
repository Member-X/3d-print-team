// kit.tsx — 2D motion-graphics building blocks for Layers Explained videos (Remotion, core only).
// Everything is driven by `t` = seconds since the scene started (from useT()).
import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

export const C = { bg: '#13203b', panel: '#1c2d50', panel2: '#243a66', ink: '#f4f1ea', sub: '#9fb0cf', orange: '#ff9f43', teal: '#2ec4b6', yellow: '#ffd23f', red: '#ff5a5f', green: '#5cd18a', blue: '#4f9bd8', dim: '#3a4f7a' };
const CL = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
export const useT = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
export const ease = (t: number, a: number, d = 0.5) => interpolate(t, [a, a + d], [0, 1], { ...CL, easing: Easing.out(Easing.cubic) });
export const inout = (t: number, a: number, d = 1) => interpolate(t, [a, a + d], [0, 1], { ...CL, easing: Easing.inOut(Easing.cubic) });
export const pop = (t: number, a: number, d = 0.4) => interpolate(t, [a, a + d], [0, 1], { ...CL, easing: Easing.out(Easing.back(1.8)) });
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const mix = (a: string, b: string, k: number) => { const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k)))).join(',')})`; };

// ---------- type ----------
export const H1: React.FC<{ text: string; x?: number; y?: number; size?: number; color?: string; t0?: number; center?: boolean }> = ({ text, x = 120, y = 120, size = 92, color = C.ink, t0 = 0, center }) => {
  const t = useT();
  return (
    <div style={{ position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, top: y, display: 'flex', justifyContent: center ? 'center' : 'flex-start', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, lineHeight: 1.05 }}>
      {text.split('').map((ch, i) => { const k = pop(t, t0 + i * 0.022, 0.45); return <span key={i} style={{ display: 'inline-block', translate: `0px ${(1 - k) * 50}px`, opacity: Math.min(1, k * 1.4), whiteSpace: 'pre' }}>{ch}</span>; })}
    </div>
  );
};
export const Sub: React.FC<{ text: string; x?: number; y?: number; size?: number; color?: string; t0?: number; center?: boolean }> = ({ text, x = 120, y = 230, size = 44, color = C.sub, t0 = 0.2, center }) => {
  const t = useT(); const k = ease(t, t0, 0.5);
  return <div style={{ position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, textAlign: center ? 'center' : 'left', top: y, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, opacity: k, translate: `0px ${(1 - k) * 20}px` }}>{text}</div>;
};
export const Pill: React.FC<{ text: string; x: number; y: number; t0?: number; bg?: string; fg?: string; size?: number; anchor?: 'left' | 'center' }> = ({ text, x, y, t0 = 0.3, bg = C.yellow, fg = C.bg, size = 38, anchor = 'left' }) => {
  const t = useT(); const k = pop(t, t0);
  if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y, translate: anchor === 'center' ? '-50% 0px' : undefined, scale: `${k}`, transformOrigin: anchor === 'center' ? 'center' : 'left center', background: bg, color: fg, fontFamily: 'Nunito', fontWeight: 900, fontSize: size, padding: `${size * 0.36}px ${size * 0.8}px`, borderRadius: size * 1.2, letterSpacing: 1, whiteSpace: 'nowrap' }}>{text}</div>;
};
export const Label: React.FC<{ text: string; x: number; y: number; t0?: number; size?: number; color?: string; anchor?: 'left' | 'center' }> = ({ text, x, y, t0 = 0.3, size = 34, color = C.sub, anchor = 'center' }) => {
  const t = useT(); const k = ease(t, t0, 0.4);
  return <div style={{ position: 'absolute', left: x, top: y, translate: anchor === 'center' ? '-50% 0px' : undefined, fontFamily: 'Nunito', fontWeight: 900, fontSize: size, color, opacity: k, whiteSpace: 'nowrap' }}>{text}</div>;
};
export const Bar: React.FC<{ label: string; value: number; max: number; x?: number; y: number; color: string; t0?: number; w?: number; tag?: string }> = ({ label, value, max, x = 120, y, color, t0 = 0.4, w = 680, tag }) => {
  const t = useT(); const k = inout(t, t0, 0.9);
  return (
    <div style={{ position: 'absolute', left: x, top: y, fontFamily: 'Nunito', fontWeight: 900 }}>
      <div style={{ fontSize: 30, color: C.sub, marginBottom: 8, opacity: ease(t, t0 - 0.2) }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <div style={{ width: w * (value / max) * k, height: 36, borderRadius: 18, background: color }} />
        {tag && <div style={{ fontSize: 34, color: C.ink, opacity: ease(t, t0 + 0.8) }}>{tag}</div>}
      </div>
    </div>
  );
};
export const Big: React.FC<{ lines: { text: string; color?: string; size?: number }[]; y?: number; t0?: number }> = ({ lines, y = 330, t0 = 0 }) => (
  <>{lines.map((l, i) => <H1 key={i} text={l.text} color={l.color} size={l.size || 120} y={y + i * ((l.size || 120) * 1.15)} t0={t0 + i * 0.25} center />)}</>
);

// ---------- backgrounds ----------
export const Bg: React.FC<{ panel?: boolean }> = ({ panel }) => {
  const t = useT(); const w = ease(t, 0, 0.35);
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: C.bg }} />
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, opacity: 0.35 }}>
        {Array.from({ length: 12 }).map((_, j) => Array.from({ length: 20 }).map((__, i) => <circle key={`${i}-${j}`} cx={60 + i * 96} cy={60 + j * 96} r={2.2} fill={C.dim} />))}
      </svg>
      {panel && <div style={{ position: 'absolute', inset: 0, background: C.panel, clipPath: `inset(${(1 - w) * 100}% 0 0 0)` }} />}
    </>
  );
};
export const Layer: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;

// ---------- chapter card ----------
export const Chapter: React.FC<{ n: number; total: number; title: string; icon?: React.ReactNode }> = ({ n, total, title, icon }) => {
  const t = useT(); const k = pop(t, 0.05, 0.5); const lines = title.split('\n');
  return (
    <>
      <Bg panel />
      <Layer>
        <circle cx={560} cy={540} r={250 * k} fill={C.panel2} />
        <g transform={`translate(560 540) scale(${k})`}>{icon}</g>
      </Layer>
      <div style={{ position: 'absolute', left: 900, top: 300, width: 110, height: 110, borderRadius: 60, background: C.yellow, color: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, scale: `${pop(t, 0.15)}` }}>{n}</div>
      {lines.map((l, i) => <H1 key={i} text={l} x={900} y={450 + i * 100} size={88} t0={0.25 + i * 0.15} />)}
      <Sub text={`chapter ${n} of ${total}`} x={904} y={460 + lines.length * 100} t0={0.6} />
    </>
  );
};

// ---------- dome slices ----------
type L = { z: number; t: number };
export const halfW = (R: number, z: number) => R * Math.sqrt(Math.max(0, 1 - (z / R) ** 2));
export const fixedLayers = (R: number, t: number): L[] => { const o: L[] = []; for (let z = 0; z < R - 0.5; z += t) o.push({ z, t: Math.min(t, R - z) }); return o; };
export const adaptiveLayers = (R: number, tMax: number, tMin: number, pow = 1.6): L[] => { const o: L[] = []; let z = 0; while (z < R - 0.5) { const t = Math.min(tMax + (tMin - tMax) * Math.pow(z / R, pow), R - z); o.push({ z, t }); z += t; } return o; };
export const Dome: React.FC<{ cx: number; by: number; R: number; layers: L[]; reveal?: number; colored?: boolean; tMin?: number; tMax?: number; ghost?: boolean; color?: string }> = ({ cx, by, R, layers, reveal = 1, colored, tMin = 9, tMax = 38, ghost = true, color = C.ink }) => {
  const shown = Math.floor(layers.length * reveal + 0.0001);
  return (
    <g>
      {ghost && <path d={`M ${cx - R} ${by} A ${R} ${R} 0 0 1 ${cx + R} ${by}`} fill="none" stroke={C.sub} strokeWidth={3} strokeDasharray="10 10" opacity={0.55} />}
      {layers.slice(0, shown).map((Ly, i) => { const w = halfW(R, Ly.z + Ly.t); const k = (tMax - Ly.t) / (tMax - tMin || 1); return <rect key={i} x={cx - w} y={by - Ly.z - Ly.t} width={w * 2} height={Math.max(1, Ly.t - 1.5)} rx={Math.min(6, Ly.t / 2)} fill={colored ? mix(C.teal, C.orange, k) : color} />; })}
    </g>
  );
};
export const Magnifier: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => (
  <g opacity={k}><circle cx={x} cy={y} r={r * k} fill="none" stroke={C.yellow} strokeWidth={10} /><line x1={x + r * 0.7 * k} y1={y + r * 0.7 * k} x2={x + r * 1.25 * k} y2={y + r * 1.25 * k} stroke={C.yellow} strokeWidth={16} strokeLinecap="round" /></g>
);
// stepped slope: n layers of height h on a slope of `deg` degrees from flat
export const Slope: React.FC<{ x: number; by: number; deg: number; h: number; n: number; k?: number; color?: string }> = ({ x, by, deg, h, n, k = 1, color = C.ink }) => {
  const step = h / Math.tan((deg * Math.PI) / 180); const shown = Math.ceil(n * k);
  return (
    <g>
      <line x1={x} y1={by} x2={x + step * n} y2={by - h * n} stroke={C.sub} strokeWidth={3} strokeDasharray="10 8" opacity={0.7} />
      {Array.from({ length: shown }).map((_, i) => <rect key={i} x={x + step * i} y={by - h * (i + 1)} width={step * (n - i) + 40} height={h - 2} rx={3} fill={color} />)}
    </g>
  );
};
export const Clock: React.FC<{ x: number; y: number; r: number; t: number; speed?: number; color?: string }> = ({ x, y, r, t, speed = 1, color = C.ink }) => {
  const a = t * speed * Math.PI;
  return <g><circle cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth={8} /><line x1={x} y1={y} x2={x + Math.sin(a) * r * 0.75} y2={y - Math.cos(a) * r * 0.75} stroke={color} strokeWidth={8} strokeLinecap="round" /><line x1={x} y1={y} x2={x + Math.sin(a / 12) * r * 0.5} y2={y - Math.cos(a / 12) * r * 0.5} stroke={color} strokeWidth={8} strokeLinecap="round" /><circle cx={x} cy={y} r={8} fill={color} /></g>;
};
export const Check: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s * k})`}><circle r={44} fill={C.green} /><path d="M -20 2 L -6 16 L 22 -14" fill="none" stroke={C.bg} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>;
export const Cross: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s * k})`}><circle r={44} fill={C.red} /><path d="M -16 -16 L 16 16 M 16 -16 L -16 16" stroke={C.bg} strokeWidth={10} strokeLinecap="round" /></g>;
export const QMark: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : <text x={x} y={y} fontFamily="Fredoka" fontWeight={700} fontSize={260 * s * k} fill={C.yellow} textAnchor="middle" dominantBaseline="middle">?</text>;

// ---------- slicer UI mockups ----------
export const Panel: React.FC<{ x: number; y: number; w: number; h: number; title: string; k: number; children?: React.ReactNode; accent?: string }> = ({ x, y, w, h, title, k, children, accent = C.orange }) => (
  <g opacity={k} transform={`translate(0 ${(1 - k) * 40})`}>
    <rect x={x} y={y} width={w} height={h} rx={22} fill={C.panel2} />
    <rect x={x} y={y} width={w} height={64} rx={22} fill={accent} /><rect x={x} y={y + 40} width={w} height={24} fill={accent} />
    <text x={x + 28} y={y + 43} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.bg}>{title}</text>
    {children}
  </g>
);
export const Btn: React.FC<{ x: number; y: number; w?: number; text: string; hot?: number }> = ({ x, y, w = 240, text, hot = 0 }) => (
  <g><rect x={x} y={y} width={w} height={64} rx={32} fill={mix('#33497a', C.yellow, hot)} stroke={C.ink} strokeOpacity={0.15} /><text x={x + w / 2} y={y + 43} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={28} fill={hot > 0.5 ? C.bg : C.ink}>{text}</text>{hot > 0.5 && <circle cx={x + w - 16} cy={y + 16} r={10 + 10 * (1 - hot)} fill="none" stroke={C.yellow} strokeWidth={4} />}</g>
);
export const Slider: React.FC<{ x: number; y: number; w: number; pos: number; left: string; right: string }> = ({ x, y, w, pos, left, right }) => (
  <g><rect x={x} y={y - 6} width={w} height={12} rx={6} fill={C.dim} /><rect x={x} y={y - 6} width={w * pos} height={12} rx={6} fill={C.orange} /><circle cx={x + w * pos} cy={y} r={22} fill={C.ink} />
    <text x={x} y={y + 56} fontFamily="Nunito" fontWeight={900} fontSize={28} fill={C.sub}>{left}</text><text x={x + w} y={y + 56} textAnchor="end" fontFamily="Nunito" fontWeight={900} fontSize={28} fill={C.sub}>{right}</text></g>
);
export const Checkbox: React.FC<{ x: number; y: number; on: number; text: string }> = ({ x, y, on, text }) => (
  <g><rect x={x} y={y} width={44} height={44} rx={10} fill={mix('#33497a', C.green, on)} />{on > 0.5 && <path d={`M ${x + 10} ${y + 22} L ${x + 19} ${y + 32} L ${x + 35} ${y + 12}`} fill="none" stroke={C.bg} strokeWidth={6} strokeLinecap="round" />}<text x={x + 64} y={y + 33} fontFamily="Nunito" fontWeight={900} fontSize={32} fill={C.ink}>{text}</text></g>
);

// ---------- objects ----------
export const Vase: React.FC<{ cx: number; by: number; s?: number; bands?: boolean; k?: number; spiral?: boolean; t?: number }> = ({ cx, by, s = 1, bands, k = 1, spiral, t = 0 }) => {
  const rows = 26; const H = 520 * s;
  const prof = (u: number) => (u < 0.72 ? 150 : 150 - 60 * Math.pow((u - 0.72) / 0.28, 1.4) - 40 * Math.sin(((u - 0.72) / 0.28) * Math.PI) * 0.6) * s;
  return (
    <g>
      {Array.from({ length: Math.floor(rows * k) }).map((_, i) => { const u = i / rows; const w = prof(u); const thin = u > 0.68; const hh = H / rows; return <rect key={i} x={cx - w} y={by - (i + 1) * hh} width={w * 2} height={hh - 2} rx={4} fill={bands ? (thin ? C.orange : C.teal) : C.ink} opacity={spiral ? 0.85 : 1} />; })}
      {spiral && <path d={Array.from({ length: 60 }).map((_, i) => `${i ? 'L' : 'M'} ${cx - 150 * s + ((i * 37 + t * 200) % (300 * s))} ${by - (i / 60) * H}`).join(' ')} stroke={C.yellow} strokeWidth={3} fill="none" opacity={0.6} />}
    </g>
  );
};
export const Ball: React.FC<{ cx: number; cy: number; r: number; k?: number }> = ({ cx, cy, r, k = 1 }) => {
  const L = adaptiveLayers(r, 30, 10, 1.2); const n = Math.floor(L.length * k);
  return <g>{L.slice(0, n).map((Ly, i) => { const w = halfW(r, Ly.z + Ly.t); const kk = (30 - Ly.t) / 20; return <g key={i}><rect x={cx - w} y={cy - Ly.z - Ly.t} width={w * 2} height={Ly.t - 1.5} rx={4} fill={mix(C.teal, C.orange, kk)} /><rect x={cx - w} y={cy + Ly.z} width={w * 2} height={Ly.t - 1.5} rx={4} fill={mix(C.teal, C.orange, kk)} /></g>; })}</g>;
};
export const Nozzle: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = '#c9a24a' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-60} y={-160} width={120} height={70} rx={8} fill="#8a93ab" /><rect x={-42} y={-90} width={84} height={50} rx={6} fill={color} /><polygon points="-42,-40 42,-40 12,20 -12,20" fill={color} /><circle cx={0} cy={24} r={6} fill={C.bg} /></g>
);
export const Helmet: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -110 40 A 110 110 0 0 1 110 40 L 110 60 L -110 60 Z" fill={C.blue} /><rect x={-120} y={40} width={240} height={30} rx={12} fill={C.ink} /><rect x={-20} y={-70} width={40} height={110} rx={10} fill={'#6fb2ea'} /></g>;
export const Head: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={80} ry={100} fill={C.orange} /><rect x={-40} y={90} width={80} height={60} rx={12} fill={C.orange} /><circle cx={-28} cy={-10} r={10} fill={C.bg} /><circle cx={28} cy={-10} r={10} fill={C.bg} /></g>;
export const Box3: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = C.blue }) => <g transform={`translate(${x} ${y}) scale(${s})`}><polygon points="-100,-40 0,-90 100,-40 0,10" fill={mix(color, '#ffffff', 0.25)} /><polygon points="-100,-40 0,10 0,120 -100,70" fill={color} /><polygon points="100,-40 0,10 0,120 100,70" fill={mix(color, '#000000', 0.25)} /></g>;
export const Fan: React.FC<{ x: number; y: number; r: number; t: number }> = ({ x, y, r, t }) => <g transform={`translate(${x} ${y}) rotate(${t * 400})`}>{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-r * 0.5} rx={r * 0.22} ry={r * 0.5} fill={C.blue} transform={`rotate(${a})`} />)}<circle r={r * 0.15} fill={C.ink} /></g>;
export const Lamp: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <g><path d={`M ${x} ${y} L ${x + 120} ${y - 40} L ${x + 140} ${y + 40} Z`} fill={C.yellow} /><path d={`M ${x + 130} ${y} L ${x + 900} ${y - 260} L ${x + 900} ${y + 300} Z`} fill={C.yellow} opacity={0.12 * k} /><rect x={x - 20} y={y} width={16} height={260} fill={C.sub} /></g>;
export const Tower: React.FC<{ x: number; by: number; h: number }> = ({ x, by, h }) => <g>{Array.from({ length: 12 }).map((_, i) => <rect key={i} x={x - 50} y={by - (i + 1) * (h / 12)} width={100} height={h / 12 - 2} fill={[C.orange, C.teal, C.yellow][i % 3]} rx={3} />)}</g>;
