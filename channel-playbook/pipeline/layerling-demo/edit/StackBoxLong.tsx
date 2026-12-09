// StackBoxLong.tsx — "Build Stackable Organizer Boxes" (Layerling), 1920x1080.
// Footage: public/stackbox/*.mp4 from layerling-recorder/sb-long.mjs, one clip per voice section, warped by gen_timeline.py.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, staticFile, Audio, useCurrentFrame, interpolate, Easing } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop } from '../adaptive/kit';
import { SB } from './timeline';

const FPS = 30;
const CHIP: Record<string, string> = {
  THE_FIRST_BOX: '1 · THE BOX', THE_STACKING_FOOT: '2 · STACKING FOOT', A_GRIP_TO_LIFT_IT: '3 · GRIP', DIVIDERS: '4 · DIVIDERS',
  THE_SECOND_BOX: '5 · SECOND BOX', STACK_THEM_UP: '6 · STACK', THE_LID: '7 · LID', THE_SIDE_CLIPS: '8 · SIDE CLIPS', CHECK_AND_PRINT: '9 · CHECK + PRINT',
};
const clipLen = (k: string) => (SB.clipDur as Record<string, number>)[k];
type Fx = { title?: number };
const FX = ((SB as unknown as { effects?: Record<string, Fx> }).effects ?? {}) as Record<string, Fx>;

const Footage: React.FC<{ src: string; dur: number }> = ({ src, dur }) => {
  const len = clipLen(src) ?? dur; const rate = Math.min(1.6, Math.max(0.5, len / dur));
  return <OffthreadVideo src={staticFile(`stackbox/${src}.mp4`)} muted playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};
const Chip: React.FC<{ text: string }> = ({ text }) => {
  const t = useT(); const k = pop(t, 0.2, 0.45);
  return <div style={{ position: 'absolute', left: 112, top: 150, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 1.5), fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, color: C.bg, background: C.orange, padding: '10px 26px', borderRadius: 18, boxShadow: '0 6px 0 rgba(0,0,0,0.25)' }}>{text}</div>;
};
const XF = 0.6;
const FadeIn: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame(); const o = on ? interpolate(f, [0, XF * FPS], [0, 1], { extrapolateRight: 'clamp' }) : 1;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};
const inAt = (t: number, a: number) => interpolate(t, [a, a + 0.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(1.6)) });
const card: React.CSSProperties = { fontFamily: 'Nunito', background: 'rgba(17,24,39,0.92)', color: '#fff', borderRadius: 26, boxShadow: '0 14px 40px rgba(0,0,0,0.35)' };
const Title: React.FC<{ at: number }> = ({ at }) => {
  const t = useCurrentFrame() / FPS; const k = inAt(t, at); if (k <= 0) return null;
  return <div style={{ ...card, position: 'absolute', left: 960, top: 820, transform: `translateX(-50%) scale(${k})`, padding: '22px 46px', fontWeight: 900, fontSize: 62, whiteSpace: 'nowrap', borderLeft: `10px solid ${C.orange}` }}>STACKABLE BOXES · FREE CAD</div>;
};
export const StackBoxLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  useFonts();
  const secs = SB.sections as unknown as [string, string, number, number][];
  return (
    <AbsoluteFill style={{ background: '#f4f1ea' }}>
      {secs.map(([key], i) => {
        const s = i === 0 ? 0 : secs[i][2] - 0.1; const e = i < secs.length - 1 ? secs[i + 1][2] - 0.1 : SB.total;
        const fx = FX[key] ?? {};
        return (
          <Sequence key={key} from={Math.round(s * FPS)} durationInFrames={Math.max(1, Math.round((e - s + (i < secs.length - 1 ? XF : 0)) * FPS))}>
            <FadeIn on={i > 0}>
              <Footage src={key} dur={e - s} />
              {CHIP[key] && <Chip text={CHIP[key]} />}
              {fx.title !== undefined && <Title at={fx.title} />}
            </FadeIn>
          </Sequence>
        );
      })}
      {withAudio && <Audio src={staticFile('stackbox/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const SB_TOTAL = SB.total;
