// EP002 Shorts (1080x1920, 30 fps), editorial style (ekit), no music, light SFX.
// Scripts: E:/JaxonsHouse/03_Episodes/EP002_Driverless_Taxis/shorts/S1..S3. Timing: shorts_timeline.ts (gen_shorts.py).
// Viewer-panel fixes (D092): picture + hook question on screen from frame 0, motion in the first second,
// hypothetical label only after the hook, sources as on-screen credits (not spoken).
// Safe area: x 70..960, y 150..1560 (YouTube UI covers the bottom and right edge).
import React from 'react';
import { Sequence, Audio, staticFile, AbsoluteFill, Img } from 'remotion';
import { useT, ease, pop, inout, lerp } from '../adaptive/kit';
import { S1, S2, S3 } from './shorts_timeline';
import { useEFonts, E, EBg, ECard, ETag, EText, SERIF, SANS } from '../trumpacct/ekit';

const FPS = 30;
const IL = (n: string) => `driverless/ill/${n}.png`;
const shadow = '0 10px 30px rgba(60,40,10,0.12)';
type S = (k: number) => number;
type Beat = [number, (t: number, s: S) => React.ReactNode];

// ---------- pieces ----------
// Cropped illustration with a constant slow push-in and pan, visible at once when t0 <= 0.
const Plate: React.FC<{ id: string; x?: number; y: number; w?: number; h: number; t0?: number; pos?: string; z0?: number; z1?: number; pan?: number; dur?: number; round?: number; dim?: number; shake?: number }> =
  ({ id, x = 0, y, w = 1080, h, t0 = -1, pos = '50% 50%', z0 = 1.04, z1 = 1.16, pan = 0, dur = 12, round = 0, dim = 0, shake }) => {
  const t = useT(); const k = t0 <= 0 ? 1 : ease(t, t0, 0.5); const p = Math.min(1, Math.max(0, t / dur));
  const j = shake !== undefined && t > shake && t < shake + 0.35 ? Math.sin((t - shake) * 90) * 9 * (1 - (t - shake) / 0.35) : 0;
  return <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', borderRadius: round, opacity: k }}>
    <Img src={staticFile(IL(id))} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, scale: `${lerp(z0, z1, p)}`, translate: `${pan * p + j}px ${j * 0.4}px` }} />
    {dim > 0 && <div style={{ position: 'absolute', inset: 0, background: E.ink, opacity: dim }} />}
  </div>;
};

// Big hook headline on an ink band; visible on frame 0.
const Hook: React.FC<{ lines: string[]; y?: number; at?: number[]; accent?: number }> = ({ lines, y = 150, at = [], accent = -1 }) => { const t = useT();
  return <div style={{ position: 'absolute', left: 50, top: y, width: 980, background: E.ink, borderRadius: 26, padding: '30px 40px', boxShadow: shadow }}>
    {lines.map((l, i) => { const a = at[i] ?? -1; const k = a <= 0 ? 1 : pop(t, a);
      return <div key={i} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 84, lineHeight: 1.08, color: i === accent ? E.mustard : E.paper, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 2) }}>{l}</div>; })}
  </div>; };

const Credit: React.FC<{ text: string; t0?: number; y?: number }> = ({ text, t0 = 0, y = 1490 }) => { const t = useT();
  return <div style={{ position: 'absolute', left: 70, top: y, width: 880, opacity: ease(t, t0, 0.4), fontFamily: SANS, fontWeight: 800, fontSize: 28, color: E.ink,
    background: 'rgba(255,253,248,0.92)', borderRadius: 12, padding: '10px 18px', boxSizing: 'border-box' }}>{text}</div>; };

