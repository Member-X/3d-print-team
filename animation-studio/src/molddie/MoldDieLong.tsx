// MoldDieLong.tsx: "Seven Kinds of Molds in One Free Tool: Layerling's Mold & Die" (Long, 1920x1080, ~10:15).
// Footage: public/molddie/*.mp4 (layerling-recorder/md-long.mjs, one clip per voice section, warped to the voice by
// gen_timeline.py) and public/molddie/ref/*.mp4 (Pexels / Wikimedia reference cutaways, credited on screen).
// Rendered without sound; voice + music are mixed in afterwards (channel-playbook/tools/release/mix_long.sh).
// The recorder's own captions sit at the bottom center, so overlays here stay at the top.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, staticFile, Loop, useCurrentFrame, interpolate } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop, ease } from '../adaptive/kit';
import { MD } from './timeline';

const FPS = 30;
const F = (x: number) => Math.round(x * FPS);
const T = MD.t;
type Sec = [string, string, number, number];
const SECS = MD.sections as unknown as Sec[];
const clipLen = (k: string) => (MD.clipDur as Record<string, number>)[k];

const CHIP: Record<string, [string, string]> = {
  WHERE_IT_IS: ['WHERE IT IS', C.orange],
  THE_TWO_PART_MOLD: ['TWO-PART MOLD', C.teal], KEYS_SPRUE_AND_VENTS: ['KEYS · SPRUE · VENTS', C.teal],
  PRINTING_AND_CLAMPING: ['PRINTING + CLAMPING', C.teal], WHAT_TO_MIX: ['WHAT TO MIX', C.yellow],
  HEAT_AND_WHAT_TO_PRINT_IT_IN: ['HEAT + FILAMENT', C.yellow], CANDLES_AND_TRICKY_SHAPES: ['CANDLES + TRICKY SHAPES', C.teal],
  THE_OPEN_MOLD: ['OPEN MOLD', C.green], SILICONE_POUR_BOX_AND_SKIN_MOLD: ['SILICONE', C.red],
  PLANTERS_AND_SLIP_CASTING: ['PLANTERS + SLIP CASTING', C.blue], STAMP_AND_DIE: ['STAMP + DIE', C.orange],
};

const Footage: React.FC<{ src: string; dur: number }> = ({ src, dur }) => {
  const len = clipLen(src) ?? dur; const rate = Math.min(1.6, Math.max(0.5, len / dur));
  return <OffthreadVideo src={staticFile(`molddie/${src}.mp4`)} muted playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};
/** Slow, dimmed replay of the hook gallery behind the chart and the end card. */
const Gallery: React.FC = () => (
  <AbsoluteFill style={{ filter: 'brightness(0.55) blur(2px)' }}>
    <Loop durationInFrames={F(clipLen('HOOK') / 0.6)}>
      <OffthreadVideo src={staticFile('molddie/HOOK.mp4')} muted playbackRate={0.6} style={{ width: 1920, height: 1080 }} />
    </Loop>
  </AbsoluteFill>
);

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
const Card: React.FC<{ lines: { text: string; color?: string; size?: number }[]; y?: number; t0?: number }> = ({ lines, y = 150, t0 = 0 }) => {
  const t = useT(); const k = pop(t, t0, 0.5);
  return (
    <div style={{ position: 'absolute', left: 240, right: 0, top: y, display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: C.bg, borderRadius: 36, padding: '22px 56px 28px', boxShadow: '0 14px 40px rgba(0,0,0,.35)', scale: `${k}`, opacity: Math.min(1, k * 1.5), textAlign: 'center' }}>
        {lines.map((l, i) => <div key={i} style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: l.size ?? 72, color: l.color ?? C.ink, lineHeight: 1.1 }}>{l.text}</div>)}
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

