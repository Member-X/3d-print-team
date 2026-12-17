// OrnShorts.tsx — the three Shorts for the ornament Long (1080x1920):
//   OrnGyroShort "Why My Gyroscope Ornament Fell Apart"   OrnTreeShort "A Twisted Tree Ornament from One Star"   OrnSnowShort "A Crystal Snowflake Ornament: One Arm, Six Times"
// Layout (same as the lamp Shorts): title y 190-400, picture y 560-1260, word captions at y 1330.
// Clip `from` times were worked out from the Long's timing (sentence time − segment start) × segment speed.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, OffthreadVideo, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { S1SENT, S1WORDS, S1DURATION, S2SENT, S2WORDS, S2DURATION, S3SENT, S3WORDS, S3DURATION } from './shortTimeline';
import { C, useT, H1, Pill, pop } from '../adaptive/kit';
import { Pivots, Snow } from './OrnLong';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number; sa?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90, sa = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
/** a 1920x1080 Layerling clip cropped into the 1080x700 picture window; fx/fy pick the crop */
const Clip: React.FC<{ src: string; from?: number; zoom?: number; fx?: number; fy?: number; rate?: number; tag?: string }> = ({ src, from = 0, zoom = 1.6, fx = 0.3, fy = 0.5, rate = 1, tag }) => (
  <>
    <div style={{ position: 'absolute', left: 0, top: 560, width: 1080, height: 700, overflow: 'hidden', background: '#000' }}>
      <OffthreadVideo src={staticFile(`ornament/${src}.mp4`)} muted playbackRate={rate} trimBefore={Math.round(from * 30)} style={{ position: 'absolute', width: 1080 * zoom, height: 607.5 * zoom, left: (1080 - 1080 * zoom) * fx, top: (700 - 607.5 * zoom) * fy }} />
    </div>
    {tag && <div style={{ position: 'absolute', left: 0, right: 0, top: 1272, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.sub }}>{tag}</div>}
  </>
);
/** one of the user's vertical phone clips (<NAME>_V, 1080x1920) in the picture window; fy picks the band (0 top, 1 bottom) */
const Tall: React.FC<{ src: string; from?: number; fy?: number; rate?: number; zoom?: number }> = ({ src, from = 0, fy = 0.5, rate = 1, zoom = 1 }) => (
  <div style={{ position: 'absolute', left: 0, top: 560, width: 1080, height: 700, overflow: 'hidden', background: '#000' }}>
    <OffthreadVideo src={staticFile(`ornament/${src}_V.mp4`)} muted playbackRate={rate} trimBefore={Math.round(from * 30)} style={{ position: 'absolute', width: 1080 * zoom, height: 1920 * zoom, left: (1080 - 1080 * zoom) / 2, top: (700 - 1920 * zoom) * fy }} />
  </div>
);
const Warn: React.FC = () => <div style={{ position: 'absolute', left: 0, right: 0, top: 470, display: 'flex', justifyContent: 'center' }}><div style={{ background: 'rgba(255,90,95,0.92)', color: '#fff', fontFamily: 'Nunito', fontWeight: 900, fontSize: 26, padding: '6px 18px', borderRadius: 10 }}>⚠ SMALL PARTS: KEEP AWAY FROM SMALL KIDS AND PETS</div></div>;
const Like: React.FC = () => <><H1 text="LIKE · SHARE" center y={420} size={110} /><H1 text="SUBSCRIBE" center y={560} size={110} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.2} bg={C.yellow} size={56} /><Pill text="SHARE" x={540} y={960} anchor="center" t0={0.6} bg={C.teal} size={56} /><Pill text="SUBSCRIBE" x={540} y={1100} anchor="center" t0={1.0} bg={C.orange} size={56} /></>;
const PillC: React.FC<{ text: string; y?: number; t0?: number; bg?: string; fg?: string; size?: number }> = ({ text, y = 1190, t0 = 0.5, bg = C.yellow, fg, size = 40 }) => <Pill text={text} x={540} y={y} anchor="center" t0={t0} bg={bg} fg={fg} size={size} />;
const Diagram: React.FC<{ gap: number; depth: number; wall: number; slide: number }> = (p) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><Pivots cx={540} cy={860} s={0.82} {...p} /></svg>;

type BeatDef = [number, (t: number) => React.ReactNode];

