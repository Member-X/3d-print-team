// PipLong.tsx — "Print-in-Place: How Hinges Print Already Moving" (Long, 1920x1080).
// Layerling sections play real footage (public/pip/<SECTION>.mp4, layerling-recorder/pip-long.mjs), stretched to the section.
// Teaching sections are motion-graphics beats keyed to sentence indexes (timeline.ts). Rendered silent; sound mixed after.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, inout, pop, lerp, H1, Sub, Pill, Label, Bg, Layer, Check, Cross, QMark, Nozzle, Slider } from '../adaptive/kit';
import { TX } from '../veterans/vkit';
import { Arrow } from '../infill/ikit';
import { PT } from './timeline';
import { Knuckle, DroopPin, Angle45, ElephantFoot, SliceGap, SlopeSteps, Hole, Links, List, Strands, Icon, PART, SOCK, AIR } from './pkit';

const FPS = 30;
const SEC = PT.sections as unknown as [string, number, number][];
const S = PT.sent as unknown as [number, number][];
const secOf = (name: string) => SEC.find(([n]) => n === name)!;
const o = (i: number, b: number) => S[i][0] - S[b][0];

// ---------- footage ----------
const FOOT = ['HOOK', 'DRAW THE FISH', 'FLEXI JOINTS', 'CLEARANCE AND SWING', 'MAKE LINKS', 'SEE THE JOINT', 'TWEAK IT', 'FOLDING KEYCHAIN', 'FOLD SETTINGS', 'THE HINGE SHAPE', 'A CLEARANCE TEST', 'CHECK BEFORE YOU PRINT', 'CHOOSING A HINGE', 'OUTRO'];
const Footage: React.FC<{ src: string; dur: number }> = ({ src, dur }) => {
  const len = (PT.clipDur as Record<string, number>)[src];
  const rate = Math.max(0.5, Math.min(2, (len - 0.35) / dur));
  return <OffthreadVideo src={staticFile(`pip/${src}.mp4`)} muted playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};
