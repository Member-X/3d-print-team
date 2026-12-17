// LampShorts.tsx — the three Shorts for the moon lamp Long (1080x1920):
//   LampToolsShort "I Designed a Moon Lamp With 4 Tools"   LampMoonsShort "Why My Crescent Holes Needed Supports"   LampCableShort "Hide the Cable Under a 3D Printed Lamp"
// Layout: title y 180-420, picture y 560-1260, word captions at y 1330. Footage = the Long's clips + the user's prints, photos and lights-off clip (public/lamp).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, OffthreadVideo, Img, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { S1SENT, S1WORDS, S1DURATION, S2SENT, S2WORDS, S2DURATION, S3SENT, S3WORDS, S3DURATION } from './shortTimeline';
import { C, useT, H1, Pill } from '../adaptive/kit';

const Bgv: React.FC<{ panel?: boolean }> = ({ panel }) => <AbsoluteFill style={{ background: panel ? C.panel : C.bg }} />;
const T: React.FC<{ a: string; b?: string; ca?: string; cb?: string; sb?: number; sa?: number }> = ({ a, b, ca = C.ink, cb = C.yellow, sb = 90, sa = 90 }) => <><H1 text={a} center y={190} size={sa} color={ca} />{b && <H1 text={b} center y={300} size={sb} color={cb} t0={0.15} />}</>;
/** a 1920x1080 clip cropped into the 1080x700 picture window; fx/fy pick the crop (0 = left/top, 1 = right/bottom) */
const Clip: React.FC<{ src: string; from?: number; y?: number; zoom?: number; tag?: string; fx?: number; fy?: number; rate?: number }> = ({ src, from = 0, y = 560, zoom = 1.6, tag, fx = 0.3, fy = 0.5, rate = 1 }) => (
  <>
    <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: 700, overflow: 'hidden', background: '#000' }}>
      <OffthreadVideo src={staticFile(`lamp/${src}.mp4`)} muted playbackRate={rate} trimBefore={Math.round(from * 30)} style={{ position: 'absolute', width: 1080 * zoom, height: 607.5 * zoom, left: (1080 - 1080 * zoom) * fx, top: (700 - 607.5 * zoom) * fy }} />
    </div>
    {tag && <div style={{ position: 'absolute', left: 0, right: 0, top: y + 712, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.sub }}>{tag}</div>}
  </>
);
/** a real vertical clip (the lights-off reveal) filling the picture window */
const Tall: React.FC<{ src: string; from?: number; y?: number; h?: number }> = ({ src, from = 0, y = 560, h = 700 }) => (
  <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: h, overflow: 'hidden', background: '#000' }}>
    <OffthreadVideo src={staticFile(`lamp/${src}.mp4`)} muted trimBefore={Math.round(from * 30)} style={{ position: 'absolute', width: 1080, height: 1080 * 1080 / 1920 * (1920 / 1080) * 0.5625 * 1.78, left: 0, top: 0, objectFit: 'cover' }} />
  </div>
);
const Photo: React.FC<{ src: string; y?: number; h?: number; pos?: string }> = ({ src, y = 560, h = 700, pos = '50% 50%' }) => {
  const t = useT();
  return <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: h, overflow: 'hidden' }}><Img src={staticFile(`lamp/${src}`)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, scale: `${1 + t * 0.012}` }} /></div>;
};
const Like: React.FC = () => <><H1 text="LIKE · SHARE" center y={420} size={110} /><H1 text="SUBSCRIBE" center y={560} size={110} color={C.yellow} t0={0.3} /><Pill text="LIKE" x={540} y={820} anchor="center" t0={0.2} bg={C.yellow} size={56} /><Pill text="SHARE" x={540} y={960} anchor="center" t0={0.6} bg={C.teal} size={56} /><Pill text="SUBSCRIBE" x={540} y={1100} anchor="center" t0={1.0} bg={C.orange} size={56} /></>;
const PillC: React.FC<{ text: string; y?: number; t0?: number; bg?: string; fg?: string; size?: number }> = ({ text, y = 1190, t0 = 0.5, bg = C.yellow, fg, size = 40 }) => <Pill text={text} x={540} y={y} anchor="center" t0={t0} bg={bg} fg={fg} size={size} />;

type BeatDef = [number, (t: number) => React.ReactNode];

