// NewLidsLong.tsx — "New Ways to Close a 3D Printed Box" (Layerling 1.191 lid update), 1920x1080.
// Footage: public/newlids/*.mp4 from layerling-recorder/newlids-long.mjs, one clip per voice section; each is sped up
// or slowed to fill its section exactly. A section chip names each new feature. Voice is mixed in afterwards.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, staticFile, Audio } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop } from '../adaptive/kit';
import { NL } from './timeline';

const FPS = 30;
// sections that reuse the lineup of finished boxes instead of a clip of their own
const REUSE: Record<string, { src: string; from: number }> = {
  SETUP: { src: 'LINEUP', from: 0 }, RE_HOOK: { src: 'LINEUP', from: 30 }, WHICH_ONE: { src: 'LINEUP', from: 10 }, OUTRO: { src: 'LINEUP', from: 38 },
};
const CHIP: Record<string, string> = {
  THE_BOX_AND_THE_PREVIEW: 'LIVE PREVIEW', LATCHES_THE_PICTURE_TILES: '7 KINDS OF LATCH', CLIPS_NOW_PRINTED_ON_THE_LID: 'CLIPS ON THE LID',
  SLIDERS_AND_BOLTS: 'SLIDERS · BOLTS', SNAP_HOOKS: 'SNAP HOOKS', A_LATCH_ON_ANYTHING: 'LATCH SHAPE', TURN_BUTTONS: 'TURN BUTTONS', DRAW_LATCHES: 'DRAW LATCHES',
  HOOK_CLASPS: 'HOOK CLASPS · NEW', A_HINGE_THAT_CLICKS_ON: 'SNAP-IN HINGE', MAGNETS_IN_TWO_CORNERS: 'TWO CORNERS', A_SCREW_JAR_THAT_CLOSES_FLUSH: 'BODY FLUSH WITH THE CAP',
  A_SLIDING_LID_ON_A_SLOPE: 'SLIDE-IN ON A SLOPE', PRINT_CHECK_AND_PRINTING: 'PRINTING',
};

const Footage: React.FC<{ src: string; from: number; dur: number }> = ({ src, from, dur }) => {
  const len = (NL.clipDur as Record<string, number>)[src] ?? dur;
  const a = Math.min(from, Math.max(0, len - 1)); const rate = Math.min(1.6, Math.max(0.5, (len - a) / dur));
  return <OffthreadVideo src={staticFile(`newlids/${src}.mp4`)} muted trimBefore={Math.round(a * FPS)} playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};
const Chip: React.FC<{ text: string }> = ({ text }) => {
  const t = useT(); const k = pop(t, 0.2, 0.45);
  return <div style={{ position: 'absolute', left: 112, top: 150, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 1.5), fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, color: C.bg, background: C.orange, padding: '10px 26px', borderRadius: 18, boxShadow: '0 6px 0 rgba(0,0,0,0.25)' }}>{text}</div>;
};

export const NewLidsLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  useFonts();
  const secs = NL.sections as unknown as [string, string, number, number][];
  return (
    <AbsoluteFill style={{ background: '#f4f1ea' }}>
      {secs.map(([key], i) => {
        const s = i === 0 ? 0 : secs[i][2] - 0.1; const e = i < secs.length - 1 ? secs[i + 1][2] - 0.1 : NL.total;
        const own = (NL.clipDur as Record<string, number>)[key] !== undefined; const r = REUSE[key];
        const src = own ? key : r ? r.src : 'LINEUP'; const from = own ? 0 : r ? r.from : 0;
        return (
          <Sequence key={key} from={Math.round(s * FPS)} durationInFrames={Math.max(1, Math.round((e - s) * FPS))}>
            <Footage src={src} from={from} dur={e - s} />
            {CHIP[key] && <Chip text={CHIP[key]} />}
          </Sequence>
        );
      })}
      {withAudio && <Audio src={staticFile('newlids/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const NL_TOTAL = NL.total;
