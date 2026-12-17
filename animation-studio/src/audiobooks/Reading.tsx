// Reading.tsx: "Do Audiobooks Count as Reading?" (Long, 16:9), 2D motion graphics, point-counterpoint channel.
// Beat keys are sentence indexes (timeline.ts); each beat starts 0.1 s before its sentence; s(j) = when sentence j starts inside the beat.
// Every claim on screen follows the fact-checked script (video-scripts/audiobooks-count-as-reading).
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { SENT, DURATION } from './timeline';
import { C, useT, ease, inout, pop, lerp, H1, Sub, Pill, Label, Bar, Bg, Layer, Chapter, Check, Cross, QMark } from '../adaptive/kit';
import { LoopArrow, PRINT, AUDIO, PAPER, YES, NO, SKIN, SplitBg, Side, OpenBook, ClosedBook, Headphones, Wave, Person, Bubble, Progress, FlipCard, Thread, Trace, Braille, Brain, Walker, Cyclist, Restaurant, Scale, Record, Thought, Dial, Controls, Block, Calendar, StudyCard, Eye, Ear } from './akit';

const TOTAL = 8;
type S = (j: number) => number;
type BeatDef = [number, (t: number, s: S) => React.ReactNode];
const Note: React.FC<{ text: string }> = ({ text }) => <div style={{ position: 'absolute', right: 40, bottom: 26, fontFamily: 'Nunito', fontWeight: 900, fontSize: 26, color: C.sub }}>{text}</div>;

// mini text strip vs waveform (word-for-word sync)
const SyncStrip: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => {
  const words = ['It', 'was', 'a', 'dark', 'and', 'quiet', 'night', 'when', 'the', 'letter', 'came'];
  const p = Math.max(0, (t - t0) * 2.2);
  return <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, fontFamily: 'Fredoka', fontWeight: 700 }}>
    <div style={{ display: 'flex', gap: 22, fontSize: 62, color: PAPER, background: '#2a2438', borderRadius: 24, padding: '26px 36px' }}>{words.map((w, i) => <span key={i} style={{ color: p > i ? C.yellow : PAPER }}>{w}</span>)}</div>
    <div style={{ height: 40 }} />
    <div style={{ display: 'flex', gap: 22, fontSize: 62, background: '#16304f', borderRadius: 24, padding: '26px 36px' }}>{words.map((w, i) => <span key={i} style={{ color: p > i ? C.yellow : 'transparent', borderBottom: `8px solid ${p > i ? AUDIO : C.dim}`, borderRadius: 4 }}>{w}</span>)}</div>
  </div>;
};

