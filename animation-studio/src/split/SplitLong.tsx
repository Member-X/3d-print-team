// SplitLong.tsx: "One Tool, Four Jobs: The Layerling Split Tool" (Long, 1920x1080, ~11:25). NO music.
// Footage: public/split/*.mp4 (layerling-recorder/sp-long.mjs, one clip per voice section, warped to the voice by
// gen_timeline.py). Rendered without sound; the voice is mixed in afterwards.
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
  WHERE_IT_LIVES: ['WHERE IT LIVES', C.orange],
  SPLIT_IN_TWO_THE_ANGLED_PEN_HOLDER: ['1 · SPLIT IN TWO', '#2f8fdd'], PICK_FACE_A_LID_FROM_ANY_BOX: ['1 · PICK FACE', '#2f8fdd'],
  PIECES_AND_TEETH_THE_LONG_SIGN: ['1 · PIECES + TEETH', '#2f8fdd'], FIT_PRINTER_THE_GIANT_BIRTHDAY_NUMBER: ['2 · FIT PRINTER', '#d94f8a'],
  STRETCH_MAKE_A_DOWNLOAD_BIGGER: ['3 · STRETCH', '#10b981'], BY_COLOUR_A_DIE_WITH_PAINTED_DOTS: ['4 · BY COLOUR', '#ef4444'],
  BEFORE_YOU_PRINT: ['BEFORE YOU PRINT', C.orange],
};
const Footage: React.FC<{ src: string; dur: number }> = ({ src, dur }) => {
  const len = clipLen(src) ?? dur; const rate = Math.min(1.6, Math.max(0.5, len / dur));
  return <OffthreadVideo src={staticFile(`split/${src}.mp4`)} muted playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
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
const Card: React.FC<{ lines: { text: string; color?: string; size?: number }[]; y?: number; t0?: number; low?: boolean; bl?: boolean; tl?: boolean; tly?: number }> = ({ lines, y = 150, t0 = 0, low, bl, tl, tly = 110 }) => {
  const t = useT(); const k = pop(t, t0, 0.5);
  return (
    <div style={tl ? { position: 'absolute', left: 90, top: tly, display: 'flex' } : bl ? { position: 'absolute', left: 90, bottom: 270, display: 'flex' } : low ? { position: 'absolute', right: 40, bottom: 40, display: 'flex' } : { position: 'absolute', left: 240, right: 0, top: y, display: 'flex', justifyContent: 'center' }}>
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

export const SplitLong: React.FC = () => {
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
      <At a={T.free} b={T.four}><Card lines={[{ text: 'ONE TOOL, FOUR JOBS', size: 66 }, { text: 'FREE CAD IN YOUR BROWSER · LAYERLING.COM', size: 40, color: C.orange }]} tl /></At>

      {/* companion videos */}
      <At a={T.joinvid} b={T.joinvid + 6}><Card lines={[{ text: 'JOINING PARTS VIDEO', size: 56 }, { text: 'LINKED IN THE DESCRIPTION', size: 44, color: C.sub }]} bl /></At>
      <At a={T.ornvid} b={T.ornvid + 5}><Card lines={[{ text: 'NAME ORNAMENT VIDEO', size: 56 }, { text: 'LINKED IN THE DESCRIPTION', size: 44, color: C.sub }]} bl /></At>
      <At a={T.lidvideo} b={T.lidvideo + 6}><Card lines={[{ text: 'LID FIT TEST VIDEO', size: 56 }, { text: 'LINKED IN THE DESCRIPTION', size: 44, color: C.sub }]} bl /></At>

      {/* MakerWorld credits */}
      <At a={T.credit1} b={T.credit1 + 7}><Card lines={[{ text: 'BOX WITH COMPARTMENTS', size: 50 }, { text: 'BY WICIU121 · MAKERWORLD', size: 40, color: C.orange }]} tl tly={240} /></At>
      <At a={T.credit2} b={T.credit2 + 7}><Card lines={[{ text: 'STORAGE JAR', size: 50 }, { text: 'BY WEBLABOR · MAKERWORLD', size: 40, color: C.orange }]} tl tly={240} /></At>

      {/* early like-ask */}
      <At a={T.like} b={T.like + 6}><ChipRow y={130} chips={[['LIKE IF THIS HELPS', C.yellow, 0.2]]} size={52} /></At>
      {/* outro */}
      <At a={T.comment} b={BD.total}>
        <Dim />
        <Card lines={[{ text: 'WHICH ONE WILL YOU TRY FIRST?', size: 60, color: C.ink }]} y={170} />
        <ChipRow y={400} chips={[['LIKE', C.yellow, T.outro - T.comment + 0.9], ['SHARE', C.teal, T.outro - T.comment + 2.0], ['SUBSCRIBE', C.orange, T.outro - T.comment + 4.6]]} />
        <At a={T.outro - T.comment + 5.5} b={BD.total}><Card lines={[{ text: 'THE LAYERS EXPLAINED', size: 52, color: C.sub }]} y={560} /></At>
      </At>
    </AbsoluteFill>
  );
};
export const SPLIT_TOTAL = BD.total;
