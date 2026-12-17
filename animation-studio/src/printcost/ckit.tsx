// ckit.tsx: motion pieces for "What a 3D Printer Really Costs You Per Year" (counters, bills, bars, donut, parts icons).
import React from 'react';
import { C, useT, ease, inout, pop, lerp, mix } from '../adaptive/kit';

export const fmt = (n: number, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

// counting number (HTML)
export const Num: React.FC<{ value: number; x: number; y: number; size?: number; color?: string; t0?: number; dur?: number; pre?: string; suf?: string; d?: number; center?: boolean; from?: number }> = ({ value, x, y, size = 120, color = C.ink, t0 = 0.2, dur = 1.6, pre = '', suf = '', d = 0, center, from = 0 }) => {
  const t = useT(); const k = inout(t, t0, dur); const a = ease(t, t0 - 0.1, 0.3);
  return <div style={{ position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, textAlign: center ? 'center' : 'left', top: y, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, opacity: a, lineHeight: 1 }}>{pre}{fmt(lerp(from, value, k), d)}{suf}</div>;
};

// rows of label + value with an optional total line (bills, receipts, price builds)
export type Row = [string, string, number, string?];
export const Rows: React.FC<{ rows: Row[]; x: number; y: number; w: number; size?: number; total?: Row; gap?: number; title?: string; t0?: number }> = ({ rows, x, y, w, size = 40, total, gap, title, t0 = 0.1 }) => {
  const t = useT(); const g = gap || size * 1.7; const k = ease(t, t0, 0.5);
  const h = (title ? size * 1.6 : 0) + rows.length * g + (total ? g * 1.4 : 0) + 60;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, background: C.panel, borderRadius: 28, opacity: k, scale: `${lerp(0.95, 1, k)}`, padding: 30, boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900 }}>
      {title && <div style={{ fontSize: size * 0.8, color: C.sub, marginBottom: size * 0.5, letterSpacing: 2 }}>{title}</div>}
      {rows.map(([l, v, a, c], i) => { const r = ease(t, a, 0.4); return <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: g, fontSize: size, color: c || C.ink, opacity: r, translate: `${(1 - r) * 30}px 0px` }}><span>{l}</span><span>{v}</span></div>; })}
      {total && (() => { const r = pop(t, total[2], 0.5); return <div style={{ borderTop: `4px solid ${C.dim}`, marginTop: 10, paddingTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: size * 1.25, color: total[3] || C.yellow, opacity: Math.min(1, r * 1.5), scale: `${lerp(0.9, 1, Math.min(1, r))}`, transformOrigin: 'left center' }}><span>{total[0]}</span><span>{total[1]}</span></div>; })()}
    </div>
  );
};

// horizontal stacked bar (HTML); segments grow in at their t0; hatch marks an inside slice
export type Seg = { label: string; value: number; color: string; t0: number; tag?: string; hatch?: number };
export const StackBar: React.FC<{ segs: Seg[]; x: number; y: number; w: number; h?: number; max?: number; labels?: boolean; size?: number }> = ({ segs, x, y, w, h = 90, max, labels = true, size = 32 }) => {
  const t = useT(); const tot = max || segs.reduce((a, s) => a + s.value, 0);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, fontFamily: 'Nunito', fontWeight: 900 }}>
      <div style={{ display: 'flex', height: h, borderRadius: h / 2, overflow: 'hidden', background: C.dim }}>
        {segs.map((s, i) => { const k = inout(t, s.t0, 0.8); return <div key={i} style={{ width: w * (s.value / tot) * k, height: h, background: s.color, position: 'relative', flexShrink: 0 }}>{s.hatch ? <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: `${s.hatch * 100}%`, opacity: ease(t, s.t0 + 1.2), background: 'repeating-linear-gradient(45deg, rgba(19,32,59,0.85) 0 10px, transparent 10px 20px)' }} /> : null}</div>; })}
      </div>
      {labels && <div style={{ display: 'flex', marginTop: 16 }}>
        {segs.map((s, i) => <div key={i} style={{ width: w * (s.value / tot), flexShrink: 0, fontSize: size, color: s.color, opacity: ease(t, s.t0 + 0.5), overflow: 'visible', whiteSpace: 'nowrap' }}>{s.label}{s.tag && <div style={{ color: C.ink, fontSize: size * 1.1 }}>{s.tag}</div>}</div>)}
      </div>}
    </div>
  );
};

// donut chart (SVG)
export const Donut: React.FC<{ cx: number; cy: number; r: number; segs: [number, string, number][]; t: number; sw?: number }> = ({ cx, cy, r, segs, t, sw = 110 }) => {
  const L = 2 * Math.PI * r; let acc = 0; const tot = segs.reduce((a, s) => a + s[0], 0);
  return <g transform={`rotate(-90 ${cx} ${cy})`}><circle cx={cx} cy={cy} r={r} fill="none" stroke={C.dim} strokeWidth={sw} />
    {segs.map(([v, c, a], i) => { const len = L * (v / tot) * inout(t, a, 0.9); const off = -acc; acc += L * (v / tot); return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={c} strokeWidth={sw} strokeDasharray={`${len} ${L}`} strokeDashoffset={off} />; })}
  </g>;
};

