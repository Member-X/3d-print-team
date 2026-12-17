// LHShorts.tsx — the three Shorts for the layer height Long (1080x1920), motion graphics with real Bambu slice profiles.
//   LHThickShort "Why 0.28 Layers Barely Sped Up My Print"  LHLooksShort "0.12 vs 0.28 Layers: Where You Can See It"  LHProfileShort "This Setting Changed My Print Time More Than Layer Height"
// Layout: title y 180-420, picture y 520-1260, word captions at y 1330. All times are Bambu Studio estimates.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { S1SENT, S1WORDS, S1DURATION, S2SENT, S2WORDS, S2DURATION, S3SENT, S3WORDS, S3DURATION } from './shortTimeline';
import { C, useT, ease, inout, pop, H1, Pill, Box3, Clock, Head, Helmet } from '../adaptive/kit';
import { DomeSlice, LHC, TimeBars, LineXS, Stack, FlowGauge, Steps, LH } from './lhkit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number; sa?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90, sa = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const PC: React.FC<{ text: string; y?: number; t0?: number; bg?: string; fg?: string; size?: number }> = ({ text, y = 1210, t0 = 0.5, bg = C.yellow, fg, size = 40 }) => <Pill text={text} x={540} y={y} anchor="center" t0={t0} bg={bg} fg={fg} size={size} />;
const Est: React.FC = () => <div style={{ position: 'absolute', left: 0, right: 0, top: 1270, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 26, color: C.sub }}>BAMBU STUDIO ESTIMATE · P2S · 0.4 NOZZLE</div>;
const Bars: React.FC<{ t: number; rows: [string, number, string][]; max?: number; y?: number; t0?: number }> = ({ t, rows, max = 1300, y = 820, t0 = 0.2 }) => <TimeBars t={t} rows={rows} x={120} y={y} max={max} w={700} gap={130} t0={t0} note="" />;
const HalfTop: React.FC<{ lh: LH; x: number; t: number; t0?: number }> = ({ lh, x, t, t0 = 0 }) => <svg x={x} y={520} width={440} height={640} opacity={ease(t, t0)}><rect width={440} height={640} rx={24} fill={C.panel2} /><DomeSlice lh={lh} cx={8} by={1180} s={28} half /></svg>;
const Like: React.FC = () => <><H1 text="LIKE · SHARE" center y={420} size={110} /><H1 text="SUBSCRIBE" center y={560} size={110} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.2} bg={C.yellow} size={56} /><Pill text="SHARE" x={540} y={960} anchor="center" t0={0.6} bg={C.teal} size={56} /><Pill text="SUBSCRIBE" x={540} y={1100} anchor="center" t0={1.0} bg={C.orange} size={56} /></>;
type BeatDef = [number, (t: number) => React.ReactNode];

// ---------- 1. Why 0.28 Layers Barely Sped Up My Print ----------
const a1 = (a: number, b: number) => S1SENT[a][0] - S1SENT[b][0];
const S1: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="0.28 LAYERS" b="= 55 S FASTER?" cb={C.red} /><L><Box3 x={540} y={620} s={1.4} color={C.blue} /></L><Bars t={t} rows={[['0.20 MM', 794, C.teal], ['0.28 MM', 739, C.orange]]} y={850} t0={0.6} /><Est /></>],
  [2, (t) => <><Bgv panel /><T a="THE DOME" b="≈ ¼ FASTER" cb={C.green} /><L><DomeSlice lh="0.28" cx={540} by={780} s={11} /></L><Bars t={t} rows={[['0.20 MM', 770, C.teal], ['0.28 MM', 587, C.orange]]} y={850} max={900} /><Est />{t > a1(3, 2) && <PC text="THE BLOCK HIT A LIMIT" y={460} t0={a1(3, 2)} bg={C.red} fg={C.ink} />}</>],
  [4, (t) => <><Bgv /><T a="MAX VOLUMETRIC" b="SPEED" cb={C.orange} sa={80} /><L><FlowGauge x={540} y={900} v={Math.min(21, 4 + t * 3)} lim={21} /></L>{t > a1(6, 4) && <PC text="PLA BASIC: 21 MM³/S" y={1100} t0={a1(6, 4)} bg={C.panel2} fg={C.ink} />}</>],
  [7, (t) => <><Bgv panel /><T a="THICKER LINE" b="= SLOWER NOZZLE" cb={C.red} sa={84} sb={80} /><L><LineXS x={300} y={900} w={300} h={60} /><LineXS x={780} y={900} w={300} h={84} color={C.orange} /><text x={300} y={980} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={44} fill={C.teal}>0.20</text><text x={780} y={980} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={44} fill={C.orange}>0.28</text></L><PC text="AT THE LIMIT" y={1120} t0={1.5} bg={C.red} fg={C.ink} /></>],
  [8, (t) => <><Bgv /><T a="THE BLOCK:" b="AT THE LIMIT" cb={C.red} /><L><FlowGauge x={540} y={880} v={21} lim={21} /></L><PC text="INFILL + WALLS AT 0.20 ALREADY" y={1040} t0={0.4} bg={C.blue} size={36} /></>],
  [9, (t) => <><Bgv panel /><T a="THICKER" b="SKINS" cb={C.yellow} /><L><Stack x={110} by={1000} w={380} h={40} n={5} color={C.teal} /><Stack x={590} by={1000} w={380} h={56} n={5} color={C.orange} /><text x={300} y={1070} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={40} fill={C.teal}>TOP 1.0 MM</text><text x={780} y={1070} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={40} fill={C.orange}>TOP 1.4 MM</text></L><PC text="11.6 G → 12.3 G" y={1180} t0={1} /></>],
  [10, (t) => <><Bgv /><T a="THE DOME:" b="SLOWED TO COOL" cb={C.blue} /><L><DomeSlice lh="0.2" cx={330} by={1000} s={11} /><Clock x={790} y={820} r={120} t={t} speed={3} /></L><PC text="NEVER AT THE LIMIT" y={1120} t0={1.2} bg={C.green} /></>],
  [11, (t) => <><Bgv panel /><T a="SLICE IT" b="BOTH WAYS" cb={C.teal} /><Bars t={t} rows={[['0.20', 794, C.teal], ['0.28', 739, C.orange]]} y={600} /><PC text="CHECK THE TIME FIRST" y={1000} t0={0.8} bg={C.teal} /></>],
  [12, () => <><Bgv /><T a="FULL TEST" b="ON THE CHANNEL" /><L>{(['0.12', '0.2', '0.28'] as LH[]).map((lh, i) => <DomeSlice key={lh} lh={lh} cx={200 + i * 340} by={1000} s={9} />)}</L></>],
  [13, () => <><Bgv /><Like /></>],
];

