// The Witness Table: style test stills (2026-12-05). Same moment, June says "No. Never." at the witness table.
// style 'noir' = graphic-novel noir (ink shadows, halftone, 2-3 colours); 'painterly' = painted background (ComfyUI) + cel-shaded character.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

type P = { style: 'noir' | 'painterly' };

const Caption: React.FC<{ noir: boolean }> = ({ noir }) => (
  <div style={{ position: 'absolute', bottom: 250, left: 70, right: 70, textAlign: 'center', fontFamily: 'Arial' }}>
    <div style={{ color: noir ? '#d9a441' : '#f2d38a', fontSize: 30, letterSpacing: 6, marginBottom: 10 }}>JUNE</div>
    <span style={{ color: '#fff', fontSize: 56, fontWeight: 800, textShadow: '0 4px 14px #000, 0 0 4px #000' }}>No. Never.</span>
  </div>
);

// ---------- NOIR ----------
const Noir: React.FC = () => {
  const INK = '#0b0b0d', PAPER = '#e9e2d3', COLD = '#3c5566', AMBER = '#d9a441';
  return (
    <AbsoluteFill style={{ background: INK }}>
      <svg width={1080} height={1920}>
        <defs>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx="7" cy="7" r="3.2" fill={INK} />
          </pattern>
          <pattern id="dotsFine" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <circle cx="4.5" cy="4.5" r="1.8" fill={INK} />
          </pattern>
          <clipPath id="face"><ellipse cx="0" cy="10" rx="112" ry="140" /></clipPath>
        </defs>
        {/* wall: cold blue with blind-slat light */}
        <rect width={1080} height={1300} fill={COLD} />
        {Array.from({ length: 9 }).map((_, i) => (
          <polygon key={i} points={`${-200 + i * 0},${150 + i * 95} 1300,${-150 + i * 95} 1300,${-110 + i * 95} -200,${190 + i * 95}`} fill={PAPER} opacity={0.18} />
        ))}
        <rect width={1080} height={1300} fill="url(#dotsFine)" opacity={0.35} />
        {/* big shadow from the right */}
        <polygon points="640,0 1080,0 1080,1300 860,1300" fill={INK} opacity={0.85} />
        {/* June */}
        <g transform="translate(540 840) scale(1.5)">
          <path d="M-235 520 Q-220 240 0 230 Q220 240 235 520 Z" fill={INK} />
          <path d="M-235 520 Q-220 240 0 230 L0 520 Z" fill={COLD} />
          <path d="M-60 240 L0 360 L60 240 Z" fill={PAPER} />
          <rect x={-38} y={130} width={76} height={120} rx={30} fill={PAPER} />
          <rect x={0} y={130} width={38} height={120} fill={INK} />
          <path d="M-150 30 Q-160 -175 0 -180 Q160 -175 150 30 L150 160 Q118 175 104 120 L-104 120 Q-118 175 -150 160 Z" fill={INK} />
          <g clipPath="url(#face)">
            <rect x={-130} y={-140} width={260} height={300} fill={PAPER} />
            {/* hard shadow: right half + under brow */}
            <path d="M8 -140 Q-10 10 20 160 L140 160 L140 -140 Z" fill={INK} />
            <path d="M-120 -140 Q-40 -150 8 -140 L8 -30 Q-60 -45 -120 -30 Z" fill="url(#dots)" />
            <path d="M-120 60 Q-60 120 8 120 L8 160 L-120 160 Z" fill="url(#dots)" />
          </g>
          <ellipse cx="0" cy="10" rx="112" ry="140" fill="none" stroke={INK} strokeWidth={7} />
          <path d="M-118 -30 Q-60 -155 60 -125 Q125 -100 122 -15 Q90 -95 -10 -100 Q-80 -95 -118 -30 Z" fill={INK} />
          <path d="M-74 -26 q26 -12 52 -2" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
          {/* eyes looking down-left, avoiding */}
          <path d="M-72 14 q24 -14 50 0" stroke={INK} strokeWidth={7} fill="none" />
          <path d="M-70 16 q24 10 46 0" stroke={INK} strokeWidth={4} fill="none" />
          <circle cx={-56} cy={18} r={7} fill={INK} />
          <path d="M28 14 q24 -14 48 0 q-24 12 -48 0 Z" fill="none" stroke={PAPER} strokeWidth={4} />
          <circle cx={42} cy={17} r={6} fill={PAPER} />
          <path d="M-4 30 q-10 26 4 34" stroke={INK} strokeWidth={5} fill="none" />
          <ellipse cx={-6} cy={96} rx={18} ry={13} fill={INK} />
          <path d="M-30 92 Q-6 84 18 92" stroke={INK} strokeWidth={5} fill="none" />
        </g>
        {/* witness table + mic in amber, the only warm colour */}
        <rect x={0} y={1300} width={1080} height={620} fill={INK} />
        <rect x={60} y={1300} width={960} height={50} fill={AMBER} />
        <rect x={60} y={1350} width={960} height={570} fill="url(#dots)" opacity={0.9} />
        <g transform="translate(190 1300)">
          <rect x={-60} y={-10} width={120} height={24} rx={8} fill={INK} stroke={AMBER} strokeWidth={4} />
          <path d="M0 -10 C 0 -120 40 -200 70 -250" stroke={INK} strokeWidth={14} fill="none" />
          <path d="M0 -10 C 0 -120 40 -200 70 -250" stroke={AMBER} strokeWidth={3} fill="none" />
          <rect x={40} y={-320} width={60} height={95} rx={28} fill={INK} stroke={AMBER} strokeWidth={4} transform="rotate(25 70 -270)" />
        </g>
        {/* panel border */}
        <rect x={18} y={18} width={1044} height={1884} fill="none" stroke={PAPER} strokeWidth={6} />
      </svg>
      <div style={{ position: 'absolute', top: 120, left: 60, background: PAPER, color: INK, padding: '14px 24px', fontFamily: 'Arial', fontWeight: 900, fontSize: 30, letterSpacing: 3, border: `5px solid ${INK}`, transform: 'rotate(-1.5deg)' }}>
        COUNTY COURTHOUSE · 10:42 AM
      </div>
      <Caption noir />
    </AbsoluteFill>
  );
};

