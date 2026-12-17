// LampLong.tsx — "Make a Moon Lamp in Free Browser CAD (Layerling)" (Long, 1920x1080).
// Layerling paragraphs = real clips (public/lamp/<CLIP>.mp4 from layerling-recorder/moon-lamp-long.mjs), sped to fit each
// paragraph. Other paragraphs = motion beats keyed to sentences by their opening words (timeline.ts, from gen_timeline.py).
// Real-world footage: REVEAL (lights-off), BASEPRINT, MOONPRINT, ASM01-10 (assembly photos, footage/photos2-edited).
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, Img, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, pop, lerp, H1, Sub, Pill, Bg, Layer } from '../adaptive/kit';
import { LT } from './timeline';

const FPS = 30;
const PARAS = LT.paras as unknown as [string, number, number][];
const S = LT.sent as unknown as [number, number][];
const TXT = LT.txt as unknown as string[];
/** index of the sentence that starts with `w` (throws at render if the script changed) */
const I = (w: string) => { const i = TXT.findIndex((x) => x.startsWith(w)); if (i < 0) throw new Error('no sentence: ' + w); return i; };
const o = (i: number, b: number) => S[i][0] - S[b][0];
const CLIPLEN = LT.clipDur as unknown as Record<string, number>;

// then: switch to a second clip at sentence index `at` (inside the same paragraph)
type Clip = { src: string; from?: number; rate?: number; img?: boolean; then?: { at: number; clip: Clip; over?: (t: number) => React.ReactNode } };
const FOOT: Record<string, Clip> = {
  'HOOK 1': { src: 'REVEAL', from: 10, rate: 1 },
  'LOFT THE BASE 1': { src: 'LOFT1' }, 'LOFT THE BASE 2': { src: 'LOFT2' }, 'LOFT THE BASE 3': { src: 'LOFT3' },
  'THE SHADE SEAT 1': { src: 'SEAT1' }, 'THE SHADE SEAT 2': { src: 'SEAT2' }, 'THE SHADE SEAT 3': { src: 'SEAT3' },
  'CUT OUT THE POCKET 1': { src: 'CUT1' }, 'CUT OUT THE POCKET 2': { src: 'CUT2' }, 'CUT OUT THE POCKET 3': { src: 'CUT3' }, 'CUT OUT THE POCKET 4': { src: 'CUT4' },
  'HULL THE CABLE CHANNEL 1': { src: 'HULL1' }, 'HULL THE CABLE CHANNEL 2': { src: 'HULL2' }, 'HULL THE CABLE CHANNEL 3': { src: 'HULL3' }, 'HULL THE CABLE CHANNEL 4': { src: 'HULL4' },
  'TURN THE BASE 1': { src: 'TURN1' }, 'TURN THE BASE 2': { src: 'TURN2' },
  'LOFT THE SHADE 1': { src: 'SHADE1' }, 'LOFT THE SHADE 2': { src: 'SHADE2' }, 'LOFT THE SHADE 3': { src: 'SHADE3' },
  'MOONS WITHOUT SUPPORTS 1': { src: 'MOON1' }, 'MOONS WITHOUT SUPPORTS 2': { src: 'MOON2' }, 'MOONS WITHOUT SUPPORTS 3': { src: 'MOON3' },
  'MOONS WITHOUT SUPPORTS 4': { src: 'MOON4' }, 'MOONS WITHOUT SUPPORTS 5': { src: 'MOON5' },
  'PUNCH 1': { src: 'PUNCH1' }, 'PUNCH 2': { src: 'PUNCH2' }, 'PUNCH 3': { src: 'PUNCH3' }, 'PUNCH 4': { src: 'PUNCH4' },
  'WHERE LOFT HIT ITS LIMITS 1': { src: 'LIM1' }, 'WHERE LOFT HIT ITS LIMITS 2': { src: 'LIM2' }, 'WHERE LOFT HIT ITS LIMITS 3': { src: 'LIM3' },
  'WHERE LOFT HIT ITS LIMITS 4': { src: 'LIM4' }, 'WHERE LOFT HIT ITS LIMITS 5': { src: 'LIM5' },
  'PRINTING 1': { src: 'EXPORT', then: { at: I('The base prints flat'), clip: { src: 'BASEPRINT' }, over: () => <Tag text="THE BASE PRINTING · TIMELAPSE" /> } },
  'PRINTING 2': { src: 'MOONPRINT' },
  'ASSEMBLY AND REVEAL 3': { src: 'REVEAL', from: 3.6, rate: 1 },
};