// Plain robotaxi side view (cream body, roof sensor, empty cabin), no logos.
const Robo: React.FC<{ x: number; y: number; w?: number; o?: number }> = ({ x, y, w = 300, o = 1 }) =>
  <svg viewBox="0 0 300 140" style={{ position: 'absolute', left: x, top: y, width: w, opacity: o }}>
    <ellipse cx="150" cy="128" rx="132" ry="9" fill="rgba(0,0,0,0.18)" />
    <rect x="132" y="6" width="36" height="16" rx="8" fill={E.paper2} stroke={E.ink} strokeWidth="4" />
    <path d="M30 96 Q34 64 70 58 L104 28 Q114 20 128 20 L198 20 Q214 20 224 30 L252 58 Q284 64 286 96 Z" fill={E.card} stroke={E.ink} strokeWidth="5" />
    <path d="M110 34 L146 34 L146 58 L86 58 Z M154 34 L196 34 Q206 34 212 42 L226 58 L154 58 Z" fill={E.blue} opacity="0.55" stroke={E.ink} strokeWidth="3" />
    <rect x="24" y="90" width="266" height="20" rx="8" fill={E.card} stroke={E.ink} strokeWidth="5" />
    <circle cx="84" cy="110" r="22" fill={E.ink} /><circle cx="84" cy="110" r="9" fill={E.grey} />
    <circle cx="232" cy="110" r="22" fill={E.ink} /><circle cx="232" cy="110" r="9" fill={E.grey} />
  </svg>;

const Cone: React.FC<{ x: number; y: number; t0: number; s?: number }> = ({ x, y, t0, s = 1 }) => { const t = useT(); const k = pop(t, t0);
  return k <= 0 ? null : <svg viewBox="0 0 60 80" style={{ position: 'absolute', left: x, top: y, width: 60 * s, scale: `${k}`, transformOrigin: 'bottom center' }}>
    <path d="M24 6 L36 6 L52 70 L8 70 Z" fill="#e8743b" stroke={E.ink} strokeWidth="3" /><path d="M18 34 L42 34 L45 46 L15 46 Z" fill={E.card} /><rect x="2" y="68" width="56" height="10" rx="3" fill={E.ink} /></svg>; };

// Numbered help chip.
const Chip: React.FC<{ n: string; text: string; x: number; y: number; t0: number; color: string; w?: number; on?: boolean }> = ({ n, text, x, y, t0, color, w = 920, on = true }) => { const t = useT(); const k = pop(t, t0);
  return k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, display: 'flex', alignItems: 'center', gap: 22, background: E.card, borderRadius: 20, padding: '18px 24px', boxShadow: shadow, scale: `${k}`, transformOrigin: 'left center', opacity: on ? 1 : 0.45, boxSizing: 'border-box' }}>
    <div style={{ width: 70, height: 70, borderRadius: 35, background: color, color: E.card, fontFamily: SANS, fontWeight: 900, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{n}</div>
    <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 50, color: E.ink, lineHeight: 1.1 }}>{text}</div></div>; };

// Big signed number with an arrow.
const Big: React.FC<{ x: number; y: number; w: number; t0: number; value: string; label: string; color: string; up?: boolean }> = ({ x, y, w, t0, value, label, color, up }) => { const t = useT(); const k = pop(t, t0);
  return k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, width: w, background: E.card, borderRadius: 26, boxShadow: shadow, padding: '30px 20px', textAlign: 'center', scale: `${k}`, borderTop: `14px solid ${color}`, boxSizing: 'border-box' }}>
    {up !== undefined && <svg viewBox="0 0 40 40" style={{ width: 90, height: 90, rotate: up ? '0deg' : '180deg' }}><path d="M20 4 L36 24 L26 24 L26 36 L14 36 L14 24 L4 24 Z" fill={color} /></svg>}
    <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 112, color, lineHeight: 1 }}>{value}</div>
    <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 38, color: E.ink, marginTop: 12 }}>{label}</div></div>; };

const Sfx: React.FC<{ at: number; name: string; vol?: number }> = ({ at, name, vol = 0.32 }) =>
  <Sequence from={Math.max(0, Math.round(at * FPS))} durationInFrames={60}><Audio src={staticFile(`driverless/sfx/${name}.wav`)} volume={vol} /></Sequence>;