const Tag: React.FC<{ text: string; color?: string }> = ({ text, color = C.yellow }) => { const t = useT(); return <div style={{ position: 'absolute', left: 40, bottom: 34, background: 'rgba(19,32,59,0.88)', color, fontFamily: 'Nunito', fontWeight: 900, fontSize: 30, padding: '10px 22px', borderRadius: 14, opacity: ease(t, 0.3) }}>{text}</div>; };
const Title: React.FC<{ a: string; b?: string }> = ({ a, b }) => { const t = useT(); return <div style={{ position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', opacity: ease(t, 0.2) * (1 - ease(t, 9, 1)) }}><span style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 96, color: '#fff', WebkitTextStroke: '12px #13203b', paintOrder: 'stroke fill' }}>{a}</span>{b && <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 70, color: C.yellow, WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill' }}>{b}</div>}</div>; };
const OVER: Record<string, (t: number) => React.ReactNode> = {
  HOOK: () => <><Title a="PRINTED ALREADY" b="ASSEMBLED" /><Tag text="LAYERLING PREVIEW · REAL JOINTS, NOT A PRINT" /></>,
  'DRAW THE FISH': () => <Tag text="FLEXI JOINTS NEED ≈ 6 MM HIGH · 12 MM WIDE AT THE JOINTS" />,
  'SEE THE JOINT': (t) => <><Tag text="SECTION VIEW: KNUCKLE · SOCKET · 0.4 MM GAP" /></>,
  'FOLDING KEYCHAIN': () => <Tag text="FOLDING: ≈ 5 MM HIGH · 15–20 MM WIDE AT THE HINGES" />,
  'THE HINGE SHAPE': () => <Tag text="SHAPES › HINGE · STYLE: WITH CONES · NO PIN, NO BRIDGE" />,
  'A CLEARANCE TEST': (t) => <div style={{ position: 'absolute', right: 40, top: 160, display: 'flex', flexDirection: 'column', gap: 18 }}>{[['0.3 MM', C.orange], ['0.4 MM', C.teal], ['0.5 MM', C.blue]].map(([s, c], i) => <div key={s} style={{ background: c, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 44, padding: '12px 30px', borderRadius: 40, scale: `${pop(t, 1 + i * 0.6)}` }}>{s}</div>)}<div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 26, color: C.ink, background: 'rgba(19,32,59,0.85)', padding: '8px 14px', borderRadius: 10, opacity: ease(t, 6) }}>THE SMALLEST GAP THAT MOVES + HOLDS</div></div>,
  'CHOOSING A HINGE': () => <><Tag text="LEFT: LID HINGE + FILAMENT PIN · RIGHT: PRINT-IN-PLACE HINGE" /></>,
  OUTRO: () => <Tag text="LAYERLING PREVIEW" />,
};

// ---------- motion beats (sentence index → scene) ----------
type BeatDef = [number, (t: number) => React.ReactNode];
const B: BeatDef[] = [
  // SETUP
  [4, (t) => <><Bg /><H1 text="PRINT-IN-PLACE" color={C.yellow} /><Sub text="parts print already put together" /><Layer><Links x={560} y={620} t={t} k={pop(t, 0.3)} /></Layer></>],
  [6, (t) => <><Bg panel /><H1 text="THREE TRICKS" />{['THE GAP', 'THE SHAPE', 'PRINT IT RIGHT'].map((s, i) => <Pill key={s} text={`${i + 1}  ${s}`} x={200} y={330 + i * 150} t0={0.4 + i * 0.4} bg={[C.yellow, C.orange, C.teal][i]} size={60} />)}</>],
  [7, (t) => <><Bg /><H1 text="THEN BUILD TWO IN LAYERLING" size={80} /><Sub text="a free CAD program in your browser" /><Layer><Links x={300} y={620} n={4} t={t} k={pop(t, o(8, 7) + 0.2)} /><g opacity={ease(t, o(8, 7) + 1.2)}>{[0, 1, 2, 3].map((i) => <rect key={i} x={1100 + i * 150} y={600 - Math.abs(Math.sin(t * 2)) * 30 * (i % 2 ? 1 : -1)} width={140} height={60} rx={20} fill={SOCK} />)}</g></Layer><Pill text="SIDE TO SIDE" x={420} y={800} t0={o(8, 7) + 0.6} bg={C.orange} size={44} /><Pill text="FOLDS UP AND DOWN" x={1080} y={800} t0={o(8, 7) + 1.4} bg={C.blue} fg={C.ink} size={44} /></>],
  [9, (t) => <><Bg panel /><H1 text="WHY DOESN'T IT WELD SHUT?" size={84} color={C.yellow} /><Layer><Knuckle x={960} y={640} s={0.95} k={pop(t, 0.3)} /><QMark x={1500} y={620} s={0.9} k={pop(t, 2.5)} /></Layer></>],
  // TRICK 1
  [11, (t) => <><Bg /><H1 text="TRICK 1: THE GAP" color={C.yellow} /><Layer><Knuckle x={960} y={660} s={1.1} gapHi={ease(t, o(13, 11), 1) * (0.6 + 0.4 * Math.sin(t * 4))} /></Layer><Pill text="INSIDE A PART: BONDED" x={140} y={420} t0={o(12, 11)} bg={C.orange} size={42} /><Pill text="BETWEEN PARTS: AIR" x={1350} y={420} t0={o(13, 11) + 0.4} bg={C.yellow} size={42} /></>],
  [14, (t) => <><Bg panel /><H1 text="A FEW TENTHS OF A MM" /><Sub text="on each side" /><Layer><Knuckle x={760} y={660} s={1} gapHi={0.8} /></Layer><Pill text="LAYERLING: 0.4 MM" x={1260} y={560} t0={o(15, 14) + 0.2} bg={C.yellow} size={56} /></>],
  [16, (t) => { const a = o(17, 16), b = o(18, 16); const gap = t < b ? lerp(18, 3, ease(t, a, 1.2)) : lerp(3, 36, ease(t, b, 1.2)); const pos = t < b ? lerp(0.5, 0.08, ease(t, a, 1.2)) : lerp(0.08, 0.92, ease(t, b, 1.2)); return <><Bg /><H1 text="THE GAP IS A BALANCE" /><Layer><Knuckle x={960} y={640} s={0.9} gap={gap} gapHi={0.6} lift={t > b + 1.5 ? Math.abs(Math.sin(t * 5)) * 10 : 0} /><Slider x={560} y={960} w={800} pos={pos} left="TOO SMALL" right="TOO BIG" /></Layer><Pill text="FUSES" x={160} y={560} t0={a + 0.4} bg={C.red} fg={C.ink} size={56} /><Pill text="WOBBLES · POPS OUT" x={1360} y={560} t0={b + 0.4} bg={C.orange} size={44} /></>; }],
  [19, (t) => <><Bg panel /><H1 text="IT DEPENDS ON" />{['YOUR PRINTER', 'YOUR FILAMENT', 'YOUR SETTINGS'].map((s, i) => <Pill key={s} text={s} x={200 + i * 520} y={520} t0={0.5 + i * 0.6} bg={[C.teal, C.orange, C.yellow][i]} size={46} />)}</>],
  [20, (t) => <><Bg /><H1 text="THE LIDS VIDEO'S FIT TEST" size={80} /><Layer><circle cx={620} cy={620} r={150} fill={SOCK} /><circle cx={620} cy={620} r={70} fill={C.bg} /><circle cx={620} cy={620} r={58} fill={PART} opacity={ease(t, 0.8)} /><TX x={620} y={850} size={40} fill={C.sub}>PIN IN A HOLE, PRINTED APART</TX><Knuckle x={1330} y={640} s={0.6} k={ease(t, o(22, 20))} /><TX x={1330} y={880} size={40} fill={C.sub} k={ease(t, o(22, 20))}>A JOINT, PRINTED TOGETHER</TX></Layer><Pill text="NEEDS ITS OWN TEST" x={1150} y={300} t0={o(22, 20) + 0.6} bg={C.yellow} size={44} /><Pill text="LIDS VIDEO: LINK IN DESCRIPTION" x={560} y={960} anchor="center" t0={o(23, 20) + 1} bg={C.panel2} fg={C.ink} size={36} /></>],
  // TRICK 2
  [24, (t) => <><Bg panel /><H1 text="TRICK 2: THE SHAPE" color={C.orange} /><Sub text="the printer builds from the bottom up" /><Layer>{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={760} y={900 - (i + 1) * 46} width={400} height={40} rx={6} fill={PART} opacity={ease(t, 0.4 + i * 0.25, 0.2)} />)}</Layer></>],
  [26, (t) => <><Bg /><H1 text="HANGING OVER AIR = DROOP" size={84} color={C.red} /><Layer><DroopPin x={960} y={600} s={1.3} droop={inout(t, 0.8, 2)} /><Cross x={1500} y={520} s={1.2} k={pop(t, 2.6)} /></Layer></>],
  [27, (t) => <><Bg panel /><H1 text="ABOUT 45° FROM STRAIGHT UP" size={80} /><Layer><Angle45 x={860} y={820} r={300} k={ease(t, 0.3)} />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={860} y={820 - (i + 1) * 36} width={(i + 1) * 36 + 20} height={32} rx={4} fill={PART} opacity={ease(t, 0.8 + i * 0.15)} />)}</Layer><Pill text="THE REAL LIMIT DEPENDS ON YOUR PRINTER + COOLING" x={960} y={920} anchor="center" t0={o(28, 27) + 0.5} bg={C.panel2} fg={C.ink} size={36} /></>],
  [29, (t) => <><Bg /><H1 text="TWO CONES AT 45°" color={C.orange} /><Layer><Knuckle x={960} y={640} s={1.1} layers={inout(t, o(31, 29) - 0.5, 4)} /><Angle45 x={1300} y={640} r={120} k={ease(t, o(30, 29) + 1)} /></Layer><Pill text="EACH LAYER RESTS ON THE ONE BELOW" x={140} y={930} t0={o(31, 29) + 0.6} bg={C.orange} size={40} /><Pill text="THE SOCKET'S ROOF SLOPES TOO" x={140} y={1010} t0={o(32, 29) + 0.4} bg={C.blue} fg={C.ink} size={40} /></>],
  [33, (t) => { const tug = Math.max(0, Math.sin((t - o(35, 33)) * 3)) * (t > o(35, 33) ? 1 : 0); return <><Bg panel /><H1 text="AND IT'S TRAPPED" color={C.yellow} /><Layer><Knuckle x={960} y={660} s={1} lift={tug * 14} /><Arrow x1={960} y1={330} x2={960} y2={220} k={ease(t, o(35, 33))} color={C.red} /><Arrow x1={1290} y1={660} x2={1500} y2={660} k={ease(t, o(35, 33) + 0.6)} color={C.red} /><Check x={1500} y={420} s={1.1} k={pop(t, o(36, 33) + 0.3)} /></Layer><Pill text="FATTER IN THE MIDDLE" x={150} y={460} t0={o(34, 33) + 0.3} bg={C.orange} size={44} /></>; }],
  // TRICK 3
  [37, (t) => <><Bg /><H1 text="TRICK 3: PRINT IT RIGHT" color={C.teal} /><List t={t} x={220} y={330} items={[['PRINT IT FLAT, AS DESIGNED', `${C.teal}@${o(38, 37)}`], ['SUPPORTS OFF', `${C.teal}@${o(38, 37) + 1.2}`], ['NO BRIM', `${C.teal}@${o(40, 37)}`]]} /><Pill text="SUPPORTS COULD FILL THE GAPS" x={1100} y={700} t0={o(39, 37) + 0.3} bg={C.red} fg={C.ink} size={38} /></>],
  [41, (t) => <><Bg panel /><H1 text="WATCH THE FIRST LAYER" /><Layer><ElephantFoot x={960} y={820} spread={inout(t, o(42, 41) + 0.5, 1.5)} /></Layer><Pill text="ELEPHANT'S FOOT" x={960} y={900} anchor="center" t0={o(43, 41)} bg={C.orange} size={50} /></>],
  [44, (t) => <><Bg /><H1 text="FIXES" color={C.teal} /><List t={t} x={220} y={330} items={[['RAISE THE NOZZLE A HAIR ON LAYER 1', `${C.teal}@0.6`], ['ELEPHANT FOOT COMPENSATION', `${C.teal}@3.2`]]} /><Pill text="MORE IN THE PRINT FAILS VIDEO" x={220} y={600} t0={o(45, 44) + 0.3} bg={C.panel2} fg={C.ink} size={40} /></>],
  [46, (t) => <><Bg panel /><H1 text="LET IT COOL, THEN WORK IT GENTLY" size={76} /><Layer><Links x={520} y={600} t={t} amp={lerp(3, 16, ease(t, 1, 4))} /></Layer><Pill text="NO KNIVES OR PLIERS" x={300} y={880} t0={o(48, 46) + 0.3} bg={C.red} fg={C.ink} size={46} /><Pill text="STUCK? MORE CLEARANCE NEXT TIME" x={900} y={880} t0={o(49, 46) + 0.2} bg={C.yellow} size={42} /></>],
  // SIDEWAYS GAPS
  [50, (t) => <><Bg /><H1 text="SIDE GAPS VS FLAT GAPS" color={C.yellow} /><Layer><rect x={420} y={460} width={260} height={360} fill={PART} /><rect x={700} y={460} width={260} height={360} fill={SOCK} /><Nozzle x={690} y={400} s={0.8} /><TX x={690} y={900} size={40} fill={C.sub} k={ease(t, o(51, 50))}>SIDE TO SIDE: NOZZLE ACCURACY</TX><rect x={1180} y={460} width={420} height={160} fill={PART} opacity={ease(t, o(52, 50))} /><rect x={1180} y={660} width={420} height={160} fill={SOCK} opacity={ease(t, o(52, 50))} />{Array.from({ length: 10 }).map((_, i) => <line key={i} x1={1150} x2={1630} y1={840 - i * 40} y2={840 - i * 40} stroke={C.sub} strokeDasharray="6 8" opacity={ease(t, o(52, 50) + 0.5) * 0.7} />)}<TX x={1390} y={900} size={40} fill={C.sub} k={ease(t, o(52, 50))}>UP AND DOWN: LAYERS</TX></Layer></>],
  [53, (t) => <><Bg panel /><H1 text="0.2 MM LAYERS" /><Layer><SliceGap x={620} y={860} gapPx={20} sliced={inout(t, 1.5, 1.5)} ok={false} /><TX x={620} y={420} size={44} fill={C.ink}>0.1 MM GAP</TX><SliceGap x={1300} y={860} gapPx={80} sliced={inout(t, o(54, 53) + 0.5, 1.5)} ok k={ease(t, o(54, 53))} /><TX x={1300} y={420} size={44} fill={C.ink} k={ease(t, o(54, 53))}>TWO LAYERS OF AIR</TX></Layer><Pill text="CHECK THE LAYER PREVIEW" x={960} y={970} anchor="center" t0={o(55, 53)} bg={C.yellow} size={40} /></>],
  [56, (t) => <><Bg /><H1 text="CONES, NOT FLAT SHELVES" color={C.orange} /><Layer><SlopeSteps x={960} y={860} t={t} /></Layer><Pill text="A SLOPED GAP = MANY SMALL STEPS" x={960} y={930} anchor="center" t0={o(57, 56)} bg={C.orange} size={42} /></>],
  // ROUND HOLES
  [58, (t) => <><Bg panel /><H1 text="HOLES ON THEIR SIDE" /><Layer><Hole x={620} y={620} tear={false} sag={inout(t, 1.5, 2)} k={pop(t, 0.3)} /><Cross x={620} y={900} s={0.8} k={pop(t, 4)} /><Hole x={1300} y={620} tear k={pop(t, o(60, 58))} /><Angle45 x={1300} y={466} r={70} k={ease(t, o(60, 58) + 1)} label="" /><Check x={1300} y={900} s={0.8} k={pop(t, o(60, 58) + 1.5)} /></Layer><Pill text="TEARDROP HOLE" x={1150} y={250} t0={o(60, 58) + 0.5} bg={C.yellow} size={44} /><Pill text="LAYERLING: TEARDROP HOLE SHAPE · LID HINGES USE THEM BY DEFAULT" x={960} y={980} anchor="center" t0={o(61, 58)} bg={C.panel2} fg={C.ink} size={30} /></>],
  // RE-HOOK
  [62, (t) => <><Bg /><H1 text="NOW LET'S BUILD SOME" color={C.yellow} /><List t={t} x={220} y={330} items={[['THE GAP', `${C.yellow}@0`], ['THE SHAPE', `${C.orange}@0.2`], ['PRINT IT RIGHT', `${C.teal}@0.4`]]} /></>],
  // PRINT TIPS
  [132, (t) => <><Bg panel /><H1 text="PRINT TIPS" color={C.teal} /><List t={t} x={160} y={250} size={40} gap={78} items={[
    ['PLA IS FINE FOR MOST', `${C.teal}@${o(133, 132)}`],
    ['FLAT · SUPPORTS + BRIM OFF', `${C.teal}@${o(134, 132)}`],
    ['PART COOLING FAN STRONG', `${C.teal}@${o(135, 132)}`],
    ['PETG: FIX STRINGING, THEN MORE GAP', `${C.orange}@${o(136, 132)}`],
    ['ALL FUSED? CHECK YOUR FLOW', `${C.orange}@${o(138, 132)}`],
    ["DON'T SCALE IT DOWN IN THE SLICER", `${C.red}@${o(139, 132)}`],
    ['TEST 2–3 JOINTS FIRST', `${C.yellow}@${o(141, 132)}`]]} /><Pill text="SMALL PARTS: KEEP AWAY FROM SMALL KIDS AND PETS" x={960} y={1000} anchor="center" t0={1} bg={C.red} fg={C.ink} size={30} /></>],
  // WHAT ELSE
  [142, (t) => <><Bg /><H1 text="THE SAME IDEAS, EVERYWHERE" size={80} /><Layer>{(['fidget', 'animal', 'chain', 'box', 'ratchet'] as const).map((k, i) => <Icon key={k} kind={k} x={220 + i * 370} y={600} s={0.9} t={t} k={pop(t, o(143, 142) + i * 0.5)} />)}</Layer><Pill text="ALWAYS A GAP WHERE THINGS MOVE" x={960} y={880} anchor="center" t0={o(144, 142)} bg={C.yellow} size={46} /></>],
  // PAYOFF
  [145, (t) => <><Bg panel /><H1 text="WHY IT DOESN'T WELD SHUT" color={C.yellow} size={84} /><Layer><Knuckle x={960} y={650} s={0.95} layers={inout(t, 1, 4)} gapHi={0.4} /></Layer><Pill text="HOT FOR ONLY A MOMENT" x={140} y={420} t0={o(146, 145)} bg={C.orange} size={40} /><Pill text="SETS ALMOST AT ONCE" x={140} y={520} t0={o(147, 145)} bg={C.orange} size={40} /></>],
  [148, (t) => <><Bg /><H1 text="NOTHING DROOPS · NOTHING FILLS IT" size={76} /><Layer><Knuckle x={960} y={650} s={0.95} gapHi={0.7} /><Check x={1450} y={500} s={1} k={pop(t, 0.6)} /><Check x={1450} y={700} s={1} k={pop(t, o(149, 148) + 0.3)} /></Layer><Pill text="45° CONES" x={1520} y={470} t0={0.6} bg={C.orange} size={36} /><Pill text="SUPPORTS OFF" x={1520} y={670} t0={o(149, 148) + 0.3} bg={C.teal} size={36} /></>],
  [150, (t) => <><Bg panel /><H1 text="A FEW THIN STRANDS" /><Layer><Strands x={960} y={620} t={t} snap={inout(t, o(151, 150), 2)} /></Layer><Pill text="YOU'RE SNAPPING STRANDS, NOT THE JOINT" x={960} y={880} anchor="center" t0={o(152, 150)} bg={C.yellow} size={46} /></>],
];
const MOTION_END: Record<number, number> = {}; // beat start → end (next beat or section end)

