// PCShorts.tsx: the three Shorts for "What a 3D Printer Really Costs You Per Year" (1080x1920), motion graphics with word captions.
//   PCPowerShort (power $119)  PCBoxShort (one print $2.10)  PCPartsShort (parts and supplies $178)
// Layout: title y 190-400, picture y 460-1300, word captions at y 1390. No like/subscribe ask (Shorts rule).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { S1SENT, S1WORDS, S1DURATION, S2SENT, S2WORDS, S2DURATION, S3SENT, S3WORDS, S3DURATION } from './shortTimeline';
import { C, useT, ease, inout, pop, H1, Pill, Label, Bar, Check, Clock, Box3 } from '../adaptive/kit';
import { Num, Rows, StackBar, PowerCurve, PrinterBox, HotEnd, Plate, Glue, Gear } from './ckit';

const FIL = C.orange, PART = C.teal, POW = C.yellow;
const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sa?: number; sb?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sa = 90, sb = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const PC: React.FC<{ text: string; y: number; t0?: number; bg?: string; fg?: string; size?: number }> = ({ text, y, t0 = 0.5, bg = C.yellow, fg, size = 40 }) => <Pill text={text} x={540} y={y} anchor="center" t0={t0} bg={bg} fg={fg} size={size} />;
const Big: React.FC<{ text: string; y: number; color?: string; size?: number; t0?: number }> = ({ text, y, color = C.yellow, size = 220, t0 = 0.2 }) => { const t = useT(); const k = pop(t, t0, 0.5); return k <= 0 ? null : <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, scale: `${k}`, lineHeight: 1 }}>{text}</div>; };
const Note: React.FC<{ text: string; y?: number }> = ({ text, y = 1300 }) => <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.sub }}>{text}</div>;
const Full: React.FC<{ t: number }> = ({ t }) => <><T a="FULL VIDEO" b="ON THE CHANNEL" sb={80} /><StackBar x={90} y={520} w={900} h={90} size={30} segs={[{ label: 'FILAMENT', value: 520, color: FIL, t0: 0.3 }, { label: 'PARTS', value: 178, color: PART, t0: 0.7 }, { label: 'POWER', value: 119, color: POW, t0: 1.1 }]} /><L><PrinterBox x={540} by={1280} s={0.8} t={t} /></L></>;
type BeatDef = [number, (t: number, s: (j: number) => number) => React.ReactNode];