// End card: the question big, optional choices, then the full-video tag.
const Ending: React.FC<{ q: string; t1: number; plate: string; choices?: [string, string][] }> = ({ q, t1, plate, choices = [] }) => { const t = useT();
  return <>
    <EBg />
    <Plate id={plate} y={0} h={1920} dim={0.55} z0={1.1} z1={1.2} />
    <div style={{ position: 'absolute', left: 60, width: 960, top: 230, padding: '46px 44px', background: E.card, borderRadius: 30, boxShadow: shadow, fontFamily: SERIF, fontWeight: 700, fontSize: 76, lineHeight: 1.12, color: E.ink, scale: `${pop(t, 0.05)}` }}>{q}</div>
    {choices.map(([n, c], i) => <Chip key={c} n={n} text={c} x={80} y={760 + i * 140} t0={0.5 + i * 0.35} color={[E.blue, E.green, E.coral][i % 3]} />)}
    <ETag text="FULL VIDEO ON THE CHANNEL" x={540} y={choices.length ? 1230 : 900} t0={t1} bg={E.mustard} fg={E.ink} size={50} anchor="center" />
  </>; };

// ---------------- S1: who helps when it gets stuck ----------------
const B1: Beat[] = [
  [0, (t, s) => <><EBg />
    <Plate id="R11" y={0} h={1920} pos="50% 50%" z0={1.0} z1={1.22} dur={8} shake={s(1) + 1.6} />
    <Hook lines={['Your robotaxi just stopped.', 'Who helps?']} at={[-1, s(2)]} accent={1} />
    <ETag text="EXAMPLE" x={70} y={1430} t0={s(1)} bg={E.card} fg={E.ink} size={30} />
    <Chip n="1" text="Remote advice for the car" x={80} y={560} t0={s(3) + 0.1} color={E.blue} />
    <Chip n="2" text="Rider Support for you" x={80} y={700} t0={s(3) + 0.5} color={E.green} />
    <Chip n="3" text="A roadside crew" x={80} y={840} t0={s(3) + 0.9} color={E.coral} />
    <Credit text="Waymo's three kinds of help · Waymo help pages, Dec 2026" t0={s(3) + 0.4} /></>],
  [4, (t, s) => { const fly = inout(t, 1.0, 1.2); const back = inout(t, s(5) + 3.2, 1.2);
    return <><EBg />
    <Chip n="1" text="Remote advice" x={80} y={170} t0={-1} color={E.blue} />
    <Robo x={50} y={470} w={470} />
    {/* remote agent's screen: camera tiles only */}
    <div style={{ position: 'absolute', left: 550, top: 360, width: 470, height: 400, background: E.ink, borderRadius: 22, padding: 18, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, boxSizing: 'border-box', scale: `${pop(t, 0.3)}` }}>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ background: i === 1 ? '#3b5a66' : '#2c4954', borderRadius: 10, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '35%', background: '#4b6670' }} />
        {i === 1 && ease(t, 1.8, 0.3) > 0 && <svg viewBox="0 0 60 40" style={{ position: 'absolute', inset: 0 }}><path d="M14 34 L20 14 L26 34 Z M34 34 L40 14 L46 34 Z" fill="#e8743b" /></svg>}
      </div>)}</div>
    <EText text="Remote agent's view: outside cameras" x={550} y={780} t0={0.6} size={32} w={470} />
    {/* question bubble car -> screen, suggestion arrow back */}
    <div style={{ position: 'absolute', left: lerp(300, 700, fly), top: lerp(470, 330, fly), opacity: fly > 0 && fly < 1 ? 1 : 0, width: 90, height: 90, borderRadius: 45, background: E.mustard, fontFamily: SERIF, fontWeight: 700, fontSize: 64, color: E.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>?</div>
    {back > 0 && <svg viewBox="0 0 400 120" style={{ position: 'absolute', left: 240, top: 860, width: 600 }}><path d={`M380 20 Q200 ${lerp(20, 110, back)} ${lerp(380, 30, back)} 40`} fill="none" stroke={E.blue} strokeWidth="9" strokeDasharray="20 12" strokeLinecap="round" /></svg>}
    <ETag text="ADVICE ONLY" x={540} y={1010} t0={s(5) + 4.2} bg={E.blue} fg={E.card} size={48} anchor="center" />
    <ECard x={80} y={1130} w={920} t0={s(6)} title="The car still drives itself" lines={['It can even turn the advice down']} color={E.blue} size={56} />
    <Credit text="Waymo, 'Advice, not control' · remote assistance" t0={0.4} /></>; }],
  [7, (t, s) => <><EBg />
    <Plate id="R12" y={150} h={760} pos="50% 50%" t0={-1} z0={1.05} z1={1.15} round={0} />
    <Chip n="2" text="Rider Support: app or screen" x={80} y={950} t0={-1} color={E.green} />
    <Chip n="3" text="Roadside crew comes out" x={80} y={1090} t0={s(8)} color={E.coral} />
    {t > s(8) + 4 && <div style={{ position: 'absolute', left: 80, top: 1240, width: 920, display: 'flex', gap: 20, alignItems: 'center', background: E.ink, borderRadius: 20, padding: '20px 26px', boxSizing: 'border-box', scale: `${pop(t, s(8) + 4)}` }}>
      <svg viewBox="0 0 60 60" style={{ width: 80, height: 80, flexShrink: 0 }}><circle cx="30" cy="30" r="26" fill={E.card} /><path d={`M30 30 L30 10`} stroke={E.ink} strokeWidth="5" strokeLinecap="round" style={{ transformOrigin: '30px 30px', rotate: `${(t * 120) % 360}deg` }} /><path d="M30 30 L42 36" stroke={E.ink} strokeWidth="5" strokeLinecap="round" /></svg>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 48, color: E.paper }}>"Within a few minutes"</div></div>}
    <ETag text="NO INDEPENDENT AVERAGE FOUND" x={80} y={1390} t0={s(9)} bg={E.red} fg={E.card} size={36} />
    <Credit text="Waymo help page, Dec 2026 · Waymo's own estimate" t0={s(8) + 4.4} y={1480} /></>],
  [10, (t, s) => { const out = ease(t, 0.6, 2.4);
    return <><EBg tone="ink" />
    <svg viewBox="0 0 1080 700" style={{ position: 'absolute', left: 0, top: 380, width: 1080 }}>
      {Array.from({ length: 9 }, (_, b) => { const x = b * 120 + 10, h = 260 + ((b * 97) % 260);
        return <g key={b}><rect x={x} y={700 - h} width={104} height={h} fill="#16303a" />
          {Array.from({ length: 12 }, (_, i) => { const r = Math.floor(i / 3), c = i % 3; const off = ((b * 7 + i * 3) % 10) / 10 < out;
            return 700 - h + 24 + r * 48 < 690 ? <rect key={i} x={x + 14 + c * 30} y={700 - h + 24 + r * 48} width={18} height={26} fill={off ? '#22404b' : E.mustard} /> : null; })}</g>; })}
    </svg>
    <ETag text="SAN FRANCISCO BLACKOUT" x={70} y={170} t0={-1} bg={E.mustard} fg={E.ink} size={44} />
    <EText text="December 20, 2025" x={74} y={270} t0={-1} size={40} color={E.paper} />
    <ECard x={80} y={1100} w={920} t0={4.0} title="Requests for help surged" color={E.coral} size={58} />
    <ECard x={80} y={1290} w={920} t0={6.4} title="Replies slowed" color={E.coral} size={58} />
    <Credit text="Waymo filing to California regulators, Jan 30, 2026" t0={1} y={1480} /></>; }],
  [11, (t, s) => <Ending q="Stuck at the cones: who would you want to hear from first?" t1={s(12)} plate="R11" choices={[['1', 'Remote advice'], ['2', 'Rider Support'], ['3', 'Roadside crew']]} />],
];
const FX1: [number, string][] = [[0, 'whoosh'], [3.6, 'tick'], [5.63, 'pop'], [6.7, 'blip'], [7.1, 'blip'], [7.5, 'blip'], [8.56, 'swish'], [22.1, 'swish'], [26.9, 'blip'], [38.9, 'whoosh'], [47.2, 'swish'], [51.7, 'ding']];

