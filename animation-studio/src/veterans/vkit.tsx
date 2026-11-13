// vkit.tsx — extra motion pieces for the Veterans Day video (calendar pages, clocks, flags, timelines, cards).
import React from 'react';
import { C, ease, pop, inout, lerp } from '../adaptive/kit';

export const TX: React.FC<{ x: number; y: number; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; k?: number; w?: number; children: React.ReactNode }> = ({ x, y, size = 40, fill = C.ink, anchor = 'middle', k = 1, w = 700, children }) =>
  k <= 0 ? null : <text x={x} y={y} fontFamily="Fredoka" fontWeight={w} fontSize={size} fill={fill} textAnchor={anchor} opacity={Math.min(1, k * 1.6)}>{children}</text>;

// Calendar page: coloured header, big day, small caption underneath.
export const Cal: React.FC<{ x: number; y: number; w?: number; top: string; big: string; sub?: string; color?: string; k?: number; hi?: number; bigSize?: number }> = ({ x, y, w = 380, top, big, sub, color = C.orange, k = 1, hi = 0, bigSize }) => {
  if (k <= 0) return null; const h = w * 1.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={26} fill="#0b1426" opacity={0.5} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={C.ink} />
      <path d={`M ${-w / 2} ${-h / 2 + 26} Q ${-w / 2} ${-h / 2} ${-w / 2 + 26} ${-h / 2} H ${w / 2 - 26} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 26} V ${-h / 2 + w * 0.28} H ${-w / 2} Z`} fill={color} />
      <circle cx={-w * 0.25} cy={-h / 2 + 8} r={11} fill={C.bg} /><circle cx={w * 0.25} cy={-h / 2 + 8} r={11} fill={C.bg} />
      <TX x={0} y={-h / 2 + w * 0.2} size={w * 0.15} fill={C.bg}>{top}</TX>
      <TX x={0} y={h / 2 - (sub ? w * 0.3 : w * 0.2)} size={bigSize ?? w * 0.34} fill={C.bg}>{big}</TX>
      {sub && <TX x={0} y={h / 2 - w * 0.09} size={w * 0.085} fill="#4a5a7c" w={600}>{sub}</TX>}
      {hi > 0 && <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={34} fill="none" stroke={C.yellow} strokeWidth={8} opacity={hi} />}
    </g>
  );
};

// Static clock face showing h:m.
export const ClockAt: React.FC<{ x: number; y: number; r: number; h: number; m: number; k?: number; color?: string }> = ({ x, y, r, h, m, k = 1, color = C.yellow }) => {
  if (k <= 0) return null; const ha = ((h % 12) + m / 60) * 30, ma = m * 6; const p = (a: number, l: number) => [Math.sin((a * Math.PI) / 180) * l, -Math.cos((a * Math.PI) / 180) * l];
  const [hx, hy] = p(ha, r * 0.5), [mx, my] = p(ma, r * 0.78);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle r={r} fill={C.panel2} stroke={color} strokeWidth={10} />
      {Array.from({ length: 12 }).map((_, i) => { const [a, b] = p(i * 30, r * 0.86), [c, d] = p(i * 30, r * 0.95); return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={C.ink} strokeWidth={i % 3 === 0 ? 7 : 3} strokeLinecap="round" />; })}
      <line x1={0} y1={0} x2={hx} y2={hy} stroke={C.ink} strokeWidth={r * 0.07} strokeLinecap="round" />
      <line x1={0} y1={0} x2={mx} y2={my} stroke={color} strokeWidth={r * 0.05} strokeLinecap="round" />
      <circle r={r * 0.06} fill={color} />
    </g>
  );
};

