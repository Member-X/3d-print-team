// Thumbs.tsx — thumbnail (16:9) and Short cover (9:16) for the print-in-place video.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';
import { Knuckle } from './pkit';

const Word: React.FC<{ text: string; size: number; color: string; top: number; left?: number; center?: boolean }> = ({ text, size, color, top, left = 0, center }) => (
  <div style={{ position: 'absolute', top, left: center ? 0 : left, right: center ? 0 : undefined, textAlign: center ? 'center' : 'left', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${size / 9}px ${C.bg}`, paintOrder: 'stroke fill' }}>{text}</div>
);

export const PipThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Img src={staticFile('pip/hook_frame.png')} style={{ position: 'absolute', left: 700, top: -150, width: 1300, height: 1300, objectFit: 'cover', objectPosition: '35% 60%' }} />
      <div style={{ position: 'absolute', left: 700, top: 0, width: 260, height: 1080, background: `linear-gradient(90deg, ${C.bg}, rgba(19,32,59,0))` }} />
      <Word text="PRINTED" size={170} color={C.ink} top={190} left={70} />
      <Word text="ALREADY" size={170} color={C.ink} top={370} left={70} />
      <Word text="MOVING" size={190} color={C.yellow} top={550} left={70} />
      <div style={{ position: 'absolute', left: 80, top: 800, background: C.orange, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 54, padding: '14px 34px', borderRadius: 60 }}>PRINT-IN-PLACE HINGES</div>
    </AbsoluteFill>
  );
};

export const PipCover: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Word text="WHY DOESN'T" size={124} color={C.ink} top={230} center />
      <Word text="IT WELD" size={150} color={C.ink} top={380} center />
      <Word text="SHUT?" size={190} color={C.yellow} top={550} center />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><Knuckle x={540} y={1180} s={1.05} gapHi={0.9} lines={false} /></svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1480, textAlign: 'center' }}><span style={{ background: C.orange, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 52, padding: '14px 34px', borderRadius: 60 }}>PRINT-IN-PLACE JOINTS</span></div>
    </AbsoluteFill>
  );
};