// ---------- 1. Why My Gyroscope Ornament Fell Apart ----------
const a1 = (a: number, b: number) => S1SENT[a][0] - S1SENT[b][0];
const S1: BeatDef[] = [
  [0, () => <><Bgv /><T a="MY GYROSCOPE" sa={84} b="SPUN PERFECTLY…" /><Tall src="GYROV1" from={3.6} fy={0.55} /><Warn /></>],
  [1, () => <><Bgv /><T a="…THEN IT" b="FELL APART" cb={C.red} /><Tall src="GYROV1" from={6.4} fy={0.55} /><PillC text="VERSION 1" bg={C.red} fg={C.ink} /><Warn /></>],
  [3, () => <><Bgv panel /><T a="4 PIECES" b="ALREADY LINKED" cb={C.green} /><Tall src="LAILANI" from={15} fy={0.55} /><Warn /></>],
  [4, () => <><Bgv /><T a="3 RINGS + A DISC" sa={80} b="3 PAIRS OF PIVOTS" sb={76} /><Clip src="GYRO2" from={30} zoom={1.9} fx={0.32} fy={0.5} /><PillC text="CONE PIVOTS" bg={C.yellow} /></>],
  [5, () => <><Bgv panel /><T a="LAYERLING" b="FREE CAD IN YOUR BROWSER" sb={62} cb={C.teal} /><Clip src="GYRO1" from={34} zoom={1.7} fx={0.32} fy={0.5} /></>],
  [6, () => <><Bgv /><T a="CUT OUT" b="CLEARANCE 0.4 MM" cb={C.orange} sb={80} /><Clip src="GYRO3" from={9} rate={1.2} zoom={1.6} fx={0.55} fy={0.4} /><PillC text="SOCKETS WITH AIR AROUND THE CONE" bg={C.orange} size={34} /></>],
  [7, () => <><Bgv /><T a="VERSION 1" b="1 MM GAP · 1 MM PINS" cb={C.red} sb={68} /><Diagram gap={1} depth={1} wall={3.5} slide={0} /></>],
  [8, (t) => { const s0 = a1(9, 8); return <><Bgv /><T a="A RING SLIDES" b="BY THE WHOLE GAP" cb={C.red} sb={80} /><Diagram gap={1} depth={1} wall={3.5} slide={Math.min(1, Math.max(0, (t - s0 + 0.6) / 2))} /></>; }],
  [10, () => <><Bgv panel /><T a="MY RULE" b="OF THUMB" /><div style={{ position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 112, color: C.yellow }}>PIN DEPTH</div><div style={{ position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 112, color: C.yellow }}>&gt; GAP</div><PillC text="+ A BIT EXTRA FOR FLEX" y={1100} t0={2.5} bg={C.teal} size={48} /></>],
  [11, () => <><Bgv /><T a="VERSION 2" b="0.6 GAP · BIGGER CONES" cb={C.green} sb={66} /><Diagram gap={0.6} depth={1.9} wall={4.5} slide={0} /></>],
  [12, (t) => <><Bgv /><T a="PUSHED ALL" b="THE WAY OVER" cb={C.green} /><Diagram gap={0.6} depth={1.9} wall={4.5} slide={Math.min(1, Math.max(0, (t - 1.2) / 2.2))} /></>],
  [13, (t) => <><Bgv panel /><T a="NO SUPPORTS" b="NO BRIM" cb={C.green} /><Clip src="GYRO5" from={44} zoom={1.7} fx={0.32} fy={0.5} />{t > a1(13, 13) + 2 && <PillC text="DON'T SCALE IT DOWN" t0={2} bg={C.red} fg={C.ink} size={44} />}</>],
  [14, () => <><Bgv /><T a="FOR LAILANI" b="IT STAYS TOGETHER" cb={C.green} sb={76} /><Tall src="LAILANI" from={19} fy={0.55} /><Warn /></>],
  [15, () => <><Bgv panel /><T a="FULL BUILD" b="ON THE CHANNEL" /><Tall src="LAILANI" from={23} fy={0.55} /><PillC text="+ A TREE AND A SNOWFLAKE" bg={C.panel2} fg={C.ink} size={38} /></>],
  [16, () => <><Bgv /><Like /></>],
];

