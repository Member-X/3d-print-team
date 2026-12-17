// Shorts.tsx: three vertical (1080x1920) Shorts cut from "Do Audiobooks Count as Reading?". No music. Same beat system as Reading.tsx.
// Safe area: keep text between y 220 and y 1500, x 60..900 (YouTube/TikTok buttons sit bottom + right).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, inout, pop, lerp, Pill, Label, Check } from '../adaptive/kit';
import { PRINT, AUDIO, PAPER, YES, NO, SKIN, OpenBook, Headphones, Wave, Person, Progress, FlipCard, Trace, Braille, Walker, Cyclist, Restaurant, Controls, Block, StudyCard, Eye, Ear, LoopArrow } from './akit';
import * as T1 from './timeline_s1';
import * as T2 from './timeline_s2';
import * as T3 from './timeline_s3';

type S = (j: number) => number;
type BeatDef = [number, (t: number, s: S) => React.ReactNode];
const W = 1080, H = 1920, CX = 540;
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={W} height={H} style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>{children}</svg>;

// vertical split: PRINT on top (warm), AUDIO below (cool); merge 0..1 blends them into one
const VBg: React.FC<{ merge?: number; split?: boolean }> = ({ merge = 0, split = true }) => {
  const m = Math.max(0, Math.min(1, merge));
  return <>
    <div style={{ position: 'absolute', inset: 0, background: C.bg }} />
    {split && <><div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 960, background: '#2a2438', opacity: 1 - m }} /><div style={{ position: 'absolute', left: 0, right: 0, top: 960, height: 960, background: '#16304f', opacity: 1 - m }} /></>}
  </>;
};
const Tag: React.FC<{ kind: 'yes' | 'no' | 'research'; t0?: number }> = ({ kind, t0 = 0.2 }) => { const t = useT(); const k = pop(t, t0); if (k <= 0) return null;
  const [txt, bg] = kind === 'yes' ? ['YES SIDE', YES] : kind === 'no' ? ['NO SIDE', NO] : ['WHAT THE RESEARCH SAYS', C.ink];
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center' }}><div style={{ scale: `${k}`, background: bg, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, letterSpacing: 3, padding: '12px 34px', borderRadius: 40 }}>{txt}</div></div>; };
// big centered headline that wraps inside the safe area
const Head: React.FC<{ text: string; y: number; size?: number; color?: string; t0?: number }> = ({ text, y, size = 96, color = C.ink, t0 = 0 }) => { const t = useT(); const k = ease(t, t0, 0.45); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: 70, width: 940, top: y, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 1.05, color, opacity: k, transform: `translateY(${(1 - k) * 30}px)`, whiteSpace: 'pre-line', textShadow: '0 5px 0 rgba(0,0,0,0.3)' }}>{text}</div>; };
const P: React.FC<{ text: string; y: number; t0: number; bg?: string; fg?: string; size?: number }> = ({ text, y, t0, bg = C.yellow, fg = C.bg, size = 46 }) => <Pill text={text} x={CX} y={y} anchor="center" t0={t0} bg={bg} fg={fg} size={size} />;
const FullVideo: React.FC<{ t0: number }> = ({ t0 }) => { const t = useT(); const k = pop(t, t0); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center' }}><div style={{ scale: `${k}`, background: C.red, color: C.ink, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, padding: '18px 40px', borderRadius: 24, textAlign: 'center' }}>▶ FULL VIDEO ON THE CHANNEL</div></div>; };
// a short quiz sheet with ticks (center origin)
const Quiz: React.FC<{ x: number; y: number; s?: number; k?: number; t: number; t0: number; color?: string }> = ({ x, y, s = 1, k = 1, t, t0, color = C.green }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><rect x={-120} y={-160} width={240} height={320} rx={20} fill={C.ink} />
    {[0, 1, 2, 3].map((i) => <g key={i}><circle cx={-70} cy={-100 + i * 70} r={18} fill={t > t0 + i * 0.35 ? color : C.dim} /><rect x={-40} y={-108 + i * 70} width={130} height={14} rx={7} fill={C.dim} /></g>)}</g>);

const makeShort = (tl: { SENT: [number, number][]; DURATION: number }, wav: string, B: BeatDef[]) => {
  const Beat: React.FC<{ b: number; render: (t: number, s: S) => React.ReactNode }> = ({ b, render }) => { const t = useT(); const s: S = (j) => tl.SENT[j][0] - tl.SENT[b][0] + (b === 0 ? 0 : 0.1); return <AbsoluteFill>{render(t, s)}</AbsoluteFill>; };
  const Comp: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
    useFonts(); const { fps } = useVideoConfig();
    const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((tl.SENT[i][0] - 0.1) * fps)));
    const end = Math.round(tl.DURATION * fps);
    return <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([b, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat b={b} render={render} /></Sequence>)}
      {withAudio && <Audio src={staticFile(`audiobooks/${wav}.wav`)} />}
    </AbsoluteFill>;
  };
  return [Comp, Math.round(tl.DURATION * 30)] as const;
};