// Simple flag (stripes + blue canton + dots). Not an exact replica.
export const Flag: React.FC<{ x: number; y: number; w?: number; k?: number; wave?: number }> = ({ x, y, w = 300, k = 1, wave = 0 }) => {
  if (k <= 0) return null; const h = w * 0.62;
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) skewY(${wave})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={C.ink} />
      {Array.from({ length: 7 }).map((_, i) => <rect key={i} x={-w / 2} y={-h / 2 + (i * 2 * h) / 13} width={w} height={h / 13} fill={C.red} />)}
      <rect x={-w / 2} y={-h / 2} width={w * 0.42} height={(h * 7) / 13} fill="#27447f" />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={-w / 2 + w * 0.06 + (i % 4) * w * 0.095} cy={-h / 2 + h * 0.07 + Math.floor(i / 4) * h * 0.14} r={w * 0.016} fill={C.ink} />)}
    </g>
  );
};

export const Pole: React.FC<{ x: number; top: number; bottom: number; flagY: number; w?: number }> = ({ x, top, bottom, flagY, w = 220 }) => (
  <g><rect x={x - 6} y={top} width={12} height={bottom - top} rx={6} fill={C.sub} /><circle cx={x} cy={top} r={14} fill={C.yellow} /><g transform={`translate(${x + w / 2 + 6} ${flagY})`}><Flag x={0} y={0} w={w} /></g></g>
);

export const Poppy: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-5} y={0} width={10} height={140} rx={5} fill={C.green} />
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-46} rx={38} ry={52} fill="#e03a3e" transform={`rotate(${a})`} />)}
    <circle r={20} fill="#1a1a22" />
  </g>
);

export const Stone: React.FC<{ x: number; y: number; k?: number; flag?: boolean; flower?: boolean }> = ({ x, y, k = 1, flag, flower }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M -34 0 L -34 -70 Q 0 -104 34 -70 L 34 0 Z" fill={C.ink} /><rect x={-48} y={-6} width={96} height={12} rx={4} fill={C.sub} />
    {flag && <g><rect x={36} y={-120} width={4} height={118} fill={C.sub} /><rect x={40} y={-120} width={44} height={26} fill={C.red} /><rect x={40} y={-120} width={18} height={14} fill="#27447f" /></g>}
    {flower && <g><circle cx={-8} cy={-14} r={9} fill={C.yellow} /><circle cx={10} cy={-20} r={9} fill={C.orange} /><circle cx={0} cy={-8} r={8} fill={C.red} /></g>}
  </g>
);

export const Tree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-10} y={-30} width={20} height={50} fill="#6b4a2b" /><polygon points="0,-190 -70,-60 70,-60" fill="#1e7a4f" /><polygon points="0,-140 -85,-10 85,-10" fill="#27995f" /></g>
);

export const RailCar: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-190} y={-110} width={380} height={130} rx={14} fill={C.orange} />
    {[-130, -50, 30, 110].map((wx) => <rect key={wx} x={wx - 22} y={-84} width={44} height={46} rx={6} fill={C.panel} />)}
    <rect x={-190} y={-124} width={380} height={18} rx={8} fill={C.dim} />
    {[-130, -50, 50, 130].map((wx) => <circle key={wx} cx={wx} cy={30} r={22} fill={C.bg} stroke={C.sub} strokeWidth={6} />)}
    <rect x={-210} y={44} width={420} height={10} rx={5} fill={C.sub} />
  </g>
);

// Card used for "three days" layouts.
export const Card: React.FC<{ x: number; y: number; w?: number; h?: number; title: string; sub?: string; accent?: string; k?: number; stamp?: string; stampColor?: string; stampK?: number }> = ({ x, y, w = 520, h = 330, title, sub, accent = C.teal, k = 1, stamp, stampColor = C.green, stampK = 0 }) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={C.panel2} />
      <rect x={-w / 2} y={-h / 2} width={w} height={22} rx={11} fill={accent} />
      <TX x={0} y={-h / 2 + 90} size={52} fill={C.ink}>{title}</TX>
      {sub && sub.split('\n').map((l, i) => <TX key={i} x={0} y={-h / 2 + 150 + i * 52} size={38} fill={C.sub} w={600}>{l}</TX>)}
      {stamp && stampK > 0 && <g transform={`translate(0 ${h / 2 - 54}) rotate(-5) scale(${stampK})`}><rect x={-190} y={-34} width={380} height={64} rx={14} fill="none" stroke={stampColor} strokeWidth={6} /><TX x={0} y={14} size={Math.min(36, 360 / (stamp.length * 0.62))} fill={stampColor}>{stamp}</TX></g>}
    </g>
  );
};

