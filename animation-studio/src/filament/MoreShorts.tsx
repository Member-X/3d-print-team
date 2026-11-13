// MoreShorts.tsx — two more vertical Shorts (1080x1920) cut from the filament Long: FreezerShort and PrinterShort.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import * as FZ from './freezerTimeline';
import * as PR from './printerTimeline';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Check, Cross } from '../adaptive/kit';
import { TX } from '../veterans/vkit';
import { FC, Spool, Thermo, Drop, Bracket, Enclosure, Tire } from './fkit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90 }) => <><H1 text={a} center y={190} size={90} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const Snow: React.FC<{ t: number; n?: number }> = ({ t, n = 16 }) => <>{Array.from({ length: n }).map((_, i) => <circle key={i} cx={60 + i * 62} cy={(t * 90 + i * 151) % 700 + 460} r={7 + (i % 3) * 3} fill={C.ink} opacity={0.8} />)}</>;
const Glasses: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-120} y={-50} width={240} height={100} rx={40} fill={C.panel2} stroke={C.yellow} strokeWidth={8} /><circle cx={-55} cy={0} r={32} fill="none" stroke={C.ink} strokeWidth={8} /><circle cx={55} cy={0} r={32} fill="none" stroke={C.ink} strokeWidth={8} /><line x1={-23} y1={0} x2={23} y2={0} stroke={C.ink} strokeWidth={8} /></g>;
const Freezer: React.FC<{ x: number; y: number; w?: number; k?: number }> = ({ x, y, w = 420, k = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-280} width={w} height={560} rx={24} fill={C.panel2} stroke={C.blue} strokeWidth={8} /><circle cx={-w / 2 + 60} cy={-210} r={8} fill="#cfe4ff" /><circle cx={w / 2 - 70} cy={-170} r={6} fill="#cfe4ff" /></g>;

type BeatDef = [number, (t: number) => React.ReactNode];

// ---------------------------------------------------------------- Freezer test
const fz = (a: number, b: number) => FZ.SSENT[a][0] - FZ.SSENT[b][0];
const BF: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="FINE IN JULY" b="CRACKED IN THE COLD?" cb={C.blue} sb={72} /><L><Snow t={t} /><rect x={380} y={900} width={320} height={56} rx={14} fill={FC.pla} /></L></>],
  [1, (t) => <><Bgv panel /><T a="A QUICK" b="SCREENING CHECK" cb={C.yellow} /><L><Freezer x={540} y={860} k={pop(t, 0.3)} /></L></>],
  [2, (t) => <><Bgv /><T a="COLD CAN MAKE" b="PLASTICS MORE BRITTLE" cb={C.blue} sb={66} /><L><Thermo x={540} y={500} h={520} level={lerp(0.7, 0.12, ease(t, 0.4, 1.8))} marks={[{ v: 0.12, label: 'COLD', color: C.blue }]} /></L></>],
  [3, (t) => <><Bgv panel /><T a="PLA: LITTLE GIVE" ca={C.teal} b="WATCH IT FOR KNOCKS" cb={C.ink} sb={64} /><L><rect x={380} y={900} width={320} height={56} rx={14} fill={FC.pla} opacity={1 - ease(t, 3.0, 0.1)} /><rect x={380} y={900} width={140} height={56} rx={14} fill={FC.pla} opacity={ease(t, 3.0, 0.1)} /><rect x={560} y={940 + ease(t, 3.0, 0.6) * 80} width={140} height={56} rx={14} fill={FC.pla} opacity={ease(t, 3.0, 0.1)} /><Cross x={860} y={900} s={1.3} k={pop(t, 3.4)} /></L><Pill text="ILLUSTRATION ONLY" x={540} y={1180} anchor="center" t0={0.8} bg={C.panel2} fg={C.ink} size={36} /></>],
  [4, (t) => <><Bgv /><T a="WATER SEEPS IN" b="GAPS + HOLLOW PARTS" cb={C.blue} sb={72} /><L>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={340} y={1080 - i * 56} width={400} height={50} rx={8} fill={FC.petg} />)}{[0, 1, 2].map((i) => <Drop key={i} x={400 + i * 140} y={560 + ((t * 110 + i * 60) % 260)} s={1} k={pop(t, 0.6 + i * 0.4)} />)}</L></>],
  [5, (t) => <><Bgv panel /><T a="TRAPPED + FROZEN" b="IT EXPANDS" cb={C.red} /><L><circle cx={540} cy={860} r={lerp(70, 170, ease(t, 0.5, 2))} fill={C.blue} opacity={0.5} /><circle cx={540} cy={860} r={70} fill="#cfe4ff" /></L><Pill text="MAY CRACK THE PRINT" x={540} y={1180} anchor="center" t0={1.4} bg={C.red} fg={C.ink} size={44} /></>],
  [6, (t) => <><Bgv /><T a="PLANTERS:" b="CLEAR DRAIN HOLES" cb={C.green} sb={80} /><L><path d="M 380 700 L 700 700 L 660 1000 L 420 1000 Z" fill={FC.nylon} /><rect x={510} y={990} width={60} height={20} fill={C.bg} />{[0, 1, 2].map((i) => <Drop key={i} x={540} y={1040 + ((t * 120 + i * 60) % 160)} s={0.7} k={pop(t, 0.8 + i * 0.3)} />)}</L></>],
  [7, (t) => <><Bgv panel /><T a="THICKER WALLS" b="OR SEALANT: LESS LEAKING" cb={C.ink} sb={56} /><Pill text="NOT FREEZE-PROOF" x={540} y={760} anchor="center" t0={fz(7, 7) + 2.0} bg={C.red} fg={C.ink} size={56} /></>],
  [8, (t) => <><Bgv /><T a="CHECK THE SPOOL'S" b="COLD-TEST DATA" cb={C.yellow} sb={78} /><L><rect x={380} y={560} width={320} height={420} rx={18} fill={C.ink} opacity={pop(t, 0.4)} />{[0, 1, 2, 3].map((i) => <rect key={i} x={430} y={620 + i * 80} width={220} height={22} rx={8} fill={C.dim} />)}</L><Pill text="IF THE MAKER PUBLISHES ANY" x={540} y={1100} anchor="center" t0={1.6} bg={C.panel2} fg={C.ink} size={40} /></>],
  [9, (t) => <><Bgv panel /><T a="PRINT" b="MATCHING SAMPLES" cb={C.yellow} /><L><Bracket x={380} y={900} s={1.6} color={FC.pla} k={pop(t, 0.4)} /><Bracket x={700} y={900} s={1.6} color={FC.pla} k={pop(t, 0.9)} /></L></>],
  [10, (t) => <><Bgv /><T a="ROOM TEMP" ca={C.orange} b="vs FROZEN OVERNIGHT" cb={C.blue} sb={70} /><L><Bracket x={260} y={900} s={1.4} color={FC.pla} /><Freezer x={760} y={880} w={340} k={pop(t, 0.6)} /><Bracket x={760} y={940} s={1.1} color={FC.pla} /></L><Pill text="≈ 0°F / -18°C" x={540} y={1250} anchor="center" t0={fz(10, 10) + 3.4} bg={C.blue} fg={C.ink} size={50} /></>],
  [11, (t) => <><Bgv panel /><T a="SAFETY GLASSES ON" b="A SIMILAR LIGHT KNOCK" cb={C.yellow} sb={72} /><L><Glasses x={540} y={840} k={pop(t, 0.4)} /></L><Pill text="WHILE THE COLD ONE IS STILL COLD" x={540} y={1100} anchor="center" t0={2.6} bg={C.blue} fg={C.ink} size={38} /></>],
  [12, (t) => <><Bgv /><T a="SCREENING ONLY" b="NOT PROOF" cb={C.red} /><L><rect x={340} y={600} width={400} height={400} rx={18} fill={C.ink} opacity={pop(t, 0.4)} /><line x1={400} y1={700} x2={680} y2={700} stroke={C.dim} strokeWidth={6} /><line x1={400} y1={780} x2={680} y2={780} stroke={C.dim} strokeWidth={6} /></L></>],
  [13, (t) => <><Bgv panel /><T a="BETTER YET:" b="A WINTER OUTSIDE" cb={C.blue} /><L><Snow t={t} /><Bracket x={540} y={950} s={1.8} color={FC.asa} /></L></>],
  [14, (t) => <><Bgv /><T a="WORTH TESTING" b="OUTDOORS" cb={C.green} /><L><Spool x={340} y={860} r={130} color={FC.petg} label="PETG" k={pop(t, 0.4)} /><Spool x={740} y={860} r={130} color={FC.asa} label="ASA" k={pop(t, 0.9)} /></L></>],
  [15, (t) => <><Bgv panel /><T a="BLENDS DIFFER" b="TPU CAN STIFFEN" cb={C.yellow} sb={80} /><L><Spool x={540} y={860} r={150} color={FC.tpu} label="TPU" k={pop(t, 0.4)} /></L><Pill text="IN DEEP COLD" x={540} y={1180} anchor="center" t0={1.4} bg={C.blue} fg={C.ink} size={44} /></>],
  [16, (t) => <><Bgv /><T a="FULL VIDEO:" />{['COLD SHRINKS PARTS', 'LOOSENS SCREWS', 'A CHEAT SHEET'].map((s, i) => <Pill key={s} text={s} x={540} y={620 + i * 150} anchor="center" t0={0.6 + i * 1.6} bg={[C.blue, C.orange, C.yellow][i]} fg={i === 0 ? C.ink : C.bg} size={46} />)}</>],
  [17, (t) => <><Bgv panel /><H1 text="ON MY" center y={420} size={130} /><H1 text="CHANNEL" center y={570} size={130} color={C.yellow} t0={0.2} /><Pill text="LIKE" x={240} y={900} anchor="center" t0={0.2} bg={C.yellow} size={50} /><Pill text="SHARE" x={540} y={900} anchor="center" t0={0.9} bg={C.teal} size={50} /><Pill text="SUBSCRIBE" x={850} y={900} anchor="center" t0={1.6} bg={C.orange} size={50} /></>],
];

