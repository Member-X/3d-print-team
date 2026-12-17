// S7Shorts.tsx — the three vertical Shorts (1080x1920) cut from "7 Bambu Studio Settings Worth Changing":
// ironing, X-Y hole compensation, elephant foot compensation. Real slices from s7kit; sentence captions at the bottom.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Label, Check, Cross, Clock } from '../adaptive/kit';
import { Ironing, Hole, HoleZoom, Foot, SetPanel } from './s7kit';
import * as TI from './shortTimeline_ironing';
import * as TH from './shortTimeline_holes';
import * as TE from './shortTimeline_elephant';

const V: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const BgV: React.FC<{ alt?: boolean }> = ({ alt }) => <AbsoluteFill style={{ background: alt ? C.panel : C.bg }} />;
const Head: React.FC<{ a: string; b?: string; cb?: string }> = ({ a, b, cb = C.yellow }) => <><H1 text={a} x={70} y={230} size={a.length > 16 ? 70 : 92} />{b && <H1 text={b} x={70} y={340} size={b.length > 16 ? 64 : 84} color={cb} t0={0.3} />}</>;
const Tag: React.FC<{ text: string }> = ({ text }) => <div style={{ position: 'absolute', left: 0, right: 0, top: 1310, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 26, color: C.sub }}>{text}</div>;
const Caption: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: 'absolute', left: 60, right: 60, top: 1420, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 52, lineHeight: 1.25, color: C.ink, textShadow: '0 4px 0 #0b1427' }}>{text}</div>
);
const Bolt: React.FC<{ x: number; y: number; dy?: number }> = ({ x, y, dy = 0 }) => (
  <g transform={`translate(${x} ${y + dy})`}><rect x={-70} y={-160} width={140} height={60} rx={10} fill={C.sub} /><rect x={-40} y={-100} width={80} height={260} fill={C.sub} />{Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-40} y1={-90 + i * 28} x2={40} y2={-76 + i * 28} stroke={C.bg} strokeWidth={5} />)}</g>
);
const End: React.FC<{ t: number }> = ({ t }) => <><BgV alt /><H1 text="FULL VIDEO" x={70} y={330} size={110} /><H1 text="ON THE CHANNEL" x={70} y={460} size={90} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.6} bg={C.yellow} size={70} /><Pill text="SHARE" x={540} y={980} anchor="center" t0={1.0} bg={C.teal} size={70} /><Pill text="SUBSCRIBE" x={540} y={1140} anchor="center" t0={1.4} bg={C.orange} size={70} /></>;