// ---------------- S2: driver jobs and pay ----------------
const B2: Beat[] = [
  [0, (t, s) => { const drive = inout(t, 0.0, 2.6);
    return <><EBg />
    <Plate id="R24" y={0} h={1920} pos="22% 50%" z0={1.0} z1={1.08} dur={4} />
    <Robo x={lerp(1100, -500, drive)} y={1180} w={520} />
    <Hook lines={['Will robotaxis cost drivers', 'their jobs?']} y={150} at={[-1, -1]} accent={1} />
    <ETag text="EXAMPLE" x={70} y={1430} t0={2.4} bg={E.card} fg={E.ink} size={30} /></>; }],
  [1, (t, s) => <><EBg />
    <Plate id="R22" y={150} h={900} pos="50% 40%" t0={-1} z0={1.05} z1={1.18} />
    <ETag text="PROTECT JOBS" x={110} y={260} t0={0.3} bg={E.coral} fg={E.card} size={54} />
    <ETag text="TRANSPARENCY" x={520} y={380} t0={0.8} bg={E.mustard} fg={E.ink} size={48} />
    <ECard x={80} y={1090} w={920} t0={-1} title="Uber and Lyft drivers rallied" lines={['San Francisco · March 2, 2026 · with other workers']} color={E.coral} size={56} />
    <ETag text="WAYMOS OFF THE ROAD UNTIL SAFETY CONCERNS ARE DEALT WITH" x={80} y={1290} t0={s(2)} bg={E.ink} fg={E.paper} size={25} />
    <ETag text="JOB PROTECTIONS" x={80} y={1370} t0={s(2) + 3.6} bg={E.coral} fg={E.card} size={36} />
    <Credit text="As described by SEIU Local 1021, March 3, 2026" t0={0.4} /></>],
  [3, (t, s) => <><EBg />
    <Plate id="R23" y={150} h={760} pos="50% 50%" t0={-1} z0={1.0} z1={1.12} />
    <ECard x={80} y={950} w={920} t0={-1} title="Waymo points to jobs its fleet creates" color={E.teal} size={54} />
    <ETag text="MECHANICS" x={80} y={1160} t0={2.2} bg={E.teal} fg={E.card} size={46} />
    <ETag text="CHARGING ELECTRICIANS" x={80} y={1270} t0={3.0} bg={E.teal} fg={E.card} size={46} />
    <Credit text="Waymo letter to Sen. Markey, Feb 17, 2026" t0={0.4} /></>],
  [4, (t, s) => <><EBg />
    <ETag text="ON PAY" x={70} y={170} t0={-1} bg={E.mustard} fg={E.ink} size={44} />
    <EText text="San Francisco area Uber and Lyft drivers · late 2024 vs late 2025" x={74} y={270} t0={-1} size={38} color={E.ink} w={900} />
    <Big x={80} y={470} w={440} t0={s(5) + 2.0} value="+5.7%" label="per quarter" color={E.green} up />
    <Big x={560} y={470} w={440} t0={s(5) + 5.2} value="−1.7%" label="per hour" color={E.coral} up={false} />
    <ECard x={80} y={980} w={920} t0={0.8} title="Median pay before expenses" lines={['tips left out']} color={E.mustard} size={54} />
    <ETag text="WHY? THE DATA CAN'T SAY" x={540} y={1240} t0={s(6)} bg={E.ink} fg={E.paper} size={46} anchor="center" />
    <Credit text="Gridwise 2026 AV Impact Report · Q4 2024 vs Q4 2025 · Waymo's effect unknown" t0={0.6} /></>],
  [7, (t, s) => { const k = ease(t, 1.2, 1.6);
    return <><EBg />
    <ETag text="NATIONWIDE" x={70} y={170} t0={-1} bg={E.blue} fg={E.card} size={44} />
    <EText text="U.S. taxi and ride-hailing driver jobs" x={74} y={270} t0={-1} size={42} color={E.ink} w={900} />
    <div style={{ position: 'absolute', left: 110, top: 420, width: 860, height: 620, display: 'flex', alignItems: 'flex-end', gap: 90, justifyContent: 'center' }}>
      {[['2025', 1.0, E.grey], ['2035 (projected)', 1.12, E.blue]].map(([l, v, c], i) => <div key={i} style={{ width: 300, textAlign: 'center' }}>
        <div style={{ height: 480 * (v as number) * (i === 0 ? ease(t, 0.3, 0.8) : k), background: c as string, borderRadius: '18px 18px 0 0' }} />
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 36, color: E.ink, marginTop: 14 }}>{l as string}</div></div>)}
    </div>
    <ETag text="+12%" x={700} y={340} t0={2.6} bg={E.blue} fg={E.card} size={70} />
    <ETag text="DOESN'T SAY WHAT ROBOTAXIS WILL CHANGE" x={540} y={1200} t0={s(8)} bg={E.ink} fg={E.paper} size={34} anchor="center" />
    <Credit text="Bureau of Labor Statistics projection, 2025 to 2035 · Occupational Outlook Handbook, Oct 29, 2026" t0={0.6} /></>; }],
  [9, (t, s) => <Ending q="If you drove for a living, would this worry you?" t1={s(10)} plate="R24" />],
];
const FX2: [number, string][] = [[0, 'carpass'], [3.8, 'swish'], [4.1, 'pop'], [4.6, 'pop'], [13.9, 'swish'], [16.1, 'blip'], [16.9, 'blip'], [19.2, 'swish'], [28.9, 'counter'], [32.1, 'counter'], [34.3, 'pop'], [36.3, 'swish'], [38.9, 'pop'], [48.6, 'swish'], [52.4, 'ding']];

