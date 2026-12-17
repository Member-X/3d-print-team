// StencilRibLong.tsx: "Letters That Don't Fall Out, Parts That Don't Tip Over" (Long, 1920x1080, ~10:05).
// Footage: public/stencilrib/*.mp4 (layerling-recorder/sr-long.mjs, one clip per voice section, warped to the voice by
// gen_timeline.py). Rendered without sound; voice + music are mixed in afterwards.
// The recorder's own captions sit at the bottom center, so overlays here stay at the top.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop } from '../adaptive/kit';
import { SR } from './timeline';

const FPS = 30;
const F = (x: number) => Math.round(x * FPS);
const T = SR.t;
type Sec = [string, string, number, number];
const SECS = SR.sections as unknown as Sec[];
const clipLen = (k: string) => (SR.clipDur as Record<string, number>)[k];

const CHIP: Record<string, [string, string]> = {
  WHY_LETTERS_FALL_OUT: ['WHY LETTERS FALL OUT', C.red],
  WHERE_IT_IS_AND_FIRST_RUN: ['STENCIL BRIDGES', C.blue], THE_SETTINGS: ['THE SETTINGS', C.blue],
  THEY_RE_JUST_BOXES: ['JUST BOXES', C.blue], PRINTING_AND_USING_A_STENCIL: ['PRINTING + USING IT', C.teal],
  WHY_TILT_A_PART: ['WHY TILT A PART', C.orange], MAKING_A_RIB: ['SUPPORT RIB', C.green],
  THE_OTHER_SETTINGS: ['RIB SETTINGS', C.green], WHEN_IT_SAYS_NO: ['WHEN IT SAYS NO', C.red],
  PRINTING_AND_REMOVING_THE_RIB: ['PRINTING + REMOVING', C.teal],
};

