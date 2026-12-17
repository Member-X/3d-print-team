// ikit.tsx — pieces for "The Truth About Stronger Infill Patterns".
// Slice / Stack draw REAL toolpaths: a 40x40x20 mm block sliced per pattern in Bambu Studio's CLI
// (P2S 0.4, 0.20mm Standard, Generic PLA, 20%), sparse infill per layer, normalised to 0..1 (slices.json).
import React from 'react';
import { C, pop, ease, lerp } from '../adaptive/kit';
import { TX } from '../veterans/vkit';
import RAW from './slices.json';

type Pat = { layers: { z: number; i: number[][][] }[]; wall: number[][] };
export const SL = RAW as unknown as Record<string, Pat>;
export type P = 'zig-zag' | 'alignedrectilinear' | 'grid' | 'triangles' | 'tri-hexagon' | 'honeycomb' | 'cubic' | 'adaptivecubic' | 'gyroid' | 'concentric' | 'lightning' | 'crosshatch';
export const NAME: Record<P, string> = { 'zig-zag': 'RECTILINEAR', alignedrectilinear: 'ALIGNED RECTILINEAR', grid: 'GRID', triangles: 'TRIANGLES', 'tri-hexagon': 'TRI-HEXAGON', honeycomb: 'HONEYCOMB', cubic: 'CUBIC', adaptivecubic: 'ADAPTIVE CUBIC', gyroid: 'GYROID', concentric: 'CONCENTRIC', lightning: 'LIGHTNING', crosshatch: 'CROSS HATCH' };
export const PC: Record<P, string> = { 'zig-zag': C.teal, alignedrectilinear: C.teal, grid: C.teal, triangles: C.yellow, 'tri-hexagon': C.yellow, honeycomb: C.yellow, cubic: C.orange, adaptivecubic: C.orange, gyroid: C.orange, concentric: C.blue, lightning: C.blue, crosshatch: C.orange };

const pathOf = (segs: number[][][], S: number, draw = 1) => {
  const n = Math.ceil(segs.length * draw);
  return segs.slice(0, n).map((s) => 'M' + s.map((p) => `${(p[0] * S).toFixed(1)} ${(p[1] * S).toFixed(1)}`).join('L')).join('');
};
// `layer` is in half-steps of the real layer list (0..~46): layer 10 = real infill layer 20, 10.5 = 21 (so x.5 shows the alternate layer).
const li = (p: P, layer: number) => { const L = SL[p].layers; return L[Math.max(0, Math.min(L.length - 1, Math.round(layer * 2)))]; };

// One real layer, top-down. layer = index into the kept layers (0..~46). draw = 0..1 reveal.
export const Slice: React.FC<{ p: P; x: number; y: number; size: number; layer?: number; draw?: number; k?: number; color?: string; sw?: number; label?: boolean | string; panel?: boolean; rot?: number }> =
  ({ p, x, y, size, layer = 23, draw = 1, k = 1, color, sw = 3, label, panel = true, rot = 0 }) => {
    if (k <= 0) return null; const S = size; const col = color || PC[p];
    return (
      <g transform={`translate(${x} ${y}) scale(${k}) translate(${-S / 2} ${-S / 2})`} opacity={Math.min(1, k * 1.5)}>
        {panel && <rect x={-14} y={-14} width={S + 28} height={S + 28} rx={18} fill={C.panel2} />}
        <g transform={`rotate(${rot} ${S / 2} ${S / 2})`}>
          <path d={'M' + SL[p].wall.map((q) => `${(q[0] * S).toFixed(1)} ${(q[1] * S).toFixed(1)}`).join('L') + 'Z'} fill="none" stroke={C.sub} strokeWidth={sw + 1} strokeLinejoin="round" opacity={0.7} />
          <path d={pathOf(li(p, layer).i, S, draw)} fill="none" stroke={col} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {label && <TX x={S / 2} y={S + 62} size={Math.min(40, S / 6)} fill={C.ink}>{label === true ? NAME[p] : label}</TX>}
      </g>
    );
  };

// Isometric stack of real layers, bottom first. layers = indices; k = how many are shown (0..1).
export const Stack: React.FC<{ p: P; x: number; y: number; size: number; layers: number[]; gap?: number; k?: number; color?: string; sw?: number; hi?: number; flat?: number }> =
  ({ p, x, y, size, layers, gap = 60, k = 1, color, sw = 2.5, hi = -1, flat = 0.5 }) => {
    const S = size; const n = Math.ceil(layers.length * k); const col = color || PC[p];
    return (
      <g>
        {layers.slice(0, n).map((L, i) => (
          <g key={i} transform={`translate(${x} ${y - i * gap}) scale(1 ${flat}) rotate(45) translate(${-S / 2} ${-S / 2})`}>
            <rect x={-6} y={-6} width={S + 12} height={S + 12} rx={8} fill={C.panel2} opacity={0.82} stroke={i === hi ? C.ink : C.dim} strokeWidth={i === hi ? 6 : 2} />
            <path d={pathOf(li(p, L).i, S)} fill="none" stroke={col} strokeWidth={sw / Math.sqrt(flat)} strokeLinecap="round" opacity={hi < 0 || i === hi ? 1 : 0.5} />
          </g>
        ))}
      </g>
    );
  };
