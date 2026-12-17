// pkit.tsx — diagrams for "Print-in-Place: How Hinges Print Already Moving".
// All drawn in SVG user units of a 1920x1080 <Layer>. `t` = seconds since the beat started.
import React from 'react';
import { C, ease, inout, pop, lerp } from '../adaptive/kit';
import { TX } from '../veterans/vkit';

export const PART = C.orange, SOCK = C.blue, AIR = C.yellow;

/** Side cross-section of a print-in-place knuckle in its socket (double 45° cone, trapped).
 *  layers: 0..1 reveals the print layer by layer from the bottom; gapHi highlights the air gap. */
export const Knuckle: React.FC<{ x: number; y: number; s?: number; gap?: number; layers?: number; gapHi?: number; lift?: number; k?: number; lines?: boolean }> = ({ x, y, s = 1, gap = 18, layers = 1, gapHi = 0, lift = 0, k = 1, lines = true }) => {
  if (k <= 0) return null;
  const H = 300, e = 50, m = 150, half = H / 2; // end half-width, middle half-width (45°: m - e = half)
  const kn = (g: number) => `M ${-e - g} ${-half - g * 0.4} L ${-m - g * 1.41} 0 L ${-e - g} ${half + g * 0.4} L ${e + g} ${half + g * 0.4} L ${m + g * 1.41} 0 L ${e + g} ${-half - g * 0.4} Z`;
  const clipH = H + 120;
  const shown = clipH * layers;
  const id = `kc${Math.round(x)}${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`} opacity={Math.min(1, k * 1.4)}>
      <defs><clipPath id={id}><rect x={-600} y={half + 60 - shown} width={1200} height={shown} /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        {/* socket: block with a cavity = knuckle grown by the gap; open at the top for the neck */}
        <path d={`M -420 ${-half - 60} L 420 ${-half - 60} L 420 ${half + 60} L -420 ${half + 60} Z ${kn(gap)}`} fill={SOCK} fillRule="evenodd" />
        <rect x={-e + 6 - gap} y={-half - 62} width={2 * (e - 6 + gap)} height={40} fill={C.bg} />
        <path d={kn(gap)} fill={AIR} opacity={0.15 + 0.6 * gapHi} />
        <g transform={`translate(0 ${-lift})`}>
          <path d={kn(0)} fill={PART} />
          <rect x={-e + 6} y={-half - 120} width={2 * (e - 6)} height={70} fill={PART} />
        </g>
        {lines && Array.from({ length: 24 }).map((_, i) => <line key={i} x1={-430} x2={430} y1={half + 60 - (i + 1) * 17.5} y2={half + 60 - (i + 1) * 17.5} stroke={C.bg} strokeWidth={1.5} opacity={0.35} />)}
      </g>
    </g>
  );
};

/** A flat-topped pin hanging over a gap: the filament droops into it. */
export const DroopPin: React.FC<{ x: number; y: number; s?: number; droop: number; k?: number }> = ({ x, y, s = 1, droop, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-260} y={40} width={520} height={120} fill={SOCK} />
    <rect x={-160} y={-120} width={320} height={150} fill={PART} />
    <path d={`M -160 30 Q 0 ${30 + 90 * droop} 160 30 Z`} fill={PART} />
    <rect x={-160} y={30} width={320} height={10} fill={AIR} opacity={0.5 * (1 - droop)} />
  </g>
);

export const Angle45: React.FC<{ x: number; y: number; r?: number; k?: number; label?: string }> = ({ x, y, r = 120, k = 1, label = '45°' }) => k <= 0 ? null : (
  <g opacity={k}>
    <line x1={x} y1={y} x2={x} y2={y - r * 1.4} stroke={C.ink} strokeWidth={4} strokeDasharray="10 8" />
    <line x1={x} y1={y} x2={x + r * 1.0} y2={y - r * 1.0} stroke={C.yellow} strokeWidth={6} />
    <path d={`M ${x} ${y - r * 0.8} A ${r * 0.8} ${r * 0.8} 0 0 1 ${x + r * 0.566} ${y - r * 0.566}`} fill="none" stroke={C.yellow} strokeWidth={5} />
    <TX x={x + r * 0.45} y={y - r * 0.95} size={44} fill={C.yellow}>{label}</TX>
  </g>
);