// Horizontal timeline with events appearing one by one (times in seconds relative to the beat).
export const TLine: React.FC<{ t: number; y?: number; x0?: number; x1?: number; ev: { at: number; label: string; sub?: string; color?: string }[]; size?: number }> = ({ t, y = 560, x0 = 200, x1 = 1720, ev, size = 54 }) => {
  const n = ev.length; const prog = Math.max(...ev.map((e, i) => (t >= e.at ? i : -1)));
  const last = prog < 0 ? 0 : (prog + 0.001) / (n - 1 || 1);
  return (
    <g>
      <rect x={x0} y={y - 5} width={x1 - x0} height={10} rx={5} fill={C.dim} />
      <rect x={x0} y={y - 5} width={(x1 - x0) * Math.min(1, last) * ease(t, 0, 0.5)} height={10} rx={5} fill={C.teal} />
      {ev.map((e, i) => { const px = n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1); const k = pop(t, e.at, 0.45); const up = i % 2 === 0; return (
        <g key={i}>
          <circle cx={px} cy={y} r={20 * k} fill={e.color ?? C.yellow} stroke={C.bg} strokeWidth={5} />
          <TX x={px} y={y + (up ? -50 : 84)} size={size} fill={e.color ?? C.yellow} k={k}>{e.label}</TX>
          {e.sub && <TX x={px} y={y + (up ? -50 - size * 0.95 : 84 + size * 0.85)} size={size * 0.62} fill={C.ink} w={600} k={k}>{e.sub}</TX>}
        </g>
      ); })}
    </g>
  );
};

export const Icon: React.FC<{ kind: 'hand' | 'gate' | 'candle' | 'hall' | 'check'; x: number; y: number; s?: number; k?: number }> = ({ kind, x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    {kind === 'hand' && <g><rect x={-120} y={-30} width={110} height={60} rx={30} fill={C.orange} /><rect x={10} y={-30} width={110} height={60} rx={30} fill={C.teal} /><circle cx={0} cy={0} r={34} fill={C.yellow} /></g>}
    {kind === 'gate' && <g><rect x={-120} y={-80} width={24} height={150} fill={C.sub} /><rect x={96} y={-80} width={24} height={150} fill={C.sub} /><path d="M -96 -60 Q 0 -150 96 -60" stroke={C.sub} strokeWidth={16} fill="none" />{[-60, -20, 20, 60].map((v) => <rect key={v} x={v - 5} y={-70} width={10} height={140} fill={C.dim} />)}</g>}
    {kind === 'candle' && <g><rect x={-26} y={-30} width={52} height={110} rx={10} fill={C.ink} /><path d="M 0 -100 Q 28 -60 0 -36 Q -28 -60 0 -100 Z" fill={C.yellow} /><path d="M 0 -78 Q 12 -58 0 -46 Q -12 -58 0 -78 Z" fill={C.orange} /></g>}
    {kind === 'hall' && <g><polygon points="-130,-20 0,-110 130,-20" fill={C.red} /><rect x={-110} y={-20} width={220} height={100} fill={C.ink} /><rect x={-24} y={10} width={48} height={70} fill={C.panel2} /></g>}
    {kind === 'check' && <g><circle r={46} fill={C.green} /><path d="M -20 2 L -6 18 L 22 -14" stroke={C.bg} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
  </g>
);

export const lerpC = lerp; export const sm = inout;
