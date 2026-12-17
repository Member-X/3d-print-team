// LampThumb.tsx — thumbnail for the moon lamp Long (1920x1080 still): the real lit lamp on the right, big text on the left.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';

const big = (color: string, size: number): React.CSSProperties => ({ fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: '14px #0e1a33', paintOrder: 'stroke fill', letterSpacing: 2 });
const MOON = 'M 10 -70 A 70 70 0 1 0 10 70 A 55 55 0 1 1 10 -70 Z';
export const LampThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#0b1226' }}>
      <Img src={staticFile('lamp/LAMPLIT2.jpg')} style={{ position: 'absolute', right: -60, top: -230, width: 1400, height: 1838, objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #0b1226 0%, #0b1226 33%, rgba(11,18,38,0.7) 40%, rgba(11,18,38,0) 50%)' }} />
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <path d={MOON} transform="translate(700 150) rotate(-20) scale(0.9)" fill={C.yellow} />
      </svg>
      <div style={{ position: 'absolute', left: 80, top: 170 }}>
        <div style={big('#f5f1e8', 190)}>MOON</div>
        <div style={big(C.yellow, 250)}>LAMP</div>
        <div style={{ marginTop: 60, display: 'inline-block', background: '#f59a3c', color: '#0e1a33', fontFamily: 'Nunito', fontWeight: 900, fontSize: 56, padding: '20px 44px', borderRadius: 70 }}>4 TOOLS · FREE CAD</div>
      </div>
    </AbsoluteFill>
  );
};
