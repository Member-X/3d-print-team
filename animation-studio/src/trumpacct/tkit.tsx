// tkit.tsx: motion pieces for "Trump Accounts: Should Parents Claim Them?" (Jaxon's House, point-counterpoint).
// CLAIM IT side = green + open hand, LEAVE IT side = amber + padlock. Generic screens only, never the real app.
import React from 'react';
import { C, useT, ease, pop, lerp, mix } from '../adaptive/kit';

export const CLAIM = '#5cd18a', LEAVE = '#ffb340', RULES = '#9fc3ff', KNOW = C.yellow;
export const CLAIM_BG = '#163a33', LEAVE_BG = '#3a2f1c';
export const SKIN = ['#f1c27d', '#c68642', '#8d5524', '#e0ac69', '#ffdbac'];

// split background with CLAIM IT | LEAVE IT headers
export const SplitT: React.FC<{ labels?: boolean; t0?: number; hi?: 'claim' | 'leave' }> = ({ labels = true, t0 = 0, hi }) => {
  const t = useT(); const k = ease(t, t0, 0.5);
  const dl = hi === 'leave' ? 0.45 : 1, dr = hi === 'claim' ? 0.45 : 1;
  return <>
    <div style={{ position: 'absolute', inset: 0, background: C.bg }} />
    <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 960 * k, background: CLAIM_BG, opacity: dl }} />
    <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 960 * k, background: LEAVE_BG, opacity: dr }} />
    <div style={{ position: 'absolute', left: 958, top: 0, bottom: 0, width: 4, background: C.dim, opacity: k }} />
    {labels && <>
      <div style={{ position: 'absolute', left: 40, top: 30, fontFamily: 'Nunito', fontWeight: 900, fontSize: 30, letterSpacing: 4, color: CLAIM, opacity: ease(t, t0 + 0.2) * dl }}>CLAIM IT</div>
      <div style={{ position: 'absolute', right: 40, top: 30, fontFamily: 'Nunito', fontWeight: 900, fontSize: 30, letterSpacing: 4, color: LEAVE, opacity: ease(t, t0 + 0.2) * dr }}>LEAVE IT</div>
    </>}
  </>;
};

// claim label, top-right: CLAIM IT / LEAVE IT / WHAT THE RULES SAY / WHAT WE KNOW
export const SideT: React.FC<{ kind: 'claim' | 'leave' | 'rules' | 'know'; t0?: number }> = ({ kind, t0 = 0.3 }) => {
  const t = useT(); const k = pop(t, t0); if (k <= 0) return null;
  const [txt, bg] = kind === 'claim' ? ['CLAIM IT', CLAIM] : kind === 'leave' ? ['LEAVE IT', LEAVE] : kind === 'rules' ? ['WHAT THE RULES SAY', RULES] : ['WHAT WE KNOW', KNOW];
  return <div style={{ position: 'absolute', right: 40, top: 30, scale: `${k}`, transformOrigin: 'right center', background: bg, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, letterSpacing: 2, padding: '10px 24px', borderRadius: 30 }}>{txt}</div>;
};

// small corner note (bottom-right)
export const Note: React.FC<{ text: string; left?: boolean }> = ({ text, left }) => <div style={{ position: 'absolute', [left ? 'left' : 'right']: 40, bottom: 26, fontFamily: 'Nunito', fontWeight: 900, fontSize: 24, color: C.sub }}>{text}</div>;

// child icon (origin = feet center)
export const Kid: React.FC<{ x: number; y: number; s?: number; color?: string; k?: number }> = ({ x, y, s = 1, color = C.dim, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-20} y={-46} width={40} height={46} rx={16} fill={color} /><circle cx={0} cy={-62} r={15} fill={color} />
  </g>
);

// 70-icon grid (14 x 5). lit = how many turn green (left to right, top to bottom). origin = top-left
export const KidGrid: React.FC<{ x: number; y: number; t: number; t0?: number; lit?: number; gap?: number; s?: number }> = ({ x, y, t, t0 = 0, lit = 0, gap = 92, s = 1 }) => <g>
  {Array.from({ length: 70 }).map((_, i) => { const c = i % 14, r = Math.floor(i / 14); const k = pop(t, t0 + (c + r) * 0.03, 0.35); const on = i < lit;
    return <Kid key={i} x={x + c * gap} y={y + r * gap * 1.15 + 80} s={s} k={k} color={on ? CLAIM : C.dim} />; })}
