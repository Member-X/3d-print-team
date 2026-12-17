// PotThumb.tsx — thumbnail for the plant pot Long (1920x1080 still).
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';

const big = (color: string, size: number): React.CSSProperties => ({ fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: '14px #0e1a33', paintOrder: 'stroke fill', letterSpacing: 2 });
export const PotThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Img src={staticFile('pot/CACTUS.jpg')} style={{ position: 'absolute', left: 560, top: 0, height: 1080, width: 1419 }} />
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${C.bg} 0%, ${C.bg} 31%, rgba(19,32,59,0.5) 40%, rgba(19,32,59,0) 48%)` }} />
      <div style={{ position: 'absolute', left: 80, top: 190 }}>
        <div style={big('#f5f1e8', 210)}>DOES IT</div>
        <div style={big(C.yellow, 250)}>LEAK?</div>
        <div style={{ marginTop: 70, display: 'inline-block', background: '#f59a3c', color: '#0e1a33', fontFamily: 'Nunito', fontWeight: 900, fontSize: 58, padding: '22px 46px', borderRadius: 70 }}>3D PRINTED SAUCER</div>
      </div>
    </AbsoluteFill>
  );
};
