// MoreShorts.tsx — the two extra Shorts for the infill Long (1080x1920):
//   InfillTimesShort  "I Sliced 12 Infill Patterns. Here's What Changed" (real Bambu Studio estimates)
//   InfillAlignedShort "The Infill Pattern That Doesn't Alternate" (real rectilinear vs aligned rectilinear)
// Layout: title y 180-420, picture y 500-1230, word captions at y 1330.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { TSENT, TWORDS, TDURATION } from './timesTimeline';
import { ASENT, AWORDS, ADURATION } from './alignedTimeline';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Check, Cross, Slider } from '../adaptive/kit';
import { TX } from '../veterans/vkit';
import { P, NAME, PC, Slice, Stack, Arrow, Strap } from './ikit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number; sa?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90, sa = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const Note: React.FC<{ text: string; y?: number; color?: string; t0?: number }> = ({ text, y = 1250, color = C.sub, t0 = 0.3 }) => { const t = useT(); return <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 26, color, opacity: ease(t, t0) }}>{text}</div>; };

// Real Bambu Studio estimates for the 40x40x20 mm block (model printing time, minutes / filament, grams).
const DATA: [P, number, number][] = [['adaptivecubic', 19.53, 11.28], ['zig-zag', 19.7, 13.29], ['alignedrectilinear', 19.75, 13.29], ['lightning', 19.75, 7.44], ['concentric', 19.87, 13.3], ['grid', 19.97, 13.24], ['tri-hexagon', 20.0, 12.97], ['triangles', 20.32, 13.16], ['cubic', 20.4, 13.02], ['crosshatch', 23.53, 13.12], ['gyroid', 28.45, 12.94], ['honeycomb', 30.05, 14.82]];
const mmss = (m: number) => `${Math.floor(m)}:${String(Math.round((m % 1) * 60)).padStart(2, '0')}`;
const TimeBars: React.FC<{ t: number; hi?: P[]; t0?: number; only?: P[] }> = ({ t, hi = [], t0 = 0.2, only }) => {
  const rows = only ? DATA.filter(([p]) => only.includes(p)) : DATA; const H = only ? 110 : 62;
  return <L>{rows.map(([p, m], i) => { const y = 520 + i * H; const k = inout(t, t0 + i * 0.06, 0.8); const on = hi.length === 0 || hi.includes(p); return <g key={p} opacity={on ? 1 : 0.35}><text x={330} y={y + 34} textAnchor="end" fontFamily="Nunito" fontWeight={900} fontSize={only ? 40 : 28} fill={C.ink}>{NAME[p]}</text><rect x={350} y={y + 6} width={(m / 31) * 560 * k} height={only ? 60 : 38} rx={14} fill={PC[p]} /><text x={360 + (m / 31) * 560 * k} y={y + 34} fontFamily="Nunito" fontWeight={900} fontSize={only ? 38 : 28} fill={C.ink} opacity={ease(t, t0 + 0.8)}>{mmss(m)}</text></g>; })}</L>;
};
const GramBars: React.FC<{ t: number; ps: P[]; t0?: number }> = ({ t, ps, t0 = 0.2 }) => <L>{ps.map((p, i) => { const g = DATA.find((d) => d[0] === p)![2]; const k = inout(t, t0 + i * 0.3, 0.9); const y = 560 + i * 170; return <g key={p}><text x={540} y={y} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={40} fill={C.ink}>{NAME[p]}</text><rect x={140} y={y + 20} width={(g / 15) * 800 * k} height={70} rx={20} fill={PC[p]} /><text x={160 + (g / 15) * 800 * k} y={y + 70} fontFamily="Nunito" fontWeight={900} fontSize={42} fill={C.ink} opacity={ease(t, t0 + 1)}>{`${g.toFixed(1)} g`}</text></g>; })}</L>;

