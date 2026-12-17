// NozLong.tsx — "0.4 vs 0.8 mm Nozzle: How Much Time Do You Actually Save?" (Long, 1920x1080).
// Segments run from one start time to the next. Footage segments play their clips back to back at one rate that fills
// the segment (Layerling clips from layerling-recorder/nozzle-long.mjs). Stills: Bambu Studio screenshots, job history
// and the user's photos of the v3 truss prints (left stand = 0.4). Timeline from gen_timeline.py (sentence starts).
// RULE: no close-ups of the wave print (wide timelapse only).
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Audio, Img, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, pop, lerp, H1, Sub, Pill, Bg, Layer } from '../adaptive/kit';
import { LT } from './timeline';

const FPS = 30;
const S = LT.sent as unknown as [number, number][];
const TXT = LT.txt as unknown as string[];
const CLIPLEN = LT.clipDur as unknown as Record<string, number>;
const I = (w: string) => { const i = TXT.findIndex((x) => x.startsWith(w)); if (i < 0) throw new Error('no sentence: ' + w); return i; };
export const st = (w: string) => S[I(w)][0];
const f = (n: string) => staticFile(`nozzle/${n}`);

type Part = { src: string; from?: number; to?: number };
type Seg = {
  at: number;
  clips?: Part[];
  tags?: [number, string, string?][];
  over?: (t: number, at: number) => React.ReactNode;
  node?: (t: number, at: number, dur: number) => React.ReactNode;
};

// ---------- pieces ----------
const Tag: React.FC<{ text: string; color?: string; k: number }> = ({ text, color = C.yellow, k }) => (
  <div style={{ position: 'absolute', left: 40, bottom: 34, background: 'rgba(19,32,59,0.92)', color, fontFamily: 'Nunito', fontWeight: 900, fontSize: 34, padding: '10px 24px', borderRadius: 14, opacity: k }}>{text}</div>
);
const Tags: React.FC<{ list: [number, string, string?][]; at: number }> = ({ list, at }) => {
  const t = useT() + at;
  const cur = [...list].reverse().find(([a]) => t >= a - 0.05);
  if (!cur) return null;
  return <Tag key={cur[1]} text={cur[1]} color={cur[2]} k={ease(t, cur[0], 0.35)} />;
};
const Card: React.FC<{ lines: [number, string, string?][]; at: number; x?: number; y?: number; size?: number }> = ({ lines, at, x = 1180, y = 190, size = 36 }) => {
  const t = useT() + at;
  if (t < lines[0][0] - 0.05) return null;
  return <div style={{ position: 'absolute', left: x, top: y, background: 'rgba(19,32,59,0.93)', borderRadius: 20, padding: '22px 30px', opacity: ease(t, lines[0][0]), maxWidth: 1920 - x - 40 }}>
    {lines.map(([a, s, c], i) => <div key={i} style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: size, color: c ?? C.ink, lineHeight: 1.45, opacity: ease(t, a, 0.4) }}>{s}</div>)}
  </div>;
};
const Footage: React.FC<{ parts: Part[]; dur: number }> = ({ parts, dur }) => {
  const lens = parts.map((p) => (p.to ?? CLIPLEN[p.src] - 0.2) - (p.from ?? 0));
  const rate = lens.reduce((a, b) => a + b, 0) / dur;
  let acc = 0;
  return <AbsoluteFill style={{ background: '#000' }}>{parts.map((p, i) => {
    const d = lens[i] / rate, a = acc; acc += d;
    const last = i === parts.length - 1;
    return <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.max(1, Math.round((last ? dur - a : d) * FPS) + (last ? 0 : 1))}>
      <OffthreadVideo src={f(`${p.src}.mp4`)} muted trimBefore={Math.round((p.from ?? 0) * FPS)} playbackRate={rate} style={{ width: 1920, height: 1080 }} />
    </Sequence>;
  })}</AbsoluteFill>;
};
/** a photo filling the frame (blurred copy behind for portrait shots), slow push-in */
const Photo: React.FC<{ src: string; t: number; dur: number; zoom?: [number, number]; ox?: number; oy?: number }> = ({ src, t, dur, zoom = [1.0, 1.08], ox = 50, oy = 50 }) => {
  const z = lerp(zoom[0], zoom[1], Math.min(1, t / Math.max(1, dur)));
  return <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
    <Img src={f(src)} style={{ position: 'absolute', inset: -60, width: 2040, height: 1200, objectFit: 'cover', filter: 'blur(40px) brightness(0.55)' }} />
    <Img src={f(src)} style={{ position: 'absolute', inset: 0, width: 1920, height: 1080, objectFit: 'contain', scale: `${z}`, transformOrigin: `${ox}% ${oy}%` }} />
  </AbsoluteFill>;
};
/** two photos side by side with labels */
const Pair: React.FC<{ a: string; b: string; la: string; lb: string; t: number; ca?: string; cb?: string; k2?: number }> = ({ a, b, la, lb, t, ca = C.teal, cb = C.orange, k2 = 1 }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    {[[a, la, ca, 0, 1], [b, lb, cb, 1, k2]].map(([src, l, c, i, k]) => <div key={String(i)} style={{ position: 'absolute', left: 40 + (i as number) * 940, top: 170, width: 900, height: 590, borderRadius: 24, overflow: 'hidden', border: `8px solid ${c}`, opacity: ease(t, 0.1 + (i as number) * 0.4) * (k as number), background: '#000' }}>
      <Img src={f(src as string)} style={{ width: '100%', height: '100%', objectFit: 'cover', scale: `${lerp(1, 1.06, Math.min(1, t / 8))}` }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(19,32,59,0.92)', padding: '12px 0', textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: c as string }}>{l as string}</div>
    </div>)}
  </AbsoluteFill>
);
/** a slicer screenshot in a frame, with a label */
const Shot: React.FC<{ src: string; x: number; y: number; w: number; k: number; label?: string; color?: string; hi?: number }> = ({ src, x, y, w, k, label, color = C.yellow, hi = 0 }) => k <= 0 ? null : (
  <div style={{ position: 'absolute', left: x, top: y, width: w, scale: `${k}`, transformOrigin: 'center top' }}>
    {label && <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 46, color, textAlign: 'center', marginBottom: 10 }}>{label}</div>}
    <div style={{ borderRadius: 16, overflow: 'hidden', border: `6px solid ${hi > 0 ? color : C.panel2}`, boxShadow: hi > 0 ? `0 0 ${30 * hi}px ${color}` : 'none', background: '#fff' }}>
      <Img src={f(src)} style={{ width: '100%', display: 'block' }} />
    </div>
  </div>
);
const Est: React.FC<{ x: number; y: number; t0: number; t: number; text?: string }> = ({ x, y, t0, t, text = 'SLICER ESTIMATE' }) => <div style={{ position: 'absolute', left: x, top: y, background: C.panel2, color: C.sub, fontFamily: 'Nunito', fontWeight: 900, fontSize: 26, padding: '6px 16px', borderRadius: 10, opacity: ease(t, t0) }}>{text}</div>;
const BigNum: React.FC<{ text: string; x: number; y: number; k: number; color?: string; size?: number }> = ({ text, x, y, k, color = C.yellow, size = 150 }) => k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', scale: `${k}`, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', whiteSpace: 'nowrap' }}>{text}</div>;
const HBar: React.FC<{ label: string; v: number; max: number; y: number; color: string; k: number; txt: string; x?: number; w?: number }> = ({ label, v, max, y, color, k, txt, x = 520, w = 1000 }) => (
  <div style={{ position: 'absolute', left: 120, top: y, display: 'flex', alignItems: 'center', opacity: Math.min(1, k * 3) }}>
    <div style={{ width: x - 120, fontFamily: 'Nunito', fontWeight: 900, fontSize: 42, color: C.ink }}>{label}</div>
    <div style={{ width: (w * v / max) * k, height: 64, background: color, borderRadius: 12 }} />
    <div style={{ marginLeft: 24, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color, opacity: ease(k, 0.7, 0.3) }}>{txt}</div>
  </div>
);

