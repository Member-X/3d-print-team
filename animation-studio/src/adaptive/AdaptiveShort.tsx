// AdaptiveShort.tsx — vertical Short (1080x1920) for "Smooth Curves With Adaptive Layer Height".
// Layout: title near the top (y 180–420), picture in the middle (y 500–1230), word captions at y≈1330, bottom clear for app buttons.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { SSENT, SWORDS, SDURATION } from './shortTimeline';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Label, Bar, Layer, Dome, fixedLayers, adaptiveLayers, Magnifier, Clock, Check, Cross, QMark, Panel, Btn, Checkbox, Helmet, Head, Box3, Slope } from './kit';

const R = 330, CX = 540, BY = 1150;
const FIX = fixedLayers(R, 34), ADA = adaptiveLayers(R, 34, 8);
const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 96 }) => <><H1 text={a} center y={200} size={96} color={ca} />{b && <H1 text={b} center y={315} size={sb} color={cb} t0={0.2} />}</>;

type BeatDef = [number, (t: number) => React.ReactNode];
const B: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="WHY THE RINGS?" /><Layer><Dome cx={CX} by={BY} R={R} layers={FIX} reveal={ease(t, 0.1, 1.2)} /><Magnifier x={CX} y={BY - R + 50} r={150} k={pop(t, 1.2)} /></Layer></>],
  [1, (t) => <><Bgv panel /><T a="STAIR STEPS" ca={C.orange} b="ONE SETTING SHRINKS THEM" cb={C.ink} sb={62} /><Layer>{t < 2.4 ? <Dome cx={CX} by={BY} R={R} layers={FIX} /> : <Dome cx={CX} by={BY} R={R} layers={ADA} colored tMin={8} tMax={34} reveal={ease(t, 2.4, 1.2)} />}</Layer></>],
  [2, (t) => <><Bgv /><T a="EVERY LAYER" b="IS FLAT" /><Layer><Dome cx={CX} by={BY} R={R} layers={FIX} reveal={ease(t, 0.1, 1.2)} /></Layer></>],
  [3, (t) => <><Bgv /><T a="STEEP SIDES" b="TINY STEPS" cb={C.teal} /><Layer><Dome cx={CX} by={BY} R={R} layers={FIX} /><Magnifier x={CX - R + 40} y={BY - 80} r={100} k={pop(t, 0.3)} /></Layer></>],
  [4, (t) => <><Bgv /><T a="NEAR THE TOP" b="WIDE LEDGES" cb={C.orange} /><Layer><Slope x={140} by={1150} deg={12} h={50} n={3} k={ease(t, 0.3, 1.2)} /></Layer><Pill text="YOU CAN SEE EACH ONE" x={540} y={1180} anchor="center" t0={3.0} bg={C.yellow} size={40} /></>],
  [5, (t) => <><Bgv /><T a="ALL THIN LAYERS?" /><Layer><Clock x={300} y={850} r={130} t={t} /><Clock x={780} y={850} r={130} t={t} speed={2.4} color={C.orange} /></Layer><Label text="0.2 mm" x={300} y={1010} t0={0.4} size={42} color={C.ink} /><Label text="thin" x={780} y={1010} t0={0.4} size={42} color={C.orange} /><Pill text="2 TO 2.5× THE TIME" x={540} y={1110} anchor="center" t0={2.6} bg={C.red} fg={C.ink} size={44} /></>],
  [6, (t) => <><Bgv panel /><T a="ADAPTIVE" ca={C.orange} b="THE MIDDLE OPTION" cb={C.ink} /><Layer><Dome cx={CX} by={BY} R={R} layers={ADA} colored tMin={8} tMax={34} reveal={ease(t, 0.2, 1.4)} /></Layer></>],
  [7, (t) => <><Bgv /><T a="THICK: STEEP" ca={C.teal} b="THIN: SHALLOW" cb={C.orange} /><Layer><Dome cx={CX} by={BY} R={R} layers={ADA} colored tMin={8} tMax={34} /></Layer></>],
  [8, (t) => <><Bgv /><T a="PRUSA · BAMBU" b="ORCA" cb={C.ink} /><Layer><Panel x={140} y={560} w={800} h={520} title="Variable layer height" k={ease(t, 0.3)}><Btn x={200} y={670} w={300} text="Adaptive" /><Btn x={200} y={790} w={300} text="Smooth" /></Panel></Layer><Pill text="SELECT YOUR MODEL FIRST" x={540} y={1150} anchor="center" t0={1.6} bg={C.yellow} size={38} /></>],
  [9, (t) => <><Bgv /><T a="ADAPTIVE," b="THEN SMOOTH" /><Layer><Panel x={140} y={560} w={800} h={520} title="Variable layer height" k={1}><Btn x={200} y={670} w={300} text="Adaptive" hot={pop(t, 0.3)} /><Btn x={200} y={790} w={300} text="Smooth" hot={pop(t, 1.4)} /></Panel></Layer><Pill text="CHANGES BLEND IN" x={540} y={1150} anchor="center" t0={2.0} bg={C.teal} size={40} /></>],
  [10, (t) => <><Bgv /><T a="CURA" ca={C.blue} /><Layer><Panel x={120} y={560} w={840} h={360} title="Print settings" k={ease(t, 0.2)} accent={C.blue}><Checkbox x={170} y={720} on={pop(t, 1.2)} text="Use Adaptive Layers" /></Panel></Layer></>],
  [11, (t) => <><Bgv /><T a="CHECK THE" b="PREVIEW" /><Layer><Dome cx={CX} by={BY} R={R} layers={ADA} colored tMin={8} tMax={34} /></Layer><Pill text="COLOR BY LAYER HEIGHT" x={540} y={1180} anchor="center" t0={0.8} bg={C.yellow} size={38} /></>],
  [12, (t) => <><Bgv /><T a="BOXES?" b="NOT MUCH" cb={C.sub} /><Layer><Box3 x={360} y={900} s={1.5} /><Box3 x={760} y={940} s={1.1} color={C.teal} /></Layer></>],
  [13, (t) => <><Bgv /><T a="MADE FOR" b="CURVES" cb={C.green} /><Layer><Dome cx={250} by={980} R={140} layers={adaptiveLayers(140, 22, 6)} colored tMin={6} tMax={22} /><Helmet x={560} y={900} s={0.9} /><Head x={860} y={880} s={0.85} />{[250, 560, 860].map((x, i) => <Check key={x} x={x} y={1100} s={0.8} k={pop(t, 0.6 + i * 0.5)} />)}</Layer></>],
  [14, (t) => <><Bgv panel /><T a="FULL VIDEO:" />{['THE SETTINGS', 'TREE SUPPORT CATCH', 'A QUICK TEST PRINT'].map((s, i) => <Pill key={s} text={s} x={540} y={560 + i * 140} anchor="center" t0={0.6 + i * 1.0} bg={[C.orange, C.teal, C.yellow][i]} size={46} />)}</>],
  [15, (t) => <><Bgv panel /><H1 text="ON MY" center y={420} size={130} /><H1 text="CHANNEL" center y={570} size={130} color={C.yellow} t0={0.2} /><Pill text="LIKE" x={240} y={900} anchor="center" t0={1.4} bg={C.yellow} size={50} /><Pill text="SHARE" x={540} y={900} anchor="center" t0={1.9} bg={C.teal} size={50} /><Pill text="SUBSCRIBE" x={850} y={900} anchor="center" t0={2.4} bg={C.red} fg={C.ink} size={46} /></>],
];

// word-by-word captions, up to 3 words, current word highlighted (matches the GrowKaz Shorts)
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  let i = SWORDS.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const g0 = Math.floor(i / 3) * 3; const group = SWORDS.slice(g0, g0 + 3);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>
      {group.map(([w], k) => <span key={k} style={{ color: g0 + k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{w}</span>)}
    </div>
  );
};

const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const AdaptiveShort: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((SSENT[i][0] - 0.1) * fps)));
  const end = Math.round(SDURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={render} /></Sequence>)}
      <Captions />
      {withAudio && <Audio src={staticFile('adaptive/short_voice.wav')} />}
    </AbsoluteFill>
  );
};
