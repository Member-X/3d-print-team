// JoinPartsLong.tsx — "9 Ways to Join 3D Printed Parts" (Layerling 1.195), 1920x1080.
// Footage: public/joinparts/*.mp4 from layerling-recorder/jp-long.mjs, one clip per voice section, warped by gen_timeline.py.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, staticFile, Audio, useCurrentFrame, interpolate, Easing } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop } from '../adaptive/kit';
import { JP } from './timeline';

const FPS = 30;
const CHIP: Record<string, string> = {
  DOWEL_PINS: '1 · DOWELS', DOVETAIL: '2 · DOVETAIL', A_LIP_FOR_HOLLOW_PARTS: '3 · LIP', MAGNETS: '4 · MAGNETS',
  HEAT_SET_INSERTS: '5 · HEAT-SET INSERTS', SCREW_AND_NUT: '6 · SCREW + NUT', PRINTED_THREADS: '7 · PRINTED THREADS',
  SNAP_FIT: '8 · SNAP-FIT', HIRTH_JOINT: '9 · HIRTH JOINT',
};
const clipLen = (k: string) => (JP.clipDur as Record<string, number>)[k];
type Fx = { title?: number; cols?: readonly number[]; play?: number; rows?: readonly number[] };
const FX = ((JP as unknown as { effects?: Record<string, Fx> }).effects ?? {}) as Record<string, Fx>;

const Footage: React.FC<{ src: string; dur: number }> = ({ src, dur }) => {
  const len = clipLen(src) ?? dur; const rate = Math.min(1.6, Math.max(0.5, len / dur));
  return <OffthreadVideo src={staticFile(`joinparts/${src}.mp4`)} muted playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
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
  return <div style={{ ...card, position: 'absolute', left: 960, top: 820, transform: `translateX(-50%) scale(${k})`, padding: '22px 46px', fontWeight: 900, fontSize: 62, whiteSpace: 'nowrap', borderLeft: `10px solid ${C.orange}` }}>9 WAYS TO JOIN PRINTED PARTS</div>;
};
const COLS: [string, string[]][] = [['BUILT INTO THE CUT', ['Dowels', 'Dovetail', 'Lip', 'Magnets']], ['HARDWARE', ['Heat-set inserts', 'Screw + nut']], ['PRINTED', ['Threads', 'Snap-fit', 'Hirth joint']]];
const Columns: React.FC<{ fx: Fx }> = ({ fx }) => {
  const t = useCurrentFrame() / FPS; if (!fx.cols || t < fx.cols[0]) return null;
  const out = fx.play !== undefined ? interpolate(t, [fx.play - 0.4, fx.play], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1;
  return <AbsoluteFill style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 40, opacity: out }}>
    {COLS.map(([h, items], i) => { const k = inAt(t, fx.cols![i]); return (
      <div key={h} style={{ ...card, width: 500, padding: '34px 40px', transform: `scale(${k})`, opacity: k > 0 ? 1 : 0 }}>
        <div style={{ fontWeight: 900, fontSize: 38, color: C.orange, marginBottom: 18 }}>{h}</div>
        {items.map((s) => <div key={s} style={{ fontWeight: 800, fontSize: 44, lineHeight: 1.45 }}>{s}</div>)}
      </div>); })}
  </AbsoluteFill>;
};
const Play: React.FC<{ at?: number }> = ({ at }) => {
  const t = useCurrentFrame() / FPS; if (at === undefined) return null; const k = inAt(t, at); if (k <= 0) return null;
  return <div style={{ ...card, position: 'absolute', left: 960, top: 470, transform: `translateX(-50%) scale(${k})`, padding: '30px 50px', textAlign: 'center' }}>
    <div style={{ fontWeight: 900, fontSize: 54 }}>Printer play: <span style={{ color: C.orange }}>from your fit test</span></div>
    <div style={{ fontWeight: 700, fontSize: 36, marginTop: 12, opacity: 0.85 }}>Split joints · snap-fit · printed nuts</div>
  </div>;
};
const ROWS: [string, string][] = [['Too big, glued for good', 'Dowels'], ['Locks without pins', 'Dovetail'], ['Hollow, like a cup', 'Lip'], ['Comes apart again', 'Magnets'],
  ['Screws in and out a lot', 'Heat-set inserts'], ['No soldering iron', 'Screw + nut pocket'], ['All printed', 'Threads · snap-fit'], ['An angle you can change', 'Hirth joint']];
const Rows: React.FC<{ fx: Fx }> = ({ fx }) => {
  const t = useCurrentFrame() / FPS; if (!fx.rows || t < fx.rows[0]) return null;
  return <div style={{ ...card, position: 'absolute', left: 960, top: 540, transform: 'translate(-50%,-50%)', padding: '30px 44px', width: 1240 }}>
    {ROWS.map(([a, b], i) => { const k = inAt(t, fx.rows![i]); return (
      <div key={a} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 44, lineHeight: 1.55, opacity: Math.min(1, k), transform: `translateX(${(1 - Math.min(1, k)) * 40}px)` }}>
        <span style={{ fontWeight: 700 }}>{a}</span><span style={{ fontWeight: 900, color: C.orange }}>{b}</span></div>); })}
  </div>;
};
export const JoinPartsLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  useFonts();
  const secs = JP.sections as unknown as [string, string, number, number][];
  return (
    <AbsoluteFill style={{ background: '#f4f1ea' }}>
      {secs.map(([key], i) => {
        const s = i === 0 ? 0 : secs[i][2] - 0.1; const e = i < secs.length - 1 ? secs[i + 1][2] - 0.1 : JP.total;
        const fx = FX[key] ?? {};
        return (
          <Sequence key={key} from={Math.round(s * FPS)} durationInFrames={Math.max(1, Math.round((e - s + (i < secs.length - 1 ? XF : 0)) * FPS))}>
            <FadeIn on={i > 0}>
              <Footage src={key} dur={e - s} />
              {CHIP[key] && <Chip text={CHIP[key]} />}
              {fx.title !== undefined && <Title at={fx.title} />}
              <Columns fx={fx} /><Play at={fx.play} /><Rows fx={fx} />
            </FadeIn>
          </Sequence>
        );
      })}
      {withAudio && <Audio src={staticFile('joinparts/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const JP_TOTAL = JP.total;
