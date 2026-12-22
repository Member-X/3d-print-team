// XGShorts.tsx: the three Shorts for "Got a 3D Printer for Christmas? The First 6 Things Worth Buying" (1080x1920).
//   XGCalipersShort (one thing to buy first)  XGPLAShort (which PLA to buy)  XGDryShort (keep filament dry)
// Layout: title y 160-400, picture y 440-1300, word captions at y 1390. No like/subscribe ask (Shorts rule). No Stacks (on trial in the Long only).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import * as T1 from './timeline_s1';
import * as T2 from './timeline_s2';
import * as T3 from './timeline_s3';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Label } from '../adaptive/kit';
import { Spool, Photo } from '../p3c/pkit';
import { Dryer, Desiccant } from '../firstweek/fkit';
import { Cal, Jar, Gauge, Wave, Drop } from './XmasGuide';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sa?: number; sb?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sa = 90, sb = 90 }) => <><H1 text={a} center y={170} size={sa} color={ca} />{b && <H1 text={b} center y={280} size={sb} color={cb} t0={0.15} />}</>;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const PC: React.FC<{ text: string; y: number; t0?: number; bg?: string; fg?: string; size?: number }> = ({ text, y, t0 = 0.5, bg = C.yellow, fg, size = 44 }) => <Pill text={text} x={540} y={y} anchor="center" t0={t0} bg={bg} fg={fg} size={size} />;
const Note: React.FC<{ text: string; y?: number }> = ({ text, y = 1300 }) => <div style={{ position: 'absolute', left: 40, right: 40, top: y, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.sub }}>{text}</div>;
type BeatDef = [number, (t: number, s: (j: number) => number) => React.ReactNode];
const Full: React.FC = () => <T a="THE FULL GUIDE" b="IS ON THE CHANNEL" sb={70} />;
const CalPhoto: React.FC<{ t0?: number; y?: number }> = ({ t0 = 0.2, y = 520 }) => <><Photo src="xmasguide/calipers.jpg" x={40} y={y} w={1000} h={397} t0={t0} credit="" fit="cover" /><Label text="my calipers" x={540} y={y + 450} t0={t0 + 0.3} size={30} color={C.sub} /></>;

// ---------- 1. The one thing to buy first: calipers ----------
const S1: BeatDef[] = [
  [0, (t, s) => <><Bgv /><T a="GOT A 3D PRINTER" b="FOR CHRISTMAS?" sa={80} sb={84} />{t > s(1) && <><CalPhoto t0={s(1) + 0.6} /><PC text="BUY THIS FIRST" y={1100} t0={s(1) + 1.4} bg={C.yellow} size={60} /></>}</>],
  [2, (t, s) => <><Bgv /><T a="DIGITAL CALIPERS" b="$20 – $30" sa={84} sb={130} /><L><Cal x={530} y={760} s={1.05} open={0.5} reading="62.40" k={pop(t, 0.3)} /></L><PC text="A FEW HUNDREDTHS OF A MM" y={1060} t0={2.2} bg={C.teal} size={44} />{t > s(3) && <Note text="US$ · prices change" y={1150} />}</>],
  [3, (t, s) => <><Bgv /><T a="PARTS THAT" b="HAVE TO FIT" />{['A CABLE CLIP', 'A SHELF BRACKET', 'A BATTERY COVER'].map((l, i) => <PC key={l} text={l} y={520 + i * 120} t0={[2.2, 3.0, 3.8][i]} bg={[C.teal, C.orange, C.blue][i]} size={52} />)}{t > s(4) && <><PC text="MEASURE THE REAL THING" y={930} t0={s(4) + 0.2} bg={C.yellow} size={50} /><PC text="LEAVE A LITTLE GAP" y={1050} t0={s(4) + 1.6} bg={C.panel2} fg={C.ink} size={44} /><PC text="FITS FIRST TIME (MORE OFTEN)" y={1170} t0={s(4) + 4.0} bg={C.green} size={40} /></>}</>],
  [5, (t, s) => {
    const open = t < s(6) ? 0.6 : t < s(7) ? lerp(0.6, 0.02, inout(t, s(6) + 0.2, 0.8)) : lerp(0.02, 0.55, inout(t, s(7), 0.8));
    const hi = t > s(9) ? 'rod' : t > s(8) ? 'in' : t > s(7) + 0.6 ? 'out' : undefined;
    const step = t > s(10) ? 'MEASURE IN 2 SPOTS · GENTLE' : t > s(9) ? '4. ROD OUT THE END → DEPTH' : t > s(8) ? '3. SMALL TOP JAWS → INSIDE A HOLE' : t > s(7) ? '2. BIG JAWS → OUTSIDE' : t > s(6) ? '1. CLOSE THE JAWS · PRESS ZERO' : '';
    const t0 = t > s(10) ? s(10) : t > s(9) ? s(9) : t > s(8) ? s(8) : t > s(7) ? s(7) : s(6);
    return <><Bgv /><T a="USING THEM" b="IS EASY" /><L><Cal x={520} y={780} s={1.15} open={open} reading={t > s(6) + 1.1 && t < s(7) ? '0.00' : ''} hi={hi as 'out' | 'in' | 'rod' | undefined} k={pop(t, 0.2)} /></L>{step && <PC key={step} text={step} y={1120} t0={t0 + 0.1} bg={t > s(10) ? C.green : C.yellow} size={40} />}</>;
  }],
  [11, (t, s) => <><Bgv /><T a="FILAMENT" b="COMES FIRST" /><L><Spool x={540} y={720} r={170} color={C.teal} k={pop(t, 0.2)} /></L><PC text="YOU CAN'T PRINT WITHOUT IT" y={980} t0={1.0} bg={C.panel2} fg={C.ink} size={42} />{t > s(12) && <PC text="CALIPERS: DOWNLOADING → DESIGNING" y={1110} t0={s(12) + 0.4} bg={C.yellow} size={38} />}</>],
  [13, () => <><Bgv /><Full /><CalPhoto t0={0.1} /><PC text="+ 5 MORE TO BUY · 4 TO SKIP" y={1100} t0={0.8} bg={C.panel2} fg={C.ink} size={42} /></>],
];

