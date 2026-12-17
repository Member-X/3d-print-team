// InfillShort.tsx — vertical Short (1080x1920) "Which Infill Pattern Is Strongest?".
// Layout: title y 180-420, picture y 500-1230, word captions at y 1330, bottom clear for app buttons.
// Pattern pictures are REAL Bambu Studio toolpaths (ikit.tsx / slices.json).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { SSENT, SWORDS, SDURATION } from './shortTimeline';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Check, Cross, QMark } from '../adaptive/kit';
import { TX } from '../veterans/vkit';
import { P, Slice, Stack, LAYERS, Arrow, Weight, Planter, PhoneCase, Figurine, ShelfBracket, Strap } from './ikit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number; sa?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90, sa = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const Tag: React.FC = () => <div style={{ position: 'absolute', left: 0, right: 0, top: 1250, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 26, color: C.sub }}>REAL SLICES · BAMBU STUDIO · 20%</div>;
const d = (a: number, b: number) => SSENT[a][0] - SSENT[b][0];
const scrub = (t: number, a = 0, speed = 10) => Math.min(45, Math.max(0, (t - a) * speed));

type BeatDef = [number, (t: number) => React.ReactNode];
const B: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="STRONGEST" b="INFILL PATTERN?" /><L><Slice p="gyroid" x={300} y={760} size={330} k={pop(t, 0.2)} /><Slice p="cubic" x={780} y={760} size={330} k={pop(t, 0.5)} /><Slice p="triangles" x={540} y={1110} size={240} k={pop(t, 0.8)} /><QMark x={540} y={760} s={0.6} k={pop(t, 1.2)} /></L><Tag /></>],
  [2, (t) => <><Bgv panel /><T a="EACH ONE" b="CAN WIN" /><L>{(['gyroid', 'cubic', 'triangles'] as P[]).map((p, i) => <g key={p}><Slice p={p} x={200 + i * 340} y={780} size={240} label /><Check x={200 + i * 340} y={620} s={0.7} k={pop(t, 0.3 + i * 0.25)} /></g>)}</L><Pill text="STRONGER AT WHAT?" x={540} y={1100} anchor="center" t0={d(3, 2) + 0.2} bg={C.yellow} size={50} /></>],
  [4, (t) => <><Bgv /><T a="SQUEEZED?" b="COLUMNS" cb={C.teal} /><L><Planter x={540} y={1000} s={1.15} k={pop(t, 0.2)} /><Arrow x1={440} y1={480} x2={440} y2={600} k={ease(t, 0.8)} /><Arrow x1={640} y1={480} x2={640} y2={600} k={ease(t, 1.0)} /></L><Pill text="PRINTED UPRIGHT" x={540} y={1170} anchor="center" t0={2.4} bg={C.panel2} fg={C.ink} size={40} /></>],
  [5, (t) => <><Bgv panel /><T a="TRIANGLES + GRID" b="STACK STRAIGHT UP" cb={C.teal} sb={70} sa={80} /><L><Stack p="triangles" x={290} y={1010} size={270} layers={LAYERS(6)} gap={62} k={ease(t, 0.1, 1)} /><Stack p="grid" x={790} y={1010} size={270} layers={LAYERS(6)} gap={62} k={ease(t, 0.4, 1)} /></L><Pill text="GRID 20 MIN · HONEYCOMB 30 MIN" x={540} y={1130} anchor="center" t0={1.6} bg={C.yellow} size={36} /><div style={{ position: 'absolute', left: 0, right: 0, top: 1215, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 24, color: C.sub, opacity: ease(t, 2) }}>BAMBU STUDIO ESTIMATE · SAME TEST BLOCK</div><div style={{ position: 'absolute', left: 0, right: 0, top: 1250, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 24, color: C.orange, opacity: ease(t, 2.4) }}>CROSSINGS CAN CATCH THE NOZZLE</div></>],
  [6, (t) => <><Bgv /><T a="PUSHED FROM" b="ALL SIDES?" cb={C.orange} /><L><Slice p="gyroid" x={300} y={790} size={330} k={pop(t, 0.3)} label /><Slice p="cubic" x={780} y={790} size={330} k={pop(t, 0.6)} label /></L><Tag /></>],
  [7, (t) => <><Bgv panel /><T a="SHIFTS EVERY LAYER" sa={80} b="BRACED 3 WAYS" cb={C.orange} sb={80} /><L><Slice p="gyroid" x={540} y={800} size={460} layer={scrub(t, 0.2, 10)} /><Arrow x1={60} y1={800} x2={260} y2={800} k={ease(t, 1.6)} color={C.orange} /><Arrow x1={1020} y1={800} x2={820} y2={800} k={ease(t, 1.9)} color={C.orange} /><Arrow x1={540} y1={460} x2={540} y2={540} k={ease(t, 2.2)} color={C.orange} /></L><Tag /></>],
  [8, (t) => <><Bgv /><T a="PULLED ONE WAY?" b="LIKE A STRAP" cb={C.yellow} sa={84} /><L><Strap x={540} y={800} s={0.95} t={t} k={pop(t, 0.3)} /></L><Pill text="PRINTED FLAT" x={540} y={1000} anchor="center" t0={1.0} bg={C.panel2} fg={C.ink} size={40} /></>],
  [9, (t) => <><Bgv panel /><T a="A LINE IS STRONGEST" sa={76} b="ALONG ITS LENGTH" cb={C.teal} sb={76} /><L><rect x={240} y={780} width={600} height={50} rx={25} fill={C.teal} /><Arrow x1={220} y1={805} x2={60} y2={805} k={ease(t, 0.5)} /><Arrow x1={860} y1={805} x2={1020} y2={805} k={ease(t, 0.5)} /><Check x={540} y={980} s={1} k={pop(t, 1.0)} /></L></>],
  [10, (t) => <><Bgv /><T a="ALIGNED" b="RECTILINEAR" cb={C.teal} /><L><Stack p="alignedrectilinear" x={540} y={1060} size={420} layers={[10, 11, 12, 13, 14]} gap={70} k={ease(t, 0.2, 1)} /></L><Pill text="PRUSASLICER · BAMBU STUDIO · ORCA" x={540} y={1150} anchor="center" t0={1.0} bg={C.teal} size={34} /><Tag /></>],
  [11, (t) => <><Bgv panel /><T a="POINT THE LINES" b="ALONG THE PULL" cb={C.yellow} /><L><Slice p="alignedrectilinear" x={540} y={820} size={440} rot={lerp(45, 0, inout(t, 0.2, 1))} /><Arrow x1={260} y1={1120} x2={820} y2={1120} k={ease(t, 0.8)} /></L></>],
  [12, (t) => <><Bgv /><T a="SOFT TPU?" b="CONCENTRIC / GYROID" cb={C.yellow} sb={70} /><L><PhoneCase x={300} y={800} s={1} squish={Math.max(0, Math.sin(t * 3))} k={pop(t, 0.2)} /><Slice p="concentric" x={780} y={800} size={340} color={C.yellow} k={pop(t, 0.6)} /></L><Tag /></>],
  [13, (t) => <><Bgv panel /><T a="FIGURINE?" b="LIGHTNING" cb={C.blue} /><L><Figurine x={290} y={1000} s={1} color={C.blue} k={pop(t, 0.2)} /><Slice p="lightning" x={760} y={800} size={340} layer={scrub(t, 0.4, 12)} k={pop(t, 0.3)} /></L><Pill text="SAVES FILAMENT · LIGHT DUTY" x={540} y={1150} anchor="center" t0={1.6} bg={C.blue} fg={C.ink} size={38} /><Tag /></>],
  [14, (t) => <><Bgv /><T a="ONE CATCH" ca={C.orange} /></>],
  [15, (t) => <><Bgv panel /><T a="IT BENDS?" b="WALLS FIRST" cb={C.teal} /><L><ShelfBracket x={320} y={900} s={0.95} bend={inout(t, 0.6, 1.2)} /><Arrow x1={640} y1={540} x2={640} y2={680} k={ease(t, 0.4)} color={C.orange} /></L><Pill text="ORIENTATION + WALLS" x={540} y={1150} anchor="center" t0={2.0} bg={C.teal} size={44} /></>],
  [16, (t) => <><Bgv /><T a="NO PATTERN FIXES" sa={80} b="THE LAYER BOND" cb={C.red} sb={80} /><L>{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={240} y={1060 - i * 66 - (i >= 4 ? inout(t, 0.6, 0.9) * 80 : 0)} width={600} height={58} rx={8} fill={C.teal} transform={i >= 4 ? `rotate(${-inout(t, 0.6, 0.9) * 6} 240 ${1060 - i * 66})` : undefined} />)}</L></>],
  [17, (t) => <><Bgv panel /><T a="INFILL %" b="OFTEN MATTERS MORE" cb={C.yellow} sb={72} /><L><rect x={190} y={790} width={700} height={14} rx={7} fill={C.dim} /><rect x={190} y={790} width={700 * (0.2 + inout(t, 0.4, 1.6) * 0.5)} height={14} rx={7} fill={C.orange} /><circle cx={190 + 700 * (0.2 + inout(t, 0.4, 1.6) * 0.5)} cy={797} r={30} fill={C.ink} /><TX x={540} y={940} size={64} fill={C.ink}>{`${Math.round((0.2 + inout(t, 0.4, 1.6) * 0.5) * 60)}%`}</TX></L><Pill text="IN A LOT OF TESTS" x={540} y={1100} anchor="center" t0={0.6} bg={C.panel2} fg={C.ink} size={40} /></>],
  [18, (t) => <><Bgv panel /><T a="FULL VIDEO" b="ON THE CHANNEL" cb={C.yellow} /><L>{(['grid', 'triangles', 'honeycomb', 'cubic', 'gyroid', 'concentric'] as P[]).map((p, i) => <Slice key={p} p={p} x={230 + (i % 3) * 310} y={720 + Math.floor(i / 3) * 310} size={220} k={pop(t, 0.2 + i * 0.12)} sw={2} />)}</L><Pill text="+ THE SHELF BRACKET PICK" x={540} y={1180} anchor="center" t0={2.0} bg={C.yellow} size={40} /></>],
  [19, (t) => <><Bgv /><H1 text="LIKE · SHARE" center y={420} size={110} /><H1 text="SUBSCRIBE" center y={560} size={110} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.2} bg={C.yellow} size={56} /><Pill text="SHARE" x={540} y={960} anchor="center" t0={0.6} bg={C.teal} size={56} /><Pill text="SUBSCRIBE" x={540} y={1100} anchor="center" t0={1.0} bg={C.orange} size={56} /></>],
];

const GROUPS: number[][] = (() => { const g: number[][] = []; let cur: number[] = [], chars = 0; SWORDS.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; })();
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const i = SWORDS.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = GROUPS.find((g) => g.includes(i)) ?? [i];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>
      {group.map((k) => <span key={k} style={{ color: k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{SWORDS[k][0]}</span>)}
    </div>
  );
};
const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const InfillShort: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((SSENT[i][0] - 0.1) * fps)));
  const end = Math.round(SDURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={render} /></Sequence>)}
      <Captions />
      {withAudio && <Audio src={staticFile('infill/short_voice.wav')} />}
    </AbsoluteFill>
  );
};
