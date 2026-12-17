// PotLong.tsx — "Does a 3D Printed Saucer Hold Water?" (plant pot Long, 1920x1080).
// Each voice paragraph is either real footage (public/pot/<CLIP>.mp4: Layerling clips from layerling-recorder/pot-long.mjs,
// the user's phone water test PHONE.mp4, the P2S timelapse TIMELAPSE.mp4) or motion-graphics beats keyed to sentence
// indexes (timeline.ts). Rendered silent; sound mixed after.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, Img, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, inout, pop, lerp, H1, Sub, Pill, Bg, Layer, Check, Cross, QMark } from '../adaptive/kit';
import { TX } from '../veterans/vkit';
import { Arrow } from '../infill/ikit';
import { PT } from './timeline';
import { Pot, Pores, Beads, Tank, Snow, Sun, WATER } from './potkit';

const FPS = 30;
const PARAS = PT.paras as unknown as [string, number, number][];
const S = PT.sent as unknown as [number, number][];
/** seconds from sentence b's start to sentence i's start */
const o = (i: number, b: number) => S[i][0] - S[b][0];

// ---------- footage ----------
// img: a still photo (public/pot/<src>.jpg) with a slow push-in; left: where the photo sits (blurred copy fills the rest).
// tail/tailAt: switch to that photo tailAt seconds into the paragraph.
type Clip = { src: string; from?: number; rate?: number; img?: boolean; left?: number; tail?: string; tailAt?: number };
const FOOT: Record<string, Clip> = {
  'HOOK 1': { src: 'HOOKCUT', rate: 1, tail: 'CACTUS', tailAt: 12.4 },
  'BUILDING THE POT IN LAYERLING 1': { src: 'BUILD1' }, 'BUILDING THE POT IN LAYERLING 2': { src: 'BUILD2' },
  'BUILDING THE POT IN LAYERLING 3': { src: 'BUILD3' }, 'BUILDING THE POT IN LAYERLING 4': { src: 'BUILD4' },
  'DRAINAGE DONE RIGHT 1': { src: 'DRAIN1' }, 'DRAINAGE DONE RIGHT 2': { src: 'DRAIN2' },
  'DRAINAGE DONE RIGHT 3': { src: 'DRAIN3' }, 'DRAINAGE DONE RIGHT 4': { src: 'DRAIN4' },
  'RE-HOOK 1': { src: 'REHOOK' },
  'THE SAUCER 1': { src: 'SAUCER1' }, 'THE SAUCER 2': { src: 'SAUCER2' }, 'THE SAUCER 3': { src: 'SAUCER3' }, 'THE SAUCER 4': { src: 'SAUCER4' },
  'THE REAL TEST 1': { src: 'TIMELAPSE' },
  'THE REAL TEST 2': { src: 'WATERTEST', rate: 1 },
  'BONUS: HIDDEN SAUCER AND SELF-WATERING 2': { src: 'HIDDEN' }, 'BONUS: HIDDEN SAUCER AND SELF-WATERING 3': { src: 'SELFWATER' },
  'PAYOFF 1': { src: 'CACTUS', img: true, left: 560 },
  'OUTRO 1': { src: 'CACTUS_OUT', img: true },
};
const Photo: React.FC<{ src: string; dur: number; left?: number }> = ({ src, dur, left }) => {
  const k = Math.min(1, useCurrentFrame() / FPS / Math.max(1, dur));
  const url = staticFile(`pot/${src}.jpg`);
  return <AbsoluteFill style={{ overflow: 'hidden' }}>
    <Img src={url} style={{ position: 'absolute', inset: -60, width: 2040, height: 1200, objectFit: 'cover', filter: 'blur(36px) brightness(0.55)' }} />
    <Img src={url} style={{ position: 'absolute', top: 0, height: 1080, width: left === undefined ? 1920 : 1920 - left, left: left ?? 0, objectFit: 'contain', scale: `${lerp(1, 1.07, k)}`, transformOrigin: '50% 45%' }} />
  </AbsoluteFill>;
};
const Footage: React.FC<{ clip: Clip; dur: number }> = ({ clip, dur }) => {
  if (clip.img) return <Photo src={clip.src} dur={dur} left={clip.left} />;
  if (clip.tail) return <><Footage clip={{ ...clip, tail: undefined }} dur={dur} /><Sequence from={Math.round(clip.tailAt! * FPS)}><Photo src={clip.tail} dur={dur - clip.tailAt!} /></Sequence></>;
  const len = (PT.clipDur as Record<string, number>)[clip.src];
  const from = clip.from ?? 0;
  const rate = clip.rate ?? Math.max(0.5, Math.min(2, (len - from - 0.35) / dur));
  return <OffthreadVideo src={staticFile(`pot/${clip.src}.mp4`)} muted trimBefore={Math.round(from * FPS)} playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};
