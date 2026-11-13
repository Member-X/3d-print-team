// VeteransShort.tsx — vertical Short (1080x1920) for "Veterans Day vs Memorial Day: Which Is Which?".
// Layout: title near the top (y 180-420), picture in the middle (y 500-1230), word captions at y 1330, bottom clear for app buttons.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { SSENT, SWORDS, SDURATION } from './shortTimeline';
import { C, useT, ease, pop, H1, Pill, Check } from '../adaptive/kit';
import { Cal, ClockAt, TX } from './vkit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90 }) => <><H1 text={a} center y={190} size={90} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const Three = (t: number) => (
  <L>
    <Cal x={190} y={880} w={290} top="NOV" big="11" color={C.orange} k={pop(t, 0.2)} />
    <Cal x={540} y={880} w={290} top="MAY" big="MON" color={C.teal} k={pop(t, 0.45)} bigSize={90} />
    <Cal x={890} y={880} w={290} top="MAY" big="SAT" color={C.blue} k={pop(t, 0.7)} bigSize={90} />
  </L>
);
const d = (a: number, b: number) => SSENT[a][0] - SSENT[b][0];

type BeatDef = [number, (t: number) => React.ReactNode];
const B: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="U.S. MILITARY DAYS" b="WHICH IS WHICH?" sb={84} />{Three(t)}</>],
  [2, (t) => <><Bgv /><T a="VETERANS DAY" ca={C.orange} b="NOVEMBER 11" cb={C.ink} /><L><Cal x={540} y={900} w={520} top="NOVEMBER" big="11" color={C.orange} k={pop(t, 0.2)} /></L><Pill text="EVERYONE WHO SERVED" x={540} y={1220} anchor="center" t0={d(3, 2)} bg={C.orange} size={46} /></>],
  [4, (t) => <><Bgv panel /><T a="MEMORIAL DAY" ca={C.teal} b="LAST MONDAY IN MAY" cb={C.ink} sb={70} /><L><Cal x={540} y={900} w={520} top="MAY" big="MON" color={C.teal} k={pop(t, 0.2)} bigSize={170} /></L><Pill text="DIED WHILE SERVING" x={540} y={1220} anchor="center" t0={d(5, 4)} bg={C.teal} size={46} /></>],
  [6, (t) => <><Bgv /><T a="ARMED FORCES DAY" ca={C.blue} b="THIRD SATURDAY IN MAY" cb={C.ink} sb={62} /><L><Cal x={540} y={900} w={520} top="MAY" big="SAT" color={C.blue} k={pop(t, 0.2)} bigSize={170} /></L><Pill text="SERVING RIGHT NOW" x={540} y={1220} anchor="center" t0={d(7, 6)} bg={C.blue} fg={C.ink} size={46} /></>],
  [8, (t) => <><Bgv panel /><T a="IT BEGAN AS" b="ARMISTICE DAY" cb={C.orange} /><L><ClockAt x={540} y={880} r={230} h={11} m={0} k={pop(t, 0.3)} /></L><Pill text="11 A.M. · NOV 11, 1918" x={540} y={1200} anchor="center" t0={d(9, 8)} bg={C.yellow} size={46} /></>],
  [10, (t) => <><Bgv /><T a="1954" b="RENAMED VETERANS DAY" cb={C.orange} sb={64} /><L><TX x={540} y={760} size={110} fill={C.red} k={1 - ease(t, 0.8, 0.5)}>ARMISTICE DAY</TX><TX x={540} y={940} size={120} fill={C.orange} k={pop(t, 1.0, 0.6)}>VETERANS DAY</TX></L></>],
  [11, (t) => <><Bgv panel /><T a="THEN IT MOVED" b="1971" /><L><Cal x={300} y={900} w={330} top="NOV" big="11" color={C.dim} k={pop(t, 0.3)} /><path d="M 490 900 L 620 900" stroke={C.yellow} strokeWidth={10} strokeDasharray="16 12" /><polygon points="620,872 668,900 620,928" fill={C.yellow} /><Cal x={790} y={900} w={330} top="OCT" big="MON" color={C.orange} k={pop(t, 1.6)} bigSize={100} /></L><Pill text="LAW PASSED IN 1968" x={540} y={1230} anchor="center" t0={0.8} bg={C.panel2} fg={C.ink} size={44} /></>],
  [12, (t) => <><Bgv /><T a="PEOPLE PUSHED BACK" sb={80} b="THE DATE MATTERED" cb={C.orange} /><L><Cal x={540} y={920} w={460} top="NOVEMBER" big="11" color={C.orange} k={pop(t, 0.5)} /></L></>],
  [13, (t) => <><Bgv panel /><T a="BACK TO NOV 11" b="SIGNED 1975 · BACK 1978" cb={C.ink} sb={54} /><L><Cal x={540} y={900} w={500} top="NOVEMBER" big="11" color={C.orange} k={pop(t, 0.3)} /><Check x={820} y={650} s={1.4} k={pop(t, 2.0)} /></L></>],
  [14, (t) => <><Bgv /><T a="FULL VIDEO:" />{['WHERE EACH DAY CAME FROM', 'WHO COUNTS AS A VETERAN', 'REMEMBRANCE DAY ABROAD'].map((s, i) => <Pill key={s} text={s} x={540} y={620 + i * 150} anchor="center" t0={0.6 + i * 1.7} bg={[C.orange, C.teal, C.yellow][i]} size={44} />)}</>],
  [15, (t) => <><Bgv panel /><H1 text="ON MY" center y={420} size={130} /><H1 text="CHANNEL" center y={570} size={130} color={C.yellow} t0={0.2} /><Pill text="LIKE" x={240} y={900} anchor="center" t0={d(16, 15) + 0.2} bg={C.yellow} size={50} /><Pill text="SHARE" x={540} y={900} anchor="center" t0={d(16, 15) + 0.9} bg={C.teal} size={50} /><Pill text="SUBSCRIBE" x={850} y={900} anchor="center" t0={d(16, 15) + 1.6} bg={C.orange} size={50} /></>],
];

const Captions: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const i = SWORDS.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const g0 = Math.floor(i / 3) * 3; const group = SWORDS.slice(g0, g0 + 3);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>
      {group.map(([w], k) => <span key={k} style={{ color: g0 + k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{w}</span>)}
    </div>
  );
};
const Beat: React.FC<{ render: (t: number) => React.ReactNode }> = ({ render }) => { const t = useT(); return <AbsoluteFill>{render(t)}</AbsoluteFill>; };

export const VeteransShort: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((SSENT[i][0] - 0.1) * fps)));
  const end = Math.round(SDURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={render} /></Sequence>)}
      <Captions />
      {withAudio && <Audio src={staticFile('veterans/short_voice.wav')} />}
    </AbsoluteFill>
  );
};