type BeatDef = [number, (t: number) => React.ReactNode];
const TB: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="SAME BLOCK" b="12 PATTERNS" /><L>{DATA.map(([p], i) => <Slice key={p} p={p} x={210 + (i % 4) * 220} y={600 + Math.floor(i / 4) * 230} size={170} sw={2} k={pop(t, 0.2 + i * 0.12)} />)}</L><Note text="REAL BAMBU STUDIO SLICES · 40×40×20 MM" /></>],
  [1, (t) => <><Bgv panel /><T a="SAME SETTINGS" b="20% INFILL" cb={C.teal} />{['P2S PROFILE', '0.20 MM STANDARD', 'GENERIC PLA'].map((s, i) => <Pill key={s} text={s} x={540} y={600 + i * 150} anchor="center" t0={0.3 + i * 0.5} bg={[C.teal, C.orange, C.yellow][i]} size={50} />)}</>],
  [2, (t) => <><Bgv /><T a="THE ESTIMATES" b="SAID…" /><Pill text="SLICER ESTIMATES, NOT TIMED PRINTS" x={540} y={760} anchor="center" t0={0.3} bg={C.yellow} size={44} /></>],
  [3, (t) => <><Bgv panel /><T a="MOST TOOK" b="ABOUT 20 MIN" cb={C.teal} /><TimeBars t={t} hi={['adaptivecubic', 'zig-zag', 'alignedrectilinear', 'lightning', 'concentric', 'grid', 'tri-hexagon', 'triangles', 'cubic']} /><Note text="BAMBU STUDIO ESTIMATES · 40 MM BLOCK" y={1290} /></>],
  [5, (t) => <><Bgv /><T a="ADAPTIVE CUBIC" b="A TOUCH QUICKER" cb={C.orange} sb={78} /><L><Slice p="adaptivecubic" x={290} y={760} size={330} label k={pop(t, 0.2)} /><Slice p="cubic" x={790} y={760} size={330} label k={pop(t, 0.4)} /><TX x={290} y={1080} size={44} fill={C.ink} k={ease(t, 1.2)}>19:32 · 11.3 g</TX><TX x={790} y={1080} size={44} fill={C.ink} k={ease(t, 1.2)}>20:24 · 13.0 g</TX></L></>],
  [6, (t) => <><Bgv panel /><T a="THREE WERE" b="SLOWER" cb={C.red} /><TimeBars t={t} only={['grid', 'crosshatch', 'gyroid', 'honeycomb']} hi={['crosshatch', 'gyroid', 'honeycomb']} /></>],
  [8, (t) => <><Bgv /><T a="CURVES + TURNS" b="HOLD THE NOZZLE BACK" cb={C.orange} sb={66} /><L><Slice p="gyroid" x={290} y={800} size={340} draw={ease(t, 0, 2.6)} label /><Slice p="honeycomb" x={790} y={800} size={340} draw={ease(t, 0, 2.6)} label /></L></>],
  [9, (t) => <><Bgv panel /><T a="LIGHTNING" ca={C.blue} b="THE SURPRISE" /><L><Slice p="lightning" x={540} y={820} size={480} layer={44} k={pop(t, 0.2)} /></L></>],
  [10, (t) => <><Bgv /><T a="HALF THE FILAMENT" sa={80} b="SAME TIME" cb={C.yellow} /><GramBars t={t} ps={['grid', 'lightning']} /><L><TX x={540} y={1050} size={46} fill={C.sub} k={ease(t, 3.5)}>TIME: 19:58 vs 19:45</TX></L></>],
  [11, (t) => <><Bgv panel /><T a="SMALL BLOCK:" b="MIN LAYER TIME" cb={C.teal} sb={80} /><L><Stack p="lightning" x={540} y={1080} size={300} layers={[30, 34, 38, 42, 44]} gap={70} k={ease(t, 0.2, 1)} /></L><Pill text="EVERY LAYER GETS TIME TO COOL" x={540} y={1150} anchor="center" t0={1.4} bg={C.teal} size={38} /><Pill text="+ WALLS AND SOLID LAYERS" x={540} y={1240} anchor="center" t0={3.6} bg={C.panel2} fg={C.ink} size={36} /></>],
  [12, (t) => <><Bgv /><T a="IT HOLDS UP" b="THE TOP SURFACE" cb={C.blue} sb={80} /><L><Slice p="lightning" x={540} y={820} size={460} layer={scrub(t)} /></L><Pill text="NOT REINFORCEMENT" x={540} y={1150} anchor="center" t0={2.0} bg={C.red} fg={C.ink} size={44} /></>],
  [13, (t) => <><Bgv panel /><T a="ONE SMALL" b="BLOCK" cb={C.orange} /><L><rect x={420} y={700} width={240} height={240} rx={14} fill={C.teal} opacity={0.4} stroke={C.teal} strokeWidth={6} /><TX x={540} y={1010} size={40} fill={C.sub}>40 × 40 × 20 MM</TX></L></>],
  [14, (t) => { const s = lerp(1, 2.2, inout(t, 0.4, 1.6)); return <><Bgv /><T a="BULKIER PART?" b="GAPS CAN GROW" cb={C.yellow} /><L><g transform={`translate(540 860) scale(${s})`}><rect x={-120} y={-120} width={240} height={240} rx={14} fill={C.panel2} stroke={C.teal} strokeWidth={6 / s} /><rect x={-108} y={-108} width={216} height={216} fill="none" stroke={C.sub} strokeWidth={3 / s} opacity={0.6} /></g></L><Pill text="MORE INSIDE, SAME SHELL" x={540} y={1180} anchor="center" t0={1.8} bg={C.teal} size={40} /></>; }],
  [15, (t) => <><Bgv panel /><T a="CHECK YOUR" b="OWN ESTIMATE" cb={C.teal} /><L><rect x={240} y={640} width={600} height={300} rx={24} fill={C.panel2} /><TX x={540} y={740} size={40} fill={C.sub}>ESTIMATED TIME</TX><TX x={540} y={860} size={96} fill={C.ink}>?? : ??</TX></L></>],
  [16, (t) => <><Bgv /><T a="FULL VIDEO:" b="PICK BY THE JOB" /><L>{(['grid', 'triangles', 'cubic', 'gyroid', 'concentric', 'lightning'] as P[]).map((p, i) => <Slice key={p} p={p} x={230 + (i % 3) * 310} y={720 + Math.floor(i / 3) * 310} size={220} k={pop(t, 0.2 + i * 0.12)} sw={2} />)}</L></>],
  [17, (t) => <><Bgv panel /><H1 text="LIKE · SHARE" center y={420} size={110} /><H1 text="SUBSCRIBE" center y={560} size={110} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.2} bg={C.yellow} size={56} /><Pill text="SHARE" x={540} y={960} anchor="center" t0={0.6} bg={C.teal} size={56} /><Pill text="SUBSCRIBE" x={540} y={1100} anchor="center" t0={1.0} bg={C.orange} size={56} /></>],
];
function scrub(t: number) { return Math.min(45, 20 + t * 8); }