const Photo: React.FC<{ src: string; dur: number }> = ({ src, dur }) => {
  const k = Math.min(1, useCurrentFrame() / FPS / Math.max(1, dur));
  const url = staticFile(`lamp/${src}.jpg`);
  return <AbsoluteFill style={{ overflow: 'hidden', background: '#000' }}>
    <Img src={url} style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, objectFit: 'cover', scale: `${lerp(1, 1.05, k)}` }} />
  </AbsoluteFill>;
};
const Footage: React.FC<{ clip: Clip; dur: number }> = ({ clip, dur }) => {
  if (clip.img) return <Photo src={clip.src} dur={dur} />;
  const len = CLIPLEN[clip.src] ?? dur;
  const from = clip.from ?? 0;
  const rate = clip.rate ?? Math.max(0.6, Math.min(2.1, (len - from - 0.35) / dur));
  return <OffthreadVideo src={staticFile(`lamp/${clip.src}.mp4`)} muted trimBefore={Math.round(from * FPS)} playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};
const Tag: React.FC<{ text: string; color?: string; t0?: number }> = ({ text, color = C.yellow, t0 = 0.3 }) => { const t = useT(); return <div style={{ position: 'absolute', left: 40, bottom: 34, background: 'rgba(19,32,59,0.9)', color, fontFamily: 'Nunito', fontWeight: 900, fontSize: 30, padding: '10px 22px', borderRadius: 14, opacity: ease(t, t0) }}>{text}</div>; };
const Title: React.FC<{ a: string; b?: string; until?: number; top?: number }> = ({ a, b, until = 99, top = 60 }) => { const t = useT(); return <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: ease(t, 0.2) * (1 - ease(t, until, 1)) }}><span style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 96, color: '#fff', WebkitTextStroke: '12px #13203b', paintOrder: 'stroke fill' }}>{a}</span>{b && <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 72, color: C.yellow, WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill' }}>{b}</div>}</div>; };
const Card: React.FC<{ lines: [string, string?][]; t: number; t0?: number; x?: number; y?: number }> = ({ lines, t, t0 = 0.5, x = 1220, y = 170 }) => (
  <div style={{ position: 'absolute', left: x, top: y, background: 'rgba(19,32,59,0.92)', borderRadius: 20, padding: '22px 30px', opacity: ease(t, t0), scale: `${lerp(0.9, 1, ease(t, t0))}`, transformOrigin: 'left top' }}>
    {lines.map(([a, c], i) => <div key={i} style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 36, color: c ?? C.ink, lineHeight: 1.5, opacity: ease(t, t0 + 0.3 + i * 0.35) }}>{a}</div>)}
  </div>
);
const CHAP: Record<string, string> = {
  'LOFT THE BASE 1': 'LOFT', 'CUT OUT THE POCKET 1': 'CUT OUT', 'HULL THE CABLE CHANNEL 2': 'HULL', 'PUNCH 1': 'PUNCH',
};
const ToolBadge: React.FC<{ name: string }> = ({ name }) => { const t = useT(); const k = pop(t, 0.1) * (1 - ease(t, 3.2, 0.5)); return k <= 0 ? null : <div style={{ position: 'absolute', right: 50, top: 120, background: C.orange, color: C.bg, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, padding: '8px 34px', borderRadius: 24, scale: `${k}`, transformOrigin: 'right top' }}>{name}</div>; };