// ---------- 1. Power: 3,450 hours, about $119 ----------
const P: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="MY PRINTER RAN" /><Num value={3450} x={0} y={330} size={200} center t0={0.3} dur={2.2} color={C.yellow} /><Label text="HOURS · PAST YEAR" x={540} y={560} t0={1.5} size={48} color={C.ink} /><L><PrinterBox x={540} by={1290} s={0.85} t={t} /></L></>],
  [1, (t) => <><Bgv panel /><T a="ELECTRICITY" b="FOR ALL OF IT" cb={C.ink} sb={70} /><Num value={119} x={0} y={520} size={300} center pre="≈ $" t0={0.4} dur={1.6} color={POW} /><PC text="MY ESTIMATE" y={900} t0={1.6} bg={C.panel2} fg={C.ink} /><L><g transform="translate(540 1130)"><path d="M 20 -100 L -50 10 L -5 10 L -25 100 L 50 -15 L 5 -15 Z" fill={POW} transform={`scale(${pop(t, 0.8)})`} /></g></L></>],
  [2, (t, s) => <><Bgv /><T a="HOW MANY" b="WATTS?" /><L><PowerCurve x={110} y={560} w={860} h={420} k={0.25 * inout(t, 0.3, 1.5) + 0.75 * inout(t, 2.5, 2)} /></L><Label text="warm-up" x={260} y={500} t0={1} size={38} color={C.ink} /><Note text="illustration" y={1010} />{t > 3 && <PC text="PRINTING PLA: 100–200 W" y={1090} t0={3.5} bg={POW} size={44} />}{t > s(3) && <PC text="I USE 200 W · NOT MEASURED" y={1220} t0={s(3) + 0.3} bg={C.teal} size={38} />}</>],
  [4, (t, s) => <><Bgv panel /><T a="THE MATH" /><Rows x={70} y={450} w={940} size={52} gap={120} rows={[['200 W × 3,450 h', '= 690 kWh', 0.4], ['690 kWh × 16.3¢', '≈ $113', s(5) + 0.3], ['+ standby', '≈ $7', s(6) + 0.2, C.sub]]} total={['POWER', '≈ $119', s(6) + 1.4, POW]} />{t > s(7) && <PC text="≈ 3¢ PER PRINTING HOUR" y={1150} t0={s(7) + 0.2} bg={POW} size={46} />}</>],
  [8, (t, s) => <><Bgv /><T a="PRICIER POWER?" sa={84} /><Bar label="MY RATE · 16.3¢ / kWh" value={119} max={240} x={90} y={470} color={POW} t0={0.3} w={760} tag="$119" /><Bar label="30¢ / kWh" value={220} max={240} x={90} y={640} color={C.red} t0={1.2} w={760} tag="≈ $220" />{t > s(9) && <><Bar label="FILAMENT I BOUGHT" value={520} max={560} x={90} y={860} color={FIL} t0={s(9) + 0.3} w={760} tag="$520" /><PC text="MORE THAN 4× MY POWER" y={1130} t0={s(9) + 2.4} bg={C.ink} size={44} /></>}</>],
  [10, (t) => <><Bgv panel /><Full t={t} /></>],
  [11, (t) => <><Bgv /><T a="A WHOLE YEAR" b="OF POWER" cb={C.ink} /><Big text="≈ $119" y={520} color={POW} size={260} /><L><Clock x={540} y={1020} r={140} t={t * 3} /></L><PC text="≈ 9.5 h A DAY, ON AVERAGE" y={1200} t0={1.5} bg={C.teal} size={42} /></>],
];

// ---------- 2. One print: about $2.10 ----------
const RUN: [string, string, number, string?][] = [['Filament · 100 g', '$1.30', 0, FIL], ['Power · 4 h', '$0.13', 0, POW], ['Parts & supplies', '$0.21', 0, PART]];
const B: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="THIS SMALL BOX" /><L><Box3 x={540} y={760} s={2.4} color={C.teal} /></L><Big text="≈ $2.10" y={1080} size={170} t0={1} /><PC text="EXAMPLE · MY NUMBERS" y={330} t0={0.6} bg={C.panel2} fg={C.ink} size={36} /></>],
  [1, (t) => <><Bgv panel /><T a="SAY IT TAKES" /><L><Box3 x={330} y={800} s={1.6} color={C.teal} /><Clock x={780} y={800} r={160} t={t * 3} /></L><PC text="100 g" y={1060} t0={0.4} bg={FIL} size={60} /><Pill text="4 h" x={780} y={1060} anchor="center" t0={1.4} bg={POW} size={60} /></>],
  [2, (t, s) => <><Bgv /><T a="TO RUN IT" /><Num value={1.3} x={0} y={340} size={80} center d={1} suf="¢ / gram" t0={0.5} dur={1} color={FIL} /><Rows x={70} y={480} w={940} size={52} gap={120} rows={[[RUN[0][0], RUN[0][1], s(2) + 3, FIL], [RUN[1][0], RUN[1][1], s(3) + 0.8, POW], [RUN[2][0], RUN[2][1], s(4) + 4, PART]]} total={['TO RUN', '$1.64', s(5), C.ink]} />{t > s(4) && <Note text="≈ 5¢ per printing hour" y={1120} />}</>],
  [6, (t, s) => t < s(8) ? <><Bgv panel /><T a="THE PRINTER" b="+ 2 AMS UNITS" cb={C.teal} sb={76} /><L><PrinterBox x={540} by={1150} s={0.85} t={t} /></L><PC text="≈ $1,200 LIST PRICE" y={1190} t0={1.6} bg={C.yellow} size={44} />{t > s(7) && <PC text="÷ 3 YEARS" y={460} t0={s(7)} bg={C.ink} size={50} />}</> :
    <><Bgv panel /><T a="ALL IN" /><Rows x={70} y={420} w={940} size={48} gap={105} t0={-1} rows={[[RUN[0][0], RUN[0][1], -1, FIL], [RUN[1][0], RUN[1][1], -1, POW], [RUN[2][0], RUN[2][1], -1, PART], ['Printer share · 12¢/h', '$0.47', s(8) + 2, C.blue]]} total={['TOTAL', '≈ $2.10', s(8) + 3.5, C.yellow]} /><Note text="3 years at my printing rate (assumed)" y={1200} /></>],
  [9, (t, s) => <><Bgv /><T a="100 g INCLUDES" b="THE EXTRAS" cb={C.orange} /><StackBar x={90} y={520} w={900} h={110} size={34} segs={[{ label: 'PART', value: 55, color: C.teal, t0: 0.3 }, { label: 'SUPPORTS', value: 25, color: C.sub, t0: 0.9 }, { label: 'PURGE', value: 20, color: C.orange, t0: 1.5 }]} /><Note text="illustration" y={720} />{t > s(10) && <Rows x={120} y={820} w={840} size={40} title="FILAMENT SETTINGS" rows={[['Price per kg', '$13', s(10) + 0.6]]} total={['FILAMENT COST', '≈ $1.30', s(10) + 3, FIL]} />}</>],
  [11, (t) => <><Bgv panel /><Full t={t} /></>],
  [12, () => <><Bgv /><T a="100 g · 4 HOURS" sa={84} /><L><Box3 x={540} y={700} s={2.2} color={C.teal} /></L><Big text="≈ $2.10" y={1020} size={200} t0={0.6} /></>],
];