// line cross-sections (why it's faster)
const Lines: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k1 = ease(t, st('On a Bambu printer') - at), k2 = ease(t, st("Bambu's 0.8 profile") - at), k3 = pop(t, st('Twice as wide times') - at);
  const S0 = 560; // px per mm
  const box = (x: number, w: number, h: number, c: string, k: number, lab: string, dim: string) => k <= 0 ? null : <g opacity={k}>
    <rect x={x - (w * S0) / 2} y={720 - h * S0} width={w * S0} height={h * S0} rx={h * S0 * 0.45} fill={c} />
    <text x={x} y={790} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={56} fill={c}>{lab}</text>
    <text x={x} y={850} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={36} fill={C.sub}>{dim}</text></g>;
  return <><Bg /><H1 text="ONE LINE OF FILAMENT, END ON" center y={90} />
    <Layer>{box(560, 0.42, 0.2, C.teal, k1, '0.4 NOZZLE', '≈ 0.42 WIDE × 0.2 TALL')}{box(1340, 0.82, 0.4, C.orange, k2, '0.8 NOZZLE', '≈ 0.82 WIDE × 0.4 TALL')}</Layer>
    <BigNum text="≈ 4× FILAMENT PER MM" x={960} y={330} k={k3} size={96} />
    <Pill text="BUT TIME ALSO DEPENDS ON WALLS, MOVES AND FILAMENT ADDED" x={960} y={930} anchor="center" t0={st('That can make a part') - at} bg={C.panel2} fg={C.ink} size={34} /></>;
};
const Gauge: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const needle = Math.min(1, ease(t, st('Push four times') - at, 1.5)) * 0.95 + 0.15;
  const hf = ease(t, st('High Flow hot ends') - at);
  const a = (-120 + 240 * needle * (1 - 0.35 * hf)) * Math.PI / 180;
  return <><Bg panel /><H1 text="MAX VOLUMETRIC SPEED" center y={90} color={C.yellow} /><Sub text="how much filament the hot end can melt per second (mm³/s)" center y={200} />
    <Layer><g transform="translate(960 640)">
      <path d="M -300 0 A 300 300 0 1 1 300 0" fill="none" stroke={C.dim} strokeWidth={48} transform="rotate(-30) " />
      <path d={`M ${300 * Math.cos(-210 * Math.PI / 180)} ${300 * Math.sin(-210 * Math.PI / 180)} A 300 300 0 0 1 ${300 * Math.cos(-90 * Math.PI / 180 + 0)} ${-300}`} fill="none" stroke={C.green} strokeWidth={48} />
      <line x1={0} y1={0} x2={260 * Math.sin(a)} y2={-260 * Math.cos(a)} stroke={needle > 0.8 && hf < 0.5 ? C.red : C.ink} strokeWidth={14} strokeLinecap="round" />
      <circle r={30} fill={C.ink} />
    </g></Layer>
    <Pill text="4× FILAMENT PER MM → HEAD MUST SLOW DOWN" x={960} y={860} anchor="center" t0={st('Push four times') - at} bg={C.red} fg={C.ink} size={38} />
    <Pill text="HIGH FLOW = MORE MELTING" x={960} y={950} anchor="center" t0={st('High Flow hot ends') - at} bg={C.green} size={44} /></>;
};
// cable bend: low seat vs raised seat (side view)
const Bend: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k2 = ease(t, st('So I raised the seats') - at, 0.8);
  const seat = lerp(560, 440, k2), plugEnd = seat + 150;
  const r = lerp(60, 150, k2);
  return <><Bg /><H1 text={k2 < 0.5 ? 'FIRST VERSION: TIGHT BEND' : 'SEATS RAISED 15 MM'} color={k2 < 0.5 ? C.red : C.green} />
    <Layer>
      <line x1={200} y1={900} x2={1720} y2={900} stroke={C.sub} strokeWidth={6} />
      <rect x={760} y={seat - 20} width={140} height={20} fill={C.teal} />
      <rect x={760} y={seat} width={140} height={900 - seat} fill={C.teal} opacity={0.35} />
      <rect x={815} y={seat - 260} width={50} height={260} rx={10} fill={'#2b3a55'} transform={`rotate(-22 840 ${seat})`} />
      <rect x={826} y={seat} width={28} height={150} rx={6} fill={C.ink} />
      <path d={`M 840 ${plugEnd} L 840 ${900 - r} Q 840 900 ${840 + r} 900 L 1500 900`} fill="none" stroke={k2 < 0.5 ? C.red : C.green} strokeWidth={22} strokeLinecap="round" />
      <text x={1000} y={(plugEnd + 900) / 2} fontFamily="Nunito" fontWeight={900} fontSize={44} fill={C.ink}>{k2 < 0.5 ? '≈ 14 MM TO THE DESK' : 'MORE ROOM TO CURVE'}</text>
    </Layer>
    <Pill text="A TIGHT BEND PUSHES ON THE PLUG" x={120} y={240} t0={st("A cable that's forced") - at} bg={C.red} fg={C.ink} size={38} /></>;
};
// filament: bar cross-section with two walls
const Walls: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const PX = 80; const bar = 7 * PX;
  const sec = (x: number, w: number, c: string, lab: string, k: number) => <g opacity={k}>
    <rect x={x} y={260} width={bar} height={bar} fill={c} rx={8} />
    <rect x={x + w * PX / 2} y={260 + w * PX / 2} width={bar - w * PX} height={bar - w * PX} fill={C.dim} />
    <text x={x + bar / 2} y={260 + bar + 75} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={52} fill={c}>{lab}</text></g>;
  return <><Bg /><H1 text="7 MM BAR, TWO WALLS EACH SIDE" center y={80} />
    <Layer>{sec(300, 0.84 * 2, C.teal, '0.4: WALLS < 1 MM', ease(t, 0.3))}{sec(1100, 1.64 * 2, C.orange, '0.8: WALLS ≈ 1.6 MM', ease(t, st('Two walls with a 0.4') - at + 2.5))}</Layer>
    <Pill text="THICKER TOP AND BOTTOM LAYERS TOO" x={960} y={1010} anchor="center" t0={st("The 0.8 profile's thicker") - at} bg={C.panel2} fg={C.ink} size={34} /></>;
};

