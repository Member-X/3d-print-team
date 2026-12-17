// pkit.tsx: motion pieces for the Bambu P3C "10 things before you buy" video.
import React from 'react';
import { Img, OffthreadVideo, staticFile } from 'remotion';
import { C, useT, ease, inout, pop, lerp, mix, H1, Sub, Bg, Layer } from '../adaptive/kit';

export const TOOL_COLORS = ['#2ec4f0', '#e0408a', '#ffd23f', '#2a2a2a', '#f4f1ea', '#ff9f43', '#5cd18a'];

// one PrintTool seen from the front
export const Tool: React.FC<{ x: number; y: number; s?: number; color: string; lift?: number; glow?: number }> = ({ x, y, s = 1, color, lift = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y - lift}) scale(${s})`}>
    {glow > 0 && <rect x={-40} y={-70} width={80} height={150} rx={18} fill={C.yellow} opacity={0.35 * glow} />}
    <rect x={-30} y={-60} width={60} height={95} rx={12} fill="#3b4660" stroke="#56627f" strokeWidth={3} />
    <rect x={-20} y={-48} width={40} height={16} rx={6} fill={color} stroke={color === '#2a2a2a' ? '#666' : 'none'} strokeWidth={2} />
    <rect x={-6} y={-26} width={12} height={30} rx={4} fill="#1d2438" />
    <path d="M -14 35 L 14 35 L 5 58 L -5 58 Z" fill="#c9a24a" />
  </g>
);

// the tool rack: n slots, the first `filled` hold tools
export const Rack: React.FC<{ x: number; y: number; s?: number; n?: number; filled?: number; colors?: string[]; hot?: number; k?: number; t?: number; label?: boolean }> = ({ x, y, s = 1, n = 7, filled = 5, colors = TOOL_COLORS, hot = -1, k = 1, label = true }) => {
  const gap = 120;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={k}>
      <rect x={-gap / 2 - 20} y={-90} width={gap * n + 40} height={200} rx={22} fill={C.panel2} />
      {Array.from({ length: n }).map((_, i) => (
        <g key={i}>
          <rect x={i * gap - 40} y={-80} width={80} height={170} rx={14} fill="none" stroke={i < filled ? '#56627f' : C.dim} strokeWidth={3} strokeDasharray={i < filled ? undefined : '10 8'} />
          {i < filled && <Tool x={i * gap} y={0} color={colors[i % colors.length]} glow={hot === i ? 1 : 0} lift={hot === i ? 14 : 0} />}
          {label && <text x={i * gap} y={130} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={30} fill={i < filled ? C.ink : C.sub}>{i + 1}</text>}
        </g>
      ))}
    </g>
  );
};

// a simple front view of the printer with the AMS 3P on top
export const Printer: React.FC<{ x: number; by: number; s?: number; ams?: boolean; k?: number; rack?: number; hot?: number }> = ({ x, by, s = 1, ams = true, k = 1, rack = 5, hot = -1 }) => (
  <g transform={`translate(${x} ${by}) scale(${s * lerp(0.9, 1, k)})`} opacity={k}>
    <rect x={-210} y={-540} width={420} height={540} rx={26} fill="#2b3346" stroke="#4b5675" strokeWidth={4} />
    <rect x={-180} y={-500} width={360} height={440} rx={14} fill="#16203a" opacity={0.9} />
    {Array.from({ length: 7 }).map((_, i) => <g key={i}>
      <rect x={-165 + i * 47} y={-490} width={40} height={60} rx={6} fill="none" stroke={C.dim} strokeWidth={2} />
      {i < rack && <rect x={-160 + i * 47} y={-484} width={30} height={46} rx={5} fill={i === hot ? C.yellow : TOOL_COLORS[i]} opacity={0.9} />}
    </g>)}
    <rect x={-160} y={-120} width={320} height={14} rx={6} fill="#c9c2a8" />
    <rect x={-250} y={-560} width={90} height={60} rx={10} fill="#0e1424" stroke="#4b5675" strokeWidth={3} />
    {ams && <g>
      <rect x={-200} y={-860} width={400} height={310} rx={30} fill="#2b3346" stroke="#4b5675" strokeWidth={4} />
      <rect x={-180} y={-840} width={360} height={140} rx={20} fill="#1d2b48" />
      {Array.from({ length: 4 }).map((_, i) => <circle key={i} cx={-135 + i * 90} cy={-770} r={38} fill={TOOL_COLORS[i]} stroke="#0e1424" strokeWidth={6} />)}
      <text x={0} y={-600} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.sub}>AMS 3P</text>
    </g>}
  </g>
);

export const Spool: React.FC<{ x: number; y: number; r?: number; color: string; k?: number; spin?: number }> = ({ x, y, r = 70, color, k = 1, spin = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k}) rotate(${spin})`}>
    <circle r={r} fill={mix(color, '#000000', 0.15)} stroke="#0e1424" strokeWidth={r * 0.12} />
    <circle r={r * 0.62} fill={color} />
    <circle r={r * 0.3} fill={C.bg} />
    <rect x={-r * 0.05} y={-r} width={r * 0.1} height={r * 0.4} fill="#0e1424" opacity={0.4} />
  </g>
);

