// StacksFig.tsx: the channel avatar "Stacks" as a reusable SVG figure + short overlay moments.
// Drawn in local coords: bottom centre of the stack at (0,0), about 460 px tall at s=1. Eyes are SOLID white (user, 2026-12-21).
import React from 'react';
import { spring, interpolate } from 'remotion';

const OUT = '#1d2433';
const LAYERS = [{ c: '#3a9be0', d: '#2a80c4' }, { c: '#f6a623', d: '#e8921a' }, { c: '#a97bd0', d: '#9364bd' }, { c: '#f45a52', d: '#df4038' }];
const CL = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

export type FigProps = { bulb?: number; glow?: number; wave?: number; arm?: number; blink?: boolean; lift?: number[]; face?: number; crown?: number };
// lift[i] = extra upward offset of layer i in px (for the pop); face = face opacity
export const StacksFig: React.FC<FigProps> = ({ bulb = 1, glow = 1, wave = 0, arm = 1, blink = false, lift = [0, 0, 0, 0], face = 1, crown = 0 }) => {
  const ys = LAYERS.map((_, i) => -60 - i * 88 - lift[i]);
  const fy = (ys[1] + ys[2]) / 2 + 6;
  const by = ys[3] - 70;
  return (
    <g>
      <g transform={`rotate(${-35 + wave - (1 - arm) * 60} -175 ${fy + 40})`} opacity={arm}>
        <rect x={-192} y={fy - 110} width={34} height={150} rx={17} fill="#5cc25a" stroke={OUT} strokeWidth={7} />
        <circle cx={-175} cy={fy - 30} r={17} fill="#4caf4a" stroke={OUT} strokeWidth={6} />
      </g>
      {LAYERS.map((L, i) => <g key={i}><ellipse cx={0} cy={ys[i] + 14} rx={205} ry={70} fill={L.d} stroke={OUT} strokeWidth={8} /><ellipse cx={0} cy={ys[i]} rx={205} ry={64} fill={L.c} stroke={OUT} strokeWidth={8} /></g>)}
      <g opacity={face}>
        <ellipse cx={-120} cy={fy + 52} rx={26} ry={15} fill="#ff7b86" opacity={0.7} /><ellipse cx={120} cy={fy + 52} rx={26} ry={15} fill="#ff7b86" opacity={0.7} />
        {[-72, 72].map((dx) => <g key={dx}><circle cx={dx} cy={fy} r={56} fill="#ffffff" stroke={OUT} strokeWidth={8} /><ellipse cx={dx} cy={fy} rx={30} ry={blink ? 4 : 33} fill={OUT} />{!blink && <><circle cx={dx + 10} cy={fy - 12} r={10} fill="#fff" /><circle cx={dx - 11} cy={fy + 13} r={5} fill="#fff" /></>}</g>)}
        <line x1={-16} y1={fy - 6} x2={16} y2={fy - 6} stroke={OUT} strokeWidth={8} />
        <ellipse cx={0} cy={fy + 66} rx={17} ry={22} fill="#e8363a" stroke={OUT} strokeWidth={7} />
      </g>
      <g>
        {glow > 0 && [0, 1, 2, 3, 4].map((k) => { const a = (-150 + k * 30) * Math.PI / 180, r1 = 110, r2 = 110 + 40 * glow; return <line key={k} x1={Math.cos(a) * r1} y1={by - 30 + Math.sin(a) * r1} x2={Math.cos(a) * r2} y2={by - 30 + Math.sin(a) * r2} stroke="#ffc52e" strokeWidth={12} strokeLinecap="round" />; })}
        {glow > 0 && <circle cx={0} cy={by - 30} r={95} fill="#ffd84a" opacity={0.25 * glow} />}
        <rect x={-34} y={by + 18} width={68} height={44} rx={10} fill="#2f3d63" stroke={OUT} strokeWidth={7} />
        <circle cx={0} cy={by - 32} r={62} fill={bulb ? '#ffd23a' : '#b9b39a'} stroke={OUT} strokeWidth={8} />
        <path d={`M -16 ${by + 14} L -16 ${by - 30} M 16 ${by + 14} L 16 ${by - 30}`} stroke={bulb ? '#fff4c2' : '#d9d4bd'} strokeWidth={7} strokeLinecap="round" />
        <ellipse cx={-22} cy={by - 58} rx={13} ry={20} fill="#fff" opacity={bulb ? 0.7 : 0.3} />
      </g>
      {crown > 0 && <g transform={`translate(110 ${ys[3] - 50}) rotate(18) scale(${crown * 1.5})`}><path d="M -60 0 L -60 -60 L -30 -30 L 0 -75 L 30 -30 L 60 -60 L 60 0 Z" fill="#ffd23f" stroke={OUT} strokeWidth={7} strokeLinejoin="round" /></g>}
    </g>
  );
};

// ---- overlay moments (t = seconds since the moment started, d = its length) ----
export type MomentKind = 'pop' | 'peek' | 'shake' | 'wave';
export type Prop = 'caliper' | 'jar' | 'bubbles' | 'crown' | 'none';
const flickOn = (t: number, a: number) => (t < a ? 0 : t < a + 0.55 ? [1, 0, 1, 1, 0, 0, 1, 0, 1][Math.floor((t - a) * 16) % 9] : 1);

