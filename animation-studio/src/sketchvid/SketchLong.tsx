// SketchLong.tsx — "Sketch, extrude & revolve in Layerling" walkthrough, 1920x1080.
// Footage: public/sketchvid/*.mp4 from layerling-recorder/sketch-long.mjs, one clip per voice section; each is sped up
// or slowed to fill its section. A chip names each chapter. Voice is mixed in afterwards.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, staticFile, Audio } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop } from '../adaptive/kit';
import { SK } from './timeline';

const FPS = 30;
const REUSE: Record<string, { src: string; from: number }> = {
  HOOK: { src: 'SHOWCASE', from: 0 }, SETUP: { src: 'LINES_BY_NUMBERS', from: 30 }, MID_VIDEO_RE_HOOK: { src: 'REVOLVE', from: 55 },
  PAYOFF: { src: 'SHOWCASE', from: 6 }, OUTRO: { src: 'SHOWCASE', from: 18 },
};
const CHIP: Record<string, string> = {
  SKETCH_MODE: 'SKETCH MODE', LINES_BY_NUMBERS: 'TYPE LENGTH + ANGLE', CLOSING_THE_OUTLINE: 'CLOSE THE OUTLINE', ROUNDED_CORNERS: 'FILLET CORNERS',
  HOLES: 'HOLES', FINISH_SKETCH: 'FINISH SKETCH', CHANGING_IT_LATER: 'EDIT SKETCH', TAPER_AND_TWIST: 'TAPER · TWIST',
  REVOLVE: 'REVOLVE', THIN_WALLS: 'THIN WALLS', SMOOTHNESS: 'SMOOTHNESS', ONE_SKETCH_TWO_BODIES: 'EXTRUDE ⇄ REVOLVE', TIPS: 'TIPS',
};

const Footage: React.FC<{ src: string; from: number; dur: number }> = ({ src, from, dur }) => {
  const len = (SK.clipDur as Record<string, number>)[src] ?? dur;
  const a = Math.min(from, Math.max(0, len - 1)); const rate = Math.min(1.6, Math.max(0.5, (len - a) / dur));
  return <OffthreadVideo src={staticFile(`sketchvid/${src}.mp4`)} muted trimBefore={Math.round(a * FPS)} playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};
const Chip: React.FC<{ text: string }> = ({ text }) => {
  const t = useT(); const k = pop(t, 0.2, 0.45);
  return <div style={{ position: 'absolute', left: 112, top: 150, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 1.5), fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, color: C.bg, background: C.orange, padding: '10px 26px', borderRadius: 18, boxShadow: '0 6px 0 rgba(0,0,0,0.25)' }}>{text}</div>;
};


// "All the numbers are on screen": every typed line of the stand, held for the end of LINES BY NUMBERS
const LINES = ['90 at 0° (base)', '6 at 90°', '30 at 180°', '70 at 65° (back rest)', '15 at 180° (top)', '70 at 245° (front face)', '15 at 180° (slot)', '10 at 90° (lip)', '5 at 180°', '10 at 270°', '25 at 180°'];
const NumberCard: React.FC = () => {
  const t = useT(); const k = pop(t, 0.1, 0.4);
  return <div style={{ position: 'absolute', right: 70, top: 200, opacity: Math.min(1, k * 1.5), scale: `${0.9 + 0.1 * k}`, transformOrigin: 'right top', background: 'rgba(19,32,59,0.93)', borderRadius: 22, padding: '26px 38px', fontFamily: 'Nunito', color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}>
    <div style={{ fontWeight: 900, fontSize: 34, color: C.orange, marginBottom: 12 }}>PHONE STAND · LENGTH (mm) at ANGLE</div>
    {LINES.map((l, i) => <div key={i} style={{ fontWeight: 800, fontSize: 31, lineHeight: 1.32 }}><span style={{ color: '#ffd23f', display: 'inline-block', width: 46 }}>{i + 1}.</span>{l}</div>)}
    <div style={{ fontWeight: 700, fontSize: 24, marginTop: 12, opacity: 0.8 }}>Start at the back corner · then click the first point to close</div>
  </div>;
};

export const SketchLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  useFonts();
  const secs = SK.sections as unknown as [string, string, number, number][];
  return (
    <AbsoluteFill style={{ background: '#f4f1ea' }}>
      {secs.map(([key], i) => {
        const s = i === 0 ? 0 : secs[i][2] - 0.1; const e = i < secs.length - 1 ? secs[i + 1][2] - 0.1 : SK.total;
        const own = (SK.clipDur as Record<string, number>)[key] !== undefined; const r = REUSE[key];
        const src = r ? r.src : own ? key : 'SHOWCASE'; const from = r ? r.from : 0;
        return (
          <Sequence key={key} from={Math.round(s * FPS)} durationInFrames={Math.max(1, Math.round((e - s) * FPS))}>
            <Footage src={src} from={from} dur={e - s} />
            {CHIP[key] && <Chip text={CHIP[key]} />}
            {key === 'LINES_BY_NUMBERS' && <Sequence from={Math.round(72.8 * FPS)}><NumberCard /></Sequence>}
          </Sequence>
        );
      })}
      {withAudio && <Audio src={staticFile('sketchvid/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const SK_TOTAL = SK.total;