// Bambu image or clip in a rounded card, with a credit
export const Photo: React.FC<{ src: string; x: number; y: number; w: number; h: number; t0?: number; credit?: string; fit?: 'cover' | 'contain'; video?: boolean }> = ({ src, x, y, w, h, t0 = 0.2, credit = 'Image: Bambu Lab', fit = 'contain', video }) => {
  const t = useT(); const k = ease(t, t0, 0.6);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 24, overflow: 'hidden', background: '#000', opacity: k, scale: `${lerp(0.94, 1, k)}`, boxShadow: '0 20px 50px rgba(0,0,0,0.4)' }}>
      {video ? <OffthreadVideo src={staticFile(src)} muted style={{ width: '100%', height: '100%', objectFit: fit }} /> : <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: fit }} />}
      {credit && <div style={{ position: 'absolute', right: 14, bottom: 10, fontFamily: 'Nunito', fontWeight: 900, fontSize: 22, color: '#ffffffcc', textShadow: '0 2px 6px #000' }}>{credit}</div>}
    </div>
  );
};

// horizontal price bars
export const PriceBars: React.FC<{ rows: [string, number, string, string?][]; t: number; x?: number; y?: number; max?: number; w?: number; t0?: number; gap?: number; size?: number }> = ({ rows, t, x = 120, y = 300, max = 2500, w = 1100, t0 = 0.3, gap = 120, size = 34 }) => (
  <>{rows.map(([label, v, c, note], i) => {
    const a = t0 + i * 0.45; const k = inout(t, a, 0.8);
    return (
      <div key={i} style={{ position: 'absolute', left: x, top: y + i * gap, fontFamily: 'Nunito', fontWeight: 900, opacity: ease(t, a - 0.2) }}>
        <div style={{ fontSize: size * 0.8, color: C.sub, marginBottom: 6 }}>{label}{note ? <span style={{ color: C.yellow }}>{'  ·  ' + note}</span> : null}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: Math.max(6, w * (v / max) * k), height: size * 1.1, borderRadius: size * 0.55, background: c }} />
          <div style={{ fontSize: size * 1.25, color: C.ink, opacity: ease(t, a + 0.6) }}>${Math.round(v * Math.min(1, k * 1.2)).toLocaleString('en-US')}</div>
        </div>
      </div>
    );
  })}</>
);