// ---------- SHORT 1: Did you read it, or listen to it? ----------
const B1: BeatDef[] = [
  [0, (t, s) => <><VBg split={false} />
    <Head text={'DID YOU READ IT…'} y={240} size={104} color={PRINT} t0={0} /><Head text={'…OR LISTEN TO IT?'} y={370} size={104} color="#6fb4ee" t0={1.1} />
    <V><rect x={110} y={620} width={860} height={560} rx={40} fill={C.panel} />{[0, 1, 2].map((i) => <rect key={i} x={150 + i * 270} y={660} width={240} height={220} rx={24} fill="#1d3a63" />)}
      <Person x={540} y={1180} s={1.3} seated phones t={t} skin={SKIN[1]} shirt={C.teal} k={ease(t, 0.1, 0.5)} /></V>
    {t > s(1) - 0.2 && <Progress x={110} y={1230} w={860} k={inout(t, s(1), 1.6)} label="10-HOUR AUDIOBOOK" t0={s(1) - 0.2} />}
    {t > s(2) && <><P text="THE CHARACTERS ✓" y={1360} t0={s(2) + 0.2} bg={C.yellow} /><P text="THE PLOT ✓" y={1460} t0={s(2) + 1.2} bg={C.teal} /></>}</>],
  [3, (t) => { const c = inout(t, 1.4, 0.8); return <><VBg split={false} /><Head text="PEOPLE STILL ARGUE" y={300} size={90} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 760, height: 200, display: 'flex', justifyContent: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 210, color: C.yellow, opacity: ease(t, 0.3) }}>
      <span style={{ transform: `translate(${-c * 40}px, ${-c * 60}px) rotate(${-c * 8}deg)` }}>READ</span><span style={{ transform: `translate(${c * 40}px, ${c * 60}px) rotate(${c * 8}deg)` }}>ING</span></div>
    <Label text="one word, two meanings" x={CX} y={1100} t0={2.2} size={48} color={C.ink} /></>; }],
  [4, (t, s) => <><VBg /><Tag kind="yes" t0={0.1} /><Head text={'MEANING 1:\nTAKING IN A BOOK'} y={340} size={84} color={YES} t0={0.2} />
    <V><OpenBook x={540} y={760} s={1.05} k={pop(t, 0.4)} hl={inout(t, 0.6, 5)} /></V>
    {t < s(5) && ['THE STORY', 'THE IDEAS', 'THE ARGUMENT'].map((l, i) => <P key={l} text={l} y={1080 + i * 110} t0={0.8 + i * 0.9} bg={[C.yellow, YES, C.orange][i]} />)}
    {t > s(5) && <><div style={{ position: 'absolute', left: 90, width: 900, top: 1060, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, lineHeight: 1.3 }}>
        {['It', 'was', 'a', 'dark', 'and', 'quiet', 'night'].map((w, i) => { const on = (t - s(5) - 0.4) * 2.2 > i; return <span key={i} style={{ marginRight: 18, color: on ? C.yellow : PAPER, borderBottom: `8px solid ${on ? AUDIO : 'transparent'}` }}>{w}</span>; })}</div>
      <V><Wave x={140} y={1240} w={800} h={110} t={t} k={ease(t, s(5))} /></V>
      <P text="UNABRIDGED = FULL MAIN TEXT" y={1400} t0={s(5) + 1.5} bg={YES} size={44} /></>}</>],
  [6, (t, s) => <><VBg /><Tag kind="no" t0={0.1} /><Head text={'MEANING 2:\nA SKILL'} y={340} size={84} color={NO} t0={0.2} />
    <Label text="recognizing written words yourself" x={CX} y={590} t0={0.6} size={42} color={C.ink} />
    <V><Trace x={250} y={830} word="CAT" t={t} t0={1.0} per={0.55} size={190} /><Braille x={300} y={1260} word="READ" t={t} t0={2.6} per={0.4} cell={120} /></V>
    <Label text="in print" x={830} y={850} t0={1.4} size={40} color={C.sub} /><Label text="or in braille" x={CX} y={1500} t0={2.8} size={40} color={C.sub} /></>],
  [7, (t, s) => { const mv = inout(t, 0.5, 1.2); return <><VBg /><Tag kind="no" t0={0} /><Head text="IF YOU'RE ONLY LISTENING…" y={340} size={76} t0={0} />
    <V><Person x={300} y={1260} s={1.1} phones t={t} skin={SKIN[2]} shirt={C.teal} /><Person x={790} y={1260} s={1.1} book t={t} skin={SKIN[4]} shirt="#7a5cc7" mouth={Math.floor(t * 6) % 2 ? 'open' : 'smile'} />
      <Wave x={380} y={900} w={320} h={70} t={t} />
      {t > s(8) && <Eye x={300} y={640} s={0.9} k={pop(t, s(8))} closed={inout(t, s(8) + 0.5, 0.5)} />}</V>
    <Block text="DECODING" x={140} y={520} w={320} color={NO} t0={0.2} dx={mv * 490} dy={0} size={38} />
    <Label text="listening only" x={300} y={1300} t0={0.4} size={36} color={C.ink} /><Label text="narrator" x={790} y={1300} t0={0.4} size={36} color={C.ink} />
    {t > s(8) && <P text="NEVER SEES THE WORDS ON A PAGE" y={1400} t0={s(8) + 0.6} bg={NO} size={40} />}</>; }],
  [9, (t, s) => <><VBg split={false} /><Head text={'EACH SIDE HAS A POINT'} y={260} size={84} t0={0} />
    {t < s(10) && <><P text="YES: TAKING IN A BOOK" y={560} t0={0.6} bg={YES} /><P text="NO: THE SKILL OF READING" y={680} t0={1.4} bg={NO} /></>}
    {t > s(10) && <><FlipCard x={90} y={480} w={280} h={300} t0={s(10)} flip={inout(t, s(10) + 0.8, 0.6)} front="READ IT?" color={PRINT} size={44} />
      <FlipCard x={400} y={480} w={280} h={300} t0={s(10) + 0.15} flip={inout(t, s(10) + 1.6, 0.6)} front={'LISTENED\nTO IT?'} color={AUDIO} size={40} />
      <FlipCard x={710} y={480} w={280} h={300} t0={s(10) + 0.3} flip={inout(t, s(10) + 2.4, 0.6)} front="BOTH?" color={C.teal} size={44} /></>}
    {t > s(11) && <P text="💬 TELL ME IN THE COMMENTS" y={1000} t0={s(11)} bg={C.ink} size={48} />}
    <FullVideo t0={s(12)} /></>],
];