</g>;

// account box (center origin). label + optional padlock; dim for unclaimed
export const Account: React.FC<{ x: number; y: number; s?: number; k?: number; label?: string; dim?: number; lock?: boolean; claimed?: boolean; children?: React.ReactNode }> = ({ x, y, s = 1, k = 1, label = "CHILD'S ACCOUNT", dim = 0, lock, claimed, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * lerp(0.8, 1, k)})`} opacity={Math.min(1, k * 1.5) * (1 - dim * 0.55)}>
    <rect x={-210} y={-150} width={420} height={300} rx={34} fill={C.panel2} stroke={claimed ? CLAIM : C.dim} strokeWidth={8} />
    <rect x={-210} y={-150} width={420} height={70} rx={34} fill={claimed ? CLAIM : C.dim} />
    <rect x={-210} y={-110} width={420} height={30} fill={claimed ? CLAIM : C.dim} />
    <text y={-102} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.bg}>{label}</text>
    {lock && <g transform="translate(150 95) scale(0.55)"><Padlock x={0} y={0} /></g>}
    {children}
  </g>
);

export const Padlock: React.FC<{ x: number; y: number; s?: number; k?: number; color?: string; open?: number }> = ({ x, y, s = 1, k = 1, color = LEAVE, open = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <path d={`M -45 ${-10 - open * 30} L -45 -55 A 45 45 0 0 1 45 -55 L 45 ${-10 - open * 30}`} fill="none" stroke={color} strokeWidth={20} strokeLinecap="round" transform={open ? `translate(${open * 40} 0)` : undefined} />
    <rect x={-75} y={-20} width={150} height={120} rx={22} fill={color} />
    <circle cx={0} cy={30} r={16} fill={C.bg} /><rect x={-6} y={30} width={12} height={36} rx={6} fill={C.bg} />
  </g>
);

export const OpenHand: React.FC<{ x: number; y: number; s?: number; k?: number; color?: string }> = ({ x, y, s = 1, k = 1, color = CLAIM }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} fill={color}>
    <rect x={-70} y={-20} width={140} height={130} rx={50} />
    {[-52, -18, 16, 50].map((a, i) => <rect key={a} x={a - 15} y={-110 + (i === 0 || i === 3 ? 25 : 0)} width={30} height={120} rx={15} />)}
    <rect x={-120} y={10} width={30} height={100} rx={15} transform="rotate(-35 -105 60)" />
  </g>
);

// share token (center origin)
export const Share: React.FC<{ x: number; y: number; s?: number; k?: number; dim?: boolean; text?: string }> = ({ x, y, s = 1, k = 1, dim, text = 'SHARE' }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} opacity={dim ? 0.35 : 1}>
    <circle r={60} fill={C.yellow} stroke={mix(C.yellow, '#000000', 0.25)} strokeWidth={8} />
    <text y={10} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={26} fill={C.bg}>{text}</text>
  </g>
);

// coin (center origin)
export const Coin: React.FC<{ x: number; y: number; r?: number; k?: number; text?: string; color?: string }> = ({ x, y, r = 50, k = 1, text = '$', color = C.yellow }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={r} fill={color} stroke={mix(color, '#000000', 0.25)} strokeWidth={r * 0.14} />
    <text y={r * 0.3} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={r * 0.8} fill={C.bg}>{text}</text>
  </g>
);

// door (origin = bottom center). open 0..1 swings the leaf
export const Door: React.FC<{ x: number; y: number; s?: number; k?: number; open?: number; color?: string; label?: string; q?: boolean }> = ({ x, y, s = 1, k = 1, open = 0, color = C.blue, label, q }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-130} y={-420} width={260} height={420} rx={14} fill="#0c1529" stroke={C.dim} strokeWidth={10} />
    <g transform={`translate(-125 0) scale(${1 - open * 0.75} 1) translate(125 0)`}>
      <rect x={-120} y={-410} width={240} height={410} rx={10} fill={color} />
      <circle cx={80} cy={-200} r={14} fill={C.ink} />
      {q && <text x={0} y={-160} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={200} fill={C.bg} opacity={0.6}>?</text>}
    </g>
    {label && <text y={60} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.ink}>{label}</text>}
  </g>
);

// HTML card: title + lines
export const Card: React.FC<{ x: number; y: number; w: number; t0: number; title: string; lines?: string[]; color?: string; size?: number; dim?: boolean; from?: 'top' | 'left' | 'none' }> = ({ x, y, w, t0, title, lines = [], color = C.yellow, size = 40, dim, from = 'none' }) => {
  const t = useT(); const k = from === 'top' ? ease(t, t0, 0.5) : pop(t, t0); if (k <= 0) return null;
  const tr = from === 'top' ? `0px ${(1 - k) * -260}px` : from === 'left' ? `${(1 - k) * -200}px 0px` : undefined;
  return <div style={{ position: 'absolute', left: x, top: y, width: w, scale: from === 'none' ? `${k}` : undefined, translate: tr, opacity: from === 'none' ? 1 : k, transformOrigin: 'left top', background: dim ? C.panel : C.panel2, borderRadius: 24, borderLeft: `14px solid ${dim ? C.dim : color}`, padding: '18px 26px', boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900 }}>
    <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color: dim ? C.sub : color, lineHeight: 1.1 }}>{title}</div>
    {lines.map((l, i) => <div key={i} style={{ fontSize: size * 0.68, color: dim ? C.sub : C.ink, opacity: ease(t, t0 + 0.25 + i * 0.3), marginTop: 6, lineHeight: 1.2 }}>{l}</div>)}
  </div>;
};

// rotated stamp (HTML, center anchor)
export const Stamp: React.FC<{ text: string; x: number; y: number; t0: number; color?: string; size?: number; rot?: number }> = ({ text, x, y, t0, color = C.red, size = 48, rot = -8 }) => {
  const t = useT(); const k = ease(t, t0, 0.25); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y, translate: '-50% -50%', rotate: `${rot}deg`, scale: `${lerp(1.8, 1, k)}`, opacity: k, border: `7px solid ${color}`, color, borderRadius: 16, padding: '8px 22px', fontFamily: 'Nunito', fontWeight: 900, fontSize: size, letterSpacing: 2, whiteSpace: 'nowrap' }}>{text}</div>;
};

// growth chart (HTML+SVG in one Layer). origin top-left of plot area
const RATES: [number, string, string][] = [[-0.02, '-2%', C.red], [0, '0%', C.sub], [0.03, '3%', RULES], [0.05, '5%', CLAIM], [0.07, '7%', C.yellow]];
export const Growth: React.FC<{ x: number; y: number; w: number; h: number; t: number; at: Record<string, number> }> = ({ x, y, w, h, t, at }) => {
  const maxV = 3600, Y = (v: number) => y + h - (v / maxV) * h, X = (yr: number) => x + (yr / 18) * w;
  return <g>
    <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={C.sub} strokeWidth={4} /><line x1={x} y1={y} x2={x} y2={y + h} stroke={C.sub} strokeWidth={4} />
    {[0, 5, 10, 18].map((yr) => <g key={yr}><line x1={X(yr)} y1={y + h} x2={X(yr)} y2={y + h + 14} stroke={C.sub} strokeWidth={4} /><text x={X(yr)} y={y + h + 50} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={28} fill={C.sub}>{yr === 0 ? 'YEAR 0' : yr}</text></g>)}
    {[1000, 2000, 3000].map((v) => <g key={v}><line x1={x} y1={Y(v)} x2={x + w} y2={Y(v)} stroke={C.dim} strokeWidth={2} strokeDasharray="8 10" /><text x={x - 16} y={Y(v) + 9} textAnchor="end" fontFamily="Nunito" fontWeight={900} fontSize={26} fill={C.sub}>${v.toLocaleString('en-US')}</text></g>)}
    {RATES.map(([r, lab, col]) => { const a = at[lab]; if (a === undefined) return null; const p = Math.max(0, Math.min(1, (t - a) / 1.4)); if (p <= 0) return null; const n = Math.max(2, Math.round(60 * p));
      const pts = Array.from({ length: n }).map((_, i) => { const yr = (i / (n - 1)) * 18 * p; return `${X(yr)},${Y(1000 * Math.pow(1 + r, yr))}`; }).join(' ');
      const end = Math.round(1000 * Math.pow(1 + r, 18));
      return <g key={lab}><polyline points={pts} fill="none" stroke={col} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        {p >= 1 && <text x={X(18) + 20} y={Y(end) + 12} fontFamily="Fredoka" fontWeight={700} fontSize={38} fill={col} opacity={ease(t, a + 1.4, 0.3)}>{lab}  ${end.toLocaleString('en-US')}</text>}</g>; })}
  </g>;
};

// generic phone with a dashboard (HTML). active rows + one greyed row
export const Dashboard: React.FC<{ x: number; y: number; t0: number; rows: string[]; grey?: string[] }> = ({ x, y, t0, rows, grey = [] }) => {
  const t = useT(); const k = pop(t, t0); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y, width: 430, height: 760, scale: `${k}`, background: '#0b1224', border: `10px solid ${C.dim}`, borderRadius: 56, padding: '50px 30px', boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900 }}>
    <div style={{ width: 110, height: 14, borderRadius: 7, background: C.dim, margin: '-28px auto 30px' }} />
    <div style={{ fontSize: 26, color: C.sub }}>CHILD'S ACCOUNT</div>
    <div style={{ fontFamily: 'Fredoka', fontSize: 60, color: C.ink, marginBottom: 20 }}>$ •••</div>
    {rows.map((r, i) => <div key={r} style={{ background: C.panel2, color: C.ink, borderRadius: 18, padding: '16px 22px', fontSize: 30, marginBottom: 14, opacity: ease(t, t0 + 0.3 + i * 0.2) }}>{r}</div>)}
    {grey.map((r) => <div key={r} style={{ background: C.panel, color: C.dim, borderRadius: 18, padding: '16px 22px', fontSize: 30, marginBottom: 14, border: `3px dashed ${C.dim}` }}>{r} 🔒</div>)}
  </div>;
};

// row of boxes with arrows (HTML). origin left-top
export const Flow: React.FC<{ x: number; y: number; t0: number; items: [string, string][]; w?: number; gap?: number }> = ({ x, y, t0, items, w = 380, gap = 110 }) => {
  const t = useT();
  return <>{items.map(([txt, col], i) => { const k = pop(t, t0 + i * 0.6); if (k <= 0) return null; return <React.Fragment key={txt}>
    <div style={{ position: 'absolute', left: x + i * (w + gap), top: y, width: w, height: 140, scale: `${k}`, background: col, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 46, color: C.bg, textAlign: 'center', lineHeight: 1.05, whiteSpace: 'pre-line' }}>{txt}</div>
    {i > 0 && <div style={{ position: 'absolute', left: x + i * (w + gap) - gap + 12, top: y + 34, fontFamily: 'Fredoka', fontSize: 64, color: C.ink, opacity: k }}>→</div>}
  </React.Fragment>; })}</>;
};

// age timeline (SVG). marks: [age, label, color, t0, above?]
export const AgeLine: React.FC<{ x: number; y: number; w: number; from: number; to: number; t: number; t0: number; marks: [number, string, string, number, boolean?][]; ticks?: number[] }> = ({ x, y, w, from, to, t, t0, marks, ticks = [] }) => {
  const X = (a: number) => x + ((a - from) / (to - from)) * w; const k = ease(t, t0, 0.8);
  return <g>
    <line x1={x} y1={y} x2={x + w * k} y2={y} stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
    {ticks.map((a) => <g key={a} opacity={k}><line x1={X(a)} y1={y - 16} x2={X(a)} y2={y + 16} stroke={C.ink} strokeWidth={6} /><text x={X(a)} y={y + 60} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.sub}>{a === 59.5 ? '59½' : a}</text></g>)}
    {marks.map(([a, lab, col, m0, up], i) => { const mk = pop(t, m0); if (mk <= 0) return null; const n = lab.split('\n').length; const yy = up ? y - 70 - (n - 1) * 38 : y + 140;
      return <g key={i} opacity={Math.min(1, mk)}><circle cx={X(a)} cy={y} r={20 * mk} fill={col} /><line x1={X(a)} y1={up ? y : y + 72} x2={X(a)} y2={up ? y - 60 : yy - 34} stroke={col} strokeWidth={5} />
        {lab.split('\n').map((l, j) => <text key={j} x={X(a)} y={yy + j * 38} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={32} fill={col}>{l}</text>)}</g>; })}
  </g>;
};

// house (origin = ground center)
export const House: React.FC<{ x: number; y: number; s?: number; k?: number; color?: string }> = ({ x, y, s = 1, k = 1, color = C.orange }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-90} y={-130} width={180} height={130} fill={color} /><path d="M -115 -125 L 0 -220 L 115 -125 Z" fill={mix(color, '#000000', 0.25)} />
    <rect x={-25} y={-70} width={50} height={70} fill={C.bg} /><rect x={-70} y={-110} width={36} height={32} fill={C.yellow} /><rect x={34} y={-110} width={36} height={32} fill={C.yellow} />
  </g>
);

// map tile of ZIP blocks (top-left origin). shaded = which blocks are "in"
export const ZipMap: React.FC<{ x: number; y: number; t: number; t0: number; cell?: number }> = ({ x, y, t, t0, cell = 90 }) => {
  const on = [1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1];
  return <g>{on.map((v, i) => { const c = i % 5, r = Math.floor(i / 5); const k = ease(t, t0 + (c + r) * 0.06, 0.3);
    return <rect key={i} x={x + c * cell} y={y + r * cell} width={cell - 8} height={cell - 8} rx={10} fill={v ? CLAIM : C.dim} opacity={k * (v ? 0.9 : 0.6)} />; })}</g>;
};

// face outline for the identity-check selfie (center origin)
export const Face: React.FC<{ x: number; y: number; s?: number; k?: number; color?: string }> = ({ x, y, s = 1, k = 1, color = LEAVE }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round">
    <ellipse rx={70} ry={90} /><circle cx={-25} cy={-15} r={6} fill={color} /><circle cx={25} cy={-15} r={6} fill={color} /><path d="M -25 40 Q 0 55 25 40" />
    <path d="M -110 -110 L -110 -70 M -110 -110 L -70 -110 M 110 -110 L 110 -70 M 110 -110 L 70 -110 M -110 110 L -110 70 M -110 110 L -70 110 M 110 110 L 110 70 M 110 110 L 70 110" stroke={C.ink} />
  </g>
);

// 3-column comparison table (HTML). rows appear by t0s; hi = column index to highlight
export const Table3: React.FC<{ x: number; y: number; t0s: number[]; hi?: number; head: string[]; rows: [string, string, string, string][] }> = ({ x, y, t0s, hi = -1, head, rows }) => {
  const t = useT(); const cw = [380, 460, 460, 460]; const cols = [C.sub, CLAIM, RULES, C.yellow];
  return <div style={{ position: 'absolute', left: x, top: y, fontFamily: 'Nunito', fontWeight: 900 }}>
    <div style={{ display: 'flex', opacity: ease(t, t0s[0]) }}>{['', ...head].map((h, i) => <div key={i} style={{ width: cw[i], fontFamily: 'Fredoka', fontSize: 42, color: i === 0 ? C.sub : cols[i], padding: '0 16px', boxSizing: 'border-box', opacity: hi >= 0 && i > 0 && i - 1 !== hi ? 0.35 : 1 }}>{h}</div>)}</div>
    {rows.map((r, j) => { const k = ease(t, t0s[j + 1] ?? 999, 0.4); if (k <= 0) return null;
      return <div key={j} style={{ display: 'flex', marginTop: 14, opacity: k, translate: `${(1 - k) * 40}px 0px` }}>{r.map((c, i) => <div key={i} style={{ width: cw[i], padding: '14px 16px', boxSizing: 'border-box', fontSize: i === 0 ? 26 : 29, color: i === 0 ? C.sub : C.ink, background: i === 0 ? 'transparent' : (hi === i - 1 ? C.panel2 : C.panel), borderRadius: 14, marginRight: 8, lineHeight: 1.2, opacity: hi >= 0 && i > 0 && i - 1 !== hi ? 0.35 : 1 }}>{c}</div>)}</div>; })}
  </div>;
};