// ---------------- S3: someone else's driveway ----------------
const B3: Beat[] = [
  [0, (t, s) => {
    return <><EBg />
    <Plate id="R13" y={0} h={1920} pos="50% 55%" z0={1.32} z1={1.45} dur={10} />
    {Array.from({ length: 12 }, (_, i) => { const k = ease(t, 0.15 + i * 0.28, 0.7); const row = i % 3, col = Math.floor(i / 3);
      return <Robo key={i} x={lerp(1100, 60 + col * 235 + row * 40, k)} y={1060 + row * 115} w={240} o={k > 0 ? 1 : 0} />; })}
    <Hook lines={['20 to 30 robotaxis.', 'One house. 2 AM.']} at={[-1, -1]} accent={1} />
    <ETag text="A RESIDENT'S ESTIMATE" x={70} y={480} t0={s(1)} bg={E.card} fg={E.ink} size={34} />
    <Credit text="WSVN 7News, Miami-Dade, Dec 7, 2026 · illustrated reconstruction" t0={s(1)} /></>; }],
  [2, (t, s) => <><EBg />
    <Plate id="R13" y={0} h={1920} pos="50% 50%" z0={1.25} z1={1.35} dim={0.25} />
    <svg viewBox="0 0 300 560" style={{ position: 'absolute', left: 330, top: 420, width: 420, scale: `${pop(t, 0.1)}` }}>
      <rect x="10" y="10" width="280" height="540" rx="40" fill={E.ink} /><rect x="28" y="60" width="244" height="440" rx="12" fill={E.paper} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={44} y={90 + i * 50} width={212} height={8} rx={4} fill={E.line} />)}
      <path d="M150 200 C110 200 96 232 96 252 C96 292 150 340 150 340 C150 340 204 292 204 252 C204 232 190 200 150 200 Z" fill={E.coral} /><circle cx="150" cy="252" r="20" fill={E.card} />
    </svg>
    <ETag text="PICKUP SPOT: HER ADDRESS" x={540} y={1260} t0={0.6} bg={E.coral} fg={E.card} size={46} anchor="center" /></>],
  [3, (t, s) => <><EBg />
    <Plate id="R14" y={150} h={900} pos="50% 50%" t0={-1} z0={1.05} z1={1.18} />
    <ETag text="BLOCKED DRIVEWAY" x={80} y={190} t0={0.2} bg={E.red} fg={E.card} size={46} />
    <ECard x={80} y={1090} w={920} t0={s(4)} title="Support couldn't move the cars right then" lines={['Said her address would come off the list']} color={E.coral} size={52} />
    <ETag text="I COULDN'T CONFIRM THAT HAPPENED" x={80} y={1340} t0={s(5)} bg={E.ink} fg={E.paper} size={36} />
    <Credit text="As reported by WSVN 7News, Dec 7, 2026" t0={s(4)} /></>],
  [6, (t, s) => { const m = inout(t, s(7), 1.4);
    return <><EBg />
    <ETag text="WHY HER STREET?" x={70} y={170} t0={-1} bg={E.mustard} fg={E.ink} size={44} />
    <svg viewBox="0 0 900 900" style={{ position: 'absolute', left: 90, top: 290, width: 900 }}>
      <rect width="900" height="900" rx="30" fill={E.paper2} />
      {[150, 450, 750].map((y) => <rect key={y} x="0" y={y - 30} width="900" height="60" fill={E.card} />)}
      {[200, 650].map((x) => <rect key={x} x={x - 30} y="0" width="60" height="900" fill={E.card} />)}
      <rect x="340" y="40" width="240" height="200" rx="18" fill={E.blue} opacity="0.85" />
      <text x="460" y="150" textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize="34" fill={E.card}>EVENT</text>
      {ease(t, 1.2, 0.3) > 0 && <g opacity={ease(t, 1.2, 0.3)}><path d="M410 300 L510 400 M510 300 L410 400" stroke={E.red} strokeWidth="22" strokeLinecap="round" /></g>}
      <rect x="730" y="560" width="120" height="120" rx="12" fill={E.coral} />
      <g transform={`translate(${lerp(460, 790, m)} ${lerp(330, 560, m)})`}><path d="M0 -70 C-30 -70 -42 -46 -42 -30 C-42 0 0 30 0 30 C0 30 42 0 42 -30 C42 -46 30 -70 0 -70 Z" fill={E.mustard} stroke={E.ink} strokeWidth="5" /><circle cx="0" cy="-32" r="14" fill={E.ink} /></g>
    </svg>
    <ETag text="CARS COULDN'T REACH THE VENUE" x={90} y={1210} t0={1.4} bg={E.red} fg={E.card} size={36} />
    <ETag text="SENT TO THE NEAREST PICKUP SPOT" x={90} y={1300} t0={s(7)} bg={E.ink} fg={E.paper} size={36} />
    <ETag text="WAYMO APOLOGIZED" x={90} y={1390} t0={s(7) + 2.6} bg={E.green} fg={E.card} size={36} />
    <Credit text="Waymo's account, via WSVN 7News, Dec 7, 2026 · Art Basel event" t0={0.6} y={1490} /></>; }],
  [8, (t, s) => <><EBg />
    <ETag text="ONE RIDER'S CHOICE" x={70} y={170} t0={-1} bg={E.mustard} fg={E.ink} size={44} />
    <Big x={80} y={330} w={440} t0={0.3} value="$5" label="driverless taxi" color={E.green} />
    <Big x={560} y={330} w={440} t0={1.5} value="$50" label="Uber" color={E.coral} />
    <ETag text="ONE RIDER, ONE NIGHT" x={540} y={900} t0={s(9)} bg={E.ink} fg={E.paper} size={50} anchor="center" />
    <Credit text="One rider's account, WSVN 7News, Dec 7, 2026" t0={0.6} /></>],
  [10, (t, s) => <Ending q="How should pickup spots work for riders and neighbors?" t1={s(11)} plate="R14" />],
];
const FX3: [number, string][] = [[0, 'carpass'], [0.4, 'whoosh'], [4.43, 'pop'], [9.0, 'pop'], [12.7, 'swish'], [13.0, 'phonebuzz'], [15.9, 'blip'], [22.5, 'pop'], [24.5, 'swish'], [25.7, 'blip'], [29.7, 'whoosh'], [34.1, 'counter'], [38.9, 'pop'], [41.1, 'swish'], [44.3, 'ding']];