const B: BeatDef[] = [
  // ---------- HOOK ----------
  [0, (t, s) => <><Bg /><Layer>
      <rect x={160} y={200} width={900} height={560} rx={40} fill={C.panel} />
      {[0, 1, 2].map((i) => <rect key={i} x={200 + i * 290} y={240} width={250} height={260} rx={24} fill="#1d3a63" />)}
      {[0, 1, 2].map((i) => <rect key={`b${i}`} x={(200 + i * 290 - ((t * 260) % 900)) + (i < 0 ? 0 : 0)} y={420} width={60} height={20} rx={8} fill={C.dim} opacity={0.6} />)}
      <Person x={610} y={760} s={1.25} seated phones t={t} skin={SKIN[1]} shirt={C.teal} k={ease(t, 0.1, 0.5)} />
      <Wave x={1180} y={360} w={560} h={150} t={t} k={ease(t, 0.3)} prog={Math.min(1, t / 6.5)} />
    </Layer>
    <Progress x={1180} y={520} w={560} k={inout(t, 0.3, 1.6)} label="10-HOUR AUDIOBOOK" />
    {t > s(1) && <><Pill text="THE CHARACTERS ✓" x={1180} y={640} t0={s(1) + 0.4} bg={C.yellow} size={36} /><Pill text="THE PLOT ✓" x={1180} y={740} t0={s(1) + 1.3} bg={C.teal} size={36} /><Bubble text="…but the IDEAS though" x={1180} y={850} t0={s(1) + 2.3} size={34} /></>}
  </>],
  [2, (t, s) => <><SplitBg /><Layer><OpenBook x={480} y={560} s={1.25} k={pop(t, 0.1)} hl={inout(t, 0.3, 3)} /><Headphones x={1440} y={470} s={1.3} k={pop(t, s(3) - 0.2)} /><Wave x={1200} y={760} w={480} h={110} t={t} k={ease(t, s(3))} /></Layer>
    <H1 text="DID YOU READ IT?" x={140} y={130} size={76} color={PRINT} t0={0.1} />{t > s(3) - 0.3 && <H1 text="OR LISTEN TO IT?" x={1100} y={130} size={76} color={AUDIO} t0={s(3) - 0.2} />}</>],
  [4, (t, s) => <><Bg /><Layer>
      {[0, 1, 2].map((i) => <Person key={`l${i}`} x={300 + i * 170} y={900} s={0.9} book t={t + i} skin={SKIN[i]} shirt={PRINT} mouth="open" k={pop(t, 0.2 + i * 0.15)} />)}
      {[0, 1, 2].map((i) => <Person key={`r${i}`} x={1300 + i * 170} y={900} s={0.9} phones t={t + i * 2} skin={SKIN[i + 2]} shirt={AUDIO} mouth="open" k={pop(t, 0.5 + i * 0.15)} />)}
    </Layer>
    {['IT COUNTS!', 'NOT THE SAME!', 'SAME BOOK!', 'DIFFERENT SKILL!'].map((w, i) => <Bubble key={w} text={w} x={i % 2 ? 1180 + (i > 1 ? 200 : 0) : 180 + (i > 1 ? 260 : 0)} y={300 + (i > 1 ? 120 : 0) + Math.sin(t * 3 + i) * 10} t0={0.8 + i * 0.6} size={40} bg={i % 2 ? NO : YES} right={i % 2 === 1} />)}
    <H1 text="A POLITE LITTLE WAR" center y={120} size={84} />
    {t > s(5) && <Pill text="BOTH CAMPS HAVE A GOOD ARGUMENT" x={960} y={975} anchor="center" t0={s(5) + 0.4} bg={C.yellow} size={44} />}</>],
  // ---------- SETUP ----------
  [6, (t, s) => <><Bg /><H1 text="YOU'VE SEEN THIS ONE" size={76} />
    <Thread x={120} y={260} w={1100} hot={t > s(8) ? 3 : -1} items={[['bookclub_ann', 'Finished it on my walks!', 0.5, YES], ['↳ marcus_reads', "So you listened to it, then 🙂", 1.4, NO], ['jan_challenge', 'Does audio count for my 52 books?', s(7) + 0.5, C.yellow], ['curious_kim', "Isn't listening a bit like cheating?", s(8), C.red], ['↳ dev_pages', 'Same book, same words…', s(9), YES], ['↳ ruthless_rae', 'Not the same skill though', s(9) + 1.2, NO]]} />
    {t > s(7) && <><Pill text="BOOK CLUBS" x={1300} y={300} t0={s(7)} bg={C.panel2} fg={C.ink} size={38} /><Pill text="COMMENT SECTIONS" x={1300} y={400} t0={s(7) + 0.7} bg={C.panel2} fg={C.ink} size={38} /><Pill text="JANUARY CHALLENGES" x={1300} y={500} t0={s(7) + 1.6} bg={C.panel2} fg={C.ink} size={38} /></>}
    {t > s(9) && <><Layer><LoopArrow x={1530} y={790} r={90} rot={t * 90} /></Layer><Label text="one word, two meanings" x={1530} y={920} t0={s(9) + 1.8} size={36} color={C.ink} /></>}</>],
  [10, (t, s) => <><Bg panel /><H1 text="LET'S SLOW IT DOWN" size={80} />
    <FlipCard x={140} y={330} w={380} h={460} t0={s(11) + 0.2} front={'BEST CASE\nFOR YES'} color={YES} />
    <FlipCard x={560} y={330} w={380} h={460} t0={s(11) + 1.6} front={'BEST CASE\nFOR NO'} color={NO} />
    <FlipCard x={980} y={330} w={380} h={460} t0={s(12) + 0.2} front={'WHAT THE\nRESEARCH\nMEASURED'} color={C.ink} />
    <FlipCard x={1400} y={330} w={380} h={460} t0={s(13)} flip={0} front="" />
    {t > s(13) && <Label text="no verdict" x={1590} y={820} t0={s(13) + 0.5} size={34} color={C.red} />}{t > s(14) && <Label text="a question for you" x={1590} y={870} t0={s(14) + 0.3} size={34} color={C.yellow} />}</>],
  // ---------- CH1 TWO MEANINGS ----------
  [15, () => <Chapter n={1} total={TOTAL} title={'TWO MEANINGS\nOF ONE WORD'} icon={<text y={30} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={84} fill={C.yellow}>READ?</text>} />],
  [16, (t, s) => { const crack = inout(t, 0.2, 0.8); return <><Bg /><H1 text={'"READING" CAN MEAN…'} size={70} />
    <div style={{ position: 'absolute', left: 120, top: 260, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: YES, opacity: ease(t, 0.4) }}>TAKING IN THE BOOK</div>
    <Layer><OpenBook x={420} y={600} s={0.9} k={pop(t, 0.6)} hl={inout(t, 1, 4)} /></Layer>
    {['THE STORY', 'THE IDEAS', 'THE ARGUMENT', 'HOW IT’S BUILT'].map((l, i) => <Pill key={l} text={l} x={800 + (i % 2) * 420} y={420 + Math.floor(i / 2) * 120} t0={s(17) + i * 0.7} bg={[C.yellow, YES, C.orange, C.blue][i]} size={40} />)}
    {t > s(18) && <><Layer><Person x={1000} y={1000} s={0.7} book t={t} skin={SKIN[2]} shirt={C.blue} mouth="open" /></Layer><Bubble text={"\"I'm reading a biography of Einstein\""} x={1080} y={700} t0={s(18) + 0.2} size={36} /></>}
    <div style={{ position: 'absolute', left: 0, top: 0, opacity: 1 - crack }} /></>; }],
  [19, (t, s) => <><Bg /><H1 text="…OR A SKILL" size={70} />
    <div style={{ position: 'absolute', left: 120, top: 260, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 60, color: NO, opacity: ease(t, 0.3) }}>RECOGNIZING WRITTEN WORDS</div>
    <Layer><Trace x={180} y={560} word="CAT" t={t} t0={s(20) + 0.3} per={0.6} size={170} /><Braille x={1100} y={560} word="READ" t={t} t0={s(20) + 2.6} per={0.45} cell={120} /></Layer>
    <Label text="in print" x={380} y={720} t0={s(20) + 0.5} size={36} color={C.ink} /><Label text="or in braille" x={1300} y={720} t0={s(20) + 2.6} size={36} color={C.ink} />
    {t > s(21) && <Pill text="WHAT A TEACHER OF SIX-YEAR-OLDS MEANS" x={120} y={840} t0={s(21)} bg={NO} size={38} />}{t > s(22) && <Pill text="TESTED AT SCHOOL" x={1250} y={840} t0={s(22)} bg={C.panel2} fg={C.ink} size={38} />}</>],
  [23, (t, s) => { const apart = inout(t, s(24), 1); return <><Bg />
    <div style={{ position: 'absolute', left: 960 - 520 - apart * 120, top: 240, width: 500, height: 150, borderRadius: 30, background: YES, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 44, color: C.bg, opacity: ease(t, 0.2) }}>TAKING IN THE BOOK</div>
    <div style={{ position: 'absolute', left: 980 + apart * 120, top: 240, width: 500, height: 150, borderRadius: 30, background: t > s(25) ? C.dim : NO, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 40, color: C.bg, opacity: ease(t, 0.4) }}>RECOGNIZING THE WORDS</div>
    <Layer>{t < s(24) ? <OpenBook x={960} y={680} s={0.9} k={pop(t, 0.3)} hl={inout(t, 0.5, 3)} /> : <><Headphones x={960} y={620} s={1.1} k={pop(t, s(24))} /><Wave x={760} y={850} w={400} h={90} t={t} /></>}
      {t > s(25) && <><Check x={960 - 270 - apart * 120} y={470} s={1.3} k={pop(t, s(25) + 0.3)} /><Label text="" x={0} y={0} /></>}</Layer>
    {t > s(23) + 0.6 && t < s(24) && <Label text="usually travel together" x={960} y={900} t0={1} size={40} color={C.ink} />}
    {t > s(25) && <Label text="mostly skipped" x={1230 + apart * 120} y={420} t0={s(25) + 1.2} size={36} color={C.sub} />}
    {t > s(26) && <Pill text="KEEP BOTH IN YOUR POCKET" x={960} y={950} anchor="center" t0={s(26)} bg={C.yellow} size={42} />}</>; }],
  // ---------- CH2 CASE FOR YES ----------
  [27, () => <Chapter n={2} total={TOTAL} title={'THE CASE\nFOR YES'} icon={<Headphones x={0} y={-40} s={1.1} color={YES} />} />],
  [28, (t, s) => <><SplitBg labels={false} /><Side kind="yes" t0={0.3} /><H1 text="AN UNABRIDGED AUDIOBOOK IS THE BOOK" size={60} y={140} />
    <SyncStrip t={t} t0={0.6} />
    {['SAME WORDS', 'SAME ORDER', 'SAME CHAPTERS'].map((l, i) => <Pill key={l} text={`✓ ${l}`} x={120 + i * 560} y={720} t0={s(29) + i * 0.8} bg={YES} size={42} />)}
    {t > s(30) && <><Layer><ClosedBook x={1700} y={890} s={0.75} k={pop(t, s(30))} color={C.red} tag="ABRIDGED" /></Layer><Label text="abridged says so on the cover" x={1300} y={880} t0={s(30) + 0.6} size={32} color={C.ink} /></>}</>],
  [31, (t) => { const f = (t * 0.55) % 1; const pages = Math.min(3, Math.floor(t * 0.55)); return <><SplitBg /><Side kind="yes" t0={0.1} /><H1 text="THREE PAGES OF BUILD-UP…" size={64} y={130} />
    <Layer><OpenBook x={480} y={580} s={1.05} flip={pages < 3 ? f : 0} hl={pages < 3 ? f : 1} /><Headphones x={1440} y={500} s={1.0} /><Wave x={1200} y={720} w={480} h={100} t={t} prog={Math.min(1, t / 5.4)} /></Layer>
    <Label text={`page ${Math.min(3, pages + 1)} of 3`} x={480} y={800} t0={0} size={38} color={C.ink} /><Label text={`page ${Math.min(3, pages + 1)} of 3`} x={1440} y={800} t0={0} size={38} color={C.ink} />
    {pages >= 3 && <Pill text="…THEN THE TWIST, FOR BOTH" x={960} y={900} anchor="center" t0={5.4} bg={C.yellow} size={44} />}</>; }],
  [32, (t, s) => <><Bg /><Side kind="yes" t0={0.1} /><H1 text="AND YOU STILL DO THE WORK" size={72} />
    <Layer>
      {t < s(34) ? <>
        {[[420, 520, SKIN[0], C.teal, 'HERO'], [760, 520, SKIN[2], C.orange, 'SISTER'], [1100, 520, SKIN[4], C.red, 'UNCLE']].map(([x, y, sk, sh, n], i) => <g key={i}><Person x={x as number} y={(y as number) + 200} s={0.8} skin={sk as string} shirt={sh as string} t={t + i} k={pop(t, s(33) + i * 0.4)} mouth={i === 2 ? 'open' : 'smile'} /><text x={x as number} y={(y as number) + 260} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={32} fill={C.ink} opacity={ease(t, s(33) + i * 0.4)}>{n}</text></g>)}
        <path d={`M 420 470 C 560 380 640 380 760 470 C 880 380 980 380 1100 470`} stroke={C.yellow} strokeWidth={6} strokeDasharray="14 10" fill="none" opacity={ease(t, s(33) + 1.5)} />
      </> : <>
        {['CLAIM', 'EVIDENCE', 'CONCLUSION'].map((l, i) => <g key={l} transform={`translate(${380 + i * 420} 560) scale(${pop(t, s(34) + i * 0.5)})`}><rect x={-160} y={-70} width={320} height={140} rx={24} fill={C.panel2} /><text y={14} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={44} fill={C.ink}>{l}</text></g>)}
        {[0, 1].map((i) => <path key={i} d={`M ${545 + i * 420} 560 L ${635 + i * 420} 560`} stroke={C.yellow} strokeWidth={10} opacity={ease(t, s(34) + 0.6 + i * 0.5)} />)}
      </>}
    </Layer>
    {t > s(33) + 3 && t < s(34) && <Bubble text="wait… he's lying!" x={1170} y={330} t0={s(33) + 3} size={36} bg={C.red} fg={C.ink} />}
    {t > s(34) && <Pill text="DO YOU BUY IT?" x={1130} y={700} t0={s(34) + 2.2} bg={C.yellow} size={40} />}
    {t > s(35) && <Pill text="ISN'T THAT THE PART WE CARE ABOUT?" x={960} y={880} anchor="center" t0={s(35)} bg={YES} size={44} />}</>],
  [36, (t, s) => <><Bg /><Side kind="yes" t0={0.1} /><H1 text="PEOPLE WHO COUNT BOOKS" size={76} />
    <div style={{ position: 'absolute', left: 120, top: 300, width: 900, background: C.ink, color: C.bg, borderRadius: 26, padding: '30px 40px', boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900, opacity: ease(t, s(37)), scale: `${lerp(0.9, 1, ease(t, s(37)))}` }}>
      <div style={{ fontSize: 26, color: '#56627f' }}>A US READING SURVEY (PEW RESEARCH)</div>
      <div style={{ fontSize: 42, marginTop: 10 }}>Read or listened to a book in the past year?</div>
      <div style={{ display: 'flex', gap: 20, marginTop: 24 }}>{['PRINT', 'E-BOOK', 'AUDIOBOOK'].map((l, i) => <div key={l} style={{ background: [PRINT, C.teal, AUDIO][i], borderRadius: 20, padding: '10px 22px', fontSize: 32, opacity: ease(t, s(37) + 3 + i * 0.5) }}>✓ {l}</div>)}</div>
    </div>
    {t > s(38) && <div style={{ position: 'absolute', left: 1150, top: 320, width: 620, height: 520, background: C.panel, borderRadius: 40, border: `6px solid ${C.dim}`, fontFamily: 'Nunito', fontWeight: 900, padding: 40, boxSizing: 'border-box', scale: `${pop(t, s(38))}` }}>
      <div style={{ fontSize: 28, color: C.sub }}>MY READING CHALLENGE</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 30 }}><div style={{ width: 120, height: 160, borderRadius: 12, background: AUDIO }} /><div style={{ fontSize: 36, color: C.ink }}>🎧 Audiobook<br /><span style={{ color: C.green }}>✓ Finished</span></div></div>
      <div style={{ marginTop: 40, background: C.green, color: C.bg, borderRadius: 30, padding: '14px 24px', fontSize: 38, textAlign: 'center', scale: `${pop(t, s(38) + 1.5)}` }}>+1 BOOK</div>
    </div>}</>],
  [39, (t, s) => <><Bg /><Side kind="yes" t0={0.1} /><H1 text="IT FITS INTO THE DAY" size={76} />
    <Layer>
      <g opacity={ease(t, 0.3)}>
        <rect x={140} y={340} width={760} height={420} rx={36} fill={C.panel} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={140 + ((i * 260 - t * 200) % 1040 + 1040) % 1040 - 130} y={400} width={150} height={150} rx={18} fill="#2a5d88" />)}
        <rect x={140} y={340} width={760} height={420} rx={36} fill="none" stroke={C.dim} strokeWidth={10} />
        <Person x={520} y={760} s={0.95} seated phones t={t} skin={SKIN[3]} shirt={C.orange} />
      </g>
      <g opacity={ease(t, s(40) + 1.4)}>
        <path d="M 1050 700 L 1650 640 L 1680 660 L 1080 720 Z" fill={C.ink} /><line x1={1150} y1={712} x2={1110} y2={860} stroke={C.sub} strokeWidth={10} /><line x1={1580} y1={660} x2={1620} y2={860} stroke={C.sub} strokeWidth={10} />
        <g transform={`translate(${1300 + Math.sin(t * 2) * 140} 640)`}><path d="M -70 20 L 50 20 L 70 -10 L -40 -30 Z" fill={C.sub} /><rect x={-20} y={-60} width={40} height={30} rx={8} fill={C.ink} /></g>
        <Person x={1760} y={880} s={0.8} phones t={t} skin={SKIN[0]} shirt={C.teal} />
      </g>
    </Layer>
    {t > 0.3 && <Progress x={140} y={800} w={760} k={Math.min(1, (t - 0.3) / 9)} label="TRAIN RIDE" color={AUDIO} />}
    {t > s(40) + 1.4 && <Progress x={1050} y={900} w={640} k={Math.min(1, (t - s(40) - 1.4) / 6)} label="IRONING" color={AUDIO} />}
    {t > s(41) && <Pill text="🚗 DRIVING? THE ROAD COMES FIRST" x={960} y={240} anchor="center" t0={s(41)} bg={C.red} fg={C.ink} size={38} />}</>],
  [42, (t, s) => <><Bg /><Side kind="yes" t0={0.1} /><H1 text="HISTORY'S ON THIS SIDE TOO" size={72} />
    <Layer>
      {t < s(44) ? <g opacity={ease(t, s(43))}>
        <path d="M 640 800 L 680 720 L 720 800 Z" fill={C.orange} /><path d={`M 660 790 Q ${680 + Math.sin(t * 8) * 10} ${700 + Math.sin(t * 5) * 8} 700 790`} fill={C.yellow} />
        <Person x={680} y={700} s={0.85} t={t} skin={SKIN[2]} shirt={C.red} mouth="open" book />
        {[[380, 860, SKIN[0], C.teal], [500, 900, SKIN[3], C.blue], [880, 900, SKIN[4], C.green], [1000, 860, SKIN[1], C.yellow]].map(([x, y, sk, sh], i) => <Person key={i} x={x as number} y={y as number} s={0.7} seated t={t + i} skin={sk as string} shirt={sh as string} />)}
      </g> : <g>
        <Record x={700} y={600} r={220} t={t} k={pop(t, s(44))} label="TALKING BOOK" />
        <rect x={980} y={420} width={420} height={360} rx={30} fill={C.panel2} opacity={ease(t, s(45))} />
        <text x={1190} y={540} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={110} fill={C.yellow} opacity={ease(t, s(45))}>1934</text>
        <text x={1190} y={620} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.ink} opacity={ease(t, s(45) + 0.6)}>talking books</text>
        <text x={1190} y={670} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.ink} opacity={ease(t, s(45) + 0.6)}>for blind readers</text>
        <text x={1190} y={720} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.sub} opacity={ease(t, s(45) + 1.2)}>made in the US, on records</text>
      </g>}
    </Layer>
    {t > s(43) && t < s(44) && <Label text="read aloud at home, or told by a storyteller" x={690} y={950} t0={s(43) + 1} size={34} color={C.ink} />}
    {t > s(44) && <Pill text="AN ACCESSIBILITY TOOL" x={980} y={820} t0={s(44) + 0.6} bg={YES} size={36} />}</>],
  [46, (t, s) => <><Bg /><Side kind="yes" t0={0.1} /><H1 text="READING OUT LOUD WAS NORMAL" size={66} />
    <Layer>
      <Person x={520} y={880} s={1.25} t={t} skin={SKIN[0]} shirt={C.orange} mouth="open" book k={pop(t, 0.2)} />
      {t > s(47) && <Person x={1250} y={880} s={1.25} t={0} skin={SKIN[1]} shirt="#7a5cc7" mouth="shh" book k={pop(t, s(47) + 1.5)} />}
    </Layer>
    <Label text="out loud" x={520} y={920} t0={0.6} size={36} color={C.ink} />
    {t > s(47) && <><Bubble text="Augustine: Ambrose reads silently!" x={300} y={300} t0={s(47) + 0.3} size={36} bg={C.yellow} /><Label text="bishop of Milan · voice and tongue still" x={1250} y={920} t0={s(47) + 3.5} size={32} color={C.ink} /><Label text="about 1,600 years ago" x={1250} y={300} t0={s(47) + 1.2} size={34} color={C.sub} /></>}
    {t > s(48) && <Pill text="HISTORIANS ARGUE HOW UNUSUAL" x={1060} y={400} t0={s(48)} bg={C.panel2} fg={C.ink} size={34} />}
    {t > s(49) && <Pill text="READING + LISTENING: NOT ALWAYS SEPARATE BOXES" x={960} y={1000} anchor="center" t0={s(49)} bg={YES} size={36} />}</>],
  // ---------- CH3 CASE FOR NO ----------
  [50, () => <Chapter n={3} total={TOTAL} title={'THE CASE\nFOR NO'} icon={<text y={40} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={130} fill={NO}>ABC</text>} />],
  [51, (t, s) => <><Bg /><Side kind="no" t0={0.1} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 92, color: C.sub, opacity: ease(t, 0.1) }}>"AUDIOBOOKS ARE LAZY"</div>
    <div style={{ position: 'absolute', left: 520, top: 380, width: 880 * inout(t, 0.9, 0.5), height: 14, background: C.red, borderRadius: 7 }} />
    {t > s(52) && <Pill text="A CLAIM ABOUT A SPECIFIC SKILL" x={960} y={580} anchor="center" t0={s(52)} bg={NO} size={56} />}</>],
  [53, (t, s) => { const z = t > s(59) ? pop(t, s(59) + 0.6) : 0; return <><Bg /><Side kind="no" t0={0.1} /><H1 text="THE SIMPLE VIEW OF READING" size={70} />{t > s(54) && <Sub text="Gough & Tunmer, 1986 · a model reading researchers use" t0={s(54)} y={210} size={34} />}
    <Block text={'DECODING'} x={120} y={380} w={500} color={NO} t0={s(55) + 0.3} zero={z} />
    <div style={{ position: 'absolute', left: 640, top: 400, fontFamily: 'Fredoka', fontSize: 100, color: C.ink, opacity: ease(t, s(55) + 0.8) }}>×</div>
    <Block text={'LANGUAGE\nCOMPREHENSION'} x={730} y={380} w={500} color={YES} t0={s(55) + 0.8} />
    <div style={{ position: 'absolute', left: 1250, top: 400, fontFamily: 'Fredoka', fontSize: 100, color: C.ink, opacity: ease(t, s(55) + 1.3) }}>=</div>
    <Block text={'READING\nCOMPREHENSION'} x={1340} y={380} w={460} color={C.yellow} t0={s(55) + 1.3} off={z} zero={z} />
    {t > s(56) && t < s(57) && <><Layer><Trace x={180} y={720} word="DOG" t={t} t0={s(56) + 1.6} per={0.6} size={110} /></Layer><Label text="letters on the page → the words they stand for" x={420} y={800} t0={s(56) + 2} size={32} color={C.ink} anchor="left" /></>}
    {t > s(57) && t < s(58) && <Label text="understanding words and sentences once you have them" x={980} y={580} t0={s(57) + 0.4} size={32} color={C.ink} />}
    {t > s(58) && <Pill text="YOU NEED BOTH" x={960} y={700} anchor="center" t0={s(58)} bg={C.ink} size={48} />}
    {t > s(59) && <Pill text="ONE MISSING → IT FALLS OVER" x={960} y={830} anchor="center" t0={s(59) + 0.8} bg={C.red} fg={C.ink} size={44} />}</>; }],
  [60, (t, s) => { const lift = inout(t, s(61), 1.2); return <><Bg /><Side kind="no" t0={0.1} /><H1 text="NOW ADD AN AUDIOBOOK" size={70} />
    <Block text={'DECODING'} x={120} y={300} w={460} color={NO} t0={0.3} dx={lift * 1170} dy={lift * 260} size={36} />
    <Block text={'LANGUAGE\nCOMPREHENSION'} x={120} y={500} w={460} color={YES} t0={0.5} size={36} />
    <Layer>
      <Person x={1520} y={1010} s={0.7} t={t} skin={SKIN[4]} shirt="#7a5cc7" mouth="open" book k={pop(t, s(61) - 0.3)} />
      <Person x={860} y={980} s={0.8} phones t={t} skin={SKIN[2]} shirt={C.teal} k={pop(t, 0.6)} />
      {t > s(62) && <Eye x={860} y={560} s={0.8} k={pop(t, s(62))} closed={inout(t, s(62) + 0.6, 0.5)} />}
      {t > s(63) && <Ear x={1040} y={680} s={0.9} k={pop(t, s(63))} />}
    </Layer>
    <Label text="narrator" x={1760} y={980} t0={s(61)} size={30} color={C.ink} /><Label text="listener" x={860} y={1000} t0={0.8} size={30} color={C.ink} />
    {t > s(62) && <Label text="never sees the spelling" x={860} y={430} t0={s(62) + 0.8} size={32} color={C.ink} />}
    {t > s(64) && <Pill text="A REAL SKILL ✓" x={120} y={720} t0={s(64)} bg={YES} size={40} />}
    {t > s(65) && <><Pill text="LISTENING COMPREHENSION" x={120} y={820} t0={s(65) + 0.6} bg={AUDIO} size={38} /><Pill text="READING = FROM PRINT" x={120} y={920} t0={s(65) + 2.6} bg={NO} size={38} /></>}</>; }],
  [66, (t, s) => <><Bg /><Side kind="no" t0={0.1} /><H1 text="THIS MATTERS MOST FOR KIDS" size={70} />
    <Layer>
      <Person x={480} y={940} s={0.75} phones t={t} skin={SKIN[1]} shirt={C.yellow} k={pop(t, s(67))} />
      {Array.from({ length: 10 }).map((_, i) => <ClosedBook key={i} x={700 + (i % 5) * 34} y={880 - Math.floor(i / 5) * 60} s={0.25} rot={90} color={[C.teal, C.orange, C.blue, C.red, C.green][i % 5]} k={pop(t, s(67) + 0.5 + i * 0.12)} />)}
      {t > s(68) && <Trace x={1050} y={640} word="CAT" t={t} t0={s(68) + 0.6} per={0.7} size={150} />}
    </Layer>
    {['dragon', 'enormous', 'whisper', 'curious'].map((w, i) => <Label key={w} text={w} x={360 + i * 120} y={360 + (i % 2) * 70 - (t - s(67)) * 6} t0={s(67) + 1.5 + i * 0.4} size={34} color={C.yellow} />)}
    {t > s(67) && <Pill text="BIG VOCABULARY + LOVE OF STORIES" x={160} y={470} t0={s(67) + 3} bg={YES} size={34} />}
    {t > s(68) && <Pill text="STILL NEEDS PRACTICE WITH PRINT" x={1000} y={830} t0={s(68) + 2} bg={NO} size={36} />}</>],
  [69, (t, s) => <><Bg /><Side kind="no" t0={0.1} /><H1 text="WATCH THE TWO SKILLS COME APART" size={62} />
    <Layer>{['AGE 6', 'AGE 9', 'AGE 12', 'TEEN'].map((a, i) => { const L = [390, 450, 495, 525][i], R = [135, 300, 435, 510][i]; const k = inout(t, s(70) + i * 0.8, 0.8); return <g key={a}>
      <rect x={240 + i * 400} y={900 - L * k} width={120} height={L * k} rx={14} fill={AUDIO} /><rect x={380 + i * 400} y={900 - R * k} width={120} height={R * k} rx={14} fill={PRINT} />
      <text x={370 + i * 400} y={960} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.ink} opacity={k}>{a}</text>
      {t > s(72) && i === 0 && <g opacity={ease(t, s(72))}><line x1={510} y1={900 - L} x2={510} y2={900 - R} stroke={C.yellow} strokeWidth={8} strokeDasharray="10 8" /><text x={530} y={900 - (L + R) / 2} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.yellow}>gap</text></g>}
    </g>; })}</Layer>
    <Pill text="UNDERSTANDS WHEN HEARD" x={160} y={240} t0={s(70) + 0.3} bg={AUDIO} size={32} /><Pill text="CAN READ ALONE" x={750} y={240} t0={s(70) + 0.8} bg={PRINT} size={32} />
    {t > s(71) && <Label text="researchers expect the gap to shrink as decoding becomes automatic" x={960} y={330} t0={s(71) + 1} size={32} color={C.ink} />}
    {t > s(72) && <Pill text="THE GAP = DECODING STILL BEING LEARNED" x={120} y={1000} t0={s(72) + 1} bg={NO} size={34} />}
    <Note text="illustration, not data" /></>],
  // ---------- CH4 EDGE CASES ----------
  [73, () => <Chapter n={4} total={TOTAL} title={'THE EDGE\nCASES'} icon={<QMark x={0} y={10} s={1} k={1} />} />],
  [74, (t, s) => <><Bg /><Side kind="both" t0={0.1} /><H1 text="BRAILLE" size={84} />
    <Layer><Braille x={420} y={600} word="BOOK" t={t} t0={s(75) + 0.4} per={0.7} cell={150} /></Layer>
    {t > s(76) && <Pill text="NOBODY SAYS THAT ISN'T READING" x={960} y={790} anchor="center" t0={s(76)} bg={C.ink} size={40} />}
    {t > s(77) && <Pill text="NO EYES NEEDED → YES SIDE" x={140} y={910} t0={s(77) + 0.3} bg={YES} size={36} />}
    {t > s(78) && <Pill text="YOU DECODE THE SYMBOLS → NO SIDE" x={980} y={910} t0={s(78) + 0.5} bg={NO} size={36} />}</>],
  [79, (t, s) => <><SplitBg /><Side kind="both" t0={0.1} /><H1 text="DYSLEXIA" size={84} y={110} />
    <Layer>
      <Trace x={160} y={520} word="NOVEL" t={t} t0={s(80) + 0.5} per={1.1} size={120} wobble={4} />
      {t > s(80) + 2 && <Calendar x={480} y={780} t={t} t0={s(80) + 2} s={0.8} rate={1.4} max={6} />}
      {t > s(81) && <><Headphones x={1440} y={440} s={0.9} k={pop(t, s(81))} /><ClosedBook x={1440} y={760} s={0.8} k={pop(t, s(81) + 0.4)} color={AUDIO} /><Wave x={1220} y={620} w={440} h={70} t={t} k={ease(t, s(81))} /></>}
    </Layer>
    {t > s(80) + 2 && <Label text="slow, tiring decoding" x={480} y={930} t0={s(80) + 2.4} size={32} color={C.ink} />}
    {t > s(81) && <Label text="same book, at the pace of the story" x={1440} y={930} t0={s(81) + 1} size={32} color={C.ink} />}
    {t > s(82) && <Pill text="MANY SAY THEY READ IT → YES" x={1010} y={260} t0={s(82)} bg={YES} size={32} />}
    {t > s(83) && <Pill text="THE NARRATOR DID THE DECODING → NO" x={50} y={260} t0={s(83) + 1.6} bg={NO} size={32} />}</>],
  [84, (t, s) => { const up = t > s(89) ? inout(t, s(89) + 0.3, 0.5) : 0; return <><Bg /><Side kind="both" t0={0.1} /><H1 text="READING ALONG" size={84} />
    <Layer><OpenBook x={620} y={600} s={1.1} k={pop(t, s(85))} hl={inout(t, s(85) + 0.5, 7) * (1 - up * 0)} /><Headphones x={1320} y={470} s={0.85} k={pop(t, s(85) + 0.4)} /><Wave x={1120} y={700} w={420} h={80} t={t} k={ease(t, s(85) + 0.4)} />
      {t > s(89) && <Person x={1580} y={1000} s={0.6} book t={t} skin={SKIN[3]} shirt={C.teal} eyesUp={up} />}</Layer>
    {t > s(86) && <Pill text="DECODING + LISTENING = READING?" x={160} y={800} t0={s(86) + 0.5} bg={C.yellow} size={36} />}
    {t > s(87) && <StudyCard x={160} y={880} w={760} t0={s(87) + 0.3} year="2023 REVIEW" lines={['reading along: only a small boost vs reading alone']} />}
    {t > s(88) && <><div style={{ position: 'absolute', left: 1120, top: 270, fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, color: C.ink, opacity: ease(t, s(88)) }}>READ <span style={{ color: C.yellow }}>· · · · ·</span> LISTEN</div><div style={{ position: 'absolute', left: 1240 + Math.sin(t * 4) * 60, top: 250, width: 8, height: 80, background: C.yellow, opacity: ease(t, s(88)) }} /></>}
    {t > s(89) && <Label text="glance up for a minute…" x={1580} y={760} t0={s(89) + 0.6} size={30} color={C.ink} />}</>; }],
  [90, (t, s) => <><Bg panel /><H1 text="SO… TEST THEM" size={84} center y={260} />
    <Layer><Person x={640} y={900} s={0.9} book t={t} skin={SKIN[0]} shirt={PRINT} k={pop(t, 0.4)} /><text x={960} y={700} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={110} fill={C.yellow} opacity={ease(t, s(91))}>VS</text><Person x={1280} y={900} s={0.9} phones t={t} skin={SKIN[2]} shirt={AUDIO} k={pop(t, 0.7)} /></Layer>
    <Label text="readers" x={640} y={930} t0={0.6} size={36} color={C.ink} /><Label text="listeners" x={1280} y={930} t0={0.9} size={36} color={C.ink} /></>],
  // ---------- CH5 STUDIES ----------
  [92, () => <Chapter n={5} total={TOTAL} title={'WHAT THE\nSTUDIES FOUND'} icon={<g><rect x={-110} y={-140} width={220} height={280} rx={20} fill={C.ink} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-80} y={-100 + i * 60} width={30} height={30} rx={6} fill={C.green} /><rect x={-30} y={-92 + i * 60} width={110} height={14} rx={7} fill={C.dim} /></g>)}</g>} />],
  [93, (t) => { const m = inout(t, 0.2, 1.2); return <><SplitBg merge={m} labels /><Side kind="research" t0={0.4} /><H1 text="SAME TEXT · PRINT OR AUDIO · THEN A QUIZ" size={56} y={140} />
    <Layer><OpenBook x={lerp(480, 560, m)} y={560} s={0.8} hl={(t * 0.3) % 1} /><Headphones x={lerp(1440, 1000, m)} y={500} s={0.8} /><path d="M 1180 560 L 1300 560" stroke={C.yellow} strokeWidth={10} opacity={ease(t, 2)} /><path d="M 1290 540 L 1320 560 L 1290 580" stroke={C.yellow} strokeWidth={10} fill="none" opacity={ease(t, 2)} />
      <g transform={`translate(1500 560) scale(${pop(t, 2.2)})`}><rect x={-120} y={-160} width={240} height={320} rx={20} fill={C.ink} />{[0, 1, 2, 3].map((i) => <g key={i}><circle cx={-70} cy={-100 + i * 70} r={18} fill={t > 2.8 + i * 0.4 ? C.green : C.dim} /><rect x={-40} y={-108 + i * 70} width={130} height={14} rx={7} fill={C.dim} /></g>)}</g></Layer></>; }],
  [94, (t, s) => <><SplitBg merge={1} labels={false} /><Side kind="research" t0={0.1} /><H1 text="A 2016 STUDY" size={76} />
    <Layer>{[['SCREEN', PRINT, 'book'], ['AUDIO', AUDIO, 'phones'], ['BOTH', C.teal, 'both']].map(([l, c, m], i) => <g key={l as string}>
      {[0, 1, 2].map((j) => <Person key={j} x={220 + i * 560 + j * 90} y={620} s={0.45} skin={SKIN[(i + j) % 5]} shirt={c as string} book={m !== 'phones'} phones={m !== 'book'} t={t + j} k={pop(t, 0.6 + i * 0.4 + j * 0.1)} />)}
      <text x={310 + i * 560} y={680} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={36} fill={c as string} opacity={ease(t, 0.8 + i * 0.4)}>{l}</text>
      {[0, 1].map((w) => { const h = [[300, 296, 305], [262, 255, 260]][w][i]; const k = inout(t, s(96) + w * 2.5, 1); return <g key={w}><rect x={200 + i * 560 + w * 120} y={1000 - h * 0.85 * k} width={100} height={h * 0.85 * k} rx={12} fill={c as string} opacity={w ? 0.6 : 1} /></g>; })}
    </g>)}</Layer>
    {t > s(96) && <><Label text="tested straight away" x={1720} y={720} t0={s(96)} size={28} color={C.ink} /><Label text="…and 2 weeks later" x={1720} y={770} t0={s(96) + 2.5} size={28} color={C.sub} /></>}
    <StudyCard x={1150} y={230} w={680} t0={s(94) + 1.8} year="2016" lines={['91 adults · one nonfiction book', ...(t > s(96) + 4 ? ['no clear difference between groups'] : [])]} color={C.yellow} />
    <Note text="bars: illustration of 'no clear difference', not the study's numbers" /></>],
  [97, (t, s) => <><SplitBg merge={1} labels={false} /><Side kind="research" t0={0.1} /><H1 text="A 2019 BRAIN STUDY" size={76} />
    <Layer><Brain x={560} y={600} s={1.1} k={pop(t, s(98))} glow={ease(t, s(99), 1)} t={t} /><Brain x={1360} y={600} s={1.1} k={pop(t, s(98) + 0.5)} glow={ease(t, s(99) + 0.3, 1)} t={t} />
      <Headphones x={560} y={300} s={0.5} k={pop(t, s(98) + 0.8)} /><OpenBook x={1360} y={310} s={0.35} k={pop(t, s(98) + 1.2)} /></Layer>
    <Label text="listening" x={560} y={820} t0={s(98) + 1} size={36} color={C.ink} /><Label text="reading the same stories" x={1360} y={820} t0={s(98) + 1.4} size={36} color={C.ink} />
    {t > s(98) && <StudyCard x={120} y={900} w={700} t0={s(98) + 2} year="BERKELEY · 9 ADULTS" lines={[]} color={C.yellow} />}
    {t > s(99) && <Pill text="MEANING MAPS: VERY SIMILAR" x={1360} y={930} anchor="center" t0={s(99) + 1} bg={C.yellow} size={40} />}
    <Note text="illustration" /></>],
  [100, (t, s) => { const g = inout(t, s(101) + 0.5, 1.4); return <><SplitBg merge={1} labels={false} /><Side kind="research" t0={0.1} /><H1 text="NOT EVERY RESULT AGREES" size={70} />
    <Layer>{Array.from({ length: 46 }).map((_, i) => { const x0 = 200 + (i * 137) % 1500, y0 = 300 + (i * 89) % 500; const x1 = 820 + (i % 23) * 12 + Math.sin(i * 3.1) * 20, y1 = 560 + Math.floor(i / 23) * 40; return <circle key={i} cx={lerp(x0, x1, g)} cy={lerp(y0, y1, g)} r={14} fill={i % 2 ? PRINT : AUDIO} opacity={pop(t, s(101) + i * 0.012)} />; })}
      {t > s(102) && <g opacity={ease(t, s(102))}><line x1={960} y1={480} x2={960} y2={700} stroke={C.ink} strokeWidth={6} strokeDasharray="12 10" /></g>}</Layer>
    {t > s(101) && <Label text="46 studies pooled (2022 review)" x={960} y={760} t0={s(101) + 1.4} size={36} color={C.ink} />}
    {t > s(102) && <Pill text="OVERALL: NO RELIABLE GAP" x={960} y={850} anchor="center" t0={s(102) + 0.6} bg={C.ink} size={44} />}
    {t > s(103) && <Pill text="…BUT READING EDGED AHEAD IN TWO CASES" x={960} y={960} anchor="center" t0={s(103) + 0.3} bg={C.yellow} size={36} />}</>; }],
  [104, (t, s) => <><SplitBg merge={1} labels={false} /><Side kind="research" t0={0.1} /><H1 text="TWO SITUATIONS" size={76} />
    <div style={{ position: 'absolute', left: 120, top: 260, width: 800, background: C.panel, borderRadius: 30, padding: 30, boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900, opacity: ease(t, 0.2) }}><div style={{ fontSize: 30, color: C.sub }}>1</div><div style={{ fontSize: 44, color: C.ink }}>READERS SET THEIR OWN PACE</div></div>
    <Layer><OpenBook x={520} y={640} s={0.7} hl={0.4 + Math.sin(t * 1.5) * 0.2} k={pop(t, 0.6)} /><path d="M 380 790 C 330 750 330 700 380 670" stroke={C.yellow} strokeWidth={8} fill="none" opacity={ease(t, 1.5)} /><path d="M 370 690 L 385 665 L 405 690" stroke={C.yellow} strokeWidth={8} fill="none" opacity={ease(t, 1.5)} /></Layer>
    {t > s(105) && <div style={{ position: 'absolute', left: 1000, top: 260, width: 800, background: C.panel, borderRadius: 30, padding: 30, boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900, opacity: ease(t, s(105)) }}><div style={{ fontSize: 30, color: C.sub }}>2</div><div style={{ fontSize: 40, color: C.ink }}>QUESTIONS WHERE YOU WORK SOMETHING OUT</div><div style={{ fontSize: 30, color: C.sub, marginTop: 14 }}>not just recalling a fact</div></div>}
    {t > s(105) && <Layer><g transform={`translate(1400 680) scale(${pop(t, s(105) + 1)})`}><rect x={-200} y={-90} width={400} height={180} rx={20} fill={C.ink} /><text y={-20} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.bg}>Why did she leave?</text><text y={40} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={28} fill="#56627f">(not: what was her name?)</text></g></Layer>}
    {t > s(106) && <><Layer><Controls x={170} y={940} s={0.9} k={pop(t, s(106))} dim /></Layer><Pill text="MOST STUDIES: LISTENERS COULDN'T PAUSE OR REWIND" x={420} y={905} t0={s(106) + 0.4} bg={C.red} fg={C.ink} size={30} /><Label text="real audiobook apps can" x={1400} y={985} t0={s(106) + 3} size={30} color={C.ink} /></>}</>],
  [107, (t, s) => <><SplitBg merge={1} labels={false} /><Side kind="research" t0={0.1} /><H1 text="A FAIRLY CALM PICTURE" size={76} />
    <Bar label="READING" value={0.9} max={1} y={340} color={PRINT} t0={s(108)} w={1100} /><Bar label="LISTENING" value={0.88} max={1} y={470} color={AUDIO} t0={s(108) + 0.3} w={1100} />
    {t > s(108) && <Label text="for a lot of material: about the same" x={1500} y={430} t0={s(108) + 1.4} size={34} color={C.ink} />}
    {t > s(109) && <><Pill text="TEXT THAT MAKES YOU WORK IT OUT → SMALL EDGE FOR PRINT" x={120} y={660} t0={s(109) + 0.5} bg={C.yellow} size={36} /><Label text="maybe: easier to slow down and go back" x={120} y={780} anchor="left" t0={s(109) + 3} size={34} color={C.ink} /></>}
    <Note text="illustration, not a measured score" /></>],
  // ---------- CH6 THE CATCH ----------
  [110, () => <Chapter n={6} total={TOTAL} title={'THE CATCH'} icon={<g><circle cx={-60} cy={0} r={60} fill="none" stroke={C.teal} strokeWidth={20} /><circle cx={60} cy={0} r={60} fill="none" stroke={C.orange} strokeWidth={20} /></g>} />],
  [111, (t, s) => <><Bg /><H1 text="SIMILAR SCORES = GAME OVER?" size={72} />
    <Bar label="READING" value={0.9} max={1} y={330} color={PRINT} t0={0.3} w={1000} /><Bar label="LISTENING" value={0.88} max={1} y={450} color={AUDIO} t0={0.5} w={1000} />
    <Pill text="SO LISTENING IS READING?" x={120} y={610} t0={2} bg={YES} size={44} />
    {t > s(112) && <><Pill text="HANG ON." x={1300} y={610} t0={s(112)} bg={NO} size={60} /><Layer><g transform={`translate(1650 990) rotate(${Math.sin(t * 6) * 6}) scale(${pop(t, s(112) + 0.3)})`}><rect x={-60} y={-110} width={120} height={170} rx={50} fill={SKIN[0]} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-58 + i * 30} y={-200} width={26} height={110} rx={13} fill={SKIN[0]} />)}</g></Layer></>}</>],
  [113, (t, s) => { const p = Math.min(1, Math.max(0, (t - s(114)) / 3.5)); const pc = Math.min(1, Math.max(0, (t - s(114)) / 2.2)); return <><Bg /><Layer>
      <line x1={0} y1={940} x2={1920} y2={940} stroke={C.dim} strokeWidth={6} />
      <Restaurant x={1650} y={940} s={1.1} k={pop(t, 0.3)} />
      {t > s(114) - 0.2 && <><Walker x={lerp(180, 1300, p)} y={940} t={p < 1 ? t : 0.1} s={0.9} color={C.teal} /><Cyclist x={lerp(-300, 1090, pc)} y={940} t={pc < 1 ? t : 0} s={0.75} color={C.orange} /></>}
      {t > s(116) && <g opacity={ease(t, s(116))}><Check x={1650} y={600} s={1.2} k={pop(t, s(116) + 0.4)} /></g>}
    </Layer>
    <H1 text="SAME PLACE, DIFFERENT ROUTES" size={70} />
    {t > s(114) && <><Label text="walks" x={lerp(180, 1300, p)} y={980} t0={s(114)} size={30} color={C.teal} /><Label text="cycles" x={lerp(-300, 1090, pc)} y={980} t0={s(114)} size={30} color={C.orange} /></>}
    {t > s(115) && <Pill text="CYCLING ISN'T A KIND OF WALKING" x={120} y={300} t0={s(115)} bg={NO} size={40} />}
    {t > s(116) && <Pill text="…BUT THE CYCLIST STILL MADE IT TO DINNER" x={120} y={420} t0={s(116) + 0.3} bg={YES} size={40} />}</>; }],
  [117, (t, s) => <><Bg /><H1 text="THE WHOLE DISAGREEMENT" size={72} />
    <div style={{ position: 'absolute', left: 120, top: 300, width: 800, height: 420, background: C.panel, borderRadius: 30, borderTop: `14px solid ${YES}`, padding: 34, boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900, opacity: ease(t, s(118)) }}><div style={{ fontSize: 30, color: YES }}>YES SIDE</div><div style={{ fontSize: 56, color: C.ink, fontFamily: 'Fredoka' }}>THE DESTINATION</div><div style={{ fontSize: 34, color: C.sub, marginTop: 16 }}>Did you understand and remember the book?</div></div>
    <div style={{ position: 'absolute', left: 1000, top: 300, width: 800, height: 420, background: C.panel, borderRadius: 30, borderTop: `14px solid ${NO}`, padding: 34, boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900, opacity: ease(t, s(119)) }}><div style={{ fontSize: 30, color: NO }}>NO SIDE</div><div style={{ fontSize: 56, color: C.ink, fontFamily: 'Fredoka' }}>THE ROUTE</div><div style={{ fontSize: 34, color: C.sub, marginTop: 16 }}>Did you recognize the written words yourself?</div></div>
    {t > s(120) && <Pill text="STUDIES: DESTINATIONS OFTEN LOOK SIMILAR" x={120} y={770} t0={s(120)} bg={YES} size={34} />}
    {t > s(121) && <Pill text="NOT: THE ROUTES ARE THE SAME" x={1000} y={860} t0={s(121)} bg={NO} size={34} />}
    {t > s(122) && <><Layer><LoopArrow x={600} y={980} r={60} sw={13} rot={t * 120} /></Layer><Label text="same data, both keep their answer" x={1020} y={1000} t0={s(122) + 0.8} size={30} color={C.ink} /></>}</>],
  // ---------- CH7 WHAT'S DIFFERENT ----------
  [123, () => <Chapter n={7} total={TOTAL} title={"WHAT'S DIFFERENT\nANYWAY"} icon={<g><rect x={-170} y={-100} width={150} height={200} rx={16} fill={PRINT} /><g transform="translate(90 -10) scale(0.6)"><Headphones x={0} y={0} /></g></g>} />],
  [124, (t, s) => <><SplitBg /><H1 text="IN PRINT…" size={60} x={80} y={110} color={PRINT} />
    <Layer><OpenBook x={480} y={520} s={1.0} hl={t < 2.5 ? 0.3 : t < 4 ? lerp(0.3, 0.05, inout(t, 2.5, 0.6)) : Math.min(1, 0.05 + (t - 4) * 0.4)} />
      <circle cx={340} cy={420} r={30} fill={C.yellow} opacity={0.4 + 0.3 * Math.sin(t * 5)} /></Layer>
    {['LINGER', 'GLANCE BACK', 'SKIM'].map((l, i) => <Pill key={l} text={l} x={[80, 320, 680][i]} y={760} t0={0.4 + i * 1.5} bg={PRINT} size={34} />)}
    {t > s(125) && <><H1 text="…AND IN AUDIO" size={60} x={1040} y={110} color={AUDIO} t0={s(125)} /><Layer><Controls x={1150} y={430} k={pop(t, s(125) + 0.2)} paused={Math.floor(t * 1.2) % 2 === 0} /><Dial x={1650} y={420} r={100} v={lerp(1, 1.5, inout(t, s(125) + 2, 0.8))} k={pop(t, s(125) + 1.6)} />
      <rect x={1060} y={720} width={760} height={16} rx={8} fill={C.dim} /><circle cx={1440 + Math.sin(t * 3.5) * 220} cy={728} r={22} fill={C.yellow} /></Layer>
      <Label text="hunting for one sentence…" x={1440} y={770} t0={s(125) + 3} size={32} color={C.ink} /></>}</>],
  [126, (t, s) => { const drift = inout(t, 0.6, 1.4); return <><Bg /><H1 text="IT'S EASIER TO DRIFT" size={76} />
    <Layer><Person x={560} y={980} s={1.0} phones t={t} skin={SKIN[4]} shirt={C.blue} eyesUp={drift} /><Wave x={180} y={360} w={760} h={110} t={t} />
      <Thought x={lerp(560, 1250, drift)} y={lerp(560, 520, drift)} s={1.1} k={pop(t, 0.6)}><text y={-30} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.bg}>milk · eggs</text><text y={20} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.bg}>did I lock…</text></Thought></Layer>
    {t > 2.2 && <Label text="a paragraph slips past" x={560} y={460} t0={2.2} size={32} color={C.sub} />}
    {t > s(127) && <StudyCard x={1060} y={760} w={760} t0={s(127)} year="2013 LAB STUDY" lines={['minds wandered more while listening', 'and people remembered less']} color={C.yellow} />}
    {t > s(128) && <><Pill text="🍳 COOKING" x={120} y={260} t0={s(128) + 1.8} bg={C.panel2} fg={C.ink} size={34} /><Pill text="📱 MESSAGES" x={420} y={260} t0={s(128) + 2.4} bg={C.panel2} fg={C.ink} size={34} /></>}</>; }],
  [129, (t, s) => <><SplitBg /><H1 text="AUDIO HAS ITS OWN TRICKS" size={64} y={110} />
    {t > s(130) && <><div style={{ position: 'absolute', left: 120, top: 300, width: 720, fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, color: PAPER, background: '#3a3150', borderRadius: 20, padding: 28, boxSizing: 'border-box', opacity: ease(t, s(130)) }}>"Oh, great. Another Monday."<div style={{ fontSize: 26, color: C.sub, marginTop: 10 }}>on the page: joke or not?</div></div>
      <Layer><Wave x={1060} y={370} w={600} h={90} t={t} k={ease(t, s(130) + 1)} /><g transform={`translate(1760 370) scale(${pop(t, s(130) + 1.5)})`}><circle r={50} fill={C.yellow} /><circle cx={-16} cy={-10} r={7} fill={C.bg} /><path d="M 6 -10 L 24 -10" stroke={C.bg} strokeWidth={6} strokeLinecap="round" /><path d="M -22 14 Q 0 34 22 14" stroke={C.bg} strokeWidth={6} fill="none" strokeLinecap="round" /></g></Layer>
      {['HERO', 'VILLAIN', 'SIDEKICK'].map((l, i) => <Pill key={l} text={`🎙 ${l}`} x={1060 + i * 280} y={520} t0={s(130) + 3 + i * 0.4} bg={[C.teal, C.red, C.yellow][i]} size={30} />)}</>}
    {t > s(131) && <Pill text="SOME POEMS + PLAYS: WRITTEN TO BE HEARD" x={1060} y={680} t0={s(131)} bg={AUDIO} size={30} />}
    {t > s(132) && <Pill text="THE NARRATOR'S INTERPRETATION" x={1060} y={820} t0={s(132)} bg={C.panel2} fg={C.ink} size={34} />}</>],
  [133, (t, s) => <><Bg /><H1 text="A COGNITIVE PSYCHOLOGIST'S VIEW" size={66} /><Sub text="Daniel Willingham, roughly" t0={0.5} />
    <Layer>
      <Ear x={300} y={520} s={0.9} k={pop(t, s(134))} /><Eye x={300} y={760} s={0.8} k={pop(t, s(134) + 0.8)} />
      {[520, 760].map((y, i) => <path key={y} d={`M 420 ${y} C 600 ${y} 640 640 760 640`} stroke={C.yellow} strokeWidth={8} fill="none" opacity={ease(t, s(134) + 1.6 + i * 0.3)} />)}
      <g transform={`translate(900 640) scale(${pop(t, s(134) + 2.2)})`}><rect x={-140} y={-70} width={280} height={140} rx={24} fill={C.yellow} /><text y={14} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={40} fill={C.bg}>THE WORDS</text></g>
      <path d="M 1050 640 L 1170 640" stroke={C.yellow} strokeWidth={8} opacity={ease(t, s(134) + 3)} />
      <g transform="translate(1340 640)" opacity={ease(t, s(134) + 3.2)}>{[0, 1].map((i) => <g key={i} transform={`translate(${i * 110 - 55} ${i * 40 - 20}) rotate(${(i ? -1 : 1) * t * 60})`}>{Array.from({ length: 10 }).map((_, j) => <rect key={j} x={-12} y={-72} width={24} height={30} rx={5} fill={C.ink} transform={`rotate(${j * 36})`} />)}<circle r={52} fill={C.ink} /><circle r={18} fill={C.bg} /></g>)}</g>
    </Layer>
    {t > s(134) + 3.5 && <Label text="same process makes sense of the sentences" x={1360} y={780} t0={s(134) + 3.6} size={32} color={C.ink} />}
    {t > s(135) && <><Pill text="WHO CONTROLS THE PACE" x={1100} y={290} t0={s(135) + 0.6} bg={C.teal} size={34} /><Pill text="WHAT THE VOICE ADDS" x={1100} y={390} t0={s(135) + 2.6} bg={AUDIO} size={34} /></>}
    {t > s(136) && <Pill text="HARD TEXTS: EASIER IN PRINT" x={120} y={920} t0={s(136)} bg={PRINT} size={38} />}</>],
  [137, (t) => <><SplitBg /><H1 text="GOOD AT DIFFERENT THINGS" size={70} center y={140} />
    <Layer><OpenBook x={480} y={560} s={0.9} k={pop(t, 0.3)} /><Headphones x={1440} y={520} s={1.0} k={pop(t, 0.5)} /><Check x={480} y={800} s={1.1} k={pop(t, 1.4)} /><Check x={1440} y={800} s={1.1} k={pop(t, 1.7)} /></Layer>
    <Pill text={'WHICH ONE GETS CALLED "READING"?'} x={960} y={930} anchor="center" t0={3.2} bg={C.yellow} size={42} /></>],
  // ---------- CH8 DOES IT COUNT ----------
  [138, () => <Chapter n={8} total={TOTAL} title={'SO, DOES\nIT COUNT?'} icon={<g transform="translate(0 150) scale(0.55)"><Scale x={0} y={0} /></g>} />],
  [139, (t, s) => { const wob = Math.sin(t * 1.6) * 4; const R = t > s(140); return <><Bg /><Side kind="both" t0={0.1} /><H1 text="TWO WAYS TO USE THE WORD" size={70} />
    <Layer>
      <Scale x={520} y={960} s={1.1} k={pop(t, 0.4)} tilt={wob} color={YES} left={<g transform={`scale(${pop(t, 2.2)})`}><rect x={-60} y={-80} width={120} height={70} rx={12} fill={C.yellow} /><text y={-35} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={24} fill={C.bg}>STUDIES</text></g>} right={<g transform={`scale(${pop(t, 3.5)})`}><rect x={-60} y={-80} width={120} height={70} rx={12} fill={PRINT} /><text y={-35} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={20} fill={C.bg}>PRINT EDGE</text></g>} />
      {R && <Scale x={1400} y={960} s={1.1} k={pop(t, s(140))} tilt={-wob} color={NO} left={<g transform={`scale(${pop(t, s(140) + 2.5)})`}><rect x={-60} y={-80} width={120} height={70} rx={12} fill={NO} /><text y={-35} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={22} fill={C.bg}>DECODING</text></g>} right={<g transform={`scale(${pop(t, s(140) + 3.5)})`}><rect x={-60} y={-80} width={120} height={70} rx={12} fill={C.dim} /><text y={-35} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={20} fill={C.ink}>STUDIES: N/A</text></g>} />}
    </Layer>
    <div style={{ position: 'absolute', left: 120, top: 250, width: 800, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 42, color: YES, opacity: ease(t, 0.5) }}>TAKING IN THE BOOK<div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.ink }}>strong case · studies support it · small print edge on hard text</div></div>
    {R && <div style={{ position: 'absolute', left: 1000, top: 250, width: 800, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 42, color: NO, opacity: ease(t, s(140)) }}>RECOGNIZING THE WORDS YOURSELF<div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, color: C.ink }}>strong case too · the studies don't touch it</div></div>}
    {t > s(141) && <Pill text={'THE DATA CAN\'T SETTLE WHICH ONE "READ" MEANS'} x={960} y={430} anchor="center" t0={s(141)} bg={C.ink} size={38} />}
    {t > s(142) && <Pill text="THAT BIT IS UP TO YOU" x={960} y={540} anchor="center" t0={s(142)} bg={C.yellow} size={46} />}</>; }],
  [143, (t) => <><Bg panel /><H1 text="ENJOYED THE ARGUMENT?" size={80} center y={220} />
    <Pill text="👍 LIKE" x={520} y={480} anchor="center" t0={1.2} bg={C.yellow} size={58} /><Pill text="↗ SHARE" x={960} y={480} anchor="center" t0={2.2} bg={C.teal} size={58} /><Pill text="SUBSCRIBE" x={1400} y={480} anchor="center" t0={5.6} bg={C.red} fg={C.ink} size={58} />
    {t > 2.5 && <Label text="…with the friend you always argue with about books" x={960} y={620} t0={2.8} size={36} color={C.ink} />}
    <Label text="more arguments like this one coming" x={960} y={760} t0={6.2} size={38} color={C.sub} /></>],
  // ---------- YOUR TURN ----------
  [144, (t, s) => <><SplitBg merge={0} /><H1 text="OVER TO YOU" size={84} center y={130} />
    <FlipCard x={240} y={300} w={420} h={300} t0={0.3} flip={inout(t, s(145), 0.6)} front="READ IT?" color={PRINT} size={60} />
    <FlipCard x={750} y={300} w={420} h={300} t0={0.45} flip={inout(t, s(145) + 1.2, 0.6)} front={'LISTENED\nTO IT?'} color={AUDIO} size={56} />
    <FlipCard x={1260} y={300} w={420} h={300} t0={0.6} flip={inout(t, s(145) + 2.4, 0.6)} front="BOTH?" color={C.teal} size={60} />
    {t > s(146) && <Pill text="WHAT'S YOUR DEFINITION OF READING?" x={960} y={700} anchor="center" t0={s(146)} bg={C.yellow} size={50} />}
    {t > s(147) && <Pill text="💬 TELL ME IN THE COMMENTS" x={960} y={840} anchor="center" t0={s(147)} bg={C.ink} size={44} />}</>],
];

