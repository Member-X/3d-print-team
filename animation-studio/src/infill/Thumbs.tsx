// Thumbs.tsx — thumbnail (16:9) and Short cover (9:16) for the infill video. Real Bambu Studio slices.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';
import { Slice } from './ikit';

const Word: React.FC<{ text: string; size: number; color: string; top: number; left?: number; center?: boolean }> = ({ text, size, color, top, left = 0, center }) => (
  <div style={{ position: 'absolute', top, left: center ? 0 : left, right: center ? 0 : undefined, textAlign: center ? 'center' : 'left', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${size / 9}px ${C.bg}`, paintOrder: 'stroke fill', letterSpacing: 1 }}>{text}</div>
);

export const InfillThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <Slice p="gyroid" x={1330} y={300} size={300} sw={5} />
        <Slice p="cubic" x={1710} y={300} size={300} sw={5} />
        <Slice p="grid" x={1330} y={720} size={300} sw={5} />
        <Slice p="honeycomb" x={1710} y={720} size={300} sw={5} />
      </svg>
      <Word text="STRONGER" size={180} color={C.ink} top={250} left={70} />
      <Word text="AT WHAT?" size={190} color={C.yellow} top={470} left={70} />
      <div style={{ position: 'absolute', left: 80, top: 720, background: C.orange, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 58, padding: '14px 36px', borderRadius: 60 }}>INFILL PATTERNS</div>
    </AbsoluteFill>
  );
};

export const InfillCover: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Word text="STRONGEST" size={150} color={C.ink} top={260} center />
      <Word text="INFILL?" size={190} color={C.yellow} top={430} center />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <Slice p="gyroid" x={300} y={900} size={360} sw={5} label />
        <Slice p="cubic" x={780} y={900} size={360} sw={5} label />
        <Slice p="triangles" x={300} y={1400} size={360} sw={5} label />
        <Slice p="honeycomb" x={780} y={1400} size={360} sw={5} label />
      </svg>
    </AbsoluteFill>
  );
};
