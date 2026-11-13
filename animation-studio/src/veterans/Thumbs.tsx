// Thumbs.tsx — thumbnail (1920x1080) for the Veterans Day video.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';
import { Cal } from './vkit';

const Txt: React.FC<{ text: string; x: number; y: number; size: number; color: string }> = ({ text, x, y, size, color }) => (
  <div style={{ position: 'absolute', left: x, top: y, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, lineHeight: 1, WebkitTextStroke: `${size * 0.07}px ${C.bg}`, paintOrder: 'stroke fill' }}>{text}</div>
);
export const VeteransThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Txt text="WHICH DAY" x={70} y={90} size={190} color={C.ink} />
      <Txt text="IS WHICH?" x={70} y={290} size={190} color={C.yellow} />
      <div style={{ position: 'absolute', left: 80, top: 540, background: C.orange, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 58, padding: '16px 38px', borderRadius: 60 }}>VETERANS · MEMORIAL · ARMED FORCES</div>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <Cal x={400} y={850} w={300} top="NOV" big="11" color={C.orange} />
        <Cal x={960} y={850} w={300} top="MAY" big="MON" color={C.teal} bigSize={90} />
        <Cal x={1520} y={850} w={300} top="MAY" big="SAT" color={C.blue} bigSize={90} />
      </svg>
    </AbsoluteFill>
  );
};

export const VeteransCover: React.FC = () => {
  useFonts();
  const T2: React.FC<{ text: string; y: number; size: number; color: string }> = ({ text, y, size, color }) => (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, lineHeight: 1, WebkitTextStroke: `${size * 0.07}px ${C.bg}`, paintOrder: 'stroke fill' }}>{text}</div>
  );
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <T2 text="WHICH DAY" y={200} size={170} color={C.ink} />
      <T2 text="IS WHICH?" y={380} size={190} color={C.yellow} />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <Cal x={200} y={1000} w={300} top="NOV" big="11" color={C.orange} />
        <Cal x={540} y={1000} w={300} top="MAY" big="MON" color={C.teal} bigSize={90} />
        <Cal x={880} y={1000} w={300} top="MAY" big="SAT" color={C.blue} bigSize={90} />
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center' }}><div style={{ background: C.orange, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 52, padding: '18px 40px', borderRadius: 60 }}>U.S. MILITARY DAYS</div></div>
    </AbsoluteFill>
  );
};