const OVER: Record<string, (t: number) => React.ReactNode> = {
  'HOOK 1': () => <Title a="A MOON LAMP" b="DESIGNED WITH 4 TOOLS" until={9} />,
  'LOFT THE BASE 1': () => <Tag text="SHAPES › LOFT · ONE OUTLINE AT THE BOTTOM, ANOTHER AT THE TOP" />,
  'LOFT THE BASE 2': () => <Tag text="BOTTOM: CIRCLE 110 MM · TOP: POLYGON, 8 CORNERS, 82 MM · 24 MM TALL" />,
  'LOFT THE BASE 3': () => <Tag text="SMOOTH TRANSITION: 0 = STRAIGHT · 100 = S-CURVE · 60 = SOFT FLARE" />,
  'THE SHADE SEAT 1': () => <Tag text="LEDGE: OCTAGON 82 MM · 6 MM TALL · THE SHADE STANDS ON IT" />,
  'THE SHADE SEAT 2': (t) => <><Tag text="SEAT RING: 76.6 MM · THE SHADE SLIPS OVER IT" /><Card t={t} t0={4} x={60} y={170} lines={[['SHADE: 82 ACROSS THE POINTS'], ['WALL 2 MM → INSIDE ≈ 78'], ['RING 76.6 → A FEW TENTHS OF PLAY', C.yellow]]} /></>,
  'THE SHADE SEAT 3': () => <Tag text="FIT TEST: SEE MY LIDS VIDEO (LINKED BELOW)" color={C.teal} />,
  'CUT OUT THE POCKET 1': () => <Tag text="GROUP · STAND-IN CYLINDER 59.5 × 9 MM (LIGHT + PAD)" />,
  'CUT OUT THE POCKET 2': () => <Tag text="CUT OUT · PART (STAYS) → BODY TO CUT · CLEARANCE 0.4 MM" />,
  'CUT OUT THE POCKET 3': () => <Tag text="SECTION VIEW · THE GAP GOES ALL ROUND, THE FLOOR TOO" />,
  'CUT OUT THE POCKET 4': () => <Tag text="THE STAND-IN STAYS: HIDE IT" />,
  'HULL THE CABLE CHANNEL 1': (t) => <><Tag text="ROUNDED BOX · HOLE · 17 × 16 MM · AT THE BACK OF THE POCKET" /><Card t={t} t0={o(I('On my kit'), I('Now the cable'))} x={1220} y={170} lines={[['BUTTON BOX 15.8 × 14.7'], ['USB PLUG 14.3'], ['HOLE 17 × 16 → ≈ 1 MM SPARE', C.yellow], ['MEASURE YOUR KIT', C.red]]} /></>,
  'HULL THE CABLE CHANNEL 2': () => <Tag text="TWO HOLES · 3.7 MM ACROSS · 4.2 TALL · ON THE WORKPLANE" />,
  'HULL THE CABLE CHANNEL 3': () => <Tag text="HULL = SHRINK-WRAP · TWO HOLES → ONE SLOT · GROUP → CHANNEL UNDERNEATH" />,
  'HULL THE CABLE CHANNEL 4': (t) => <><Tag text="3 PAIRS OF BUMPS · 2 MM WIDE · 1.4 TALL · GROUPED IN LAST" /><Card t={t} t0={o(I('Each pair leaves'), I('One last touch'))} x={1220} y={170} lines={[['GAP 2.8 MM'], ['CABLE 3 MM', C.yellow], ['PRESS IN: IT CLICKS + STAYS', C.green]]} /></>,
  'TURN THE BASE 1': (t) => <><Tag text="ROTATION › ABOUT Z (HEIGHT): 22.5°" /><Pill text="TURN BOTH PARTS THE SAME" x={60} y={180} t0={o(I('If only one'), I('One more thing before'))} bg={C.red} fg={C.ink} size={42} /></>,
  'TURN THE BASE 2': () => <Tag text="FOOT · SEAT · POCKET · HOLE + CHANNEL" color={C.green} />,
  'LOFT THE SHADE 1': () => <Tag text="LOFT · POLYGON 8 CORNERS · 82 MM → 66 MM · 140 MM TALL" />,
  'LOFT THE SHADE 2': () => <Tag text="WALL THICKNESS 2 MM → A TUBE, OPEN AT BOTH ENDS" />,
  'LOFT THE SHADE 3': () => <Tag text="ON THE LEDGE (30 MM UP) · TURNED 22.5°, SAME AS THE BASE" />,
  'MOONS WITHOUT SUPPORTS 1': () => <Tag text="TEST FIRST · 2 MM WALL · LIBRARY CRESCENT · SHOW OVERHANGS (45°)" />,
  'MOONS WITHOUT SUPPORTS 2': () => <Tag text="A FLAT STRETCH ACROSS THE TOP OF THE HOLE · EVERY TILT: STILL RED" color={C.red} />,
  'MOONS WITHOUT SUPPORTS 3': () => <Tag text="CYLINDER 12 MM + HOLE 21.6 MM · 9.4 RIGHT, 2.1 UP · GROUP" />,
  'MOONS WITHOUT SUPPORTS 4': () => <Tag text="ABOUT 4 MM OF FLAT TOP EDGE: SHORT ENOUGH TO BRIDGE" color={C.green} />,
  'MOONS WITHOUT SUPPORTS 5': () => <Tag text="PATTERN: 7 UP, 17 MM · COPY: 12 ACROSS, 8.5 UP · DELETE THE TOP · 13 MOONS" />,
  'PUNCH 1': () => <Tag text="PUNCH · THE MOONS STAY · DIRECTION Y (FRONT TO BACK)" />,
  'PUNCH 2': () => <Tag text="STRAIGHT THROUGH: FRONT AND BACK IN ONE CLICK" />,
  'PUNCH 3': () => <Tag text="MOONS TURNED → X · SHADE TURNED 45° → X AND Y AGAIN · 8 FACES" />,
  'PUNCH 4': () => <Tag text="HIDE THE MOONS · PRINT CHECK · CHECK THE SLICER TOO" />,
  'WHERE LOFT HIT ITS LIMITS 1': () => <Tag text="IN THE VERSION I USED, IN MY TESTS" color={C.sub} />,
  'WHERE LOFT HIT ITS LIMITS 2': () => <Tag text="HEXAGON IN A NON-SQUARE BOX → PUNCH FAILED" color={C.red} />,
  'WHERE LOFT HIT ITS LIMITS 3': () => <Tag text="POLYGON → CIRCLE WITH A WALL · A TWIST → CUTS FAILED" color={C.red} />,
  'WHERE LOFT HIT ITS LIMITS 4': () => <Tag text="WHAT WORKED: OCTAGON → OCTAGON SHADE · ROUND → OCTAGON SOLID BASE" color={C.green} />,
  'WHERE LOFT HIT ITS LIMITS 5': () => <Tag text="AFTER A LOFT: PRINT CHECK OR ONE QUICK CUT" color={C.yellow} />,
  'PRINTING 1': (t) => <><Tag text="FILE › EXPORT · STL" /><Card t={t} t0={o(I('I printed them'), I('Export both'))} lines={[['PLA · 0.2 MM STANDARD'], ['2 WALLS · 15% INFILL'], ['NO SUPPORTS', C.green]]} /></>,
  'PRINTING 2': (t) => <><Tag text="THE MOON SHADE PRINTING · TIMELAPSE" /><Card t={t} t0={0.4} x={1280} lines={[['WHITE OR PALE: WALLS GLOW', C.yellow], ['UPRIGHT · NO SUPPORTS'], ['A BIT OVER 2 HOURS', C.sub], ['MOONS PRINTED CLEAN', C.green]]} /></>,
};

