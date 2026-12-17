// OrnLong.tsx — "Three Name Ornaments in Free Browser CAD (Layerling)" (Long, 1920x1080).
// Segments run from one start time to the next. Footage segments play their clips back to back at one speed that fills
// the segment (Layerling clips from layerling-recorder/ornaments-long.mjs; phone clips JAXON/ALIJAH/LAILANI/GYROV1 made
// 16:9 with blurred sides). Tags/cards are keyed to sentences by their opening words (timeline.ts from gen_timeline.py).
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, pop, lerp, H1, Sub, Pill, Bg, Layer } from '../adaptive/kit';
import { LT } from './timeline';

const FPS = 30;
const PARAS = LT.paras as unknown as [string, number, number][];
const S = LT.sent as unknown as [number, number][];
const TXT = LT.txt as unknown as string[];
const CLIPLEN = LT.clipDur as unknown as Record<string, number>;
const I = (w: string) => { const i = TXT.findIndex((x) => x.startsWith(w)); if (i < 0) throw new Error('no sentence: ' + w); return i; };
/** start time (s) of the sentence beginning with w */
const st = (w: string) => S[I(w)][0];
/** start time (s) of a script paragraph, e.g. 'TAPER AND TWIST 1' */
const ps = (n: string) => { const p = PARAS.find(([x]) => x === n); if (!p) throw new Error('no para: ' + n); return p[1]; };

type Part = { src: string; from?: number; to?: number };
type Seg = {
  at: number;
  clips?: Part[];
  tags?: [number, string, string?][]; // [abs time, text, color]
  badges?: [number, string][]; // tool name pop-ins
  warn?: boolean; // SMALL PARTS caption
  over?: (t: number, at: number) => React.ReactNode; // t = seconds since segment start
  node?: (t: number, at: number, dur: number) => React.ReactNode; // motion beat instead of footage
};

// ---------- small pieces ----------
const Tag: React.FC<{ text: string; color?: string; k: number }> = ({ text, color = C.yellow, k }) => (
  <div style={{ position: 'absolute', left: 40, bottom: 34, background: 'rgba(19,32,59,0.9)', color, fontFamily: 'Nunito', fontWeight: 900, fontSize: 32, padding: '10px 24px', borderRadius: 14, opacity: k }}>{text}</div>
);
const Tags: React.FC<{ list: [number, string, string?][]; at: number }> = ({ list, at }) => {
  const t = useT() + at;
  const cur = [...list].reverse().find(([a]) => t >= a - 0.05);
  if (!cur) return null;
  return <Tag key={cur[1]} text={cur[1]} color={cur[2]} k={ease(t, cur[0], 0.35)} />;
};
const Badges: React.FC<{ list: [number, string][]; at: number }> = ({ list, at }) => {
  const t = useT() + at;
  const cur = [...list].reverse().find(([a]) => t >= a - 0.05 && t < a + 3.6);
  if (!cur) return null;
  const k = pop(t, cur[0], 0.4) * (1 - ease(t, cur[0] + 3.1, 0.5));
  return <div style={{ position: 'absolute', right: 50, top: 110, background: C.orange, color: C.bg, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 60, padding: '8px 34px', borderRadius: 24, scale: `${k}`, transformOrigin: 'right top' }}>{cur[1]}</div>;
};
const Warn: React.FC = () => (
  <div style={{ position: 'absolute', left: 0, right: 0, top: 26, display: 'flex', justifyContent: 'center' }}>
    <div style={{ background: 'rgba(255,90,95,0.92)', color: '#fff', fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, padding: '8px 22px', borderRadius: 12 }}>⚠ SMALL PARTS: KEEP AWAY FROM SMALL KIDS AND PETS</div>
  </div>
);
const Title: React.FC<{ a: string; b?: string; t0?: number; until?: number; top?: number }> = ({ a, b, t0 = 0.2, until = 999, top = 70 }) => {
  const t = useT();
  return <div style={{ position: 'absolute', left: 0, right: 0, top, textAlign: 'center', opacity: ease(t, t0) * (1 - ease(t, until, 0.6)) }}>
    <span style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 96, color: '#fff', WebkitTextStroke: '12px #13203b', paintOrder: 'stroke fill' }}>{a}</span>
    {b && <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: C.yellow, WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill' }}>{b}</div>}
  </div>;
};
const Card: React.FC<{ lines: [number, string, string?][]; at: number; x?: number; y?: number; size?: number }> = ({ lines, at, x = 1180, y = 190, size = 36 }) => {
  const t = useT() + at;
  if (t < lines[0][0] - 0.05) return null;
  return <div style={{ position: 'absolute', left: x, top: y, background: 'rgba(19,32,59,0.92)', borderRadius: 20, padding: '22px 30px', opacity: ease(t, lines[0][0]), maxWidth: 1920 - x - 40 }}>
    {lines.map(([a, s, c], i) => <div key={i} style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: size, color: c ?? C.ink, lineHeight: 1.45, opacity: ease(t, a, 0.4) }}>{s}</div>)}
  </div>;
};

