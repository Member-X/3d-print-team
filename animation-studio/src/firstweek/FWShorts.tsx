// FWShorts.tsx: the three Shorts for "Your First Week With a 3D Printer" (1080x1920).
//   FWSitesShort (4 sites)  FWChecksShort (4 checks before you print)  FWLayerShort (watch the first layer)
// Layout: title y 160-400, picture y 440-1300, word captions at y 1390. No like/subscribe ask (Shorts rule).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import * as T1 from './timeline_s1';
import * as T2 from './timeline_s2';
import * as T3 from './timeline_s3';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Label } from '../adaptive/kit';
import { Still, SliceView, LayerSlider, FirstLayer, Fingerprint, SearchBar, Rect } from './fkit';
import { Plate, Spaghetti } from '../printcost/ckit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sa?: number; sb?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sa = 90, sb = 90 }) => <><H1 text={a} center y={170} size={sa} color={ca} />{b && <H1 text={b} center y={280} size={sb} color={cb} t0={0.15} />}</>;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const PC: React.FC<{ text: string; y: number; t0?: number; bg?: string; fg?: string; size?: number }> = ({ text, y, t0 = 0.5, bg = C.yellow, fg, size = 40 }) => <Pill text={text} x={540} y={y} anchor="center" t0={t0} bg={bg} fg={fg} size={size} />;
const Note: React.FC<{ text: string; y?: number }> = ({ text, y = 1300 }) => <div style={{ position: 'absolute', left: 40, right: 40, top: y, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.sub }}>{text}</div>;
type BeatDef = [number, (t: number, s: (j: number) => number) => React.ReactNode];
const MW_PAGE: Rect = [240, 60, 1310, 760];
const SITES: [string, string, string][] = [['makerworld-home.jpg', 'MAKERWORLD', 'makerworld.com'], ['printables-home.jpg', 'PRINTABLES', 'printables.com'], ['thingiverse-home.jpg', 'THINGIVERSE', 'thingiverse.com'], ['thangs-home.jpg', 'THANGS', 'thangs.com']];
const Site: React.FC<{ i: number; t0?: number }> = ({ i, t0 = 0 }) => <><Still src={SITES[i][0]} x={40} y={460} w={1000} mw={i === 0} t0={t0} /><Label text={SITES[i][2]} x={540} y={1170} t0={t0 + 0.3} size={46} color={C.ink} /></>;
const Full: React.FC = () => <><T a="THE FULL GUIDE" b="IS ON THE CHANNEL" sb={70} /></>;