// ---------- 2. Which PLA to buy ----------
const SP: [string, string][] = [['PLA BASIC', C.teal], ['PLA+ / TOUGH', C.orange], ['SILK PLA', '#d9b35b'], ['PLA-CF', '#3a3f4a']];
const Grid: React.FC<{ t: number; t0: number; on?: number[] }> = ({ t, t0, on }) => <><L>{SP.map(([n, c], i) => <g key={n} opacity={!on || on.includes(i) ? 1 : 0.3}><Spool x={300 + (i % 2) * 480} y={620 + Math.floor(i / 2) * 400} r={140} color={c} k={pop(t, t0 + i * 0.2)} /></g>)}</L>{SP.map(([n], i) => <Label key={n} text={n} x={300 + (i % 2) * 480} y={800 + Math.floor(i / 2) * 400} t0={t0 + 0.2 + i * 0.2} size={40} color={!on || on.includes(i) ? C.ink : C.dim} />)}</>;
const Hero: React.FC<{ t: number; i: number; sub: string }> = ({ t, i, sub }) => <><L><Spool x={540} y={680} r={230} color={SP[i][1]} k={pop(t, 0.2)} spin={t * 0.4} /></L><Label text={sub} x={540} y={950} t0={0.5} size={40} color={C.sub} /></>;
const S2: BeatDef[] = [
  [0, (t, s) => <><Bgv /><T a="WHICH PLA" b="SHOULD YOU BUY?" sb={80} />{t < s(1) ? <><L><Spool x={540} y={780} r={110} color={C.teal} k={pop(t, 0.3)} /></L><PC text="THE SAMPLE RUNS OUT FAST" y={1020} t0={2.2} bg={C.red} fg={C.ink} size={44} /></> : <Grid t={t} t0={s(1)} />}</>],
  [2, (t, s) => <><Bgv /><T a="PLAIN PLA" b="THE EVERYDAY ONE" sb={70} /><Hero t={t} i={0} sub="aka PLA Basic" />{t > s(3) && ['CHEAP', 'LOADS OF COLORS', 'FAST + EASY TO PRINT'].map((l, i) => <PC key={l} text={l} y={1040 + i * 105} t0={s(3) + [0.1, 0.7, 2.4][i]} bg={i === 2 ? C.yellow : C.panel2} fg={i === 2 ? C.bg : C.ink} size={44} />)}</>],
  [4, (t, s) => <><Bgv /><T a="PLA+ / TOUGH" b="LESS BRITTLE" sb={80} /><Hero t={t} i={1} sub="recipe varies by brand" /><PC text="BENDS A LITTLE BEFORE IT SNAPS" y={1060} t0={2.2} bg={C.orange} size={40} />{t > s(5) && <PC text="CLIPS · SMALL BRACKETS" y={1170} t0={s(5)} bg={C.teal} size={44} />}</>],
  [6, (t, s) => <><Bgv /><T a="SILK PLA" b="SHINY, ALMOST METAL" sb={66} /><Hero t={t} i={2} sub="for things that look nice" />{t > s(7) && ['VASES · DECORATIONS', 'USUALLY SLOWER', 'OFTEN WEAKER'].map((l, i) => <PC key={l} text={l} y={1040 + i * 105} t0={s(7) + [0.2, 2.2, 3.4][i]} bg={[C.yellow, C.panel2, C.red][i]} fg={i ? C.ink : C.bg} size={42} />)}</>],
  [8, (t, s) => <><Bgv /><T a="CARBON FIBER PLA" b="STIFF + MATTE" sa={80} sb={80} /><Hero t={t} i={3} sub="tiny fibers mixed in" /><PC text="NEEDS A HARDENED NOZZLE" y={1060} t0={2.6} bg={C.red} fg={C.ink} size={44} />{t > s(9) && <PC text="SOME PRINTERS HAVE ONE · CHECK" y={1170} t0={s(9)} bg={C.panel2} fg={C.ink} size={40} />}</>],
  [10, (t, s) => <><Bgv /><T a="MY ADVICE" /><Grid t={t} t0={0} on={t < s(11) ? undefined : t < s(11) + 2.8 ? [0] : [0, 1]} />{t > s(11) && <PC text="PLAIN PLA · A FEW COLORS" y={1270} t0={s(11) + 0.2} bg={C.teal} size={40} />}{t > s(12) && <PC text="SILK + CF: LATER" y={460} t0={s(12)} bg={C.panel2} fg={C.ink} size={40} />}</>],
  [13, () => <><Bgv /><Full /><L><Spool x={540} y={700} r={220} color={C.teal} /></L><Label text="PLA BASIC" x={540} y={980} t0={0.2} size={50} color={C.ink} /><PC text="1 OF 6 THINGS WORTH BUYING" y={1110} t0={0.6} bg={C.yellow} size={44} /></>],
];