// footage parts played back to back at one rate that fills dur
const Footage: React.FC<{ parts: Part[]; dur: number }> = ({ parts, dur }) => {
  const lens = parts.map((p) => (p.to ?? CLIPLEN[p.src] - 0.2) - (p.from ?? 0));
  const rate = lens.reduce((a, b) => a + b, 0) / dur;
  let acc = 0;
  return <AbsoluteFill style={{ background: '#000' }}>{parts.map((p, i) => {
    const d = lens[i] / rate, a = acc; acc += d;
    const last = i === parts.length - 1;
    return <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.max(1, Math.round((last ? dur - a : d) * FPS) + (last ? 0 : 1))}>
      <OffthreadVideo src={staticFile(`ornament/${p.src}.mp4`)} muted trimBefore={Math.round((p.from ?? 0) * FPS)} playbackRate={rate} style={{ width: 1920, height: 1080 }} />
    </Sequence>;
  })}</AbsoluteFill>;
};

// three tiles of the real ornaments (promise + outro)
const Tile: React.FC<{ src: string; x: number; k: number; label: string; sub?: string; color: string; from?: number; rate?: number; subK?: number }> = ({ src, x, k, label, sub, color, from = 0, rate = 1, subK = 1 }) => k <= 0 ? null : (
  <div style={{ position: 'absolute', left: x, top: 270, width: 540, height: 620, borderRadius: 28, overflow: 'hidden', border: `8px solid ${color}`, scale: `${k}`, background: '#000' }}>
    <OffthreadVideo src={staticFile(`ornament/${src}.mp4`)} muted trimBefore={Math.round(from * FPS)} playbackRate={rate} style={{ position: 'absolute', width: 1920 * 0.62, height: 1080 * 0.62, left: (540 - 1920 * 0.62) / 2, top: -20 }} />
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(19,32,59,0.92)', padding: '14px 0', textAlign: 'center' }}>
      <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 54, color }}>{label}</div>
      {sub && <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.ink, opacity: subK }}>{sub}</div>}
    </div>
  </div>
);

// the gyroscope pivot diagram (top view, gap and pin depth exaggerated: 1 mm = PX px)
const PX = 34;
export const Pivots: React.FC<{ cx: number; cy: number; gap: number; depth: number; wall: number; slide: number; s?: number }> = ({ cx, cy, gap, depth, wall, slide, s = 1 }) => {
  const R1 = 260; // outer ring inner edge
  const W = wall * PX * 0.55;
  const r2o = R1 - gap * PX; // inner ring outer edge
  const off = slide * gap * PX; // inner ring slides right
  const grip = Math.max(0, depth - slide * gap); // mm left on the left pin
  const pin = (side: number) => {
    const x0 = cx + side * R1, tip = x0 - side * (gap + depth) * PX;
    return <polygon points={`${x0},${cy - 26} ${x0},${cy + 26} ${tip},${cy}`} fill={C.yellow} />;
  };
  return <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}>
    <circle cx={cx} cy={cy} r={R1 + W / 2} fill="none" stroke={C.green} strokeWidth={W} />
    <circle cx={cx + off} cy={cy} r={r2o - W / 2} fill="none" stroke="#e9eef3" strokeWidth={W} />
    {pin(-1)}{pin(1)}
    <text x={cx} y={cy + R1 + W + 70} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={40} fill={grip <= 0.05 ? C.red : C.green}>{grip <= 0.05 ? 'PIN PULLS OUT' : `GRIP LEFT ≈ ${grip.toFixed(1)} MM`}</text>
    <text x={cx} y={cy + R1 + W + 115} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.sub}>{`GAP ${gap} MM · PIN ${depth} MM DEEP`}</text>
  </g>;
};
export const Snow: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    {[0, 60, 120, 180, 240, 300].map((a) => <g key={a} transform={`rotate(${a})`}>
      <line x1={0} y1={0} x2={0} y2={-r} stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
      <line x1={0} y1={-r * 0.55} x2={-r * 0.22} y2={-r * 0.75} stroke={C.ink} strokeWidth={11} strokeLinecap="round" />
      <line x1={0} y1={-r * 0.55} x2={r * 0.22} y2={-r * 0.75} stroke={C.ink} strokeWidth={11} strokeLinecap="round" />
    </g>)}
    <polygon points={[0, 60, 120, 180, 240, 300].map((a) => `${Math.sin(a * Math.PI / 180) * r * 0.25},${-Math.cos(a * Math.PI / 180) * r * 0.25}`).join(' ')} fill={C.blue} />
  </g>
);