// ---------- SHORT 2: Do listeners understand less? ----------
const B2: BeatDef[] = [
  [0, (t, s) => <><VBg split={false} /><Head text={'DO LISTENERS\nUNDERSTAND LESS?'} y={260} size={98} t0={0} />
    <V><OpenBook x={300} y={800} s={0.75} k={pop(t, 0.5)} hl={(t * 0.3) % 1} /><Headphones x={780} y={760} s={0.85} k={pop(t, 0.8)} />
      {[300, 780].map((x, i) => <path key={x} d={`M ${x} 950 L ${x + (540 - x) * 0.7} 1080`} stroke={C.yellow} strokeWidth={10} opacity={ease(t, 1.6 + i * 0.2)} />)}
      <Quiz x={540} y={1280} k={pop(t, 2)} t={t} t0={2.4} /></V>
    {t > s(1) && <P text="TESTED DOZENS OF TIMES" y={1500} t0={s(1) + 0.3} bg={C.yellow} size={46} />}</>],
  [2, (t, s) => { const g = inout(t, 1.2, 1.6); return <><VBg split={false} /><Tag kind="research" t0={0} />
    <StudyCard x={140} y={340} w={800} t0={0.2} year="2022 REVIEW" lines={['46 studies · same passage, print or audio', 'then a quiz']} color={C.yellow} />
    <V>{Array.from({ length: 46 }).map((_, i) => { const x0 = 120 + (i * 173) % 840, y0 = 720 + (i * 97) % 520; const x1 = 160 + (i % 12) * 68, y1 = 860 + Math.floor(i / 12) * 70; return <circle key={i} cx={lerp(x0, x1, g)} cy={lerp(y0, y1, g)} r={20} fill={i % 2 ? PRINT : AUDIO} opacity={pop(t, 0.4 + i * 0.015)} />; })}</V>
    <Head text="46" y={1150} size={150} color={C.yellow} t0={0.5} />
    {t > s(3) && <P text="OVERALL: NO RELIABLE GAP" y={1400} t0={s(3)} bg={C.ink} size={50} />}</>; }],
  [4, (t, s) => <><VBg /><Tag kind="research" t0={0} /><Head text={'PRINT A LITTLE AHEAD\nIN TWO SITUATIONS'} y={330} size={72} t0={0.1} />
    {t > s(5) && <div style={{ position: 'absolute', left: 100, width: 880, top: 560, background: C.panel, borderRadius: 30, padding: 30, boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900, opacity: ease(t, s(5)) }}><div style={{ fontSize: 34, color: C.sub }}>1</div><div style={{ fontSize: 54, color: C.ink }}>READERS SET THEIR OWN PACE</div></div>}
    {t > s(5) && <V><OpenBook x={540} y={960} s={0.6} hl={0.4 + Math.sin(t * 1.5) * 0.2} k={pop(t, s(5) + 0.4)} /></V>}
    {t > s(6) && <div style={{ position: 'absolute', left: 100, width: 880, top: 1120, background: C.panel, borderRadius: 30, padding: 30, boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900, opacity: ease(t, s(6)) }}><div style={{ fontSize: 34, color: C.sub }}>2</div><div style={{ fontSize: 50, color: C.ink }}>QUESTIONS WHERE YOU WORK SOMETHING OUT</div><div style={{ fontSize: 34, color: C.sub, marginTop: 10 }}>not just recalling a fact</div></div>}</>],
  [7, (t) => <><VBg merge={1} /><Tag kind="research" t0={0} /><Head text="BUT IN THOSE STUDIES…" y={340} size={80} t0={0} />
    <V><Controls x={540} y={720} s={2} k={pop(t, 0.4)} dim /></V>
    <P text="LISTENERS GENERALLY COULDN'T PAUSE" y={900} t0={0.8} bg={C.red} fg={C.ink} size={40} />
    {t > 3.2 && <><V><Controls x={540} y={1170} s={2} k={pop(t, 3.2)} paused={Math.floor(t * 1.5) % 2 === 0} /></V><P text="REAL AUDIOBOOK APPS CAN" y={1340} t0={3.6} bg={YES} size={44} /></>}</>],
  [8, (t, s) => <><VBg merge={1} /><Head text={'ABOUT AS MUCH\nEITHER WAY'} y={330} size={86} t0={0} />
    {[['PRINT', PRINT, 0.9], ['AUDIO', AUDIO, 0.88]].map(([l, c, v], i) => <div key={l as string} style={{ position: 'absolute', left: 120, top: 600 + i * 120, width: 840 }}><div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 34, color: C.ink }}>{l}</div><div style={{ height: 50, width: 840 * (v as number) * inout(t, 0.5 + i * 0.3, 1), background: c as string, borderRadius: 25 }} /></div>)}
    <Label text="illustration, not a measured score" x={CX} y={845} t0={1.5} size={30} color={C.sub} />
    {t > s(9) && <><Tag kind="no" t0={s(9)} /><V><Person x={540} y={1330} s={0.95} book t={t} skin={SKIN[4]} shirt="#7a5cc7" mouth="open" k={pop(t, s(9) + 0.2)} /></V>
      <Block text="DECODING" x={340} y={885} w={400} color={NO} t0={s(9) + 0.8} size={40} />
      {t < s(10) && <Label text="the narrator did it for you" x={CX} y={1380} t0={s(9) + 1.4} size={38} color={C.ink} />}</>}
    {t > s(10) && <P text="SO… DOES IT COUNT?" y={1400} t0={s(10)} bg={C.yellow} size={52} />}</>],
  [11, (t, s) => <><VBg split={false} /><Head text={'SAME UNDERSTANDING.\nDOES IT COUNT?'} y={420} size={88} t0={0} /><P text="💬 TELL ME WHAT YOU THINK" y={900} t0={0.3} bg={C.ink} size={48} /><FullVideo t0={s(12)} /></>],
];

