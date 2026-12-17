// s7kit.tsx — pieces for "The 7 Bambu Studio Settings Worth Changing".
// Everything drawn from slices.json is a REAL Bambu Studio CLI slice (P2S 0.4, 0.20mm Standard, Generic PLA),
// made by video-scripts/seven-settings/slices/slice_settings.py + pack.py. Coordinates are mm, y up.
import React from 'react';
import { C, ease, pop, lerp, inout } from '../adaptive/kit';
import { TX } from '../veterans/vkit';
import RAW from './slices.json';

type Pt = number[]; type Segs = Pt[][];
const D = RAW as unknown as any;
export const SD = D;

const d = (segs: Segs, s: number, draw = 1) => {
  const n = Math.ceil(segs.length * draw);
  return segs.slice(0, n).map((q) => 'M' + q.map((p) => `${(p[0] * s).toFixed(1)} ${(-p[1] * s).toFixed(1)}`).join('L')).join('');
};
// draw a fraction of all points (not just whole polylines): for one long path like the ironing pass
const dPart = (segs: Segs, s: number, draw = 1) => {
  const total = segs.reduce((a, q) => a + q.length, 0); let left = Math.ceil(total * draw); const out: string[] = [];
  for (const q of segs) { if (left <= 1) break; const part = q.slice(0, Math.min(q.length, left)); left -= part.length; out.push('M' + part.map((p) => `${(p[0] * s).toFixed(1)} ${(-p[1] * s).toFixed(1)}`).join('L')); }
  return out.join('');
};
export const RealTag: React.FC<{ text?: string }> = ({ text = 'REAL SLICE · BAMBU STUDIO · P2S 0.4 · 0.20MM STANDARD' }) =>
  <div style={{ position: 'absolute', right: 40, bottom: 26, fontFamily: 'Nunito', fontWeight: 900, fontSize: 22, color: C.sub }}>{text}</div>;
export const Tag: React.FC<{ text: string }> = ({ text }) =>
  <div style={{ position: 'absolute', right: 40, bottom: 26, fontFamily: 'Nunito', fontWeight: 900, fontSize: 22, color: C.sub }}>{text}</div>;

const Plate: React.FC<{ x: number; y: number; w: number; h: number; k?: number }> = ({ x, y, w, h, k = 1 }) =>
  <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={22} fill={C.panel2} opacity={0.9 * k} />;

// ---------- 1 SEAM ----------
type SeamJob = 'seam_aligned' | 'seam_back' | 'seam_nearest' | 'seam_random' | 'scarf';
// Top-down: the outer wall loop, and every layer's seam as a dot on the ring (up to `upTo` of the layers).
export const SeamTop: React.FC<{ job: SeamJob; x: number; y: number; s?: number; k?: number; upTo?: number; label?: string; color?: string }> = ({ job, x, y, s = 9, k = 1, upTo = 1, label, color = C.yellow }) => {
  if (k <= 0) return null; const J = D[job]; const R = 15.2 * s; const n = Math.ceil(J.seams.length * upTo);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <Plate x={0} y={0} w={R * 2 + 90} h={R * 2 + 90} />
      <path d={d(J.loop, s)} fill="none" stroke={C.teal} strokeWidth={4} />
      <path d={d(J.inner, s)} fill="none" stroke={C.dim} strokeWidth={3} />
      {J.seams.slice(0, n).map(([, a]: number[], i: number) => <circle key={i} cx={Math.cos((a * Math.PI) / 180) * R} cy={-Math.sin((a * Math.PI) / 180) * R} r={7} fill={color} opacity={0.85} />)}
      {label && <TX x={0} y={R + 105} size={40} fill={C.ink}>{label}</TX>}
    </g>
  );
};
// Side view of the 30 mm cylinder: each layer's seam as a dot, faded when it's on the far side. view = angle facing us.
export const SeamSide: React.FC<{ job: SeamJob; x: number; y: number; w?: number; h?: number; view?: number; k?: number; upTo?: number; label?: string }> = ({ job, x, y, w = 340, h = 460, view = -90, k = 1, upTo = 1, label }) => {
  if (k <= 0) return null; const J = D[job]; const n = Math.ceil(J.seams.length * upTo); const zmax = 20;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <rect x={-w / 2} y={-h} width={w} height={h} rx={14} fill={C.teal} opacity={0.22} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={14} fill="none" stroke={C.teal} strokeWidth={4} />
      {J.seams.slice(0, n).map(([z, a]: number[], i: number) => {
        const r = ((a - view) * Math.PI) / 180; const front = Math.cos(r) > 0;
        return <circle key={i} cx={Math.sin(r) * (w / 2) * 0.96} cy={-(z / zmax) * h} r={front ? 6 : 4} fill={front ? C.yellow : C.sub} opacity={front ? 0.95 : 0.25} />;
      })}
      {label && <TX x={0} y={70} size={38} fill={C.ink}>{label}</TX>}
    </g>
  );
};