type BeatDef = [number, (t: number) => React.ReactNode];
const IRON: BeatDef[] = [
  [0, (t) => <><BgV /><Head a="STRIPY FLAT TOPS?" /><V><Ironing x={540} y={830} s={19} zoom={5} cx={-15} cy={15} k={pop(t, 0.2)} /></V><Tag text="REAL SLICE · BAMBU STUDIO · ZOOMED" /></>],
  [1, (t) => <><BgV alt /><Head a="IT'S CALLED" b="IRONING" cb={C.teal} /><V><Ironing x={540} y={830} s={19} zoom={5} cx={-15} cy={15} iron={ease(t, 0, 2)} /></V></>],
  [2, (t) => <><BgV /><Head a="LINES SIDE BY SIDE" /><V><Ironing x={540} y={830} s={19} zoom={5} cx={-15} cy={15} /></V><Tag text="REAL SLICE · TOP LAYER OF A 40 MM BOX" /></>],
  [3, (t) => <><BgV alt /><Head a="ONE MORE SLOW PASS" /><V><Ironing x={540} y={830} s={19} zoom={5} cx={-15} cy={15} iron={ease(t, 0.2, 4.5)} /></V><Tag text="REAL SLICE · IRONING PASS IN TEAL" /></>],
  [4, (t) => <><BgV /><Head a="JUST A LITTLE FILAMENT" /><Pill text="10% FLOW · MOST BAMBU PRINTERS" x={540} y={760} anchor="center" t0={0.2} bg={C.teal} size={46} /><Pill text="P3C: 23%" x={540} y={900} anchor="center" t0={1.6} bg={C.yellow} size={56} /><Label text="CHECK YOURS" x={540} y={1060} t0={2.4} size={44} color={C.ink} /></>],
  [5, (t) => <><BgV alt /><Head a="FILLS THE VALLEYS" /><V>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={240 + i * 150} cy={900} r={75} fill={C.orange} />)}<rect x={165} y={825} width={750} height={lerp(0, 75, ease(t, 0.3, 1.2))} fill={C.teal} opacity={0.8} /></V><Tag text="ILLUSTRATION" /></>],
  [6, (t) => <><BgV /><Head a="ADVANCED ›" b="QUALITY › IRONING" cb={C.teal} /><V><SetPanel x={90} y={620} w={900} path="QUALITY · IRONING" rows={[['Ironing type', 'No ironing', ease(t, 1.0)]]} /></V></>],
  [7, (t) => <><BgV alt /><Head a="TOPMOST SURFACE" /><Label text="the highest top of each object" x={540} y={560} t0={0.2} size={40} /><V><SetPanel x={90} y={680} w={900} path="QUALITY · IRONING" rows={[['Ironing type', 'Topmost surface', 1]]} /></V></>],
  [8, (t) => <><BgV /><Head a="TOP SURFACES" /><Label text="every flat area facing up" x={540} y={560} t0={0.2} size={40} /><V><SetPanel x={90} y={680} w={900} path="QUALITY · IRONING" rows={[['Ironing type', 'Top surfaces', 1]]} /></V></>],
  [9, (t) => <><BgV alt /><Head a="CATCH 1" b="IT ADDS TIME" cb={C.orange} /><V><Clock x={540} y={880} r={220} t={t} speed={3} color={C.orange} /></V></>],
  [10, (t) => <><BgV /><Head a="CATCH 2" b="LEVEL TOPS ONLY" cb={C.orange} /><V>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={240 + i * 60} y={1100 - i * 60} width={600 - i * 60} height={60} fill={C.panel2} stroke={C.dim} strokeWidth={2} />)}<Cross x={880} y={680} s={1.2} k={pop(t, 1.0)} /></V><Tag text="ILLUSTRATION" /></>],
  [11, (t) => <><BgV alt /><Head a="BIG HOLES? SAGGING?" b="FIX TOP LAYERS FIRST" cb={C.orange} /></>],
  [12, (t) => <><BgV /><Head a="TRY IT ON" />{['A SIGN', 'A COASTER', 'A BOX LID'].map((s, i) => <Pill key={s} text={s} x={540} y={700 + i * 170} anchor="center" t0={0.2 + i * 0.4} bg={C.teal} size={64} />)}</>],
  [13, (t) => <End t={t} />],
];
const HOLES: BeatDef[] = [
  [0, (t) => <><BgV /><Head a="BOLT WON'T GO IN?" /><V><Bolt x={540} y={760} dy={-lerp(80, 0, ease(t, 0.3, 1))} /><rect x={340} y={920} width={400} height={60} fill={C.panel2} /><rect x={485} y={920} width={110} height={60} fill={C.bg} /><Cross x={830} y={720} s={1.1} k={pop(t, 1.2)} /></V><Tag text="ILLUSTRATION" /></>],
  [1, (t) => <><BgV alt /><Head a="THERE'S A SETTING" b="FOR THAT" /></>],
  [2, (t) => <><BgV /><Head a="STL = NO PERFECT CIRCLES" /><V><circle cx={540} cy={880} r={300} fill="none" stroke={C.sub} strokeWidth={6} strokeDasharray="12 10" /><polygon points={Array.from({ length: 7 }, (_, i) => `${540 + 300 * Math.cos((2 * Math.PI * i) / 7)},${880 + 300 * Math.sin((2 * Math.PI * i) / 7)}`).join(' ')} fill={C.teal} opacity={0.25 * ease(t, 0.5)} stroke={C.teal} strokeWidth={8} /></V><Tag text="NOT TO SCALE" /></>],
  [3, (t) => <><BgV alt /><Head a="EDGES SIT INSIDE" b="THE REAL CIRCLE" /><V><circle cx={540} cy={900} r={300} fill="none" stroke={C.sub} strokeWidth={6} strokeDasharray="12 10" /><polygon points={Array.from({ length: 7 }, (_, i) => `${540 + 300 * Math.cos((2 * Math.PI * i) / 7)},${900 + 300 * Math.sin((2 * Math.PI * i) / 7)}`).join(' ')} fill={C.teal} opacity={0.25} stroke={C.teal} strokeWidth={8} /></V><Tag text="NOT TO SCALE" /></>],
  [4, (t) => <><BgV /><Head a="+ A LITTLE SHRINKING" cb={C.orange} /><V><circle cx={540} cy={900} r={lerp(300, 260, ease(t, 0.3, 1.5))} fill="none" stroke={C.orange} strokeWidth={14} /><circle cx={540} cy={900} r={300} fill="none" stroke={C.sub} strokeWidth={6} strokeDasharray="12 10" /></V><Tag text="ILLUSTRATION" /></>],
  [5, (t) => <><BgV alt /><Head a="X-Y HOLE" b="COMPENSATION" cb={C.teal} /><V><Hole x={540} y={950} s={62} k={pop(t, 0.3)} /></V><Tag text="REAL SLICE · 8 MM HOLE" /></>],
  [6, (t) => <><BgV /><Head a="ADVANCED ›" b="QUALITY › PRECISION" cb={C.teal} /><V><SetPanel x={90} y={620} w={900} path="QUALITY · PRECISION" rows={[['X-Y hole compensation', '0 mm', ease(t, 1.0)]]} /></V></>],
  [7, (t) => <><BgV alt /><Head a="ZERO BY DEFAULT" /><V><SetPanel x={90} y={620} w={900} path="QUALITY · PRECISION" rows={[['X-Y hole compensation', '0 mm', 1]]} /></V></>],
  [8, (t) => <><BgV /><Head a="EDGE PUSHED OUT" b="ON EVERY SIDE" /><V><HoleZoom x={540} y={950} s={250} show1={ease(t, 0.6)} /></V><Tag text="REAL SLICE · TEAL 0 · YELLOW 0.1 MM" /></>],
  [9, (t) => <><BgV alt /><Head a="0.05 MM SETTING" b="≈ 0.1 MM WIDER" /><V><SetPanel x={90} y={640} w={900} path="QUALITY · PRECISION" rows={[['X-Y hole compensation', '0.05 mm', 1]]} /></V><Label text="IT'S ADDED ON BOTH SIDES" x={540} y={980} t0={1.5} size={44} color={C.ink} /></>],
  [10, (t) => <><BgV /><Head a="TEST, THEN ADJUST" /><V><Bolt x={540} y={760} dy={lerp(-80, 60, ease(t, 0.4, 1.2))} /><rect x={340} y={920} width={400} height={60} fill={C.panel2} /><rect x={475} y={920} width={130} height={60} fill={C.bg} /><Check x={830} y={720} s={1.1} k={pop(t, 1.6)} /></V><Tag text="ILLUSTRATION" /></>],
  [11, (t) => <><BgV alt /><Head a="HOLES UP THROUGH" b="THE LAYERS" cb={C.green} /><V>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={190} y={1150 - i * 70} width={700} height={60} fill={C.panel2} stroke={C.dim} />)}<rect x={500} y={730} width={80} height={480} fill={C.bg} /><Check x={540} y={620} s={1} k={pop(t, 0.8)} /></V><Tag text="ILLUSTRATION" /></>],
  [12, (t) => <><BgV /><Head a="ON ITS SIDE" b="USUALLY NO CHANGE" cb={C.orange} /><V>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={190} y={1150 - i * 70} width={700} height={60} fill={C.panel2} stroke={C.dim} />)}<circle cx={540} cy={970} r={100} fill={C.bg} /><Cross x={540} y={680} s={1} k={pop(t, 0.6)} /></V><Tag text="ILLUSTRATION" /></>],
  [13, (t) => <End t={t} />],
];
const ELE: BeatDef[] = [
  [0, (t) => <><BgV /><Head a="LID CATCHES AT" b="THE BOTTOM EDGE?" /><V><rect x={340} y={760} width={400} height={300} rx={10} fill={C.teal} /><rect x={320} y={1040} width={440} height={30} rx={6} fill={C.orange} /><rect x={330} y={lerp(560, 690, ease(t, 0.3, 1))} width={420} height={80} rx={10} fill={C.blue} opacity={0.85} /><Cross x={850} y={1050} s={1} k={pop(t, 1.4)} /></V><Tag text="ILLUSTRATION" /></>],
  [1, (t) => <><BgV alt /><Head a="ON MANY BAMBU" b="PRINTERS: ALREADY ON" cb={C.green} /></>],
  [2, (t) => <><BgV /><Head a="THE FIRST LAYER" b="SPREADS OUT" /><V>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i === 0 ? 240 - 30 * ease(t, 0.5) : 240} y={1150 - i * 70} width={i === 0 ? 600 + 60 * ease(t, 0.5) : 600} height={60} rx={8} fill={i === 0 ? C.orange : C.teal} />)}<rect x={140} y={1210} width={800} height={20} fill={C.panel2} /></V><Tag text="ILLUSTRATION" /></>],
  [3, (t) => <><BgV alt /><Head a="ELEPHANT FOOT" cb={C.orange} /><V><Foot job="ef0" x={540} y={900} s={115} k={pop(t, 0.2)} /></V><Tag text="REAL SLICE · LAYER 1 (ORANGE) VS LAYER 5 · NO COMPENSATION" /></>],
  [4, (t) => <><BgV /><Head a="WIDER AT THE BOTTOM" /><V><Foot job="ef0" x={540} y={900} s={115} /></V><Tag text="REAL SLICE · CORNER OF A 40 MM BOX" /></>],
  [5, (t) => <><BgV alt /><Head a="COMPENSATION" b="SHRINKS LAYER 1" cb={C.teal} /><V><Foot job="ef15" x={540} y={900} s={115} k={pop(t, 0.2)} /></V><Tag text="REAL SLICE · 0.15 MM · LAYER 1 WALL 39.5 → 39.2 MM" /></>],
  [6, (t) => <><BgV /><Head a="ADVANCED ›" b="QUALITY › PRECISION" cb={C.teal} /><V><SetPanel x={90} y={620} w={900} path="QUALITY · PRECISION" rows={[['X-Y hole compensation', '0 mm'], ['Elephant foot compensation', '0.15 mm', ease(t, 1.0)]]} /></V></>],
  [7, (t) => <><BgV alt /><Head a="ALREADY SET" />{[['P3C', '0.18 MM'], ['P2S · X1C · P1P', '0.15 MM'], ['A1', '0.075 MM']].map(([a, b], i) => <React.Fragment key={a}><Pill text={a} x={90} y={620 + i * 150} t0={0.3 + i * 0.4} bg={C.teal} size={50} /><Label text={b} x={850} y={650 + i * 150} t0={0.5 + i * 0.4} size={50} color={C.ink} /></React.Fragment>)}<Label text="0.20MM STANDARD · 0.4 NOZZLE" x={540} y={1250} t0={1.2} size={30} /></>],
  [8, (t) => <><BgV /><Head a="ALREADY SET" />{[['P3C', '0.18 MM'], ['P2S · X1C · P1P', '0.15 MM'], ['A1', '0.075 MM'], ['A1 MINI', '0']].map(([a, b], i) => <React.Fragment key={a}><Pill text={a} x={90} y={620 + i * 150} t0={i === 3 ? 0.2 : -1} bg={i === 3 ? C.orange : C.teal} size={50} /><Label text={b} x={850} y={650 + i * 150} t0={i === 3 ? 0.4 : -1} size={50} color={C.ink} /></React.Fragment>)}<Label text="0.20MM STANDARD · 0.4 NOZZLE" x={540} y={1250} t0={-1} size={30} /></>],
  [9, (t) => <><BgV alt /><Head a="CATCHES ONLY AT" b="THE BOTTOM?" /><Label text="this is the number to look at" x={540} y={700} t0={0.5} size={48} color={C.ink} /></>],
  [10, (t) => <><BgV /><Head a="A BIT BIGGER" b="IN SMALL STEPS" cb={C.teal} /><V><SetPanel x={90} y={700} w={900} path="QUALITY · PRECISION" rows={[['Elephant foot compensation', ease(t, 1.0) > 0.5 ? '0.20 mm' : '0.15 mm', 1]]} /></V><Label text="THEN PRINT A TEST" x={540} y={1050} t0={1.6} size={48} color={C.yellow} /></>],
  [11, (t) => <End t={t} />],
];