// ---------- SHORT 3: Same place, different route ----------
const B3: BeatDef[] = [
  [0, (t, s) => { const p = Math.min(1, Math.max(0, (t - s(2)) / 3.6)); const pc = Math.min(1, Math.max(0, (t - s(2)) / 2.4)); return <><VBg split={false} />
    <Head text={'IS AN AUDIOBOOK\nREADING?'} y={250} size={100} t0={0} />
    <V><line x1={0} y1={1240} x2={1080} y2={1240} stroke={C.dim} strokeWidth={6} />
      <Restaurant x={790} y={1240} s={1.2} k={pop(t, s(1))} />
      {t > s(2) - 0.2 && <><Walker x={lerp(80, 520, p)} y={1240} t={p < 1 ? t : 0.1} s={1.05} color={C.teal} /><Cyclist x={lerp(-200, 290, pc)} y={1240} t={pc < 1 ? t : 0} s={0.9} color={C.orange} /></>}
      {t > s(3) + 1.5 && <Check x={790} y={800} s={1.2} k={pop(t, s(3) + 1.5)} />}</V>
    {t > s(2) && <><Label text="walks" x={lerp(80, 520, p)} y={1290} t0={s(2)} size={34} color={C.teal} /><Label text="cycles" x={lerp(-200, 290, pc)} y={1340} t0={s(2)} size={34} color={C.orange} /></>}
    {t > s(3) && <><P text="CYCLING ISN'T WALKING" y={560} t0={s(3)} bg={NO} /><P text="…BUT BOTH MADE IT TO DINNER" y={670} t0={s(3) + 2} bg={YES} /></>}</>; }],
  [4, (t, s) => <><VBg split={false} /><Head text="AUDIOBOOKS WORK A BIT LIKE THAT" y={330} size={74} t0={0} />
    {t > s(5) && <><Tag kind="yes" t0={s(5)} /><Head text="THE DESTINATION" y={540} size={90} color={YES} t0={s(5) + 0.2} /></>}
    <V><Quiz x={330} y={960} k={pop(t, s(5) + 1)} t={t} t0={s(5) + 1.4} /><Quiz x={750} y={960} k={pop(t, s(5) + 1.3)} t={t} t0={s(5) + 1.7} />
      <OpenBook x={330} y={1230} s={0.5} k={pop(t, s(5) + 1)} /><Headphones x={750} y={1220} s={0.5} k={pop(t, s(5) + 1.3)} /></V>
    {t > s(5) + 3 && <P text="ABOUT AS MUCH UNDERSTOOD EITHER WAY" y={1380} t0={s(5) + 3} bg={YES} size={38} />}</>],
  [6, (t, s) => <><VBg /><Tag kind="no" t0={0} /><Head text="THE ROUTE IS DIFFERENT" y={330} size={80} color={NO} t0={0.1} />
    <V><Eye x={280} y={640} s={0.9} k={pop(t, 0.5)} /><Ear x={800} y={640} s={0.9} k={pop(t, 0.8)} /></V>
    <Label text="turns letters into words" x={280} y={760} t0={0.9} size={34} color={C.ink} /><Label text="hears them ready-made" x={800} y={760} t0={1.2} size={34} color={C.ink} />
    {t > s(7) && <><V><Person x={300} y={1380} s={0.85} phones t={t} skin={SKIN[1]} shirt={C.yellow} k={pop(t, s(7) + 1.5)} /><Trace x={520} y={1180} word="CAT" t={t} t0={s(7) + 2.2} per={0.6} size={150} /></V>
      <P text="A CHILD STILL NEEDS PRINT PRACTICE" y={1420} t0={s(7) + 3.4} bg={NO} size={40} /></>}</>],
  [8, (t, s) => <><VBg split={false} />
    <div style={{ position: 'absolute', left: 90, width: 420, top: 300, height: 300, background: C.panel, borderRadius: 30, borderTop: `14px solid ${YES}`, padding: 26, boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900, opacity: ease(t, 0.3) }}><div style={{ fontSize: 30, color: YES }}>YES SIDE</div><div style={{ fontSize: 50, color: C.ink, fontFamily: 'Fredoka' }}>WHERE YOU ENDED UP</div></div>
    <div style={{ position: 'absolute', left: 570, width: 420, top: 300, height: 300, background: C.panel, borderRadius: 30, borderTop: `14px solid ${NO}`, padding: 26, boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900, opacity: ease(t, 2.2) }}><div style={{ fontSize: 30, color: NO }}>NO SIDE</div><div style={{ fontSize: 50, color: C.ink, fontFamily: 'Fredoka' }}>HOW YOU GOT THERE</div></div>
    {t < s(9) && <><V><LoopArrow x={540} y={820} r={90} rot={t * 100} k={pop(t, 3)} /></V><Label text="same data, both keep their answer" x={CX} y={990} t0={3.2} size={38} color={C.ink} /></>}
    {t > s(9) && <Head text={'WHICH ONE IS\n"READING" TO YOU?'} y={720} size={86} color={C.yellow} t0={s(9)} />}
    {t > s(10) && <P text="💬 TELL ME IN THE COMMENTS" y={1060} t0={s(10)} bg={C.ink} size={48} />}
    <FullVideo t0={s(11)} /></>],
];

export const [ShortRead, SHORT1_FRAMES] = makeShort(T1, 's1', B1);
export const [ShortStudies, SHORT2_FRAMES] = makeShort(T2, 's2', B2);
export const [ShortRoute, SHORT3_FRAMES] = makeShort(T3, 's3', B3);
export const SHORT_STARTS = { s1: B1.map(([i]) => i), s2: B2.map(([i]) => i), s3: B3.map(([i]) => i) };