// ---------- assembly ----------
const BeatView: React.FC<{ b: number; render: Beat[1]; SENT: [number, number][] }> = ({ b, render, SENT }) => { const t = useT(); const s: S = (k) => SENT[k][0] - SENT[b][0] + 0.1; return <>{render(t, s)}</>; };
const frames = (SENT: [number, number][]) => Math.round((SENT[SENT.length - 1][1] + 1.2) * FPS);
export const DS1_FRAMES = frames(S1), DS2_FRAMES = frames(S2), DS3_FRAMES = frames(S3);

const ShortBase: React.FC<{ B: Beat[]; SENT: [number, number][]; voice: string; fx: [number, string][] }> = ({ B, SENT, voice, fx }) => { useEFonts();
  const total = frames(SENT); const st = B.map(([b]) => (b === 0 ? 0 : Math.round((SENT[b][0] - 0.1) * FPS)));
  return <AbsoluteFill style={{ background: E.paper }}>
    {B.map(([b, render], k) => <Sequence key={b} from={st[k]} durationInFrames={(k < B.length - 1 ? st[k + 1] : total) - st[k]}><BeatView b={b} render={render} SENT={SENT} /></Sequence>)}
    <Audio src={staticFile(`driverless/${voice}.wav`)} />
    {fx.map(([a, n], i) => <Sfx key={i} at={a} name={n} />)}
  </AbsoluteFill>; };

