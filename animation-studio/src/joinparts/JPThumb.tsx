// JPThumb.tsx — thumbnail for "9 Ways to Join 3D Printed Parts" (1920x1080 still).
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';

const big = (color: string, size: number): React.CSSProperties => ({ fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 0.95, color, WebkitTextStroke: '14px #0e1a33', paintOrder: 'stroke fill', letterSpacing: 2 });
const im = (f: string, s: React.CSSProperties) => <Img src={staticFile(`joinparts/thumb/${f}`)} style={{ position: 'absolute', filter: 'drop-shadow(0 18px 24px rgba(0,0,0,0.28))', ...s }} />;
export const JPThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 68% 45%, #fdf6e7 0%, #f4e3c3 60%, #e9cf9f 100%)' }}>
      {im('dove.png', { right: -30, top: 400, width: 1000 })}
      {im('hirth.png', { right: 60, top: 10, height: 330 })}
      {im('bolt.png', { right: 830, bottom: 20, height: 330 })}
      {im('magnet.png', { right: 450, top: 60, height: 300 })}
      <div style={{ position: 'absolute', left: 70, top: 150 }}>
        <div style={big(C.orange, 250)}>TOO BIG?</div>
        <div style={big('#f5f1e8', 210)}>JOIN IT</div>
        <div style={{ marginTop: 50, display: 'inline-block', background: '#0e1a33', color: '#f5f1e8', fontFamily: 'Nunito', fontWeight: 900, fontSize: 62, padding: '20px 44px', borderRadius: 70 }}>9 WAYS · FREE CAD</div>
      </div>
    </AbsoluteFill>
  );
};