/** Reference cutaway: full frame with a short crossfade and the creator credit bottom left. */
const Ref: React.FC<{ id: string; dur: number; fin: boolean; fout: boolean }> = ({ id, dur, fin, fout }) => {
  const f = useCurrentFrame(); const n = F(dur);
  const o = Math.min(fin ? interpolate(f, [0, 5], [0, 1], { extrapolateRight: 'clamp' }) : 1, fout ? interpolate(f, [n - 5, n], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1);
  const credit = (MD.credit as Record<string, string>)[id];
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <OffthreadVideo src={staticFile(`molddie/ref/${id}.mp4`)} muted style={{ width: 1920, height: 1080 }} />
      <div style={{ position: 'absolute', left: 40, bottom: 34, background: 'rgba(17,24,39,0.72)', color: '#fff', fontFamily: 'Nunito', fontWeight: 800, fontSize: 26, padding: '6px 16px', borderRadius: 10 }}>{credit}</div>
    </AbsoluteFill>
  );
};

const PICK: [string, string][] = [
  ['Flat side', 'OPEN MOLD'], ['Rigid, no big undercuts', 'TWO-PART MOLD'], ['Candle', 'UPSIDE DOWN · THROUGH THE SEAM'],
  ['Detail or undercuts', 'SILICONE BOX OR SKIN'], ['Pots + planters', 'CORE MOLD'], ['Clay slip', 'PLASTER HALVES'], ['Leather + card', 'STAMP + DIE'],
];
const Chart: React.FC<{ s0: number }> = ({ s0 }) => {
  const t = useT(); const k = pop(t, 0, 0.5); const P = T.pick as unknown as number[];
  const last = ease(t, P[7] - s0, 0.5);
  return (
    <div style={{ position: 'absolute', left: 300, right: 300, top: 70, background: C.bg, borderRadius: 40, padding: '24px 48px 28px', boxShadow: '0 14px 40px rgba(0,0,0,.35)', scale: `${k}`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: C.yellow, textAlign: 'center', marginBottom: 8 }}>WHICH ONE?</div>
      {PICK.map(([a, b], i) => {
        const r = ease(t, P[i] - s0 - 0.1, 0.4);
        return (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderTop: i ? `2px solid ${C.dim}` : 'none', opacity: r, translate: `${(1 - r) * 40}px 0` }}>
            <span style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 48, color: C.ink }}>{a}</span>
            <span style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, color: C.orange }}>{b}</span>
          </div>
        );
      })}
      <div style={{ marginTop: 14, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 46, color: C.bg, background: C.red, borderRadius: 22, padding: '8px 0', opacity: last, scale: `${0.9 + 0.1 * last}` }}>ALWAYS: CHECK THE PARTING LINE + UNDERCUTS</div>
    </div>
  );
};

const CREDITS = [
  'Reference video: Thirdman, Vlada Karpovich, Sefa Kırlı, KoolShooters (Pexels)',
  'Photo: Alessio, "Silicone mold resin cast figure", CC BY 2.0, via Wikimedia Commons, cropped',
];