export const DriverlessShort1: React.FC = () => <ShortBase B={B1} SENT={S1} voice="short1" fx={FX1} />;
export const DriverlessShort2: React.FC = () => <ShortBase B={B2} SENT={S2} voice="short2" fx={FX2} />;
export const DriverlessShort3: React.FC = () => <ShortBase B={B3} SENT={S3} voice="short3" fx={FX3} />;

// Covers (1080x1920 stills) for TikTok and the YouTube Short frame.
const COVERS = [
  { big: 'Your robotaxi just stopped. Who helps?', ill: 'R11' },
  { big: 'Who gets the next fare?', ill: 'R24' },
  { big: 'Whose pickup spot?', ill: 'R14' },
];
export const DriverlessShortCover: React.FC<{ n: number }> = ({ n }) => { useEFonts(); const c = COVERS[n - 1];
  return <AbsoluteFill><EBg /><Plate id={c.ill} y={0} h={1920} z0={1.1} z1={1.1} />
    <div style={{ position: 'absolute', left: 50, top: 200, width: 980, background: E.ink, borderRadius: 30, padding: '40px 44px', fontFamily: SERIF, fontWeight: 700, fontSize: 118, lineHeight: 1.04, color: E.paper }}>{c.big}</div>
  </AbsoluteFill>; };