const Tag: React.FC<{ text: string; color?: string; t0?: number }> = ({ text, color = C.yellow, t0 = 0.3 }) => { const t = useT(); return <div style={{ position: 'absolute', left: 40, bottom: 34, background: 'rgba(19,32,59,0.88)', color, fontFamily: 'Nunito', fontWeight: 900, fontSize: 30, padding: '10px 22px', borderRadius: 14, opacity: ease(t, t0) }}>{text}</div>; };
const Title: React.FC<{ a: string; b?: string; until?: number; top?: number }> = ({ a, b, until = 9, top = 60 }) => { const t = useT(); return <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: ease(t, 0.2) * (1 - ease(t, until, 1)) }}><span style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 96, color: '#fff', WebkitTextStroke: '12px #13203b', paintOrder: 'stroke fill' }}>{a}</span>{b && <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 80, color: C.yellow, WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill' }}>{b}</div>}</div>; };
const Card: React.FC<{ lines: [string, string?][]; t: number; t0?: number; x?: number; y?: number }> = ({ lines, t, t0 = 0.5, x = 1220, y = 170 }) => (
  <div style={{ position: 'absolute', left: x, top: y, background: 'rgba(19,32,59,0.9)', borderRadius: 20, padding: '22px 30px', opacity: ease(t, t0), scale: `${lerp(0.9, 1, ease(t, t0))}`, transformOrigin: 'left top' }}>
    {lines.map(([a, c], i) => <div key={i} style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 36, color: c ?? C.ink, lineHeight: 1.5, opacity: ease(t, t0 + 0.3 + i * 0.35) }}>{a}</div>)}
  </div>
);
// sentence index where each footage paragraph starts (for overlay timing)
const P0: Record<string, number> = { 'BUILDING THE POT IN LAYERLING 2': 49, 'DRAINAGE DONE RIGHT 1': 64, 'DRAINAGE DONE RIGHT 2': 71, 'THE SAUCER 2': 93, 'THE REAL TEST 1': 122, 'THE REAL TEST 2': 127, 'PAYOFF 1': 159, 'OUTRO 1': 168 };
const OVER: Record<string, (t: number) => React.ReactNode> = {
  'HOOK 1': (t) => <><Title a="THE POT DRAINS." b="THE SAUCER HOLDS." until={12} /><Tag text="REAL TEST · STRAIGHT OFF THE PRINTER" /></>,
  'BUILDING THE POT IN LAYERLING 1': () => <Tag text="LAYERLING · FREE CAD IN YOUR BROWSER · SHAPES › VASE" />,
  'BUILDING THE POT IN LAYERLING 2': (t) => <><Tag text="BODY FORM: FUNNEL · WIDER AT THE TOP" /><Pill text="ROOT BALL SLIDES OUT" x={60} y={180} t0={o(52, 49)} bg={C.teal} size={44} /></>,
  'BUILDING THE POT IN LAYERLING 3': () => <Tag text="100 MM ≈ 4 IN ACROSS · 90 MM ≈ 3.5 IN TALL" />,
  'BUILDING THE POT IN LAYERLING 4': () => <Tag text="BUILD: HOLLOW WITH WALL · WALL 2 MM · BOTTOM 2.4 MM" />,
  'DRAINAGE DONE RIGHT 1': (t) => <><Tag text="5 HOLES · Ø 6 MM (≈ ¼ IN)" /><Pill text="FINE MIX? MESH OR A COFFEE FILTER OVER THE HOLES" x={60} y={180} t0={o(70, 64)} bg={C.yellow} size={36} /></>,
  'DRAINAGE DONE RIGHT 2': (t) => <><Tag text="SLOPE TO THE HOLE" /><Card t={t} t0={o(73, 71) + 1} x={60} y={170} lines={[['ENTERED: 3 MM'], ['ACTUAL DROP: 1.2 MM', C.yellow], ['THICKER BOTTOM = STEEPER SLOPE', C.sub]]} /></>,
  'DRAINAGE DONE RIGHT 3': () => <Tag text="HOLLOW FOOT 4 MM → WIDE UNSUPPORTED SPAN UNDER THE FLOOR" color={C.red} />,
  'DRAINAGE DONE RIGHT 4': () => <Tag text="FOOT BACK TO 0 · THE SAUCER'S RESTS LIFT THE POT" color={C.green} />,
  'RE-HOOK 1': () => <Title a="NEXT: THE SAUCER" b="THE PART THAT HOLDS WATER" />,
  'THE SAUCER 1': () => <Tag text="ACCESSORIES › SAUCER: BOWL · SIZED TO THE POT" />,
  'THE SAUCER 2': (t) => <><Tag text="RESTS (RIBS) · CENTRING TABS · SPOUT · GRIP" /><Pill text="POT SITS 2.5 MM ABOVE THE SAUCER FLOOR" x={60} y={180} t0={o(95, 93)} bg={C.yellow} size={40} /></>,
  'THE SAUCER 3': () => <Tag text="TIP THE SAUCER OUT AFTER WATERING" color={C.teal} />,
  'THE SAUCER 4': () => <Tag text="MUST HOLD WATER ✕ DRAIN HOLES" color={C.red} />,
  'THE REAL TEST 1': (t) => <><Tag text="BAMBU P2S TIMELAPSE · TRANSLUCENT PETG" /><Card t={t} t0={o(124, 122)} lines={[['0.20 MM LAYERS'], ['WALL LOOPS: 2'], ['SPARSE INFILL: 15%'], ['BOTTOM SHELL LAYERS: 3'], ['NO SUPPORTS · NOT VASE MODE', C.sub], ['EST. 3 H 50 MIN · 83 G', C.yellow], ['(INCL. 8 G PRIME TOWER)', C.sub]]} /></>,
  'THE REAL TEST 2': (t) => <><Tag text="QUICK CHECK · EMPTY POT · NO SEALANT" /><div style={{ position: 'absolute', inset: 0, opacity: ease(t, 9.1) * (1 - ease(t, 14.5)) }}><Pill text="SAUCER LEFT FULL FOR 1 HOUR" x={1230} y={50} t0={9.1} bg={C.teal} fg={C.bg} size={34} /></div><div style={{ position: 'absolute', inset: 0, opacity: 1 - ease(t, o(133, 127)) }}><Pill text="TOWEL: DRY" x={60} y={180} t0={o(132, 127)} bg={C.green} size={50} /></div><Pill text="THIS IS WHAT A LEAK LOOKS LIKE" x={60} y={180} t0={o(134, 127)} bg={C.red} fg={C.ink} size={44} /></>,
  'BONUS: HIDDEN SAUCER AND SELF-WATERING 2': () => <><Tag text="SAUCER: HIDDEN IN THE FOOT · HOLLOW FOOT 15 MM · DESIGN ONLY, NOT PRINTED" /></>,
  'BONUS: HIDDEN SAUCER AND SELF-WATERING 3': () => <><Tag text="INSERT: SELF-WATERING · OUTER POT = WATER TANK · NO DRAIN HOLES" /></>,
  'PAYOFF 1': (t) => <><div style={{ position: 'absolute', inset: 0, background: `rgba(19,32,59,${0.2 * ease(t, 0.2)})` }} /><Title a="DOES IT NEED SEALING?" until={99} />
    <Pill text="IN MY QUICK TEST: NO" x={60} y={330} t0={o(160, 159)} bg={C.green} size={60} />
    <Pill text="TEST YOURS OVER THE SINK" x={60} y={480} t0={o(162, 159) + 0.5} bg={C.yellow} size={44} />
    <Pill text="SEEPS? MORE WALLS + BOTTOM LAYERS FIRST" x={60} y={600} t0={o(163, 159)} bg={C.panel2} fg={C.ink} size={34} /></>,
  'OUTRO 1': (t) => <><Title a="WHAT WOULD YOU GROW?" until={99} />{['👍 LIKE', '↗ SHARE', '🔔 SUBSCRIBE'].map((s, i) => <Pill key={s} text={s} x={560 + i * 300} y={880} t0={o(170, 168) + i * 0.5} bg={[C.teal, C.yellow, C.red][i]} fg={C.bg} size={44} />)}</>,
};