type BeatDef = [number, (t: number) => React.ReactNode];
const Puck: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <ellipse cx={0} cy={30} rx={300} ry={70} fill="#9aa3ad" />
    <rect x={-300} y={0} width={600} height={30} fill="#9aa3ad" />
    <ellipse cx={0} cy={0} rx={300} ry={70} fill="#e9eef3" />
    <ellipse cx={0} cy={0} rx={250} ry={56} fill="#fff8d6" />
    <path d="M 300 18 C 420 30, 470 80, 560 90" stroke={C.ink} strokeWidth={9} fill="none" />
    <rect x={560} y={70} width={90} height={44} rx={10} fill="#3b4a66" />
    <path d="M 650 92 C 720 92, 760 120, 820 120" stroke={C.ink} strokeWidth={9} fill="none" />
    <rect x={820} y={104} width={60} height={32} rx={4} fill="#c9d2dc" />
  </g>
);
const MOON = 'M 2 -14 A 14 14 0 1 0 2 14 A 11 11 0 1 1 2 -14 Z';
const LampArt: React.FC<{ x: number; y: number; s?: number; lit?: number; k?: number }> = ({ x, y, s = 1, lit = 0, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    {lit > 0 && <ellipse cx={0} cy={-250} rx={420} ry={360} fill={C.yellow} opacity={0.12 * lit} />}
    <path d="M -190 0 C -180 -40, -130 -60, -120 -80 L 120 -80 C 130 -60, 180 -40, 190 0 Z" fill="#475569" />
    <rect x={-125} y={-100} width={250} height={22} fill="#475569" />
    <path d="M -120 -100 L -96 -480 L 96 -480 L 120 -100 Z" fill={lit ? '#fff7d1' : '#f1f5f9'} />
    <path d="M -40 -100 L -32 -480 L 32 -480 L 40 -100 Z" fill="#000" opacity={0.05} />
    {Array.from({ length: 14 }).map((_, i) => { const col = i % 2, row = Math.floor(i / 2); const yy = -150 - row * 48 - col * 24; const xx = (col ? 26 : -26) * (1 - row * 0.03); return <path key={i} transform={`translate(${xx} ${yy}) scale(0.9)`} d={MOON} fill={lit ? C.yellow : '#475569'} />; })}
  </g>
);
const pa = (n: string) => PARAS.find(([x]) => x === n)!;
const B: BeatDef[] = [
  // PROMISE
  [I('Today we'), (t) => <><Bg /><H1 text="BUILT IN LAYERLING" color={C.yellow} /><Sub text="free CAD in your browser · start to finish" /><Layer><LampArt x={1450} y={980} s={1.2} k={pop(t, 0.4)} /></Layer><Pill text="A BASE: HOLDS THE LIGHT, HIDES THE CABLE" x={160} y={420} t0={o(I('A base that'), I('Today we'))} bg={C.teal} size={40} /><Pill text="A SHADE WITH MOON-SHAPED HOLES" x={160} y={530} t0={o(I('A base that'), I('Today we')) + 2} bg={C.yellow} size={40} /></>],
  [I('Along the way'), (t) => { const b = I('Along the way'); return <><Bg panel /><H1 text="4 TOOLS" color={C.yellow} />{[['LOFT', 'one outline → another', C.teal], ['CUT OUT', 'pockets for parts you bought', C.orange], ['HULL', 'slots + smooth joins', C.blue], ['PUNCH', 'patterns through a wall', C.yellow]].map(([a, d, c], i) => { const k = pop(t, 0.3 + i * 0.55); const k2 = ease(t, o(I('Shapes that change'), b) + i * 1.4); return k <= 0 ? null : <div key={a} style={{ position: 'absolute', left: 120 + i * 430, top: 330, width: 390, height: 330, borderRadius: 30, background: C.panel2, border: `6px solid ${c}`, scale: `${k}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}><div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 74, color: c }}>{a}</div><div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 30, color: C.ink, opacity: k2, textAlign: 'center', padding: '0 20px' }}>{d}</div></div>; })}
    <Pill text="LAYERLING IS FREE · LINK IN THE DESCRIPTION" x={960} y={760} anchor="center" t0={o(I('Layerling is free'), b)} bg={C.panel} fg={C.ink} size={38} />
    <Pill text="LATER: WHERE LOFT HIT ITS LIMITS" x={960} y={870} anchor="center" t0={o(I('Later on'), b)} bg={C.red} fg={C.ink} size={40} /></>; }],
  // THE LIGHT
  [I('Everything starts'), (t) => { const b = I('Everything starts'); return <><Bg /><H1 text="START WITH THE PART" /><Sub text="Bambu Lab LED Lamp Kit" t0={o(I('This is Bambu'), b)} /><Layer><Puck x={720} y={640} s={1} k={pop(t, 0.4)} /></Layer>
    <Card t={t} t0={o(I("It's a five volt"), b)} x={1300} y={250} lines={[['5 V · 3 W'], ['CABLE ≈ 1.4 M (56 IN)']]} />
    <Pill text="⌀ ≈ 59.5 MM (MEASURED)" x={420} y={800} t0={o(I('Mine measures'), b)} bg={C.yellow} size={44} />
    <Pill text="8.3 MM THICK" x={420} y={900} t0={o(I('Mine measures'), b) + 2} bg={C.yellow} size={44} />
    <Pill text="LISTINGS DISAGREE: MEASURE YOURS" x={1060} y={620} t0={o(I("Listings don't"), b)} bg={C.red} fg={C.ink} size={36} /></>; }],
  [I('It sticks down'), (t) => <><Bg panel /><H1 text="HOW IT MOUNTS" /><Layer><Puck x={700} y={600} s={1} /></Layer>
    <Pill text="ADHESIVE PAD · NO SCREW HOLES" x={160} y={820} t0={0.3} bg={C.teal} size={40} />
    <Pill text="CABLE FROM THE SIDE EDGE" x={1060} y={340} t0={o(I('The cable comes out'), I('It sticks down'))} bg={C.panel} fg={C.ink} size={36} />
    <Pill text="→ BUTTON BOX → USB PLUG" x={1060} y={440} t0={o(I('The cable comes out'), I('It sticks down')) + 1.5} bg={C.panel} fg={C.ink} size={36} /></>],
  [I('That gives us three'), (t) => <><Bg /><H1 text="THREE JOBS" color={C.yellow} />{[['POCKET', 'the light sits in it', C.teal, I('A pocket the light')], ['CABLE', 'out underneath · lamp sits flat', C.orange, I('A way for the cable')], ['SHADE', 'drops on, lifts off', C.yellow, I('And a shade that')]].map(([a, d, c, i], k) => { const kk = pop(t, o(i as number, I('That gives us three'))); return kk <= 0 ? null : <div key={a as string} style={{ position: 'absolute', left: 140 + k * 560, top: 330, width: 500, height: 380, borderRadius: 30, background: C.panel2, border: `6px solid ${c}`, scale: `${kk}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}><div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 90, color: c as string }}>{a}</div><div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 32, color: C.ink, textAlign: 'center', padding: '0 24px' }}>{d}</div></div>; })}</>],
  // ASSEMBLY: the real photos, one step per sentence
  [I('Assembly takes'), () => <><Photo src="ASM08" dur={2} /><Title a="ASSEMBLY" b="ABOUT A MINUTE" top={40} /></>],
  [I('Drop the plug'), (t) => { const b = I('Drop the plug'), n = o(b + 1, b); const src = t < n * 0.33 ? 'ASM01' : t < n * 0.6 ? 'ASM03' : t < n * 0.8 ? 'ASM04' : 'ASM05'; return <><Photo src={src} dur={n} /><Tag text={t < n * 0.6 ? '1  THE PLUG DOWN THROUGH THE HOLE' : '2  THEN THE BUTTON BOX'} /></>; }],
  [I('Pull the cable'), () => <><OffthreadVideo src={staticFile('lamp/HULL4.mp4')} muted trimBefore={Math.round(Math.max(0, (CLIPLEN.HULL4 ?? 20) - 8) * FPS)} style={{ width: 1920, height: 1080 }} /><Tag text="3  PRESS THE CABLE INTO THE CHANNEL · IT CLICKS PAST THE BUMPS" /></>],
  [I('Peel the backing'), (t) => { const n = o(I('Drop the shade'), I('Peel the backing')); return <><Photo src={t < n * 0.5 ? 'ASM06' : 'ASM07'} dur={n} /><Tag text="4  PEEL THE PAD · LIGHT INTO THE POCKET" /></>; }],
  [I('Drop the shade'), () => <><Photo src="ASM08" dur={2} /><Tag text="5  SHADE OVER THE RING" /></>],
  [I('Then plug it'), () => <><Photo src="ASM09" dur={4} /><Tag text="6  ANY 5 V USB CHARGER WITH A FULL-SIZE USB PORT" /></>],
  [I('A quick note on heat'), (t) => { const b = I('A quick note on heat'); return <><Bg /><H1 text="A QUICK NOTE ON HEAT" color={C.orange} /><Pill text="AFTER A WHILE: FEEL THE BASE + SHADE" x={160} y={330} t0={o(b + 1, b)} bg={C.teal} size={46} /><Pill text="PLA CAN SOFTEN ≈ 140°F / 60°C" x={160} y={470} t0={o(b + 2, b)} bg={C.orange} size={46} /><Pill text="SMALL LED ONLY · NO HOT BULBS" x={160} y={610} t0={o(b + 3, b)} bg={C.red} fg={C.ink} size={46} /><Layer><LampArt x={1550} y={980} s={1.0} lit={1} /></Layer></>; }],
  // OUTRO
  [I('Loft for shapes'), (t) => { const b = I('Loft for shapes'); return <><Bg /><H1 text="FOUR TOOLS" color={C.yellow} />{[['LOFT', 'shapes that change', C.teal], ['CUT OUT', 'pockets that fit', C.orange], ['HULL', 'slots + smooth joins', C.blue], ['PUNCH', 'patterns through a wall', C.yellow]].map(([a, d, c], i) => <Pill key={a} text={`${a} · ${d}`} x={160} y={250 + i * 100} t0={0.3 + i * 1.5} bg={c} fg={C.bg} size={40} />)}
    <Pill text="A MINI LAMP · ≈ 17 CM (UNDER 7 IN)" x={160} y={660} t0={o(I('This is a mini lamp'), b)} bg={C.panel2} fg={C.ink} size={38} />
    <Pill text="YOUR TURN: DESIGN A MINI LAMP · SHARE A LINK 👇" x={960} y={790} anchor="center" t0={o(I('Now it'), b)} bg={C.orange} fg={C.bg} size={40} />
    <Pill text="STARS? HEARTS? INITIALS?" x={960} y={890} anchor="center" t0={o(I('What would you punch'), b)} bg={C.panel2} fg={C.ink} size={40} />
    {['👍 LIKE', '↗ SHARE', '🔔 SUBSCRIBE'].map((s, i) => <Pill key={s} text={s} x={560 + i * 300} y={990} t0={o(I('If this helped'), b) + i * 0.5} bg={[C.teal, C.yellow, C.red][i]} fg={C.bg} size={40} />)}
    <Layer><LampArt x={1640} y={720} s={0.8} lit={1} /></Layer></>; }],
];