// ---------- 1. I Designed a Moon Lamp With 4 Tools ----------
const a1 = (a: number, b: number) => S1SENT[a][0] - S1SENT[b][0];
const S1: BeatDef[] = [
  [0, () => <><Bgv /><T a="4 MAIN TOOLS." b="1 MOON LAMP" /><Photo src="ASM10.jpg" /><PillC text="LAYERLING · FREE CAD IN YOUR BROWSER" t0={2} bg={C.panel2} fg={C.ink} size={34} /></>],
  [1, (t) => <><Bgv panel /><T a="1" b="LOFT" cb={C.teal} /><Clip src="LOFT3" from={2} zoom={1.7} fy={0.45} /><PillC text="ROUND FOOT → OCTAGON" t0={a1(2, 1)} bg={C.teal} />{t > a1(3, 1) && <PillC text="SMOOTH TRANSITION: A SOFT FLARE" y={460} t0={a1(3, 1)} bg={C.yellow} size={36} />}</>],
  [4, () => <><Bgv /><T a="THE SHADE:" b="A LOFT TOO" cb={C.teal} /><Clip src="SHADE3" from={1.5} zoom={1.5} fy={0.45} /><PillC text="OCTAGON · TAPERED · 2 MM WALL" bg={C.teal} size={38} /></>],
  [5, (t) => <><Bgv panel /><T a="2" b="CUT OUT" cb={C.orange} /><Clip src="CUT3" from={8.5} zoom={1.5} fy={0.5} /><PillC text="STAND-IN: LED + PAD" t0={a1(6, 5)} bg={C.orange} />{t > a1(7, 5) && <PillC text="0.4 MM ROOM ALL ROUND" y={460} t0={a1(7, 5)} bg={C.yellow} size={38} />}</>],
  [8, (t) => <><Bgv /><T a="3" b="HULL" cb={C.blue} /><Clip src="HULL3" from={1} zoom={1.6} fy={0.4} />{t > a1(9, 8) && <PillC text="GROUPED: A CHANNEL UNDERNEATH" t0={a1(9, 8)} bg={C.blue} size={38} />}</>],
  [9, () => <><Bgv /><T a="CABLE OUT" b="THE BACK" cb={C.blue} /><Clip src="HULL3" from={10.5} zoom={1.8} fx={0.35} fy={0.45} /><PillC text="THE LAMP SITS FLAT" bg={C.green} /></>],
  [10, (t) => <><Bgv panel /><T a="4" b="PUNCH" cb={C.yellow} /><Clip src="PUNCH1" from={10} zoom={1.6} fy={0.45} />{t > a1(11, 10) && <PillC text="4 PUNCHES → 8 FACES" t0={a1(11, 10)} bg={C.yellow} size={44} />}</>],
  [11, () => <><Bgv panel /><T a="4 PUNCHES" b="8 FACES" cb={C.yellow} /><Clip src="PUNCH3" from={5} zoom={1.6} fy={0.45} /></>],
  [12, () => <><Bgv /><T a="PLA" b="NO SUPPORTS" cb={C.green} /><Clip src="MOONPRINT" from={4} zoom={1.25} fx={0.5} fy={0.5} tag="THE REAL MOON SHADE PRINTING" /></>],
  [13, () => <><Bgv panel /><T a="SMALL LED" b="NO HOT BULBS" cb={C.red} /><Photo src="ASM09.jpg" /><PillC text="PLA CAN SOFTEN ≈ 140°F / 60°C" bg={C.orange} size={36} /></>],
  [14, () => <><Bgv /><T a="FULL BUILD" b="ON THE CHANNEL" /><Photo src="LAMPLIT2.jpg" pos="50% 40%" /></>],
  [15, () => <><Bgv /><Like /></>],
];

// ---------- 2. Why My Crescent Holes Needed Supports ----------
const a2 = (a: number, b: number) => S2SENT[a][0] - S2SENT[b][0];
const S2: BeatDef[] = [
  [0, () => <><Bgv /><T a="MOON HOLES." b="NO SUPPORTS?" /><Photo src="LAMPLIT2.jpg" pos="50% 45%" /></>],
  [1, () => <><Bgv panel /><T a="THIS TOP FLAGS" sa={80} b="AN OVERHANG" cb={C.red} /><Clip src="MOON1" from={35} zoom={1.5} fx={0.3} fy={0.5} tag="LAYERLING'S LIBRARY CRESCENT · TEST WALL" /></>],
  [2, (t) => <><Bgv /><T a="EVERY HOLE HAS" sa={80} b="A TOP EDGE" cb={C.orange} /><Clip src="MOON4" from={0} zoom={1.3} fy={0.5} />{t > a2(3, 2) && <PillC text="FLATTER EDGE = MORE DROOP" t0={a2(3, 2)} bg={C.red} />}</>],
  [4, () => <><Bgv panel /><T a="RED =" b="45° FROM UPRIGHT" cb={C.red} sb={78} /><Clip src="MOON1" from={37} zoom={1.6} fx={0.3} fy={0.45} /><PillC text="SHOW OVERHANGS" bg={C.panel2} fg={C.ink} /></>],
  [5, () => <><Bgv /><T a="EVERY TILT" b="STILL RED" cb={C.red} /><Clip src="MOON2" from={9} zoom={1.4} fx={0.3} fy={0.5} /></>],
  [6, (t) => <><Bgv panel /><T a="THE FIX:" b="TWO CIRCLES" cb={C.green} /><Clip src="MOON3" from={11} rate={1.6} zoom={1.4} fx={0.3} fy={0.45} /><PillC text="12 MM" t0={a2(7, 6)} y={460} bg={C.yellow} size={40} />{t > a2(7, 6) + 2 && <PillC text="21.6 MM HOLE · 9.4 RIGHT · 2.1 UP" t0={a2(7, 6) + 2} bg={C.teal} size={34} />}</>],
  [8, (t) => <><Bgv /><T a="ONLY ≈ 4 MM" b="FLAGGED" cb={C.green} /><Clip src="MOON4" from={6} zoom={1.6} fx={0.3} fy={0.5} />{t > a2(9, 8) && <PillC text="SHORT ENOUGH TO BRIDGE" t0={a2(9, 8)} bg={C.green} />}</>],
  [10, () => <><Bgv panel /><T a="THE REAL" b="PRINT" cb={C.yellow} /><Clip src="MOONPRINT" from={6} zoom={1.25} fx={0.5} fy={0.5} tag="UPRIGHT · PLA · NO SUPPORTS" /></>],
  [12, () => <><Bgv /><T a="ROUND HOLES?" b="TEARDROP" cb={C.teal} /><svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><path d="M 540 660 L 680 800 A 198 198 0 1 1 400 800 Z" fill="none" stroke={C.teal} strokeWidth={22} strokeLinejoin="round" /></svg><PillC text="POINT UP" y={1190} bg={C.teal} size={44} /></>],
  [13, () => <><Bgv panel /><T a="FULL BUILD" b="ON THE CHANNEL" /><Photo src="ASM09.jpg" /></>],
  [14, () => <><Bgv /><Like /></>],
];