// ---------- the edit ----------
const SEGS: Seg[] = [
  // HOOK
  { at: 0, clips: [{ src: 'JAXON', from: 5.6, to: 8.4 }], tags: [[0.3, 'TWISTED TREE · JAXON']] },
  { at: st('A twisted tree'), clips: [{ src: 'ALIJAH', from: 15.2, to: 18.2 }], tags: [[st('A twisted tree') + 0.2, 'CRYSTAL SNOWFLAKE · ALIJAH']] },
  { at: st('A twisted tree') + 2.6, clips: [{ src: 'LAILANI', from: 14.5, to: 23.5 }], warn: true, over: (t, at) => <Title a="DESIGNED IN LAYERLING" b="FREE CAD IN YOUR BROWSER" t0={st('I designed all') - at} top={110} /> },
  { at: st('My first gyroscope'), clips: [{ src: 'GYROV1', from: 3.6, to: 9.6 }], tags: [[st('My first gyroscope') + 0.2, 'MY FIRST GYROSCOPE · IT FELL APART', C.red]] },
  // PROMISE
  { at: ps('PROMISE 1'), node: (t, at) => <><Bg /><H1 text="ALL THREE, START TO FINISH" center y={80} /><Sub text="in Layerling · every number on screen" center y={190} />
    <Tile src="JAXON" x={110} k={pop(t, st('The tree is one') - at)} label="TREE" sub="taper + twist · wrapped name" color={C.green} rate={0.6} />
    <Tile src="ALIJAH" x={690} k={pop(t, st('The snowflake is a plain') - at)} label="SNOWFLAKE" sub="one arm × 6" color={C.red} from={8} rate={0.9} />
    <Tile src="LAILANI" x={1270} k={pop(t, st('And the gyroscope') - at)} label="GYROSCOPE" sub="4 pieces, already linked" color={C.yellow} from={4} rate={1} /></> },
  { at: ps('PROMISE 2'), node: (t, at) => { const tools: [string, string][] = [['TAPER', C.green], ['TWIST', C.green], ['WRAP AROUND A CYLINDER', C.teal], ['NARROW ALONG', C.blue], ['SLOPE ALONG', C.blue], ['PATTERN', C.yellow], ['CUT OUT', C.orange], ['PRINT CHECK', C.red]]; const step = (st('Those cover') - at - 1) / tools.length; return <><Bg panel /><H1 text="THE TOOLS YOU'LL USE" color={C.yellow} center y={90} />
    {tools.map(([n, c], i) => { const k = pop(t, 0.4 + i * step); return k <= 0 ? null : <div key={n} style={{ position: 'absolute', left: 160 + (i % 2) * 820, top: 250 + Math.floor(i / 2) * 120, width: 780, height: 96, borderRadius: 22, background: C.panel2, border: `6px solid ${c}`, scale: `${k}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: c }}>{n}</div>; })}
    <Pill text="SHAPES THAT CHANGE AS THEY RISE · NAMES ON CURVES · PARTS THAT MOVE" x={960} y={790} anchor="center" t0={st('Those cover') - at} bg={C.panel} fg={C.ink} size={34} /></>; } },
  { at: ps('PROMISE 3'), node: (t, at) => <><Bg /><H1 text="LAYERLING IS FREE" color={C.yellow} center y={260} /><Pill text="LINK IN THE DESCRIPTION 👇" x={960} y={430} anchor="center" t0={0.4} bg={C.teal} size={48} />
    <Pill text="EVERY NUMBER AS WE GO · PUT IN ANY NAME" x={960} y={560} anchor="center" t0={st("I'll give you every") - at} bg={C.panel2} fg={C.ink} size={44} /><Layer><Snow x={260} y={820} r={110} k={pop(t, 0.6)} /><Snow x={1660} y={820} r={110} k={pop(t, 0.9)} /></Layer></> },
  // TREE
  { at: ps('THE TREE: ONE STAR 1'), clips: [{ src: 'TREE1' }], tags: [[st('Drop a Star'), 'SHAPES › STAR'], [st('Give it seven'), 'POINTS 7'], [st('Set the outer'), 'OUTER 46 MM · INNER 38 MM'], [st('I also rounded'), 'OUTER FILLET 2 · INNER FILLET 3'], [st('Make it sixty two'), 'HEIGHT 62 MM']], over: (t, at) => <Title a="1 · THE TREE" t0={0.1} until={3.4} /> },
  { at: ps('TAPER AND TWIST 1'), clips: [{ src: 'TREE2' }], badges: [[ps('TAPER AND TWIST 1') + 0.1, 'TAPER']], tags: [[st('Set the top length'), 'TAPER · TOP LENGTH 4 · TOP WIDTH 4']] },
  { at: ps('TAPER AND TWIST 2'), clips: [{ src: 'TREE3' }], badges: [[ps('TAPER AND TWIST 2') + 0.1, 'TWIST']], tags: [[ps('TAPER AND TWIST 2'), 'TWIST & LEAN › TWIST'], [st("I'm using one hundred"), 'TWIST 150°'], [st('A smaller twist'), 'SMALLER = CALMER · BIGGER = SOFT-SERVE']] },
  { at: ps('THE NAME BAND 1'), clips: [{ src: 'TREE4' }, { src: 'TREE5' }], badges: [[st('Flat text on a round'), 'WRAP AROUND A CYLINDER']], tags: [[st('Drop a cylinder'), 'CYLINDER · DIAMETER 46 · HEIGHT 10'], [st('Then lift the tree'), 'TREE: ELEVATION 10'], [st('Drop a Text'), 'TEXT · "JAXON" · SIZE 6.5 · HEIGHT 1.2'], [st('Flat text on a round'), 'WRAP AROUND A CYLINDER · DIAMETER 46 → WRAP'], [st('Move the wrapped'), 'MOVE THE NAME ONTO THE BAND']] },
  { at: ps('A STAR ON TOP 1'), clips: [{ src: 'TREE6' }], tags: [[st('This one\'s a five point'), 'STAR · 5 POINTS · 18 MM · INNER 8 · 5 THICK'], [st('Stars lie flat'), 'ROTATION › ABOUT X: 90°'], [st('Then lower it'), 'SINK THE POINTS INTO THE TIP', C.green], [st('For the ribbon'), 'CYLINDER 3.5 × 12 · ABOUT X 90° · HOLE'], [st('For a bigger one'), 'BIGGER HOLE? USE THE TEARDROP HOLE SHAPE', C.teal]] },
  { at: ps('GROUP AND CHECK THE TREE 1'), clips: [{ src: 'TREE7' }], badges: [[st('Then run Print check'), 'PRINT CHECK']], tags: [[ps('GROUP AND CHECK THE TREE 1'), 'SELECT ALL › GROUP'], [st('It looks for thin'), 'THIN WALLS · FLOATING PARTS · OVERHANGS PAST 45°'], [st('The tree prints standing'), 'PRINTS STANDING UP · NO SUPPORTS', C.green]] },
  { at: ps('GROUP AND CHECK THE TREE 2'), clips: [{ src: 'JAXON', from: 0, to: 11.6 }], over: (t, at) => <Card at={at} lines={[[st("It's about eighty"), 'ABOUT 80 MM TALL'], [st('Export it'), 'EXPORT › 3MF → SLICER'], [st('My printer has'), 'GREEN + WHITE · MULTI-COLOUR UNIT', C.yellow], [st('The letters came'), 'CRISP LETTERS', C.green]]} /> },
  { at: ps('GROUP AND CHECK THE TREE 3'), clips: [{ src: 'ALIJAH', from: 15.4, to: 17.0 }], tags: [[ps('GROUP AND CHECK THE TREE 3'), 'NEXT: THE SNOWFLAKE']] },
  { at: st('Then the gyroscope, and why'), clips: [{ src: 'LAILANI', from: 17, to: 20.4 }], tags: [[st('Then the gyroscope, and why'), 'THEN: THE GYROSCOPE']] },
  // SNOWFLAKE
  { at: ps('THE SNOWFLAKE: A HEXAGON 1'), clips: [{ src: 'SNOW1' }, { src: 'SNOW2' }], badges: [[st('Narrow Along squeezes'), 'NARROW ALONG'], [st('Slope Along lowers'), 'SLOPE ALONG']], over: () => <Title a="2 · THE SNOWFLAKE" t0={0.1} until={3.2} />,
    tags: [[st('Drop a Polygon'), 'POLYGON · 6 SIDES · FLAT SIDE IN FRONT'], [st('Make it thirty'), '30 × 30 MM · 6.5 MM TALL'], [st('Set the width to thirty'), 'BOX · WIDTH 34 · LENGTH 9 · HEIGHT 6 · X 25'], [st('Set Narrow End'), 'NARROW END: RIGHT · END WIDTH 1.6'], [st('Lower the sides'), 'SLOPE ALONG · SIDES LOWERED 4.5'], [st('Put the two together'), 'A FACETED, CRYSTAL ARM', C.green]] },
  { at: ps('BRANCHES AND THE PATTERN 1'), node: (t, at) => <><Bg /><H1 text="WHY SIX ARMS?" color={C.yellow} /><Layer><Snow x={1440} y={560} r={300} k={pop(t, 0.4)} /></Layer>
    <Pill text="WATER MOLECULES LOCK INTO" x={120} y={360} t0={1.2} bg={C.blue} fg={C.ink} size={44} /><Pill text="A SIX-SIDED PATTERN AS THEY FREEZE" x={120} y={450} t0={1.8} bg={C.blue} fg={C.ink} size={44} />
    <Pill text="OURS: 6 ARMS + SIDE BRANCHES" x={120} y={620} t0={st('Ours gets six') - at} bg={C.yellow} size={44} /></> },
  { at: ps('BRANCHES AND THE PATTERN 2'), clips: [{ src: 'SNOW3' }], tags: [[st('A box fourteen'), 'BOX · LENGTH 14 · WIDTH 6 · HEIGHT 4.5'], [st('Narrow it to one'), 'END WIDTH 1.2 · SIDES LOWERED 3.3'], [st('Turn it minus sixty'), 'ABOUT Z −60° · X 29 · Y 5.6'], [st('Press Control D'), 'CTRL+D · Y −5.6 · ABOUT Z +60°']] },
  { at: ps('BRANCHES AND THE PATTERN 3'), clips: [{ src: 'SNOW4' }], badges: [[st('Now select the arm'), 'PATTERN']], tags: [[st('Now select the arm'), 'SELECT THE ARM + BOTH BRANCHES › PATTERN'], [st('Pick Circle, set'), 'CIRCLE · COUNT 6 · CENTRE 0, 0 → CREATE']] },
  { at: ps('NAME AND LOOP 1'), clips: [{ src: 'SNOW5' }], tags: [[st('A Text shape, six'), 'TEXT · SIZE 6 · HEIGHT 1.2 · ELEVATION 6.5'], [st('I turned the text'), 'TURNED TO READ UPRIGHT WHEN IT HANGS'], [st('And the loop'), 'RING 9 MM + A SHORT NECK ON ONE ARM TIP'], [st('Group everything'), 'GROUP · PRINT CHECK'], [st('The snowflake prints flat'), 'PRINTS FLAT · NO SUPPORTS', C.green], [st('The only warning'), 'ONLY WARNING: THE SHARP RIDGES (ON PURPOSE)']] },
  { at: ps('NAME AND LOOP 3'), clips: [{ src: 'ALIJAH', from: 8.6, to: 18.7 }], over: (t, at) => <Card at={at} x={1260} lines={[[at + 0.3, 'RED + A WHITE NAME'], [st('Because the name'), 'NAME ALL ON TOP'], [st('Add a filament change'), 'FILAMENT CHANGE WHERE', C.yellow], [st('Add a filament change') + 0.4, 'THE LETTERS START', C.yellow]]} /> },
  // GYROSCOPE
  { at: ps('THE GYROSCOPE: FOUR RINGS 1'), clips: [{ src: 'LAILANI', from: 4.5, to: 16.2 }], warn: true, over: () => <Title a="3 · THE GYROSCOPE" t0={0.1} until={4} top={110} /> },
  { at: ps('THE GYROSCOPE: FOUR RINGS 2'), clips: [{ src: 'GYRO1' }], warn: true, tags: [[ps('THE GYROSCOPE: FOUR RINGS 2'), 'THREE TUBES AND A DISC'], [st('The outer ring is'), 'TUBE · DIAMETER 70 · WALL 4.5 · HEIGHT 7'], [st('The next ring is'), 'TUBE 59.8 · SAME 4.5 WALL'], [st('The third ring'), 'TUBE 49.6 · DISC 39.4'], [st('That leaves a gap'), 'A 0.6 MM GAP BETWEEN EVERY PIECE', C.green]] },
  { at: ps('THE PIVOTS 1'), clips: [{ src: 'GYRO2' }], tags: [[st('Base radius three'), 'CONE · BASE RADIUS 3 · TOP 0 · HEIGHT 3'], [st('Height equal to'), 'HEIGHT = RADIUS → A 45° CONE'], [st('Turn it on its side'), 'ROTATION › ABOUT Y: −90°'], [st('Set X to twenty'), 'X 29.5 · Z 0.5'], [st('Pattern again'), 'PATTERN · CIRCLE · COUNT 2 · CENTRE 0']],
    over: (t, at) => <Card at={at} lines={[[st('The forty five degrees comes'), 'SLOPES UP TO ≈ 45° FROM UPRIGHT'], [st('Every layer sits') + 1, 'USUALLY PRINT FINE, NO SUPPORTS', C.green], [st('My print-in-place video'), 'MORE: PRINT-IN-PLACE VIDEO (LINKED)', C.teal]]} size={32} /> },
  { at: ps('CUT OUT THE SOCKETS 1'), clips: [{ src: 'GYRO3' }], badges: [[st('Then select them'), 'CUT OUT']], tags: [[st('Group the two pivots'), 'GROUP THE TWO PIVOTS'], [st('Then select them'), 'SELECT PIVOTS + RING 2 › CUT OUT'], [st('Check that the pivots'), 'PIVOTS STAY · CLEARANCE 0.4 (IT STARTS AT 0)', C.yellow], [st('A section view'), 'SECTION VIEW · AIR ALL ROUND THE CONE'], [st('The slicer preview'), 'CHECK THE SLICER PREVIEW TOO', C.teal], [st('Then group the pivots'), 'GROUP THE PIVOTS WITH THE OUTER RING']] },
  { at: ps('WHY MY FIRST ONE FELL APART 1'), clips: [{ src: 'GYROV1', from: 0.5, to: 11.0 }], tags: [[ps('WHY MY FIRST ONE FELL APART 1') + 0.2, 'VERSION 1 · SPUN NICELY, THEN CAME APART', C.red]],
    over: (t, at) => <Card at={at} x={1300} lines={[[st('That one had'), 'GAP 1 MM', C.red], [st('That one had') + 1.6, 'THINNER WALLS', C.red], [st('That one had') + 3.2, 'PINS ≈ 1 MM DEEP', C.red]]} /> },
  { at: ps('WHY MY FIRST ONE FELL APART 2'), node: (t, at) => { const s0 = st('Slide it a millimeter') - at; const slide = Math.min(1, Math.max(0, (t - s0) / 2.5)); return <><Bg /><H1 text="WHY IT FELL APART" color={C.red} /><Layer><Pivots cx={1430} cy={470} gap={1} depth={1} wall={3.5} slide={slide} /></Layer>
    <Pill text="A RING CAN SLIDE BY THE WHOLE GAP" x={120} y={330} t0={0.5} bg={C.panel2} fg={C.ink} size={38} /><Pill text="SLIDE 1 MM → FAR PIN COMES OUT 1 MM" x={120} y={430} t0={s0} bg={C.red} fg={C.ink} size={38} />
    <Pill text="THIN WALLS FLEXED → WORSE" x={120} y={530} t0={st('The thin walls') - at} bg={C.orange} size={38} /><Pill text="PRINT-IN-PLACE VIDEO: TOO BIG A GAP" x={120} y={660} t0={st('In my print-in-place') - at} bg={C.teal} size={34} /><Pill text="→ JOINTS POP OUT" x={120} y={740} t0={st('In my print-in-place') - at + 0.6} bg={C.teal} size={34} /></>; } },
  { at: ps('WHY MY FIRST ONE FELL APART 3'), node: (t) => <><Bg panel /><Sub text="MY RULE OF THUMB" center y={250} color={C.sub} size={52} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 120, color: C.yellow, scale: `${pop(t, 0.3)}` }}>PIN DEPTH &gt; GAP</div>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 80, color: C.ink, opacity: ease(t, 1.6) }}>+ A MARGIN FOR FLEX</div></> },
  { at: ps('WHY MY FIRST ONE FELL APART 4'), node: (t, at) => { const s0 = st('Even with a ring') - at; const slide = Math.min(1, Math.max(0, (t - s0) / 2)); const rows: [string, string, string][] = [['GAP', '1.0', '0.6'], ['WALL', '3.5', '4.5'], ['PIN DEPTH', '≈ 1.0', '≈ 1.9'], ['AT FULL SLIDE', '≈ 0', '≈ 1.3']]; return <><Bg /><H1 text="VERSION 1 vs VERSION 2" />
    <div style={{ position: 'absolute', left: 120, top: 300, fontFamily: 'Nunito', fontWeight: 900, fontSize: 44 }}>
      <div style={{ display: 'flex', color: C.sub, marginBottom: 18 }}><div style={{ width: 380 }}>MM</div><div style={{ width: 200, color: C.red }}>V1</div><div style={{ width: 200, color: C.green }}>V2</div></div>
      {rows.map(([a, b, c], i) => <div key={a} style={{ display: 'flex', color: C.ink, marginBottom: 22, opacity: ease(t, 0.4 + i * (s0 / 4.5)) }}><div style={{ width: 380 }}>{a}</div><div style={{ width: 200, color: C.red }}>{b}</div><div style={{ width: 200, color: C.green }}>{c}</div></div>)}
    </div><Layer><Pivots cx={1400} cy={470} gap={0.6} depth={1.9} wall={4.5} slide={slide} /></Layer></>; } },
  { at: ps('INNER PIVOTS AND THE NAME 1'), clips: [{ src: 'GYRO4' }, { src: 'GYRO5' }], tags: [[st('Same again'), 'SAME AGAIN, ONE RING IN'], [st('The next pair'), 'PIVOTS ACROSS · Y ±24.4 → CUT OUT INTO RING 3'], [st('The last pair'), 'PIVOTS ALONG X · ±19.3 → CUT OUT INTO THE DISC'], [st('Each pair sits'), 'EACH PAIR AT RIGHT ANGLES TO THE LAST'], [st('Lailani is the longest'), 'TEXT · "LAILANI" · SIZE 8 · HEIGHT 1'], [st('A ribbon loop'), 'RIBBON LOOP · PRINT CHECK'], [st('Four separate pieces'), '4 PIECES · NO WARNINGS · NO SUPPORTS', C.green]],
    over: (t, at) => <Card at={at} x={1200} y={170} size={32} lines={[[st('Print it with supports'), 'SUPPORTS OFF · NO BRIM'], [st('Watch the first'), 'WATCH THE FIRST LAYER'], [st('If your rings still'), 'STILL STICKING? BIGGER GAP', C.yellow], [st('If your rings still') + 1.5, 'TEST: PRINT-IN-PLACE VIDEO', C.teal], [st("And don't scale"), "DON'T SCALE IT DOWN", C.red]]} /> },
  { at: ps('INNER PIVOTS AND THE NAME 4'), clips: [{ src: 'LAILANI', from: 0, to: 9.0 }], warn: true, tags: [[ps('INNER PIVOTS AND THE NAME 4') + 0.2, 'GIVE EACH RING A GENTLE PUSH'], [st('Mine came out'), 'GREEN · WHITE · RED · IT STAYS TOGETHER', C.green]] },
  // OUTRO
  { at: ps('OUTRO 1'), node: (t, at) => <><Bg /><H1 text="THREE ORNAMENTS" center y={80} color={C.yellow} />
    <Tile src="JAXON" x={110} k={pop(t, 0.3)} label="TREE" sub="TAPER + TWIST" color={C.green} rate={0.8} subK={ease(t, st('The tree was all') - at + 0.5)} />
    <Tile src="ALIJAH" x={690} k={pop(t, 0.6)} label="SNOWFLAKE" sub="ONE ARM + PATTERN" color={C.red} from={9} rate={0.9} subK={ease(t, st('The tree was all') - at + 2.5)} />
    <Tile src="LAILANI" x={1270} k={pop(t, 0.9)} label="GYROSCOPE" sub="PIN DEPTH > GAP" color={C.yellow} from={15} rate={1} subK={ease(t, st('The tree was all') - at + 5)} /></> },
  { at: ps('OUTRO 2'), node: (t, at) => { const b = st('If this helped') - at; return <><Bg /><H1 text="WHICH ONE WOULD YOU MAKE?" center y={150} color={C.yellow} /><Pill text="AND WHOSE NAME GOES ON IT? TELL ME 👇" x={960} y={330} anchor="center" t0={0.5} bg={C.panel2} fg={C.ink} size={46} />
    {['👍 LIKE', '↗ SHARE', '🔔 SUBSCRIBE'].map((s, i) => <Pill key={s} text={s} x={520 + i * 330} y={520} t0={b + i * 0.6} bg={[C.teal, C.yellow, C.red][i]} fg={C.bg} size={46} />)}
    <Layer><Snow x={260} y={860} r={100} k={pop(t, 0.8)} /><Snow x={1660} y={860} r={100} k={pop(t, 1.1)} /></Layer></>; } },
];

const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const OrnLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const segs = [...SEGS].sort((a, b) => a.at - b.at);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {segs.map((sg, i) => {
        const end = i + 1 < segs.length ? segs[i + 1].at : LT.duration;
        const dur = end - sg.at;
        return <Sequence key={i} from={Math.round(sg.at * fps)} durationInFrames={Math.max(1, Math.round(end * fps) - Math.round(sg.at * fps))}>
          <AbsoluteFill>
            {sg.clips ? <Footage parts={sg.clips} dur={dur} /> : <Beat render={(t) => sg.node!(t, sg.at, dur)} />}
            {sg.over && <Beat render={(t) => sg.over!(t, sg.at)} />}
            {sg.tags && <Tags list={sg.tags} at={sg.at} />}
            {sg.badges && <Badges list={sg.badges} at={sg.at} />}
            {sg.warn && <Warn />}
          </AbsoluteFill>
        </Sequence>;
      })}
      {withAudio && <Audio src={staticFile('ornament/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const ORN_FRAMES = Math.round(LT.duration * FPS);
/** for checking: playback rate of every footage segment */
export const ORN_RATES = (() => { const segs = [...SEGS].sort((a, b) => a.at - b.at); return segs.map((sg, i) => { const end = i + 1 < segs.length ? segs[i + 1].at : LT.duration; if (!sg.clips) return null; const len = sg.clips.reduce((a, p) => a + (p.to ?? CLIPLEN[p.src] - 0.2) - (p.from ?? 0), 0); return [sg.clips.map((p) => p.src).join('+'), +(len / (end - sg.at)).toFixed(2)]; }).filter(Boolean); })();

/** segment start times, for the sound plan (swish on each cut) */
export const ORN_CUTS = [...SEGS].map((s) => [+s.at.toFixed(3), s.clips ? 'clip' : 'beat'] as [number, string]).sort((a, b) => a[0] - b[0]);
