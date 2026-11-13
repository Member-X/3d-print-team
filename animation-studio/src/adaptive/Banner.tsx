// Banner.tsx — Bluesky profile banner (3000x1000). Avatar overlaps the bottom-left, so text sits right of centre.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, Dome, adaptiveLayers } from './kit';

const Q: React.FC<{ text: string; bg: string; fg?: string }> = ({ text, bg, fg = C.bg }) => (
  <div style={{ background: bg, color: fg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 50, padding: '20px 40px', borderRadius: 70, whiteSpace: 'nowrap' }}>{text}</div>
);

export const BlueskyBanner: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={3000} height={1000} style={{ position: 'absolute', inset: 0 }}>
        {Array.from({ length: 11 }).map((_, j) => Array.from({ length: 32 }).map((__, i) => <circle key={`${i}-${j}`} cx={50 + i * 96} cy={50 + j * 96} r={3} fill={C.dim} opacity={0.5} />))}
        <circle cx={760} cy={640} r={430} fill={C.panel2} />
        <Dome cx={760} by={900} R={400} layers={adaptiveLayers(400, 44, 10)} colored tMin={10} tMax={44} ghost={false} />
      </svg>
      <div style={{ position: 'absolute', left: 1300, top: 190, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 170, color: C.ink, lineHeight: 1 }}>THE LAYERS</div>
      <div style={{ position: 'absolute', left: 1300, top: 370, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 170, color: C.yellow, lineHeight: 1 }}>EXPLAINED</div>
      <div style={{ position: 'absolute', left: 1300, top: 610, display: 'flex', gap: 24 }}>
        <Q text="WHICH ONE?" bg={C.teal} />
        <Q text="WHY DID IT FAIL?" bg={C.orange} />
        <Q text="HOW DOES IT WORK?" bg={C.yellow} />
      </div>
    </AbsoluteFill>
  );
};