// ---------- 1. Four sites ----------
const S1: BeatDef[] = [
  [0, (t, s) => <><Bgv /><T a="JUST GOT A" b="3D PRINTER?" />{SITES.map(([f, n], i) => <React.Fragment key={f}><Still src={f} x={40 + (i % 2) * 510} y={480 + Math.floor(i / 2) * 400} w={490} mw={i === 0} t0={s(1) + 0.3 + i * 0.25} radius={12} /><Label text={n} x={285 + (i % 2) * 510} y={830 + Math.floor(i / 2) * 400} t0={s(1) + 0.5 + i * 0.25} size={34} color={C.ink} /></React.Fragment>)}</>],
  [2, (t) => <><Bgv /><T a="MAKERWORLD" b="RUN BY BAMBU LAB" cb={C.teal} sb={62} /><Site i={0} /><PC text="IN BAMBU STUDIO + BAMBU HANDY" y={1240} t0={2.4} bg={C.panel2} fg={C.ink} size={36} /></>],
  [3, (t, s) => <><Bgv /><T a="PRINTABLES" b="RUN BY PRUSA" cb={C.orange} sb={62} /><Site i={1} />{t > s(4) && <PC text="SLICE IT FOR ANY BRAND" y={1240} t0={s(4) + 1.6} bg={C.yellow} size={40} />}</>],
  [5, (t, s) => <><Bgv /><T a="THINGIVERSE" b="THE OLDEST · SINCE 2008" cb={C.blue} sb={58} /><Site i={2} />{t > s(6) && <PC text="NOW RUN BY MYMINIFACTORY" y={1240} t0={s(6) + 1.8} bg={C.panel2} fg={C.ink} size={36} />}</>],
  [7, () => <><Bgv /><T a="THANGS" b="FREE + PAID MODELS" cb={C.red} sb={62} /><Site i={3} /></>],
  [8, (t, s) => <><Bgv panel /><T a="NOT STUCK WITH" b="YOUR PRINTER'S SITE" sb={70} />{t > s(9) && <><PC text="STL → ANY SLICER" y={560} t0={s(9) + 0.6} bg={C.teal} size={56} /><PC text="3MF → MOST SLICERS" y={700} t0={s(9) + 2.2} bg={C.yellow} size={56} /><Note text="a 3MF's settings may not carry over" y={805} /></>}{t > s(10) && <><PC text="BAMBU → PRINTABLES ✓" y={940} t0={s(10) + 0.3} bg={C.panel2} fg={C.ink} size={46} /><PC text="PRUSA → MAKERWORLD ✓" y={1060} t0={s(10) + 2.4} bg={C.panel2} fg={C.ink} size={46} /></>}{t > s(11) && <PC text="JUST SLICE IT FOR YOUR PRINTER" y={1200} t0={s(11)} bg={C.orange} size={40} />}</>],
  [12, (t, s) => <><Bgv /><T a="SEARCH IN" b="PLAIN WORDS" /><SearchBar x={90} y={560} w={900} text={t < 1.9 ? 'cable clip' : 'spice rack'} k={t < 1.9 ? inout(t, 0.6, 1) : inout(t, 2.0, 1)} />{t > s(13) && <><PC text="PLENTY OF FREE MODELS" y={780} t0={s(13) + 0.3} bg={C.green} size={50} /><PC text="ON ALL FOUR SITES" y={900} t0={s(13) + 1.2} bg={C.panel2} fg={C.ink} size={44} /></>}</>],
  [14, () => <><Bgv /><Full />{SITES.map(([f, n], i) => <React.Fragment key={f}><Still src={f} x={40 + (i % 2) * 510} y={480 + Math.floor(i / 2) * 400} w={490} mw={i === 0} t0={0.1 + i * 0.1} radius={12} /><Label text={n} x={285 + (i % 2) * 510} y={830 + Math.floor(i / 2) * 400} t0={0.2 + i * 0.1} size={34} color={C.ink} /></React.Fragment>)}</>],
];