const AB: BeatDef[] = [
  [0, (t) => { const L2 = 10 + (Math.floor(t * 1.5) % 2) * 0.5; return <><Bgv /><T a="PLAIN LINE INFILL" sa={80} b="TURNS 90° EVERY LAYER" cb={C.yellow} sb={70} /><L><Slice p="zig-zag" x={540} y={820} size={480} layer={L2} /></L><Note text={`REAL BAMBU STUDIO SLICE · LAYER ${Math.round(L2 * 2) + 4}`} /></>; }],
  [1, (t) => <><Bgv panel /><T a="ROUGHLY HALF" b="RUN ACROSS THE PULL" cb={C.orange} sb={70} /><L><Stack p="zig-zag" x={540} y={1060} size={360} layers={[10, 10.5, 11, 11.5, 12, 12.5]} gap={64} k={ease(t, 0.1, 1)} hi={-1} /><Arrow x1={140} y1={560} x2={940} y2={560} k={ease(t, 1.6)} /><TX x={540} y={520} size={36} fill={C.yellow} k={ease(t, 1.6)}>THE PULL</TX></L></>],
  [2, (t) => <><Bgv /><T a="ALONG A LINE" b="IT CARRIES WELL" cb={C.teal} /><L><rect x={240} y={780} width={600} height={50} rx={25} fill={C.teal} /><Arrow x1={220} y1={805} x2={60} y2={805} k={ease(t, 0.4)} /><Arrow x1={860} y1={805} x2={1020} y2={805} k={ease(t, 0.4)} /><Check x={540} y={980} s={1} k={pop(t, 1.0)} /></L></>],
  [3, (t) => <><Bgv panel /><T a="ACROSS THE LINES" sa={80} b="THE JOINTS CARRY IT" cb={C.orange} sb={74} /><L>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={300} y={640 + i * 70} width={480} height={56} rx={20} fill={C.teal} />)}{[0, 1, 2, 3].map((i) => <line key={i} x1={300} y1={693 + i * 70} x2={780} y2={693 + i * 70} stroke={C.red} strokeWidth={6} opacity={ease(t, 0.8 + i * 0.2)} />)}<Arrow x1={540} y1={620} x2={540} y2={480} k={ease(t, 0.4)} color={C.orange} /><Arrow x1={540} y1={1000} x2={540} y2={1140} k={ease(t, 0.4)} color={C.orange} /></L></>],
  [4, (t) => <><Bgv /><T a="ALIGNED" b="RECTILINEAR" cb={C.teal} /><L><Slice p="alignedrectilinear" x={540} y={800} size={460} k={pop(t, 0.2)} /></L><Pill text="PRUSASLICER · BAMBU STUDIO · ORCA" x={540} y={1120} anchor="center" t0={1.2} bg={C.teal} size={36} /></>],
  [5, (t) => <><Bgv panel /><T a="EVERY LAYER" b="THE SAME WAY" cb={C.teal} /><L><Stack p="alignedrectilinear" x={540} y={1080} size={380} layers={[10, 11, 12, 13, 14, 15]} gap={66} k={ease(t, 0.1, 1)} /></L><Note text="REAL BAMBU STUDIO SLICES" y={1220} /></>],
  [6, (t) => <><Bgv /><T a="POINT THE LINES" b="ALONG THE PULL" cb={C.yellow} /><L><Slice p="alignedrectilinear" x={540} y={780} size={420} rot={lerp(0, -45, inout(t, 0.6, 1.4))} /><Arrow x1={240} y1={1060} x2={840} y2={1060} k={ease(t, 0.3)} /><Slider x={240} y={1150} w={600} pos={lerp(0.5, 0, inout(t, 0.6, 1.4))} left="0°" right="90°" /></L><Pill text="INFILL ANGLE · OR TURN THE PART" x={540} y={1240} anchor="center" t0={2.2} bg={C.panel2} fg={C.ink} size={32} /></>],
  [7, (t) => <><Bgv panel /><T a="CHECK THE" b="PREVIEW" cb={C.yellow} /><L><Slice p="alignedrectilinear" x={540} y={820} size={460} layer={10 + Math.floor(t * 4) % 20} /></L></>],
  [8, (t) => <><Bgv /><T a="PRINT TIME?" b="BARELY CHANGED" cb={C.green} /><L><TX x={540} y={720} size={44} fill={C.sub}>BAMBU STUDIO ESTIMATE · TEST BLOCK</TX><TX x={540} y={850} size={70} fill={C.teal} k={ease(t, 0.4)}>RECTILINEAR 19:42</TX><TX x={540} y={970} size={70} fill={C.teal} k={ease(t, 0.9)}>ALIGNED 19:45</TX></L></>],
  [9, (t) => <><Bgv panel /><T a="IN CURA" ca={C.blue} b="ONE LINE ANGLE" sb={80} /><L><rect x={140} y={640} width={800} height={110} rx={18} fill={C.panel2} /><TX x={180} y={710} size={38} fill={C.ink} anchor="start">Infill Pattern</TX><TX x={900} y={710} size={38} fill={C.yellow} anchor="end">Lines</TX><rect x={140} y={790} width={800} height={110} rx={18} fill={C.panel2} /><TX x={180} y={860} size={38} fill={C.ink} anchor="start">Infill Line Directions</TX><TX x={900} y={860} size={42} fill={C.yellow} anchor="end" k={ease(t, 1.4)}>[0]</TX></L></>],
  [10, (t) => <><Bgv /><T a="IT ONLY CHANGES" sa={80} b="THE INFILL" cb={C.orange} /><L><Slice p="alignedrectilinear" x={540} y={820} size={460} /></L><Note text="WALLS + SOLID LAYERS STAY THE SAME" y={1120} color={C.ink} /></>],
  [11, (t) => <><Bgv panel /><T a="ON A THIN STRAP" sa={80} b="WALLS FIRST" cb={C.teal} /><L><Strap x={540} y={820} s={0.95} t={t} k={pop(t, 0.2)} /><rect x={290} y={790} width={500} height={10} fill={C.ink} opacity={ease(t, 1.2) * 0.8} /><rect x={290} y={840} width={500} height={10} fill={C.ink} opacity={ease(t, 1.2) * 0.8} /></L><Pill text="THE WALLS CARRY A LOT OF THE PULL" x={540} y={1040} anchor="center" t0={1.4} bg={C.teal} size={36} /></>],
  [12, (t) => <><Bgv /><T a="LAYERS CAN" b="STILL SPLIT" cb={C.red} /><L>{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={240} y={1060 - i * 66 - (i >= 4 ? inout(t, 0.6, 0.9) * 80 : 0)} width={600} height={58} rx={8} fill={C.teal} transform={i >= 4 ? `rotate(${-inout(t, 0.6, 0.9) * 6} 240 ${1060 - i * 66})` : undefined} />)}<Arrow x1={900} y1={900} x2={900} y2={540} k={ease(t, 0.4)} color={C.red} /></L></>],
  [13, (t) => <><Bgv panel /><T a="LOADS FROM" b="EVERY SIDE?" cb={C.orange} /><L><Slice p="gyroid" x={290} y={800} size={330} label k={pop(t, 0.3)} /><Slice p="cubic" x={790} y={800} size={330} label k={pop(t, 0.6)} /></L><Pill text="A GOOD STARTING POINT" x={540} y={1150} anchor="center" t0={1.6} bg={C.orange} size={42} /></>],
  [14, (t) => <><Bgv /><T a="FULL VIDEO" b="EVERY MAIN PATTERN" cb={C.yellow} sb={74} /><L>{(['grid', 'triangles', 'honeycomb', 'cubic', 'gyroid', 'concentric'] as P[]).map((p, i) => <Slice key={p} p={p} x={230 + (i % 3) * 310} y={720 + Math.floor(i / 3) * 310} size={220} k={pop(t, 0.2 + i * 0.12)} sw={2} />)}</L></>],
  [15, (t) => <><Bgv panel /><H1 text="LIKE · SHARE" center y={420} size={110} /><H1 text="SUBSCRIBE" center y={560} size={110} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.2} bg={C.yellow} size={56} /><Pill text="SHARE" x={540} y={960} anchor="center" t0={0.6} bg={C.teal} size={56} /><Pill text="SUBSCRIBE" x={540} y={1100} anchor="center" t0={1.0} bg={C.orange} size={56} /></>],
];

const makeGroups = (W: [string, number, number][]) => { const g: number[][] = []; let cur: number[] = [], chars = 0; W.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; };
const Captions: React.FC<{ W: [string, number, number][]; G: number[][] }> = ({ W, G }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const i = W.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = G.find((g) => g.includes(i)) ?? [i];
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>{group.map((k) => <span key={k} style={{ color: k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{W[k][0]}</span>)}</div>;
};
const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };
const make = (B: BeatDef[], S: [number, number][], W: [string, number, number][], D: number, voice: string) => {
  const G = makeGroups(W);
  const Comp: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
    useFonts(); const { fps } = useVideoConfig();
    const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((S[i][0] - 0.1) * fps))); const end = Math.round(D * fps);
    return <AbsoluteFill style={{ background: C.bg }}>{B.map(([, r], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={r} /></Sequence>)}<Captions W={W} G={G} />{withAudio && <Audio src={staticFile(voice)} />}</AbsoluteFill>;
  };
  return Comp;
};
export const InfillTimesShort = make(TB, TSENT, TWORDS, TDURATION, 'infill/times_voice.wav');
export const InfillAlignedShort = make(AB, ASENT, AWORDS, ADURATION, 'infill/aligned_voice.wav');
