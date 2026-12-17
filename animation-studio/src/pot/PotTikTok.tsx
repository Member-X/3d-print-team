// PotTikTok.tsx — the full plant pot Long re-framed 9:16 for TikTok (1080x1920).
// Chapter title on top, the finished 16:9 video (with its own mixed sound) in the middle, word captions under it, chapter progress bar.
// Kept inside TikTok's safe area: nothing important right of x 940 below y 900, nothing below y 1560.
import React from 'react';
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, pop } from '../adaptive/kit';
import { LWORDS } from './longWords';

export const TT_DURATION = 592.5;
const CH: [number, string][] = [
  [0, 'DOES A 3D PRINTED SAUCER HOLD WATER?'], [43, 'WHY POTS NEED HOLES'], [97, 'WHY PRINTED PARTS LEAK'], [155, 'BUILDING THE POT IN LAYERLING'],
  [215, 'DRAINAGE AND A MISTAKE'], [296, 'THE SAUCER'], [358, 'WHICH FILAMENT'], [422, 'THE REAL TEST'],
  [486, 'BONUS: HIDDEN SAUCER + SELF-WATERING'], [551, 'DOES THE SAUCER NEED SEALING?'],
];
const VY = 600, VH = 608;

const groups = (W: [string, number, number][]) => { const g: number[][] = []; let cur: number[] = [], chars = 0; W.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 18 || /[.?!]$/.test(W[i - 1][0]))) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; };
const G = groups(LWORDS);

export const PotTikTok: React.FC = () => {
  useFonts();
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  let ci = 0; CH.forEach(([s], i) => { if (t >= s) ci = i; });
  const [cs, title] = CH[ci]; const ce = ci < CH.length - 1 ? CH[ci + 1][0] : TT_DURATION;
  const k = pop(t, cs + 0.05);
  const wi = LWORDS.findIndex(([, s, e]) => t >= s && t < e + 0.3);
  const group = wi >= 0 ? G.find((g) => g.includes(wi)) ?? [wi] : [];
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {/* chapter header */}
      <div style={{ position: 'absolute', left: 60, right: 60, top: 170, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 34, color: C.sub, letterSpacing: 2 }}>
        {ci === 0 ? 'LAYERLING · PLANT POT + SAUCER' : `CHAPTER ${ci} OF ${CH.length - 1}`}
      </div>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 230, height: 320, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: title.length > 26 ? 84 : 100, lineHeight: 1.05, color: ci === 0 ? C.yellow : C.ink, scale: `${k}` }}>
        {title}
      </div>
      {/* the Long */}
      <div style={{ position: 'absolute', left: 0, top: VY, width: 1080, height: VH, overflow: 'hidden', boxShadow: '0 0 0 6px #243a66' }}>
        <OffthreadVideo src={staticFile('pot/LONG_FINAL.mp4')} style={{ width: 1080, height: VH }} />
      </div>
      {/* captions */}
      <div style={{ position: 'absolute', left: 40, width: 900, top: VY + VH + 70, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 22px', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 82, lineHeight: 1.15 }}>
        {group.map((i) => <span key={i} style={{ color: i === wi ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{LWORDS[i][0]}</span>)}
      </div>
      {/* chapter progress */}
      <div style={{ position: 'absolute', left: 60, width: 880, top: 1530, height: 12, borderRadius: 6, background: C.panel2, overflow: 'hidden' }}>
        <div style={{ width: `${(t / TT_DURATION) * 100}%`, height: '100%', background: C.orange }} />
      </div>
      {CH.slice(1).map(([s]) => <div key={s} style={{ position: 'absolute', left: 60 + (s / TT_DURATION) * 880 - 2, top: 1524, width: 4, height: 24, background: C.ink, opacity: 0.7 }} />)}
    </AbsoluteFill>
  );
};