const Footage: React.FC<{ src: string; dur: number }> = ({ src, dur }) => {
  const len = clipLen(src) ?? dur; const rate = Math.min(1.6, Math.max(0.5, len / dur));
  return <OffthreadVideo src={staticFile(`stencilrib/${src}.mp4`)} muted playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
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
const Card: React.FC<{ lines: { text: string; color?: string; size?: number }[]; y?: number; t0?: number; low?: boolean }> = ({ lines, y = 150, t0 = 0, low }) => {
  const t = useT(); const k = pop(t, t0, 0.5);
  return (
    <div style={low ? { position: 'absolute', right: 40, bottom: 40, display: 'flex' } : { position: 'absolute', left: 240, right: 0, top: y, display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: C.bg, borderRadius: low ? 26 : 36, padding: low ? '14px 34px 18px' : '22px 56px 28px', transformOrigin: low ? 'right bottom' : undefined, boxShadow: '0 14px 40px rgba(0,0,0,.35)', scale: `${k}`, opacity: Math.min(1, k * 1.5), textAlign: 'center' }}>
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
// Credited Pexels footage (footage/reference/). tall = vertical clip: sharp panel in the middle over a blurred copy.
const Ref: React.FC<{ src: string; from?: number; credit: string; tall?: boolean }> = ({ src, from = 0, credit, tall }) => {
  const s = staticFile(`stencilrib/ref/${src}.mp4`); const start = Math.round(from * FPS);
  return (
    <XFade on>
      <AbsoluteFill style={{ background: '#111' }}>
        {tall ? (<>
          <OffthreadVideo src={s} startFrom={start} muted style={{ position: 'absolute', width: 1920, height: 1080, objectFit: 'cover', filter: 'blur(40px) brightness(0.55)' }} />
          <OffthreadVideo src={s} startFrom={start} muted style={{ position: 'absolute', left: (1920 - 608) / 2, top: 0, width: 608, height: 1080, objectFit: 'cover' }} />
        </>) : <OffthreadVideo src={s} startFrom={start} muted style={{ width: 1920, height: 1080, objectFit: 'cover' }} />}
        <div style={{ position: 'absolute', left: 36, bottom: 30, fontFamily: 'Fredoka', fontWeight: 600, fontSize: 26, color: '#fff', textShadow: '0 2px 6px rgba(0,0,0,.8)' }}>{credit}</div>
      </AbsoluteFill>
    </XFade>
  );
};

// The real print of the hook (printer camera timelapse, 12.2 s), zoomed in on the part. from/rate in source seconds.
const LivePrint: React.FC<{ from?: number; rate?: number }> = ({ from = 0, rate = 1 }) => (
  <XFade on>
    <AbsoluteFill style={{ background: '#111', overflow: 'hidden' }}>
      <OffthreadVideo src={staticFile('stencilrib/live-hook-print.mp4')} startFrom={Math.round(from * FPS)} muted playbackRate={rate}
        style={{ width: 1920, height: 1080, objectFit: 'cover', scale: '1.55', transformOrigin: '47% 30%' }} />
      <Card lines={[{ text: 'THE REAL PRINT', size: 60 }, { text: 'RIB HOLDING THE HOOK UP', size: 44, color: C.green }]} low />
    </AbsoluteFill>
  </XFade>
);

export const StencilRibLong: React.FC = () => {
  useFonts();
  const sec = (k: string) => { const i = SECS.findIndex((s) => s[0] === k); return { a: i === 0 ? 0 : SECS[i][2] - 0.1, b: i < SECS.length - 1 ? SECS[i + 1][2] - 0.1 : SR.total }; };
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

      {/* real-world stencil use (credited Pexels clips) */}
      <At a={T.paint} b={T.paint + 5.7}><Ref src="pexels-7605595-sponge-letter-stencil" credit="Video: RDNE Stock project / Pexels" /></At>
      <At a={T.paint + 5.2} b={T.spray + 0.5}><Ref src="pexels-7605604-sponge-stencil-closeup" credit="Video: RDNE Stock project / Pexels" /></At>
      <At a={T.spray} b={T.sugar + 0.5}><Ref src="pexels-7116944-spray-cut" from={0.5} tall credit="Video: cottonbro studio / Pexels" /></At>
      <At a={T.sugar} b={T.sugar + 5.7}><Ref src="pexels-6949645-sugar-dust-cake" from={2} credit="Video: Mikhail Nilov / Pexels" /></At>
      <At a={T.sugar + 5.2} b={T.foodsafe + 3.1}><Ref src="pexels-6949512-sugar-sift-closeup" from={16} credit="Video: Mikhail Nilov / Pexels" /></At>

      {SECS.filter(([k]) => CHIP[k]).map(([k]) => { const { a, b } = sec(k); return (
        <At key={'c' + k} a={a} b={b}><Chip text={CHIP[k][0]} color={CHIP[k][1]} /></At>
      ); })}

      {/* the real print: timelapse on the hook line, the finished part on the payoff line */}
      <At a={T.secondhalf} b={T.title - 0.1}><LivePrint from={1.5} rate={Math.min(1.8, (12.2 - 1.5) / (T.title - 0.1 - T.secondhalf))} /></At>
      <At a={T.aim} b={T.stencilend - 0.1}><LivePrint from={Math.max(0, 12.1 - (T.stencilend - 0.1 - T.aim))} /></At>

      {/* hook + setup */}
      <At a={T.title} b={T.free - 0.2}><Card lines={[{ text: 'STENCIL BRIDGES', size: 84 }, { text: '+ SUPPORT RIB', size: 84, color: C.orange }]} y={250} /></At>
      <At a={T.free} b={T.free + 6}><Card lines={[{ text: 'FREE · BROWSER OR DOWNLOAD', size: 56 }, { text: 'LAYERLING.COM', size: 72, color: C.orange }]} y={560} /></At>

      {/* stencil cards */}
      <At a={T.islands} b={T.islands + 3}><Card lines={[{ text: 'ISLANDS', size: 72, color: C.red }]} y={260} /></At>
      <At a={T.fonts} b={T.fonts + 6}><Card lines={[{ text: 'STENCIL FONTS = GAPS DRAWN IN', size: 52 }, { text: 'BRIDGES = ANY FONT YOU LIKE', size: 52, color: C.orange }]} y={240} /></At>
      <At a={T.nozzle} b={T.nozzle + 3.5}><Card lines={[{ text: '0.4 MM NOZZLE → 1.5 MM BRIDGES', size: 52 }]} y={260} /></At>
      <At a={T.bedside} b={T.bedside + 5}><Card lines={[{ text: 'BED SIDE DOWN ON YOUR WORK', size: 52 }]} y={260} /></At>
      <At a={T.flat} b={T.thick - 0.3}><Card lines={[{ text: 'PRINT IT FLAT', size: 60 }, { text: 'TOP / MIDDLE BRIDGES SPAN THE GAP', size: 44, color: C.sub }]} y={240} /></At>
      <At a={T.thick} b={T.pla - 0.2}><Card lines={[{ text: 'TRY ~1 MM THICK', size: 60 }, { text: 'THINNER HUGS THE SURFACE', size: 44, color: C.sub }]} y={240} /></At>
      <At a={T.pla} b={T.paint - 0.2}><Card lines={[{ text: 'PLA: STIFF, STRAIGHT LETTERS', size: 52 }, { text: 'PETG: BENDS FOR CURVES', size: 52, color: C.orange }]} y={240} /></At>
      <At a={T.paint} b={T.spray - 0.2}><Card lines={[{ text: 'TAPE IT DOWN', size: 56 }, { text: 'LITTLE PAINT · DAB STRAIGHT DOWN', size: 48, color: C.orange }]} low /></At>
      <At a={T.spray} b={T.sugar - 0.2}><Card lines={[{ text: 'LIGHT COATS', size: 60 }, { text: 'OUTSIDE OR WELL VENTILATED', size: 46, color: C.yellow }]} low /></At>
      <At a={T.sugar} b={T.foodsafe - 0.2}><Card lines={[{ text: 'POWDERED SUGAR · COCOA', size: 60 }, { text: 'CHECK FILAMENT + PRINTER FIRST', size: 46, color: C.red }]} low /></At>
      <At a={T.foodsafe} b={T.ribintro - 0.2}><Card lines={[{ text: 'FOOD-SAFE VIDEO', size: 56 }, { text: 'LINKED IN THE DESCRIPTION', size: 44, color: C.sub }]} low /></At>

      {/* rib cards */}
      <At a={T.slicer} b={T.slicer + 8}><Card lines={[{ text: 'FULL SUPPORTS: MORE FILAMENT + MARKS', size: 48 }, { text: 'RIB: ONE THIN WALL + TINY BRIDGES', size: 48, color: C.green }]} y={240} /></At>
      <At a={T.range} b={T.range + 3.6}><Card lines={[{ text: 'ALMOST LEVEL', size: 60, color: C.red }, { text: 'NO ROOM FOR A RIB UNDER IT', size: 44, color: C.sub }]} y={260} /></At>
      <At a={T.range + 3.6} b={T.range + 7.2}><Card lines={[{ text: 'ALMOST UPRIGHT', size: 60, color: C.red }, { text: 'NEEDS NO RIB', size: 44, color: C.sub }]} y={260} /></At>
      <At a={T.onbed} b={T.onbed + 4.5}><Card lines={[{ text: 'NOT ON THE BED', size: 60, color: C.red }, { text: 'DROP IT TO THE WORKPLANE FIRST', size: 44, color: C.sub }]} y={260} /></At>
      <At a={T.supportsoff} b={T.preview - 0.2}><Card lines={[{ text: 'AUTO SUPPORTS OFF', size: 60 }, { text: 'PAINT ON ONLY WHERE NEEDED', size: 46, color: C.sub }]} y={240} /></At>
      <At a={T.preview} b={T.remove - 0.2}><XFade on><OffthreadVideo src={staticFile('stencilrib/rib-slice-preview.mp4')} muted playbackRate={Math.min(1.6, Math.max(0.6, 12 / (T.remove - 0.2 - T.preview)))} style={{ width: 1920, height: 1080 }} /></XFade></At>
      <At a={T.remove} b={T.petg - 0.2}><Card lines={[{ text: 'LET IT COOL', size: 56 }, { text: 'PLA: SNAP WITH YOUR FINGERS', size: 48, color: C.orange }]} y={240} /></At>
      <At a={T.petg} b={T.blade - 0.2}><Card lines={[{ text: 'PETG BENDS → FLUSH CUTTERS', size: 52 }]} y={260} /></At>
      <At a={T.blade} b={T.ribshape - 0.2}><Card lines={[{ text: 'HOLD THE PART · FINGERS CLEAR', size: 52, color: C.yellow }]} y={260} /></At>
      <At a={T.ribshape} b={sec('THE_PAYOFF').a}><Card lines={[{ text: 'RIB SHAPE: STAYS ON', size: 56 }, { text: 'SUPPORT RIB: COMES OFF', size: 56, color: C.green }]} y={240} /></At>
      <At a={T.payoffq} b={T.payoffq + 4}><Card lines={[{ text: 'A HAIR AWAY… STILL HOLDS IT?', size: 56 }]} y={260} /></At>

      {/* outro */}
      <At a={o} b={SR.total}>
        <Card lines={[{ text: 'NEXT IN THE SERIES', size: 50, color: C.sub }, { text: 'THE SPLIT TOOL', size: 84, color: C.orange }]} y={240} />
        <At a={T.comment - o} b={SR.total}><Card lines={[{ text: 'WHAT WORD WOULD YOU STENCIL?', size: 54, color: C.yellow }]} y={470} /></At>
        <ChipRow y={680} chips={[['LIKE', C.yellow, T.like - o + 0.9], ['SHARE', C.teal, T.like - o + 2.0], ['SUBSCRIBE', C.orange, T.like - o + 4.6]]} />
      </At>
    </AbsoluteFill>
  );
};
export const SR_TOTAL = SR.total;