const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const PipLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  type Item = { a: number; b: number; node: React.ReactNode };
  const items: Item[] = [];
  for (const [name, a, b] of SEC) {
    if (FOOT.includes(name)) items.push({ a, b, node: <AbsoluteFill><Footage src={name} dur={b - a} />{OVER[name] && <Beat render={OVER[name]} />}</AbsoluteFill> });
  }
  const sorted = [...B].sort((x, y) => x[0] - y[0]);
  sorted.forEach(([si, render], k) => {
    const sec = SEC.find(([, a, b]) => S[si][0] + 0.01 >= a && S[si][0] < b)!;
    const first = !sorted.some(([sj]) => sj < si && S[sj][0] >= sec[1] - 0.01);
    const a = first ? sec[1] : S[si][0] - 0.1;
    const nxt = sorted[k + 1];
    const b = nxt && S[nxt[0]][0] < sec[2] ? S[nxt[0]][0] - 0.1 : sec[2];
    items.push({ a, b, node: <Beat render={render} /> });
  });
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {items.map((it, i) => <Sequence key={i} from={Math.round(it.a * fps)} durationInFrames={Math.max(1, Math.round((it.b - it.a) * fps))}>{it.node}</Sequence>)}
      {withAudio && <Audio src={staticFile('pip/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const PIP_FRAMES = Math.round(PT.duration * FPS);
