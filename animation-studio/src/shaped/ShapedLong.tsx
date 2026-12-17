// ShapedLong.tsx: "Six Shaped Boxes in Layerling" (Long, 1920x1080, ~9:38). NO music.
// Footage: public/boxdiv/*.mp4 (layerling-recorder/sh-long.mjs, one clip per voice section, warped to the voice by
// gen_timeline.py). Rendered without sound; voice + music are mixed in afterwards.
// The recorder's own captions sit at the bottom center, so overlays here stay at the top.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop } from '../adaptive/kit';
import { SH as BD } from './timeline';

const FPS = 30;
const F = (x: number) => Math.round(x * FPS);
const T = BD.t;
type Sec = [string, string, number, number];
const SECS = BD.sections as unknown as Sec[];
const clipLen = (k: string) => (BD.clipDur as Record<string, number>)[k];

const CHIP: Record<string, [string, string]> = {
  WHAT_CHANGES_ON_A_SHAPED_BOX: ['WHAT CHANGES ON A SHAPED BOX', C.orange],
  THE_HEXAGON_BOX: ['1 · HEXAGON', '#8b5cf6'], THE_ROUND_TWIST_BOX: ['2 · ROUND TWIST BOX', '#10b981'],
  THE_HEART_BOX: ['3 · HEART', '#ec4899'], THE_CAPSULE_PENCIL_BOX: ['4 · CAPSULE PENCIL BOX', '#0ea5e9'],
  THE_STAR_BOX: ['5 · STAR', '#eab308'], THE_TRIANGLE_BOX: ['6 · TRIANGLE', '#ef4444'],
  BEFORE_YOU_PRINT: ['BEFORE YOU PRINT', C.orange],
};

const Footage: React.FC<{ src: string; dur: number }> = ({ src, dur }) => {
  const len = clipLen(src) ?? dur; const rate = Math.min(1.6, Math.max(0.5, len / dur));
  return <OffthreadVideo src={staticFile(`shaped/${src}.mp4`)} muted playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};
const At: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => (
  <Sequence from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} layout="none">{children}</Sequence>
);
const Chip: React.FC<{ text: string; color: string }> = ({ text, color }) => {
  const t = useT(); const k = pop(t, 0.3, 0.45);
  return (
    <div style={{ position: 'absolute', left: 112, top: 150, display: 'flex', alignItems: 'center', gap: 14, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 1.5) }}>
      <div style={{ width: 18, height: 54, borderRadius: 9, background: color }} />
      <div style={{ background: C.bg, color: C.ink, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 44, padding: '6px 26px', borderRadius: 18, boxShadow: '0 8px 22px rgba(0,0,0,.3)', letterSpacing: 1 }}>{text}</div>
    </div>
  );
};
const Card: React.FC<{ lines: { text: string; color?: string; size?: number }[]; y?: number; t0?: number; low?: boolean; bl?: boolean; tl?: boolean }> = ({ lines, y = 150, t0 = 0, low, bl, tl }) => {
  const t = useT(); const k = pop(t, t0, 0.5);
  return (
    <div style={tl ? { position: 'absolute', left: 90, top: 110, display: 'flex' } : bl ? { position: 'absolute', left: 90, bottom: 110, display: 'flex' } : low ? { position: 'absolute', right: 40, bottom: 40, display: 'flex' } : { position: 'absolute', left: 240, right: 0, top: y, display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: C.bg, borderRadius: low ? 26 : 36, padding: low ? '14px 34px 18px' : '22px 56px 28px', transformOrigin: tl ? 'left top' : bl ? 'left bottom' : low ? 'right bottom' : undefined, boxShadow: '0 14px 40px rgba(0,0,0,.35)', scale: `${k}`, opacity: Math.min(1, k * 1.5), textAlign: 'center' }}>
        {lines.map((l, i) => <div key={i} style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: (l.size ?? 72) * (low ? 0.66 : 1), color: l.color ?? C.ink, lineHeight: 1.1 }}>{l.text}</div>)}
      </div>
    </div>
  );
};
const ChipRow: React.FC<{ chips: [string, string, number][]; y: number; size?: number }> = ({ chips, y, size = 56 }) => {
  const t = useT();
  return (
    <div style={{ position: 'absolute', top: y, left: 160, width: 1600, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 24 }}>
      {chips.map(([text, bg, t0]) => { const k = pop(t, t0, 0.4); return (
        <div key={text} style={{ background: bg, color: C.bg, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, padding: `${size * 0.22}px ${size * 0.6}px`, borderRadius: size, boxShadow: '0 8px 22px rgba(0,0,0,.3)', scale: `${k}`, opacity: Math.min(1, k * 1.5) }}>{text}</div>
      ); })}
    </div>
  );
};
const XFade: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame(); const o = on ? interpolate(f, [0, 0.5 * FPS], [0, 1], { extrapolateRight: 'clamp' }) : 1;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const Dim: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: '#1d2433', opacity: interpolate(f, [0, 0.6 * FPS], [0, 0.55], { extrapolateRight: 'clamp' }) }} />; };

