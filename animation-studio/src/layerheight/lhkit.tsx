// lhkit.tsx — drawings for "Which Layer Height Should You Use?" (real Bambu slice profiles + simple diagrams).
import React from 'react';
import { C, ease, inout, pop, lerp } from '../adaptive/kit';
import PROF from './profiles.json';

export type LH = '0.28' | '0.2' | '0.12' | '0.08';
export const LHC: Record<LH, string> = { '0.28': C.orange, '0.2': C.teal, '0.12': C.yellow, '0.08': C.blue };
export const LHN: Record<LH, string> = { '0.28': '0.28 MM', '0.2': '0.20 MM', '0.12': '0.12 MM', '0.08': '0.08 MM' };
const P = PROF as unknown as Record<LH, [number, number][]>;

/** Real stair-step silhouette of the sliced 30 mm dome. cx/by = centre bottom (px); s = px per mm; reveal 0..1 builds it up. */
export const DomeSlice: React.FC<{ lh: LH; cx: number; by: number; s?: number; reveal?: number; color?: string; k?: number; half?: boolean }> = ({ lh, cx, by, s = 9, reveal = 1, color, k = 1, half }) => {
  if (k <= 0) return null;
  const L = P[lh]; const n = Math.max(1, Math.round(L.length * reveal)); let z0 = 0;
  const col = color ?? LHC[lh];
  return <g opacity={k}>{L.slice(0, n).map(([z, r], i) => { const y = by - z * s, h = (z - z0) * s; z0 = z; return <rect key={i} x={half ? cx : cx - r * s} y={y} width={(half ? 1 : 2) * r * s} height={Math.max(0.6, h > 6 ? h - 1.5 : h)} fill={col} />; })}</g>;
};

/** Time bars: [label, seconds, color]. */
export const TimeBars: React.FC<{ rows: [string, number, string][]; t: number; x?: number; y?: number; max?: number; w?: number; t0?: number; gap?: number; note?: string }> = ({ rows, t, x = 1000, y = 340, max = 1800, w = 700, t0 = 0.3, gap = 120, note = 'BAMBU STUDIO ESTIMATE' }) => (
  <>{rows.map(([n, v, c], i) => { const k = inout(t, t0 + i * 0.35, 0.9); const m = Math.floor(v / 60), sec = Math.round(v % 60); return <div key={n + i} style={{ position: 'absolute', left: x, top: y + i * gap, fontFamily: 'Nunito', fontWeight: 900 }}>
    <div style={{ fontSize: 30, color: C.sub, opacity: ease(t, t0 + i * 0.35) }}>{n}</div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><div style={{ width: (w * v / max) * k, height: 42, borderRadius: 21, background: c }} /><div style={{ fontSize: 38, color: C.ink, opacity: ease(t, t0 + 0.6 + i * 0.35) }}>{`${m}:${String(sec).padStart(2, '0')}`}</div></div></div>; })}
    {note && <div style={{ position: 'absolute', left: x, top: y + rows.length * gap + 10, fontFamily: 'Nunito', fontWeight: 900, fontSize: 24, color: C.sub, opacity: ease(t, t0 + 1) }}>{note}</div>}</>
);

/** Cross-section of one extruded line under a nozzle: w = width px, h = height px. */
export const LineXS: React.FC<{ x: number; y: number; w: number; h: number; k?: number; label?: boolean; color?: string }> = ({ x, y, w, h, k = 1, label, color = C.teal }) => k <= 0 ? null : (
  <g opacity={k}>
    <rect x={x - w / 2} y={y - h} width={w} height={h} rx={h / 2} fill={color} />
    {label && <><line x1={x - w / 2} x2={x + w / 2} y1={y + 30} y2={y + 30} stroke={C.ink} strokeWidth={4} /><text x={x} y={y + 76} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.ink}>LINE WIDTH</text>
      <line x1={x + w / 2 + 30} x2={x + w / 2 + 30} y1={y - h} y2={y} stroke={C.yellow} strokeWidth={4} /><text x={x + w / 2 + 50} y={y - h / 2 + 10} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.yellow}>LAYER HEIGHT</text></>}
  </g>
);

/** A stack of lines (cross-section of a wall): n layers of height h. */
export const Stack: React.FC<{ x: number; by: number; w: number; h: number; n: number; color?: string; k?: number; reveal?: number }> = ({ x, by, w, h, n, color = C.teal, k = 1, reveal = 1 }) => k <= 0 ? null : (
  <g opacity={k}>{Array.from({ length: Math.round(n * reveal) }).map((_, i) => <rect key={i} x={x} y={by - (i + 1) * h} width={w} height={h - 2} rx={Math.min(h / 2, 10)} fill={color} />)}</g>
);