// ---------- 2 IRONING ----------
// zoom > 1 magnifies around the mm point (cx, cy) inside the same window.
export const Ironing: React.FC<{ x: number; y: number; s?: number; k?: number; iron?: number; zoom?: number; cx?: number; cy?: number; tag?: boolean }> = ({ x, y, s = 11, k = 1, iron = 0, zoom = 1, cx = 0, cy = 0, tag = true }) => {
  if (k <= 0) return null; const J = D.iron; const S = s * zoom; const id = `iron${s}${zoom}${x}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <Plate x={0} y={0} w={40 * s + 80} h={40 * s + 80} />
      <clipPath id={id}><rect x={-20.5 * s} y={-20.5 * s} width={41 * s} height={41 * s} rx={10} /></clipPath>
      <g clipPath={`url(#${id})`}><g transform={`translate(${-cx * S} ${cy * S})`}>
        <path d={d(J.top, S)} fill="none" stroke={C.orange} strokeWidth={0.42 * S * 0.75} strokeLinecap="round" opacity={0.9} />
        {iron > 0 && <path d={dPart(J.iron, S, iron)} fill="none" stroke={C.teal} strokeWidth={Math.max(2, 0.15 * S * 0.7)} strokeLinecap="round" opacity={0.9} />}
        <path d={d(J.wall, S)} fill="none" stroke={C.sub} strokeWidth={0.42 * S * 0.75} opacity={0.7} />
      </g></g>
      {zoom > 1 && tag && <text x={20 * s} y={20 * s + 50} textAnchor="end" fontFamily="Nunito" fontWeight={900} fontSize={26} fill={C.sub}>{`ZOOMED ${zoom}×`}</text>}
    </g>
  );
};

// ---------- 3 TOP SHELL LAYERS ----------
const FC: Record<string, string> = { 'Sparse infill': C.dim, 'Internal solid infill': C.blue, 'Top surface': C.yellow, Bridge: C.orange, 'Inner wall': C.sub, 'Outer wall': C.sub };
// The top 10 layers of the 10% block, as an isometric stack. n = how many layers shown (from the bottom).
export const TopStack: React.FC<{ job: 'top5' | 'top7'; x: number; y: number; s?: number; gap?: number; n?: number; k?: number; label?: string; hi?: string }> = ({ job, x, y, s = 6.5, gap = 40, n = 10, k = 1, label, hi }) => {
  if (k <= 0) return null; const rows = D[job] as Record<string, Segs>[];
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      {rows.slice(0, Math.ceil(n)).map((row, i) => (
        <g key={i} transform={`translate(0 ${-i * gap}) scale(1 0.5) rotate(45)`}>
          <rect x={-21 * s} y={-21 * s} width={42 * s} height={42 * s} rx={8} fill={C.panel2} opacity={0.85} />
          {Object.entries(row).map(([f, segs]) => <path key={f} d={d(segs, s)} fill="none" stroke={FC[f]} strokeWidth={f === 'Sparse infill' ? 2 : 2.6} opacity={hi && f !== hi && f !== 'Outer wall' ? 0.25 : 1} />)}
        </g>
      ))}
      {label && <TX x={0} y={130} size={40} fill={C.ink}>{label}</TX>}
    </g>
  );
};
export const TopLegend: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => k <= 0 ? null : (
  <g opacity={k}>{[['TOP SURFACE', C.yellow], ['SOLID LAYERS', C.blue], ['BRIDGING', C.orange], ['10% INFILL', C.dim]].map(([t, c], i) =>
    <g key={t}><rect x={x} y={y + i * 56} width={40} height={24} rx={6} fill={c} /><text x={x + 56} y={y + i * 56 + 22} fontFamily="Nunito" fontWeight={900} fontSize={28} fill={C.ink}>{t}</text></g>)}</g>
);