// power draw sketch: tall heat-up spike, then a low line (SVG), labeled as an illustration by the caller
export const PowerCurve: React.FC<{ x: number; y: number; w: number; h: number; k: number; drop?: number }> = ({ x, y, w, h, k, drop = 1 }) => {
  const low = y + h - h * 0.2; const pts = [[x, y + h], [x + w * 0.04, y + h * 0.04], [x + w * 0.16, y + h * 0.04], [x + w * 0.2, lerp(y + h * 0.04, low, drop)], [x + w, lerp(y + h * 0.04, low, drop)]];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0]} ${p[1]}`).join(' ');
  return <g><line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={C.dim} strokeWidth={4} /><line x1={x} y1={y} x2={x} y2={y + h} stroke={C.dim} strokeWidth={4} />
    <defs><clipPath id="pcclip"><rect x={x - 10} y={y - 20} width={(w + 20) * k} height={h + 40} /></clipPath></defs>
    <path d={d} stroke={C.orange} strokeWidth={10} fill="none" strokeLinejoin="round" clipPath="url(#pcclip)" /></g>;
};

// generic enclosed printer with two AMS-style filament boxes on top (SVG, origin = bottom center)
export const PrinterBox: React.FC<{ x: number; by: number; s?: number; k?: number; t?: number; ams?: number }> = ({ x, by, s = 1, k = 1, t = 0, ams = 2 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${by}) scale(${s * lerp(0.85, 1, k)})`} opacity={k}>
    <rect x={-230} y={-480} width={460} height={480} rx={26} fill="#2b3346" stroke="#4b5675" strokeWidth={4} />
    <rect x={-195} y={-445} width={390} height={380} rx={14} fill="#16203a" />
    <rect x={-170} y={-120} width={340} height={14} rx={6} fill="#c9c2a8" />
    <g transform={`translate(${Math.sin(t * 2.2) * 120} 0)`}><rect x={-45} y={-330} width={90} height={70} rx={12} fill="#4b5675" /><path d="M -10 -260 L 10 -260 L 0 -240 Z" fill="#c9a24a" /></g>
    <rect x={-190} y={-338} width={380} height={10} rx={5} fill="#56627f" />
    <rect x={-120} y={-140} width={240 * Math.min(1, 0.3 + (t % 8) / 8)} height={18} rx={4} fill={C.teal} opacity={0.8} />
    {Array.from({ length: ams }).map((_, j) => <g key={j} transform={`translate(${(j - (ams - 1) / 2) * 235} ${-490})`}>
      <rect x={-112} y={-150} width={224} height={150} rx={18} fill="#2b3346" stroke="#4b5675" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={-75 + i * 50} cy={-82} r={21} fill={['#2ec4b6', '#ff9f43', '#ffd23f', '#f4f1ea', '#ff5a5f', '#4f9bd8', '#5cd18a', '#e0408a'][j * 4 + i]} stroke="#0e1424" strokeWidth={5} />)}
    </g>)}
  </g>
);

