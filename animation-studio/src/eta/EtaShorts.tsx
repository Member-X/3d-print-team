// EtaShorts.tsx: the three Shorts for "Why Your Slicer's Time Estimate Is Wrong" (1080x1920), motion graphics with word captions.
//   EtaStartShort (the start of the print)  EtaColorsShort (200 color changes)  EtaFormulaShort (2h -> 2h 16m)
// Layout: title y 190-400, picture y 430-1300, word captions at y 1390. No like/subscribe ask (Shorts rule).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { S1SENT, S1WORDS, S1DURATION, S2SENT, S2WORDS, S2DURATION, S3SENT, S3WORDS, S3DURATION } from './shortTimeline';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Label, Bar, QMark, Clock, Box3 } from '../adaptive/kit';
import { Rows, StackBar, PrinterBox, Purge } from '../printcost/ckit';
import { Rack, Photo } from '../p3c/pkit';

const SPOOLS = ['#2ec4b6', '#ff9f43', '#ffd23f', '#f4f1ea', '#ff5a5f', '#4f9bd8', '#5cd18a', '#e0408a'];
const MOVE = C.teal, GUESS = C.orange;
const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sa?: number; sb?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sa = 90, sb = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const PC: React.FC<{ text: string; y: number; t0?: number; bg?: string; fg?: string; size?: number }> = ({ text, y, t0 = 0.5, bg = C.yellow, fg, size = 40 }) => <Pill text={text} x={540} y={y} anchor="center" t0={t0} bg={bg} fg={fg} size={size} />;
const Big: React.FC<{ text: string; y: number; color?: string; size?: number; t0?: number }> = ({ text, y, color = C.yellow, size = 220, t0 = 0.2 }) => { const t = useT(); const k = pop(t, t0, 0.5); return k <= 0 ? null : <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, scale: `${k}`, lineHeight: 1 }}>{text}</div>; };
const Note: React.FC<{ text: string; y?: number }> = ({ text, y = 1300 }) => <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.sub }}>{text}</div>;
const Screen: React.FC<{ x: number; y: number; w: number; h: number; k: number; children: React.ReactNode; title?: string }> = ({ x, y, w, h, k, children, title }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 26, background: '#0b1326', border: `6px solid ${C.panel2}`, opacity: k, scale: `${lerp(0.92, 1, k)}`, overflow: 'hidden', fontFamily: 'Nunito', fontWeight: 900, color: C.ink }}>
    {title && <div style={{ padding: '14px 26px', fontSize: 32, color: C.sub, borderBottom: `3px solid ${C.panel2}` }}>{title}</div>}
    <div style={{ padding: '18px 26px' }}>{children}</div>
  </div>
);
const Step: React.FC<{ text: string; y: number; t: number; on: number; done: number; size?: number }> = ({ text, y, t, on, done, size = 56 }) => {
  const k = ease(t, on); const d = ease(t, done);
  return <div style={{ position: 'absolute', left: 130, top: y, opacity: k, translate: `${lerp(-30, 0, k)}px 0`, display: 'flex', alignItems: 'center', gap: 26, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color: d > 0.5 ? C.ink : C.sub }}>
    <div style={{ width: size * 1.1, height: size * 1.1, borderRadius: '50%', background: d > 0.5 ? C.green : 'transparent', border: `5px solid ${d > 0.5 ? C.green : C.sub}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.7, color: C.bg }}>{d > 0.5 ? '✓' : ''}</div>{text}
  </div>;
};
const Full: React.FC<{ t: number; s: (j: number) => number; b: number }> = ({ t, s, b }) => <><T a="FULL VIDEO" b="ON THE CHANNEL" sb={80} /><StackBar x={90} y={500} w={900} h={100} size={30} segs={[{ label: 'MOVES', value: 70, color: MOVE, t0: 0.3 }, { label: 'GUESSED', value: 18, color: GUESS, t0: 0.8 }, { label: '?', value: 12, color: C.red, t0: 1.3 }]} /><Note text="illustration" y={640} /><L><PrinterBox x={540} by={1270} s={0.8} t={t} /></L>{t > s(b + 1) - 0.2 && <PC text="WHY THE ESTIMATE IS OFF" y={720} t0={s(b + 1)} bg={C.panel2} fg={C.ink} size={40} />}</>;
type BeatDef = [number, (t: number, s: (j: number) => number) => React.ReactNode];

// ---------- 1. The start of the print ----------
const P1: BeatDef[] = [
  [0, (t, s) => { const m = t < s(1) ? 0 : Math.min(20, (t - s(1)) * 8); return <><Bgv /><T a="YOUR SLICER SAYS" /><Screen x={140} y={330} w={800} h={300} k={ease(t, 0.1)} title="Slicer estimate"><div style={{ fontSize: 130, color: C.teal, textAlign: 'center' }}>0h 20m</div></Screen>{t > s(1) && <Screen x={140} y={680} w={800} h={330} k={ease(t, s(1))} title="Printer"><div style={{ fontSize: 44, color: C.sub }}>at 0h {String(Math.round(m)).padStart(2, '0')}m</div><div style={{ fontSize: 96, color: C.orange, opacity: ease(t, s(1) + 2) }}>still printing</div></Screen>}{t > s(1) + 1 && <L><QMark x={540} y={1180} s={0.45} k={pop(t, s(1) + 1.5)} /></L>}<Note text="example" y={1320} /></>; }],
  [2, (t, s) => <><Bgv panel /><T a="BEFORE THE" b="FIRST LAYER" /><Step text="HEAT BED" y={470} t={t} on={0.6} done={2} /><Step text="HEAT NOZZLE" y={580} t={t} on={1.6} done={3.2} /><Step text="CHECK THE BED" y={690} t={t} on={3.2} done={4.6} /><Step text="CALIBRATE" y={800} t={t} on={4.2} done={s(3) - 0.2} /><L><Clock x={540} y={1110} r={140} t={t * 6} /></L><Label text="depends on the settings" x={540} y={900} t0={3.6} size={34} color={C.sub} /></>],
  [3, (t, s) => <><Bgv /><T a="THE SLICER" b="CAN'T MEASURE IT" cb={C.orange} sb={80} /><L><QMark x={540} y={640} s={0.5} k={pop(t, 0.4)} /></L>{t > s(4) && <PC text="SOME: ≈ 0 MIN" y={900} t0={s(4) + 0.3} bg={C.red} fg={C.ink} size={52} />}{t > s(4) && <PC text="OTHERS: A SET GUESS" y={1050} t0={s(4) + 2} bg={C.orange} size={52} />}</>],
  [5, (t, s) => <><Bgv panel /><T a="BAMBU STUDIO" sa={86} /><Photo src="nozzle/slice-truss-04.png" x={70} y={330} w={940} h={700} t0={0.2} credit="" /><PC text="PREPARE TIME: INSIDE THE TOTAL" y={1060} t0={1.4} bg={C.teal} size={40} />{t > s(6) && <PC text="MY P2S: ≈ 7 MIN" y={1170} t0={s(6)} bg={C.yellow} size={56} />}<Note text="Bambu Studio · P2S, our nozzle test" y={1300} /></>],
  [7, (t) => <><Bgv /><T a="HOTTER BED?" b="COLD START?" cb={C.orange} /><Bar label="THE GUESS" value={7} max={14} x={90} y={520} color={C.teal} t0={0.4} w={760} tag="≈ 7 min" /><Bar label="THE REAL START" value={11} max={14} x={90} y={700} color={C.orange} t0={1.4} w={760} tag="LONGER" /><Note text="illustration" y={880} /><L><Clock x={540} y={1110} r={130} t={t * 6} /></L></>],
  [8, (t, s) => <><Bgv panel /><T a="SAME FEW MINUTES" sa={80} /><Label text="10-HOUR PRINT" x={90} y={420} anchor="left" t0={0.2} size={44} color={C.ink} /><StackBar x={90} y={480} w={900} h={100} labels={false} segs={[{ label: 'START', value: 10, color: GUESS, t0: 0.4 }, { label: 'MOVES', value: 600, color: MOVE, t0: 0.6 }]} />{t > s(8) + 1.5 && <PC text="HARDLY MATTERS" y={640} t0={s(8) + 1.8} bg={C.panel2} fg={C.ink} size={40} />}{t > s(9) && <><Label text="20-MINUTE PART" x={90} y={800} anchor="left" t0={s(9)} size={44} color={C.ink} /><StackBar x={90} y={860} w={900} h={100} labels={false} segs={[{ label: 'START', value: 10, color: GUESS, t0: s(9) + 0.2 }, { label: 'MOVES', value: 20, color: MOVE, t0: s(9) + 0.4 }]} /><PC text="A BIG SHARE OF THE JOB" y={1030} t0={s(9) + 1.8} bg={C.orange} size={48} /></>}<Note text="illustration · orange = the start" y={1180} /></>],
  [10, (t, s) => <><Bgv /><T a="BATCH SMALL PARTS" sa={84} /><L>{Array.from({ length: 10 }).map((_, i) => <g key={i} opacity={ease(t, 0.2 + i * 0.08) * (t > s(11) + 1 ? 0.35 : 1)}><rect x={95 + (i % 5) * 182} y={380 + Math.floor(i / 5) * 190} width={160} height={160} rx={14} fill={C.panel2} /><rect x={105 + (i % 5) * 182} y={390 + Math.floor(i / 5) * 190} width={36} height={140} rx={8} fill={GUESS} /><Box3 x={200 + (i % 5) * 182} y={480 + Math.floor(i / 5) * 190} s={0.3} color={C.teal} /></g>)}<g opacity={ease(t, s(11))}><rect x={140} y={800} width={800} height={340} rx={24} fill={C.panel2} /><rect x={160} y={820} width={60} height={300} rx={10} fill={GUESS} />{Array.from({ length: 10 }).map((_, i) => <Box3 key={i} x={330 + (i % 5) * 140} y={920 + Math.floor(i / 5) * 130} s={0.3} color={C.teal} />)}</g></L><Label text="10 plates · 10 warm-ups" x={540} y={770} t0={0.8} size={36} color={C.ink} />{t > s(11) && <PC text="1 PLATE · 1 WARM-UP" y={1170} t0={s(11) + 0.6} bg={C.teal} size={44} />}{t > s(12) && <PC text="SLICE THE FULL PLATE" y={1270} t0={s(12)} bg={C.yellow} size={44} />}</>],
  [13, (t, s) => <><Bgv panel /><Full t={t} s={s} b={13} /></>],
  [15, (t) => <><Bgv /><T a="THE 20-MINUTE PART" b="RUNS LATE" cb={C.orange} sa={78} /><Screen x={140} y={470} w={800} h={300} k={ease(t, 0.2)} title="Slicer estimate"><div style={{ fontSize: 130, color: C.teal, textAlign: 'center' }}>0h 20m</div></Screen><PC text="+ THE START" y={860} t0={0.9} bg={C.orange} size={60} /><L><Clock x={540} y={1110} r={120} t={t * 6} /></L></>],
];

// ---------- 2. Color changes ----------
const Ams: React.FC<{ t: number; s: (j: number) => number }> = ({ t, s }) => { const steps = ['CUT', 'PULL BACK', 'LOAD NEXT', 'PURGE']; const cur = Math.min(3, Math.floor(Math.max(0, t - 0.6) / 1.6)); return <>{steps.map((l, i) => <Pill key={l} text={`${i + 1} · ${l}`} x={90} y={440 + i * 120} t0={0.4 + i * 1.6} bg={t < s(2) && cur === i ? C.yellow : C.panel2} fg={t < s(2) && cur === i ? C.bg : C.ink} size={46} />)}<L><Purge x={830} y={520} t={t} colors={SPOOLS} k={ease(t, 5)} /></L>{t > 5.5 && <Label text="out the chute" x={830} y={430} t0={5.5} size={34} color={C.ink} />}</>; };
const P2: BeatDef[] = [
  [0, (t) => { const n = Math.min(200, Math.round(200 * inout(t, 0.3, 2.4))); return <><Bgv /><T a="COLOR CHANGES" sa={86} /><div style={{ position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 260, color: C.yellow, lineHeight: 1 }}>{n}</div><Label text="changes × about 1 min each" x={540} y={690} t0={1} size={44} color={C.ink} /><L>{Array.from({ length: 14 }).map((_, i) => <rect key={i} x={340} y={780 + i * 26} width={400} height={22} fill={SPOOLS[i % 3]} opacity={ease(t, 0.3 + i * 0.12)} />)}</L><PC text="= OVER 3 HOURS OF SWAPPING" y={1200} t0={3} bg={C.red} fg={C.ink} size={48} /><Note text="illustration · 1 min per change" y={1300} /></>; }],
  [1, (t, s) => <><Bgv panel /><T a="ONE AMS CHANGE" sa={86} /><Label text="single-nozzle printer" x={540} y={330} t0={0.3} size={38} color={C.sub} /><Ams t={t} s={s} />{t > s(2) && <PC text="≈ 30 s TO A COUPLE OF MINUTES" y={1020} t0={s(2) + 0.3} bg={C.orange} size={44} />}{t > s(2) && <Label text="depends on the printer" x={540} y={1130} t0={s(2) + 1.2} size={36} color={C.ink} />}</>],
  [3, (t) => { const n = Math.round(300 * inout(t, 0.6, 2.6)); return <><Bgv /><T a="NEW COLOR" b="EVERY LAYER" cb={C.teal} /><L>{Array.from({ length: 22 }).map((_, i) => <rect key={i} x={250} y={1120 - i * 30} width={580} height={26} fill={SPOOLS[i % 3]} opacity={ease(t, 0.2 + i * 0.07)} />)}</L><div style={{ position: 'absolute', left: 0, right: 0, top: 1170, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 90, color: C.yellow }}>{n < 300 ? n : 'HUNDREDS'}</div></>; }],
  [4, (t, s) => t < s(5) + 1.2 ? <><Bgv panel /><T a="BAMBU STUDIO" b="COUNTS THEM" cb={C.teal} sb={80} /><Photo src="eta/color-changes.png" x={110} y={430} w={860} h={730} t0={0.2} credit="" /><PC text="404 COLOR CHANGES" y={1180} t0={1.1} bg={C.yellow} size={52} /><Note text="Bambu Studio · X1C, 4 colors" y={1300} /></> :
    <><Bgv panel /><T a="LOAD + UNLOAD" b="+ THE PURGE" cb={C.orange} sb={80} /><Photo src="eta/color-linetype.png" x={110} y={430} w={860} h={703} t0={s(5) + 1.2} credit="" />{t < s(6) && <PC text="PURGE 8h 43m OF 13h 47m" y={1180} t0={s(5) + 2.2} bg={C.yellow} size={46} />}{t >= s(6) &&<PC text="REAL SWAPS VARY → DRIFT" y={1180} t0={s(6) + 0.2} bg={C.orange} size={50} />}<Note text="Bambu Studio time breakdown · X1C, 4 colors" y={1310} /></>],
  [7, (t, s) => <><Bgv /><T a="BEFORE YOU PRINT" sa={84} /><PC text="CHECK THE CHANGE COUNT" y={430} t0={0.4} bg={C.yellow} size={50} /><PC text="FEWER SWITCHES = LESS TIME" y={570} t0={2.2} bg={C.teal} size={48} />{t > s(8) && <><L><rect x={240} y={720} width={600} height={300} rx={20} fill={C.panel2} />{Array.from({ length: 8 }).map((_, i) => <rect key={i} x={270} y={745 + i * 33} width={540} height={20} rx={6} fill={SPOOLS[(i * 5) % 8]} opacity={ease(t, s(8) + 0.3 + i * 0.12)} />)}</L><Label text="flush into infill" x={540} y={1050} t0={s(8) + 0.4} size={38} color={C.ink} /><PC text="LESS WASTE · SOME TIME" y={1150} t0={s(8) + 1.6} bg={C.orange} size={46} /><PC text="COMPARE THE ESTIMATES" y={1260} t0={s(8) + 3} bg={C.panel2} fg={C.ink} size={40} /></>}</>],
  [9, (t) => { const hot = Math.floor(t * 2.5) % 5; return <><Bgv panel /><T a="TOOL CHANGERS" sa={86} /><L><Rack x={300} y={700} s={1.05} n={5} filled={5} hot={hot} t={t} k={ease(t, 0.2)} /></L><PC text="SWAP IN SECONDS" y={1000} t0={0.5} bg={C.yellow} size={60} /></>; }],
  [10, (t, s) => <><Bgv /><Full t={t} s={s} b={10} /></>],
  [11, () => <><Bgv panel /><T a="200 CHANGES" b="× ABOUT 1 MIN" cb={C.ink} sb={76} /><Big text="3h 20m" y={500} size={230} color={C.red} t0={0.4} /><PC text="JUST SWAPPING FILAMENT" y={820} t0={1.6} bg={C.orange} size={50} /><Note text="illustration" y={930} /></>],
];

// ---------- 3. Your own formula ----------
const P3: BeatDef[] = [
  [0, () => <><Bgv /><T a="SLICER SAYS" /><Big text="2h 00m" y={380} size={200} color={C.teal} t0={0.2} /><Label text="really" x={540} y={680} t0={1.4} size={56} color={C.ink} /><Big text="≈ 2h 16m" y={760} size={200} color={C.yellow} t0={1.8} /><Note text="example" y={1020} /></>],
  [1, (t, s) => <><Bgv panel /><T a="LOG A FEW PRINTS" sa={84} />{t > s(2) - 0.2 && <Rows x={70} y={400} w={940} size={42} title="SLICER · REAL (PRINT → DONE)" rows={[['Short: 0h 40m', '0h 52m', s(2) + 1.5], ['Long: 6h 00m', '6h 28m', s(3) + 0.4]]} />}{t > s(3) && <PC text="SKIP ANY YOU PAUSED" y={900} t0={s(3) + 1.6} bg={C.red} fg={C.ink} size={48} />}<Note text="example numbers" y={1010} /></>],
  [4, () => <><Bgv /><T a="FIND YOUR PATTERN" sa={80} /><PC text="SLICER TOTAL" y={450} t0={0.3} bg={C.teal} size={60} /><PC text="+ A FIXED EXTRA" y={590} t0={1.3} bg={C.orange} size={60} /><PC text="+ A SMALL %" y={730} t0={2.6} bg={C.yellow} size={60} /><Note text="fitted to your own prints" y={860} /></>],
  [5, (t, s) => <><Bgv panel /><T a="SAY YOURS IS" b="+10 MIN + 5%" cb={C.yellow} /><Rows x={90} y={460} w={900} size={48} rows={[['Slicer total', '2h 00m', 0.4], ['+ fixed extra', '10 min', 1.2], ['+ 5% of 2h', '6 min', s(6) + 0.6]]} total={['REAL FINISH', '≈ 2h 16m', s(6) + 2.6]} /><Note text="example correction" y={1150} /></>],
  [7, (t, s) => <><Bgv /><T a="ALSO ADD" sa={86} /><PC text="+ PAUSES YOU PLAN" y={420} t0={0.3} bg={C.teal} size={54} />{t > s(8) && <><L><Purge x={540} y={640} t={t} colors={SPOOLS} k={ease(t, s(8))} /></L><PC text="LOTS OF COLOR CHANGES?" y={1040} t0={s(8) + 0.4} bg={C.orange} size={48} /><PC text="TIME THOSE ON THEIR OWN" y={1160} t0={s(8) + 2} bg={C.yellow} size={46} /></>}</>],
  [9, (t) => <><Bgv panel /><T a="A CLUE TO" b="WATCH FOR" /><Bar label="SHORT PRINT · EXTRA" value={12} max={40} x={90} y={470} color={C.teal} t0={0.6} w={760} tag="12 min" /><Bar label="LONG PRINT · EXTRA" value={38} max={40} x={90} y={650} color={C.red} t0={1.4} w={760} tag="38 min" /><PC text="CHECK YOUR PRINTER PROFILE" y={900} t0={2.6} bg={C.yellow} size={46} /><Note text="example numbers" y={1010} /></>],
  [10, (t, s) => <><Bgv /><Full t={t} s={s} b={10} /></>],
  [11, () => <><Bgv panel /><T a="ON THE SLICER" /><Big text="2h 00m" y={330} size={190} color={C.teal} t0={0.2} /><Label text="for real, about" x={540} y={600} t0={1.2} size={52} color={C.ink} /><Big text="2h 16m" y={680} size={230} color={C.yellow} t0={1.6} /><Note text="example" y={960} /></>],
];

const groups = (W: [string, number, number][]) => { const g: number[][] = []; let cur: number[] = [], chars = 0; W.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; };
const Captions: React.FC<{ W: [string, number, number][]; G: number[][] }> = ({ W, G }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const i = W.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = G.find((g) => g.includes(i)) ?? [i];
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1390, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>{group.map((k) => <span key={k} style={{ color: k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{W[k][0]}</span>)}</div>;
};
const Beat: React.FC<{ render: BeatDef[1]; s: (j: number) => number }> = ({ render, s }) => { const t = useT(); return <AbsoluteFill>{render(t, s)}</AbsoluteFill>; };
const make = (Bs: BeatDef[], S: [number, number][], W: [string, number, number][], D: number, voice: string) => {
  const G = groups(W);
  const Comp: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
    useFonts(); const { fps } = useVideoConfig();
    const starts = Bs.map(([i]) => (i === 0 ? 0 : Math.round((S[i][0] - 0.1) * fps))); const end = Math.round(D * fps);
    return <AbsoluteFill style={{ background: C.bg }}>{Bs.map(([b, r], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < Bs.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={r} s={(j) => S[j][0] - S[b][0] + (b === 0 ? 0 : 0.1)} /></Sequence>)}<Captions W={W} G={G} />{withAudio && <Audio src={staticFile(voice)} />}</AbsoluteFill>;
  };
  return Comp;
};
export const EtaStartShort = make(P1, S1SENT, S1WORDS, S1DURATION, 'eta/S1_voice.wav');
export const EtaColorsShort = make(P2, S2SENT, S2WORDS, S2DURATION, 'eta/S2_voice.wav');
export const EtaFormulaShort = make(P3, S3SENT, S3WORDS, S3DURATION, 'eta/S3_voice.wav');
export { S1DURATION as ETS1D, S2DURATION as ETS2D, S3DURATION as ETS3D };