/** Tap filling a bucket; flow 0..1; wide = bucket width factor. */
export const TapBucket: React.FC<{ x: number; y: number; flow: number; fill: number; wide?: number; t: number }> = ({ x, y, flow, fill, wide = 1, t }) => {
  const bw = 160 * wide, bh = 220;
  return <g>
    <rect x={x - 140} y={y - 330} width={180} height={50} rx={14} fill={C.sub} /><rect x={x + 10} y={y - 330} width={40} height={90} rx={10} fill={C.sub} />
    <rect x={x - 60} y={y - 362} width={80} height={24} rx={8} fill={C.red} transform={`rotate(${lerp(0, 80, flow)} ${x - 20} ${y - 350})`} />
    <rect x={x + 20} y={y - 240} width={20} height={240 - 10} fill={C.blue} opacity={0.75} />
    {[0, 1, 2].map((i) => <circle key={i} cx={x + 30} cy={y - 230 + ((t * 300 + i * 80) % 220)} r={6} fill="#bfe1ff" />)}
    <path d={`M ${x + 30 - bw / 2} ${y} L ${x + 30 - bw / 2 + 14} ${y + bh} L ${x + 30 + bw / 2 - 14} ${y + bh} L ${x + 30 + bw / 2} ${y} Z`} fill="none" stroke={C.ink} strokeWidth={8} />
    <rect x={x + 30 - bw / 2 + 12} y={y + bh - bh * fill} width={bw - 24} height={bh * fill - 4} fill={C.blue} opacity={0.8} />
  </g>;
};

/** Flow gauge (mm³/s) with a limit line. v and lim in mm³/s, max scale 30. */
export const FlowGauge: React.FC<{ x: number; y: number; v: number; lim: number; k?: number }> = ({ x, y, v, lim, k = 1 }) => {
  if (k <= 0) return null;
  const a = (q: number) => Math.PI * (1 - Math.min(30, q) / 30), R = 170;
  const pt = (q: number, r: number) => [x + r * Math.cos(a(q)), y - r * Math.sin(a(q))];
  const [lx1, ly1] = pt(lim, R - 30), [lx2, ly2] = pt(lim, R + 20), [nx, ny] = pt(v, R - 40);
  return <g opacity={k}>
    <path d={`M ${x - R} ${y} A ${R} ${R} 0 0 1 ${x + R} ${y}`} fill="none" stroke={C.panel2} strokeWidth={26} />
    <path d={`M ${x - R} ${y} A ${R} ${R} 0 0 1 ${pt(Math.min(v, 30), R)[0]} ${pt(Math.min(v, 30), R)[1]}`} fill="none" stroke={v >= lim - 0.3 ? C.red : C.teal} strokeWidth={26} />
    <line x1={lx1} y1={ly1} x2={lx2} y2={ly2} stroke={C.red} strokeWidth={8} />
    <line x1={x} y1={y} x2={nx} y2={ny} stroke={C.ink} strokeWidth={8} strokeLinecap="round" /><circle cx={x} cy={y} r={14} fill={C.ink} />
    <text x={x} y={y + 60} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.ink}>{`${v.toFixed(0)} MM³/S`}</text>
    <text x={lx2} y={ly2 - 14} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={28} fill={C.red}>{`LIMIT ${lim}`}</text>
  </g>;
};

/** A slicer dropdown of presets; hot = highlighted index. */
export const Presets: React.FC<{ x: number; y: number; items: string[]; title: string; t: number; t0?: number; hot?: number }> = ({ x, y, items, title, t, t0 = 0.2, hot = -1 }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: 600, background: C.panel2, borderRadius: 18, padding: '18px 22px', opacity: ease(t, t0), fontFamily: 'Nunito', fontWeight: 900 }}>
    <div style={{ color: C.sub, fontSize: 26, marginBottom: 10 }}>{title}</div>
    {items.map((s, i) => <div key={s} style={{ fontSize: 34, padding: '6px 14px', borderRadius: 10, color: i === hot ? C.bg : C.ink, background: i === hot ? C.yellow : 'transparent', opacity: ease(t, t0 + 0.15 + i * 0.12) }}>{s}</div>)}
  </div>
);

/** A slope made of steps; deg from the bed; n steps of height h px. */
export const Steps: React.FC<{ x: number; by: number; deg: number; h: number; n: number; color?: string; k?: number }> = ({ x, by, deg, h, n, color = C.teal, k = 1 }) => {
  if (k <= 0) return null;
  const run = h / Math.tan((deg * Math.PI) / 180);
  let d = `M ${x} ${by}`;
  for (let i = 0; i < n; i++) d += ` L ${x + i * run} ${by - i * h} L ${x + i * run} ${by - (i + 1) * h}`;
  d += ` L ${x + n * run + 40} ${by - n * h} L ${x + n * run + 40} ${by} Z`;
  return <g opacity={k}><path d={d} fill={color} /><line x1={x} y1={by} x2={x + n * run} y2={by - n * h} stroke={C.ink} strokeWidth={3} strokeDasharray="10 8" /></g>;
};

export const Card2: React.FC<{ lines: [string, string?][]; t: number; t0?: number; x?: number; y?: number; size?: number }> = ({ lines, t, t0 = 0.4, x = 1180, y = 300, size = 38 }) => (
  <div style={{ position: 'absolute', left: x, top: y, background: 'rgba(28,45,80,0.95)', borderRadius: 20, padding: '22px 30px', opacity: ease(t, t0), fontFamily: 'Nunito', fontWeight: 900 }}>
    {lines.map(([a, c], i) => <div key={i} style={{ fontSize: size, color: c ?? C.ink, lineHeight: 1.5, opacity: ease(t, t0 + 0.25 + i * 0.3) }}>{a}</div>)}
  </div>
);
export const popK = pop;