// ---------------------------------------------------------------- Printer check
const BP: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="BEFORE YOU BUY" b="ASA OR ABS" cb={C.orange} /><L><Spool x={340} y={860} r={130} color={FC.asa} label="ASA" k={pop(t, 0.3)} /><Spool x={740} y={860} r={130} color={FC.abs} label="ABS" k={pop(t, 0.7)} /></L><Pill text="CHECK YOUR PRINTER" x={540} y={1180} anchor="center" t0={1.6} bg={C.yellow} size={50} /></>],
  [1, (t) => <><Bgv panel /><T a="SAVE YOURSELF" b="A WASTED SPOOL" cb={C.red} /><L><Spool x={540} y={860} r={150} color={FC.asa} k={1} /><Cross x={540} y={860} s={2.4} k={pop(t, 0.6)} /></L></>],
  [2, (t) => <><Bgv /><T a="THEY SHRINK, THEN" b="CORNERS CURL" cb={C.orange} /><L><rect x={340} y={900} width={400} height={46} rx={10} fill={FC.asa} /><path d={`M 340 900 Q 320 ${870 - ease(t, 0.8, 2) * 60} 360 ${850 - ease(t, 0.8, 2) * 60}`} stroke={FC.asa} strokeWidth={30} fill="none" strokeLinecap="round" /><path d={`M 740 900 Q 760 ${870 - ease(t, 0.8, 2) * 60} 720 ${850 - ease(t, 0.8, 2) * 60}`} stroke={FC.asa} strokeWidth={30} fill="none" strokeLinecap="round" /></L></>],
  [3, (t) => <><Bgv panel /><T a="AN ENCLOSURE" b="KEEPS THE AIR WARM" cb={C.orange} sb={72} /><L><Enclosure x={540} y={860} k={pop(t, 0.4)} /></L><Pill text="WARP CONTROL" x={540} y={1180} anchor="center" t0={1.6} bg={C.orange} size={46} /></>],
  [4, (t) => <><Bgv /><T a="POTENTIALLY HARMFUL" b="EMISSIONS" cb={C.red} sb={96} /><L><Enclosure x={540} y={900} k={1} /></L><Pill text="GOOD VENTILATION · EXHAUST OUTDOORS" x={540} y={1220} anchor="center" t0={3.0} bg={C.green} size={38} /></>],
  [5, (t) => <><Bgv panel /><T a="AN ENCLOSURE" b="ALONE ISN'T ENOUGH" cb={C.red} sb={78} /><L><Enclosure x={540} y={900} k={1} /><Cross x={800} y={700} s={1.4} k={pop(t, 1.4)} /></L><Pill text="SOME OPEN PRINTERS SHOULDN'T BE ENCLOSED" x={540} y={1220} anchor="center" t0={2.4} bg={C.panel2} fg={C.ink} size={34} /></>],
  [6, (t) => <><Bgv /><T a="LOOK UP THE" b="MAKER'S GUIDANCE" cb={C.yellow} sb={80} />{['SUPPORTED FILAMENTS', 'NOZZLE LIMITS', 'BED LIMITS'].map((s, i) => <Pill key={s} text={s} x={540} y={620 + i * 130} anchor="center" t0={1.2 + i * 1.6} bg={[C.orange, C.teal, C.blue][i]} fg={i === 2 ? C.ink : C.bg} size={46} />)}</>],
  [7, (t) => <><Bgv panel /><T a="SOME NYLONS" b="PRINT OPEN" cb={C.green} /><L><Spool x={540} y={860} r={150} color={FC.nylon} label="NYLON" k={pop(t, 0.4)} /></L><Pill text="CHECK YOUR EXACT FILAMENT" x={540} y={1180} anchor="center" t0={1.6} bg={C.green} size={46} /></>],
  [8, (t) => <><Bgv /><T a="PLA + PETG" b="NO ENCLOSURE NEEDED" cb={C.green} sb={66} /><L><Spool x={340} y={860} r={130} color={FC.pla} label="PLA" k={pop(t, 0.3)} /><Spool x={740} y={860} r={130} color={FC.petg} label="PETG" k={pop(t, 0.7)} /><Check x={540} y={1130} s={1.4} k={pop(t, 1.2)} /></L></>],
  [9, (t) => <><Bgv panel /><T a="NEW?" b="START WITH THOSE TWO" cb={C.yellow} sb={76} /><L><Spool x={340} y={860} r={120} color={FC.pla} k={1} /><Spool x={740} y={860} r={120} color={FC.petg} k={1} /></L><Pill text="LEARN YOUR PRINTER FIRST" x={540} y={1180} anchor="center" t0={1.6} bg={C.teal} size={46} /></>],
  [10, (t) => <><Bgv /><T a="GOOD VENTILATION" b="WHATEVER YOU PRINT" cb={C.green} sb={76} /><L><Enclosure x={540} y={900} k={1} /></L></>],
  [11, (t) => <><Bgv panel /><T a="FULL VIDEO:" b="HOW HARD IS EACH ONE" cb={C.yellow} sb={64} />{['PLA: EASIEST', 'PETG: EASY', 'TPU: IN THE MIDDLE', 'ABS + ASA: WARPERS', 'NYLON: OFTEN HARDEST'].map((s, i) => <Pill key={s} text={s} x={540} y={520 + i * 115} anchor="center" t0={0.8 + i * 0.6} bg={[FC.pla, FC.petg, FC.tpu, FC.asa, FC.nylon][i]} fg={C.bg} size={40} />)}</>],
  [12, (t) => <><Bgv panel /><H1 text="ON MY" center y={420} size={130} /><H1 text="CHANNEL" center y={570} size={130} color={C.yellow} t0={0.2} /><Pill text="LIKE" x={240} y={900} anchor="center" t0={0.2} bg={C.yellow} size={50} /><Pill text="SHARE" x={540} y={900} anchor="center" t0={0.9} bg={C.teal} size={50} /><Pill text="SUBSCRIBE" x={850} y={900} anchor="center" t0={1.6} bg={C.orange} size={50} /></>],
];

type Tl = { SSENT: [number, number][]; SWORDS: [string, number, number][]; SDURATION: number };
const groupsOf = (W: [string, number, number][]) => { const g: number[][] = []; let cur: number[] = [], chars = 0; W.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; };
const GF = groupsOf(FZ.SWORDS), GP = groupsOf(PR.SWORDS);

const Captions: React.FC<{ W: [string, number, number][]; G: number[][] }> = ({ W, G }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const i = W.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = G.find((g) => g.includes(i)) ?? [i];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>
      {group.map((k) => <span key={k} style={{ color: k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{W[k][0]}</span>)}
    </div>
  );
};
const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

const make = (B: BeatDef[], tl: Tl, G: number[][], audio: string): React.FC<{ withAudio?: boolean }> => ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((tl.SSENT[i][0] - 0.1) * fps)));
  const end = Math.round(tl.SDURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={render} /></Sequence>)}
      <Captions W={tl.SWORDS} G={G} />
      {withAudio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
export const FreezerShort = make(BF, FZ, GF, 'filament/freezer_voice.wav');
export const PrinterShort = make(BP, PR, GP, 'filament/printer_voice.wav');
