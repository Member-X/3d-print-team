// The Witness Table: 2D flat-animation SAMPLE (Ep1 shots 1-3, ~19 s). Asked for 2026-12-05 to compare with the illustrated-stills style.
// Characters are plain SVG; mouths follow the voice loudness (amp.ts, 30 fps) while that speaker's line plays.
import React from 'react';
import { AbsoluteFill, Audio, interpolate, Easing, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { AMP } from './amp';

const FPS = 30;
const LINES = [
  { who: 'NIA', s: 0.3, e: 5.22, text: "The woman I'd been dating for six months walked into court and swore she'd never met me." },
  { who: 'LAWYER', s: 6.37, e: 10.89, text: 'Ms. Calder, before this lawsuit, had you ever met Nia Brooks?' },
  { who: 'JUNE', s: 11.24, e: 13.06, text: 'No. Never.' },
  { who: 'NIA', s: 14.21, e: 18.73, text: "Six months of Sunday mornings in my booth. She didn't look at me once." },
];
export const SAMPLE_SECONDS = 19.6;

const C = {
  wall: '#3b2a24', wall2: '#4a352c', wood: '#6b4127', woodDark: '#4e2e1b', woodLight: '#8a5a37',
  junSkin: '#c98d6b', junHair: '#1f1714', junTop: '#e8e1d6', junBlazer: '#2f3a4a',
  niaSkin: '#7a4a32', niaHair: '#16100d', niaTop: '#b5472f',
  mic: '#1a1a1a', ink: '#141010',
};

const amp = (f: number) => AMP[Math.max(0, Math.min(AMP.length - 1, f))] ?? 0;
const speaking = (who: string, t: number) => LINES.some((l) => l.who === who && t >= l.s && t <= l.e);
const blink = (f: number, seed: number) => { const p = (f + seed * 37) % 110; return p < 4 ? 0.12 : 1; };

const Mouth: React.FC<{ open: number; x: number; y: number; w: number }> = ({ open, x, y, w }) => (
  open < 0.08
    ? <path d={`M${x - w / 2} ${y} Q${x} ${y + 4} ${x + w / 2} ${y}`} stroke="#5a2a22" strokeWidth={5} fill="none" strokeLinecap="round" />
    : <ellipse cx={x} cy={y + 4} rx={w / 2 * (0.75 + open * 0.25)} ry={4 + open * 16} fill="#4a1c18" />
);

// June, seated at the witness table, eyes down. Head at local (0,0).
const June: React.FC<{ f: number; talk: number; lookUp: number }> = ({ f, talk, lookUp }) => {
  const b = blink(f, 1); const breathe = Math.sin(f / 22) * 3;
  const eyeY = 8 + (1 - lookUp) * 8;
  return (
    <g transform={`translate(0 ${breathe})`}>
      <path d="M-230 520 Q-220 240 0 230 Q220 240 230 520 Z" fill={C.junBlazer} />
      <path d="M-60 240 L0 360 L60 240 Z" fill={C.junTop} />
      <rect x={-38} y={130} width={76} height={120} rx={30} fill={C.junSkin} />
      <path d="M-150 30 Q-160 -170 0 -175 Q160 -170 150 30 L150 150 Q120 170 105 120 L-105 120 Q-120 170 -150 150 Z" fill={C.junHair} />
      <ellipse cx={0} cy={10} rx={115} ry={140} fill={C.junSkin} />
      <path d="M-118 -30 Q-60 -150 60 -120 Q120 -100 120 -20 Q90 -90 -10 -95 Q-80 -90 -118 -30 Z" fill={C.junHair} />
      <path d={`M-70 ${-30 + eyeY * 0.3} q25 -8 48 2`} stroke={C.junHair} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M22 ${-28 + eyeY * 0.3} q25 -10 48 0`} stroke={C.junHair} strokeWidth={7} fill="none" strokeLinecap="round" />
      <ellipse cx={-46} cy={eyeY} rx={16} ry={11 * b} fill="#fff" /><ellipse cx={46} cy={eyeY} rx={16} ry={11 * b} fill="#fff" />
      {b > 0.5 && <><circle cx={-44} cy={eyeY + 4 - lookUp * 3} r={8} fill={C.ink} /><circle cx={44} cy={eyeY + 4 - lookUp * 3} r={8} fill={C.ink} /></>}
      <path d="M0 20 q-8 28 6 36" stroke="#a46a4e" strokeWidth={4} fill="none" />
      <Mouth open={talk} x={0} y={88} w={52} />
    </g>
  );
};

// Nia, three-quarter view at the plaintiff's table, very still.
const Nia: React.FC<{ f: number; glance: number }> = ({ f, glance }) => {
  const b = blink(f, 3); const breathe = Math.sin(f / 26) * 2.5; const px = glance * 10;
  return (
    <g transform={`translate(0 ${breathe})`}>
      <path d="M-250 560 Q-240 250 0 240 Q240 250 250 560 Z" fill={C.niaTop} />
      <rect x={-40} y={130} width={80} height={130} rx={30} fill={C.niaSkin} />
      <circle cx={0} cy={-170} r={92} fill={C.niaHair} />
      <ellipse cx={0} cy={10} rx={118} ry={145} fill={C.niaSkin} />
      <path d="M-125 10 Q-140 -150 0 -150 Q140 -150 125 10 Q110 -80 0 -95 Q-110 -80 -125 10 Z" fill={C.niaHair} />
      <circle cx={-122} cy={40} r={10} fill="#d8b04a" /><circle cx={122} cy={40} r={10} fill="#d8b04a" />
      <path d="M-74 -32 q26 -6 50 4" stroke={C.niaHair} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M24 -28 q26 -10 50 -4" stroke={C.niaHair} strokeWidth={8} fill="none" strokeLinecap="round" />
      <ellipse cx={-48} cy={6} rx={17} ry={11 * b} fill="#fff" /><ellipse cx={48} cy={6} rx={17} ry={11 * b} fill="#fff" />
      {b > 0.5 && <><circle cx={-48 + px} cy={6} r={8.5} fill={C.ink} /><circle cx={48 + px} cy={6} r={8.5} fill={C.ink} /></>}
      <path d="M0 18 q-10 30 8 38" stroke="#5c3624" strokeWidth={4} fill="none" />
      <path d="M-26 92 Q0 86 26 92" stroke="#4a1f18" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};

const Courtroom: React.FC = () => (
  <>
    <rect width={1080} height={1920} fill={C.wall} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 210} y={180} width={170} height={760} rx={8} fill={C.wall2} />)}
    <circle cx={540} cy={330} r={95} fill="#b08a3c" /><circle cx={540} cy={330} r={75} fill="#8c6a2a" />
    <rect x={0} y={1180} width={1080} height={740} fill={C.woodDark} />
  </>
);

const WitnessStand: React.FC = () => (
  <>
    <rect x={120} y={1180} width={840} height={70} fill={C.woodLight} />
    <rect x={150} y={1250} width={780} height={670} fill={C.wood} />
    {[0, 1, 2].map((i) => <rect key={i} x={190 + i * 250} y={1300} width={200} height={560} rx={6} fill={C.woodDark} opacity={0.55} />)}
  </>
);

const Mic: React.FC<{ scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <rect x={-60} y={0} width={120} height={26} rx={10} fill={C.mic} />
    <path d="M0 0 C 0 -120 40 -200 70 -260" stroke={C.mic} strokeWidth={12} fill="none" />
    <rect x={40} y={-330} width={60} height={95} rx={28} fill="#2a2a2a" transform="rotate(25 70 -280)" />
  </g>
);

const Caption: React.FC<{ t: number }> = ({ t }) => {
  const l = LINES.find((x) => t >= x.s - 0.05 && t <= x.e + 0.3);
  if (!l) return null;
  return (
    <div style={{ position: 'absolute', bottom: 260, left: 70, right: 70, textAlign: 'center' }}>
      {l.who !== 'NIA' && <div style={{ color: '#e9c46a', fontSize: 30, letterSpacing: 6, marginBottom: 10, fontFamily: 'Arial' }}>{l.who}</div>}
      <span style={{ color: '#fff', fontSize: 52, fontWeight: 800, lineHeight: 1.25, fontFamily: 'Arial', textShadow: '0 4px 14px #000, 0 0 4px #000' }}>{l.text}</span>
    </div>
  );
};

const Shot1: React.FC<{ f: number }> = ({ f }) => {
  const z = interpolate(f, [0, 180], [1, 1.12], { easing: Easing.inOut(Easing.sin) });
  const title = interpolate(f, [8, 22, 120, 140], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: '50% 45%' }}>
      <svg width={1080} height={1920}>
        <Courtroom />
        <g transform="translate(540 830)"><June f={f} talk={0} lookUp={0} /></g>
        <WitnessStand />
        <g transform="translate(300 1180) scale(1.1)"><Mic /></g>
      </svg>
      <div style={{ position: 'absolute', top: 210, width: '100%', textAlign: 'center', opacity: title, fontFamily: 'Arial' }}>
        <div style={{ color: '#fff', fontSize: 92, fontWeight: 900, letterSpacing: 4, textShadow: '0 6px 20px #000' }}>THE WITNESS TABLE</div>
        <div style={{ color: '#e9c46a', fontSize: 34, letterSpacing: 6, marginTop: 14 }}>EPISODE 1 · A STRANGER UNDER OATH</div>
      </div>
    </AbsoluteFill>
  );
};

const Shot2: React.FC<{ f: number; t0: number }> = ({ f, t0 }) => {
  const t = t0 + f / FPS; const g = Math.round(t * FPS);
  const talk = speaking('JUNE', t) ? amp(g) : 0;
  const lookUp = interpolate(t, [11.0, 11.3, 13.2, 13.6], [0, 0.6, 0.6, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pan = interpolate(f, [0, 8 * FPS], [0, -40]);
  const lawyerNod = speaking('LAWYER', t) ? Math.sin(f / 5) * 3 : 0;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <g transform={`translate(${pan} 0)`}>
          <Courtroom />
          <g transform="translate(640 860) scale(1.25)"><June f={g} talk={talk} lookUp={lookUp} /></g>
          <rect x={60} y={1380} width={1100} height={60} fill={C.woodLight} />
          <rect x={90} y={1440} width={1040} height={480} fill={C.wood} />
          <g transform="translate(380 1380)"><Mic scale={0.95} /></g>
        </g>
        {/* lawyer: back of head + shoulder, foreground left */}
        <g transform={`translate(70 ${1260 + lawyerNod})`}>
          <path d="M-260 700 Q-240 300 20 270 Q300 290 330 700 Z" fill="#232831" />
          <ellipse cx={30} cy={120} rx={150} ry={175} fill="#7d5a44" />
          <path d="M-120 120 Q-140 -60 30 -60 Q200 -60 180 120 Q150 0 30 -10 Q-90 0 -120 120 Z" fill="#3d2f2a" />
          <path d="M-120 110 Q-110 260 30 290 Q170 260 180 110 Q160 220 30 230 Q-100 220 -120 110 Z" fill="#3d2f2a" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const Shot3: React.FC<{ f: number; t0: number }> = ({ f, t0 }) => {
  const t = t0 + f / FPS; const g = Math.round(t * FPS);
  const z = interpolate(f, [0, 5.5 * FPS], [1.0, 1.08]);
  const glance = interpolate(t, [16.2, 16.6, 17.6, 18.0], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <svg width={1080} height={1920}>
        <Courtroom />
        {/* June far away, soft, turned aside */}
        <g transform="translate(860 720) scale(0.45)" opacity={0.55} style={{ filter: 'blur(6px)' }}><June f={g} talk={0} lookUp={0} /></g>
        <g transform="translate(470 980) scale(1.45)"><Nia f={g} glance={glance} /></g>
        <rect x={0} y={1560} width={1080} height={360} fill={C.woodLight} />
        <rect x={180} y={1600} width={300} height={22} rx={4} fill="#efe8da" transform="rotate(-4 330 1610)" />
        <g transform="translate(820 1600)"><path d="M-40 0 L40 0 L32 -90 L-32 -90 Z" fill="#e8e1d6" /><ellipse cx={0} cy={-90} rx={32} ry={9} fill="#5b3a26" /></g>
      </svg>
    </AbsoluteFill>
  );
};

export const WitnessSample2D: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const S2 = Math.round(6.0 * FPS), S3 = Math.round(13.8 * FPS);
  const fade = interpolate(f, [0, 10, SAMPLE_SECONDS * FPS - 15, SAMPLE_SECONDS * FPS], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#000', opacity: fade }}>
      <Audio src={staticFile('witness/ep01-voice.wav')} />
      <Sequence durationInFrames={S2}><Shot1 f={f} /></Sequence>
      <Sequence from={S2} durationInFrames={S3 - S2}><Shot2 f={f - S2} t0={6.0} /></Sequence>
      <Sequence from={S3}><Shot3 f={f - S3} t0={13.8} /></Sequence>
      <Caption t={t} />
    </AbsoluteFill>
  );
};
