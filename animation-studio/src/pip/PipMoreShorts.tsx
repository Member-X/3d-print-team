// PipMoreShorts.tsx — the two extra Shorts for the print-in-place Long (1080x1920):
//   PipClearShort "Find Your Print-in-Place Clearance"   PipConeShort "A Hinge With No Pin"
// Layout: title y 180-420, picture y 500-1230, word captions at y 1330. Layerling clips come from the Long's footage.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, OffthreadVideo, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { CTSENT, CTWORDS, CTDURATION } from './ctTimeline';
import { CHSENT, CHWORDS, CHDURATION } from './chTimeline';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Check, Cross, Slider } from '../adaptive/kit';
import { TX } from '../veterans/vkit';
import { Knuckle, Angle45, Strands, PART, SOCK, AIR } from './pkit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number; sa?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90, sa = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const Clip: React.FC<{ src: string; from?: number; y?: number; zoom?: number; tag?: string; fx?: number; fy?: number }> = ({ src, from = 0, y = 560, zoom = 1.6, tag, fx = 0.5, fy = 0.5 }) => (
  <>
    <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: 700, overflow: 'hidden' }}>
      <OffthreadVideo src={staticFile(`pip/${src}.mp4`)} muted trimBefore={Math.round(from * 30)} style={{ position: 'absolute', width: 1920 * zoom * 0.5625, height: 1080 * zoom * 0.5625, left: (1080 - 1920 * zoom * 0.5625) * fx, top: (700 - 1080 * zoom * 0.5625) * fy }} />
    </div>
    {tag && <div style={{ position: 'absolute', left: 0, right: 0, top: y + 710, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.sub }}>{tag}</div>}
  </>
);
const Like: React.FC = () => <><H1 text="LIKE · SHARE" center y={420} size={110} /><H1 text="SUBSCRIBE" center y={560} size={110} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.2} bg={C.yellow} size={56} /><Pill text="SHARE" x={540} y={960} anchor="center" t0={0.6} bg={C.teal} size={56} /><Pill text="SUBSCRIBE" x={540} y={1100} anchor="center" t0={1.0} bg={C.orange} size={56} /></>;

/** Side view of the cone hinge: knuckles A-B-A-B-A along the axis; A knuckles carry cones pointing into their neighbours, B knuckles have recesses. */
const ConeRow: React.FC<{ x: number; y: number; t: number; gap?: number }> = ({ x, y, t, gap = 10 }) => {
  const w = 160, h = 130, r = h * 0.38; const n = 5; const total = n * w + (n - 1) * gap; const x0 = x - total / 2;
  const els: React.ReactNode[] = []; const cones: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = i % 2 === 0; const kx = x0 + i * (w + gap); const k = pop(t, 0.2 + i * 0.15);
    els.push(<g key={i} opacity={k}><rect x={kx} y={y - h / 2} width={w} height={h} rx={14} fill={a ? PART : SOCK} />
      {!a && <><polygon points={`${kx},${y - r} ${kx + r},${y} ${kx},${y + r}`} fill={C.bg} /><polygon points={`${kx + w},${y - r} ${kx + w - r},${y} ${kx + w},${y + r}`} fill={C.bg} /></>}
    </g>);
    if (a) {
      const k2 = ease(t, 1.4 + i * 0.2);
      if (i > 0) cones.push(<polygon key={`l${i}`} points={`${kx},${y - r + 6} ${kx - r + 8},${y} ${kx},${y + r - 6}`} fill={PART} opacity={k2} />);
      if (i < n - 1) cones.push(<polygon key={`r${i}`} points={`${kx + w},${y - r + 6} ${kx + w + r - 8},${y} ${kx + w},${y + r - 6}`} fill={PART} opacity={k2} />);
    }
  }
  return <g transform={`translate(${x} ${y}) scale(1.15) translate(${-x} ${-y})`}>{els}{cones}<line x1={x0 - 20} x2={x0 + total + 20} y1={y} y2={y} stroke={C.ink} strokeDasharray="10 10" strokeWidth={2} opacity={0.4} /></g>;
};