// ---------- PAINTERLY ----------
const Painterly: React.FC = () => {
  const SKIN = '#e2b08f', SKIN_SH = '#b97d62', HAIR = '#2a1d1a', HAIR_HI = '#6b4a3c', BLAZER = '#2f3c52', BLAZER_SH = '#1f2838', TOP = '#f3ece0', LIGHT = '#ffd9a0';
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {/* background pushed in on the witness stand, soft focus */}
      <Img src={staticFile('witness/painterly-bg.png')} style={{ position: 'absolute', width: 2000, left: -720, top: -330, filter: 'blur(3px) saturate(1.05)' }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(20,10,5,0.55) 100%)' }} />
      <svg width={1080} height={1920} style={{ position: 'absolute', top: 0, left: 0 }}>
        <defs>
          <linearGradient id="rim" x1="0" x2="1"><stop offset="0" stopColor={LIGHT} stopOpacity={0.9} /><stop offset="0.25" stopColor={LIGHT} stopOpacity={0} /></linearGradient>
          <radialGradient id="blush"><stop offset="0" stopColor="#e88a7a" stopOpacity={0.55} /><stop offset="1" stopColor="#e88a7a" stopOpacity={0} /></radialGradient>
          <clipPath id="pface"><path d="M-112 -20 Q-115 120 0 158 Q115 120 112 -20 Q110 -140 0 -142 Q-110 -140 -112 -20 Z" /></clipPath>
        </defs>
        <g transform="translate(540 900) scale(1.55)">
          {/* body */}
          <path d="M-240 540 Q-225 245 0 232 Q225 245 240 540 Z" fill={BLAZER} />
          <path d="M40 240 Q225 245 240 540 L80 540 Z" fill={BLAZER_SH} />
          <path d="M-240 540 Q-225 245 -120 236 L-200 540 Z" fill="url(#rim)" opacity={0.6} />
          <path d="M-62 238 L0 370 L62 238 Z" fill={TOP} />
          <path d="M-36 120 L-36 250 Q0 275 36 250 L36 120 Z" fill={SKIN} />
          <path d="M5 120 L36 120 L36 250 Q20 262 5 262 Z" fill={SKIN_SH} />
          {/* back hair */}
          <path d="M-150 20 Q-170 -185 0 -190 Q170 -185 150 20 L158 175 Q125 195 100 135 L-100 135 Q-125 195 -158 175 Z" fill={HAIR} />
          {/* face with cel shadow */}
          <g clipPath="url(#pface)">
            <rect x={-130} y={-150} width={260} height={320} fill={SKIN} />
            <path d="M30 -150 Q0 20 40 170 L140 170 L140 -150 Z" fill={SKIN_SH} />
            <ellipse cx={-62} cy={60} rx={38} ry={22} fill="url(#blush)" />
            <ellipse cx={62} cy={60} rx={34} ry={20} fill="url(#blush)" />
          </g>
          {/* fringe with highlight strands */}
          <path d="M-122 -10 Q-118 -150 0 -150 Q120 -150 124 -10 Q104 -80 50 -100 Q60 -60 20 -40 Q30 -90 -20 -104 Q-30 -50 -80 -40 Q-60 -80 -70 -95 Q-110 -70 -122 -10 Z" fill={HAIR} />
          <path d="M-90 -120 Q-40 -150 30 -138" stroke={HAIR_HI} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M-60 -108 Q-20 -128 20 -124" stroke={HAIR_HI} strokeWidth={4} fill="none" strokeLinecap="round" />
          {/* brows: worried */}
          <path d="M-82 -26 Q-56 -40 -26 -30" stroke={HAIR} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M26 -30 Q56 -40 82 -26" stroke={HAIR} strokeWidth={7} fill="none" strokeLinecap="round" />
          {/* big anime eyes, glancing up and aside */}
          {[-54, 54].map((x) => (
            <g key={x}>
              <path d={`M${x - 30} 6 Q${x} -22 ${x + 30} 6 Q${x} 26 ${x - 30} 6 Z`} fill="#fbf7f2" />
              <ellipse cx={x - 8} cy={2} rx={15} ry={19} fill="#4a2e24" />
              <ellipse cx={x - 8} cy={4} rx={8} ry={11} fill="#160d0a" />
              <circle cx={x - 13} cy={-6} r={5.5} fill="#fff" />
              <circle cx={x - 3} cy={10} r={2.5} fill="#fff" opacity={0.8} />
              <path d={`M${x - 32} 4 Q${x} -26 ${x + 32} 4`} stroke="#1c120e" strokeWidth={5.5} fill="none" strokeLinecap="round" />
            </g>
          ))}
          <path d="M4 30 q-8 26 6 32" stroke={SKIN_SH} strokeWidth={4} fill="none" />
          {/* mouth mid-word */}
          <path d="M-22 96 Q0 88 22 96 Q14 120 0 121 Q-14 120 -22 96 Z" fill="#7a2f2b" />
          <path d="M-12 112 Q0 118 12 112" stroke="#c4605a" strokeWidth={4} fill="none" />
          {/* side hair over shoulders */}
          <path d="M-150 20 Q-160 120 -140 190 Q-120 160 -112 60 Z" fill={HAIR} />
          <path d="M150 20 Q160 120 140 190 Q120 160 112 60 Z" fill={HAIR} />
        </g>
        {/* foreground witness-table edge + mic, warm sun across it */}
        <rect x={0} y={1450} width={1080} height={470} fill="#5a3520" />
        <rect x={0} y={1450} width={1080} height={46} fill="#8b5a36" />
        <polygon points="0,1450 620,1450 380,1920 0,1920" fill={LIGHT} opacity={0.12} />
        <g transform="translate(200 1452)">
          <rect x={-60} y={-12} width={120} height={24} rx={10} fill="#1e1e22" />
          <path d="M0 -12 C 0 -120 40 -200 70 -250" stroke="#1e1e22" strokeWidth={12} fill="none" />
          <rect x={40} y={-320} width={60} height={95} rx={28} fill="#2b2b30" transform="rotate(25 70 -270)" />
          <path d="M52 -300 q10 -14 26 -10" stroke="#ffe3b5" strokeWidth={4} fill="none" opacity={0.7} transform="rotate(25 70 -270)" />
        </g>
      </svg>
      {/* dust motes */}
      {Array.from({ length: 22 }).map((_, i) => (
        <div key={i} style={{ position: 'absolute', left: (i * 137) % 1000 + 20, top: (i * 263) % 1300 + 60, width: 6, height: 6, borderRadius: 3, background: '#fff1d0', opacity: 0.35 + (i % 3) * 0.15, filter: 'blur(1px)' }} />
      ))}
      <Caption noir={false} />
    </AbsoluteFill>
  );
};

export const WitnessStyleStill: React.FC<P> = ({ style }) => (style === 'noir' ? <Noir /> : <Painterly />);