/** Print plate with a first layer that spreads (elephant's foot) into a gap. */
export const ElephantFoot: React.FC<{ x: number; y: number; spread: number; k?: number }> = ({ x, y, spread, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={k}>
    <rect x={-480} y={0} width={960} height={26} rx={6} fill={C.dim} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={`a${i}`} x={-380} y={-(i + 1) * 40} width={300} height={36} rx={6} fill={PART} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={`b${i}`} x={80} y={-(i + 1) * 40} width={300} height={36} rx={6} fill={SOCK} />)}
    <rect x={-380 - 16 * spread} y={-40} width={300 + 160 * spread} height={36} rx={8} fill={PART} />
    <rect x={80 - 150 * spread} y={-40} width={300 + 150 * spread} height={36} rx={8} fill={SOCK} />
    <rect x={-80} y={-240} width={160} height={200} fill={AIR} opacity={0.18} />
  </g>
);

/** Two parts stacked with a flat gap, drawn on a layer grid; `layerH` is the slice height in px. */
export const SliceGap: React.FC<{ x: number; y: number; gapPx: number; layerH?: number; sliced: number; ok: boolean; k?: number }> = ({ x, y, gapPx, layerH = 40, sliced, ok, k = 1 }) => {
  if (k <= 0) return null;
  const top = -300, bottom = 0;
  const lower = -140, upper = lower - gapPx;
  const rows = Math.round((bottom - top) / layerH);
  return (
    <g transform={`translate(${x} ${y})`} opacity={k}>
      {Array.from({ length: rows + 1 }).map((_, i) => <line key={i} x1={-230} x2={230} y1={bottom - i * layerH} y2={bottom - i * layerH} stroke={C.sub} strokeWidth={2} strokeDasharray="6 8" opacity={0.6} />)}
      {/* true shape */}
      <rect x={-200} y={lower} width={400} height={-lower} fill={SOCK} opacity={1 - sliced * 0.6} />
      <rect x={-200} y={top} width={400} height={upper - top} fill={PART} opacity={1 - sliced * 0.6} />
      {/* sliced result: each layer is filled by whatever is at its middle */}
      {Array.from({ length: rows }).map((_, i) => {
        const y0 = bottom - (i + 1) * layerH, mid = y0 + layerH / 2;
        const col = mid > lower ? SOCK : mid < upper ? PART : null;
        return col ? <rect key={i} x={-200} y={y0 + 2} width={400} height={layerH - 4} rx={4} fill={col} opacity={sliced} /> : <rect key={i} x={-200} y={y0 + 2} width={400} height={layerH - 4} fill={AIR} opacity={0.35 * sliced} />;
      })}
      <TX x={0} y={70} size={40} fill={ok ? C.green : C.red} k={sliced}>{ok ? 'GAP SURVIVES' : 'GAP VANISHES'}</TX>
    </g>
  );
};

/** A sloped (45°) gap sliced into stair steps. */
export const SlopeSteps: React.FC<{ x: number; y: number; k?: number; t: number }> = ({ x, y, k = 1, t }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={k}>
    {Array.from({ length: 8 }).map((_, i) => <g key={i} opacity={ease(t, 0.2 + i * 0.12)}>
      <rect x={-260} y={-(i + 1) * 36} width={200 + i * 36} height={32} rx={4} fill={SOCK} />
      <rect x={-260 + 200 + i * 36 + 30} y={-(i + 1) * 36} width={260 - i * 36} height={32} rx={4} fill={PART} />
    </g>)}
    <line x1={-60} y1={0} x2={-60 + 8 * 36} y2={-8 * 36} stroke={AIR} strokeWidth={5} strokeDasharray="10 8" />
  </g>
);