const Beat: React.FC<{ b: number; render: (t: number, s: S) => React.ReactNode }> = ({ b, render }) => { const t = useT(); const s: S = (j) => SENT[j][0] - SENT[b][0] + (b === 0 ? 0 : 0.1); return <AbsoluteFill>{render(t, s)}</AbsoluteFill>; };
export const Reading: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((SENT[i][0] - 0.1) * fps)));
  const end = Math.round(DURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([b, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat b={b} render={render} /></Sequence>)}
      {withAudio && <Audio src={staticFile('audiobooks/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const READING_FRAMES = Math.round(DURATION * 30);
export const READING_STARTS = B.map(([i]) => i);

// 1280x720 thumbnail: split print/audio, big question, person in the middle with book + headphones.
export const ReadingThumb: React.FC = () => { useFonts(); return (
  <AbsoluteFill style={{ background: C.bg }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 640, height: 720, background: '#2a2438' }} />
    <div style={{ position: 'absolute', left: 640, top: 0, width: 640, height: 720, background: '#16304f' }} />
    <svg width={1280} height={720} style={{ position: 'absolute' }}>
      <OpenBook x={250} y={520} s={0.95} />
      <Headphones x={1030} y={480} s={1.0} />
      <Wave x={850} y={640} w={360} h={60} t={1.3} />
      <Person x={640} y={760} s={1.25} phones book t={0} skin={SKIN[1]} shirt={C.teal} mouth="open" />
    </svg>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 26, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 118, lineHeight: 1.0, color: C.ink, textShadow: '0 6px 0 rgba(0,0,0,0.35)' }}>
      <span style={{ color: PRINT }}>READ IT</span> OR<br /><span style={{ color: '#6fb4ee' }}>HEARD IT?</span>
    </div>
  </AbsoluteFill>
); };