// ---------- 3. Hide the Cable Under a 3D Printed Lamp ----------
const a3 = (a: number, b: number) => S3SENT[a][0] - S3SENT[b][0];
const S3: BeatDef[] = [
  [0, () => <><Bgv /><T a="HIDE" b="THE CABLE" /><Photo src="ASM05.jpg" pos="50% 60%" /><PillC text="A LAMP ON ITS CABLE ROCKS" bg={C.red} size={38} /></>],
  [1, () => <><Bgv panel /><T a="3 SIMPLE" b="FEATURES" cb={C.teal} /><Clip src="HULL4" from={18} zoom={1.4} fx={0.35} fy={0.45} /></>],
  [2, (t) => <><Bgv /><T a="1" b="A DROP HOLE" cb={C.orange} /><Clip src="HULL1" from={10} zoom={2.2} fx={0.4} fy={0.45} />{t > a3(4, 2) && <PillC text="BOX 15.8 × 14.7 → HOLE 17 × 16" t0={a3(4, 2)} bg={C.orange} size={38} />}</>],
  [5, (t) => <><Bgv panel /><T a="PLUG FIRST," b="THEN THE BOX" cb={C.orange} /><Photo src={t < 1.3 ? 'ASM02.jpg' : 'ASM04.jpg'} pos="50% 60%" /></>],
  [6, (t) => <><Bgv /><T a="2" b="A CHANNEL" cb={C.blue} /><Clip src="HULL3" from={0.5} zoom={1.7} fx={0.35} fy={0.4} />{t > a3(7, 6) && <PillC text="HULL: TWO HOLES → ONE SLOT" t0={a3(7, 6)} bg={C.blue} size={38} />}</>],
  [8, (t) => <><Bgv panel /><T a="GROUP WITH" b="THE BASE" cb={C.blue} /><Clip src="HULL3" from={7} zoom={1.8} fx={0.35} fy={0.45} />{t > a3(9, 8) && <PillC text="3.7 MM WIDE · CABLE 3 MM" t0={a3(9, 8)} bg={C.yellow} size={38} />}</>],
  [10, (t) => <><Bgv /><T a="3" b="TINY BUMPS" cb={C.green} /><Clip src="HULL4" from={9} rate={1.2} zoom={2.2} fx={0.45} fy={0.48} />{t > a3(11, 10) && <PillC text="GAP 2.8 MM · CABLE 3 MM" t0={a3(11, 10)} bg={C.green} size={40} />}</>],
  [12, () => <><Bgv panel /><T a="IT PRESSES IN" sa={84} b="AND STAYS" cb={C.green} /><Photo src="ASM07.jpg" pos="50% 60%" /><PillC text="TESTED ON MY PRINT" bg={C.green} size={38} /></>],
  [13, () => <><Bgv /><T a="MEASURE" b="YOURS FIRST" cb={C.yellow} /><Photo src="ASM04.jpg" pos="50% 55%" /><PillC text="CABLE + BUTTON BOX" bg={C.yellow} size={40} /></>],
  [14, () => <><Bgv panel /><T a="FULL BUILD" b="ON THE CHANNEL" /><Photo src="LAMPLIT2.jpg" pos="50% 40%" /></>],
  [15, () => <><Bgv /><Like /></>],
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
void Tall;
export const LampToolsShort = make(S1, S1SENT, S1WORDS, S1DURATION, 'lamp/S1_voice.wav');
export const LampMoonsShort = make(S2, S2SENT, S2WORDS, S2DURATION, 'lamp/S2_voice.wav');
export const LampCableShort = make(S3, S3SENT, S3WORDS, S3DURATION, 'lamp/S3_voice.wav');
export { S1DURATION, S2DURATION, S3DURATION };