export const LAYERS = (n: number, from = 4, to = 42) => Array.from({ length: n }, (_, i) => Math.round(from + ((to - from) * i) / Math.max(1, n - 1)));

// ---------- simple shapes ----------
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; color?: string; w?: number; k?: number; dash?: boolean }> = ({ x1, y1, x2, y2, color = C.yellow, w = 14, k = 1, dash }) => {
  if (k <= 0) return null; const ex = lerp(x1, x2, k), ey = lerp(y1, y2, k); const a = Math.atan2(ey - y1, ex - x1); const h = w * 2.6;
  return <g><line x1={x1} y1={y1} x2={ex - Math.cos(a) * h * 0.6} y2={ey - Math.sin(a) * h * 0.6} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? `${w * 1.6} ${w * 1.2}` : undefined} /><polygon points={`${ex},${ey} ${ex - Math.cos(a) * h - Math.sin(a) * h * 0.6},${ey - Math.sin(a) * h + Math.cos(a) * h * 0.6} ${ex - Math.cos(a) * h + Math.sin(a) * h * 0.6},${ey - Math.sin(a) * h - Math.cos(a) * h * 0.6}`} fill={color} /></g>;
};
export const Weight: React.FC<{ x: number; y: number; s?: number; k?: number; label?: string }> = ({ x, y, s = 1, k = 1, label = 'LOAD' }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><path d="M -30 -110 A 30 30 0 1 1 30 -110" fill="none" stroke={C.sub} strokeWidth={14} /><polygon points="-90,-90 90,-90 120,30 -120,30" fill="#5d6b8a" /><TX x={0} y={-15} size={42} fill={C.ink}>{label}</TX></g>
);
export const Planter: React.FC<{ x: number; y: number; s?: number; k?: number; t?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><path d="M -40 -150 Q -90 -260 -20 -300 M 0 -150 Q 10 -280 70 -310 M 30 -150 Q 100 -230 120 -200" stroke={C.green} strokeWidth={14} fill="none" strokeLinecap="round" /><polygon points="-150,-160 150,-160 120,40 -120,40" fill={C.orange} /><rect x={-170} y={-180} width={340} height={36} rx={12} fill="#e08a35" /><rect x={-110} y={40} width={50} height={60} rx={8} fill={C.teal} /><rect x={60} y={40} width={50} height={60} rx={8} fill={C.teal} /></g>
);
export const Hook: React.FC<{ x: number; y: number; s?: number; k?: number; bend?: number }> = ({ x, y, s = 1, k = 1, bend = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><rect x={-120} y={-160} width={40} height={320} rx={8} fill={C.dim} /><g transform={`rotate(${bend * 10} -80 0)`}><path d="M -80 0 L 80 0 Q 130 0 130 -50" stroke={C.teal} strokeWidth={34} fill="none" strokeLinecap="round" /><g transform="translate(110 30)"><line x1={0} y1={0} x2={0} y2={60} stroke={C.sub} strokeWidth={6} /><Weight x={0} y={190} s={0.7} label="" /></g></g></g>
);
export const Strap: React.FC<{ x: number; y: number; s?: number; k?: number; t?: number }> = ({ x, y, s = 1, k = 1, t = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><rect x={-260 - Math.sin(t * 4) * 6} y={-30} width={520 + Math.sin(t * 4) * 12} height={60} rx={14} fill={C.teal} />{[-180, -60, 60, 180].map((v) => <rect key={v} x={v - 12} y={-30} width={24} height={60} fill={C.bg} opacity={0.25} />)}<Arrow x1={-280} y1={0} x2={-420} y2={0} k={1} /><Arrow x1={280} y1={0} x2={420} y2={0} k={1} /></g>
);
export const PhoneStand: React.FC<{ x: number; y: number; s?: number; k?: number; rot?: number }> = ({ x, y, s = 1, k = 1, rot = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * k})`}><polygon points="-100,60 100,60 60,-40 -40,-40" fill={C.orange} /><rect x={-30} y={-170} width={110} height={190} rx={18} fill={C.ink} transform="rotate(-14 0 0)" /><rect x={-20} y={-158} width={90} height={160} rx={10} fill={C.blue} transform="rotate(-14 0 0)" /></g>
);
export const Figurine: React.FC<{ x: number; y: number; s?: number; k?: number; color?: string }> = ({ x, y, s = 1, k = 1, color = C.ink }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} fill={color}><circle cx={0} cy={-210} r={55} /><path d="M -70 -140 Q 0 -170 70 -140 L 95 40 L -95 40 Z" /><circle cx={-55} cy={-255} r={20} /><circle cx={55} cy={-255} r={20} /><rect x={-130} y={40} width={260} height={40} rx={12} fill={C.sub} /></g>
);
export const PhoneCase: React.FC<{ x: number; y: number; s?: number; k?: number; squish?: number }> = ({ x, y, s = 1, k = 1, squish = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k * (1 + squish * 0.08)} ${s * k * (1 - squish * 0.05)})`}><rect x={-120} y={-220} width={240} height={440} rx={46} fill={C.yellow} /><rect x={-96} y={-196} width={192} height={392} rx={30} fill={C.bg} /><circle cx={-50} cy={-150} r={22} fill={C.yellow} /></g>
);
export const Glasses: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><path d="M -230 -40 L 230 -40 L 210 60 Q 120 110 30 60 L 0 20 L -30 60 Q -120 110 -210 60 Z" fill={C.yellow} opacity={0.35} stroke={C.yellow} strokeWidth={12} strokeLinejoin="round" /><path d="M -230 -40 L -300 0 M 230 -40 L 300 0" stroke={C.yellow} strokeWidth={12} strokeLinecap="round" /></g>
);
export const Wall: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 600 }) => <g><rect x={x - 60} y={y - h / 2} width={60} height={h} fill={C.dim} />{Array.from({ length: Math.floor(h / 60) }).map((_, i) => <line key={i} x1={x - 60} y1={y - h / 2 + i * 60} x2={x} y2={y - h / 2 + i * 60 + 30} stroke={C.panel2} strokeWidth={4} />)}</g>;
// Shelf bracket on a wall: L shape, arm sticks out to the right. bend 0..1 (exaggerated droop).
export const ShelfBracket: React.FC<{ x: number; y: number; s?: number; k?: number; bend?: number; shelf?: number; color?: string }> = ({ x, y, s = 1, k = 1, bend = 0, shelf = 1, color = C.blue }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <Wall x={0} y={60} h={520} />
    <rect x={0} y={-160} width={44} height={300} rx={8} fill={color} />
    <path d={`M 0 -160 L ${380} ${-160 + bend * 60} L ${380} ${-116 + bend * 60} L 44 -116 Z`} fill={color} />
    <path d={`M 44 -116 L 44 60 L ${250} ${-116 + bend * 40} Z`} fill={color} opacity={0.6} />
    {[-90, 60].map((v) => <circle key={v} cx={22} cy={v} r={9} fill={C.bg} />)}
    {shelf > 0 && <rect x={-10} y={-196 + bend * 30} width={480} height={34} rx={6} fill="#b98b5e" opacity={shelf} transform={`rotate(${bend * 7} 0 -180)`} />}
  </g>
);
export const Dropdown: React.FC<{ x: number; y: number; items: string[]; open: number; w?: number; hot?: number }> = ({ x, y, items, open, w = 480, hot = -1 }) => (
  <g>
    <rect x={x} y={y} width={w} height={70} rx={16} fill={C.panel2} stroke={C.ink} strokeOpacity={0.2} /><text x={x + 24} y={y + 47} fontFamily="Nunito" fontWeight={900} fontSize={32} fill={C.ink}>SPARSE INFILL PATTERN</text>
    <polygon points={`${x + w - 50},${y + 28} ${x + w - 24},${y + 28} ${x + w - 37},${y + 44}`} fill={C.ink} />
    {items.map((s, i) => { const k = Math.max(0, Math.min(1, open * items.length - i)); return k <= 0 ? null : <g key={s} opacity={k}><rect x={x} y={y + 80 + i * 58} width={w} height={54} rx={10} fill={i === hot ? C.yellow : C.panel} /><text x={x + 24} y={y + 118 + i * 58} fontFamily="Nunito" fontWeight={900} fontSize={28} fill={i === hot ? C.bg : C.ink}>{s}</text></g>; })}
  </g>
);
export const Gauge: React.FC<{ x: number; y: number; v: number; label: string; color?: string }> = ({ x, y, v, label, color = C.teal }) => (
  <g><rect x={x} y={y} width={80} height={360} rx={40} fill={C.panel2} /><rect x={x + 10} y={y + 10 + 340 * (1 - v)} width={60} height={340 * v} rx={30} fill={color} /><TX x={x + 40} y={y + 420} size={34} fill={C.sub}>{label}</TX></g>
);
export const Bubble: React.FC<{ x: number; y: number; w: number; h: number; k?: number; children?: React.ReactNode }> = ({ x, y, w, h, k = 1, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={40} fill={C.ink} /><polygon points={`${-w / 4},${h / 2 - 2} ${-w / 4 + 60},${h / 2 - 2} ${-w / 4 - 20},${h / 2 + 70}`} fill={C.ink} />{children}</g>
);
export const popAt = pop; export const easeAt = ease;