// ---------- 2. Four checks before you print ----------
const CH = ['PHOTOS', 'COMMENTS', 'LICENSE', 'PREVIEW'];
const Steps: React.FC<{ on: number; y?: number }> = ({ on, y = 1250 }) => <>{CH.map((c, i) => <Pill key={c} text={`${i + 1}`} x={330 + i * 140} y={y} anchor="center" t0={0} bg={i === on ? C.yellow : i < on ? C.green : C.panel2} fg={i <= on ? C.bg : C.ink} size={40} />)}</>;
const S2: BeatDef[] = [
  [0, (t, s) => <><Bgv /><T a="FOUND A MODEL" b="YOU WANT TO PRINT?" sb={72} />{t > s(1) && <><PC text="CHECK THESE 4 THINGS FIRST" y={520} t0={s(1)} bg={C.yellow} size={48} />{CH.map((c, i) => <Pill key={c} text={`${i + 1}. ${c}`} x={300} y={650 + i * 120} t0={s(1) + 0.3 + i * 0.2} bg={C.panel2} fg={C.ink} size={48} />)}</>}</>],
  [2, (t, s) => <><Bgv /><T a="1. REAL PHOTOS" />{t < s(4) ? <><Still src="mw-caliper-3dpmh-render.jpg" x={90} y={420} w={900} crop={[257, 148, 865, 604]} t0={0.1} />{t < s(3) + 2.5 ? <PC text="MAKERWORLD: REAL PRINT REQUIRED" y={1120} t0={s(3) + 0.3} bg={C.green} size={38} /> : <PC text="OTHER SITES: NOT ALWAYS" y={1120} t0={s(3) + 2.5} bg={C.red} fg={C.ink} size={40} />}</> : <><Still src="mw-caliper-3dpmh-review-photo.jpg" x={40} y={420} w={1000} crop={[260, 350, 860, 640]} blur={[[272, 355, 445, 395]]} t0={s(4)} /><PC text="PHOTOS FROM PEOPLE WHO PRINTED IT" y={1000} t0={s(4) + 0.4} bg={C.green} size={36} />{t > s(5) && <PC text="MAKERWORLD: IN THE REVIEWS" y={1120} t0={s(5)} bg={C.panel2} fg={C.ink} size={38} />}</>}<Note text="Vernier Caliper Ruler - Two Lengths · 3D Print Masters Hub · MakerWorld" y={1230} /></>],
  [6, (t, s) => <><Bgv /><T a="2. THE COMMENTS" />{t < s(8) + 1.4 ? <Still src="mw-cableclip-review.jpg" x={100} y={420} w={880} crop={[260, 248, 860, 800]} blur={[[272, 248, 470, 292], [536, 396, 564, 430]]} hi={[276, 300, 850, 330]} hiK={ease(t, s(7) + 1.6)} t0={0.1} /> : <Still src="mw-cableclip-license.jpg" x={40} y={520} w={1000} crop={[895, 90, 1290, 250]} hi={[912, 158, 1272, 238]} hiK={ease(t, s(8) + 2)} t0={s(8) + 1.4} />}{t > s(8) + 1.4 && <PC text="NOW THERE'S A 3 MM VERSION" y={1000} t0={s(8) + 1.6} bg={C.yellow} size={40} />}<Note text="Cable Clip Mount · RandyDandy · MakerWorld" y={1265} /></>],
  [9, (t, s) => <><Bgv /><T a="3. THE LICENSE" /><Still src="mw-cableclip-license.jpg" x={40} y={520} w={1000} crop={[895, 468, 1290, 575]} t0={0.2} />{t > s(10) && <><PC text="WHAT YOU'RE ALLOWED TO DO" y={900} t0={s(10)} bg={C.teal} size={42} /><PC text="SHARE IT?" y={1020} t0={s(10) + 2.6} bg={C.panel2} fg={C.ink} size={40} /><PC text="SHARE A CHANGED VERSION?" y={1130} t0={s(10) + 3.6} bg={C.panel2} fg={C.ink} size={40} /></>}</>],
  [11, (t, s) => { const z = lerp(0, 30, inout(t, s(12) + 0.3, s(13) + 1.5 - s(12))); return <><Bgv /><T a="4. SLICER PREVIEW" sa={84} /><L><SliceView name="supports-off" cx={470} by={1140} s={12} upTo={z} floatHi={ease(t, s(13) + 0.6)} /><LayerSlider x={900} y={560} h={560} v={z} max={30} /></L>{t > s(13) && z > 22 && <PC text="STARTS IN MIDAIR" y={480} t0={s(13) + 0.8} bg={C.red} fg={C.ink} size={48} />}{t > s(13) + 2.4 && <PC text="SEE IT HERE, NOT 4 HOURS IN" y={1220} t0={s(13) + 2.4} bg={C.yellow} size={38} />}<Note text="our own test part · real slice in Bambu Studio" y={1300} /></>; }],
  [14, (t, s) => <><Bgv panel /><T a="BEFORE YOU PRINT" sa={80} />{CH.map((c, i) => <Pill key={c} text={`✓ ${c}`} x={300} y={460 + i * 140} t0={0.2 + i * 0.6} bg={C.green} size={56} />)}{t > s(15) && <PC text="THEN HIT PRINT" y={1060} t0={s(15)} bg={C.yellow} size={60} />}</>],
  [16, () => <><Bgv /><Full />{CH.map((c, i) => <Pill key={c} text={`✓ ${c}`} x={300} y={460 + i * 140} t0={0} bg={C.green} size={56} />)}</>],
];