// ---------- 2. A Twisted Tree Ornament from One Star ----------
const a2 = (a: number, b: number) => S2SENT[a][0] - S2SENT[b][0];
const S2: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="A TWISTED TREE" sa={84} b="FROM ONE STAR" cb={C.green} /><Tall src="JAXON" from={5.4} fy={0.45} />{t > 2.6 && <PillC text="2 SETTINGS DID IT" t0={2.6} bg={C.yellow} size={44} />}</>],
  [1, () => <><Bgv panel /><T a="LAYERLING" b="FREE CAD IN YOUR BROWSER" sb={62} cb={C.teal} /><Clip src="TREE1" from={1} zoom={1.5} fx={0.3} fy={0.5} /></>],
  [2, (t) => <><Bgv /><T a="STAR" b="7 POINTS" cb={C.yellow} /><Clip src="TREE1" from={7} zoom={1.6} fx={0.35} fy={0.5} />{t > 2.5 && <PillC text="OUTER 46 · INNER 38 MM" t0={2.5} bg={C.yellow} size={42} />}</>],
  [3, () => <><Bgv /><T a="62 MM" b="TALL" cb={C.yellow} /><Clip src="TREE1" from={26} zoom={1.6} fx={0.35} fy={0.5} /></>],
  [4, () => <><Bgv panel /><T a="1" b="TAPER" cb={C.green} /><Clip src="TREE2" from={3} zoom={1.7} fx={0.35} fy={0.5} /><PillC text="TOP 4 × 4 MM" t0={1.6} bg={C.green} size={44} /></>],
  [6, () => <><Bgv panel /><T a="2" b="TWIST 150°" cb={C.green} /><Clip src="TREE3" from={5} zoom={1.7} fx={0.35} fy={0.5} /></>],
  [7, () => <><Bgv /><T a="A SPIRAL" b="LIKE GARLAND" cb={C.green} /><Clip src="TREE3" from={10} zoom={1.7} fx={0.35} fy={0.5} /></>],
  [8, () => <><Bgv panel /><T a="A NAME BAND" b="46 × 10 MM" cb={C.teal} /><Clip src="TREE4" from={4} rate={1.6} zoom={1.6} fx={0.35} fy={0.5} /></>],
  [9, () => <><Bgv /><T a="WRAP AROUND" b="A CYLINDER" cb={C.teal} /><Clip src="TREE5" from={8} rate={1.6} zoom={1.5} fx={0.35} fy={0.5} /><PillC text="DIAMETER 46 → WRAP" t0={2} bg={C.teal} size={42} /></>],
  [10, () => <><Bgv panel /><T a="STAR ON TOP" b="+ A RIBBON HOLE" cb={C.yellow} sb={80} /><Clip src="TREE6" from={16} rate={1.6} zoom={1.7} fx={0.35} fy={0.45} /><PillC text="SUNK INTO THE TIP" bg={C.green} size={42} /></>],
  [11, () => <><Bgv /><T a="GROUP" b="PRINT CHECK" cb={C.orange} /><Clip src="TREE7" from={10} zoom={1.5} fx={0.4} fy={0.5} /></>],
  [12, () => <><Bgv panel /><T a="NO SUPPORTS" b="GREEN + WHITE" cb={C.green} /><Tall src="JAXON" from={0} fy={0.45} /><PillC text="NAME + STAR: MULTI-COLOUR UNIT" bg={C.panel2} fg={C.ink} size={36} /></>],
  [13, () => <><Bgv /><T a="FOR JAXON" cb={C.green} /><Tall src="JAXON" from={5.8} fy={0.42} /></>],
  [14, () => <><Bgv panel /><T a="FULL BUILD" b="ON THE CHANNEL" /><Tall src="ALIJAH" from={15} fy={0.55} /><PillC text="+ A SNOWFLAKE AND A GYROSCOPE" bg={C.panel2} fg={C.ink} size={36} /></>],
  [15, () => <><Bgv /><Like /></>],
];

