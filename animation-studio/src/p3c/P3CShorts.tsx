// P3CShorts.tsx: the three Shorts for the P3C Long (1080x1920), motion graphics with word captions.
//   P3CLoadShort "The Bambu P3C Doesn't Load Filament by Itself"  P3CSwapShort "How the Bambu P3C Changes Colors in 6 Seconds"  P3CSpaceShort "Check Your Shelf Before Buying a Bambu P3C"
// Layout: title y 180-420, picture y 480-1260, word captions at y 1330.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { S1SENT, S1WORDS, S1DURATION, S2SENT, S2WORDS, S2DURATION, S3SENT, S3WORDS, S3DURATION } from './shortTimeline';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Check, Cross, Clock, Nozzle, Tower } from '../adaptive/kit';
import { Rack, Tool, Printer, Spool, Photo, FeedTube, TOOL_COLORS } from './pkit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number; sa?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90, sa = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
const L: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;
const PC: React.FC<{ text: string; y?: number; t0?: number; bg?: string; fg?: string; size?: number }> = ({ text, y = 1210, t0 = 0.5, bg = C.yellow, fg, size = 40 }) => <Pill text={text} x={540} y={y} anchor="center" t0={t0} bg={bg} fg={fg} size={size} />;
const Like: React.FC = () => <><H1 text="LIKE · SHARE" center y={420} size={110} /><H1 text="SUBSCRIBE" center y={560} size={110} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.2} bg={C.yellow} size={56} /><Pill text="SHARE" x={540} y={960} anchor="center" t0={0.6} bg={C.teal} size={56} /><Pill text="SUBSCRIBE" x={540} y={1100} anchor="center" t0={1.0} bg={C.orange} size={56} /></>;
const Full: React.FC = () => <><T a="10 THINGS" b="FULL VIDEO" /><L><Printer x={540} by={1220} s={0.8} /></L></>;
const Src: React.FC<{ text: string }> = ({ text }) => <div style={{ position: 'absolute', left: 0, right: 0, top: 1270, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 26, color: C.sub }}>{text}</div>;
type BeatDef = [number, (t: number) => React.ReactNode];

// small swap animation for vertical frames: 5 tools on a rack, head picks one up
const SwapV: React.FC<{ t: number }> = ({ t }) => {
  const seq = [0, 3, 1, 4, 2]; const per = 2.4; const step = Math.floor(t / per); const p = (t % per) / per;
  const to = seq[(step + 1) % 5], from = seq[step % 5]; const rx = (i: number) => 160 + i * 190;
  const hx = p < 0.5 ? lerp(540, rx(to), inout(p, 0, 0.5)) : lerp(rx(to), 540, inout(p, 0.5, 0.5)); const holding = p < 0.5 ? from : to;
  return <L><rect x={60} y={620} width={960} height={170} rx={20} fill={C.panel2} />{[0, 1, 2, 3, 4].map((i) => i !== holding ? <Tool key={i} x={rx(i)} y={710} s={1.2} color={TOOL_COLORS[i]} /> : <rect key={i} x={rx(i) - 40} y={640} width={80} height={130} rx={12} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="8 8" />)}<rect x={60} y={1000} width={960} height={16} rx={8} fill="#56627f" /><g transform={`translate(${hx} 960)`}><rect x={-90} y={-30} width={180} height={70} rx={16} fill="#4b5675" /><Tool x={0} y={-60} s={1.2} color={TOOL_COLORS[holding]} /></g></L>;
};