// ---------- 3. Keep filament dry ----------
const S3: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="YOUR FILAMENT" b="SOAKS UP WATER" /><L><Spool x={540} y={820} r={220} color={C.orange} k={pop(t, 0.2)} />{[0, 1, 2, 3, 4].map((i) => <Drop key={i} x={340 + i * 100} y={520} t={t + i} k={ease(t, 0.6 + i * 0.15)} />)}</L></>],
  [1, (t, s) => <><Bgv /><T a="WET FILAMENT" b="CAN..." /><L><g opacity={ease(t, 0.3)}><rect x={360} y={520} width={70} height={140} rx={10} fill="#c9a24a" /><path d="M 370 660 L 420 660 L 395 710 Z" fill="#c9a24a" /></g><Wave x={440} y={610} t={t} k={ease(t, 0.8)} /></L>{['STRING', 'POP + CRACKLE', 'PRINT WEAKER PARTS'].map((l, i) => <PC key={l} text={l} y={880 + i * 115} t0={[0.6, 1.3, 2.8][i]} bg={i === 1 ? C.yellow : C.panel2} fg={i === 1 ? C.bg : C.ink} size={48} />)}</>],
  [2, (t, s) => <><Bgv /><T a="PLA" b="FAIRLY FORGIVING" cb={C.teal} sb={76} />{t > s(3) && <PC text="PETG + TPU: MUCH FUSSIER" y={560} t0={s(3)} bg={C.red} fg={C.ink} size={50} />}{t > s(4) && <><PC text="PETG PARTS: FINE AROUND WATER" y={720} t0={s(4) + 0.2} bg={C.panel2} fg={C.ink} size={42} /><PC text="THE SPOOL STILL SOAKS IT UP" y={840} t0={s(4) + 2.0} bg={C.yellow} size={44} /><L><Spool x={540} y={1110} r={130} color={C.blue} k={pop(t, s(4) + 2.0)} /></L></>}</>],
  [5, (t, s) => <><Bgv /><T a="THE CHEAP FIX" b="NOTHING FANCY" sb={76} />{t < s(8) ? <><L><Jar x={540} y={820} k={pop(t, s(6) + 0.3)} /></L>{t > s(6) && <PC text="AIRTIGHT CEREAL CONTAINER · 1 SPOOL" y={1080} t0={s(6) + 0.4} bg={C.teal} size={38} />}{t > s(7) && <PC text="CHECK IT'S WIDE ENOUGH" y={1190} t0={s(7)} bg={C.yellow} size={42} />}</> : <><L><Jar x={540} y={820} k={pop(t, s(8)) * 0.85} n={3} wide /></L><PC text="STORAGE BOX + SEALING LID · SEVERAL" y={1110} t0={s(8) + 0.3} bg={C.teal} size={38} /></>}</>],
  [9, (t, s) => <><Bgv /><T a="+ DESICCANT" b="+ A HUMIDITY GAUGE" sb={72} /><L><Jar x={420} y={800} k={pop(t, 0.1)} /><Desiccant x={800} y={740} k={pop(t, 0.6)} /><Gauge x={800} y={960} k={pop(t, 3.0)} /></L><Label text="beads that soak up moisture" x={540} y={1110} t0={1.2} size={36} color={C.sub} />{t > s(10) && <PC text="A DRY BOX · NOTHING SPECIAL" y={1210} t0={s(10) + 0.2} bg={C.green} size={44} />}</>],
  [11, (t, s) => <><Bgv /><T a="ALREADY DAMP?" />{t > s(12) && <><PC text="STORAGE WON'T FIX IT" y={420} t0={s(12)} bg={C.red} fg={C.ink} size={46} /><L><Dryer x={540} y={720} k={pop(t, s(12) + 1.4)} t={t} /></L></>}{t > s(13) && <PC text="FILAMENT DRYER · ~$40–$80" y={940} t0={s(13)} bg={C.teal} size={44} />}{t > s(14) && <PC text="PLA: ~120°F / 50°C · 6–8 HOURS" y={1050} t0={s(14) + 0.3} bg={C.yellow} size={42} />}{t > s(15) && <PC text="PETG: A BIT HOTTER" y={1160} t0={s(15)} bg={C.panel2} fg={C.ink} size={40} />}{t > s(16) && <PC text="CHECK YOUR FILAMENT MAKER'S NUMBERS" y={1265} t0={s(16)} bg={C.orange} size={34} />}</>],
  [17, () => <><Bgv /><Full /><L><Jar x={540} y={760} k={1} /></L><PC text="1 OF 6 THINGS WORTH BUYING" y={1080} t0={0.4} bg={C.yellow} size={44} /></>],
];