// ---------- 2. 0.12 vs 0.28 Layers: Where You Can See It ----------
const a2 = (a: number, b: number) => S2SENT[a][0] - S2SENT[b][0];
const S2: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="WHERE THIN" b="LAYERS SHOW" /><L><HalfTop lh="0.28" x={70} t={t} /><HalfTop lh="0.12" x={570} t={t} t0={0.4} /></L><div style={{ position: 'absolute', left: 70, width: 440, top: 1180, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 50, color: LHC['0.28'] }}>0.28</div><div style={{ position: 'absolute', left: 570, width: 440, top: 1180, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 50, color: LHC['0.12'] }}>0.12</div></>],
  [2, (t) => <><Bgv panel /><T a="VERTICAL WALL:" b="NO STAIRCASE" cb={C.green} sa={80} /><L><Stack x={140} by={1160} w={300} h={40} n={14} color={C.orange} /><Stack x={640} by={1160} w={300} h={17} n={33} color={C.yellow} /></L></>],
  [3, (t) => <><Bgv /><T a="FLAT TOP:" b="NO STEPS" cb={C.green} /><L><rect x={140} y={760} width={800} height={260} rx={20} fill={C.blue} /></L>{t > a2(4, 3) && <PC text="ROUGH? TOP SHELL + FLOW" y={1150} t0={a2(4, 3)} bg={C.yellow} />}</>],
  [5, (t) => <><Bgv panel /><T a="SLOPES" b="SHOW IT" cb={C.orange} /><L><Steps x={120} by={1150} deg={45} h={60} n={7} color={C.teal} k={ease(t, 0.3)} /><Steps x={560} by={1150} deg={16} h={60} n={3} color={C.orange} k={ease(t, a2(8, 5))} /></L>{t > a2(7, 5) && <PC text="45°: LEDGE ≈ 1 LAYER" y={560} t0={a2(7, 5)} bg={C.teal} />}</>],
  [8, (t) => <><Bgv /><T a="THINNER =" b="SMALLER LEDGES" cb={C.yellow} sb={80} /><L><HalfTop lh="0.28" x={70} t={t} /><HalfTop lh="0.12" x={570} t={t} t0={0.6} /></L></>],
  [9, (t) => <><Bgv panel /><T a="IT COSTS" b="TIME" cb={C.red} /><Bars t={t} rows={[['0.20', 770, C.teal], ['0.12', 1222, C.yellow]]} y={620} t0={0.4} /><Est />{t > a2(10, 9) && <PC text="≈ +60%" y={1000} t0={a2(10, 9)} bg={C.yellow} size={56} />}</>],
  [11, (t) => <><Bgv /><T a="0.12 FOR" b="CLOSE-UP LOOKS" cb={C.yellow} sb={84} /><L><Head x={300} y={860} s={1.2} /><Helmet x={760} y={880} s={1.3} /></L></>],
  [12, (t) => <><Bgv panel /><T a="HOLDS WEIGHT?" b="0.20 OR UNDER" cb={C.teal} /><PC text="VERY THICK LAYERS CAN BOND WORSE" y={760} t0={0.3} bg={C.orange} size={34} /><PC text="AND TEST IT" y={900} t0={a2(12, 12) + 3} bg={C.yellow} /></>],
  [13, () => <><Bgv /><T a="FULL TEST" b="ON THE CHANNEL" /><L>{(['0.12', '0.2', '0.28'] as LH[]).map((lh, i) => <DomeSlice key={lh} lh={lh} cx={200 + i * 340} by={1000} s={9} />)}</L></>],
  [14, () => <><Bgv /><Like /></>],
];

