// OrnThumb.tsx — thumbnail for the ornament Long (1920x1080 still): big title on top, the three real printed ornaments below.
// Stills are frames from the user's phone clips (public/ornament/*_still.jpg, 1080x1920).
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';

const big = (color: string, size: number): React.CSSProperties => ({ fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1, color, WebkitTextStroke: '14px #0e1a33', paintOrder: 'stroke fill', letterSpacing: 2 });
/** a card showing the crop (x, y, w, h) of a 1080x1920 still */
const Card: React.FC<{ src: string; crop: [number, number, number, number]; left: number; color: string; rot: number }> = ({ src, crop: [x, y, w, h], left, color, rot }) => {
  const W = 560, H = 640, s = Math.max(W / w, H / h);
  return <div style={{ position: 'absolute', left, top: 380, width: W, height: H, borderRadius: 36, overflow: 'hidden', border: `12px solid ${color}`, rotate: `${rot}deg`, boxShadow: '0 20px 50px rgba(0,0,0,0.55)', background: '#000' }}>
    <Img src={staticFile(`ornament/${src}_still.jpg`)} style={{ position: 'absolute', width: 1080 * s, height: 1920 * s, left: -x * s + (W - w * s) / 2, top: -y * s + (H - h * s) / 2 }} />
  </div>;
};
export const OrnThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 30%, #1d3263 0%, #0b1226 70%)' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center' }}>
        <span style={big('#f5f1e8', 150)}>ANY NAME </span><span style={big(C.yellow, 150)}>ORNAMENTS</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center' }}>
        <div style={{ background: '#f59a3c', color: '#0e1a33', fontFamily: 'Nunito', fontWeight: 900, fontSize: 52, padding: '12px 40px', borderRadius: 60 }}>3 DESIGNS · FREE CAD</div>
      </div>
      <Card src="JAXON2" crop={[234, 705, 612, 700]} left={60} color={C.green} rot={-4} />
      <Card src="ALIJAH" crop={[40, 380, 760, 880]} left={680} color={C.red} rot={1.5} />
      <Card src="LAILANI" crop={[0, 470, 760, 800]} left={1300} color={C.yellow} rot={4} />
    </AbsoluteFill>
  );
};
