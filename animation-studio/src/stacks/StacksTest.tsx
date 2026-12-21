// StacksTest.tsx: test clip of the channel avatar "Stacks" popping out of a gift box (idea test for the Christmas buying guide).
// Flat SVG, house motion look (navy bg). 6 s, 1920x1080.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { useFonts } from '../scenes/MotionSample';

export const STACKS_FRAMES = 210;
const OUT = '#1d2433';
const LAYERS = [ // bottom to top
  { c: '#3a9be0', d: '#2a80c4' },
  { c: '#f6a623', d: '#e8921a' },
  { c: '#a97bd0', d: '#9364bd' },
  { c: '#f45a52', d: '#df4038' },
];

const Stacks: React.FC<{ f: number; fps: number; start: number }> = ({ f, fps, start }) => {
  // each layer springs up with a little lag, so the stack stretches then settles
  const lay = LAYERS.map((_, i) => spring({ frame: f - start - (3 - i) * 2.5, fps, config: { damping: 9, stiffness: 120, mass: 0.7 } }));
  const base = spring({ frame: f - start, fps, config: { damping: 10, stiffness: 110 } });
  const rise = 410;
  const squash = 1 + 0.12 * Math.sin(Math.min(1, Math.max(0, (f - start - 14) / 16)) * Math.PI) * -1; // landing squash
  const sx = 2 - squash;
  const ys = LAYERS.map((_, i) => 1000 - i * 88 - rise * lay[i]); // ends with the blue layer at the box rim
  const faceY = (ys[1] + ys[2]) / 2 + 6;
  // bulb: flickers, then glows
  const t = (f - start) / fps;
  const flick = t < 0.9 ? 0 : t < 1.45 ? ([1, 0, 1, 1, 0, 0, 1, 0, 1][Math.floor((t - 0.9) * 16) % 9]) : 1;
  const glow = interpolate(t, [1.45, 1.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // wave
  const wave = t > 2.0 ? Math.sin((t - 2.0) * 9) * 22 * Math.max(0, 1 - (t - 2.0) / 2.6) : 0;
  const armIn = interpolate(t, [1.0, 1.3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  // blink once
  const blink = t > 2.9 && t < 3.02 ? 0.12 : 1;
  const bulbY = ys[3] - 70;
  const cx = 960;
  return (
    <g transform={`translate(${cx} ${ys[0] + 60}) scale(${sx} ${squash}) translate(${-cx} ${-(ys[0] + 60)})`} opacity={base > 0.02 ? 1 : 0}>
      {/* arm (behind body) */}
      <g transform={`rotate(${-35 + wave - (1 - armIn) * 60} ${cx - 175} ${faceY + 40})`} opacity={armIn}>
        <rect x={cx - 192} y={faceY - 110} width={34} height={150} rx={17} fill="#5cc25a" stroke={OUT} strokeWidth={7} />
        <circle cx={cx - 175} cy={faceY - 30} r={17} fill="#4caf4a" stroke={OUT} strokeWidth={6} />
      </g>
      {LAYERS.map((L, i) => (
        <g key={i}>
          <ellipse cx={cx} cy={ys[i] + 14} rx={205} ry={70} fill={L.d} stroke={OUT} strokeWidth={8} />
          <ellipse cx={cx} cy={ys[i]} rx={205} ry={64} fill={L.c} stroke={OUT} strokeWidth={8} />
        </g>
      ))}
      {/* face (fades in once the orange layer is up, so it never floats in a gap) */}
      <g opacity={interpolate(lay[1], [0.55, 0.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}>
        <ellipse cx={cx - 120} cy={faceY + 52} rx={26} ry={15} fill="#ff7b86" opacity={0.7} />
        <ellipse cx={cx + 120} cy={faceY + 52} rx={26} ry={15} fill="#ff7b86" opacity={0.7} />
        {[-72, 72].map((dx) => (
          <g key={dx}>
            <circle cx={cx + dx} cy={faceY} r={56} fill="#ffffff" stroke={OUT} strokeWidth={8} />
            <ellipse cx={cx + dx} cy={faceY} rx={30} ry={33 * blink} fill={OUT} />
            {blink === 1 && <><circle cx={cx + dx + 10} cy={faceY - 12} r={10} fill="#fff" /><circle cx={cx + dx - 11} cy={faceY + 13} r={5} fill="#fff" /></>}
          </g>
        ))}
        <line x1={cx - 16} y1={faceY - 6} x2={cx + 16} y2={faceY - 6} stroke={OUT} strokeWidth={8} />
        <ellipse cx={cx} cy={faceY + 66} rx={17} ry={22} fill="#e8363a" stroke={OUT} strokeWidth={7} />
      </g>
      {/* bulb */}
      <g>
        {glow > 0 && [0, 1, 2, 3, 4].map((k) => {
          const a = (-150 + k * 30) * Math.PI / 180, r1 = 110, r2 = 110 + 40 * glow;
          return <line key={k} x1={cx + Math.cos(a) * r1} y1={bulbY - 30 + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={bulbY - 30 + Math.sin(a) * r2} stroke="#ffc52e" strokeWidth={12} strokeLinecap="round" />;
        })}
        {glow > 0 && <circle cx={cx} cy={bulbY - 30} r={95} fill="#ffd84a" opacity={0.25 * glow} />}
        <rect x={cx - 34} y={bulbY + 18} width={68} height={44} rx={10} fill="#2f3d63" stroke={OUT} strokeWidth={7} />
        <circle cx={cx} cy={bulbY - 32} r={62} fill={flick ? '#ffd23a' : '#b9b39a'} stroke={OUT} strokeWidth={8} />
        <path d={`M ${cx - 16} ${bulbY + 14} L ${cx - 16} ${bulbY - 30} M ${cx + 16} ${bulbY + 14} L ${cx + 16} ${bulbY - 30}`} stroke={flick ? '#fff4c2' : '#d9d4bd'} strokeWidth={7} strokeLinecap="round" />
        <ellipse cx={cx - 22} cy={bulbY - 58} rx={13} ry={20} fill="#fff" opacity={flick ? 0.7 : 0.3} />
      </g>
    </g>
  );
};

export const StacksTest: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drop = spring({ frame: f - 4, fps, config: { damping: 11, stiffness: 140 } });
  const shake = f > 22 && f < 40 ? Math.sin(f * 2.4) * 6 : 0;
  const lidT = Math.max(0, f - 40) / fps;
  const lidX = lidT * 900, lidY = -lidT * 1400 + 0.5 * 2600 * lidT * lidT, lidR = lidT * 260;
  const boxY = 640 + (1 - drop) * -900;
  const title = spring({ frame: f - 112, fps, config: { damping: 12 } });
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 45%, #243052 0%, #141a2e 75%)' }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {/* snow dots */}
        {Array.from({ length: 40 }).map((_, i) => {
          const x = (i * 197) % 1920, y = ((i * 131) + f * (1.5 + (i % 3))) % 1080;
          return <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#fff" opacity={0.18} />;
        })}
        <ellipse cx={960} cy={1000} rx={340} ry={34} fill="#000" opacity={0.25 * drop} />
        <g transform={`translate(${shake} 0)`}>
          {/* box back */}
          <rect x={700} y={boxY - 20} width={520} height={60} fill="#a31f2a" stroke={OUT} strokeWidth={8} />
          <defs><clipPath id="inbox"><rect x={0} y={0} width={1920} height={boxY + 300} /></clipPath></defs>{f >= 40 && <g clipPath="url(#inbox)"><Stacks f={f} fps={fps} start={40} /></g>}
          {/* box front */}
          <rect x={700} y={boxY} width={520} height={360} rx={10} fill="#d92f3c" stroke={OUT} strokeWidth={8} />
          <rect x={925} y={boxY} width={70} height={360} fill="#ffc52e" stroke={OUT} strokeWidth={6} />
          {/* lid: on the box until frame 40, then flies off */}
          <g transform={f < 40 ? `translate(0 ${boxY - 90})` : `translate(${lidX} ${boxY - 90 + lidY}) rotate(${lidR} 960 50)`}>
            <rect x={680} y={0} width={560} height={90} rx={12} fill="#e8414c" stroke={OUT} strokeWidth={8} />
            <rect x={925} y={0} width={70} height={90} fill="#ffc52e" stroke={OUT} strokeWidth={6} />
            <path d="M 960 0 C 880 -90 820 -40 900 0 M 960 0 C 1040 -90 1100 -40 1020 0" fill="none" stroke="#ffc52e" strokeWidth={22} strokeLinecap="round" />
          </g>
        </g>
      </svg>
      <div style={{ position: 'absolute', left: 1290, top: 300, transform: `scale(${title})`, transformOrigin: 'left center', fontFamily: 'Nunito', fontWeight: 900, color: '#fff', fontSize: 92, lineHeight: 1.05 }}>
        MEET<br /><span style={{ color: '#ffc52e' }}>STACKS</span>
      </div>
    </AbsoluteFill>
  );
};