const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const LampLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  type Item = { a: number; b: number; node: React.ReactNode };
  const items: Item[] = [];
  for (const [name, a, b] of PARAS) {
    const clip = FOOT[name];
    if (!clip) continue;
    const mid = clip.then ? S[clip.then.at][0] - 0.1 : b;
    items.push({ a, b: mid, node: <AbsoluteFill><Footage clip={clip} dur={mid - a} />{OVER[name] && <Beat render={OVER[name]} />}{CHAP[name] && <ToolBadge name={CHAP[name]} />}</AbsoluteFill> });
    if (clip.then) { const th = clip.then; items.push({ a: mid, b, node: <AbsoluteFill><Footage clip={th.clip} dur={b - mid} />{th.over && <Beat render={th.over} />}</AbsoluteFill> }); }
  }
  const sorted = [...B].sort((x, y) => x[0] - y[0]);
  sorted.forEach(([si, render], k) => {
    const para = PARAS.find(([, a, b]) => S[si][0] + 0.01 >= a && S[si][0] < b)!;
    if (FOOT[para[0]]) return;
    const nxt = sorted[k + 1];
    const a = S[si][0] - 0.1 < para[1] + 0.3 ? para[1] : S[si][0] - 0.1;
    let b = nxt ? S[nxt[0]][0] - 0.1 : LT.duration;
    const foot = PARAS.find(([n, pa2]) => FOOT[n] && pa2 > a + 0.01);
    if (foot && foot[1] < b) b = foot[1];
    items.push({ a, b, node: <Beat render={render} /> });
  });
  void pa;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {items.map((it, i) => <Sequence key={i} from={Math.round(it.a * fps)} durationInFrames={Math.max(1, Math.round((it.b - it.a) * fps))}>{it.node}</Sequence>)}
      {withAudio && <Audio src={staticFile('lamp/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const LAMP_FRAMES = Math.round(LT.duration * FPS);