export const Thermo: React.FC<{ x: number; y: number; h?: number; fill: number; color: string; top: string; bottom: string; k?: number }> = ({ x, y, h = 360, fill, color, top, bottom, k = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={k}>
    <rect x={-26} y={0} width={52} height={h} rx={26} fill={C.panel2} />
    <rect x={-16} y={h - (h - 20) * fill - 10} width={32} height={(h - 20) * fill} rx={16} fill={color} />
    <circle cx={0} cy={h + 30} r={50} fill={color} />
    <text x={0} y={-50} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={46} fill={C.ink}>{top}</text>
    <text x={0} y={h + 130} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={32} fill={C.sub}>{bottom}</text>
  </g>
);

// filament pushed down a tube towards a tool, k = 0..1 progress
export const FeedTube: React.FC<{ k: number; t: number; hand?: boolean }> = ({ k, t, hand = true }) => {
  const path = 'M 360 380 C 700 380 760 820 1180 820';
  const len = 1000;
  return (
    <>
      <Spool x={300} y={380} r={110} color={C.orange} spin={-k * 300} />
      <path d={path} fill="none" stroke={C.panel2} strokeWidth={34} strokeLinecap="round" />
      <path d={path} fill="none" stroke={C.orange} strokeWidth={12} strokeLinecap="round" strokeDasharray={`${len * k} ${len}`} />
      <Tool x={1280} y={820} s={2.2} color={C.orange} glow={k > 0.95 ? 0.6 + 0.4 * Math.sin(t * 6) : 0} />
      {hand && k < 0.98 && <g transform={`translate(${lerp(420, 1120, k)} ${lerp(380, 800, k * k * (3 - 2 * k))})`}><circle r={46} fill="#f1c8a0" /><rect x={-14} y={-90} width={28} height={60} rx={12} fill="#f1c8a0" /></g>}
    </>
  );
};

// the 10 fact cards
export const FactCard: React.FC<{ n: number; title: string; sub?: string; icon?: React.ReactNode }> = ({ n, title, sub, icon }) => {
  const t = useT(); const k = pop(t, 0.05, 0.5); const lines = title.split('\n');
  return (
    <>
      <Bg panel />
      <Layer><circle cx={520} cy={540} r={260 * k} fill={C.panel2} /><g transform={`translate(520 540) scale(${k})`}>{icon}</g></Layer>
      <div style={{ position: 'absolute', left: 880, top: 250, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 60, color: C.yellow, opacity: ease(t, 0.1) }}>FACT {n} / 10</div>
      {lines.map((l, i) => <H1 key={i} text={l} x={880} y={350 + i * 110} size={96} t0={0.25 + i * 0.15} />)}
      {sub && <Sub text={sub} x={884} y={370 + lines.length * 110} t0={0.6} />}
    </>
  );
};

// tiny icons for fact cards (drawn around 0,0)
export const Ico = {
  rack: <g transform="scale(0.55) translate(-360 0)"><Rack x={0} y={0} n={7} filled={5} label={false} /></g>,
  dollar: <text x={0} y={60} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={230} fill={C.green}>$</text>,
  hand: <g><circle r={70} fill="#f1c8a0" /><rect x={-22} y={-170} width={44} height={110} rx={20} fill="#f1c8a0" /><path d="M -150 60 L 150 60" stroke={C.orange} strokeWidth={14} strokeLinecap="round" /></g>,
  drop: <path d="M 0 -150 C 70 -40 110 10 110 60 A 110 110 0 0 1 -110 60 C -110 10 -70 -40 0 -150 Z" fill={C.blue} />,
  clock: <g><circle r={140} fill="none" stroke={C.ink} strokeWidth={16} /><path d="M 0 0 L 0 -100 M 0 0 L 70 40" stroke={C.yellow} strokeWidth={16} strokeLinecap="round" /><rect x={-25} y={-185} width={50} height={36} rx={8} fill={C.ink} /></g>,
  tower: <g>{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-60} y={130 - (i + 1) * 32} width={120} height={28} rx={6} fill={[C.orange, C.teal, C.yellow][i % 3]} />)}</g>,
  ruler: <g><rect x={-60} y={-170} width={120} height={340} rx={14} fill={C.yellow} />{Array.from({ length: 9 }).map((_, i) => <rect key={i} x={-60} y={-150 + i * 36} width={i % 2 ? 40 : 70} height={8} fill={C.bg} />)}</g>,
  flame: <path d="M 0 -160 C 90 -60 120 0 100 70 A 100 100 0 0 1 -100 70 C -120 0 -40 -40 0 -160 Z" fill={C.orange} />,
  bend: <path d="M -150 60 C -60 -160 60 160 150 -60" fill="none" stroke={C.teal} strokeWidth={46} strokeLinecap="round" />,
  ams: <g><rect x={-170} y={-120} width={340} height={240} rx={28} fill="#2b3346" stroke="#4b5675" strokeWidth={6} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-120 + i * 80} cy={-20} r={32} fill={TOOL_COLORS[i]} />)}<path d="M 0 120 L 0 190" stroke={C.red} strokeWidth={16} /><circle cx={0} cy={200} r={24} fill={C.red} /></g>,
};