// ---------- 4 WALL GENERATOR ----------
const widthColor = (w: number) => (w < 0.3 ? C.red : w < 0.38 ? C.orange : w < 0.44 ? C.teal : C.blue);
// Zoomed band through the middle of the six ribs (0.5 .. 1.6 mm wide), win mm tall.
export const Ribs: React.FC<{ job: 'classic' | 'arachne'; x: number; y: number; s?: number; k?: number; colorByWidth?: number; label?: string; win?: number }> = ({ job, x, y, s = 36, k = 1, colorByWidth = 0, label, win = 10 }) => {
  if (k <= 0) return null; const J = D[job] as Record<string, Segs>; const id = `ribs${job}${s}${x}`; const W = 42 * s, H = win * s;
  const lines: React.ReactNode[] = [];
  Object.entries(J).forEach(([f, segs]) => segs.forEach((q, i) => q.slice(1).forEach((p, j) => {
    const a = q[j]; const w = p[2] || 0.42; const col = colorByWidth > 0.5 ? widthColor(w) : f === 'Gap infill' ? C.orange : C.teal;
    lines.push(<line key={f + i + '-' + j} x1={a[0] * s} y1={-a[1] * s} x2={p[0] * s} y2={-p[1] * s} stroke={col} strokeWidth={Math.max(1.5, w * s)} strokeLinecap="round" opacity={0.92} />);
  })));
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <Plate x={0} y={0} w={W + 60} h={H + 60} />
      <clipPath id={id}><rect x={-W / 2} y={-H / 2} width={W} height={H} /></clipPath>
      <g clipPath={`url(#${id})`}>{lines}</g>
      {label && <TX x={0} y={H / 2 + 80} size={40} fill={C.ink}>{label}</TX>}
    </g>
  );
};

// ---------- 5 HOLE COMPENSATION ----------
export const Hole: React.FC<{ x: number; y: number; s?: number; k?: number; comp?: number; showBolt?: number }> = ({ x, y, s = 40, k = 1, comp = 0, showBolt = 0 }) => {
  if (k <= 0) return null; const A = D.hole0.loops as Segs, B = D.hole1.loops as Segs;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <Plate x={0} y={0} w={13 * s} h={13 * s} />
      <path d={d(A, s)} fill="none" stroke={C.teal} strokeWidth={0.42 * s} opacity={1 - comp} />
      <path d={d(B, s)} fill="none" stroke={C.yellow} strokeWidth={0.42 * s} opacity={comp} />
      {showBolt > 0 && <circle cx={0} cy={0} r={4.0 * s} fill="none" stroke={C.ink} strokeWidth={5} strokeDasharray="14 10" opacity={showBolt} />}
    </g>
  );
};

// Close-up of the hole's right-hand edge: the 0 mm line (teal) and the 0.1 mm line (yellow) side by side.
export const HoleZoom: React.FC<{ x: number; y: number; s?: number; k?: number; show1?: number }> = ({ x, y, s = 160, k = 1, show1 = 1 }) => {
  if (k <= 0) return null; const A = D.hole0.loops as Segs, B = D.hole1.loops as Segs; const id = `hz${x}`; const half = 1.6 * s;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <Plate x={0} y={0} w={half * 2 + 40} h={half * 2 + 40} />
      <clipPath id={id}><rect x={-half} y={-half} width={half * 2} height={half * 2} rx={14} /></clipPath>
      <g clipPath={`url(#${id})`}><g transform={`translate(${-4.3 * s} 0)`}>
        <path d={d(A, s)} fill="none" stroke={C.teal} strokeWidth={0.42 * s} opacity={0.75} />
        <path d={d(B, s)} fill="none" stroke={C.yellow} strokeWidth={6} opacity={show1} />
        <path d={d(A, s)} fill="none" stroke={C.bg} strokeWidth={6} opacity={0.9} />
      </g></g>
    </g>
  );
};

// ---------- 6 FUZZY SKIN ----------
export const Fuzzy: React.FC<{ x: number; y: number; s?: number; k?: number; fuzz?: number; label?: string }> = ({ x, y, s = 12, k = 1, fuzz = 1, label }) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <Plate x={0} y={0} w={34 * s} h={34 * s} />
      <path d={d(D.plain, s)} fill="none" stroke={C.teal} strokeWidth={0.42 * s} opacity={1 - fuzz} />
      <path d={d(D.fuzzy, s)} fill="none" stroke={C.orange} strokeWidth={0.42 * s} strokeLinejoin="round" opacity={fuzz} />
      {label && <TX x={0} y={17 * s + 70} size={40} fill={C.ink}>{label}</TX>}
    </g>
  );
};