/** Round hole on its side vs a teardrop hole. */
export const Hole: React.FC<{ x: number; y: number; tear: boolean; sag?: number; k?: number }> = ({ x, y, tear, sag = 0, k = 1 }) => {
  if (k <= 0) return null;
  const r = 110;
  const d = tear ? `M ${-r} 0 A ${r} ${r} 0 1 0 ${r} 0 L 0 ${-r * 1.414} Z` : `M ${-r} 0 A ${r} ${r} 0 1 0 ${r} 0 A ${r} ${r} 0 0 0 ${-r} 0 Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-210} y={-230} width={420} height={420} rx={20} fill={SOCK} />
      <path d={d} fill={C.bg} />
      {!tear && <path d={`M -60 ${-r + 10} Q 0 ${-r + 10 + 50 * sag} 60 ${-r + 10}`} fill={SOCK} />}
    </g>
  );
};

/** A row of links that swing (side) like the flexi fish, seen from above. */
export const Links: React.FC<{ x: number; y: number; n?: number; t: number; amp?: number; color?: string; k?: number }> = ({ x, y, n = 5, t, amp = 14, color = PART, k = 1 }) => {
  if (k <= 0) return null;
  let cx = 0, cy = 0, a = 0; const parts: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    a += Math.sin(t * 2.2 - i * 0.7) * amp * (Math.PI / 180);
    const w = 130;
    parts.push(<g key={i} transform={`translate(${cx} ${cy}) rotate(${(a * 180) / Math.PI})`}><rect x={0} y={-50} width={w - 12} height={100} rx={22} fill={color} /><circle cx={w - 6} cy={0} r={22} fill={C.bg} stroke={color} strokeWidth={6} /></g>);
    cx += Math.cos(a) * w; cy += Math.sin(a) * w;
  }
  return <g transform={`translate(${x} ${y}) scale(${k})`}>{parts}</g>;
};

export const List: React.FC<{ items: [string, string][]; t: number; x?: number; y?: number; size?: number; gap?: number }> = ({ items, t, x = 200, y = 300, size = 48, gap = 92 }) => (
  <>{items.map(([s, c], i) => { const k = pop(t, Number(c.split('@')[1] ?? 0)); return k <= 0 ? null : (
    <div key={s} style={{ position: 'absolute', left: x, top: y + i * gap, display: 'flex', alignItems: 'center', gap: 22, scale: `${k}`, transformOrigin: 'left center' }}>
      <div style={{ width: 54, height: 54, borderRadius: 27, background: c.split('@')[0], display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.bg, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 36 }}>✓</div>
      <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: size, color: C.ink }}>{s}</div>
    </div>); })}</>
);

/** Gap across two parts with thin strands that snap when the joint moves. */
export const Strands: React.FC<{ x: number; y: number; t: number; snap: number; k?: number }> = ({ x, y, t, snap, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={k}>
    <rect x={-360} y={-160} width={320} height={320} rx={18} fill={PART} transform={`rotate(${-snap * 8} -40 0)`} />
    <rect x={40} y={-160} width={320} height={320} rx={18} fill={SOCK} />
    {[-110, -40, 30, 100].map((v, i) => <g key={i} opacity={1 - ease(snap, 0.15 + i * 0.12, 0.15)}><path d={`M -40 ${v} Q 0 ${v + 10 + Math.sin(t * 3 + i) * 4} 40 ${v + 4}`} stroke={C.ink} strokeWidth={3} fill="none" /></g>)}
  </g>
);

export const Icon: React.FC<{ kind: 'animal' | 'chain' | 'box' | 'ratchet' | 'fidget'; x: number; y: number; s?: number; t?: number; k?: number }> = ({ kind, x, y, s = 1, t = 0, k = 1 }) => {
  if (k <= 0) return null;
  const g = (c: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s * k})`}>{c}</g>;
  if (kind === 'animal') return g(<><Links x={-180} y={0} n={4} t={t} amp={10} color={C.green} /></>);
  if (kind === 'chain') return g(<>{[0, 1, 2].map((i) => <ellipse key={i} cx={-110 + i * 110} cy={0} rx={70} ry={42} fill="none" stroke={C.yellow} strokeWidth={18} transform={i % 2 ? `rotate(0 ${-110 + i * 110} 0)` : ''} />)}</>);
  if (kind === 'box') return g(<><rect x={-110} y={-20} width={220} height={120} rx={10} fill={C.blue} /><g transform={`rotate(${-20 - Math.sin(t * 2) * 15} 110 -20)`}><rect x={-110} y={-44} width={220} height={24} rx={8} fill="#6aa8e8" /></g>{[-80, 0, 80].map((v) => <circle key={v} cx={110} cy={-20} r={12} fill={C.ink} />)}</>);
  if (kind === 'ratchet') return g(<g transform={`rotate(${t * 40})`}>{Array.from({ length: 12 }).map((_, i) => <polygon key={i} points="0,-110 22,-80 -10,-80" fill={C.orange} transform={`rotate(${i * 30})`} />)}<circle r={82} fill={C.orange} /><circle r={26} fill={C.bg} /></g>);
  return g(<g transform={`rotate(${t * 120})`}>{[0, 120, 240].map((a) => <circle key={a} cx={0} cy={-80} r={46} fill={C.teal} transform={`rotate(${a})`} />)}<circle r={40} fill={C.ink} /></g>);
};
