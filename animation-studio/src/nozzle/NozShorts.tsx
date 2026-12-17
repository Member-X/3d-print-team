// NozShorts.tsx — the three vertical Shorts (1080x1920) for the 0.4 vs 0.8 nozzle video.
// s1 time, s2 filament, s3 detail. Segments keyed to sentence starts (shortTimeline.ts from gen_short_timeline.py).
// Layout: title band on top, a media box (footage / screenshot / photo) in the middle, big captions below.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, Img, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, pop, lerp } from '../adaptive/kit';
import { ST } from './shortTimeline';
import { LT } from './timeline';

const FPS = 30;
const f = (n: string) => staticFile(`nozzle/${n}`);
const CLIPLEN = LT.clipDur as unknown as Record<string, number>;
type Key = 's1' | 's2' | 's3';
const mk = (k: Key) => {
  const S = ST[k].sent as unknown as [number, number][]; const T = ST[k].txt as unknown as string[];
  return (w: string) => { const i = T.findIndex((x) => x.startsWith(w)); if (i < 0) throw new Error(k + ' no sentence: ' + w); return S[i][0]; };
};

type Seg = { at: number; node: (t: number, at: number, dur: number) => React.ReactNode };

// ---------- pieces ----------
const Bgv: React.FC = () => <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, ${C.panel2} 0%, ${C.bg} 70%)` }} />;
const Head: React.FC<{ a: string; b?: string; color?: string; t?: number }> = ({ a, b, color = C.yellow, t = 1 }) => (
  <div style={{ position: 'absolute', left: 40, right: 40, top: 130, textAlign: 'center', opacity: t }}>
    <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 92, lineHeight: 1.05, color, WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill' }}>{a}</div>
    {b && <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 60, color: C.ink, marginTop: 10 }}>{b}</div>}
  </div>
);
const Cap: React.FC<{ text: string; k: number; y?: number; color?: string; size?: number; bg?: string }> = ({ text, k, y = 1420, color = C.ink, size = 64, bg = 'rgba(19,32,59,0.92)' }) => k <= 0 ? null : (
  <div style={{ position: 'absolute', left: 60, right: 60, top: y, display: 'flex', justifyContent: 'center', opacity: k, scale: `${lerp(0.9, 1, k)}` }}>
    <div style={{ background: bg, color, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, padding: '16px 34px', borderRadius: 26, textAlign: 'center', lineHeight: 1.15 }}>{text}</div>
  </div>
);
/** a 16:9 clip cropped into a square-ish box */
const Clip: React.FC<{ src: string; from?: number; to?: number; dur: number; y?: number; h?: number; zoom?: number; ox?: number }> = ({ src, from = 0, to, dur, y = 420, h = 900, zoom = 1.0, ox = 0.5 }) => {
  const len = (to ?? CLIPLEN[src] - 0.2) - from; const rate = Math.max(0.3, len / dur);
  const vh = h * zoom, vw = vh * 16 / 9;
  return <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: h, overflow: 'hidden', background: '#000' }}>
    <OffthreadVideo src={f(`${src}.mp4`)} muted trimBefore={Math.round(from * FPS)} playbackRate={rate} style={{ position: 'absolute', height: vh, width: vw, left: (1080 - vw) * ox, top: (h - vh) / 2 }} />
  </div>;
};
const Pic: React.FC<{ src: string; t: number; y?: number; h?: number; fit?: 'cover' | 'contain'; z?: [number, number]; ox?: number; oy?: number; border?: string; label?: string }> = ({ src, t, y = 420, h = 900, fit = 'cover', z = [1, 1.08], ox = 50, oy = 50, border, label }) => (
  <div style={{ position: 'absolute', left: border ? 40 : 0, top: y, width: border ? 1000 : 1080, height: h, overflow: 'hidden', background: '#000', borderRadius: border ? 26 : 0, border: border ? `8px solid ${border}` : 'none' }}>
    <Img src={f(src)} style={{ width: '100%', height: '100%', objectFit: fit, scale: `${lerp(z[0], z[1], Math.min(1, t / 6))}`, transformOrigin: `${ox}% ${oy}%` }} />
    {label && <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(19,32,59,0.9)', textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 56, color: border ?? C.ink, padding: '6px 0' }}>{label}</div>}
  </div>
);
const Big: React.FC<{ text: string; y: number; k: number; color?: string; size?: number }> = ({ text, y, k, color = C.yellow, size = 170 }) => k <= 0 ? null : <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', scale: `${k}`, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, WebkitTextStroke: '12px #13203b', paintOrder: 'stroke fill' }}>{text}</div>;
const Bars: React.FC<{ rows: [string, number, string, string][]; max: number; y: number; t: number; t0: number }> = ({ rows, max, y, t, t0 }) => <>{rows.map(([l, v, txt, c], i) => { const k = ease(t, t0 + i * 0.5, 1); return <div key={l} style={{ position: 'absolute', left: 70, top: y + i * 150, opacity: Math.min(1, k * 3) }}>
  <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 44, color: C.ink }}>{l}</div>
  <div style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: 700 * v / max * k, height: 66, background: c, borderRadius: 12 }} /><div style={{ marginLeft: 20, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 60, color: c }}>{txt}</div></div>
</div>; })}</>;
const Est: React.FC<{ y: number; k: number; text?: string }> = ({ y, k, text = 'SLICER ESTIMATE' }) => <div style={{ position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', opacity: k }}><span style={{ background: C.panel2, color: C.sub, fontFamily: 'Nunito', fontWeight: 900, fontSize: 34, padding: '8px 22px', borderRadius: 12 }}>{text}</span></div>;
const Shot: React.FC<{ src: string; y: number; w?: number; k: number; label?: string; color?: string; x?: number }> = ({ src, y, w = 900, k, label, color = C.yellow, x }) => k <= 0 ? null : (
  <div style={{ position: 'absolute', left: x ?? (1080 - w) / 2, top: y, width: w, scale: `${k}`, transformOrigin: 'center top' }}>
    {label && <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color, textAlign: 'center', marginBottom: 8 }}>{label}</div>}
    <div style={{ borderRadius: 18, overflow: 'hidden', border: `6px solid ${color}` }}><Img src={f(src)} style={{ width: '100%', display: 'block' }} /></div>
  </div>
);
const Outro: React.FC<{ t: number; like: number; tease: string }> = ({ t, like, tease }) => <><Bgv /><Pic src="ph-both-front.jpg" t={t} y={380} h={760} fit="cover" />
  <Head a="FULL VIDEO" b="ON THE CHANNEL" />
  <Cap text={tease} k={ease(t, 0.3)} y={1200} size={52} />
  {['👍 LIKE', '↗ SHARE', '🔔 SUBSCRIBE'].map((s, i) => <Cap key={s} text={s} k={pop(t, like + i * 0.5)} y={1380 + i * 130} bg={[C.teal, C.yellow, C.red][i]} color={C.bg} size={60} />)}</>;

const Short: React.FC<{ k: Key; segs: Seg[]; withAudio?: boolean }> = ({ k, segs, withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const D = ST[k].duration; const s = [...segs].sort((a, b) => a.at - b.at);
  return <AbsoluteFill style={{ background: C.bg }}>
    {s.map((sg, i) => { const end = i + 1 < s.length ? s[i + 1].at : D; const dur = end - sg.at;
      return <Sequence key={i} from={Math.round(sg.at * fps)} durationInFrames={Math.max(1, Math.round(end * fps) - Math.round(sg.at * fps))}><Beat render={(t) => sg.node(t, sg.at, dur)} /></Sequence>; })}
    {withAudio && <Audio src={f(`${k}.wav`)} />}
  </AbsoluteFill>;
};
const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

// ===================== SHORT 1: TIME =====================
const a1 = mk('s1');
const S1: Seg[] = [
  { at: 0, node: (t) => <><Bgv /><Pic src="ph-both-front.jpg" t={t} y={420} h={900} /><Head a="0.8 NOZZLE" b="HALF THE TIME?" /><Cap text="0.4  vs  0.8" k={pop(t, 0.6)} y={1420} size={90} color={C.yellow} /></> },
  { at: a1('I sliced two'), node: (t, at, d) => <><Bgv /><Clip src="WAVE0" from={0} to={6} dur={d} y={420} h={560} /><Clip src="TRUSS0" from={2} to={8} dur={d} y={990} h={560} /><Head a="TWO STANDS" b="sliced twice each" />
    <Cap text="STAND 1 · RIBS" k={ease(t, 0.3)} y={900} size={44} /><Cap text="STAND 2 · BARS" k={ease(t, 1.5)} y={1470} size={44} /><Cap text="SAME ANSWER TWICE" k={pop(t, 3.6)} y={1640} color={C.yellow} size={64} /></> },
  { at: a1('Same printer'), node: (t) => <><Bgv /><Head a="SAME PRINTER" b="same filament" /><Big text="0.4" y={560} k={pop(t, 0.5)} color={C.teal} /><Big text="vs" y={760} k={pop(t, 1.0)} color={C.ink} size={90} /><Big text="0.8 HIGH FLOW" y={900} k={pop(t, 1.6)} color={C.orange} size={130} /><Cap text="BAMBU'S PROFILE FOR EACH" k={ease(t, 4)} y={1300} size={52} /></> },
  { at: a1('The ribbed stand'), node: (t, at) => { const tr = a1('The chunky truss') - at, both = a1('Both about') - at; return <><Bgv /><Head a="THE SLICER SAID" />
    <Bars rows={[['RIBBED · 0.4', 133, '2:13', C.teal], ['RIBBED · 0.8', 73, '1:13', C.orange]]} max={140} y={420} t={t} t0={0.2} />
    <Bars rows={[['TRUSS · 0.4', 117, '1:57', C.teal], ['TRUSS · 0.8', 63, '1:03', C.orange]]} max={140} y={780} t={t} t0={tr} />
    <Big text="≈ −45%" y={1150} k={pop(t, both)} size={190} /><Cap text="A BIT UNDER HALF" k={ease(t, a1('So, a bit') - at)} y={1420} color={C.green} size={70} /><Est y={1560} k={ease(t, 0.5)} /></>; } },
  { at: a1("Bambu Studio's Line"), node: (t, at) => <><Bgv /><Head a="WHY?" b="Line type view" /><Shot src="line-08.png" y={420} w={760} k={pop(t, 0.2)} color={C.orange} />
    <Cap text="INFILL: ≈ ¾ LESS TIME" k={ease(t, a1('On the truss, infill') - at)} y={1300} color={C.green} size={60} />
    <Cap text="WALLS: ONLY ≈ 40% LESS" k={ease(t, a1('But the walls') - at)} y={1440} color={C.red} size={60} />
    <Cap text="0.8 WALLS ARE TWICE AS THICK" k={ease(t, a1('But the walls') - at + 2.2)} y={1580} size={48} />
    <Cap text="WALLS = BIGGEST SHARE HERE" k={ease(t, a1('And walls are') - at)} y={1700} color={C.yellow} size={48} /></> },
  { at: a1("Mine's a High Flow"), node: (t, at) => <><Bgv /><Head a="HIGH FLOW HOT END" color={C.orange} /><Bars rows={[['STANDARD 0.8', 72, '≈ 1:12', C.blue], ['0.8 HIGH FLOW', 56.4, '0:56', C.orange]]} max={80} y={560} t={t} t0={a1('A standard 0.8') - at} /><Cap text="A STANDARD 0.8 SAVES LESS" k={ease(t, a1('A standard 0.8') - at + 0.5)} y={1000} size={56} /><Est y={1150} k={ease(t, 1)} text="TRUSS · PRINTING ONLY · SLICER ESTIMATE" /></> },
  { at: a1('Then I printed'), node: (t, at) => <><Bgv /><Head a="THE REAL PRINTS" color={C.green} />
    <Shot src="hist-truss-04.png" y={400} w={920} k={pop(t, a1('The 0.4 took') - at)} label="0.4 → 2H 03M" color={C.teal} />
    <Shot src="hist-truss-08.png" y={1000} w={920} k={pop(t, a1('The 0.8 took') - at)} label="0.8 → 1H 06M" color={C.orange} /></> },
  { at: a1('The filament it cost'), node: (t, at) => <Outro t={t} like={a1('Like, share') - at} tease="FILAMENT COST + DETAIL CLOSE-UPS" /> },
];
// ===================== SHORT 2: FILAMENT =====================
const a2 = mk('s2');
const S2: Seg[] = [
  { at: 0, node: (t, at) => <><Bgv /><Pic src="ph-one-front.jpg" t={t} y={420} h={900} /><Head a="0.8 NOZZLE" b="saves ≈ 1 hour…" /><Cap text="…BUT +40% FILAMENT" k={pop(t, a2('It also says') - at)} y={1420} color={C.red} size={80} /><Est y={1600} k={ease(t, 0.5)} /></> },
  { at: a2('Same file'), node: (t, at) => <><Bgv /><Head a="SAME FILE" b="same printer · same filament" /><Big text="0.4 → 0.8 HF" y={700} k={pop(t, a2('I switched') - at)} color={C.orange} size={130} /><Cap text="BAMBU'S PROFILE FOR IT" k={ease(t, a2('I switched') - at + 1.5)} y={1050} size={52} /></> },
  { at: a2('Bambu Studio estimated'), node: (t, at) => <><Bgv /><Head a="FILAMENT" color={C.orange} />
    <Shot src="slice-truss-04.png" x={40} y={380} w={490} k={pop(t, 0.3)} label="0.4" color={C.teal} /><Shot src="slice-truss-08.png" x={550} y={380} w={490} k={pop(t, 1.2)} label="0.8 HF" color={C.orange} />
    <Bars rows={[['0.4', 50.19, '50 G', C.teal], ['0.8 HIGH FLOW', 70.61, '71 G', C.orange]]} max={75} y={900} t={t} t0={1.5} />
    <Big text="+20 G" y={1300} k={pop(t, a2("That's about twenty") - at)} size={170} color={C.red} /><Est y={1540} k={ease(t, 0.5)} /></> },
  { at: a2('Most of it goes'), node: (t, at) => { const PX = 90, bar = 7 * PX; const sec = (y: number, w: number, c: string, lab: string, k: number) => k <= 0 ? null : <div style={{ position: 'absolute', left: (1080 - bar) / 2 - 140, top: y, opacity: k, display: 'flex', alignItems: 'center' }}>
      <div style={{ width: bar * 0.6, height: bar * 0.6, background: c, borderRadius: 8, position: 'relative' }}><div style={{ position: 'absolute', inset: w * PX * 0.6, background: C.dim }} /></div>
      <div style={{ marginLeft: 40, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 56, color: c, width: 420 }}>{lab}</div></div>;
    return <><Bgv /><Head a="INTO THE WALLS" b="two walls, both profiles" />
      {sec(470, 0.84, C.teal, '0.4: WALLS < 1 MM', ease(t, a2('Two walls with a 0.4') - at))}{sec(940, 1.64, C.orange, '0.8: WALLS ≈ 1.6 MM', ease(t, a2('With a 0.8') - at))}
      <Cap text="BARS ARE ONLY 7 MM WIDE" k={ease(t, a2('This stand is made') - at)} y={1480} color={C.yellow} size={58} /></>; } },
  { at: a2("In money it's small"), node: (t, at) => <><Bgv /><Head a="IN MONEY" color={C.sub} /><Big text="$0.80" y={460} k={pop(t, a2('At my filament') - at)} color={C.teal} /><Big text="$1.13" y={700} k={pop(t, a2('At my filament') - at + 1.8)} color={C.orange} />
    <Cap text="FOR ≈ 1 HOUR BACK: FAIR TRADE" k={ease(t, a2('For nearly') - at)} y={1050} color={C.green} size={56} /><Cap text="JUST EXPECT MORE FILAMENT" k={ease(t, a2('On parts like') - at)} y={1200} size={56} /><Est y={1360} k={ease(t, 0.5)} /></> },
  { at: a2('How long it really'), node: (t, at) => <Outro t={t} like={a2('Like, share') - at} tease="THE REAL TIME + THE DETAILS" /> },
];
// ===================== SHORT 3: DETAIL =====================
const a3 = mk('s3');
const S3: Seg[] = [
  { at: 0, node: (t, at, d) => <><Bgv /><Clip src="TRUSS4" from={0} to={9} dur={d} y={420} h={900} /><Head a="A DETAIL TEST" b="built into a phone stand" /><Cap text="GROOVES 0.4 → 1.6 MM" k={ease(t, a3("There's a row") - at)} y={1420} size={60} color={C.yellow} /><Cap text="+ RAISED LETTERING" k={ease(t, a3("There's a row") - at + 2.5)} y={1560} size={56} /></> },
  { at: a3('Then I printed it'), node: (t) => <><Bgv /><Pic src="ph-both-front.jpg" t={t} y={420} h={900} /><Head a="TWO NOZZLES" /><Cap text="0.4  vs  0.8" k={pop(t, 0.3)} y={1420} size={90} color={C.yellow} /></> },
  { at: a3('Before printing'), node: (t, at, d) => <><Bgv /><Clip src="PCHK" from={0} to={4} dur={a3('With a 0.4') - at} y={560} h={608} /><Head a="PRINT CHECK" b="free · runs in your browser" /><Cap text="FLAGS WALLS < 2 LINES WIDE" k={ease(t, a3('It highlights') - at)} y={1420} size={56} /></> },
  { at: a3('With a 0.4'), node: (t, at, d) => <><Bgv /><Clip src="PCHK" from={8} to={28} dur={d} y={560} h={608} /><Head a="0.4 vs 0.8" />
    <Cap text="0.4: NOTHING FLAGGED" k={ease(t, 0.2)} y={1420} color={C.green} size={60} />
    <Cap text="0.8: LETTERING + NARROW GROOVES" k={ease(t, a3('Switch it to 0.8') - at)} y={1560} color={C.orange} size={54} />
    <Cap text="FLAGGED CAN STILL PRINT → I PRINTED BOTH" k={ease(t, a3('A flagged wall') - at)} y={1700} size={44} /></> },
  { at: a3("Here's the standard"), node: (t) => <><Bgv /><Pic src="ph-both-front.jpg" t={t} y={420} h={900} z={[1, 1.15]} oy={65} /><Head a="0.4  ·  0.8 HF" b="Bambu's profile each" /></> },
  { at: a3('On the 0.4, all six'), node: (t, at) => <><Bgv /><Head a="THE GROOVES" />
    <Pic src="ph-groove-04.jpg" t={t} y={380} h={560} border={C.teal} label="0.4 · CLEAN, SQUARE" z={[1.2, 1.3]} ox={45} oy={60} />
    {t >= a3('On the 0.8, they') - at - 0.3 && <Pic src="ph-groove-08.jpg" t={t} y={980} h={560} border={C.orange} label="0.8 · ROUGH EDGES" z={[1.2, 1.3]} ox={45} oy={60} />}
    <Cap text="NARROWEST: BARELY A LINE" k={ease(t, a3('On the 0.8, they') - at + 2.5)} y={1580} color={C.yellow} size={54} /></> },
  { at: a3('Its lettering'), node: (t, at) => <><Bgv /><Head a="LETTERING" /><Pic src="ph-text-04.jpg" t={t} y={380} h={560} border={C.teal} label="0.4 STAND" /><Pic src="ph-text-08.jpg" t={t} y={980} h={560} border={C.orange} label="0.8 STAND" /><Cap text="SOFTER · STILL HOLDS A PHONE" k={ease(t, 1.2)} y={1580} size={54} /></> },
  { at: a3('The 0.8 profile also'), node: (t) => <><Bgv /><Head a="LAYER STEPS" b="0.4 mm layers on the 0.8" /><Pic src="ph-rail-08.jpg" t={t} y={420} h={900} z={[1.1, 1.3]} ox={60} oy={40} /></> },
  { at: a3('So check thin walls'), node: (t) => <><Bgv /><Head a="BEFORE YOU SWAP" /><Cap text="1. CHECK THIN WALLS" k={pop(t, 0.3)} y={600} color={C.yellow} size={70} /><Cap text="2. CHECK THE SLICER PREVIEW" k={pop(t, 1.3)} y={800} color={C.yellow} size={70} /></> },
  { at: a3('How much time'), node: (t, at) => <Outro t={t} like={a3('Like, share') - at} tease="HOW MUCH TIME IT SAVED" /> },
];

export const NozShort1: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => <Short k="s1" segs={S1} withAudio={withAudio} />;
export const NozShort2: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => <Short k="s2" segs={S2} withAudio={withAudio} />;
export const NozShort3: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => <Short k="s3" segs={S3} withAudio={withAudio} />;
export const NS_DUR = { s1: ST.s1.duration, s2: ST.s2.duration, s3: ST.s3.duration };
export const NS_CUTS = { s1: S1.map((s) => +s.at.toFixed(3)), s2: S2.map((s) => +s.at.toFixed(3)), s3: S3.map((s) => +s.at.toFixed(3)) };
