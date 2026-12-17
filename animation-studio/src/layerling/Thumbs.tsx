// Thumbs.tsx — thumbnail (1920x1080) and Short cover (1080x1920) for "A Lid That Fits" (Layerling bin + lid).
// Picture: public/layerling/thumb_src.png = frame 20 s of the clean footage (see-through bin, orange lid seated).
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';

const SRC = staticFile('layerling/thumb_src.png');
const Txt: React.FC<{ text: string; x: number; y: number; size: number; color: string; center?: boolean }> = ({ text, x, y, size, color, center }) => (
  <div style={{ position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, textAlign: center ? 'center' : 'left', top: y, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, lineHeight: 1, WebkitTextStroke: `${size * 0.07}px ${C.bg}`, paintOrder: 'stroke fill' }}>{text}</div>
);
const Pill: React.FC<{ text: string; x?: number; y: number; size: number; bg: string; center?: boolean }> = ({ text, x = 0, y, size, bg, center }) => (
  <div style={{ position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, top: y, display: 'flex', justifyContent: center ? 'center' : 'flex-start' }}>
    <div style={{ background: bg, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: size, padding: `${size * 0.25}px ${size * 0.65}px`, borderRadius: 80, boxShadow: '0 8px 24px rgba(0,0,0,.3)' }}>{text}</div>
  </div>
);

export const LayerlingThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#faf7f0', overflow: 'hidden' }}>
      {/* model on the right: source model box is about x 90-1020, y 300-1200 */}
      <Img src={SRC} style={{ position: 'absolute', width: 1080 * 1.25, height: 1920 * 1.25, left: 760 - 90 * 1.25, top: -300 * 1.25 + 40 }} />
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 900, background: `linear-gradient(90deg, ${C.bg} 78%, rgba(19,32,59,0))` }} />
      <Txt text="A LID" x={70} y={90} size={210} color={C.ink} />
      <Txt text="THAT FITS" x={70} y={310} size={170} color={C.yellow} />
      <Pill text="FREE · IN YOUR BROWSER" x={80} y={560} size={58} bg={C.orange} />
      <Pill text="0.2 mm GAP" x={80} y={700} size={58} bg={C.teal} />
    </AbsoluteFill>
  );
};

export const LayerlingCover: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#faf7f0', overflow: 'hidden' }}>
      <Img src={SRC} style={{ position: 'absolute', width: 1080 * 1.05, height: 1920 * 1.05, left: -30, top: 330 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 560, background: C.bg }} />
      <Txt text="A LID THAT" x={0} y={130} size={150} color={C.ink} center />
      <Txt text="ACTUALLY FITS" x={0} y={300} size={130} color={C.yellow} center />
      <Pill text="FREE IN LAYERLING" y={1500} size={64} bg={C.teal} center />
    </AbsoluteFill>
  );
};

// ---- "Every Kind of Lid" Long + the two extra Shorts ----
const Pic: React.FC<{ src: string; style: React.CSSProperties }> = ({ src, style }) => <Img src={staticFile(src)} style={{ position: 'absolute', ...style }} />;

export const LidsLongThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#faf7f0', overflow: 'hidden' }}>
      {/* the lineup of bins and jars, lids on (LINEUP clip at 3 s) */}
      <Pic src="layerling/long_thumb_src.png" style={{ width: 1920 * 1.15, height: 1080 * 1.15, left: -60, top: 120 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 430, background: `linear-gradient(180deg, ${C.bg} 82%, rgba(19,32,59,0))` }} />
      <Txt text="EVERY KIND" x={0} y={40} size={190} color={C.ink} center />
      <Txt text="OF LID" x={0} y={225} size={150} color={C.yellow} center />
      <Pill text="FREE IN LAYERLING" y={770} size={72} bg={C.teal} center />
      <Pill text="HINGES · MAGNETS · SCREW CAPS" y={920} size={54} bg={C.orange} center />
    </AbsoluteFill>
  );
};

export const SectionCover: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#faf7f0', overflow: 'hidden' }}>
      <Pic src="layerling/s2_cover_src.png" style={{ width: 1080 * 1.06, height: 1920 * 1.06, left: -32, top: 0 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 520, background: C.bg }} />
      <Txt text="SEE INSIDE" x={0} y={120} size={150} color={C.ink} center />
      <Txt text="BEFORE YOU PRINT" x={0} y={300} size={100} color={C.yellow} center />
      <Pill text="0.2 mm GAP" y={1440} size={64} bg={C.yellow} center />
      <Pill text="FREE IN LAYERLING" y={1600} size={64} bg={C.teal} center />
    </AbsoluteFill>
  );
};

export const FitCover: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#faf7f0', overflow: 'hidden' }}>
      <Pic src="layerling/s3_cover_src.png" style={{ width: 1080 * 1.06, height: 1920 * 1.06, left: -32, top: 0 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 520, background: C.bg }} />
      <Txt text="LID TOO" x={0} y={110} size={150} color={C.ink} center />
      <Txt text="TIGHT?" x={0} y={280} size={170} color={C.red} center />
      <Pill text="PRINT THIS FIRST" y={1400} size={64} bg={C.orange} center />
      <Pill text="FREE IN LAYERLING" y={1560} size={64} bg={C.teal} center />
    </AbsoluteFill>
  );
};