type BeatDef = [number, (t: number) => React.ReactNode];
// ---------- Find Your Print-in-Place Clearance ----------
const ct = (a: number, b: number) => CTSENT[a][0] - CTSENT[b][0];
const CB: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="FUSED OR" b="FLOPPING?" cb={C.red} /><L><Knuckle x={300} y={900} s={0.55} gap={2} k={pop(t, 0.3)} /><Cross x={300} y={1100} s={0.8} k={pop(t, 0.8)} /><Knuckle x={780} y={900} s={0.55} gap={40} lift={Math.abs(Math.sin(t * 5)) * 18} k={pop(t, 1.2)} /><Cross x={780} y={1100} s={0.8} k={pop(t, 1.6)} /></L><Pill text="FIND YOUR GAP" x={540} y={1210} anchor="center" t0={ct(2, 0)} bg={C.yellow} size={46} /></>],
  [3, (t) => { const a = ct(4, 3), b = ct(5, 3); const gap = t < b ? lerp(18, 3, ease(t, a, 1)) : lerp(3, 36, ease(t, b, 1)); return <><Bgv panel /><T a="A SMALL GAP" b="ALL ROUND" /><L><Knuckle x={540} y={880} s={0.95} gap={gap} gapHi={0.6} /><Slider x={190} y={1180} w={700} pos={t < b ? lerp(0.5, 0.08, ease(t, a, 1)) : lerp(0.08, 0.92, ease(t, b, 1))} left="FUSES" right="WOBBLES" /></L></>; }],
  [6, (t) => <><Bgv /><T a="LAYERLING" b="0.4 MM EACH SIDE" sb={78} /><Clip src="CLEARANCE AND SWING" from={1} zoom={2.6} fx={0.97} fy={0.42} /><Pill text="NOT YOUR LIDS FIT-TEST NUMBER" x={540} y={1180} anchor="center" t0={ct(7, 6) + 0.3} bg={C.orange} size={36} /></>],
  [8, (t) => <><Bgv panel /><T a="THREE" b="TEST STRIPS" /><Clip src="A CLEARANCE TEST" from={3} zoom={1.5} /><div style={{ position: 'absolute', right: 30, top: 600, display: 'flex', flexDirection: 'column', gap: 14 }}>{[['0.3', C.orange], ['0.4', C.teal], ['0.5', C.blue]].map(([s, c], i) => <div key={s} style={{ background: c, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, padding: '8px 22px', borderRadius: 30, scale: `${pop(t, ct(9, 8) + 0.4 + i * 0.7)}` }}>{s} MM</div>)}</div></>],
  [10, (t) => <><Bgv /><T a="THE SMALLEST GAP" sa={80} b="THAT MOVES + HOLDS" sb={72} />{[['0.3 MM', 'STUCK', C.red], ['0.4 MM', 'MOVES ✓', C.green], ['0.5 MM', 'LOOSE', C.orange]].map(([a, b, c], i) => <div key={a} style={{ position: 'absolute', left: 140, top: 560 + i * 140, display: 'flex', gap: 30, alignItems: 'center', scale: `${pop(t, 0.6 + i * 0.6)}`, transformOrigin: 'left center' }}><div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: C.ink, width: 280 }}>{a}</div><div style={{ background: c, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 46, padding: '10px 26px', borderRadius: 36 }}>{b}</div></div>)}<Pill text="EXAMPLE ONLY · YOUR RESULTS MAY DIFFER" x={540} y={990} anchor="center" t0={1} bg={C.panel2} fg={C.ink} size={30} /><Pill text="0.3 MOVES? TRY SMALLER" x={540} y={1080} anchor="center" t0={ct(12, 10)} bg={C.yellow} size={38} /><Pill text="NOTE THE FILAMENT + LAYER HEIGHT" x={540} y={1170} anchor="center" t0={ct(13, 10)} bg={C.teal} size={34} /><Pill text="SMALL PARTS: KEEP AWAY FROM SMALL KIDS AND PETS" x={540} y={1250} anchor="center" t0={0.4} bg={C.panel} fg={C.sub} size={24} /></>],
  [14, (t) => <><Bgv panel /><T a="CHECK" b="CLEARANCE" cb={C.teal} /><Clip src="CHECK BEFORE YOU PRINT" from={9} zoom={1.9} fx={0.95} fy={0.4} /><Pill text="THE PRINTED TEST STILL DECIDES" x={540} y={1180} anchor="center" t0={ct(15, 14) + 0.5} bg={C.yellow} size={40} /></>],
  [16, (t) => <><Bgv /><T a="FULL VIDEO" b="ON THE CHANNEL" cb={C.yellow} /><Clip src="MAKE LINKS" from={14} zoom={1.4} tag="THE THREE TRICKS + A FLEXI FISH IN LAYERLING" /></>],
  [17, () => <><Bgv panel /><Like /></>],
];
// ---------- A Hinge With No Pin ----------
const ch = (a: number, b: number) => CHSENT[a][0] - CHSENT[b][0];
const HB: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="A HINGE" b="WITH NO PIN" /><Clip src="CHOOSING A HINGE" from={6} zoom={2.2} fx={0.98} fy={0.45} tag="LAYERLING PREVIEW" /></>],
  [2, (t) => <><Bgv panel /><T a="LAYERLING" b="HINGE SHAPE" cb={C.teal} /><Clip src="THE HINGE SHAPE" from={0.5} zoom={1.7} fx={0.8} fy={0.45} tag="FREE · IN YOUR BROWSER" /></>],
  [4, (t) => <><Bgv /><T a="STYLE:" b="WITH CONES" cb={C.teal} /><Clip src="THE HINGE SHAPE" from={3} zoom={2.3} fx={0.97} fy={0.35} /></>],
  [5, (t) => <><Bgv panel /><T a="CONES NEST" b="INTO RECESSES" cb={C.orange} sb={84} /><L><ConeRow x={540} y={880} t={t} /><Angle45 x={300} y={1080} r={90} k={ease(t, ch(6, 5) + 0.5)} /></L><Pill text="NO PIN · NO BRIDGE TO SAG" x={540} y={1180} anchor="center" t0={ch(6, 5) + 2} bg={C.orange} size={40} /></>],
  [7, (t) => <><Bgv /><T a="CLEARANCE" b="0.4 MM EACH SIDE" sb={78} /><L><Knuckle x={540} y={860} s={0.8} gapHi={0.7} /></L><Pill text="NOT YOUR LIDS FIT-TEST NUMBER" x={540} y={1120} anchor="center" t0={ch(8, 7) + 0.3} bg={C.orange} size={36} /></>],
  [9, (t) => <><Bgv panel /><T a="ONCE IT COOLS" b="BEND IT GENTLY" cb={C.teal} sb={80} /><L><Strands x={540} y={880} t={t} snap={inout(t, 0.8, 2)} /></L><Pill text="STILL STUCK? A LITTLE MORE CLEARANCE" x={540} y={1150} anchor="center" t0={ch(10, 9) + 0.3} bg={C.yellow} size={34} /></>],
  [11, (t) => <><Bgv /><T a="PIN OR" b="NO PIN?" cb={C.yellow} /><Clip src="CHOOSING A HINGE" from={4} zoom={1.15} fx={0.62} /><Pill text="LID HINGE: FILAMENT PIN, COMES APART" x={540} y={1150} anchor="center" t0={0.8} bg={C.blue} fg={C.ink} size={32} /><Pill text="CONE HINGE: NO PIN, NEEDS THE RIGHT GAP" x={540} y={1240} anchor="center" t0={ch(12, 11)} bg={C.teal} size={32} /></>],
  [13, (t) => <><Bgv panel /><T a="FULL VIDEO" b="ON THE CHANNEL" cb={C.yellow} /><Clip src="MAKE LINKS" from={14} zoom={1.4} tag="JOINTS · GAPS · HOW TO TEST THEM" /></>],
  [14, () => <><Bgv /><Like /></>],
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
export const PipClearShort = make(CB, CTSENT, CTWORDS, CTDURATION, 'pip/CT_voice.wav');
export const PipConeShort = make(HB, CHSENT, CHWORDS, CHDURATION, 'pip/CH_voice.wav');
