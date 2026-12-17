// Settings7.tsx — "The 7 Bambu Studio Settings Worth Changing" (Long, 16:9), 2D motion graphics.
// Beat keys are sentence indexes (timeline.ts); each beat starts 0.1 s before its sentence.
// Toolpath pictures are REAL Bambu Studio CLI slices (s7kit.tsx / slices.json); printed results are drawings.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { SENT, DURATION } from './timeline';
import { C, useT, ease, inout, pop, lerp, H1, Sub, Pill, Label, Bg, Layer, Chapter, Check, Cross, QMark, Clock, Nozzle } from '../adaptive/kit';
import { TX, Card } from '../veterans/vkit';
import { SeamTop, SeamSide, Ironing, TopStack, TopLegend, Ribs, Hole, HoleZoom, Fuzzy, Sequence4, Foot, SetPanel, RealTag, Tag } from './s7kit';

const TOTAL = 7;
const IL = () => <Tag text="ILLUSTRATION" />;
const Big2: React.FC<{ a: string; b: string; cb?: string }> = ({ a, b, cb = C.yellow }) => <><H1 text={a} center y={330} size={92} /><H1 text={b} center y={470} size={b.length > 24 ? 70 : 100} color={cb} t0={0.4} /></>;
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; k?: number; color?: string; w?: number }> = ({ x1, y1, x2, y2, k = 1, color = C.yellow, w = 12 }) => {
  if (k <= 0) return null; const ex = lerp(x1, x2, k), ey = lerp(y1, y2, k), a = Math.atan2(ey - y1, ex - x1), h = w * 2.6;
  return <g><line x1={x1} y1={y1} x2={ex - Math.cos(a) * h * 0.6} y2={ey - Math.sin(a) * h * 0.6} stroke={color} strokeWidth={w} strokeLinecap="round" /><polygon points={`${ex},${ey} ${ex - Math.cos(a) * h - Math.sin(a) * h * 0.6},${ey - Math.sin(a) * h + Math.cos(a) * h * 0.6} ${ex - Math.cos(a) * h + Math.sin(a) * h * 0.6},${ey - Math.sin(a) * h - Math.cos(a) * h * 0.6}`} fill={color} /></g>;
};
// a round hole drawn as straight edges inside the true circle (not to scale)
const Facets: React.FC<{ x: number; y: number; r: number; n: number; k?: number }> = ({ x, y, r, n, k = 1 }) => k <= 0 ? null : (
  <g opacity={k}><circle cx={x} cy={y} r={r} fill="none" stroke={C.sub} strokeWidth={6} strokeDasharray="12 10" /><polygon points={Array.from({ length: n }, (_, i) => `${x + r * Math.cos((2 * Math.PI * i) / n)},${y + r * Math.sin((2 * Math.PI * i) / n)}`).join(' ')} fill={C.teal} opacity={0.25} stroke={C.teal} strokeWidth={8} /></g>
);
const Bolt: React.FC<{ x: number; y: number; k?: number; dy?: number }> = ({ x, y, k = 1, dy = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y + dy}) scale(${k})`}><rect x={-70} y={-160} width={140} height={60} rx={10} fill={C.sub} /><rect x={-40} y={-100} width={80} height={260} fill={C.sub} />{Array.from({ length: 9 }).map((_, i) => <line key={i} x1={-40} y1={-90 + i * 28} x2={40} y2={-76 + i * 28} stroke={C.bg} strokeWidth={5} />)}</g>
);
const Toolhead: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-150} y={-260} width={300} height={220} rx={24} fill={C.dim} stroke={C.sub} strokeWidth={4} /><rect x={-420} y={-300} width={840} height={40} rx={12} fill={C.panel2} /><Nozzle x={0} y={-30} s={0.9} /></g>
);
const Recap: React.FC<{ t: number; upTo: number }> = ({ t, upTo }) => {
  const items: [string, string][] = [['SEAM + SCARF SEAM', 'cleaner side'], ['IRONING', 'flat tops'], ['MORE TOP LAYERS', 'pillowing'], ['ARACHNE', 'thin details'], ['HOLE COMPENSATION', 'parts that fit'], ['FUZZY SKIN', 'texture + grip'], ['BY OBJECT', 'room between parts']];
  return <>{items.slice(0, upTo).map(([a, b], i) => <div key={a} style={{ position: 'absolute', left: 200 + (i % 2) * 800, top: 260 + Math.floor(i / 2) * 170, display: 'flex', alignItems: 'center', gap: 22, fontFamily: 'Nunito', fontWeight: 900, opacity: i === upTo - 1 ? ease(t, 0.1) : 1 }}><div style={{ width: 76, height: 76, borderRadius: 38, background: [C.yellow, C.teal, C.blue, C.orange, C.green, C.red, C.yellow][i], color: C.bg, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</div><div><div style={{ fontSize: 40, color: C.ink }}>{a}</div><div style={{ fontSize: 30, color: C.sub }}>{b}</div></div></div>)}</>;
};

type BeatDef = [number, (t: number) => React.ReactNode];
const B: BeatDef[] = [
  // ---------- HOOK ----------
  [0, (t) => <><Bg /><H1 text="ON THE DEFAULTS?" /><Layer><SetPanel x={1000} y={300} path="BAMBU STUDIO · PRINT SETTINGS" rows={[['Layer height', '0.2 mm'], ['Wall loops', '2'], ['Sparse infill density', '15%'], ['Seam position', 'Aligned']]} k={pop(t, 0.3)} /></Layer></>],
  [1, (t) => <><Bg panel /><H1 text="A GOOD STARTING POINT" /><Layer><Check x={960} y={600} s={2} k={pop(t, 0.3)} /></Layer></>],
  [2, (t) => <><Bg /><H1 text="A CLICK OR TWO AWAY" color={C.yellow} /><Sub text="settings that fix what the defaults can't" /><Layer><SetPanel x={580} y={380} path="QUALITY · STRENGTH · OTHERS" rows={[['Seam position', 'Back', ease(t, 1.0)], ['Ironing type', 'Top surfaces', ease(t, 1.6)], ['X-Y hole compensation', '0.05 mm', ease(t, 2.2)]]} /></Layer></>],
  [3, (t) => <><Bg panel /><Layer><SeamSide job="seam_aligned" x={360} y={760} w={260} h={380} upTo={ease(t, 0.2, 1.2)} label="A SEAM DOWN THE FRONT" /><Ironing x={960} y={560} s={8} k={pop(t, 1.6)} /><TX x={960} y={830} size={38} fill={C.ink} k={ease(t, 1.6)}>A STRIPY FLAT TOP</TX><Bolt x={1560} y={560} k={pop(t, 3.0)} /><Cross x={1660} y={420} s={0.8} k={pop(t, 3.4)} /><TX x={1560} y={830} size={38} fill={C.ink} k={ease(t, 3.0)}>A BOLT THAT WON'T FIT</TX></Layer><RealTag /></>],
  // ---------- SETUP ----------
  [4, (t) => <><Bg /><H1 text="7 SETTINGS WORTH KNOWING" />{['SEAM', 'IRONING', 'TOP LAYERS', 'WALL GENERATOR', 'HOLE COMPENSATION', 'FUZZY SKIN', 'PRINT SEQUENCE'].map((s, i) => <Pill key={s} text={`${i + 1}  ${s}`} x={160 + (i % 2) * 820} y={300 + Math.floor(i / 2) * 120} t0={0.2 + i * 0.25} bg={[C.yellow, C.teal, C.blue, C.orange, C.green, C.red, C.yellow][i]} size={48} />)}</>],
  [5, (t) => <><Bg panel /><H1 text="FOR EACH ONE" />{['WHAT IT DOES', 'WHERE IT IS', 'WHEN TO LEAVE IT ALONE'].map((s, i) => <Pill key={s} text={s} x={200} y={340 + i * 150} t0={0.3 + i * 0.9} bg={[C.teal, C.yellow, C.orange][i]} size={60} />)}</>],
  [6, (t) => <><Bg /><H1 text="REAL SLICED TOOLPATHS" color={C.teal} /><Layer><SeamTop job="seam_aligned" x={960} y={620} s={11} upTo={ease(t, 0.3, 1.5)} k={pop(t, 0.1)} /></Layer><RealTag /></>],
  [7, (t) => <><Bg panel /><Big2 a="WHAT THE PRINTER IS TOLD" b="FINISH + FIT: PRINT A TEST" cb={C.orange} /></>],
  [8, (t) => <><Bg /><H1 text="NOT JUST BAMBU STUDIO" />{[['ORCASLICER', 'often the same names', C.teal], ['PRUSASLICER', 'most of them', C.orange]].map(([a, b, c], i) => <React.Fragment key={a}><Pill text={a} x={200} y={360 + i * 200} t0={0.4 + i * 1.6} bg={c} size={60} /><Label text={b} x={200} y={470 + i * 200} t0={0.8 + i * 1.6} anchor="left" size={36} /></React.Fragment>)}</>],
  [9, (t) => <><Bg panel /><H1 text="QUICK TIP" color={C.yellow} /></>],
  [10, (t) => <><Bg /><H1 text="TURN ON ADVANCED" color={C.yellow} /><Layer><SetPanel x={580} y={320} path="PROCESS · QUALITY" adv={ease(t, 1.4)} rows={[['Layer height', '0.2 mm'], ['Seam position', 'Aligned'], ['Ironing type', 'No ironing', ease(t, 1.8)], ['Wall generator', 'Classic', ease(t, 2.0)], ['X-Y hole compensation', '0 mm', ease(t, 2.2)]]} /><Arrow x1={1500} y1={240} x2={1260} y2={330} k={ease(t, 0.8)} /></Layer></>],
  [11, (t) => <><Bg panel /><H1 text="OR THEY WON'T BE THERE" /><Layer><SetPanel x={580} y={320} path="PROCESS · QUALITY" adv={0} rows={[['Layer height', '0.2 mm'], ['Seam position', 'Aligned']]} /><QMark x={1550} y={620} s={1} k={pop(t, 0.6)} /></Layer></>],
  [12, (t) => <><Bg /><H1 text="DEFAULTS VARY A LITTLE" /><Sub text="by printer and preset" />{['P2S', 'P3C', 'A1', 'X1C'].map((s, i) => <Pill key={s} text={s} x={260 + i * 380} y={560} t0={0.4 + i * 0.25} bg={C.panel2} fg={C.ink} size={56} />)}</>],
  [13, (t) => <><Bg panel /><H1 text="ONE MORE THING" /></>],
  [14, (t) => <><Bg /><H1 text="ONE IS ALREADY ON" color={C.yellow} /><Layer><SetPanel x={580} y={360} path="QUALITY · PRECISION" rows={[['X-Y hole compensation', '0 mm'], ['X-Y contour compensation', '0 mm'], ['???', '?', ease(t, 1.0)]]} /></Layer></>],
  [15, (t) => <><Bg panel /><Layer><QMark x={960} y={540} s={1.4} k={pop(t, 0.2)} /></Layer><Label text="AT THE END" x={960} y={860} t0={0.6} size={48} color={C.ink} /></>],
  // ---------- 1 SEAM ----------
  [16, () => <Chapter n={1} total={TOTAL} title={'SEAM\nPOSITION'} icon={<SeamTop job="seam_aligned" x={0} y={0} s={6} />} />],
  [17, (t) => <><Bg /><H1 text="EVERY LOOP STARTS SOMEWHERE" size={80} /><Layer><SeamTop job="seam_aligned" x={620} y={620} s={10} upTo={ease(t, 0.3, 2.5)} /><SeamSide job="seam_aligned" x={1350} y={850} w={300} h={440} upTo={ease(t, 0.3, 2.5)} /></Layer><Label text="EACH DOT = WHERE ONE LAYER STARTS" x={960} y={970} t0={1.5} size={34} color={C.yellow} /><RealTag /></>],
  [18, (t) => <><Bg panel /><H1 text="QUALITY › SEAM" color={C.teal} /><Layer><SetPanel x={580} y={330} path="QUALITY · SEAM" rows={[['Seam position', 'Aligned', ease(t, 0.6)]]} /></Layer></>],
  [19, (t) => <><Bg /><H1 text="ALIGNED (DEFAULT)" color={C.teal} /><Sub text="one tidy line, often in a corner" /><Layer><SeamSide job="seam_aligned" x={700} y={880} w={320} h={480} upTo={ease(t, 0.2, 1.5)} label="SIDE" /><SeamTop job="seam_aligned" x={1350} y={620} s={10} /></Layer><RealTag /></>],
  [20, (t) => <><Bg panel /><H1 text="BACK" color={C.yellow} /><Sub text="favors the back of the build plate" /><Layer><SeamTop job="seam_back" x={700} y={620} s={10} upTo={ease(t, 0.2, 1.5)} /><TX x={700} y={350} size={34} fill={C.sub}>▲ BACK OF THE PLATE</TX><SeamSide job="seam_back" x={1350} y={880} w={320} h={480} upTo={ease(t, 0.2, 1.5)} label="FROM THE FRONT" /></Layer><RealTag /></>],
  [21, (t) => <><Bg /><H1 text="GREAT FOR AN OBVIOUS FRONT" size={80} /><Pill text="FIGURES" x={300} y={500} t0={0.3} bg={C.yellow} size={60} /><Pill text="SIGNS" x={300} y={650} t0={0.8} bg={C.yellow} size={60} /><Layer><SeamSide job="seam_back" x={1350} y={880} w={320} h={480} label="SEAM ROUND THE BACK" /></Layer><RealTag /></>],
  [22, (t) => <><Bg panel /><H1 text="NEAREST" color={C.blue} /><Sub text="a corner if it can, else the closest point" /><Layer><SeamTop job="seam_nearest" x={700} y={620} s={10} upTo={ease(t, 0.2, 2)} color={C.blue} /><SeamSide job="seam_nearest" x={1350} y={880} w={320} h={480} upTo={ease(t, 0.2, 2)} label="ON A ROUND PART" /></Layer><RealTag /></>],
  [23, (t) => <><Bg /><H1 text="RANDOM" color={C.orange} /><Sub text="no single line" /><Layer><SeamTop job="seam_random" x={700} y={620} s={10} upTo={ease(t, 0.2, 2)} color={C.orange} /><SeamSide job="seam_random" x={1350} y={880} w={320} h={480} upTo={ease(t, 0.2, 2)} /></Layer><RealTag /></>],
  [24, (t) => <><Bg panel /><H1 text="…BUT BUMPS ALL OVER" color={C.orange} /><Layer><SeamSide job="seam_random" x={960} y={880} w={360} h={520} /></Layer><RealTag /></>],
  [25, (t) => <><Bg /><H1 text="SCARF SEAM" color={C.teal} /><Sub text="newer versions · usually off" /></>],
  [26, (t) => { const k = inout(t, 0.4, 2); return <><Bg panel /><H1 text="RAMP IN, OVERLAP THE END" size={80} /><Layer><line x1={360} y1={620} x2={1560} y2={620} stroke={C.dim} strokeWidth={40} strokeLinecap="round" /><polygon points={`360,640 ${lerp(360, 900, k)},600 ${lerp(360, 1560, k)},600 ${lerp(360, 1560, k)},640`} fill={C.teal} /><polygon points={`1160,${600} 1560,600 1560,600 1160,640`} fill={C.yellow} opacity={ease(t, 2.4)} /></Layer><Label text="LIKE A SCARF JOINT IN WOODWORK" x={960} y={780} t0={1.2} size={40} color={C.ink} /><IL /></>; }],
  [27, (t) => <><Bg /><H1 text="SET PER FILAMENT" /><Sub text="in the filament settings" /><Layer><SetPanel x={580} y={380} path="FILAMENT · SETTINGS" rows={[['Scarf seam type', 'None', ease(t, 0.6)]]} /></Layer></>],
  [28, (t) => <><Bg panel /><H1 text="FOR ONE PRINT" color={C.yellow} /><Layer><SetPanel x={480} y={300} w={960} path="QUALITY · SEAM" rows={[['Seam position', 'Aligned'], ['Override filament scarf seam setting', ease(t, 1.5) > 0.5 ? '✓' : '☐', ease(t, 1.2)], ['Scarf seam type', ease(t, 3.4) > 0.5 ? 'Contour' : 'None', ease(t, 3.0)]]} /></Layer></>],
  [29, (t) => <><Bg /><H1 text="SMOOTH, CURVED WALLS" color={C.teal} /><Layer><SeamTop job="scarf" x={960} y={620} s={11} /></Layer><Label text="SCARF SEAM ON THE 30 MM CYLINDER" x={960} y={960} t0={0.5} size={30} /><RealTag /></>],
  [30, (t) => <><Bg panel /><H1 text="NOT INVISIBLE EVERY TIME" size={80} /><Pill text="TRY A ROUND BOX FIRST" x={960} y={600} anchor="center" t0={0.8} bg={C.yellow} size={56} /></>],
  [31, (t) => <><Bg /><H1 text="FULL CONTROL: PAINT IT" color={C.yellow} /><Layer><rect x={760} y={330} width={400} height={560} rx={30} fill={C.panel2} /><path d={`M 1120 ${lerp(860, 360, ease(t, 0.6, 2))} L 1120 860`} stroke={C.yellow} strokeWidth={18} strokeLinecap="round" /><circle cx={1120} cy={lerp(860, 360, ease(t, 0.6, 2))} r={26} fill="none" stroke={C.ink} strokeWidth={5} /></Layer><IL /></>],
  [32, (t) => <><Bg panel /><H1 text="SEAM PAINTING TOOL" color={C.yellow} /><Pill text="INSIDE CORNER" x={300} y={520} t0={0.6} bg={C.teal} size={56} /><Pill text="BACK EDGE" x={300} y={670} t0={1.6} bg={C.teal} size={56} /><Layer><rect x={1220} y={360} width={360} height={500} rx={30} fill={C.panel2} /><line x1={1560} y1={380} x2={1560} y2={840} stroke={C.yellow} strokeWidth={18} strokeLinecap="round" opacity={ease(t, 1.0)} /></Layer><IL /></>],
  // ---------- 2 IRONING ----------
  [33, () => <Chapter n={2} total={TOTAL} title="IRONING" icon={<Ironing x={0} y={0} s={5} iron={0.6} />} />],
  [34, (t) => <><Bg /><H1 text="A FLAT TOP = LINES SIDE BY SIDE" size={76} /><Layer><Ironing x={960} y={620} s={11} zoom={5} cx={-15} cy={15} k={pop(t, 0.2)} /></Layer><RealTag text="REAL SLICE · TOP LAYER OF A 40 MM BOX" /></>],
  [35, (t) => <><Bg panel /><H1 text="IRONING: ONE MORE SLOW PASS" size={80} /><Layer><Ironing x={960} y={620} s={11} zoom={5} cx={-15} cy={15} iron={ease(t, 0.3, 5)} /></Layer><RealTag text="REAL SLICE · IRONING PASS IN TEAL" /></>],
  [36, (t) => <><Bg /><H1 text="JUST A LITTLE FILAMENT" /><Pill text="10% FLOW · MOST BAMBU PRINTERS" x={960} y={520} anchor="center" t0={0.4} bg={C.teal} size={56} /></>],
  [37, (t) => <><Bg /><H1 text="JUST A LITTLE FILAMENT" /><Pill text="10% FLOW · MOST BAMBU PRINTERS" x={960} y={520} anchor="center" t0={-1} bg={C.teal} size={56} /><Pill text="P3C: 23%" x={960} y={680} anchor="center" t0={0.3} bg={C.yellow} size={56} /><Label text="0.20MM STANDARD PROFILES" x={960} y={820} t0={0.8} size={30} /></>],
  [38, (t) => <><Bg panel /><H1 text="FILLS THE VALLEYS" color={C.teal} /><Layer>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={560 + i * 160} cy={640} r={80} fill={C.orange} />)}<rect x={480} y={560 + lerp(80, 0, 0)} width={960} height={lerp(0, 80, ease(t, 0.6, 1.4))} fill={C.teal} opacity={0.8} /></Layer><IL /></>],
  [39, (t) => <><Bg /><H1 text="QUALITY › IRONING" color={C.teal} /><Sub text="off by default" /><Layer><SetPanel x={580} y={360} path="QUALITY · IRONING" rows={[['Ironing type', 'No ironing', ease(t, 0.6)]]} /></Layer></>],
  [40, (t) => <><Bg panel /><H1 text="TOPMOST SURFACE" color={C.teal} /><Sub text="the highest top of each object" /><Layer><SetPanel x={580} y={360} path="QUALITY · IRONING" rows={[['Ironing type', 'Topmost surface', 1]]} /></Layer></>],
  [41, (t) => <><Bg /><H1 text="TOP SURFACES" color={C.teal} /><Sub text="every flat area facing up" /><Layer><SetPanel x={580} y={360} path="QUALITY · IRONING" rows={[['Ironing type', 'Top surfaces', 1]]} /></Layer></>],
  [42, (t) => <><Bg panel /><H1 text="WHERE IT SHOWS" />{['SIGNS', 'COASTERS', 'BOX LIDS'].map((s, i) => <Pill key={s} text={s} x={260 + i * 500} y={560} t0={0.3 + i * 0.5} bg={C.teal} size={60} />)}</>],
  [43, (t) => <><Bg /><H1 text="TWO CATCHES" color={C.orange} /></>],
  [44, (t) => <><Bg panel /><H1 text="1  IT ADDS TIME" color={C.orange} /><Layer><Clock x={960} y={620} r={170} t={t} speed={3} color={C.orange} /></Layer></>],
  [45, (t) => <><Bg /><H1 text="2  FLAT TOPS, LEVEL WITH THE PLATE" size={70} color={C.orange} /><Layer><rect x={500} y={560} width={380} height={200} fill={C.panel2} /><rect x={500} y={540} width={380} height={20} fill={C.teal} /><Check x={690} y={440} s={0.9} k={pop(t, 0.6)} /></Layer></>],
  [46, (t) => <><Bg panel /><H1 text="CURVES AND SLOPES: NO SMOOTHING" size={70} /><Layer>{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={560 + i * 70} y={760 - i * 50} width={720 - i * 70} height={50} fill={C.panel2} stroke={C.dim} strokeWidth={2} />)}<Cross x={1450} y={420} s={1} k={pop(t, 2.0)} /></Layer><Label text="ONLY THE TINY STEPS GET TOUCHED" x={960} y={900} t0={1.0} size={36} /><IL /></>],
  [47, (t) => <><Bg /><H1 text="NOTHING FOR THE SIDES" /><Layer><rect x={760} y={360} width={400} height={500} rx={10} fill={C.panel2} /><rect x={760} y={360} width={400} height={18} fill={C.teal} /><Cross x={1300} y={600} s={1} k={pop(t, 0.6)} /></Layer></>],
  [48, (t) => <><Bg panel /><H1 text="SOME PRINTERS: A CLOG" color={C.red} /><Sub text="if it happens, turn it off for big tops" /><Layer><Nozzle x={960} y={600} s={1.6} /><circle cx={960} cy={560} r={40 + 6 * Math.sin(t * 6)} fill={C.red} opacity={0.5} /></Layer></>],
  [49, (t) => <><Bg /><H1 text="CAN'T RESCUE A BAD TOP" /><Layer><TopStack job="top5" x={960} y={820} n={1} hi="Bridge" /></Layer></>],
  [50, (t) => <><Bg panel /><H1 text="GAPS OR PILLOWING?" color={C.orange} /><Sub text="sort that first" /></>],
  [51, (t) => <><Bg /><H1 text="…WHICH IS NEXT" color={C.yellow} /></>],
  // ---------- 3 TOP SHELL LAYERS ----------
  [52, () => <Chapter n={3} total={TOTAL} title={'TOP SHELL\nLAYERS'} icon={<TopStack job="top5" x={0} y={60} s={3.4} gap={18} />} />],
  [53, (t) => <><Bg /><H1 text="LOW INFILL, BUMPY TOP" size={80} /><Layer><TopStack job="top5" x={760} y={860} n={ease(t, 0.2, 2) * 10} /><TopLegend x={1350} y={420} k={ease(t, 1.5)} /></Layer><RealTag text="REAL SLICE · 40 MM BLOCK · 10% INFILL · TOP 10 LAYERS" /></>],
  [54, (t) => <><Bg panel /><H1 text="PILLOWING" color={C.orange} /><Layer><path d={`M 460 640 ${Array.from({ length: 10 }, (_, i) => `Q ${520 + i * 100} ${560} ${560 + i * 100} 640`).join(' ')}`} fill="none" stroke={C.yellow} strokeWidth={18} /><rect x={460} y={640} width={1000} height={200} fill={C.panel2} /></Layer><IL /></>],
  [55, (t) => <><Bg /><H1 text="BRIDGING THE INFILL GAPS" size={80} /><Layer><TopStack job="top5" x={760} y={860} hi="Bridge" /><TopLegend x={1350} y={420} /></Layer><RealTag text="REAL SLICE · BRIDGING IN ORANGE" /></>],
  [56, (t) => <><Bg panel /><H1 text="SAG · CURL · HOLES" color={C.orange} /><Layer>{[0, 1, 2, 3].map((i) => <rect key={i} x={560 + i * 240} y={700} width={40} height={200} fill={C.dim} />)}<path d={`M 560 700 Q 700 ${700 + 60 * ease(t, 0.5)} 840 700 Q 980 ${700 + 60 * ease(t, 0.8)} 1120 700 Q 1260 ${700 + 60 * ease(t, 1.1)} 1400 700`} fill="none" stroke={C.orange} strokeWidth={16} /></Layer><IL /></>],
  [57, (t) => <><Bg /><H1 text="FIX: MORE TOP LAYERS" color={C.teal} /><Layer><TopStack job="top7" x={960} y={860} /></Layer><RealTag /></>],
  [58, (t) => <><Bg panel /><H1 text="STRENGTH › TOP/BOTTOM SHELLS" size={76} color={C.teal} /><Layer><SetPanel x={580} y={360} path="STRENGTH · TOP/BOTTOM SHELLS" rows={[['Top shell layers', '5', ease(t, 0.6)], ['Top shell thickness', '1.0 mm']]} /></Layer></>],
  [59, (t) => <><Bg /><H1 text="0.20MM STANDARD" /><Pill text="5 LAYERS OR 1.0 MM" x={960} y={480} anchor="center" t0={0.4} bg={C.teal} size={60} /><Label text="WHICHEVER IS THICKER" x={960} y={620} t0={1.5} size={44} color={C.ink} /></>],
  [60, (t) => <><Bg panel /><H1 text="TRY 6 OR 7" color={C.yellow} /><Layer><TopStack job="top5" x={620} y={860} s={5.4} gap={34} label="5 TOP LAYERS" /><TopStack job="top7" x={1300} y={860} s={5.4} gap={34} k={pop(t, 0.6)} label="7 TOP LAYERS" /></Layer><RealTag /></>],
  [61, (t) => <><Bg /><H1 text="EACH LAYER COVERS THE ONE BEFORE" size={74} /><Layer><TopStack job="top7" x={960} y={860} n={4 + ease(t, 0.2, 3) * 6} /></Layer><RealTag /></>],
  [62, (t) => <><Bg panel /><H1 text="A LITTLE MORE INFILL HELPS" size={80} /><Sub text="smaller gaps under the top" /></>],
  [63, (t) => <><Bg /><H1 text="CHECK YOUR COOLING" color={C.blue} /><Sub text="bridging lines need air to set" /><Layer><g transform={`translate(960 640) rotate(${t * 400})`}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={0} cy={-90} rx={40} ry={90} fill={C.blue} transform={`rotate(${i * 90})`} />)}</g><circle cx={960} cy={640} r={30} fill={C.ink} /></Layer></>],
  [64, (t) => <><Bg panel /><H1 text="CLEAN TOPS? LEAVE IT" color={C.green} /><Layer><Check x={960} y={600} s={1.6} k={pop(t, 0.3)} /></Layer></>],
  [65, (t) => <><Bg /><H1 text="EXTRA LAYERS COST" /><Pill text="FILAMENT" x={500} y={560} t0={0.3} bg={C.orange} size={60} /><Pill text="TIME" x={1100} y={560} t0={0.7} bg={C.orange} size={60} /></>],
  [66, (t) => <><Bg panel /><H1 text="TOP LAYERS = STRENGTH TOO" size={80} /><Layer><Card x={960} y={620} w={760} h={320} title="WALLS VS INFILL" sub="the earlier video" accent={C.teal} k={pop(t, 0.3)} /></Layer></>],
  [67, (t) => <><Bg panel /><Layer><Card x={960} y={560} w={760} h={320} title="WALLS VS INFILL" sub="the earlier video" accent={C.teal} /></Layer><Pill text="LINKED IN THE DESCRIPTION" x={960} y={830} anchor="center" t0={0.2} bg={C.yellow} size={46} /></>],
  [68, (t) => <><Bg /><Recap t={t} upTo={3} /></>],
  [69, (t) => <><Bg panel /><H1 text="NEXT" color={C.yellow} />{['THIN DETAILS', 'FIT', 'TEXTURE', 'SEVERAL PARTS'].map((s, i) => <Pill key={s} text={s} x={200 + (i % 2) * 760} y={360 + Math.floor(i / 2) * 180} t0={0.3 + i * 0.6} bg={[C.orange, C.green, C.red, C.yellow][i]} size={60} />)}</>],
  // ---------- 4 WALL GENERATOR ----------
  [70, () => <Chapter n={4} total={TOTAL} title={'WALL\nGENERATOR'} icon={<Ribs job="arachne" x={0} y={0} s={5} colorByWidth={1} />} />],
  [71, (t) => <><Bg /><H1 text="QUALITY › WALL GENERATOR" size={80} color={C.teal} /><Layer><SetPanel x={580} y={360} path="QUALITY · WALLS" rows={[['Wall generator', 'Classic', ease(t, 0.6)]]} /></Layer></>],
  [72, (t) => <><Bg panel /><H1 text="CLASSIC: FIXED LINE WIDTHS" size={80} /><Layer><Ribs job="classic" x={960} y={600} k={pop(t, 0.2)} label="SIX THIN RIBS, 0.5 TO 1.6 MM WIDE (CLOSE-UP)" /></Layer><RealTag /></>],
  [73, (t) => <><Bg /><H1 text="FINE ON MOST PARTS" color={C.green} /><Layer><Check x={960} y={600} s={1.4} k={pop(t, 0.3)} /></Layer></>],
  [74, (t) => <><Bg panel /><H1 text="THIN FEATURES: GAPS + FILLER LINES" size={72} /><Layer><Ribs job="classic" x={960} y={600} /></Layer><Label text="ORANGE = GAP FILL" x={960} y={1000} t0={0.8} size={32} color={C.orange} /><RealTag /></>],
  [75, (t) => <><Bg /><H1 text="ARACHNE: WIDTHS FIT THE SPACE" size={78} color={C.orange} /><Layer><Ribs job="arachne" x={960} y={600} k={pop(t, 0.2)} /></Layer><RealTag /></>],
  [76, (t) => <><Bg panel /><H1 text="THIN WALL → THINNER LINES" size={80} /><Layer><Ribs job="arachne" x={960} y={600} colorByWidth={ease(t, 0.5)} /></Layer><RealTag /></>],
  [77, (t) => <><Bg /><H1 text="WIDE WALL → WIDER LINES" size={80} /><Layer><Ribs job="arachne" x={960} y={600} colorByWidth={1} /></Layer><RealTag /></>],
  [78, (t) => <><Bg panel /><H1 text="MORE SOLID, MORE COMPLETE" size={80} /><Layer><Ribs job="classic" x={960} y={430} s={30} win={6} label="CLASSIC" /><Ribs job="arachne" x={960} y={790} s={30} win={6} label="ARACHNE" /></Layer><RealTag /></>],
  [79, (t) => <><Bg /><H1 text="TEXT + SMALL DETAILS" color={C.orange} /><Layer><text x={960} y={700} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={260} fill="none" stroke={C.orange} strokeWidth={6}>Abc</text></Layer></>],
  [80, (t) => <><Bg panel /><H1 text="SEE IT IN THE PREVIEW" /></>],
  [81, (t) => <><Bg /><H1 text="VIEW: LINE WIDTH" color={C.yellow} /><Layer><Ribs job="arachne" x={860} y={600} colorByWidth={1} /></Layer><Layer>{[['UNDER 0.30', C.red], ['0.30–0.38', C.orange], ['0.38–0.44', C.teal], ['OVER 0.44 MM', C.blue]].map(([l, c], i) => <g key={l} opacity={ease(t, 0.4 + i * 0.2)}><rect x={1560} y={420 + i * 70} width={40} height={30} rx={6} fill={c} /><text x={1615} y={446 + i * 70} fontFamily="Nunito" fontWeight={900} fontSize={28} fill={C.ink}>{l}</text></g>)}</Layer><RealTag text="REAL LINE WIDTHS FROM THE SLICE" /></>],
  [82, (t) => <><Bg panel /><H1 text="NOT BETTER FOR EVERYTHING" size={80} /></>],
  [83, (t) => <><Bg /><H1 text="SIMPLE BOXY PARTS" /><Sub text="some find Classic gives more even outer walls" /><Layer><rect x={760} y={400} width={400} height={400} rx={10} fill="none" stroke={C.teal} strokeWidth={14} /></Layer></>],
  [84, (t) => <><Bg panel /><H1 text="A GOOD RULE" color={C.yellow} /><Pill text="PLAIN SHAPES → CLASSIC" x={200} y={420} t0={0.4} bg={C.teal} size={56} /><Pill text="GAPS IN THIN BITS → ARACHNE" x={200} y={580} t0={2.6} bg={C.orange} size={56} /></>],
  // ---------- 5 HOLES ----------
  [85, () => <Chapter n={5} total={TOTAL} title={'X-Y HOLE\nCOMPENSATION'} icon={<Hole x={0} y={0} />} />],
  [86, (t) => <><Bg /><H1 text="HOLES COME OUT SMALL" color={C.orange} /><Layer><Bolt x={960} y={520} dy={-lerp(80, 0, ease(t, 0.3, 1))} /><rect x={760} y={680} width={400} height={60} fill={C.panel2} /><rect x={905} y={680} width={110} height={60} fill={C.bg} /><Cross x={1250} y={500} s={0.9} k={pop(t, 1.4)} /></Layer><IL /></>],
  [87, (t) => <><Bg panel /><H1 text="PART OF IT IS THE FILE" /></>],
  [88, (t) => <><Bg /><H1 text="STL = STRAIGHT EDGES" color={C.teal} /><Layer><Facets x={960} y={620} r={260} n={7} k={ease(t, 0.3)} /></Layer><Label text="EDGES SIT JUST INSIDE THE REAL CIRCLE · NOT TO SCALE" x={960} y={960} t0={1.4} size={32} color={C.ink} /></>],
  [89, (t) => <><Bg panel /><H1 text="+ A LITTLE SHRINKING" color={C.orange} /><Layer><circle cx={960} cy={620} r={lerp(260, 230, ease(t, 0.4, 1.5))} fill="none" stroke={C.orange} strokeWidth={14} /><circle cx={960} cy={620} r={260} fill="none" stroke={C.sub} strokeWidth={6} strokeDasharray="12 10" /></Layer><IL /></>],
  [90, (t) => <><Bg /><H1 text="X-Y HOLE COMPENSATION" color={C.teal} /></>],
  [91, (t) => <><Bg panel /><H1 text="QUALITY › PRECISION" color={C.teal} /><Layer><SetPanel x={580} y={360} path="QUALITY · PRECISION" rows={[['X-Y hole compensation', '0 mm', ease(t, 0.6)], ['X-Y contour compensation', '0 mm'], ['Elephant foot compensation', '0.15 mm']]} /></Layer></>],
  [92, (t) => <><Bg /><H1 text="POSITIVE = EDGE PUSHED OUT" size={80} /><Layer><Hole x={960} y={620} s={52} comp={inout(t, 0.4, 1.4)} /></Layer><RealTag text="REAL SLICE · 8 MM HOLE · 0 VS 0.1 MM (TEAL → YELLOW)" /></>],
  [93, (t) => <><Bg panel /><H1 text="EVERY SIDE → ABOUT TWICE AS WIDE" size={72} /><Layer><HoleZoom x={700} y={620} show1={ease(t, 0.5)} /><TX x={1450} y={540} size={46} fill={C.ink}>TEAL: 0 · YELLOW: 0.1 MM</TX><TX x={1450} y={640} size={46} fill={C.yellow} k={ease(t, 1.0)}>HOLE 8.42 → 8.62 MM</TX><TX x={1450} y={720} size={30} fill={C.sub} k={ease(t, 1.4)}>(CENTRE OF THE WALL LINE)</TX></Layer><RealTag text="MEASURED FROM THE REAL SLICE" /></>],
  [94, (t) => <><Bg /><H1 text="START WITH 0.05 MM" color={C.yellow} /><Layer><SetPanel x={580} y={400} path="QUALITY · PRECISION" rows={[['X-Y hole compensation', '0.05 mm', 1]]} /></Layer></>],
  [95, (t) => <><Bg panel /><H1 text="≈ 0.1 MM WIDER ACROSS" color={C.yellow} /></>],
  [96, (t) => <><Bg /><H1 text="PRINT A TEST, THEN ADJUST" size={80} /><Layer><Bolt x={960} y={520} dy={lerp(-80, 60, ease(t, 0.5, 1.2))} /><rect x={760} y={680} width={400} height={60} fill={C.panel2} /><rect x={895} y={680} width={130} height={60} fill={C.bg} /><Check x={1250} y={500} s={0.9} k={pop(t, 1.8)} /></Layer><IL /></>],
  [97, (t) => <><Bg panel /><H1 text="ONE CATCH" color={C.orange} /></>],
  [98, (t) => <><Bg /><H1 text="HOLES UP THROUGH THE LAYERS" size={78} /><Layer>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={560} y={800 - i * 60} width={800} height={52} fill={C.panel2} stroke={C.dim} />)}<rect x={920} y={440} width={80} height={412} fill={C.bg} /><Check x={960} y={360} s={0.9} k={pop(t, 0.8)} /></Layer><IL /></>],
  [99, (t) => <><Bg panel /><H1 text="ON ITS SIDE: USUALLY NO CHANGE" size={74} /><Layer>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={560} y={800 - i * 60} width={800} height={52} fill={C.panel2} stroke={C.dim} />)}<circle cx={960} cy={650} r={90} fill={C.bg} /><Cross x={960} y={360} s={0.9} k={pop(t, 0.8)} /></Layer><IL /></>],
  [100, (t) => <><Bg /><H1 text="X-Y CONTOUR COMPENSATION" size={80} color={C.blue} /><Layer><rect x={lerp(660, 640, ease(t, 0.6))} y={lerp(380, 360, ease(t, 0.6))} width={lerp(600, 640, ease(t, 0.6))} height={lerp(480, 520, ease(t, 0.6))} rx={20} fill="none" stroke={C.blue} strokeWidth={10} /></Layer><IL /></>],
  [101, (t) => <><Bg panel /><H1 text="THE OUTSIDE OF THE PART" color={C.blue} /></>],
  [102, (t) => <><Bg /><H1 text="CAREFUL: THE WHOLE OUTSIDE" color={C.orange} size={80} /><Sub text="a part that fits into something can end up wrong" /></>],
  [103, (t) => <><Bg panel /><H1 text="DESIGNING? ADD THE GAP" color={C.teal} /></>],
  [104, (t) => <><Bg /><Layer><Card x={960} y={560} w={760} h={320} title="EVERY KIND OF LID" sub="how much gap to leave" accent={C.yellow} k={pop(t, 0.2)} /></Layer><Pill text="LINKED IN THE DESCRIPTION" x={960} y={830} anchor="center" t0={0.8} bg={C.yellow} size={46} /></>],
  // ---------- 6 FUZZY SKIN ----------
  [105, () => <Chapter n={6} total={TOTAL} title={'FUZZY\nSKIN'} icon={<Fuzzy x={0} y={0} s={6} />} />],
  [106, (t) => <><Bg /><H1 text="THE NOZZLE WOBBLES IN AND OUT" size={78} /><Layer><Fuzzy x={960} y={620} s={13} fuzz={ease(t, 0.5, 1.5)} /></Layer><RealTag text="REAL SLICE · OUTER WALL · PLAIN → FUZZY" /></>],
  [107, (t) => <><Bg panel /><H1 text="HIDES LAYER LINES · ADDS GRIP" size={76} />{['HANDLES', 'POTS', 'PHONE STANDS'].map((s, i) => <Pill key={s} text={s} x={260 + i * 500} y={600} t0={1.0 + i * 0.5} bg={C.orange} size={56} />)}</>],
  [108, (t) => <><Bg /><H1 text="OTHERS › FUZZY SKIN" color={C.orange} /><Sub text="off by default" /><Layer><SetPanel x={580} y={380} path="OTHERS · FUZZY SKIN" rows={[['Fuzzy skin', 'None', ease(t, 0.6)]]} /></Layer></>],
  [109, (t) => <><Bg panel /><H1 text="WHICH WALLS" color={C.orange} />{['CONTOUR', 'CONTOUR AND HOLE', 'ALL WALLS'].map((s, i) => <Pill key={s} text={s} x={200} y={340 + i * 150} t0={0.3 + i * 1.2} bg={i === 0 ? C.orange : C.panel2} fg={i === 0 ? C.bg : C.ink} size={56} />)}<Label text="← ONLY THE OUTSIDE" x={1050} y={380} t0={0.8} size={36} color={C.ink} anchor="left" /></>],
  [110, (t) => <><Bg /><H1 text="THICKNESS = HOW FAR IT MOVES" size={78} /><Layer><Fuzzy x={960} y={620} s={13} /></Layer><RealTag /></>],
  [111, (t) => <><Bg panel /><Layer><SetPanel x={580} y={380} path="OTHERS · FUZZY SKIN" rows={[['Fuzzy skin', 'Contour'], ['Fuzzy skin thickness', '0.3 mm', 1], ['Fuzzy skin point distance', '0.8 mm']]} /></Layer></>],
  [112, (t) => <><Bg /><Layer><SetPanel x={580} y={380} path="OTHERS · FUZZY SKIN" rows={[['Fuzzy skin', 'Contour'], ['Fuzzy skin thickness', '0.3 mm'], ['Fuzzy skin point distance', '0.8 mm', 1]]} /></Layer><Label text="HOW FAR APART THE BUMPS ARE" x={960} y={820} t0={0.5} size={40} color={C.ink} /></>],
  [113, (t) => <><Bg panel /><H1 text="NOT ON SURFACES THAT FIT" color={C.red} size={80} /></>],
  [114, (t) => <><Bg /><H1 text="BUMPIER = MAY NOT FIT" color={C.red} /><Layer><Fuzzy x={760} y={620} s={10} /><Cross x={1350} y={600} s={1.2} k={pop(t, 1.0)} /></Layer><RealTag /></>],
  [115, (t) => <><Bg panel /><H1 text="WALLS ONLY" /><Sub text="flat tops and bottoms stay as normal" /></>],
  // ---------- 7 PRINT SEQUENCE ----------
  [116, () => <Chapter n={7} total={TOTAL} title={'PRINT\nSEQUENCE'} icon={<Sequence4 mode="byobject" x={0} y={40} s={4} progress={0.6} />} />],
  [117, (t) => <><Bg /><H1 text="DEFAULT: BY LAYER" color={C.teal} /><Layer><Sequence4 mode="bylayer" x={960} y={760} s={13} progress={ease(t, 0.3, 8) * 0.5} /></Layer><RealTag text="REAL PRINT ORDER FROM THE SLICE · FOUR 10 MM CUBES" /></>],
  [118, (t) => <><Bg panel /><H1 text="LAYER 1 OF EVERY PART, THEN LAYER 2…" size={70} /><Layer><Sequence4 mode="bylayer" x={960} y={760} s={13} progress={0.08 + ease(t, 0.1, 4) * 0.5} /></Layer><RealTag text="REAL PRINT ORDER FROM THE SLICE" /></>],
  [119, (t) => <><Bg /><H1 text="TRAVEL EVERY LAYER = STRINGS" size={78} color={C.orange} /><Layer><Sequence4 mode="bylayer" x={960} y={760} s={13} progress={0.6} />{[0, 1, 2].map((i) => <path key={i} d={`M ${800 + i * 110} ${600 - i * 20} Q ${855 + i * 110} ${560} ${910 + i * 110} ${600 - i * 20}`} stroke={C.ink} strokeWidth={2} fill="none" opacity={ease(t, 0.8 + i * 0.2)} />)}</Layer><IL /></>],
  [120, (t) => <><Bg panel /><H1 text="ONE FAILS, ALL CAN GO" color={C.red} /><Layer><Sequence4 mode="bylayer" x={960} y={760} s={13} progress={0.7} /><Cross x={1350} y={500} s={1} k={pop(t, 0.8)} /></Layer></>],
  [121, (t) => <><Bg /><H1 text="FOUR FIGURES, STRINGS BETWEEN" size={78} /><Layer>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${520 + i * 300} 700)`}><circle cy={-160} r={44} fill={C.teal} /><path d="M -60 -110 Q 0 -130 60 -110 L 80 40 L -80 40 Z" fill={C.teal} /></g>)}{[0, 1, 2].map((i) => <path key={i} d={`M ${560 + i * 300} 560 Q ${670 + i * 300} ${620} ${780 + i * 300} 560`} stroke={C.ink} strokeWidth={3} fill="none" opacity={ease(t, 0.8 + i * 0.3)} />)}</Layer><IL /></>],
  [122, (t) => <><Bg panel /><H1 text="BY OBJECT: ONE WHOLE PART AT A TIME" size={70} color={C.yellow} /><Layer><Sequence4 mode="byobject" x={960} y={760} s={13} progress={ease(t, 0.5, 5)} /></Layer><RealTag text="REAL PRINT ORDER FROM THE SLICE" /></>],
  [123, (t) => <><Bg /><H1 text="LESS TRAVEL · ONE FAILURE ≠ WHOLE PLATE" size={64} /><Layer><Sequence4 mode="byobject" x={960} y={760} s={13} progress={0.5 + ease(t, 0.1, 3.5) * 0.5} /></Layer><RealTag /></>],
  [124, (t) => <><Bg panel /><H1 text="THERE'S A LIMIT" color={C.orange} /></>],
  [125, (t) => <><Bg /><H1 text="THE WHOLE TOOLHEAD NEEDS ROOM" size={76} /><Layer><Toolhead x={lerp(700, 1150, inout(t, 0.4, 2))} y={560} /><rect x={560} y={760} width={200} height={140} fill={C.teal} /><rect x={1180} y={830} width={120} height={70} fill={C.dim} /><rect x={400} y={900} width={1120} height={20} fill={C.panel2} /></Layer><IL /></>],
  [126, (t) => <><Bg panel /><H1 text="SPACE APART · ONLY THE LAST ONE TALL" size={70} /><Layer>{[0, 1, 2].map((i) => <rect key={i} x={560 + i * 300} y={i === 2 ? 520 : 760} width={160} height={i === 2 ? 380 : 140} fill={i === 2 ? C.yellow : C.teal} opacity={pop(t, 0.3 + i * 0.4)} />)}<rect x={400} y={900} width={1120} height={20} fill={C.panel2} /></Layer><IL /></>],
  [127, (t) => <><Bg /><H1 text="HOW TALL? DEPENDS ON THE PRINTER" size={74} /></>],
  [128, (t) => <><Bg panel /><H1 text="BEFORE YOU PRINT" color={C.yellow} />{['PICK THE RIGHT PRINTER', 'SPREAD THE PARTS OUT', 'FIX EVERY CLEARANCE WARNING'].map((s, i) => <Pill key={s} text={s} x={200} y={340 + i * 150} t0={0.3 + i * 1.6} bg={[C.teal, C.teal, C.orange][i]} size={54} />)}</>],
  // ---------- BONUS ----------
  [129, (t) => <><Bg /><H1 text="THE ONE ALREADY ON" color={C.yellow} center y={420} /><Layer><QMark x={960} y={720} s={0.8} k={1 - ease(t, 1.2)} /></Layer></>],
  [130, (t) => <><Bg panel /><H1 text="ELEPHANT FOOT COMPENSATION" size={80} color={C.yellow} /><Layer><SetPanel x={580} y={360} path="QUALITY · PRECISION" rows={[['X-Y hole compensation', '0 mm'], ['X-Y contour compensation', '0 mm'], ['Elephant foot compensation', '0.15 mm', ease(t, 0.8)]]} /></Layer></>],
  [131, (t) => <><Bg /><H1 text="THE FIRST LAYER SPREADS" /><Layer>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i === 0 ? 660 - 30 * ease(t, 0.6) : 660} y={820 - i * 60} width={i === 0 ? 600 + 60 * ease(t, 0.6) : 600} height={52} rx={8} fill={i === 0 ? C.orange : C.teal} />)}<rect x={560} y={872} width={800} height={20} fill={C.panel2} /></Layer><IL /></>],
  [132, (t) => <><Bg panel /><H1 text="A BIT WIDER AT THE BOTTOM" size={80} /><Layer><Foot job="ef0" x={960} y={600} s={70} k={pop(t, 0.2)} label="NO COMPENSATION: LAYER 1 (ORANGE) VS LAYER 5" /></Layer><RealTag text="REAL SLICE · CORNER OF A 40 MM BOX · LINE CENTRES" /></>],
  [133, (t) => <><Bg /><H1 text="THIS SHRINKS LAYER 1 A TOUCH" size={80} /><Layer><Foot job="ef0" x={560} y={600} s={55} label="0 MM" /><Foot job="ef15" x={1360} y={600} s={55} k={pop(t, 0.6)} label="0.15 MM" /></Layer><RealTag text="REAL SLICE · LAYER 1 WALL 39.5 → 39.2 MM ACROSS" /></>],
  [134, (t) => <><Bg panel /><H1 text="ALREADY ON FOR MOST" color={C.green} />{[['P3C', '0.18 MM'], ['P2S · X1C · P1P', '0.15 MM'], ['A1', '0.075 MM']].map(([a, b], i) => <React.Fragment key={a}><Pill text={a} x={360} y={340 + i * 140} t0={0.3 + i * 0.4} bg={C.teal} size={50} /><Label text={b} x={1300} y={370 + i * 140} t0={0.5 + i * 0.4} size={50} color={C.ink} /></React.Fragment>)}<Label text="0.20MM STANDARD · 0.4 NOZZLE" x={960} y={900} t0={1.2} size={30} /></>],
  [135, (t) => <><Bg panel /><H1 text="ALREADY ON FOR MOST" color={C.green} />{[['P3C', '0.18 MM'], ['P2S · X1C · P1P', '0.15 MM'], ['A1', '0.075 MM'], ['A1 MINI', '0']].map(([a, b], i) => <React.Fragment key={a}><Pill text={a} x={360} y={300 + i * 130} t0={i === 3 ? 0.3 : -1} bg={i === 3 ? C.orange : C.teal} size={50} /><Label text={b} x={1300} y={330 + i * 130} t0={i === 3 ? 0.5 : -1} size={50} color={C.ink} /></React.Fragment>)}<Label text="0.20MM STANDARD · 0.4 NOZZLE" x={960} y={900} t0={-1} size={30} /></>],
  [136, (t) => <><Bg /><H1 text="LID CATCHES AT THE BOTTOM?" size={80} color={C.yellow} /><Sub text="this is the number to look at" /></>],
  [137, (t) => <><Bg panel /><Layer><Card x={960} y={560} w={760} h={320} title="7 PRINT FAILS" sub="the other elephant foot fixes" accent={C.orange} k={pop(t, 0.2)} /></Layer><Pill text="LINKED BELOW" x={960} y={830} anchor="center" t0={0.8} bg={C.yellow} size={46} /></>],
  // ---------- WRAP-UP ----------
  [138, (t) => <><Bg /><H1 text="SO THAT'S SEVEN" /></>],
  [139, (t) => <><Bg /><Recap t={t} upTo={1} /></>],
  [140, (t) => <><Bg /><Recap t={t} upTo={2} /></>],
  [141, (t) => <><Bg /><Recap t={t} upTo={3} /></>],
  [142, (t) => <><Bg /><Recap t={t} upTo={4} /></>],
  [143, (t) => <><Bg /><Recap t={t} upTo={5} /></>],
  [144, (t) => <><Bg /><Recap t={t} upTo={6} /></>],
  [145, (t) => <><Bg /><Recap t={t} upTo={7} /></>],
  [146, (t) => <><Bg panel /><H1 text="LEFT OUT ON PURPOSE" />{['SUPPORTS', 'WALL COUNT', 'BRIMS'].map((s, i) => <Pill key={s} text={s} x={260 + i * 500} y={540} t0={0.3 + i * 0.6} bg={C.panel2} fg={C.ink} size={56} />)}<Label text="EACH HAS ITS OWN VIDEO ON THE CHANNEL" x={960} y={760} t0={2.2} size={40} color={C.ink} /></>],
  [147, (t) => <><Bg /><H1 text="NOT ALL ON, ALL THE TIME" /></>],
  [148, (t) => <><Bg panel /><H1 text="CHANGE ONE · PREVIEW · TEST" color={C.yellow} size={80} />{['CHANGE ONE', 'CHECK THE PREVIEW', 'PRINT A SMALL TEST'].map((s, i) => <Pill key={s} text={s} x={200} y={340 + i * 150} t0={0.3 + i * 0.9} bg={C.teal} size={56} />)}</>],
  [149, (t) => <><Bg /><H1 text="SAVE YOUR OWN PRESET" color={C.teal} /><Layer><rect x={760} y={480} width={400} height={110} rx={24} fill={C.teal} opacity={pop(t, 0.3)} /><TX x={960} y={550} size={44} fill={C.bg} k={pop(t, 0.3)}>SAVE PRESET</TX></Layer></>],
  [150, (t) => <><Bg panel /><H1 text="OR JUST ONE PART" /></>],
  [151, (t) => <><Bg /><H1 text="RIGHT-CLICK › ADD SETTINGS" size={80} color={C.yellow} /><Layer><rect x={600} y={340} width={420} height={420} rx={20} fill={C.panel} />{['Plate 1', '  pot.stl', '  lid.stl'].map((s, i) => <text key={s} x={630} y={400 + i * 60} fontFamily="Nunito" fontWeight={900} fontSize={32} fill={i === 1 ? C.yellow : C.ink}>{s}</text>)}<g opacity={ease(t, 0.8)}><rect x={900} y={430} width={380} height={160} rx={14} fill={C.panel2} /><text x={930} y={480} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.ink}>Add settings ›</text><text x={930} y={540} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.sub}>Others › Fuzzy skin</text></g></Layer><IL /></>],
  [152, (t) => <><Bg panel /><H1 text="FUZZY POT, SMOOTH LID" /><Layer><Fuzzy x={760} y={640} s={9} /><Ribs job="classic" x={0} y={0} k={0} /><rect x={1180} y={560} width={360} height={60} rx={20} fill={C.teal} opacity={pop(t, 0.5)} /></Layer></>],
  [153, (t) => <><Bg /><H1 text="PRINT SEQUENCE = WHOLE PLATE" size={80} /></>],
  // ---------- OUTRO ----------
  [154, (t) => <><Bg /><H1 text="WHICH ONE FIRST?" center y={360} size={110} color={C.yellow} /></>],
  [155, (t) => <><Bg panel /><H1 text="TELL ME IN THE COMMENTS" center y={420} size={96} /></>],
  [156, (t) => <><Bg panel /><H1 text="LIKE · SHARE · SUBSCRIBE" center y={300} size={90} /><Pill text="LIKE" x={480} y={620} anchor="center" t0={0.6} bg={C.yellow} size={58} /><Pill text="SHARE" x={960} y={620} anchor="center" t0={1.4} bg={C.teal} size={58} /><Pill text="SUBSCRIBE" x={1440} y={620} anchor="center" t0={3.6} bg={C.orange} size={58} /></>],
];

const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const Settings7: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((SENT[i][0] - 0.1) * fps)));
  const end = Math.round(DURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={render} /></Sequence>)}
      {withAudio && <Audio src={staticFile('settings7/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const S7_DURATION = DURATION;
