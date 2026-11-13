// fkit.tsx — extra motion pieces for the "Which Filament Should You Use?" video (spools, thermometer, car, sun, gear, bracket...).
import React from 'react';
import { C, ease, pop, inout, lerp } from '../adaptive/kit';
import { TX } from '../veterans/vkit';

export const FC = { pla: C.teal, petg: C.blue, asa: C.orange, tpu: C.yellow, nylon: C.green, cf: '#7b8bad', abs: '#e8743b', pp: '#c58bf2' };

export const Spool: React.FC<{ x: number; y: number; r?: number; color: string; label?: string; k?: number; glow?: number }> = ({ x, y, r = 90, color, label, k = 1, glow = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    {glow > 0 && <circle r={r * 1.35} fill={color} opacity={0.25 * glow} />}
    <circle r={r} fill={color} />
    <circle r={r * 0.78} fill="#0b1426" opacity={0.18} />
    <circle r={r * 0.6} fill={color} />
    <circle r={r * 0.28} fill={C.bg} />
    {[0, 60, 120, 180, 240, 300].map((a) => <line key={a} x1={0} y1={-r * 0.34} x2={0} y2={-r * 0.58} stroke="#0b1426" strokeWidth={5} opacity={0.35} transform={`rotate(${a})`} />)}
    {label && <TX x={0} y={r + r * 0.5} size={Math.max(30, r * 0.4)} fill={C.ink}>{label}</TX>}
  </g>
);

export const Thermo: React.FC<{ x: number; y: number; h?: number; level: number; marks?: { v: number; label: string; color?: string }[]; k?: number }> = ({ x, y, h = 520, level, marks = [], k = 1 }) => k <= 0 ? null : (
  <g opacity={Math.min(1, k * 1.5)}>
    <rect x={x - 24} y={y} width={48} height={h} rx={24} fill={C.dim} />
    <rect x={x - 16} y={y + h * (1 - Math.min(1, Math.max(0, level)))} width={32} height={h * Math.min(1, Math.max(0, level))} rx={16} fill={C.red} />
    <circle cx={x} cy={y + h + 26} r={46} fill={C.red} />
    {marks.map((m, i) => <g key={i}><line x1={x + 30} y1={y + h * (1 - m.v)} x2={x + 74} y2={y + h * (1 - m.v)} stroke={m.color ?? C.ink} strokeWidth={5} /><TX x={x + 90} y={y + h * (1 - m.v) + 14} size={40} fill={m.color ?? C.ink} anchor="start" w={600}>{m.label}</TX></g>)}
  </g>
);

export const Sun: React.FC<{ x: number; y: number; r?: number; t?: number; k?: number }> = ({ x, y, r = 70, t = 0, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <g transform={`rotate(${t * 20})`}>{Array.from({ length: 12 }).map((_, i) => <line key={i} x1={0} y1={-r * 1.3} x2={0} y2={-r * 1.75} stroke={C.yellow} strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}</g>
    <circle r={r} fill={C.yellow} />
  </g>
);

export const Car: React.FC<{ x: number; y: number; s?: number; hot?: number; k?: number }> = ({ x, y, s = 1, hot = 0, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <path d="M -230 40 L -230 -20 Q -225 -40 -190 -45 L -120 -50 L -70 -110 Q -60 -125 -40 -125 L 90 -125 Q 110 -125 120 -108 L 160 -50 L 205 -42 Q 235 -38 235 -10 L 235 40 Z" fill={hot > 0 ? C.orange : C.blue} />
    <path d="M -60 -50 L -30 -100 L 20 -100 L 20 -50 Z M 40 -50 L 40 -100 L 85 -100 L 118 -50 Z" fill="#cfe4ff" opacity={0.85} />
    {[-130, 130].map((wx) => <g key={wx}><circle cx={wx} cy={45} r={44} fill={C.bg} /><circle cx={wx} cy={45} r={20} fill={C.sub} /></g>)}
    {hot > 0 && <g opacity={hot}>{[-120, -40, 40, 120].map((wx, i) => <path key={i} d={`M ${wx} -140 q 18 -22 0 -44 q -18 -22 0 -44`} stroke={C.red} strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>}
  </g>
);

// phone mount: a base plate and an arm that droops; droop 0..1
export const Mount: React.FC<{ x: number; y: number; droop: number; color?: string; k?: number }> = ({ x, y, droop, color = C.teal, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-150} y={0} width={300} height={34} rx={10} fill={C.dim} />
    <g transform={`rotate(${droop * 62} -60 -10)`}>
      <rect x={-70} y={-34} width={260} height={34} rx={12} fill={color} />
      <rect x={110} y={-170} width={110} height={190} rx={18} fill={C.ink} /><rect x={122} y={-152} width={86} height={150} rx={8} fill={C.panel2} />
    </g>
  </g>
);

export const Gear: React.FC<{ x: number; y: number; r?: number; t?: number; color?: string; k?: number }> = ({ x, y, r = 80, t = 0, color = FC.nylon, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k}) rotate(${t * 40})`}>
    {Array.from({ length: 10 }).map((_, i) => <rect key={i} x={-r * 0.16} y={-r * 1.18} width={r * 0.32} height={r * 0.4} rx={5} fill={color} transform={`rotate(${i * 36})`} />)}
    <circle r={r} fill={color} /><circle r={r * 0.36} fill={C.bg} />
  </g>
);

export const Tire: React.FC<{ x: number; y: number; r?: number; k?: number; squish?: number }> = ({ x, y, r = 90, k = 1, squish = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k * (1 + squish * 0.2)} ${k * (1 - squish * 0.2)})`}><circle r={r} fill="none" stroke={FC.tpu} strokeWidth={r * 0.42} /><circle r={r * 0.34} fill={C.sub} /></g>
);

export const Bracket: React.FC<{ x: number; y: number; s?: number; color?: string; k?: number }> = ({ x, y, s = 1, color = FC.petg, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><polygon points="-90,-120 -50,-120 -50,60 130,60 130,100 -90,100" fill={color} /><polygon points="-50,40 -50,-10 70,60" fill={color} opacity={0.7} /></g>
);

export const Drop: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><path d="M 0 -50 Q 34 0 0 30 Q -34 0 0 -50 Z" fill={C.blue} /></g>
);

export const Enclosure: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <rect x={-200} y={-150} width={400} height={300} rx={20} fill={C.panel} stroke={C.sub} strokeWidth={6} opacity={0.9} />
    <rect x={-120} y={-30} width={240} height={110} rx={10} fill={C.dim} /><rect x={-60} y={-110} width={120} height={80} rx={10} fill={C.ink} />
    <rect x={120} y={-150} width={80} height={40} fill={C.sub} /><path d="M 160 -150 L 160 -200" stroke={C.green} strokeWidth={8} strokeDasharray="10 8" />
  </g>
);

export const Window: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><rect x={-130} y={-150} width={260} height={300} rx={10} fill="#cfe4ff" opacity={0.85} /><line x1={0} y1={-150} x2={0} y2={150} stroke={C.bg} strokeWidth={8} /><line x1={-130} y1={0} x2={130} y2={0} stroke={C.bg} strokeWidth={8} /><rect x={-150} y={150} width={300} height={22} rx={8} fill={C.sub} /></g>
);

export const Stem: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><rect x={-6} y={-100} width={12} height={160} fill={C.green} /><circle cy={-120} r={36} fill={C.red} /><circle cy={-120} r={14} fill={C.yellow} /></g>
);

export const Cutter: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><path d="M 0 -80 L 24 -26 L 82 -20 L 38 20 L 52 80 L 0 48 L -52 80 L -38 20 L -82 -20 L -24 -26 Z" fill="none" stroke={C.ink} strokeWidth={14} strokeLinejoin="round" /></g>
);

export const lerpF = lerp; export const smF = inout; export const popF = pop; export const easeF = ease;