// ---------- 3. Parts and supplies: about $178 ----------
const Pile: React.FC<{ t: number; y?: number }> = ({ t, y = 0 }) => <L><g transform={`translate(0 ${y})`}><Plate x={540} y={1000} s={1.5} k={pop(t, 0.2)} /><HotEnd x={300} y={800} s={1.3} size="" k={pop(t, 0.5)} /><HotEnd x={800} y={780} s={1.3} size="" k={pop(t, 0.7)} color={C.teal} /><Glue x={560} y={760} s={1.3} k={pop(t, 0.9)} /><Gear x={420} y={1080} r={70} k={pop(t, 1.1)} spin={t * 40} /></g></L>;
const S3B: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="THESE EXTRAS" b="AREN'T IN THE PRICE" cb={C.ink} sb={68} /><Pile t={t} /><PC text="MORE THAN MY POWER" y={1190} t0={2.6} bg={C.red} fg={C.ink} size={46} /></>],
  [1, (t, s) => <><Bgv panel /><T a="4 HOT ENDS" b="≈ $21 EACH" cb={PART} /><L>{['0.4', '0.4', '0.6', '0.8'].map((z, i) => <HotEnd key={i} x={180 + i * 240} y={740} s={1.55} size={`${z} mm`} k={pop(t, 0.3 + i * 0.25)} color={i < 2 || t < s(3) ? '#8e9ab8' : C.teal} />)}</L>{t > s(3) && <PC text="0.6 + 0.8: A CHOICE" y={1000} t0={s(3) + 0.3} bg={C.teal} size={46} />}{t > s(3) && <Label text="for faster, chunkier prints" x={540} y={1110} t0={s(3) + 1.5} size={40} color={C.ink} />}</>],
  [4, (t) => <><Bgv /><T a="SUPERTACK PLATE" sa={82} /><L><Plate x={540} y={800} s={2} k={pop(t, 0.3)} /></L><Big text="≈ $18" y={1040} size={150} t0={1} color={PART} /></>],
  [5, (t) => <><Bgv panel /><T a="3 BOTTLES OF GLUE" sa={80} /><Label text="for my textured PEI plate" x={540} y={310} t0={0.8} size={40} color={C.ink} /><L><Plate x={540} y={960} s={1.6} textured k={pop(t, 0.3)} />{[0, 1, 2].map((i) => <Glue key={i} x={340 + i * 200} y={650} s={1.3} k={pop(t, 0.8 + i * 0.3)} />)}</L><PC text="≈ $17 EACH" y={1180} t0={2} bg={PART} size={50} /></>],
  [6, (t) => <><Bgv /><T a="EXTRUDER GEAR" sa={84} /><Label text="the part that grips the filament" x={540} y={310} t0={0.8} size={40} color={C.ink} /><L><Gear x={440} y={760} r={130} spin={t * 60} k={pop(t, 0.3)} /><Gear x={700} y={760} r={130} spin={-t * 60} k={pop(t, 0.5)} /><rect x={560} y={500} width={20} height={560} rx={10} fill={FIL} opacity={ease(t, 0.8)} /></L><Big text="≈ $25" y={1040} size={150} t0={1.4} color={PART} /></>],
  [7, (t, s) => <><Bgv panel /><Rows x={70} y={200} w={940} size={48} gap={92} title="MY PARTS + SUPPLIES" rows={[['4 hot ends', '$84', 0.2], ['SuperTack plate', '$18', 0.4], ['3 × glue', '$51', 0.6], ['Extruder gear', '$25', 0.8]]} total={['TOTAL', '≈ $178', 1.6, PART]} />{t > s(8) && <><Bar label="PARTS + SUPPLIES" value={178} max={200} x={90} y={900} color={PART} t0={s(8)} w={760} tag="$178" /><Bar label="POWER · MY ESTIMATE" value={119} max={200} x={90} y={1070} color={POW} t0={s(8) + 1} w={760} tag="≈ $119" /></>}</>],
  [9, (t, s) => <><Bgv /><T a="WHAT WEARS" b="A NOZZLE?" /><L><HotEnd x={300} y={760} s={1.6} size="PLA" /><Check x={300} y={1080} s={1.2} k={pop(t, 0.8)} />{t > s(10) && <><HotEnd x={780} y={760} s={1.6} size="CF BLEND" color={C.red} /><path d="M 750 860 L 810 860 L 800 920 L 760 920 Z" fill={C.red} opacity={0.5 + 0.5 * Math.sin(t * 5)} /></>}</L>{t > s(10) && <PC text="EVEN HARDENED STEEL WEARS" y={1120} t0={s(10) + 2.5} bg={C.red} fg={C.ink} size={40} />}{t > s(11) && <PC text="A BAD CLOG CAN, TOO" y={1240} t0={s(11)} bg={C.yellow} size={40} />}</>],
  [12, (t) => <><Bgv panel /><T a="PRINT A LOT?" /><L><Clock x={540} y={720} r={220} t={t * 4} /></L><PC text="AVERAGE > 8 h A DAY" y={1010} t0={1} bg={C.yellow} size={50} /><PC text="BAMBU: MAINTAIN MORE OFTEN" y={1140} t0={2.6} bg={C.teal} size={42} /></>],
  [13, (t) => <><Bgv /><Full t={t} /></>],
  [14, (t) => <><Bgv panel /><T a="PARTS + SUPPLIES" sa={84} /><Big text="≈ $178" y={340} size={220} color={PART} t0={0.3} /><Bar label="PARTS + SUPPLIES" value={178} max={200} x={90} y={720} color={PART} t0={1} w={760} tag="$178" /><Bar label="MY POWER, WHOLE YEAR" value={119} max={200} x={90} y={900} color={POW} t0={2} w={760} tag="≈ $119" /><PC text="MORE THAN MY POWER" y={1120} t0={3.5} bg={C.red} fg={C.ink} size={46} /></>],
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
export const PCPowerShort = make(P, S1SENT, S1WORDS, S1DURATION, 'printcost/S1_voice.wav');
export const PCBoxShort = make(B, S2SENT, S2WORDS, S2DURATION, 'printcost/S2_voice.wav');
export const PCPartsShort = make(S3B, S3SENT, S3WORDS, S3DURATION, 'printcost/S3_voice.wav');
export { S1DURATION as PCS1D, S2DURATION as PCS2D, S3DURATION as PCS3D };
