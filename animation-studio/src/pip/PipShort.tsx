// PipShort.tsx — vertical Short (1080x1920) "Why Print-in-Place Joints Don't Weld Shut".
// Layout: title y 180-420, picture y 500-1230, word captions at y 1330. Layerling clips come from the Long's footage (16:9, cropped).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, OffthreadVideo, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { SSENT, SWORDS, SDURATION } from './shortTimeline';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Check } from '../adaptive/kit';
import { TX } from '../veterans/vkit';
import { Arrow } from '../infill/ikit';
import { Knuckle, Angle45, ElephantFoot, Strands, PART } from './pkit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number; sa?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90, sa = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const d = (a: number, b: number) => SSENT[a][0] - SSENT[b][0];
/** A Layerling clip from the Long, cropped to the middle (zoom 1.5 → 1080x608 window shows the centre). */
const Clip: React.FC<{ src: string; from?: number; y?: number; zoom?: number; tag?: string; fx?: number; fy?: number }> = ({ src, from = 0, y = 560, zoom = 1.6, tag, fx = 0.5, fy = 0.5 }) => (
  <>
    <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: 700, overflow: 'hidden' }}>
      <OffthreadVideo src={staticFile(`pip/${src}.mp4`)} muted trimBefore={Math.round(from * 30)} style={{ position: 'absolute', width: 1920 * zoom * 0.5625, height: 1080 * zoom * 0.5625, left: (1080 - 1920 * zoom * 0.5625) * fx, top: (700 - 1080 * zoom * 0.5625) * fy }} />
    </div>
    {tag && <div style={{ position: 'absolute', left: 0, right: 0, top: y + 710, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.sub }}>{tag}</div>}
  </>
);

type BeatDef = [number, (t: number) => React.ReactNode];
const B: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="WHY DOESN'T" b="IT WELD SHUT?" sb={96} /><Clip src="OUTRO" from={2} tag="LAYERLING PREVIEW" /></>],
  [2, (t) => <><Bgv panel /><T a="TRICK 1" b="A GAP" /><L><Knuckle x={540} y={900} s={1.05} gapHi={0.5 + 0.5 * Math.sin(t * 4)} /></L><Pill text="A FEW TENTHS OF A MM, EACH SIDE" x={540} y={1170} anchor="center" t0={1.2} bg={C.yellow} size={36} /></>],
  [4, (t) => <><Bgv /><T a="LAYERLING STARTS" sa={76} b="AT 0.4 MM" /><Clip src="CLEARANCE AND SWING" from={1} zoom={2.6} fx={0.97} fy={0.42} /></>],
  [5, (t) => <><Bgv panel /><T a="TRICK 2" b="THE SHAPE" cb={C.orange} /><L><Knuckle x={540} y={900} s={1.05} layers={inout(t, d(7, 5) - 0.5, 4)} /><Angle45 x={940} y={900} r={90} k={ease(t, d(6, 5) + 1)} /></L><Pill text="EACH LAYER RESTS AT LEAST HALFWAY ON THE ONE BELOW" x={540} y={1180} anchor="center" t0={d(7, 5) + 0.3} bg={C.orange} size={28} /></>],
  [8, (t) => <><Bgv /><T a="AND IT'S" b="TRAPPED" /><Clip src="SEE THE JOINT" from={8} zoom={1.8} tag="LAYERLING SECTION VIEW" /></>],
  [9, (t) => <><Bgv panel /><T a="TRICK 3" b="PRINT IT RIGHT" cb={C.teal} sb={84} />{['COOLING FAN ON', 'FLAT', 'SUPPORTS OFF', 'BRIM OFF'].map((s, i) => <Pill key={s} text={`✓  ${s}`} x={540} y={500 + i * 105} anchor="center" t0={[d(10, 9), d(11, 9), d(11, 9) + 1, d(11, 9) + 1.6][i] + 0.2} bg={C.teal} size={46} />)}<L><ElephantFoot x={540} y={1240} spread={inout(t, d(11, 9) + 3.2, 1.2)} k={ease(t, d(11, 9) + 2.8)} /></L></>],
  [12, (t) => <><Bgv /><T a="A FEW" b="THIN STRANDS" /><L><Strands x={540} y={900} t={t} snap={inout(t, d(13, 12), 2)} /></L><Pill text="IF IT WON'T MOVE, DON'T FORCE IT" x={540} y={1150} anchor="center" t0={d(14, 12)} bg={C.red} fg={C.ink} size={40} /><Pill text="SMALL PARTS: KEEP AWAY FROM SMALL KIDS AND PETS" x={540} y={1240} anchor="center" t0={0.5} bg={C.panel2} fg={C.ink} size={26} /></>],
  [15, (t) => <><Bgv panel /><T a="FULL VIDEO:" b="BUILD THEM FREE" cb={C.yellow} sb={84} /><Clip src={t < 2.2 ? 'MAKE LINKS' : t < 4 ? 'FOLD SETTINGS' : 'THE HINGE SHAPE'} from={t < 2.2 ? 14 : t < 4 ? 12 : 16} zoom={1.4} tag="IN LAYERLING · IN YOUR BROWSER" /></>],
  [16, (t) => <><Bgv /><H1 text="LIKE · SHARE" center y={420} size={110} /><H1 text="SUBSCRIBE" center y={560} size={110} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.2} bg={C.yellow} size={56} /><Pill text="SHARE" x={540} y={960} anchor="center" t0={0.6} bg={C.teal} size={56} /><Pill text="SUBSCRIBE" x={540} y={1100} anchor="center" t0={1.0} bg={C.orange} size={56} /></>],
];

const GROUPS: number[][] = (() => { const g: number[][] = []; let cur: number[] = [], chars = 0; SWORDS.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; })();
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const i = SWORDS.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = GROUPS.find((g) => g.includes(i)) ?? [i];
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>{group.map((k) => <span key={k} style={{ color: k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{SWORDS[k][0]}</span>)}</div>;
};
const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const PipShort: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((SSENT[i][0] - 0.1) * fps)));
  const end = Math.round(SDURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([, r], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={r} /></Sequence>)}
      <Captions />
      {withAudio && <Audio src={staticFile('pip/short_voice.wav')} />}
    </AbsoluteFill>
  );
};
