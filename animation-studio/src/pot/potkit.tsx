// potkit.tsx — drawings for the plant pot video (SVG, inside <Layer>).
import React from 'react';
import { C, lerp, mix } from '../adaptive/kit';

export const WATER = '#4f9bd8';
export const SOIL = '#6b4a2f';
export const POT = '#d9773f';

/** A funnel pot seen from the side (cutaway). x,y = bottom centre. */
export const Pot: React.FC<{
  x: number; y: number; s?: number; k?: number; holes?: boolean; water?: number; soil?: number; drip?: number;
  saucer?: boolean; saucerWater?: number; rot?: number; roots?: boolean; gravel?: number; color?: string; t?: number; algae?: number;
}> = ({ x, y, s = 1, k = 1, holes = true, water = 0, soil = 0, drip = 0, saucer, saucerWater = 0, rot = 0, roots, gravel = 0, color = POT, t = 0, algae = 0 }) => {
  if (k <= 0) return null;
  const TW = 170, BW = 110, Hh = 300, w = 14, lift = saucer ? 26 : 0;
  const by = -lift; // bottom of pot (local)
  const inner = (f: number) => BW - w + (TW - BW) * f; // inner half-width at height fraction f
  const fillPath = (f0: number, f1: number) => `M ${-inner(f0)} ${by - w - (Hh - w) * f0} L ${inner(f0)} ${by - w - (Hh - w) * f0} L ${inner(f1)} ${by - w - (Hh - w) * f1} L ${-inner(f1)} ${by - w - (Hh - w) * f1} Z`;
  const holeX = [-50, 0, 50];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`}>
      {saucer && <g>
        <path d={`M -190 -56 L -172 0 L 172 0 L 190 -56 L 176 -56 L 160 -12 L -160 -12 L -176 -56 Z`} fill="#f2c27f" />
        {saucerWater > 0 && <rect x={-160} y={-12 - 38 * saucerWater} width={320} height={38 * saucerWater} fill={WATER} opacity={0.75} />}
        {[-70, 70].map((rx) => <rect key={rx} x={rx - 8} y={-12 - lift} width={16} height={lift} fill="#f2c27f" />)}
      </g>}
      {soil > 0 && <path d={fillPath(0, soil)} fill={SOIL} />}
      {algae > 0 && <path d={fillPath(0.05, soil || 0.85)} fill="#3fae5a" opacity={0.35 * algae} />}
      {gravel > 0 && Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={-80 + (i % 7) * 27} cy={by - w - 12 - Math.floor(i / 7) * 22} r={11} fill="#9a9a9a" opacity={gravel} />)}
      {water > 0 && <path d={fillPath(0, water)} fill={WATER} opacity={0.6} />}
      {roots && [-40, 0, 45].map((rx, i) => <path key={i} d={`M ${rx} ${by - 220} C ${rx - 20} ${by - 160}, ${rx + 25} ${by - 110}, ${rx - 10 + i * 6} ${by - 40}`} stroke={mix('#f3e3c3', '#4a2e18', rot)} strokeWidth={7} fill="none" strokeLinecap="round" />)}
      {/* walls */}
      <path d={`M ${-TW} ${by - Hh} L ${-BW} ${by} L ${-BW + w} ${by} L ${-TW + w} ${by - Hh} Z`} fill={color} />
      <path d={`M ${TW} ${by - Hh} L ${BW} ${by} L ${BW - w} ${by} L ${TW - w} ${by - Hh} Z`} fill={color} />
      {/* floor, with gaps for holes */}
      {holes ? <>
        {[[-BW, -62], [-38, -12], [12, 38], [62, BW]].map(([a, b], i) => <rect key={i} x={a} y={by - w} width={b - a} height={w} fill={color} />)}
        {drip > 0 && holeX.map((hx, i) => { const p = ((t * 1.6 + i * 0.33) % 1); return <circle key={i} cx={hx} cy={by + 6 + p * (saucer ? 0 : 120)} r={9 * (1 - p * 0.3)} fill={WATER} opacity={drip * (saucer ? (p < 0.6 ? 1 : 0) : 1 - p)} />; })}
      </> : <rect x={-BW} y={by - w} width={2 * BW} height={w} fill={color} />}
    </g>
  );
};

/** Soil grains with water in the pores. drained 0..1: big pores empty, thin films stay. */
export const Pores: React.FC<{ x: number; y: number; drained: number; k?: number }> = ({ x, y, drained, k = 1 }) => {
  if (k <= 0) return null;
  const grains: [number, number, number][] = [];
  for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) grains.push([i * 92 + (j % 2) * 46, j * 84, 30 + ((i * 7 + j * 3) % 4) * 4]);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={k}>
      <rect x={-50} y={-50} width={800} height={430} rx={30} fill={WATER} opacity={0.55 * (1 - drained)} />
      {grains.map(([gx, gy, r], i) => <g key={i}>
        <circle cx={gx} cy={gy} r={r + 9} fill={WATER} opacity={0.75 * drained} />
        <circle cx={gx} cy={gy} r={r} fill={SOIL} />
      </g>)}
      <rect x={-50} y={-50} width={800} height={430} rx={30} fill="none" stroke={C.sub} strokeWidth={4} />
    </g>
  );
};

/** Flattened extrusion lines, stacked. leaks 0..1 lights up three leak paths. */
export const Beads: React.FC<{ x: number; y: number; leaks?: number; drop?: number; walls?: number; k?: number }> = ({ x, y, leaks = 0, drop = -1, walls = 2, k = 1 }) => {
  if (k <= 0) return null;
  const rows = 6, bw = 96, bh = 44;
  return (
    <g transform={`translate(${x} ${y}) scale(${2.2 * k})`}>
      {Array.from({ length: rows }).map((_, j) => Array.from({ length: walls }).map((__, i) => (
        <rect key={`${i}-${j}`} x={i * (bw - 6)} y={-j * (bh - 6)} width={bw} height={bh} rx={20} fill={j === 0 ? '#e8894d' : POT} stroke={mix(POT, '#000000', 0.3)} strokeWidth={3} />
      )))}
      {leaks > 0 && <g opacity={leaks}>
        <path d={`M ${bw - 3} ${-2 * (bh - 6) + 4} L ${bw - 3} ${-3 * (bh - 6) + 40}`} stroke={C.red} strokeWidth={10} strokeLinecap="round" />
        <circle cx={-6} cy={-4 * (bh - 6) + 22} r={13} fill={C.red} />
        <path d={`M -10 ${bh + 4} L ${walls * (bw - 6) + 10} ${bh + 4}`} stroke={C.red} strokeWidth={8} strokeDasharray="14 10" />
      </g>}
      {drop >= 0 && <circle cx={lerp(-80, walls * (bw - 6) + 60, drop)} cy={-2 * (bh - 6) + 20} r={14} fill={WATER} />}
    </g>
  );
};

/** Self-watering: outer tank, basket with holey floor, refill tube, optional cord. level 0..1. */
export const Tank: React.FC<{ x: number; y: number; s?: number; level: number; cord?: number; flow?: number; t?: number; k?: number }> = ({ x, y, s = 1, level, cord = 0, flow = 0, t = 0, k = 1 }) => {
  if (k <= 0) return null;
  const TW = 200, BW = 140, Hh = 380, w = 14, basketY = -140;
  const wAt = (yy: number) => BW + (TW - BW) * (-yy / Hh);
  const wl = basketY * level; // water top (negative y)
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`}>
      <path d={`M ${-wAt(0) + w} ${-w} L ${wAt(0) - w} ${-w} L ${wAt(-wl) - w} ${wl} L ${-wAt(-wl) + w} ${wl} Z`} fill={WATER} opacity={0.7} />
      {/* soil in basket */}
      <path d={`M ${-wAt(-basketY) + 34} ${basketY} L ${wAt(-basketY) - 34} ${basketY} L ${wAt(Hh * 0.9) - 34} ${-Hh * 0.9} L ${-wAt(Hh * 0.9) + 34} ${-Hh * 0.9} Z`} fill={SOIL} />
      {/* basket floor with holes */}
      {[-150, -60, -20, 20, 60, 110].map((bx, i) => i < 5 ? <rect key={i} x={bx + (i === 0 ? 0 : 0)} y={basketY} width={i === 0 ? 80 : 30} height={10} fill={C.ink} /> : null)}
      {/* columns */}
      {[-90, 90].map((cx) => <rect key={cx} x={cx - 9} y={basketY + 10} width={18} height={-basketY - 24} fill={mix(C.ink, '#000000', 0.2)} />)}
      {/* refill tube */}
      <rect x={wAt(Hh * 0.5) - 70} y={-Hh} width={26} height={Hh - 30} fill="none" stroke={C.ink} strokeWidth={6} />
      {/* outer walls */}
      <path d={`M ${-TW} ${-Hh} L ${-BW} 0 L ${-BW + w} 0 L ${-TW + w} ${-Hh} Z`} fill={POT} />
      <path d={`M ${TW} ${-Hh} L ${BW} 0 L ${BW - w} 0 L ${TW - w} ${-Hh} Z`} fill={POT} />
      <rect x={-BW} y={-w} width={2 * BW} height={w} fill={POT} />
      {cord > 0 && <path d={`M 0 ${basketY - 60} C 30 ${basketY - 10}, -30 ${basketY + 50}, 10 ${-w - 6}`} stroke="#f2e6c9" strokeWidth={9} fill="none" strokeDasharray={`${400 * cord} 400`} strokeLinecap="round" />}
      {flow > 0 && [0, 1, 2].map((i) => { const p = (t * 0.7 + i / 3) % 1; return <path key={i} d={`M -12 ${lerp(-w - 20, basketY - 50, p) + 12} L 0 ${lerp(-w - 20, basketY - 50, p)} L 12 ${lerp(-w - 20, basketY - 50, p) + 12}`} stroke={WATER} strokeWidth={6} fill="none" opacity={flow * (1 - Math.abs(p - 0.5) * 1.6)} />; })}
    </g>
  );
};

export const Snow: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} stroke="#cfe8ff" strokeWidth={10} strokeLinecap="round">
    {[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><line x1={0} y1={-90} x2={0} y2={90} /><line x1={0} y1={-60} x2={-24} y2={-84} /><line x1={0} y1={-60} x2={24} y2={-84} /><line x1={0} y1={60} x2={-24} y2={84} /><line x1={0} y1={60} x2={24} y2={84} /></g>)}
  </g>
);

export const Sun: React.FC<{ x: number; y: number; s?: number; k?: number; t?: number }> = ({ x, y, s = 1, k = 1, t = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k}) rotate(${t * 20})`}>
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-6} y={-110} width={12} height={34} rx={6} fill={C.yellow} transform={`rotate(${i * 36})`} />)}
    <circle r={62} fill={C.yellow} />
  </g>
);