// ---------- the edit ----------
const SEGS: Seg[] = [
  // HOOK
  { at: 0, clips: [{ src: 'WAVE0', from: 0, to: 3.5 }], tags: [[0.3, 'TWO PHONE STANDS']] },
  { at: st('One has a back'), clips: [{ src: 'WAVE0', from: 6, to: 8.5 }], tags: [[st('One has a back') + 0.2, 'STAND 1 · THIN RIBS']] },
  { at: st('One has a back') + 2.4, clips: [{ src: 'TRUSS0', from: 2, to: 6 }], tags: [[st('One has a back') + 2.5, 'STAND 2 · CHUNKY BARS']] },
  { at: st('I sliced each one'), node: (t, at) => <><Bg /><H1 text="SLICED" x={1420} y={150} size={80} /><H1 text="TWICE EACH" x={1420} y={250} size={80} />
    <Shot src="slice-wave-04.png" x={300} y={120} w={500} k={pop(t, 0.3)} label="WAVE · 0.4" color={C.teal} />
    <Shot src="slice-wave-08.png" x={860} y={120} w={500} k={pop(t, 0.8)} label="WAVE · 0.8 HF" color={C.orange} />
    <Shot src="slice-truss-04.png" x={300} y={580} w={500} k={pop(t, 1.6)} label="TRUSS · 0.4" color={C.teal} />
    <Shot src="slice-truss-08.png" x={860} y={580} w={500} k={pop(t, 2.1)} label="TRUSS · 0.8 HF" color={C.orange} />
    <Pill text="BAMBU'S PROFILE" x={1420} y={440} t0={3} bg={C.panel2} fg={C.ink} size={38} /><Pill text="FOR EACH NOZZLE" x={1420} y={510} t0={3.2} bg={C.panel2} fg={C.ink} size={38} />
    <Est x={1420} y={620} t0={1} t={t} /></> },
  { at: st('Instead, the slicer said'), node: (t) => <><Bg panel /><H1 text="THE SLICER SAID" center y={80} color={C.sub} />
    <BigNum text="−45%" x={560} y={470} k={pop(t, 0.6)} size={220} /><BigNum text="−46%" x={1360} y={470} k={pop(t, 1.0)} size={220} />
    <Sub text="WAVE" x={480} y={640} center={false} size={56} color={C.ink} /><Sub text="TRUSS" x={1270} y={640} center={false} size={56} color={C.ink} />
    <Pill text="ROUGHLY AN HOUR EACH" x={960} y={800} anchor="center" t0={2.2} bg={C.yellow} size={46} /><Est x={830} y={900} t0={0.5} t={t} /></> },
  { at: st("The slicer's own breakdown"), node: (t) => <><Bg /><H1 text="…AND THE SLICER SHOWS WHY" center y={60} />
    <Shot src="line-04.png" x={330} y={150} w={600} k={pop(t, 0.2)} label="0.4" color={C.teal} /><Shot src="line-08.png" x={990} y={150} w={600} k={pop(t, 0.6)} label="0.8 HF" color={C.orange} /></> },
  // PROMISE
  { at: st('I built both stands'), node: (t, at) => <><Bg /><H1 text="BUILT IN LAYERLING" center y={60} color={C.yellow} /><Sub text="free CAD in your browser" center y={170} />
    {[['WAVE0', 'WAVE', 120], ['TRUSS0', 'TRUSS', 990]].map(([s, l, x], i) => <div key={s as string} style={{ position: 'absolute', left: x as number, top: 270, width: 810, height: 460, borderRadius: 24, overflow: 'hidden', border: `8px solid ${i ? C.orange : C.teal}`, scale: `${pop(t, 0.3 + i * 0.4)}` }}>
      <OffthreadVideo src={f(`${s}.mp4`)} muted playbackRate={0.8} style={{ position: 'absolute', width: 1920 * 0.62, height: 1080 * 0.62, left: (810 - 1920 * 0.62) / 2, top: -110 }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(19,32,59,0.9)', textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 48, color: i ? C.orange : C.teal }}>{l as string}</div></div>)}
    <Pill text="EACH HAS A DETAIL TEST BUILT IN" x={960} y={820} anchor="center" t0={st('Each one has a detail') - at} bg={C.panel2} fg={C.ink} size={40} /></> },
  { at: st("By the end you'll know"), node: (t) => { const items: [string, string][] = [['SLICER ESTIMATES', C.teal], ['REAL PRINT TIME', C.yellow], ['FILAMENT COST', C.orange], ['LOST DETAIL', C.red]]; return <><Bg panel /><H1 text="BY THE END" center y={90} color={C.yellow} />
    {items.map(([n, c], i) => { const k = pop(t, 0.4 + i * 1.6); return k <= 0 ? null : <div key={n} style={{ position: 'absolute', left: 560, top: 260 + i * 150, width: 800, height: 120, borderRadius: 24, background: C.panel2, border: `6px solid ${c}`, scale: `${k}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 60, color: c }}>{n}</div>; })}</>; } },
  // STAND ONE
  { at: st('The first stand has'), clips: [{ src: 'WAVE1' }], tags: [[st('The first stand has') + 0.2, 'LOFT · ONE OUTLINE TO ANOTHER'], [st('Nine of them'), '9 SECTIONS · EACH MOVED FORWARD OR BACK'], [st('Then I cut twenty five'), 'PATTERN · 25 SLOTS → RIBS ≈ 1.4 MM']] },
  { at: st('It looks great on'), clips: [{ src: 'WAVELAPSE', from: 2, to: 22 }], tags: [[st('It looks great on') + 0.2, 'A POOR SHAPE TO PRINT', C.red], [st('My 0.4 print strung'), 'MY 0.4 PRINT STRUNG, EVEN WITH DRY FILAMENT', C.red]],
    over: (t, at) => <Card at={at} x={1140} lines={[[st('Every layer up there') , '24 SEPARATE STRIPS PER LAYER'], [st('Every layer up there') + 1.6, '= LOTS OF STOPS AND MOVES', C.orange], [st('My 0.4 print strung') + 2.5, 'TALL THIN RIBS MOVE AS THE', C.yellow], [st('My 0.4 print strung') + 2.5, 'NOZZLE GOES PAST', C.yellow]]} /> },
  { at: st('So I designed a second'), clips: [{ src: 'TRUSS0', from: 9, to: 11.5 }], tags: [[st('So I designed a second') + 0.2, 'SO: A SECOND STAND', C.green]] },
  // STAND TWO
  { at: st('The second stand is a truss'), clips: [{ src: 'TRUSS1' }], tags: [[st('The second stand is a truss') + 0.2, 'A TRUSS, LIKE A LITTLE BRIDGE'], [st('Every bar is about'), 'BARS ≈ 7 MM · JOINED AT BOTH ENDS', C.green]] },
  { at: st('Most of it is plain'), clips: [{ src: 'TRUSS2' }], tags: [[st('Most of it is plain'), 'MOSTLY PLAIN BOXES'], [st('For the two rails'), 'TOP SHIFTED BACK → LEANS 22°'], [st('The diagonals are'), 'DIAGONALS: SAME WAY'], [st('Two seats hold'), 'TWO SEATS · GAP FOR THE PLUG']] },
  { at: st('Each seat sits on'), clips: [{ src: 'TRUSS3' }], tags: [[st('Each seat sits on'), 'SOLID 45° WEDGES · POINTED ARCHES'], [st('So the whole stand prints'), 'NO SUPPORTS NEEDED', C.green]] },
  { at: st('The detail test is on'), clips: [{ src: 'TRUSS4' }], tags: [[st('The detail test is on'), 'THE DETAIL TEST'], [st('The lip has a raised'), 'RAISED "0.4" / "0.8" · ≈ 7 MM TALL'], [st('And on the outside'), 'GROOVES 0.4 → 1.6 MM WIDE'], [st('Narrow grooves are'), 'WIDE NOZZLES TEND TO FILL THEM', C.orange]] },
  // PHONE + CABLE
  { at: st('Before printing, I added'), clips: [{ src: 'PHONE1', from: 0, to: 12 }], tags: [[st('Before printing, I added') + 0.2, 'A PHONE MODEL, FOR DISPLAY AND FIT'], [st("It's the size of a Pixel"), 'PIXEL-SIZED + CASE · 22 MM USB-C PLUG'], [st('Check clearance showed'), 'CHECK CLEARANCE · NO UNWANTED OVERLAPS', C.green], [st('The real phone still'), 'REAL PHONE TEST AT THE END']] },
  { at: st('The cable was the real'), node: (t, at) => <Bend t={t} at={at} /> },
  { at: st('Then I cut a small arch'), clips: [{ src: 'PHONE1', from: 43 }], tags: [[st('Then I cut a small arch') + 0.2, 'ARCHES IN THE LOW BARS · CABLE OUT THE BACK']] },
  // PRINT CHECK
  { at: st('Print check in Layerling'), clips: [{ src: 'PCHK', from: 0, to: 4 }], tags: [[st('Print check in Layerling') + 0.2, 'PRINT CHECK HAS A NOZZLE SETTING'], [st('It highlights walls'), 'FLAGS WALLS < 2 LINES OF THE NOZZLE'], [st('A flagged wall might'), 'A FLAG = WHERE TO LOOK', C.green]] },
  { at: st('On the wave stand, set'), clips: [{ src: 'WAVE2', from: 4 }], tags: [[st('On the wave stand, set') + 0.2, 'WAVE · NOZZLE 0.8 · ≈ 15,000 MM² FLAGGED', C.red]] },
  { at: st('On the truss, the 0.4'), clips: [{ src: 'PCHK', from: 8 }], tags: [[st('On the truss, the 0.4') + 0.2, 'TRUSS · NOZZLE 0.4 · NO THIN WALLS', C.green], [st('Switch it to 0.8'), 'TRUSS · NOZZLE 0.8 · < 100 MM² (TEXT + GROOVES)', C.yellow], [st('Speed turned out'), 'BUT SPEED…?']] },
  // WHY FASTER
  { at: st('So why is a bigger'), node: (t, at) => <><Bg panel /><BigNum text="WHY IS IT FASTER?" x={960} y={420} k={pop(t, 0.3)} size={130} /><Pill text="FILAMENT PER MOVE" x={960} y={640} anchor="center" t0={st("It's about how much") - at} bg={C.yellow} size={56} /></> },
  { at: st('On a Bambu printer'), node: (t, at) => <Lines t={t} at={at} /> },
  { at: st('And the hot end can only'), node: (t, at) => <Gauge t={t} at={at} /> },
  { at: st('In my nozzle sizes video, a 0.6'), node: (t, at) => <><Bg /><H1 text="NOZZLE SIZES VIDEO" center y={150} color={C.teal} /><BigNum text="0.6 → ≈ 1/5 FASTER" x={960} y={450} k={pop(t, 0.4)} size={110} />
    <Pill text="NOW: 0.8 + HIGH FLOW" x={960} y={700} anchor="center" t0={st('This time it') - at} bg={C.orange} size={56} /><Pill text="LINKED IN THE DESCRIPTION" x={960} y={820} anchor="center" t0={1} bg={C.panel2} fg={C.sub} size={34} /></> },
  // WHAT THE SLICER SAID
  { at: st('Here are the estimates'), node: (t, at) => { const w = st('The wave stand: two') - at, tr = st('The truss: just under') - at, two = st('Two completely different') - at;
    if (t >= two) { const k = ease(t, two + 0.2, 1.2); return <><Bg /><H1 text="BOTH ≈ 45% LESS TIME" center y={60} color={C.yellow} />
      <HBar label="WAVE 0.4" v={133} max={140} y={230} color={C.teal} k={k} txt="2:13" /><HBar label="WAVE 0.8" v={73} max={140} y={330} color={C.orange} k={k} txt="1:13 (−45%)" />
      <HBar label="TRUSS 0.4" v={117} max={140} y={500} color={C.teal} k={ease(t, two + 0.8, 1.2)} txt="1:57" /><HBar label="TRUSS 0.8" v={63} max={140} y={600} color={C.orange} k={ease(t, two + 0.8, 1.2)} txt="1:03 (−46%)" />
      <Pill text="PRINTING ALONE: CLOSE TO 2× FASTER" x={960} y={790} anchor="center" t0={st('Leave out the prep') - at} bg={C.green} size={44} />
      <Pill text="…BUT A LONG WAY SHORT OF 4×" x={960} y={890} anchor="center" t0={st("That's a big win") - at} bg={C.red} fg={C.ink} size={44} /><Est x={830} y={980} t0={two} t={t} /></>; }
    return <><Bg /><H1 text="THE ESTIMATES" x={1260} y={120} size={76} />
      <Shot src="slice-wave-04.png" x={160} y={110} w={500} k={pop(t, 0.2)} label="WAVE · 0.4" color={C.teal} hi={t >= w && t < tr ? 1 : 0} />
      <Shot src="slice-wave-08.png" x={700} y={110} w={500} k={pop(t, 0.4)} label="WAVE · 0.8 HF" color={C.orange} hi={t >= w && t < tr ? 1 : 0} />
      <Shot src="slice-truss-04.png" x={160} y={575} w={500} k={pop(t, 0.6)} label="TRUSS · 0.4" color={C.teal} hi={t >= tr ? 1 : 0} />
      <Shot src="slice-truss-08.png" x={700} y={575} w={500} k={pop(t, 0.8)} label="TRUSS · 0.8 HF" color={C.orange} hi={t >= tr ? 1 : 0} />
      <Pill text="EACH INCLUDES ≈ 7 MIN" x={1260} y={300} t0={st('Each one includes') - at} bg={C.panel2} fg={C.ink} size={36} /><Pill text="OF PREP: HEATING, CALIBRATING" x={1260} y={365} t0={st('Each one includes') - at + 0.3} bg={C.panel2} fg={C.ink} size={30} />
      {t >= w && <Pill text={t < tr ? 'WAVE: 2:13 → 1:13' : 'TRUSS: 1:57 → 1:03'} x={1260} y={500} t0={t < tr ? w : tr} bg={C.yellow} size={46} />}
      {t >= w && <Pill text={t < tr ? 'AN HOUR SAVED' : '54 MIN SAVED'} x={1260} y={580} t0={(t < tr ? w : tr) + 0.4} bg={C.green} size={46} />}
      <Est x={1260} y={700} t0={0.3} t={t} /></>; } },
  // WHERE THE TIME GOES
  { at: st('Bambu Studio can show'), node: (t, at) => { const wl = st('On the truss, the walls') - at, inf = st('The big win is') - at, tv = st('Travel, the moves') - at;
    const hi = t >= inf ? 'INFILL' : t >= tv ? 'TRAVEL' : t >= wl ? 'WALLS' : '';
    return <><Bg /><H1 text="LINE TYPE" x={1410} y={40} size={64} />
      <Shot src="line-04.png" x={60} y={110} w={640} k={pop(t, 0.2)} label="TRUSS · 0.4" color={C.teal} />
      <Shot src="line-08.png" x={730} y={110} w={640} k={pop(t, 0.5)} label="TRUSS · 0.8 HF" color={C.orange} />
      <Card at={at} x={1400} y={150} size={34} lines={[[wl, 'WALLS'], [wl, '48.5 → 29.7 MIN', hi === 'WALLS' ? C.yellow : C.ink], [st("That's only about forty") - at, '≈ 40% LESS'], [st('So they need about') - at, '≈ 70% MORE FILAMENT', C.red], [tv, 'TRAVEL'], [tv, '23.1 → 14.7 MIN', hi === 'TRAVEL' ? C.yellow : C.ink], [inf, 'SPARSE INFILL'], [st('It falls from') - at, '25.4 → 6.3 MIN', C.green], [st("That's about three") - at, '≈ ¾ LESS', C.green]].map(([a, s, c]) => [(a as number) + at, s, c] as [number, string, string?])} />
      <Pill text="MORE INFILL = BIGGER SAVING · WALL-HEAVY ≈ HALF" x={960} y={1000} anchor="center" t0={st('So the more of your part') - at} bg={C.yellow} size={36} /></>; } },
  // FILAMENT
  { at: st('Now the filament'), node: (t, at) => { const tr = st('On the truss, about twenty') - at; return <><Bg /><H1 text="FILAMENT" center y={70} color={C.orange} />
    <Pill text="WAVE: ≈ 18 G MORE WITH THE 0.8" x={960} y={220} anchor="center" t0={st('On the wave, the slicer') - at} bg={C.panel2} fg={C.ink} size={40} />
    <HBar label="TRUSS 0.4" v={50.19} max={75} y={380} color={C.teal} k={ease(t, tr, 1)} txt="50 G" /><HBar label="TRUSS 0.8" v={70.61} max={75} y={490} color={C.orange} k={ease(t, tr + 0.8, 1)} txt="71 G" />
    <BigNum text="≈ +40%" x={960} y={720} k={pop(t, st("That's about forty percent") - at)} size={140} color={C.red} />
    <Est x={830} y={880} t0={tr} t={t} /></>; } },
  { at: st('Most of it goes into'), node: (t, at) => <Walls t={t} at={at} /> },
  { at: st("In money it's small"), node: (t, at) => <><Bg panel /><H1 text="IN MONEY" center y={120} color={C.sub} />
    <BigNum text="$0.80" x={600} y={430} k={pop(t, 0.3)} color={C.teal} size={180} /><BigNum text="$1.13" x={1320} y={430} k={pop(t, 0.9)} color={C.orange} size={180} />
    <Sub text="0.4" x={560} y={570} center={false} size={56} color={C.teal} /><Sub text="0.8 HF" x={1240} y={570} center={false} size={56} color={C.orange} />
    <Pill text="SMALL ON ONE PRINT · BUT MORE ON EVERY PART LIKE THIS" x={960} y={780} anchor="center" t0={st('But with these settings') - at} bg={C.yellow} size={40} /><Est x={830} y={880} t0={0.3} t={t} /></> },
  // REAL TIMES
  { at: st('Then I printed the truss'), node: (t, at) => { const r = st('Both ran a few') - at; return <><Bg /><H1 text="THE REAL PRINTS" center y={40} color={C.green} />
    <Shot src="hist-truss-04.png" x={100} y={150} w={820} k={pop(t, st('The 0.4 took') - at)} label="0.4 · 12:33 → 14:36 = 2H 03M" color={C.teal} />
    <Shot src="hist-truss-08.png" x={1000} y={150} w={820} k={pop(t, st('The 0.8 took an hour') - at)} label="0.8 HF · 11:03 → 12:09 = 1H 06M" color={C.orange} />
    <Pill text="MEASURED · BOTH A FEW MIN OVER (+6 / +3)" x={960} y={820} anchor="center" t0={r} bg={C.panel2} fg={C.ink} size={40} />
    <Pill text="REAL SAVING: 57 MIN · A BIT UNDER HALF" x={960} y={930} anchor="center" t0={st('So the real saving') - at} bg={C.green} size={48} /></>; } },
  { at: st('For the record, the wave'), node: (t) => <><Bg panel /><H1 text="FOR THE RECORD: THE WAVE" center y={80} color={C.sub} />
    <Shot src="hist-wave-04.png" x={560} y={200} w={800} k={pop(t, 0.2)} label="0.4 · 10:48 → 13:06 = 2H 18M" color={C.teal} />
    <Pill text="5 MIN OVER ITS ESTIMATE" x={960} y={830} anchor="center" t0={2} bg={C.panel2} fg={C.ink} size={44} /></> },
  // DETAIL
  { at: st("Here's what the big nozzle"), node: (t, at) => <><Pair a="ph-groove-04.jpg" b="ph-groove-08.jpg" la="0.4" lb="0.8 HF" t={t} k2={ease(t, st('On the 0.8, all six') - at - 0.4)} /><Tags list={[[st("Here's what the big nozzle"), 'THE GROOVES, 0.4 → 1.6 MM'], [st('On the 0.4 stand'), '0.4: SIX CLEAN, SQUARE SLOTS', C.teal], [st('On the 0.8, all six'), '0.8: NARROWEST BARELY A LINE · ROUGH EDGES', C.orange]]} at={at} /></> },
  { at: st('The raised lettering'), node: (t, at) => <><Pair a="ph-text-04.jpg" b="ph-text-08.jpg" la="0.4 STAND" lb="0.8 STAND" t={t} /><Tags list={[[st('The raised lettering'), 'LETTERING: SHARPER ON THE 0.4'], [st('Overall the 0.8'), 'NO STRINGING ON EITHER', C.green]]} at={at} /></> },
  { at: st('The layer lines show'), node: (t, at) => <><Pair a="ph-rail-04.jpg" b="ph-rail-08.jpg" la="0.4 · 0.2 MM LAYERS" lb="0.8 · 0.4 MM LAYERS" t={t} /><Tags list={[[st('The layer lines show'), 'LAYER LINES TWICE AS TALL ON THE 0.8']]} at={at} /></> },
  // GOOD STAND
  { at: st('To be fair to the big'), node: (t, at, d) => <><Photo src="ph-phone-front.jpg" t={t} dur={d} /><Tags list={[[st('To be fair to the big'), 'IT STILL DOES THE JOB'], [st('The phone sits securely'), 'PHONE SITS SECURELY · CABLE OUT THE BACK', C.green]]} at={at} /></> },
  { at: st('In the hand, they both'), node: (t, at, d) => <><Photo src="ph-phone-side.jpg" t={t} dur={d} /><Tags list={[[st('In the hand, they both'), 'BOTH FEEL SOLID'], [st("The 0.8 doesn't have"), 'LESS CRISP · PERFECTLY SERVICEABLE', C.yellow]]} at={at} /></> },
  { at: st("In my nozzle sizes video, I covered"), node: (t, at) => <><Bg /><H1 text="STRONGER? MOSTLY MORE FILAMENT" center y={200} color={C.teal} /><Sub text="CNC Kitchen's tests · covered in my Nozzle Sizes video" center y={330} />
    <BigNum text="+ ≈ 20 G HERE" x={960} y={600} k={pop(t, st('This one has about') - at)} size={130} color={C.orange} /></> },
  // WHEN TO USE EACH
  { at: st('So when is the 0.8'), node: (t, at) => <><Bg /><H1 text="WHEN IS THE 0.8 WORTH IT?" center y={70} color={C.orange} />
    {[['CHUNKY PARTS, LOTS OF INFILL', 0.8], ['QUICK PROTOTYPES', 1.8], ['BINS · PLANTERS · BLOCKY BRACKETS', st('Think bins') - at]].map(([s, a], i) => <Pill key={s as string} text={s as string} x={960} y={250 + i * 130} anchor="center" t0={a as number} bg={C.orange} size={50} />)}
    <Pill text="WALL-HEAVY PARTS: SAVE A BIT UNDER HALF" x={960} y={720} anchor="center" t0={st('On wall-heavy parts like these stands') - at} bg={C.yellow} size={44} /></> },
  { at: st('Keep the 0.4 for small'), node: (t, at) => <><Bg /><H1 text="KEEP THE 0.4 FOR…" center y={70} color={C.teal} />
    {['SMALL PARTS', 'LETTERING', 'THIN FEATURES'].map((s, i) => <Pill key={s} text={s} x={960} y={250 + i * 130} anchor="center" t0={0.4 + i * 0.7} bg={C.teal} size={56} />)}
    <Pill text="WALLS UNDER ≈ 1.6 MM? CHECK THE SLICER PREVIEW FIRST" x={960} y={720} anchor="center" t0={st('And if a design has walls') - at} bg={C.yellow} size={40} /></> },
  { at: st('The High Flow matters'), node: (t, at) => { const k = ease(t, st('It came out at') - at, 1); return <><Bg /><H1 text="TRUSS · PRINTING TIME ONLY" center y={70} />
    <HBar label="STANDARD 0.8" v={72} max={80} y={300} color={C.blue} k={k} txt="≈ 1H 12M" x={600} /><HBar label="0.8 HIGH FLOW" v={56.4} max={80} y={420} color={C.orange} k={k} txt="56 MIN" x={600} />
    <Card at={at} x={300} y={600} size={38} lines={[[st("In Bambu's PLA profiles") - 0, 'BAMBU PLA BASIC, MAX VOLUMETRIC SPEED:'], [st("In Bambu's PLA profiles") + 1.5, 'STANDARD 21 MM³/S  ·  HIGH FLOW 40 MM³/S', C.yellow], [st('Both 0.8 hot ends'), 'BOTH 0.8 HOT ENDS: HARDENED STEEL', C.teal], [st('Still, check your'), 'CHECK FILAMENT COMPATIBILITY FOR YOUR HOT END', C.red]]} />
    <Est x={830} y={520} t0={0.3} t={t} /></>; } },
  // SWAPPING
  { at: st('If you do swap'), node: (t, at) => { const steps: [number, string, string][] = [[st('Unload the filament') - at, 'UNLOAD · LET IT COOL TO ROOM TEMP', C.red], [st('Then switch off') - at, 'SWITCH OFF · UNPLUG · FOLLOW THE GUIDE', C.red], [st('Set the new nozzle') - at, 'PRINTER SCREEN: NOZZLE + HIGH FLOW', C.teal], [st('In Bambu Studio, pick') - at, 'BAMBU STUDIO: SAME NOZZLE + PROFILE', C.teal], [st('Then run a flow') - at, 'FLOW DYNAMICS CALIBRATION', C.green]];
    return <><Bg panel /><H1 text="SWAPPING NOZZLES" center y={70} color={C.yellow} />
      {steps.map(([a, s, c], i) => <Pill key={s} text={`${i + 1}. ${s}`} x={240} y={220 + i * 125} t0={a} bg={c} fg={C.bg} size={46} />)}</>; } },
  { at: st("If you're torn"), node: (t) => <><Bg /><H1 text="TORN? THERE'S THE 0.6" center y={200} color={C.yellow} /><BigNum text="0.4 · 0.6 · 0.8" x={960} y={480} k={pop(t, 0.4)} size={150} color={C.ink} />
    <Pill text="ONLY BUYING ONE EXTRA? MAKE IT A 0.6" x={960} y={720} anchor="center" t0={st('Like I said in the') - st("If you're torn")} bg={C.teal} size={48} /></> },
  // OUTRO
  { at: st('So two very different'), node: (t, at, d) => <><Photo src="ph-both-front.jpg" t={t} dur={d} /><Card at={at} x={1250} y={120} size={40} lines={[[st('So two very different') + 1, 'SLICER: ≈ −45% ON BOTH'], [st('When I printed the truss'), 'REAL TRUSS: −46%', C.green], [st('The walls hold it back'), 'WALLS HOLD IT BACK', C.red], [st('The walls hold it back') + 1.5, 'INFILL IS WHERE IT WINS', C.green], [st('Check the Line type'), 'CHECK LINE TYPE FIRST', C.yellow]]} /></> },
  { at: st('What would you print'), node: (t, at) => { const b = st('If this helped') - at; return <><Bg /><H1 text="WHAT WOULD YOU PRINT WITH A 0.8?" center y={150} color={C.yellow} /><Pill text="TELL ME IN THE COMMENTS 👇" x={960} y={330} anchor="center" t0={st('Tell me in the') - at} bg={C.panel2} fg={C.ink} size={48} />
    {['👍 LIKE', '↗ SHARE', '🔔 SUBSCRIBE'].map((s, i) => <Pill key={s} text={s} x={520 + i * 330} y={520} t0={b + 0.4 + i * 0.8} bg={[C.teal, C.yellow, C.red][i]} fg={C.bg} size={46} />)}
    <Pill text="NEXT: NOZZLE SIZES VIDEO" x={960} y={760} anchor="center" t0={b + 4} bg={C.orange} size={40} /></>; } },
];

const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const NozLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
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
          </AbsoluteFill>
        </Sequence>;
      })}
      {withAudio && <Audio src={f('vo.wav')} />}
    </AbsoluteFill>
  );
};
export const NOZ_FRAMES = Math.round(LT.duration * FPS);
export const NOZ_RATES = (() => { const segs = [...SEGS].sort((a, b) => a.at - b.at); return segs.map((sg, i) => { const end = i + 1 < segs.length ? segs[i + 1].at : LT.duration; if (!sg.clips) return null; const len = sg.clips.reduce((a, p) => a + (p.to ?? CLIPLEN[p.src] - 0.2) - (p.from ?? 0), 0); return [sg.clips.map((p) => p.src).join('+'), +(len / (end - sg.at)).toFixed(2)]; }).filter(Boolean); })();
export const NOZ_CUTS = [...SEGS].map((s) => [+s.at.toFixed(3), s.clips ? 'clip' : 'beat'] as [number, string]).sort((a, b) => a[0] - b[0]);