// ---------- 7 PRINT SEQUENCE ----------
// Four 10 mm cubes, 8 mm tall (40 layers), as small isometric towers. progress 0..1 through the real print order.
export const Sequence4: React.FC<{ mode: 'bylayer' | 'byobject'; x: number; y: number; s?: number; k?: number; progress: number; label?: string }> = ({ mode, x, y, s = 9, k = 1, progress, label }) => {
  if (k <= 0) return null; const order = D[mode] as number[][]; const cubes = D.cubes as Record<string, Pt[]>;
  const done = Math.floor(order.length * Math.min(1, progress)); const hgt: Record<string, number> = {}; let active = '';
  order.slice(0, done).forEach(([, o]) => { hgt[o] = (hgt[o] || 0) + 1; active = String(o); });
  // the real cubes' places, snapped to a tidy 2 x 2 grid (16 mm apart) so the drawing reads; the ORDER is the real one
  const ids = Object.keys(cubes).map((id) => { const q = cubes[id]; return { id, cx: q.reduce((a, p) => a + p[0], 0) / q.length, cy: q.reduce((a, p) => a + p[1], 0) / q.length }; });
  const mx = ids.reduce((a, c) => a + c.cx, 0) / ids.length, my = ids.reduce((a, c) => a + c.cy, 0) / ids.length;
  const slots = ids.map((c) => ({ id: c.id, u: c.cx < mx ? -8 : 8, v: c.cy < my ? -8 : 8 }));
  const P = (u: number, v: number, h: number) => `${((u - v) * 0.7071 * s).toFixed(1)},${((-(u + v) * 0.7071 * 0.55 - h * 1.2) * s).toFixed(1)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <polygon points={[P(-20, -20, 0), P(20, -20, 0), P(20, 20, 0), P(-20, 20, 0)].join(' ')} fill={C.panel2} />
      {slots.sort((a, b) => (b.u + b.v) - (a.u + a.v)).map(({ id, u, v }) => {
        const h = ((hgt[id] || 0) / 40) * 8; const col = id === active && progress < 1 ? C.yellow : C.teal;
        const a = u - 5, b = u + 5, c = v - 5, e = v + 5;
        return <g key={id}>
          {h > 0 && <polygon points={[P(a, c, 0), P(b, c, 0), P(b, c, h), P(a, c, h)].join(' ')} fill={col} opacity={0.6} />}
          {h > 0 && <polygon points={[P(a, c, 0), P(a, e, 0), P(a, e, h), P(a, c, h)].join(' ')} fill={col} opacity={0.8} />}
          <polygon points={[P(a, c, h), P(b, c, h), P(b, e, h), P(a, e, h)].join(' ')} fill={col} opacity={h > 0 ? 1 : 0.25} />
        </g>;
      })}
      {label && <TX x={0} y={240} size={40} fill={C.ink}>{label}</TX>}
    </g>
  );
};
// ---------- BONUS: ELEPHANT FOOT ----------
// One corner of the 40 mm box from above: layer 1 (orange) against layer 5 (teal), zoomed.
export const Foot: React.FC<{ job: 'ef0' | 'ef15'; x: number; y: number; s?: number; k?: number; label?: string }> = ({ job, x, y, s = 60, k = 1, label }) => {
  if (k <= 0) return null; const J = D[job];
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <Plate x={0} y={0} w={6 * s} h={6 * s} />
      <clipPath id={'ef' + job + x}><rect x={-3 * s} y={-3 * s} width={6 * s} height={6 * s} /></clipPath>
      <g clipPath={`url(#ef${job}${x})`}><g transform={`translate(${-18.3 * s} ${18.3 * s})`}>
        <path d={d(J.l5, s)} fill="none" stroke={C.teal} strokeWidth={0.42 * s} opacity={0.9} />
        <path d={d(J.l1, s)} fill="none" stroke={C.orange} strokeWidth={0.12 * s} opacity={1} />
      </g></g>
      {label && <TX x={0} y={3 * s + 70} size={38} fill={C.ink}>{label}</TX>}
    </g>
  );
};

// ---------- settings panel mock (labels as in Bambu Studio) ----------
export const SetPanel: React.FC<{ x: number; y: number; w?: number; path: string; rows: [string, string, number?][]; k?: number; adv?: number }> = ({ x, y, w = 760, path, rows, k = 1, adv = 1 }) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <rect x={0} y={0} width={w} height={120 + rows.length * 74} rx={22} fill={C.panel} stroke={C.dim} strokeWidth={3} />
      <text x={30} y={56} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.sub}>{path}</text>
      <g transform={`translate(${w - 210} 26)`}><text x={0} y={30} fontFamily="Nunito" fontWeight={900} fontSize={24} fill={C.sub}>ADVANCED</text><rect x={130} y={8} width={60} height={30} rx={15} fill={adv > 0.5 ? C.teal : C.dim} /><circle cx={adv > 0.5 ? 175 : 145} cy={23} r={12} fill={C.ink} /></g>
      {rows.map(([l, v, hot = 0], i) => (
        <g key={l} transform={`translate(0 ${100 + i * 74})`}>
          <rect x={16} y={0} width={w - 32} height={62} rx={12} fill={hot ? C.yellow : C.panel2} opacity={hot ? lerp(0.25, 1, hot) : 1} />
          <text x={36} y={42} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={hot > 0.5 ? C.bg : C.ink}>{l}</text>
          <text x={w - 40} y={42} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={hot > 0.5 ? C.bg : C.yellow} textAnchor="end">{v}</text>
        </g>
      ))}
    </g>
  );
};
export { ease, pop, lerp, inout };