export const ShapedLong: React.FC = () => {
  useFonts();
  const sec = (k: string) => { const i = SECS.findIndex((s) => s[0] === k); return { a: i === 0 ? 0 : SECS[i][2] - 0.1, b: i < SECS.length - 1 ? SECS[i + 1][2] - 0.1 : BD.total }; };
  const XF = 0.5;
  const o = sec('OUTRO').a;
  return (
    <AbsoluteFill style={{ background: '#f4f1ea' }}>
      {SECS.map(([key], i) => {
        if (!clipLen(key)) return null;
        const { a, b } = sec(key); const last = i === SECS.length - 1;
        return (
          <Sequence key={key} from={F(a)} durationInFrames={F(b - a + (last ? 0 : XF))}>
            <XFade on={i > 0}><Footage src={key} dur={b - a} /></XFade>
          </Sequence>
        );
      })}

      {SECS.filter(([k]) => CHIP[k]).map(([k]) => { const { a, b } = sec(k); return (
        <At key={'c' + k} a={a} b={b}><Chip text={CHIP[k][0]} color={CHIP[k][1]} /></At>
      ); })}

      {/* hook */}
      <At a={T.free} b={T.title}><Card lines={[{ text: 'SIX SHAPED BOXES', size: 66 }, { text: 'AND THE LID FOR EACH', size: 50, color: C.orange }]} tl /></At>
      <At a={T.title} b={sec('WHAT_CHANGES_ON_A_SHAPED_BOX').a}><Card lines={[{ text: 'FREE CAD IN YOUR BROWSER', size: 44 }, { text: 'LAYERLING.COM', size: 60, color: C.orange }]} tl /></At>

      {/* companion videos */}
      <At a={T.dividersvid} b={T.dividersvid + 5}><Card lines={[{ text: 'BOX DIVIDERS VIDEO', size: 56 }, { text: 'LINKED IN THE DESCRIPTION', size: 44, color: C.sub }]} bl /></At>
      <At a={T.hookvid} b={T.hookvid + 5}><Card lines={[{ text: 'NEW LID FEATURES VIDEO', size: 56 }, { text: 'LINKED IN THE DESCRIPTION', size: 44, color: C.sub }]} bl /></At>
      <At a={T.lidvideo} b={T.lidvideo + 6}><Card lines={[{ text: 'LID FIT TEST VIDEO', size: 56 }, { text: 'LINKED IN THE DESCRIPTION', size: 44, color: C.sub }]} bl /></At>

      {/* early like-ask */}
      <At a={T.like} b={T.like + 6}><ChipRow y={130} chips={[['LIKE IF THIS HELPS', C.yellow, 0.2]]} size={52} /></At>

      {/* outro */}
      <At a={T.comment} b={BD.total}>
        <Dim />
        <Card lines={[{ text: 'WHICH SHAPE WOULD YOU BUILD FIRST?', size: 60, color: C.ink }]} y={170} />
        <ChipRow y={400} chips={[['LIKE', C.yellow, T.outro - T.comment + 0.9], ['SHARE', C.teal, T.outro - T.comment + 2.0], ['SUBSCRIBE', C.orange, T.outro - T.comment + 4.6]]} />
        <At a={T.outro - T.comment + 5.5} b={BD.total}><Card lines={[{ text: 'THE LAYERS EXPLAINED', size: 52, color: C.sub }]} y={560} /></At>
      </At>
    </AbsoluteFill>
  );
};
export const SHAPED_TOTAL = BD.total;