// ---------- 1. Doesn't load filament by itself ----------
const a1 = (a: number, b: number) => S1SENT[a][0] - S1SENT[b][0];
const S1: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="P3C: COLORS IN" b="AS LITTLE AS 6 S" /><SwapV t={t} /></>],
  [1, (t) => <><Bgv panel /><T a="BUT YOU LOAD IT" b="BY HAND" cb={C.red} /><L><g transform="translate(-40 260) scale(0.6)"><FeedTube k={inout(t, 0.3, 3)} t={t} /></g></L></>],
  [2, (t) => <><Bgv /><T a="NO LOADING" b="MOTOR IN THE AMS" cb={C.red} sb={78} /><L><Spool x={540} y={860} r={220} color={C.orange} /><Cross x={760} y={660} s={1.6} k={pop(t, 0.6)} /></L></>],
  [3, (t) => <><Bgv panel /><T a="LOADING" b="ONE SPOOL" cb={C.teal} /><PC text="1  START ON THE SCREEN" y={520} t0={0.2} bg={C.panel2} fg={C.ink} /><PC text="2  PUSH IT DOWN THE TUBE" y={660} t0={1.6} bg={C.panel2} fg={C.ink} /><PC text="3  WAIT FOR IT TO HEAT" y={800} t0={a1(4, 3)} bg={C.panel2} fg={C.ink} /><PC text="4  PUSH UNTIL IT GRABS" y={940} t0={a1(4, 3) + 1.8} bg={C.teal} /></>],
  [5, (t) => <><Bgv /><T a="UNLOADING:" b="ALSO BY HAND" cb={C.orange} /><L><Spool x={300} y={860} r={150} color={C.orange} spin={t * 60} /><path d={`M 450 860 L ${lerp(450, 1000, inout(t, a1(6, 5), 2))} 860`} stroke={C.orange} strokeWidth={14} strokeLinecap="round" /></L>{t > a1(6, 5) && <PC text="AFTER IT CUTS · ≈ HALF A METER" y={1100} t0={a1(6, 5) + 1} bg={C.yellow} size={38} />}</>],
  [7, (t) => <><Bgv panel /><T a="WHO FEEDS" b="ITSELF?" />{[['ORIGINAL AMS', 1], ['AMS LITE', 1], ['AMS 2 PRO', 1], ['AMS 3P', 0]].map(([n, ok], i) => <div key={n as string} style={{ position: 'absolute', left: 160, top: 560 + i * 150, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 70, color: ok ? C.ink : C.red, opacity: ease(t, 0.3 + i * 0.6) }}>{n}</div>)}<L>{[0, 1, 2].map((i) => <Check key={i} x={900} y={600 + i * 150} s={0.9} k={pop(t, 0.5 + i * 0.6)} />)}<Cross x={900} y={600 + 3 * 150} s={0.9} k={pop(t, 2.3)} /></L></>],
  [8, (t) => <><Bgv /><T a="ALL 7 SPOOLS" b="≈ 5 MINUTES" cb={C.orange} /><L><Clock x={540} y={800} r={220} t={t} speed={2} /></L><PC text="STANDING NEXT TO IT" y={1080} t0={1.5} bg={C.orange} /><Src text="CNC KITCHEN" />{t > a1(9, 8) && <PC text="NO OFFICIAL AUTO-FEED ADD-ON" y={1180} t0={a1(9, 8)} bg={C.red} fg={C.ink} size={36} />}</>],
  [10, (t) => <><Bgv panel /><T a="CHANGE COLORS" b="A LOT?" cb={C.red} /><L>{TOOL_COLORS.map((c, i) => <Spool key={i} x={150 + (i % 4) * 260} y={700 + Math.floor(i / 4) * 280} r={100} color={c} k={pop(t, 0.2 + i * 0.12)} />)}</L><PC text="THINK BEFORE YOU BUY" y={1220} t0={1.2} bg={C.yellow} /></>],
  [11, () => <><Bgv /><Full /></>],
  [12, () => <><Bgv /><Like /></>],
];

