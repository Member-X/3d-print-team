// FilamentShort.tsx — vertical Short (1080x1920) for "Pick Your Filament by the Job".
// Layout: title near the top (y 180-420), picture in the middle (y 500-1230), word captions at y 1330, bottom clear for app buttons.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { SSENT, SWORDS, SDURATION } from './shortTimeline';
import { C, useT, ease, pop, lerp, H1, Pill, Check, Cross } from '../adaptive/kit';
import { TX } from '../veterans/vkit';
import { FC, Spool, Thermo, Sun, Car, Mount, Tire, Bracket } from './fkit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90 }) => <><H1 text={a} center y={190} size={90} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const d = (a: number, b: number) => SSENT[a][0] - SSENT[b][0];

type BeatDef = [number, (t: number) => React.ReactNode];
const B: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="IN A PARKED CAR" b="IT DROOPS" cb={C.orange} /><L><Mount x={480} y={900} droop={ease(t, 0.8, 2.4)} k={pop(t, 0.2)} /><Thermo x={900} y={640} h={380} level={ease(t, 0.6, 2.6) * 0.9} marks={[]} /></L></>],
  [1, (t) => <><Bgv panel /><T a="WHICH FILAMENT?" b="PICK BY THE JOB" /><L>{[['PLA', FC.pla], ['PETG', FC.petg], ['ASA', FC.asa], ['TPU', FC.tpu]].map(([n, c], i) => <Spool key={n} x={270 + (i % 2) * 540} y={720 + Math.floor(i / 2) * 330} r={110} color={c} label={n} k={pop(t, 0.3 + i * 0.35)} />)}</L></>],
  [2, (t) => <><Bgv /><T a="PLA" ca={C.teal} b="DESK + SHELF + DISPLAY" cb={C.ink} sb={64} /><L><Spool x={540} y={860} r={190} color={FC.pla} k={pop(t, 0.3)} /></L><Pill text="DESK TOYS · ORNAMENTS · DISPLAY" x={540} y={1180} anchor="center" t0={1.4} bg={C.teal} size={40} /></>],
  [3, (t) => <><Bgv panel /><T a="PLA SOFTENS AROUND" b="140°F / 60°C" cb={C.yellow} /><L><Thermo x={540} y={520} h={560} level={ease(t, 0.5, 2) * 0.56} marks={[{ v: 0.56, label: '140°F / 60°C', color: C.yellow }]} /></L></>],
  [4, (t) => <><Bgv /><T a="CARS GET" b="EXTREMELY HOT" cb={C.red} /><L><Sun x={800} y={640} r={60} t={t} k={pop(t, 0.4)} /><Car x={470} y={960} s={1.5} hot={ease(t, 0.5, 1.2)} /></L></>],
  [5, (t) => <><Bgv panel /><T a="IN A CAR:" b="START WITH ASA" cb={C.orange} /><L><Spool x={540} y={860} r={170} color={FC.asa} label="ASA" k={pop(t, 0.3)} /></L><Pill text="CHECK HEAT RATING + LOAD" x={540} y={1190} anchor="center" t0={2.4} bg={C.yellow} size={42} /></>],
  [6, (t) => <><Bgv /><T a="OUTDOORS:" b="ASA TOO" cb={C.orange} /><L><Sun x={780} y={640} r={60} t={t} /><Spool x={420} y={900} r={160} color={FC.asa} label="ASA" k={pop(t, 0.3)} /></L></>],
  [7, (t) => <><Bgv panel /><T a="IN THE COLD" b="PLA: LITTLE GIVE" cb={C.blue} sb={76} /><L>{Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={80 + i * 70} cy={(t * 90 + i * 151) % 640 + 480} r={7 + (i % 3) * 3} fill={C.ink} opacity={0.8} />)}<rect x={380} y={900} width={320} height={56} rx={14} fill={FC.pla} /><path d="M 540 890 l 20 30 l -26 20 l 24 30" stroke={C.bg} strokeWidth={8} fill="none" opacity={ease(t, 2.6, 0.2)} /></L><Pill text="ILLUSTRATION ONLY" x={540} y={1150} anchor="center" t0={1.0} bg={C.panel2} fg={C.ink} size={36} /></>],
  [8, (t) => <><Bgv /><T a="TEST IT IN" b="THE FREEZER" cb={C.blue} /><L><rect x={330} y={560} width={420} height={560} rx={24} fill={C.panel2} stroke={C.blue} strokeWidth={8} /><Bracket x={540} y={920} s={1.3} color={FC.petg} /></L></>],
  [9, (t) => <><Bgv panel /><T a="PETG" ca={C.blue} b="TOUGHER THAN PLA" cb={C.ink} sb={72} /><L><g transform={`rotate(${Math.sin(t * 2.5) * 4} 380 900)`}><rect x={380} y={880} width={360} height={52} rx={16} fill={FC.petg} /></g><Check x={860} y={910} s={1.4} k={pop(t, 1.4)} /></L></>],
  [10, (t) => <><Bgv /><T a="TPU" ca={C.yellow} b="SQUISH + BEND" cb={C.ink} /><L><Tire x={540} y={900} r={110} squish={Math.sin(t * 5) * 0.5 + 0.5} /></L></>],
  [11, (t) => <><Bgv panel /><T a="PLA + PETG" b="NO ENCLOSURE NEEDED" cb={C.green} sb={66} /><L><Spool x={340} y={860} r={130} color={FC.pla} label="PLA" k={pop(t, 0.3)} /><Spool x={740} y={860} r={130} color={FC.petg} label="PETG" k={pop(t, 0.7)} /></L><Pill text="VENTILATION STILL MATTERS" x={540} y={1180} anchor="center" t0={2.4} bg={C.green} size={42} /></>],
  [12, (t) => <><Bgv /><T a="ABS · ASA · NYLON" b="CHECK FIRST" cb={C.orange} sb={80} /><Pill text="YOUR PRINTER'S REQUIREMENTS" x={540} y={620} anchor="center" t0={0.6} bg={C.orange} size={44} /><Pill text="YOUR VENTILATION" x={540} y={760} anchor="center" t0={3.0} bg={C.red} fg={C.ink} size={48} /></>],
  [13, (t) => <><Bgv panel /><T a="FULL VIDEO:" />{['THE CHEAT SHEET', 'A FREEZER TEST', 'THE TWO SPOOLS I\'D KEEP'].map((s, i) => <Pill key={s} text={s} x={540} y={620 + i * 150} anchor="center" t0={0.6 + i * 1.5} bg={[C.orange, C.blue, C.yellow][i]} fg={i === 1 ? C.ink : C.bg} size={46} />)}</>],
  [14, (t) => <><Bgv panel /><H1 text="ON MY" center y={420} size={130} /><H1 text="CHANNEL" center y={570} size={130} color={C.yellow} t0={0.2} /><Pill text="LIKE" x={240} y={900} anchor="center" t0={d(15, 14) + 0.2} bg={C.yellow} size={50} /><Pill text="SHARE" x={540} y={900} anchor="center" t0={d(15, 14) + 0.9} bg={C.teal} size={50} /><Pill text="SUBSCRIBE" x={850} y={900} anchor="center" t0={d(15, 14) + 1.6} bg={C.orange} size={50} /></>],
];

// word groups: up to 3 words and about 20 characters, so long words never run off the screen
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

export const FilamentShort: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((SSENT[i][0] - 0.1) * fps)));
  const end = Math.round(SDURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat render={render} /></Sequence>)}
      <Captions />
      {withAudio && <Audio src={staticFile('filament/short_voice.wav')} />}
    </AbsoluteFill>
  );
};
