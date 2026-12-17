// LUThumb.tsx — thumbnail for the Layerling updates Long (1920x1080 still): three finished projects, big text.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';

const big = (color: string, size: number): React.CSSProperties => ({ fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 0.95, color, WebkitTextStroke: '14px #0e1a33', paintOrder: 'stroke fill', letterSpacing: 2 });
export const LUThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(circle at 70% 45%, #fdf6e7 0%, #f4e3c3 60%, #e9cf9f 100%)' }}>
      <Img src={staticFile('lupdec/cut-board.png')} style={{ position: 'absolute', right: 360, top: 40, height: 760 }} />
      <Img src={staticFile('lupdec/cut-lamp.png')} style={{ position: 'absolute', right: 40, top: 300, height: 600 }} />
      <Img src={staticFile('lupdec/cut-tray.png')} style={{ position: 'absolute', right: 300, bottom: -40, width: 820 }} />
      <div style={{ position: 'absolute', left: 70, top: 110 }}>
        <div style={big(C.orange, 300)}>5 NEW</div>
        <div style={big('#f5f1e8', 150)}>FEATURES</div>
        <div style={{ marginTop: 50, display: 'inline-block', background: '#0e1a33', color: '#f5f1e8', fontFamily: 'Nunito', fontWeight: 900, fontSize: 58, padding: '20px 44px', borderRadius: 70 }}>LAYERLING · FREE CAD</div>
      </div>
    </AbsoluteFill>
  );
};