export const StacksMoment: React.FC<{ t: number; d: number; fps: number; kind: MomentKind; prop?: Prop; x?: number; y?: number; s?: number }> = ({ t, d, fps, kind, prop = 'none', x = 1730, y = 1075, s = 0.55 }) => {
  if (t < 0 || t > d) return null;
  const f = t * fps;
  const out = interpolate(t, [d - 0.45, d], [0, 1], CL); // slide away at the end
  let body: React.ReactNode; let dy = 0; let rot = 0;
  const wave = t > 1.0 ? Math.sin((t - 1.0) * 9) * 22 * Math.max(0, 1 - (t - 1.0) / 2.4) : 0;
  const blink = t > 2.2 && t < 2.32;
  if (kind === 'pop') {
    const st = 0.7;
    const lay = [0, 1, 2, 3].map((i) => spring({ frame: f - st * fps - (3 - i) * 2.5, fps, config: { damping: 9, stiffness: 120, mass: 0.7 } }));
    const drop = spring({ frame: f, fps, config: { damping: 11, stiffness: 140 } });
    const lidT = Math.max(0, t - st);
    const bx = 0, byTop = -120 - (1 - drop) * 900;
    const lift = lay.map((k) => -380 + 410 * k);
    body = <g>
      <defs><clipPath id="stk-box"><rect x={-600} y={-2000} width={1200} height={2000 + byTop + 300} /></clipPath></defs>
      <rect x={bx - 260} y={byTop - 20} width={520} height={60} fill="#a31f2a" stroke={OUT} strokeWidth={8} />
      {t >= st && <g clipPath="url(#stk-box)"><StacksFig lift={lift} bulb={flickOn(t, st + 0.9)} glow={interpolate(t, [st + 1.45, st + 1.8], [0, 1], CL)} wave={wave} arm={interpolate(t, [st + 1.0, st + 1.3], [0, 1], CL)} face={interpolate(lay[1], [0.55, 0.85], [0, 1], CL)} blink={blink} /></g>}
      <rect x={bx - 260} y={byTop} width={520} height={300} rx={10} fill="#d92f3c" stroke={OUT} strokeWidth={8} />
      <rect x={bx - 35} y={byTop} width={70} height={300} fill="#ffc52e" stroke={OUT} strokeWidth={6} />
      <g transform={t < st ? `translate(0 ${byTop - 90})` : `translate(${lidT * 900} ${byTop - 90 - lidT * 1400 + 1300 * lidT * lidT}) rotate(${lidT * 260})`}>
        <rect x={-280} y={0} width={560} height={90} rx={12} fill="#e8414c" stroke={OUT} strokeWidth={8} />
        <rect x={-35} y={0} width={70} height={90} fill="#ffc52e" stroke={OUT} strokeWidth={6} />
        <path d="M 0 0 C -80 -90 -140 -40 -60 0 M 0 0 C 80 -90 140 -40 60 0" fill="none" stroke="#ffc52e" strokeWidth={22} strokeLinecap="round" />
      </g>
    </g>;
    dy = -170 + out * 1400;
  } else {
    // peek: rise from below the frame edge, bulb lights, react, sink back
    const up = spring({ frame: f, fps, config: { damping: 12, stiffness: 120 } });
    dy = (1 - up) * 520 + out * 600;
    if (kind === 'shake') rot = t > 0.6 ? Math.sin((t - 0.6) * 14) * 9 * Math.max(0, 1 - (t - 0.6) / 2) : 0;
    const crownK = prop === 'crown' ? spring({ frame: f - 0.9 * fps, fps, config: { damping: 8 } }) : 0;
    body = <g>
      {prop === 'jar' && <g opacity={0.95}><rect x={-250} y={-520} width={500} height={540} rx={50} fill="rgba(180,220,255,0.18)" stroke="#d7ecff" strokeWidth={10} /><rect x={-262} y={-560} width={524} height={60} rx={20} fill="#ff9f43" stroke={OUT} strokeWidth={8} /></g>}
      <StacksFig bulb={flickOn(t, 0.5)} glow={interpolate(t, [1.05, 1.4], [0, 1], CL)} wave={kind === 'wave' || prop === 'none' ? wave : 0} arm={1} blink={blink} crown={crownK} />
      {prop === 'caliper' && <g transform="translate(-360 -260) scale(1.3)">
        <path d="M -30 -180 L -150 -180 L -150 -160 L -30 -140 Z" fill="#c9ced8" stroke={OUT} strokeWidth={6} />
        <path d="M 10 -180 L 55 -180 L 55 -170 L 10 -160 Z" fill="#c9ced8" stroke={OUT} strokeWidth={6} />
        <path d="M -90 -60 L -150 -60 L -150 -42 L -90 -30 Z" fill="#2b3444" stroke={OUT} strokeWidth={6} />
        <path d="M 60 -60 L 95 -60 L 95 -50 L 60 -44 Z" fill="#2b3444" stroke={OUT} strokeWidth={6} />
        <rect x={-30} y={-180} width={40} height={360} rx={8} fill="#c9ced8" stroke={OUT} strokeWidth={7} />
        <rect x={-90} y={-60} width={150} height={120} rx={14} fill="#2b3444" stroke={OUT} strokeWidth={7} />
        <rect x={-75} y={-40} width={120} height={50} rx={6} fill="#bfe3c4" />
        <text x={-15} y={-4} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill="#1d2433">{t > 1.3 ? '62.40' : '0.00'}</text>
      </g>}
      {prop === 'bubbles' && [0, 1, 2, 3, 4, 5, 6].map((i) => { const p = ((t * 0.6 + i / 7) % 1); return <circle key={i} cx={-240 + (i * 97) % 480} cy={-60 - p * 560} r={18 + (i % 3) * 10} fill="rgba(255,255,255,0.2)" stroke="#e6f6ff" strokeWidth={5} opacity={1 - p} />; })}
      {prop === 'jar' && <rect x={-250} y={-520} width={500} height={540} rx={50} fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={4} />}
    </g>;
  }
  return <g transform={`translate(${x} ${y + dy * s}) scale(${s}) rotate(${rot} 0 -200)`}>{body}</g>;
};
