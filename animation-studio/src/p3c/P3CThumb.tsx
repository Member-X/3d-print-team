// P3CThumb.tsx: thumbnail for the P3C Long (1920x1080). Our own drawings only (no Bambu images in the thumbnail).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';
import { Printer, Tool, Spool } from './pkit';

const big = (color: string, size: number): React.CSSProperties => ({ fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: '14px #0e1a33', paintOrder: 'stroke fill', letterSpacing: 2 });
export const P3CThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <circle cx={1450} cy={560} r={470} fill={C.panel2} />
        <Printer x={1450} by={1040} s={1.05} />
        <path d="M 1060 250 C 1150 250 1180 420 1290 470" fill="none" stroke={C.orange} strokeWidth={16} strokeLinecap="round" />
        <Spool x={1010} y={240} r={90} color={C.orange} />
        <g transform="translate(1180 330)"><circle r={60} fill="#f1c8a0" /><rect x={-20} y={-130} width={40} height={90} rx={18} fill="#f1c8a0" /></g>
        <Tool x={1830} y={880} s={1.6} color={C.yellow} glow={1} />
      </svg>
      <div style={{ position: 'absolute', left: 70, top: 120 }}>
        <div style={big(C.yellow, 200)}>P3C</div>
        <div style={{ ...big('#f5f1e8', 150), marginTop: 20 }}>NO AUTO</div>
        <div style={big('#f5f1e8', 150)}>LOAD?!</div>
        <div style={{ marginTop: 50, display: 'inline-block', background: C.teal, color: '#0e1a33', fontFamily: 'Nunito', fontWeight: 900, fontSize: 58, padding: '18px 40px', borderRadius: 70 }}>10 THINGS BEFORE YOU BUY</div>
      </div>
    </AbsoluteFill>
  );
};