export const MoldDieLong: React.FC = () => {
  useFonts();
  const sec = (k: string) => { const i = SECS.findIndex((s) => s[0] === k); return { a: i === 0 ? 0 : SECS[i][2] - 0.1, b: i < SECS.length - 1 ? SECS[i + 1][2] - 0.1 : MD.total }; };
  const XF = 0.5;
  return (
    <AbsoluteFill style={{ background: '#f4f1ea' }}>
      {/* demo footage, one clip per section, short crossfade between sections */}
      {SECS.map(([key], i) => {
        if (!clipLen(key)) return null;
        const { a, b } = sec(key); const last = i === SECS.length - 1;
        return (
          <Sequence key={key} from={F(a)} durationInFrames={F(b - a + (last ? 0 : XF))}>
            <XFade on={i > 0}><Footage src={key} dur={b - a} /></XFade>
          </Sequence>
        );
      })}
      <At a={sec('WHICH_ONE_TO_PICK').a} b={MD.total}><XFade on><Gallery /></XFade></At>

      {/* reference cutaways */}
      {(MD.refs as unknown as [string, number, number][]).map(([id, t, d], i, R) => {
        const touch = (x: number) => R.some(([, t2, d2]) => Math.abs(t2 + d2 - x) < 0.05 || Math.abs(t2 - x) < 0.05 && false);
        const fin = t > 0.05 && !R.some(([, t2, d2]) => Math.abs(t2 + d2 - t) < 0.05); const fout = !R.some(([, t2]) => Math.abs(t2 - (t + d)) < 0.05);
        void touch;
        return <At key={i} a={t} b={t + d}><Ref id={id} dur={d} fin={fin} fout={fout} /></At>;
      })}

      {/* section chips */}
      {SECS.filter(([k]) => CHIP[k]).map(([k]) => { const { a, b } = sec(k); return (
        <At key={'c' + k} a={a} b={b}><Chip text={CHIP[k][0]} color={CHIP[k][1]} /></At>
      ); })}

      {/* hook + intro */}
      <At a={T.title} b={sec('WHERE_IT_IS').a}>
        <Card lines={[{ text: '7 MOLDS & PRESSES', size: 84 }, { text: '1 FREE TOOL', size: 84, color: C.orange }]} y={110} />
      </At>
      <At a={T.where} b={T.where + 4.5}><Card lines={[{ text: 'SPLIT & SHAPE  ›  MOLD & DIE', size: 64 }]} y={150} /></At>

      {/* cards over the demos */}
      <At a={T.undercut} b={T.undercut + 5}><Card lines={[{ text: 'UNDERCUT = THE CAST HOOKS IN', size: 56, color: C.red }]} y={150} /></At>
      <At a={T.walls} b={T.walls + 4.2}><Card lines={[{ text: '3+ WALLS IN THE SLICER', size: 56 }]} y={150} /></At>
      <At a={T.volume} b={T.volume + 3.5}><Card lines={[{ text: 'BY WEIGHT ≠ BY VOLUME', size: 56 }]} y={150} /></At>
      <At a={T.safety} b={T.heatEnd - 0.3}><Card lines={[{ text: 'NITRILE GLOVES', size: 64, color: C.yellow }, { text: 'GOOD AIRFLOW', size: 64, color: C.yellow }]} y={110} /></At>
      <At a={T.pla} b={T.pla + 7}><Card lines={[{ text: 'PLA SOFTENS ~140°F / 60°C', size: 60, color: C.red }, { text: 'CHECK YOUR POUR TEMP', size: 46, color: C.sub }]} y={110} /></At>
      <At a={T.layers} b={T.test + 2}><Card lines={[{ text: 'FINE LAYERS · SAND OR COAT', size: 50 }, { text: 'TEST A SMALL PATCH FIRST', size: 42, color: C.sub }]} y={120} /></At>
      <At a={T.tear} b={T.tear + 2.5}><Card lines={[{ text: 'THINNER = TEARS EASIER', size: 52 }]} y={150} /></At>
      <At a={T.cure} b={T.cure + 6.3}><Card lines={[{ text: 'SEAL · TEST A DAB', size: 52 }, { text: 'POUR INTO ONE CORNER', size: 44, color: C.sub }]} y={120} /></At>

      {/* which one + outro */}
      <At a={sec('WHICH_ONE_TO_PICK').a} b={sec('OUTRO').a}><Chart s0={sec('WHICH_ONE_TO_PICK').a} /></At>
      <At a={sec('OUTRO').a} b={MD.total}>
        <Card lines={[{ text: 'NEXT IN THE SERIES', size: 50, color: C.sub }, { text: 'STENCIL BRIDGES', size: 84 }, { text: '+ SUPPORT RIB', size: 84, color: C.orange }]} y={110} />
        <At a={T.comment - sec('OUTRO').a} b={MD.total}><Card lines={[{ text: 'WHAT WOULD YOU CAST FIRST?', size: 54, color: C.yellow }]} y={520} /></At>
        <ChipRow y={720} chips={[['LIKE', C.yellow, T.like - sec('OUTRO').a + 0.9], ['SHARE', C.teal, T.like - sec('OUTRO').a + 2.1], ['SUBSCRIBE', C.orange, T.like - sec('OUTRO').a + 5.0]]} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', color: '#fff', fontFamily: 'Nunito', fontWeight: 700, fontSize: 24, lineHeight: 1.45, opacity: 0.9 }}>
          {CREDITS.map((c) => <div key={c}>{c}</div>)}
        </div>
      </At>
    </AbsoluteFill>
  );
};
const XFade: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame(); const o = on ? interpolate(f, [0, 0.5 * FPS], [0, 1], { extrapolateRight: 'clamp' }) : 1;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};
export const MD_TOTAL = MD.total;
