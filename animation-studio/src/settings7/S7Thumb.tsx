// Thumbnail for "7 Bambu Studio Settings Worth Changing": real slices behind big text.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, Layer } from '../adaptive/kit';
import { SeamSide, Ironing, Ribs, Fuzzy } from './s7kit';

export const S7Thumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Layer>
        <g opacity={0.95}>
          <Ironing x={1500} y={330} s={7} zoom={4} cx={-15} cy={15} iron={0.55} tag={false} />
          <Fuzzy x={1500} y={800} s={9} />
          <SeamSide job="seam_aligned" x={1130} y={980} w={210} h={330} />
        </g>
      </Layer>
      <div style={{ position: 'absolute', left: 70, top: 120, fontFamily: 'Fredoka', fontWeight: 700, lineHeight: 0.95, color: C.ink }}>
        <div style={{ fontSize: 250, color: C.yellow, textShadow: '0 8px 0 #0b1427' }}>7 HIDDEN</div>
        <div style={{ fontSize: 210, textShadow: '0 8px 0 #0b1427' }}>SETTINGS</div>
        <div style={{ marginTop: 40, display: 'inline-block', fontFamily: 'Nunito', fontWeight: 900, fontSize: 64, background: C.teal, color: C.bg, padding: '10px 30px', borderRadius: 20 }}>BAMBU STUDIO</div>
      </div>
    </AbsoluteFill>
  );
};