// ---------- 2. Colors in 6 seconds ----------
const a2 = (a: number, b: number) => S2SENT[a][0] - S2SENT[b][0];
const S2: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="COLOR CHANGES IN" b="AS LITTLE AS 6 S" /><SwapV t={t} />{t > 3 && <PC text="FAR LESS WASTE PER CHANGE" y={1150} t0={3} bg={C.green} />}</>],
  [1, (t) => <><Bgv panel /><T a="A TOOL" b="CHANGER" cb={C.teal} /><L><g transform="translate(110 860) scale(0.95)"><Rack x={0} y={0} filled={Math.min(5, Math.floor(ease(t, a2(2, 1), 2.5) * 5.99))} /></g></L>{t > a2(2, 1) && <PC text="7 SLOTS · BASIC COMBO: 5 TOOLS" y={1120} t0={a2(2, 1) + 1} bg={C.yellow} size={38} />}</>],
  [3, (t) => <><Bgv /><T a="EACH TOOL:" b="OWN HOT END" cb={C.teal} /><L>{[0, 1, 2].map((i) => <Tool key={i} x={260 + i * 280} y={820} s={2.2} color={TOOL_COLORS[i]} glow={ease(t, 1 + i * 0.4)} />)}</L><PC text="LOADED COLORS WAIT IN THEIR OWN NOZZLE" y={1120} t0={2} bg={C.green} size={32} /></>],
  [4, (t) => <><Bgv panel /><T a="PARK ONE," b="GRAB THE NEXT" cb={C.yellow} /><SwapV t={t} /><PC text="NEXT TOOL HEATS WHILE THIS ONE PRINTS" y={1120} t0={2} bg={C.orange} size={32} /></>],
  [5, (t) => <><Bgv /><T a="HOW FAST?" /><L><Clock x={540} y={720} r={180} t={t} speed={4} /></L><PC text="BAMBU: AS LITTLE AS 6 S" y={980} t0={0.3} bg={C.teal} size={44} />{t > a2(6, 5) && <PC text="CNC KITCHEN: 6–7 S" y={1120} t0={a2(6, 5)} bg={C.yellow} size={44} />}</>],
  [7, (t) => <><Bgv panel /><T a="ONE NOZZLE:" b="PURGE EVERY CHANGE" cb={C.red} sb={72} /><L><Nozzle x={540} y={760} s={1.6} />{Array.from({ length: 7 }).map((_, i) => <circle key={i} cx={540 + Math.sin(i * 1.7) * 40} cy={940 + ((t * 140 + i * 50) % 300)} r={24} fill={i % 2 ? C.red : '#888'} />)}</L></>],
  [8, (t) => <><Bgv /><T a="P3C: A SMALL" b="PRIME TOWER" cb={C.teal} /><L><Tower x={540} by={1080} h={lerp(0, 460, inout(t, 0.3, 2))} /></L><PC text="≈ 50 G PER 1,000 CHANGES" y={1140} t0={a2(8, 8) + 2.5} bg={C.yellow} size={40} /><Src text="CNC KITCHEN ESTIMATE" /></>],
  [9, (t) => <><Bgv panel /><T a="THE CATCH?" b="LOADING" cb={C.red} /><L><g transform="translate(-40 260) scale(0.6)"><FeedTube k={inout(t, 0.3, 2.5)} t={t} /></g></L><PC text="IN THE FULL VIDEO" y={1150} t0={a2(10, 9)} bg={C.yellow} /></>],
  [11, () => <><Bgv /><Like /></>],
];