const groups = (W: [string, number, number][]) => { const g: number[][] = []; let cur: number[] = [], chars = 0; W.forEach(([w, a], i) => { const gap = i > 0 && a - W[i - 1][2] > 0.12; if (cur.length && (gap || cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; };
const Captions: React.FC<{ W: [string, number, number][]; G: number[][] }> = ({ W, G }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const i = W.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = G.find((g) => g.includes(i)) ?? [i];
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1390, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>{group.map((k) => <span key={k} style={{ color: k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{W[k][0]}</span>)}</div>;
};
const Beat: React.FC<{ render: BeatDef[1]; s: (j: number) => number }> = ({ render, s }) => { const t = useT(); return <AbsoluteFill>{render(t, s)}</AbsoluteFill>; };
const make = (Bs: BeatDef[], TL: { SENT: [number, number][]; WORDS: [string, number, number][]; DURATION: number }, voice: string) => {
  const G = groups(TL.WORDS); const S = TL.SENT;
  const Comp: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
    useFonts(); const { fps } = useVideoConfig();
    const starts = Bs.map(([i]) => (i === 0 ? 0 : Math.round((S[i][0] - 0.1) * fps))); const end = Math.round(TL.DURATION * fps);
    return <AbsoluteFill style={{ background: C.bg }}>{Bs.map(([b, r], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < Bs.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={r} s={(j) => S[j][0] - S[b][0] + (b === 0 ? 0 : 0.1)} /></Sequence>)}<Captions W={TL.WORDS} G={G} />{withAudio && <Audio src={staticFile(voice)} />}</AbsoluteFill>;
  };
  return Comp;
};
export const XGCalipersShort = make(S1, T1, 'xmasguide/voice_s1.wav');
export const XGPLAShort = make(S2, T2, 'xmasguide/voice_s2.wav');
export const XGDryShort = make(S3, T3, 'xmasguide/voice_s3.wav');
export const XGS1F = Math.round(T1.DURATION * 30), XGS2F = Math.round(T2.DURATION * 30), XGS3F = Math.round(T3.DURATION * 30);
