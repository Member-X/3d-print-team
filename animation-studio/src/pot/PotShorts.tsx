// PotShorts.tsx — the three Shorts for the plant pot Long (1080x1920):
//   PotSaucerShort "Does a 3D Printed Saucer Leak?"   PotCheckShort "This Setting Could Have Ruined My Print"   PotLeaksShort "Why 3D Prints Leak"
// Layout: title y 180-420, picture y 560-1260, word captions at y 1330. Footage comes from public/pot (the Long's clips + the real water test).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, OffthreadVideo, Img, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { SASENT, SAWORDS, SADURATION, CKSENT, CKWORDS, CKDURATION, LKSENT, LKWORDS, LKDURATION } from './shortTimeline';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Check, Cross } from '../adaptive/kit';
import { Beads, Pot, WATER, POT } from './potkit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number; sa?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90, sa = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const Clip: React.FC<{ src: string; from?: number; y?: number; zoom?: number; tag?: string; fx?: number; fy?: number; rate?: number }> = ({ src, from = 0, y = 560, zoom = 1.6, tag, fx = 0.5, fy = 0.5, rate = 1 }) => (
  <>
    <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: 700, overflow: 'hidden', background: '#000' }}>
      <OffthreadVideo src={staticFile(`pot/${src}.mp4`)} muted playbackRate={rate} trimBefore={Math.round(from * 30)} style={{ position: 'absolute', width: 1080 * zoom, height: 607.5 * zoom, left: (1080 - 1080 * zoom) * fx, top: (700 - 607.5 * zoom) * fy }} />
    </div>
    {tag && <div style={{ position: 'absolute', left: 0, right: 0, top: y + 712, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.sub }}>{tag}</div>}
  </>
);
const Photo: React.FC<{ src: string; y?: number; h?: number; pos?: string }> = ({ src, y = 560, h = 700, pos = '50% 50%' }) => {
  const t = useT();
  return <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: h, overflow: 'hidden' }}><Img src={staticFile(`pot/${src}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, scale: `${1 + t * 0.012}` }} /></div>;
};
const Like: React.FC = () => <><H1 text="LIKE · SHARE" center y={420} size={110} /><H1 text="SUBSCRIBE" center y={560} size={110} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.2} bg={C.yellow} size={56} /><Pill text="SHARE" x={540} y={960} anchor="center" t0={0.6} bg={C.teal} size={56} /><Pill text="SUBSCRIBE" x={540} y={1100} anchor="center" t0={1.0} bg={C.orange} size={56} /></>;
const List: React.FC<{ items: [string, string, number][]; y?: number; t: number; size?: number }> = ({ items, y = 580, t, size = 46 }) => <>{items.map(([s, c, at], i) => <div key={s} style={{ position: 'absolute', left: 110, top: y + i * 118, display: 'flex', alignItems: 'center', gap: 26, scale: `${pop(t, at)}`, transformOrigin: 'left center' }}><div style={{ width: 22, height: 22, borderRadius: 11, background: c }} /><div style={{ background: c, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: size, padding: '10px 28px', borderRadius: 40, whiteSpace: 'nowrap' }}>{s}</div></div>)}</>;

/** Side cutaway of the pot floor on a hollow foot ring. hollow 0..1 grows the gap; sag bends the floor; hi lights the unsupported span. */
const Foot: React.FC<{ x: number; y: number; hollow: number; sag?: number; hi?: number; k?: number }> = ({ x, y, hollow, sag = 0, hi = 0, k = 1 }) => {
  if (k <= 0) return null;
  const W = 380, th = 34, ring = 40, gap = 90 * hollow, fy = y - gap - th;
  return <g opacity={k}>
    <line x1={x - 500} x2={x + 500} y1={y} y2={y} stroke={C.sub} strokeWidth={4} strokeDasharray="14 10" />
    <text x={x + 470} y={y + 46} textAnchor="end" fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.sub}>PRINT BED</text>
    {/* walls */}
    <path d={`M ${x - W} ${fy - 330} L ${x - W + 30} ${fy + th} L ${x - W + 30 + 30} ${fy + th} L ${x - W + 30} ${fy - 330} Z`} fill={POT} />
    <path d={`M ${x + W} ${fy - 330} L ${x + W - 30} ${fy + th} L ${x + W - 60} ${fy + th} L ${x + W - 30} ${fy - 330} Z`} fill={POT} />
    {/* foot ring */}
    {gap > 1 && [-1, 1].map((s) => <rect key={s} x={s < 0 ? x - W + 30 : x + W - 30 - ring} y={fy + th} width={ring} height={gap} fill={POT} />)}
    {gap > 1 && hi > 0 && <rect x={x - W + 30 + ring} y={fy + th} width={2 * (W - 30 - ring)} height={gap} fill={C.red} opacity={0.35 * hi} />}
    {/* floor (sags in the middle) */}
    <path d={`M ${x - W + 30} ${fy} Q ${x} ${fy + 2 * sag * Math.min(gap, 70)} ${x + W - 30} ${fy} L ${x + W - 30} ${fy + th} Q ${x} ${fy + th + 2 * sag * Math.min(gap, 70)} ${x - W + 30} ${fy + th} Z`} fill={POT} />
  </g>;
};

type BeatDef = [number, (t: number) => React.ReactNode];

// ---------- 1. Does a 3D Printed Saucer Leak? ----------
const sa = (a: number, b: number) => SASENT[a][0] - SASENT[b][0];
const SA: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="1 HOUR." b="DID IT LEAK?" /><Clip src="WATERTEST" from={6.4} rate={0.5} zoom={1.25} fy={0.6} tag="REAL TEST · PETG SAUCER ON A PAPER TOWEL" /></>],
  [2, (t) => <><Bgv panel /><T a="THE POT" b="DRAINS" cb={C.teal} /><Clip src="WATERTEST" from={0} zoom={1.25} fy={0.6} /><Pill text="5 DRAIN HOLES" x={540} y={1180} anchor="center" t0={2} bg={C.teal} size={44} /><Pill text="THE SAUCER HAS TO HOLD IT" x={540} y={460} anchor="center" t0={sa(3, 2)} bg={C.yellow} size={40} /></>],
  [4, (t) => <><Bgv /><T a="SQUASHED LINES" b="TINY GAPS" cb={C.red} sa={84} /><L><Beads x={360} y={1120} leaks={ease(t, 2)} drop={t > 2.6 ? ((t - 2.6) / 2) % 1 : -1} /></L></>],
  [5, (t) => <><Bgv panel /><T a="AFTER" b="1 HOUR" /><Clip src="WATERTEST" from={9} zoom={1.25} fy={0.6} />{t < sa(7, 5) + 1.4 && <Pill text="TOWEL: DRY ✓" x={540} y={1180} anchor="center" t0={sa(6, 5) + 0.3} bg={C.green} size={48} />}{t > sa(7, 5) + 1.4 && <Pill text="SPILLED WATER: WET TOWEL" x={540} y={460} anchor="center" t0={sa(7, 5) + 1.4} bg={C.orange} size={40} />}</>],
  [8, (t) => <><Bgv /><T a="WHAT I" b="USED" /><List t={t} items={[['P2S STANDARD', C.teal, 0.2], ['PETG', C.yellow, 0.6], ['0.20 MM LAYERS', C.blue, 1.0], ['WALL LOOPS: 2', C.orange, 1.4], ['NO SEALANT', C.green, 1.8]]} /><Pill text="ONE TEST · SLOW LEAKS CAN TAKE HOURS" x={540} y={1200} anchor="center" t0={sa(9, 8)} bg={C.panel2} fg={C.ink} size={34} /></>],
  [9, (t) => <><Bgv panel /><T a="TEST YOURS" b="OVER THE SINK" cb={C.teal} sb={84} /><L><Pot x={540} y={1150} s={1.3} saucer saucerWater={0.7} k={pop(t, 0.2)} /></L></>],
  [10, (t) => <><Bgv /><T a="IF IT" b="SEEPS" cb={C.red} /><L><Beads x={320} y={1060} walls={t > 1 ? 3 : 2} k={pop(t, 0.1)} /></L><Pill text="MORE WALLS" x={540} y={1110} anchor="center" t0={0.6} bg={C.teal} size={40} /><Pill text="BOTTOM LAYERS · A LITTLE MORE FLOW" x={540} y={1190} anchor="center" t0={1.4} bg={C.yellow} size={36} /><Pill text="THEN A COATING" x={540} y={1270} anchor="center" t0={3} bg={C.panel2} fg={C.ink} size={34} /></>],
  [11, (t) => <><Bgv panel /><T a="FULL VIDEO" b="ON THE CHANNEL" /><Photo src="CACTUS.jpg" pos="65% 50%" /><Pill text="AFTER WATERING, EMPTY THE SAUCER" x={540} y={1190} anchor="center" t0={0.8} bg={C.teal} size={38} /></>],
  [12, () => <><Bgv /><Like /></>],
];

// ---------- 2. This Setting Could Have Ruined My Print ----------
const ck = (a: number, b: number) => CKSENT[a][0] - CKSENT[b][0];
const CK: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="ONE" b="SETTING." cb={C.red} /><Clip src="DRAIN3" from={6} zoom={2.2} fx={0.97} fy={0.45} /><Pill text="SLICER EST. 3 H 50 MIN · POT + SAUCER" x={540} y={1180} anchor="center" t0={1} bg={C.panel2} fg={C.ink} size={34} /></>],
  [1, (t) => <><Bgv panel /><T a="LAYERLING" b="PLANT POT" cb={C.orange} /><Clip src="DRAIN3" from={0} zoom={1.5} fx={0.35} fy={0.45} tag="FREE · IN YOUR BROWSER" /></>],
  [2, (t) => <><Bgv /><T a="HOLLOW" b="FOOT" cb={C.orange} /><L><Foot x={540} y={1150} hollow={inout(t, 1.2, 1.2)} /></L><Pill text="FLOOR RAISED ON A RING" x={540} y={1240} anchor="center" t0={1.6} bg={C.orange} size={40} /></>],
  [3, (t) => <><Bgv panel /><T a="HOLLOW FOOT:" b="4 MM" cb={C.orange} /><Clip src="DRAIN3" from={6.4} zoom={2.4} fx={0.97} fy={0.48} /></>],
  [4, (t) => <><Bgv /><T a="PRINT" b="CHECK" cb={C.teal} /><Clip src="DRAIN3" from={13} zoom={2.2} fx={0.97} fy={0.56} /><Pill text="OVERHANG: THE FLOOR HANGS OVER AIR" x={540} y={1180} anchor="center" t0={ck(5, 4)} bg={C.red} size={34} /></>],
  [6, (t) => <><Bgv panel /><T a="A FLOOR THAT WIDE" sa={76} b="COULD SAG" cb={C.red} /><L><Foot x={540} y={1100} hollow={1} hi={ease(t, 0.3)} sag={inout(t, 1, 1.5)} /></L><Pill text="SHORT GAPS CAN BRIDGE" x={540} y={1180} anchor="center" t0={0.4} bg={C.teal} size={36} />{t > ck(7, 6) && <Pill text="SUPPORTS = ROUGH UNDERSIDE" x={540} y={1260} anchor="center" t0={ck(7, 6)} bg={C.orange} size={36} />}</>],
  [8, (t) => <><Bgv /><T a="THE FIX:" b="NO FOOT" cb={C.green} /><L><Pot x={540} y={1180} s={1.35} saucer k={pop(t, 0.2)} /></L>{t > ck(10, 8) && <Pill text="RESTS HOLD IT 2.5 MM UP" x={540} y={1240} anchor="center" t0={ck(10, 8)} bg={C.yellow} size={40} />}</>],
  [11, (t) => <><Bgv panel /><T a="FOOT: 0" b="NO WARNINGS" cb={C.green} /><Clip src="DRAIN4" from={5} rate={2} zoom={2.2} fx={0.97} fy={0.5} /></>],
  [12, (t) => <><Bgv /><T a="BEFORE" b="YOU PRINT" /><List t={t} y={640} size={42} items={[['1  RUN THE PRINT CHECK', C.teal, 0.3], ['2  LOOK AT THE SLICED PREVIEW', C.yellow, 1.6]]} /></>],
  [13, (t) => <><Bgv panel /><T a="FULL VIDEO" b="ON THE CHANNEL" /><Clip src="TIMELAPSE" from={8} zoom={1.3} tag="POT + SAUCER · DESIGNED + WATER-TESTED" /></>],
  [14, () => <><Bgv /><Like /></>],
];

// ---------- 3. Why 3D Prints Leak ----------
const lk = (a: number, b: number) => LKSENT[a][0] - LKSENT[b][0];
const LK: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="WHY DO" b="PRINTS LEAK?" /><Clip src="WATERTEST" from={7.4} rate={0.5} zoom={1.25} fy={0.6} /></>],
  [2, (t) => <><Bgv panel /><T a="LINES OF" b="FILAMENT" cb={C.orange} /><L><Beads x={360} y={1150} k={pop(t, 0.3)} /></L>{t > lk(3, 2) && <Pill text="THEY DON'T ALWAYS FUSE" x={540} y={1240} anchor="center" t0={lk(3, 2)} bg={C.red} size={40} />}</>],
  [4, (t) => <><Bgv /><T a="WHERE WATER" b="GETS THROUGH" cb={C.red} sa={84} sb={84} /><L><Beads x={360} y={1060} leaks={ease(t, 0.3)} drop={t > lk(5, 4) ? ((t - lk(5, 4)) / 2) % 1 : -1} /></L><Pill text="BETWEEN LINES" x={300} y={1150} anchor="center" t0={0.8} bg={C.red} size={34} /><Pill text="SEAMS" x={780} y={1150} anchor="center" t0={1.6} bg={C.red} size={34} /><Pill text="FLOOR-TO-WALL CORNER" x={540} y={1240} anchor="center" t0={2.6} bg={C.red} size={34} />{t > lk(5, 4) && <Pill text="RIGHT AWAY · OR AFTER HOURS" x={540} y={460} anchor="center" t0={lk(5, 4)} bg={C.panel2} fg={C.ink} size={36} />}</>],
  [6, (t) => <><Bgv panel /><T a="BIGGEST FIX:" b="MORE WALLS" cb={C.teal} /><L><Beads x={300} y={1150} walls={t > 1.2 ? 3 : 2} k={pop(t, 0.1)} /></L><Pill text={t > 1.2 ? '3 WALLS' : '2 WALLS'} x={540} y={1240} anchor="center" t0={0.2} bg={C.teal} size={40} /></>],
  [7, (t) => <><Bgv /><T a="MORE" b="FIXES" cb={C.yellow} /><List t={t} y={560} size={42} items={[['MORE WALLS', C.teal, 0.05], ['MORE BOTTOM LAYERS', C.blue, 0.3], ["NOZZLE TEMP (MAKER'S RANGE)", C.orange, lk(8, 7) + 0.3], ['A TOUCH MORE FLOW', C.yellow, lk(8, 7) + 4], ['DRY FILAMENT', C.green, lk(9, 7) + 0.2]]} /></>],
  [10, (t) => <><Bgv panel /><T a="COATING?" b="TRY THESE FIRST" cb={C.yellow} sb={80} /><L><Beads x={360} y={1060} walls={3} /><rect x={330} y={625} width={620} height={545} rx={36} fill={C.teal} opacity={0.3 * ease(t, 0.8)} /></L><Pill text="FOLLOW ITS CURING + SAFETY INSTRUCTIONS" x={540} y={1200} anchor="center" t0={lk(10, 10) + 2} bg={C.orange} size={32} /></>],
  [11, (t) => <><Bgv /><T a="LEAVE IT FILLED" sa={80} b="FOR A FEW HOURS" cb={C.teal} sb={80} /><Clip src="WATERTEST" from={13} zoom={1.25} fy={0.6} /><Pill text="OVER THE SINK" x={540} y={460} anchor="center" t0={0.4} bg={C.teal} size={40} /><Pill text="SPILLED WATER: LEAK ILLUSTRATION" x={540} y={1190} anchor="center" t0={1.2} bg={C.orange} size={36} /></>],
  [12, (t) => <><Bgv panel /><T a="FULL VIDEO" b="ON THE CHANNEL" /><Photo src="CACTUS.jpg" pos="65% 50%" /><Pill text="POT + SAUCER · FREE IN YOUR BROWSER" x={540} y={1190} anchor="center" t0={0.8} bg={C.teal} size={36} /></>],
  [13, () => <><Bgv /><Like /></>],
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
export const PotSaucerShort = make(SA, SASENT, SAWORDS, SADURATION, 'pot/SA_voice.wav');
export const PotCheckShort = make(CK, CKSENT, CKWORDS, CKDURATION, 'pot/CK_voice.wav');
export const PotLeaksShort = make(LK, LKSENT, LKWORDS, LKDURATION, 'pot/LK_voice.wav');
export { SADURATION, CKDURATION, LKDURATION };