// ---------- motion beats (sentence index → scene) ----------
type BeatDef = [number, (t: number) => React.ReactNode];
const B: BeatDef[] = [
  // SETUP
  [5, (t) => <><Bg /><H1 text="A POT AND ITS SAUCER" color={C.yellow} /><Layer><Pot x={960} y={980} s={1.75} k={pop(t, 0.2)} saucer drip={1} t={t} saucerWater={ease(t, 0.5, 2) * 0.5} /></Layer></>],
  [6, (t) => <><Bg panel /><H1 text="TODAY" />{['WHY POTS NEED HOLES', 'WHY PRINTS LEAK', 'BUILD IT IN LAYERLING', 'A MISTAKE + THE CHECK THAT CAUGHT IT', 'FILAMENT', 'THE REAL TEST'].map((s, i) => <Pill key={s} text={`${i + 1}  ${s}`} x={200} y={290 + i * 110} t0={[0.3, 2.5, o(7, 6), o(8, 6), o(9, 6), o(9, 6) + 1.5][i]} bg={[C.teal, C.orange, C.yellow, C.red, C.blue, C.green][i]} fg={C.bg} size={46} />)}</>],
  [10, (t) => <><Bg /><H1 text="THE QUESTION" /><Sub text="answered at the end" /><Layer><Pot x={700} y={900} s={1.5} saucer saucerWater={0.6} holes /><QMark x={1300} y={760} s={1.2} k={pop(t, 0.6)} /></Layer><Pill text="DOES THE SAUCER NEED SEALING?" x={960} y={980} anchor="center" t0={o(11, 10)} bg={C.yellow} size={48} /></>],
  // WHY POTS NEED HOLES
  [12, (t) => <><Bg /><H1 text="ROOTS NEED AIR + WATER" color={C.teal} /><Layer><Pores x={600} y={420} drained={inout(t, o(14, 12), 2)} k={ease(t, o(13, 12))} /></Layer><Pill text="BIG PORES DRAIN → AIR" x={200} y={930} t0={o(14, 12) + 1} bg={C.teal} size={40} /><Pill text="SMALL PORES HOLD WATER" x={1000} y={930} t0={o(15, 12)} bg={C.blue} fg={C.ink} size={40} /></>],
  [16, (t) => <><Bg panel /><H1 text="NO WAY OUT" color={C.red} /><Layer><Pot x={960} y={980} s={1.85} holes={false} soil={0.85} roots rot={inout(t, o(17, 16) + 1, 3)} water={lerp(0.1, 0.45, ease(t, 0.5, 2))} /></Layer><Pill text="PROLONGED WATERLOGGING" x={1180} y={420} t0={o(17, 16)} bg={C.red} fg={C.ink} size={40} /><Pill text="ROOT ROT: HARD TO SPOT EARLY" x={1180} y={520} t0={o(18, 16)} bg={C.orange} size={36} /></>],
  [19, (t) => <><Bg /><H1 text="HOLES LET IT OUT" color={C.teal} /><Layer><Pot x={700} y={980} s={1.8} soil={0.85} roots water={lerp(0.4, 0.05, ease(t, 0.3, 2.5))} drip={1} t={t} /></Layer><Pill text="2ND JOB: CARRIES SALTS OUT" x={1200} y={430} t0={o(21, 19)} bg={C.yellow} size={40} /><Pill text="STILL NEEDED:" x={1200} y={600} t0={o(22, 19)} bg={C.panel2} fg={C.ink} size={36} /><Pill text="GOOD POTTING MIX" x={1200} y={690} t0={o(23, 19)} bg={C.teal} size={40} /><Pill text="SENSIBLE WATERING" x={1200} y={780} t0={o(23, 19) + 0.6} bg={C.teal} size={40} /></>],
  [24, (t) => <><Bg panel /><H1 text="GRAVEL IN THE BOTTOM?" /><Layer><Pot x={760} y={980} s={1.85} holes={false} gravel={ease(t, 0.5)} soil={0.85} water={lerp(0.05, 0.3, ease(t, o(26, 24), 2))} /></Layer><Pill text="NO WAY OUT FOR THE WATER" x={1200} y={430} t0={o(25, 24)} bg={C.red} fg={C.ink} size={40} /><Pill text="WET LAYER CAN SIT HIGHER" x={1200} y={530} t0={o(26, 24) + 0.5} bg={C.orange} size={40} /><Pill text="KEEP THE HOLES ✓" x={1200} y={700} t0={o(27, 24)} bg={C.green} size={54} /></>],
  // WHY PRINTED PARTS LEAK
  [29, (t) => <><Bg /><H1 text="ONE LEAKS ON PURPOSE" /><Layer><Pot x={960} y={980} s={1.8} saucer drip={1} t={t} saucerWater={0.5} /><Check x={330} y={560} s={0.9} k={pop(t, 0.8)} /><TX x={330} y={660} size={36} fill={C.sub} k={ease(t, 0.8)}>POT: THROUGH THE HOLES</TX><Cross x={1560} y={860} s={0.8} k={pop(t, o(30, 29))} /><TX x={1560} y={960} size={36} fill={C.sub} k={ease(t, o(30, 29))}>SAUCER: NEVER</TX></Layer></>],
  [32, (t) => <><Bg panel /><H1 text="FLATTENED LINES, STACKED" /><Layer><Beads x={420} y={880} k={ease(t, 0.3)} leaks={ease(t, o(34, 32), 1)} drop={t > o(35, 32) ? ((t - o(35, 32)) / 2.5) % 1.2 : -1} /></Layer><Pill text="BETWEEN LINES" x={1250} y={420} t0={o(34, 32) + 0.3} bg={C.red} fg={C.ink} size={40} /><Pill text="AT THE SEAM" x={1250} y={520} t0={o(34, 32) + 1.4} bg={C.red} fg={C.ink} size={40} /><Pill text="FLOOR MEETS WALL" x={1250} y={620} t0={o(34, 32) + 2.6} bg={C.red} fg={C.ink} size={40} /><Pill text="SOME LEAKS TAKE HOURS" x={1250} y={780} t0={o(36, 32)} bg={C.yellow} size={40} /></>],
  [37, (t) => <><Bg /><H1 text="FIXES" color={C.teal} />{[['MORE WALLS: A LONGER PATH', 38], ['A LITTLE MORE TEMP OR FLOW (MAKER\'S RANGE)', 39], ['THICKER BOTTOM + A GOOD FIRST LAYER', 40], ['DRY FILAMENT', 41]].map(([s, i], k) => <Pill key={s as string} text={`✓  ${s}`} x={160} y={290 + k * 120} t0={o(i as number, 37)} bg={C.teal} size={44} />)}</>],
  [42, (t) => <><Bg panel /><H1 text="A COATING?" /><Pill text="CAN HELP SEAL A PRINT" x={160} y={330} t0={0.3} bg={C.yellow} size={50} /><Pill text="FOLLOW ITS CURING + SAFETY INSTRUCTIONS" x={160} y={460} t0={o(43, 42)} bg={C.orange} size={44} /><Pill text="THEN TEST IT" x={160} y={570} t0={o(43, 42) + 1.5} bg={C.orange} size={44} /><Pill text="YOU MIGHT NOT NEED ONE. WE'LL SEE." x={160} y={740} t0={o(44, 42)} bg={C.panel2} fg={C.ink} size={44} /></>],
  // FILAMENT
  [107, (t) => <><Bg /><H1 text="WHERE WILL IT LIVE?" color={C.yellow} /><Pill text="FULL VIDEO: WHICH FILAMENT FOR WHICH JOB · LINKED BELOW" x={960} y={560} anchor="center" t0={o(108, 107)} bg={C.panel2} fg={C.ink} size={40} /></>],
  [109, (t) => <><Bg panel /><H1 text="FILAMENT FOR A POT" />
    {[['INDOORS / SHADE', 'PETG', C.teal, 109, 'HANDLES WATER · TOUGHER'], ['FULL SUN', 'ASA', C.yellow, 111, 'VENTILATE WHEN PRINTING'], ['PLA IN THE SUN', 'AVOID', C.red, 113, 'HEAT SOFTENS IT']].map(([a, b, c, i, d], k) => { const kk = pop(t, o(i as number, 109)); return kk <= 0 ? null : <div key={a as string} style={{ position: 'absolute', left: 140 + k * 560, top: 330, width: 500, height: 420, borderRadius: 30, background: C.panel2, border: `6px solid ${c}`, scale: `${kk}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 38, color: C.sub }}>{a}</div><div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 110, color: c as string }}>{b}</div><div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 30, color: C.ink, opacity: ease(t, o(i as number, 109) + (k === 1 ? o(112, 111) : 1)) }}>{d}</div></div>; })}
    <Layer><Sun x={1500} y={240} s={0.5} k={ease(t, o(111, 109))} t={t} /><Snow x={1720} y={930} s={0.6} k={ease(t, o(114, 109))} /></Layer>
    <Pill text="WINTER: TRAPPED WATER CAN FREEZE + CRACK IT · THICK WALLS + HOLES HELP" x={960} y={850} anchor="center" t0={o(114, 109)} bg={C.blue} fg={C.ink} size={32} /></>],
  [116, (t) => <><Bg /><H1 text="ONE MORE THING: COLOR" /><Layer><Pot x={620} y={980} s={1.75} soil={0.85} roots color="#b9c3c9" algae={ease(t, o(119, 116), 2)} /><TX x={620} y={1040} size={36} fill={C.sub}>TRANSLUCENT (THIS TEST)</TX><Pot x={1300} y={980} s={1.75} k={pop(t, o(118, 116))} soil={0.85} /><TX x={1300} y={1040} size={36} fill={C.sub} k={ease(t, o(118, 116))}>SOLID COLOR (TO KEEP)</TX></Layer><Pill text="LIGHT THROUGH THE WALL → ALGAE" x={180} y={300} t0={o(119, 116)} bg={C.green} size={40} /></>],
  [120, (t) => <><Bg panel /><H1 text="GROWING HERBS TO EAT?" color={C.yellow} /><Pill text="A SEPARATE QUESTION ABOUT THE FILAMENT" x={160} y={350} t0={0.4} bg={C.orange} size={44} /><Pill text="FOOD-SAFE FILAMENTS VIDEO: BACKGROUND, LINKED BELOW" x={160} y={470} t0={o(121, 120)} bg={C.panel2} fg={C.ink} size={40} /><Pill text="NOT A CERTIFICATE FOR A PRINTED POT" x={160} y={580} t0={o(121, 120) + 2.5} bg={C.red} fg={C.ink} size={40} /></>],
  // REAL TEST 3
  [135, (t) => <><Bg /><H1 text="BOTH PARTS DID THEIR JOBS" color={C.green} size={80} /><Pill text="A QUICK CHECK, NOT A LONG-TERM TEST" x={160} y={290} t0={o(136, 135)} bg={C.orange} size={42} /><Pill text="FOR LONG-TERM USE (LAYERLING'S ADVICE):" x={160} y={430} t0={o(137, 135)} bg={C.panel2} fg={C.ink} size={36} />{[['3+ WALL LINES', 138, 0], ['5 BOTTOM LAYERS', 138, 1], ['A LITTLE MORE FLOW OR TEMP', 138, 2.2], ['CHECK THE SLICED PREVIEW', 139, 0], ['TEST IT OVER THE SINK', 140, 0]].map(([s, i, d], k) => <Pill key={s as string} text={`✓  ${s}`} x={200} y={530 + k * 92} t0={o(i as number, 135) + (d as number)} bg={C.teal} size={40} />)}</>],
  // BONUS
  [141, (t) => <><Bg panel /><H1 text="TWO MORE OPTIONS" color={C.yellow} /><Pill text="1  HIDDEN SAUCER" x={200} y={400} t0={0.3} bg={C.teal} size={56} /><Pill text="2  SELF-WATERING INSERT" x={200} y={540} t0={0.9} bg={C.blue} fg={C.ink} size={56} /></>],
  [152, (t) => { const dropK = ease(t, o(154, 152) + 1, 3); return <><Bg /><H1 text="HOW THE WATER GETS UP" size={84} /><Layer><Tank x={700} y={960} s={1.45} level={lerp(1, 0.35, dropK)} cord={ease(t, o(155, 152), 2)} flow={t < o(153, 152) ? 1 : t > o(155, 152) + 2 ? 1 : 0.3} t={t} /></Layer>
    <Pill text="CAPILLARY ACTION (LIKE A PAPER TOWEL)" x={1060} y={300} t0={0.5} bg={C.blue} fg={C.ink} size={32} />
    <Pill text="NEEDS SOMETHING CONNECTING THEM" x={1060} y={400} t0={o(153, 152)} bg={C.yellow} size={36} />
    <Pill text="ADD A COTTON OR NYLON CORD" x={1060} y={500} t0={o(155, 152) + 0.8} bg={C.teal} size={40} />
    <Pill text="NOT PLANT-TESTED YET" x={1060} y={620} t0={o(156, 152)} bg={C.orange} size={36} />
    <Pill text="WATER FROM THE TOP AT FIRST" x={1060} y={720} t0={o(157, 152)} bg={C.panel2} fg={C.ink} size={36} />
    <Pill text="NO OVERFLOW HOLE: KEEP RAIN OFF" x={1060} y={820} t0={o(158, 152)} bg={C.red} fg={C.ink} size={36} /></>; }],
  // PAYOFF 2
  [164, (t) => <><Bg panel /><H1 text="THE POT CHECKLIST" color={C.yellow} />{[['HOLES', 165, 0], ['FLOOR SLOPED TO THEM', 165, 1.2], ["SIT IT ON THE SAUCER'S RESTS", 165, 2.6], ['TIP THE SAUCER OUT AFTER WATERING', 165, 4.2], ['PRINT CHECK BEFORE YOU PRINT', 166, 0], ['WATER TEST OVER THE SINK', 167, 0.5]].map(([s, i, d], k) => <Pill key={s as string} text={`✓  ${s}`} x={200} y={270 + k * 110} t0={o(i as number, 164) + (d as number)} bg={k === 4 ? C.yellow : C.teal} size={44} />)}</>],
];

const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const PotLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  type Item = { a: number; b: number; node: React.ReactNode };
  const items: Item[] = [];
  for (const [name, a, b] of PARAS) {
    const clip = FOOT[name];
    if (clip) items.push({ a, b, node: <AbsoluteFill><Footage clip={clip} dur={b - a} />{OVER[name] && <Beat render={OVER[name]} />}</AbsoluteFill> });
  }
  const sorted = [...B].sort((x, y) => x[0] - y[0]);
  sorted.forEach(([si, render], k) => {
    const para = PARAS.find(([, a, b]) => S[si][0] + 0.01 >= a && S[si][0] < b)!;
    const nxt = sorted[k + 1];
    const a = S[si][0] - 0.1 < para[1] + 0.3 ? para[1] : S[si][0] - 0.1;
    let b = nxt ? S[nxt[0]][0] - 0.1 : PT.duration;
    // a beat runs to the next beat, but stops where footage starts
    const foot = PARAS.find(([n, pa]) => FOOT[n] && pa > a + 0.01);
    if (foot && foot[1] < b) b = foot[1];
    items.push({ a, b, node: <Beat render={render} /> });
  });
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {items.map((it, i) => <Sequence key={i} from={Math.round(it.a * fps)} durationInFrames={Math.max(1, Math.round((it.b - it.a) * fps))}>{it.node}</Sequence>)}
      {withAudio && <Audio src={staticFile('pot/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const POT_FRAMES = Math.round(PT.duration * FPS);