const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };
const Short: React.FC<{ beats: BeatDef[]; SENT: [number, number][]; TXT: string[]; DURATION: number; audio: string; withAudio?: boolean }> = ({ beats, SENT, TXT, DURATION, audio, withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = beats.map(([i]) => (i === 0 ? 0 : Math.round((SENT[i][0] - 0.1) * fps))); const end = Math.round(DURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {beats.map(([, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < beats.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={render} /></Sequence>)}
      {TXT.map((s, i) => <Sequence key={'c' + i} from={Math.round(SENT[i][0] * fps)} durationInFrames={Math.max(1, Math.round(((i < TXT.length - 1 ? SENT[i + 1][0] : SENT[i][1] + 0.6) - SENT[i][0]) * fps))}><Caption text={s} /></Sequence>)}
      {withAudio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
export const S7ShortIron: React.FC<{ withAudio?: boolean }> = ({ withAudio }) => <Short beats={IRON} SENT={TI.SENT} TXT={TI.TXT} DURATION={TI.DURATION} audio="settings7/short-ironing.wav" withAudio={withAudio} />;
export const S7ShortHoles: React.FC<{ withAudio?: boolean }> = ({ withAudio }) => <Short beats={HOLES} SENT={TH.SENT} TXT={TH.TXT} DURATION={TH.DURATION} audio="settings7/short-holes.wav" withAudio={withAudio} />;
export const S7ShortElephant: React.FC<{ withAudio?: boolean }> = ({ withAudio }) => <Short beats={ELE} SENT={TE.SENT} TXT={TE.TXT} DURATION={TE.DURATION} audio="settings7/short-elephant.wav" withAudio={withAudio} />;
export const S7_SHORT_DUR = { ironing: TI.DURATION, holes: TH.DURATION, elephant: TE.DURATION };
