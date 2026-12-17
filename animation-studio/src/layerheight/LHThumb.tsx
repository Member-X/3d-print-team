// LHThumb.tsx — thumbnail for the layer height Long (1920x1080): real sliced dome tops at 0.28 and 0.12, big question.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';
import { DomeSlice } from './lhkit';

const big = (color: string, size: number): React.CSSProperties => ({ fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: '14px #0e1a33', paintOrder: 'stroke fill', letterSpacing: 2 });
export const LHThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <svg x={1000} y={120} width={430} height={860}><rect width={430} height={860} rx={30} fill={C.panel2} /><DomeSlice lh="0.28" cx={10} by={930} s={27} half /></svg>
        <svg x={1460} y={120} width={430} height={860}><rect width={430} height={860} rx={30} fill={C.panel2} /><DomeSlice lh="0.12" cx={10} by={930} s={27} half /></svg>
      </svg>
      <div style={{ position: 'absolute', left: 1000, top: 990, width: 430, textAlign: 'center', ...big(C.orange, 78) }}>0.28</div>
      <div style={{ position: 'absolute', left: 1460, top: 990, width: 430, textAlign: 'center', ...big(C.yellow, 78) }}>0.12</div>
      <div style={{ position: 'absolute', left: 70, top: 170 }}>
        <div style={big('#f5f1e8', 170)}>THICKER</div>
        <div style={big('#f5f1e8', 170)}>= BARELY</div>
        <div style={big(C.yellow, 190)}>FASTER?</div>
        <div style={{ marginTop: 50, display: 'inline-block', background: C.teal, color: '#0e1a33', fontFamily: 'Nunito', fontWeight: 900, fontSize: 54, padding: '18px 40px', borderRadius: 70 }}>LAYER HEIGHT · REAL SLICES</div>
      </div>
    </AbsoluteFill>
  );
};