// ---------- 3. Check your shelf ----------
const a3 = (a: number, b: number) => S3SENT[a][0] - S3SENT[b][0];
const S3: BeatDef[] = [
  [0, (t) => <><Bgv /><T a="WILL IT" b="FIT?" cb={C.yellow} sb={130} /><L><Printer x={540} by={1230} s={0.8} k={ease(t, 0.2)} /><rect x={140} y={460} width={800} height={26} rx={8} fill="#8a6a45" opacity={ease(t, 0.8)} /></L>{t > a3(1, 0) && <PC text="MORE HEADROOM THAN YOU'D THINK" y={1270} t0={a3(1, 0)} bg={C.orange} size={36} />}</>],
  [2, (t) => <><Bgv panel /><T a="256 × 256 × 260" b="SAME AREA AS A P2S" cb={C.teal} sa={84} sb={66} /><L><g opacity={ease(t, 0.3)}><polygon points="340,900 540,800 740,900 540,1000" fill={C.panel2} /><polygon points="340,900 540,1000 540,700 340,600" fill={C.blue} opacity={0.35} /><polygon points="740,900 540,1000 540,700 740,600" fill={C.blue} opacity={0.5} /><polygon points="340,600 540,500 740,600 540,700" fill={C.blue} opacity={0.25} /></g></L><PC text="+ 4 MM TALLER" y={1120} t0={2.5} bg={C.yellow} /></>],
  [3, (t) => <><Bgv /><T a="BUT THE AMS 3P" b="SITS ON TOP" cb={C.orange} sb={80} /><L><Printer x={420} by={1240} s={0.72} k={ease(t, 0.2)} /><line x1={760} x2={760} y1={1240} y2={lerp(1240, 1240 - 860 * 0.72, inout(t, a3(4, 3), 1.2))} stroke={C.yellow} strokeWidth={8} /><line x1={880} x2={880} y1={1240} y2={lerp(1240, 1240 - 1110 * 0.72, inout(t, a3(5, 3), 1.2))} stroke={C.orange} strokeWidth={8} strokeDasharray="16 10" /></L>{t > a3(4, 3) && <PC text="≈ 94 CM / 37 IN TALL" y={440} t0={a3(4, 3)} bg={C.yellow} size={38} />}{t > a3(5, 3) && <PC text="LEAVE ≈ 4 FT / 1.21 M" y={1290} t0={a3(5, 3)} bg={C.orange} size={38} />}</>],
  [6, (t) => <><Bgv panel /><T a="26.5 KG" b="≈ 58 LB" cb={C.teal} sa={120} sb={110} /><PC text="BEFORE YOU ADD SPOOLS" y={700} t0={1.4} bg={C.panel2} fg={C.ink} size={44} /><L><rect x={240} y={880} width={600} height={30} rx={10} fill="#8a6a45" opacity={ease(t, 0.5)} /><path d="M 540 860 L 540 800" stroke={C.red} strokeWidth={10} opacity={ease(t, 1)} /></L><Src text="BAMBU: ALSO LEAVE ROOM AT THE FRONT, SIDES AND BACK" /></>],
  [7, (t) => <><Bgv /><T a="SPOOL SIZE" b="LIMITS" cb={C.yellow} /><L><Spool x={540} y={850} r={230} color={C.teal} k={pop(t, 0.3)} /></L><PC text="197–202 MM ACROSS" y={1140} t0={0.8} bg={C.teal} size={40} /><PC text="50–68 MM WIDE" y={1250} t0={1.6} bg={C.teal} size={40} /></>],
  [8, (t) => <><Bgv panel /><T a="CHECK THE SIZE," b="NOT THE WEIGHT" cb={C.orange} sb={80} /><L><Spool x={330} y={830} r={170} color={C.teal} /><Spool x={790} y={830} r={230} color={C.dim} k={pop(t, a3(9, 8))} /></L>{t > a3(9, 8) && <PC text="BIGGER → EXTERNAL HOLDER" y={1140} t0={a3(9, 8)} bg={C.orange} />}</>],
  [10, () => <><Bgv /><Full /></>],
  [12, () => <><Bgv /><Like /></>],
];

const groups = (W: [string, number, number][]) => { const g: number[][] = []; let cur: number[] = [], chars = 0; W.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; };
const Captions: React.FC<{ W: [string, number, number][]; G: number[][] }> = ({ W, G }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const i = W.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = G.find((g) => g.includes(i)) ?? [i];
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1390, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>{group.map((k) => <span key={k} style={{ color: k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{W[k][0]}</span>)}</div>;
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
void Photo;
export const P3CLoadShort = make(S1, S1SENT, S1WORDS, S1DURATION, 'p3c/S1_voice.wav');
export const P3CSwapShort = make(S2, S2SENT, S2WORDS, S2DURATION, 'p3c/S2_voice.wav');
export const P3CSpaceShort = make(S3, S3SENT, S3WORDS, S3DURATION, 'p3c/S3_voice.wav');
export { S1DURATION as P3C1D, S2DURATION as P3C2D, S3DURATION as P3C3D };