// ---------- 3. A Crystal Snowflake Ornament: One Arm, Six Times ----------
const S3: BeatDef[] = [
  [0, () => <><Bgv /><T a="ONE CRYSTAL ARM" sa={80} b="COPIED 6 TIMES" cb={C.red} /><Tall src="ALIJAH" from={15} fy={0.55} /></>],
  [1, () => <><Bgv panel /><T a="LAYERLING" b="FREE CAD IN YOUR BROWSER" sb={62} cb={C.teal} /><Clip src="SNOW4" from={18} zoom={1.6} fx={0.32} fy={0.5} /></>],
  [2, () => <><Bgv /><T a="A HEXAGON" b="30 MM" cb={C.blue} /><Clip src="SNOW2" from={0} zoom={1.7} fx={0.35} fy={0.5} /></>],
  [3, () => <><Bgv /><T a="THE ARM" b="A BOX 34 × 9 × 6" cb={C.yellow} sb={76} /><Clip src="SNOW2" from={9} zoom={1.7} fx={0.35} fy={0.5} /></>],
  [4, () => <><Bgv panel /><T a="NARROW ALONG" sa={80} b="TIP 1.6 MM" cb={C.blue} /><Clip src="SNOW2" from={23} zoom={1.7} fx={0.35} fy={0.5} /><PillC text="BLUNT, NOT SHARP" t0={2.5} bg={C.blue} fg={C.ink} size={42} /></>],
  [5, () => <><Bgv panel /><T a="SLOPE ALONG" sa={80} b="SIDES −4.5 MM" cb={C.blue} /><Clip src="SNOW2" from={33} zoom={1.7} fx={0.35} fy={0.5} /></>],
  [6, () => <><Bgv /><T a="A FACETED" b="CRYSTAL ARM" cb={C.green} /><Clip src="SNOW2" from={39.5} zoom={1.8} fx={0.35} fy={0.5} /></>],
  [7, () => <><Bgv panel /><T a="2 BRANCHES" b="±60°" cb={C.yellow} /><Clip src="SNOW3" from={40} zoom={1.6} fx={0.4} fy={0.5} /></>],
  [8, () => <><Bgv /><T a="PATTERN" b="CIRCLE × 6" cb={C.yellow} /><Clip src="SNOW4" from={5} zoom={1.5} fx={0.4} fy={0.5} /></>],
  [9, () => <><Bgv /><T a="ONE ARM" b="BECOMES SIX" cb={C.green} /><Clip src="SNOW4" from={19} zoom={1.7} fx={0.32} fy={0.5} /></>],
  [10, (t) => <><Bgv panel /><T a="WHY SIX ARMS?" cb={C.yellow} /><svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><Snow x={540} y={860} r={260} k={pop(t, 0.3)} /></svg><PillC text="WATER FREEZES IN A SIX-SIDED PATTERN" t0={1.5} bg={C.blue} fg={C.ink} size={34} /></>],
  [11, () => <><Bgv /><T a="NAME + LOOP" cb={C.teal} /><Clip src="SNOW5" from={21} rate={1.5} zoom={1.6} fx={0.35} fy={0.5} /></>],
  [12, () => <><Bgv panel /><T a="PRINTS FLAT" b="NO SUPPORTS" cb={C.green} /><Clip src="SNOW5" from={38} zoom={1.6} fx={0.35} fy={0.5} /></>],
  [13, () => <><Bgv /><T a="TWO COLOURS," sa={80} b="ONE NOZZLE" cb={C.yellow} /><Tall src="ALIJAH" from={14.6} fy={0.55} /><PillC text="FILAMENT CHANGE WHERE THE LETTERS START" bg={C.yellow} size={30} /></>],
  [14, () => <><Bgv /><T a="FOR ALIJAH" cb={C.red} /><Tall src="ALIJAH" from={16.2} fy={0.55} /></>],
  [15, () => <><Bgv panel /><T a="FULL BUILD" b="ON THE CHANNEL" /><Tall src="JAXON" from={5.6} fy={0.45} /><PillC text="+ A TREE AND A GYROSCOPE" bg={C.panel2} fg={C.ink} size={38} /></>],
  [16, () => <><Bgv /><Like /></>],
];

const groups = (W: [string, number, number][]) => { const g: number[][] = []; let cur: number[] = [], chars = 0; W.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; };
const Captions: React.FC<{ W: [string, number, number][]; G: number[][] }> = ({ W, G }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const i = W.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = G.find((g) => g.includes(i)) ?? [i];
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>{group.map((k) => <span key={k} style={{ color: k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{W[k][0]}</span>)}</div>;
};
const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };
const make = (B: BeatDef[], S: [number, number][], W: [string, number, number][], D: number, voice: string) => {
  const G = groups(W);
  const Comp: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
    useFonts(); const { fps } = useVideoConfig();
    const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((S[i][0] - 0.1) * fps))); const end = Math.round(D * fps);
    return <AbsoluteFill style={{ background: C.bg }}>{B.map(([, r], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={r} /></Sequence>)}<Captions W={W} G={G} />{withAudio && <Audio src={staticFile(voice)} />}</AbsoluteFill>;
  };
  return Comp;
};
void a2;
export const OrnGyroShort = make(S1, S1SENT, S1WORDS, S1DURATION, 'ornament/S1_voice.wav');
export const OrnTreeShort = make(S2, S2SENT, S2WORDS, S2DURATION, 'ornament/S2_voice.wav');
export const OrnSnowShort = make(S3, S3SENT, S3WORDS, S3DURATION, 'ornament/S3_voice.wav');
export { S1DURATION, S2DURATION, S3DURATION };
/** beat start times per Short, for the sound plans */
export const ORN_SHORT_CUTS = { S1: S1.map(([i]) => (i === 0 ? 0 : S1SENT[i][0] - 0.1)), S2: S2.map(([i]) => (i === 0 ? 0 : S2SENT[i][0] - 0.1)), S3: S3.map(([i]) => (i === 0 ? 0 : S3SENT[i][0] - 0.1)) };