export const HotEnd: React.FC<{ x: number; y: number; s?: number; size: string; k?: number; color?: string }> = ({ x, y, s = 1, size, k = 1, color = '#8e9ab8' }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-50} y={-110} width={100} height={30} rx={6} fill="#56627f" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-60} y={-76 + i * 16} width={120} height={9} rx={4} fill="#6b7795" />)}
    <rect x={-45} y={-8} width={90} height={60} rx={8} fill={color} />
    <path d="M -22 52 L 22 52 L 8 92 L -8 92 Z" fill="#c9c2a8" />
    <text x={0} y={140} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={40} fill={C.ink}>{size}</text>
  </g>
);
export const Plate: React.FC<{ x: number; y: number; s?: number; k?: number; textured?: boolean; color?: string }> = ({ x, y, s = 1, k = 1, textured, color = '#3f7d8c' }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k}) skewX(-18)`}>
    <rect x={-150} y={-90} width={300} height={180} rx={14} fill={textured ? '#b8863b' : color} stroke="#0e1424" strokeWidth={5} />
    {textured && Array.from({ length: 60 }).map((_, i) => <circle key={i} cx={-130 + (i % 10) * 29} cy={-70 + Math.floor(i / 10) * 28} r={4} fill="#8e6428" />)}
    <rect x={-150} y={-90} width={40} height={18} rx={6} fill="#0e1424" />
  </g>
);
export const Glue: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-40} y={-70} width={80} height={140} rx={16} fill="#e9eef8" stroke="#0e1424" strokeWidth={4} />
    <rect x={-16} y={-100} width={32} height={34} rx={6} fill={C.teal} />
    <rect x={-40} y={-20} width={80} height={46} fill={C.teal} opacity={0.7} />
  </g>
);
export const Gear: React.FC<{ x: number; y: number; r?: number; k?: number; spin?: number; color?: string }> = ({ x, y, r = 60, k = 1, spin = 0, color = '#c9c2a8' }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k}) rotate(${spin})`}>
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={-r * 0.12} y={-r * 1.18} width={r * 0.24} height={r * 0.4} rx={3} fill={color} transform={`rotate(${i * 30})`} />)}
    <circle r={r} fill={color} /><circle r={r * 0.35} fill={C.bg} />
  </g>
);
export const Bolt: React.FC<{ x: number; y: number; s?: number; k?: number; color?: string }> = ({ x, y, s = 1, k = 1, color = C.yellow }) => k <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s * k})`} d="M 20 -100 L -50 10 L -5 10 L -25 100 L 50 -15 L 5 -15 Z" fill={color} />;
export const Heater: React.FC<{ x: number; y: number; s?: number; k?: number; glow?: number }> = ({ x, y, s = 1, k = 1, glow = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-110} y={-150} width={220} height={260} rx={24} fill="#4b5675" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-80} y={-120 + i * 50} width={160} height={22} rx={11} fill={mix('#56627f', C.red, glow)} />)}
    <rect x={-90} y={110} width={180} height={20} rx={10} fill="#2b3346" />
  </g>
);
export const House: React.FC<{ x: number; y: number; s?: number; k?: number; t?: number; heat?: number }> = ({ x, y, s = 1, k = 1, t = 0, heat = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <path d="M -220 -40 L 0 -230 L 220 -40 Z" fill={C.orange} />
    <rect x={-180} y={-40} width={360} height={260} fill={C.panel2} />
    <rect x={-60} y={60} width={120} height={160} rx={8} fill={C.bg} />
    <rect x={240} y={80} width={130} height={110} rx={10} fill="#8e9ab8" />
    <circle cx={305} cy={135} r={40} fill="#56627f" /><g transform={`translate(305 135) rotate(${t * 300})`}>{[0, 120, 240].map((a) => <rect key={a} x={-6} y={-36} width={12} height={36} rx={6} fill="#c9c2a8" transform={`rotate(${a})`} />)}</g>
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-120 + i * 80} ${200 - ((t * 50 + i * 25) % 60)} q 15 -20 0 -40 q -15 -20 0 -40`} stroke={C.red} strokeWidth={8} fill="none" opacity={heat * 0.8} />)}
  </g>
);
// purge blobs dropping out of a chute (SVG)
export const Purge: React.FC<{ x: number; y: number; t: number; colors: string[]; k?: number }> = ({ x, y, t, colors, k = 1 }) => k <= 0 ? null : (
  <g opacity={k}>
    <rect x={x - 70} y={y - 40} width={140} height={60} rx={10} fill="#4b5675" />
    {Array.from({ length: 6 }).map((_, i) => { const p = ((t * 0.7 + i / 6) % 1); return <ellipse key={i} cx={x + Math.sin(i * 2.3) * 30} cy={y + 30 + p * 300} rx={30} ry={22} fill={colors[i % colors.length]} opacity={1 - p * 0.3} />; })}
    {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={x - 120 + (i % 5) * 60} cy={y + 360 - Math.floor(i / 5) * 34} rx={34} ry={22} fill={colors[(i + 2) % colors.length]} />)}
  </g>
);
export const Spaghetti: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  const d = Array.from({ length: 14 }).map((_, i) => `M ${x - 160 + i * 22} ${y + 120} C ${x - 260 + i * 40} ${y - 120 + (i % 3) * 40}, ${x + 200 - i * 30} ${y - 60 - (i % 4) * 30}, ${x - 100 + i * 18} ${y + 60}`).join(' ');
  return <g><rect x={x - 220} y={y + 120} width={440} height={16} rx={6} fill="#c9c2a8" /><path d={d} stroke={C.orange} strokeWidth={6} fill="none" strokeDasharray={5000} strokeDashoffset={5000 * (1 - k)} /></g>;
};
export const Months: React.FC<{ x: number; y: number; t: number; t0: number; cell?: number }> = ({ x, y, t, t0, cell = 70 }) => (
  <g>{'JFMAMJJASOND'.split('').map((m, i) => { const k = pop(t, t0 + i * 0.08); return k <= 0 ? null : <g key={i} transform={`translate(${x + (i % 6) * (cell + 14)} ${y + Math.floor(i / 6) * (cell + 14)}) scale(${k})`}><rect width={cell} height={cell} rx={12} fill={mix(C.teal, C.orange, Math.sin(i / 11 * Math.PI))} /><text x={cell / 2} y={cell / 2 + 12} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={34} fill={C.bg}>{m}</text></g>; })}</g>
);