// ---------- 3. Watch the first layer ----------
const S3: BeatDef[] = [
  [0, (t, s) => <><Bgv /><T a="YOUR FIRST LAYER" b="TELLS YOU A LOT" sb={72} /><L><FirstLayer x={190} y={900} w={700} kind="good" k={ease(t, 0.3)} /></L>{t > s(1) && <PC text="WATCH EVERY ONE" y={1080} t0={s(1) + 1.2} bg={C.yellow} size={50} />}{t > s(1) && <PC text="ESPECIALLY IN WEEK ONE" y={1200} t0={s(1) + 2.4} bg={C.panel2} fg={C.ink} size={40} />}</>],
  [2, (t, s) => <><Bgv /><T a="THE BASE OF" b="EVERYTHING" /><L>{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={240} y={1150 - i * 50} width={600} height={44} rx={8} fill={i === 0 ? C.yellow : C.orange} opacity={t > s(3) + 1 && i > 0 ? 1 - ease(t, s(3) + 1) : ease(t, 0.2 + i * 0.1)} />)}{t > s(3) && <Spaghetti x={540} y={900} k={ease(t, s(3) + 1, 2.4)} />}</L>{t > s(3) && <PC text="NO GRIP → A TANGLE" y={460} t0={s(3) + 1.4} bg={C.red} fg={C.ink} size={48} />}</>],
  [4, (t) => <><Bgv /><T a="GOOD" ca={C.green} /><L><FirstLayer x={190} y={950} w={700} kind="good" k={ease(t, 0.2)} /></L><PC text="FLAT LINES PRESSED TOGETHER" y={1060} t0={0.8} bg={C.green} size={42} /><PC text="NO GAPS" y={1180} t0={2.6} bg={C.panel2} fg={C.ink} size={42} /><Note text="illustration" /></>],
  [5, (t) => <><Bgv /><T a="TOO HIGH" ca={C.orange} /><L><FirstLayer x={190} y={950} w={700} kind="high" k={ease(t, 0.2)} /></L><PC text="ROUND, SEPARATE STRANDS" y={1060} t0={0.6} bg={C.orange} size={42} /><Note text="illustration" /></>],
  [6, (t) => <><Bgv /><T a="TOO LOW" ca={C.red} /><L><FirstLayer x={190} y={950} w={700} kind="low" k={ease(t, 0.2)} /></L><PC text="ROUGH RIDGES · SCRAPING" y={1060} t0={0.6} bg={C.red} fg={C.ink} size={42} /><Note text="illustration" /></>],
  [7, (t, s) => <><Bgv /><T a="AUTO LEVELING" b="HELPS" sb={80} /><L><Plate x={540} y={860} s={2.2} k={ease(t, 0.3)} />{t > s(8) && <><Fingerprint x={470} y={820} s={1} k={pop(t, s(8) + 1)} /><Fingerprint x={640} y={920} s={0.8} k={pop(t, s(8) + 1.4)} /></>}</L><PC text="BUT IT DOESN'T FIX EVERYTHING" y={480} t0={1.6} bg={C.panel2} fg={C.ink} size={38} />{t > s(8) && <PC text="LINES FINE BUT WON'T STICK? DIRTY PLATE" y={1150} t0={s(8) + 0.6} bg={C.yellow} size={34} />}</>],
  [9, (t, s) => <><Bgv /><T a="FINGERPRINTS" b="= SKIN OIL" cb={C.red} /><L><Plate x={540} y={860} s={2.2} /><Fingerprint x={470} y={820} s={1} /><Fingerprint x={640} y={920} s={0.8} />{t > s(10) && [[300, 860], [780, 860]].map(([x, y], i) => <g key={i} opacity={ease(t, s(10) + 0.4)}><circle cx={x} cy={y} r={44} fill="none" stroke={C.green} strokeWidth={10} /></g>)}</L>{t > s(10) && <><PC text="HOLD IT BY THE EDGES" y={1120} t0={s(10) + 0.3} bg={C.teal} size={46} /><PC text="WASH IT NOW AND THEN" y={1230} t0={s(10) + 2.0} bg={C.panel2} fg={C.ink} size={38} /><Note text="follow your plate maker's advice" y={1310} /></>}</>],
  [11, (t, s) => <><Bgv panel /><L><g transform="translate(540 700)" opacity={ease(t, 0.2)}><rect x={-140} y={-140} width={280} height={280} rx={46} fill={C.red} /><rect x={-60} y={-60} width={120} height={120} rx={12} fill={C.ink} /></g></L><H1 text="LOOKS WRONG?" center y={940} size={90} t0={0.3} /><H1 text="STOP THE PRINT" center y={1050} size={90} color={C.yellow} t0={0.8} />{t > s(12) && <PC text="LOSE MINUTES, NOT HOURS" y={1220} t0={s(12)} bg={C.teal} size={48} />}</>],
  [13, (t) => <><Bgv /><Full /><L><FirstLayer x={190} y={950} w={700} kind="good" k={1} /></L><PC text="A GOOD FIRST LAYER" y={1060} t0={0.2} bg={C.green} size={46} /></>],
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
export const FWSitesShort = make(S1, T1, 'firstweek/voice_s1.wav');
export const FWChecksShort = make(S2, T2, 'firstweek/voice_s2.wav');
export const FWLayerShort = make(S3, T3, 'firstweek/voice_s3.wav');
export const FWS1F = Math.round(T1.DURATION * 30), FWS2F = Math.round(T2.DURATION * 30), FWS3F = Math.round(T3.DURATION * 30);