// ---------- 3. This Setting Changed My Print Time More Than Layer Height ----------
const a3 = (a: number, b: number) => S3SENT[a][0] - S3SENT[b][0];
const Card: React.FC<{ x: number; title: string; c: string; k: number }> = ({ x, title, c, k }) => <div style={{ position: 'absolute', left: x, top: 640, width: 420, height: 300, borderRadius: 26, background: C.panel2, border: `6px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 56, color: c, scale: `${k}` }}>{title}</div>;
const S3: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="+6 MINUTES" b="SAME LAYERS" cb={C.red} /><L><Box3 x={540} y={620} s={1.3} color={C.blue} /></L><Bars t={t} rows={[['BEFORE', 794, C.teal], ['AFTER', 1165, C.blue]]} y={850} t0={0.6} /><Est /></>],
  [2, (t) => <><Bgv panel /><T a="THE FILAMENT" b="PROFILE" cb={C.orange} /><Card x={80} title="BAMBU PLA BASIC" c={C.teal} k={pop(t, 0.3)} /><Card x={580} title="GENERIC PLA" c={C.blue} k={pop(t, a3(3, 2))} /><PC text="0.20 MM LAYERS ON BOTH" y={1050} t0={a3(3, 2) + 1} bg={C.panel2} fg={C.ink} /></>],
  [4, (t) => <><Bgv /><T a="A FLOW LIMIT" b="PER PROFILE" cb={C.orange} /><L><FlowGauge x={290} y={900} v={21} lim={21} k={ease(t, a3(6, 4))} /><FlowGauge x={790} y={900} v={12} lim={12} k={ease(t, a3(6, 4) + 2.2)} /></L><div style={{ position: 'absolute', left: 90, width: 400, top: 1000, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 32, color: C.teal, opacity: ease(t, a3(6, 4)) }}>PLA BASIC</div><div style={{ position: 'absolute', left: 590, width: 400, top: 1000, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 32, color: C.blue, opacity: ease(t, a3(6, 4) + 2.2) }}>GENERIC</div></>],
  [7, (t) => <><Bgv panel /><T a="SLOWER" b="TO COOL TOO" cb={C.blue} /><L><Clock x={540} y={820} r={150} t={t} speed={2} /></L><PC text="COOLING TARGET 4 S → 8 S" y={1080} t0={0.6} bg={C.blue} />{t > a3(8, 7) && <PC text="EVERYTHING PRINTS SLOWER" y={1180} t0={a3(8, 7)} bg={C.red} fg={C.ink} size={36} />}</>],
  [9, (t) => <><Bgv /><T a="THEN 0.28" b="LAYERS" cb={C.orange} /><Bars t={t} rows={[['GENERIC 0.20', 1165, C.blue], ['GENERIC 0.28', 1025, C.orange]]} y={620} t0={0.4} />{t > a3(10, 9) && <PC text="≈ 2 MIN BACK" y={1000} t0={a3(10, 9)} bg={C.green} />}{t > a3(11, 9) && <PC text="PLA BASIC: < 1 MIN" y={1120} t0={a3(11, 9)} bg={C.panel2} fg={C.ink} />}<Est /></>],
  [12, (t) => <><Bgv panel /><T a="PROFILE" b="> LAYER HEIGHT" cb={C.yellow} /><PC text="ON THIS BLOCK" y={700} t0={0.4} bg={C.panel2} fg={C.ink} /></>],
  [13, (t) => <><Bgv /><T a="USE THE PROFILE" b="FOR YOUR FILAMENT" cb={C.teal} sa={78} sb={74} /><PC text="CHECK THE PREVIEW TIME" y={800} t0={1.5} bg={C.yellow} size={44} /></>],
  [14, () => <><Bgv panel /><T a="FULL TEST" b="ON THE CHANNEL" /><L>{(['0.12', '0.2', '0.28'] as LH[]).map((lh, i) => <DomeSlice key={lh} lh={lh} cx={200 + i * 340} by={1000} s={9} />)}</L></>],
  [15, () => <><Bgv /><Like /></>],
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
void inout;
export const LHThickShort = make(S1, S1SENT, S1WORDS, S1DURATION, 'layerheight/S1_voice.wav');
export const LHLooksShort = make(S2, S2SENT, S2WORDS, S2DURATION, 'layerheight/S2_voice.wav');
export const LHProfileShort = make(S3, S3SENT, S3WORDS, S3DURATION, 'layerheight/S3_voice.wav');
export { S1DURATION as LH1D, S2DURATION as LH2D, S3DURATION as LH3D };
