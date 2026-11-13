// Thumbs.tsx — YouTube thumbnail (1920x1080) and Short cover (1080x1920) for the adaptive layer height video.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, Dome, fixedLayers, adaptiveLayers } from './kit';

const Txt: React.FC<{ text: string; x: number; y: number; size: number; color: string; center?: boolean }> = ({ text, x, y, size, color, center }) => (
  <div style={{ position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, textAlign: center ? 'center' : 'left', top: y, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, lineHeight: 1, WebkitTextStroke: `${size * 0.07}px ${C.bg}`, paintOrder: 'stroke fill' }}>{text}</div>
);
// a dome cut down the middle: left half stepped (fixed), right half adaptive
const SplitDome: React.FC<{ cx: number; by: number; R: number }> = ({ cx, by, R }) => (
  <svg width={4000} height={4000} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
    <defs><clipPath id="l"><rect x={0} y={0} width={cx} height={4000} /></clipPath><clipPath id="r"><rect x={cx} y={0} width={4000} height={4000} /></clipPath></defs>
    <circle cx={cx} cy={by - R * 0.45} r={R * 1.25} fill={C.panel2} />
    <g clipPath="url(#l)"><Dome cx={cx} by={by} R={R} layers={fixedLayers(R, R / 7)} ghost={false} /></g>
    <g clipPath="url(#r)"><Dome cx={cx} by={by} R={R} layers={adaptiveLayers(R, R / 9, R / 40)} colored tMin={R / 40} tMax={R / 9} ghost={false} /></g>
    <line x1={cx} y1={by - R - 60} x2={cx} y2={by + 30} stroke={C.yellow} strokeWidth={10} strokeDasharray="22 14" />
  </svg>
);

export const AdaptiveThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <SplitDome cx={1430} by={900} R={430} />
      <Txt text="SMOOTH" x={70} y={150} size={200} color={C.ink} />
      <Txt text="THE STEPS" x={70} y={360} size={170} color={C.yellow} />
      <div style={{ position: 'absolute', left: 80, top: 690, background: C.orange, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 60, padding: '18px 40px', borderRadius: 60 }}>ADAPTIVE LAYER HEIGHT</div>
      <Txt text="BEFORE" x={1060} y={940} size={64} color={C.ink} />
      <Txt text="AFTER" x={1540} y={940} size={64} color={C.orange} />
    </AbsoluteFill>
  );
};

export const AdaptiveCover: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Txt text="WHY THE" y={200} x={0} size={150} color={C.ink} center />
      <Txt text="RINGS?" y={370} x={0} size={200} color={C.yellow} center />
      <SplitDome cx={540} by={1200} R={380} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1360, display: 'flex', justifyContent: 'center' }}><div style={{ background: C.orange, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 54, padding: '18px 40px', borderRadius: 60 }}>ADAPTIVE LAYER HEIGHT</div></div>
    </AbsoluteFill>
  );
};
