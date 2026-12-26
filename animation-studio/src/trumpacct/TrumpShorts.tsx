// Three vertical Shorts (1080x1920) for the Trump Accounts video, editorial style (ekit). No music.
// Scripts: E:/Claude/Jaxon's House/trump-accounts-claim-it/{short,short2-whats-inside,short3-hand-over}
// Timing: shorts_timeline.ts (gen_shorts.py). Safe area: x 70..960, y 150..1560 (YouTube UI covers the bottom and right edge).
import React from 'react';
import { Sequence, Audio, staticFile, AbsoluteFill } from 'remotion';
import { useT, ease, pop } from '../adaptive/kit';
import { S1, S2, S3 } from './shorts_timeline';
import { useEFonts, E, EBg, Illo, Kicker, EHead, EText, ECard, ETag, SERIF, SANS } from './ekit';

const FPS = 30;
const IL = (n: string) => `trumpacct/ill/${n}.png`;
const shadow = '0 10px 30px rgba(60,40,10,0.12)';
type S = (k: number) => number;
type Beat = [number, (t: number, s: S) => React.ReactNode];

const Dots: React.FC<{ x: number; y: number; t0: number; cols?: number; rows?: number; gap?: number; r?: number }> = ({ x, y, t0, cols = 8, rows = 8, gap = 92, r = 23 }) => { const t = useT();
  return <svg style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1920 }}>
    {Array.from({ length: cols * rows }, (_, i) => { const c = i % cols, rw = Math.floor(i / cols); const lit = c === 0;
      const cx = x + c * gap, cy = y + rw * (gap + 6); const k = ease(t, t0 + rw * 0.1, 0.35); const g = lit ? ease(t, t0 + 1.2 + rw * 0.12, 0.3) : 0;
      const col = g > 0.5 ? E.green : '#c9bfa8';
      return <g key={i} opacity={k}><circle cx={cx} cy={cy - r * 1.3} r={r * 0.75} fill={col} /><rect x={cx - r} y={cy - r * 0.4} width={r * 2} height={r * 2} rx={r * 0.9} fill={col} /></g>; })}
  </svg>; };

const Box: React.FC<{ x: number; y: number; w: number; h?: number; t0: number; title: string; sub?: string; color?: string; size?: number; top?: boolean }> = ({ x, y, w, h, t0, title, sub, color = E.ink, size = 50, top }) => { const t = useT(); const k = ease(t, t0, 0.45);
  return <div style={{ position: 'absolute', left: x, top: y + (1 - k) * 24, width: w, height: h, opacity: k, background: E.card, borderRadius: 24, padding: '26px 14px', boxShadow: shadow, textAlign: 'center', borderTop: top ? `14px solid ${color}` : undefined, boxSizing: 'border-box' }}>
    <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: size, color, lineHeight: 1.1 }}>{title}</div>
    {sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 32, color: E.sub, marginTop: 8 }}>{sub}</div>}
  </div>; };

const Tick: React.FC<{ x: number; y: number; t0: number; bad?: boolean }> = ({ x, y, t0, bad }) => { const t = useT(); const k = pop(t, t0);
  return k <= 0 ? null : <svg style={{ position: 'absolute', left: x - 40, top: y - 40, width: 80, height: 80, scale: `${k}` }} viewBox="0 0 68 68"><circle cx="34" cy="34" r="32" fill={bad ? E.red : E.green} />
    {bad ? <path d="M22 22 L46 46 M46 22 L22 46" stroke={E.card} strokeWidth="8" strokeLinecap="round" /> : <path d="M20 35 L30 45 L49 24" fill="none" stroke={E.card} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />}</svg>; };

// End card: split CLAIM IT | LEAVE IT, the question, then the full-video tag.
const Ending: React.FC<{ q: string; t1: number; note?: string }> = ({ q, t1, note }) => { const t = useT();
  return <>
    <EBg />
    <div style={{ position: 'absolute', left: 0, top: 0, width: 540, height: 1920, background: 'rgba(46,139,87,0.10)', opacity: ease(t, 0, 0.4) }} />
    <div style={{ position: 'absolute', left: 540, top: 0, width: 540, height: 1920, background: 'rgba(222,116,88,0.12)', opacity: ease(t, 0, 0.4) }} />
    <div style={{ position: 'absolute', left: 0, width: 540, top: 330, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 52, letterSpacing: 4, color: E.green, scale: `${pop(t, 0.1)}` }}>CLAIM IT</div>
    <div style={{ position: 'absolute', left: 540, width: 540, top: 330, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 52, letterSpacing: 4, color: E.coral, scale: `${pop(t, 0.4)}` }}>LEAVE IT</div>
    <div style={{ position: 'absolute', left: 90, width: 900, top: 560, padding: '44px 40px', background: E.card, borderRadius: 30, boxShadow: shadow, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 70, lineHeight: 1.15, color: E.ink, opacity: ease(t, 0.6, 0.5) }}>{q}</div>
    <ETag text="FULL VIDEO ON THE CHANNEL" x={540} y={1060} t0={t1} bg={E.ink} fg={E.paper} size={46} anchor="center" />
    {note && <EText text={note} x={540} y={1200} t0={t1 + 0.4} size={34} w={900} center />}
  </>; };

const Foot: React.FC = () => <EText text="General information, not financial or tax advice" x={540} y={1530} t0={0.3} size={26} w={900} center />;

// ---------------- Short 1: only 1 in 8 have claimed ----------------
const B1: Beat[] = [
  [0, (t, s) => <><EBg /><Kicker text="TRUMP ACCOUNTS" x={80} y={170} color={E.coral} />
    <div style={{ position: 'absolute', left: 80, top: 220, fontFamily: SERIF, fontWeight: 700, fontSize: 150, color: E.ink, opacity: ease(t, 0.1, 0.5) }}>70 million+</div>
    <EText text="kids with an account the government opened for them" x={84} y={400} t0={0.6} size={42} w={900} />
    <Dots x={150} y={600} t0={s(1) - 0.6} />
    <ETag text="9.2 MILLION CLAIMED" x={80} y={1320} t0={s(1)} bg={E.green} fg={E.card} size={42} />
    <EText text="SpaceX, Dec 21 · claimed as of Dec 17 · approximate" x={84} y={1440} t0={s(1) + 0.3} size={26} w={900} />
    <ETag text="≈ 1 IN 8" x={640} y={1320} t0={s(2)} bg={E.ink} fg={E.paper} size={42} /></>],
  [3, (t, s) => <><EBg /><Kicker text="WHAT THE RULES SAY" x={80} y={170} color={E.blue} />
    <EHead text="They're called Trump Accounts" x={80} y={220} size={80} w={920} />
    <Illo src={IL('mailbox')} x={80} y={470} w={920} t0={0.3} />
    <ECard x={80} y={1030} w={920} t0={1.2} title="Opened automatically since October" lines={['for kids under 18 with a valid Social Security number']} color={E.blue} size={48} />
    <ECard x={80} y={1260} w={920} t0={s(4)} title="A retirement account (IRA)" lines={["in your child's name"]} color={E.mustard} size={48} /></>],
  [5, (t, s) => { const tags: [string, number, string][] = [['PRIVACY WORRIES', s(7), E.coral], ['DISTRUST OF WHO\'S BEHIND IT', s(7) + 2.6, E.coral], ['SIGN-UP GLITCHES?', s(8), E.mustard], ['MAY NOT KNOW IT EXISTS?', s(9), E.mustard]];
    return <><EBg /><Kicker text="WHAT WE KNOW" x={80} y={170} color={E.mustard} />
    <EHead text="So why so few claims?" x={80} y={220} size={72} w={940} />
    <ETag text="NOBODY HAS MEASURED WHY" x={80} y={360} t0={s(6)} bg={E.ink} fg={E.paper} size={40} />
    <Illo src={IL('crowd')} x={80} y={480} w={920} t0={0.3} />
    {tags.map(([l, a, c], i) => <ETag key={l} text={l} x={80} y={1040 + i * 100} t0={a} bg={c} fg={c === E.mustard ? E.ink : E.card} size={40} />)}
    <EText text="reported examples, not measured · NPR" x={84} y={1450} t0={s(7) + 0.5} size={28} w={900} /></>; }],
  [10, (t, s) => <><EBg /><Kicker text="WHAT THE RULES SAY" x={80} y={170} color={E.blue} />
    <EHead text="If nobody claims it" x={80} y={220} size={86} w={920} />
    <ECard x={80} y={420} w={920} t0={0.2} title="The account stays open" color={E.green} size={56} /><Tick x={930} y={470} t0={0.8} />
    <ECard x={80} y={650} w={920} t0={s(11)} title="$1,000 deposit" lines={['kids born 2025–2028', 'an adult has to elect it']} color={E.mustard} size={56} />
    <ECard x={80} y={1000} w={920} t0={s(12)} title="SpaceX shares" lines={['claimed accounts only']} color={E.coral} size={56} />
    <Illo src={IL('envelope')} x={290} y={1190} w={500} t0={0.6} round={22} /></>],
  [13, (t, s) => <Ending q="Are the families who haven't claimed missing out, or right to wait?" t1={s(14)} note="Official info: TrumpAccounts.gov" />],
];

// ---------------- Short 2: what's actually inside ----------------
const B2: Beat[] = [
  [0, (t, s) => <><EBg /><Kicker text="TRUMP ACCOUNTS" x={80} y={170} color={E.coral} />
    <EHead text="Your kid may already have one" x={80} y={220} size={86} w={920} />
    <div style={{ position: 'absolute', left: 190, top: 560, width: 700, height: 520, borderRadius: 40, background: E.card, boxShadow: shadow, borderLeft: `18px solid ${E.green}`, scale: `${pop(t, 0.3)}` }}>
      <div style={{ position: 'absolute', left: 60, top: 60, fontFamily: SANS, fontWeight: 900, fontSize: 40, letterSpacing: 3, color: E.sub }}>CHILD'S ACCOUNT</div>
      <div style={{ position: 'absolute', left: 60, top: 150, fontFamily: SERIF, fontWeight: 700, fontSize: 210, color: E.ink }}>$ ?</div>
    </div>
    <ETag text="ACCOUNT ≠ $1,000 INSIDE" x={540} y={1200} t0={s(1)} bg={E.red} fg={E.card} size={52} anchor="center" /></>],
  [2, (t, s) => <><EBg /><Kicker text="THE FEDERAL DEPOSIT" x={80} y={170} color={E.mustard} />
    <div style={{ position: 'absolute', left: 290, top: 240, width: 500, height: 500, borderRadius: 250, background: E.mustard, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 140, color: E.ink, scale: `${pop(t, 0.2)}`, boxShadow: shadow }}>$1,000</div>
    <ETag text="ONE TIME" x={540} y={800} t0={0.9} bg={E.ink} fg={E.paper} size={42} anchor="center" />
    <ECard x={80} y={920} w={920} t0={2.4} title="U.S. citizens born 2025–2028" lines={['with a valid Social Security number']} color={E.blue} size={54} />
    <ECard x={80} y={1180} w={920} t0={7.6} title="An eligible adult elects it" lines={['on IRS Form 4547']} color={E.green} size={54} /></>],
  [3, (t, s) => <><EBg /><Kicker text="PRIVATE GIFTS" x={80} y={170} color={E.teal} />
    <EHead text="The Dell gift" x={80} y={220} size={86} w={920} />
    <Illo src={IL('gift')} x={80} y={360} w={920} t0={0.2} />
    <ECard x={80} y={920} w={920} t0={0.8} title="$250 per child" lines={['Michael and Susan Dell · kids born 2016–2024']} color={E.teal} size={56} />
    <ECard x={80} y={1150} w={920} t0={s(4)} title="Automatic accounts" lines={['ZIP codes with median family income', 'about $117,300 or less']} color={E.blue} size={48} />
    <ETag text="THE NEIGHBORHOOD'S INCOME, NOT YOURS" x={540} y={1380} t0={s(5)} bg={E.mustard} fg={E.ink} size={38} anchor="center" /></>],
  [6, (t, s) => <><EBg /><Kicker text="DECEMBER 21" x={80} y={170} color={E.coral} />
    <EHead text="SpaceX shares" x={80} y={220} size={86} w={920} />
    <Box x={80} y={400} w={440} h={420} t0={0.2} title="Claimed by Dec 17" color={E.green} size={40} top />
    <Box x={560} y={400} w={440} h={420} t0={0.4} title="Not claimed" sub="no SpaceX shares yet" color={E.grey} size={46} top />
    {[0, 1].map((i) => { const p = ease(t, 1.4 + i * 0.6, 0.9); return <div key={i} style={{ position: 'absolute', left: 175 + i * 135, top: 250 + p * 360, width: 120, height: 120, borderRadius: 60, background: E.mustard, opacity: p > 0 ? 1 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 26, color: E.ink, boxShadow: shadow }}>SHARE</div>; })}
    <ECard x={80} y={900} w={920} t0={3.2} title="2 shares per child" lines={['one from the company, one from Elon Musk']} color={E.green} size={56} />
    <ECard x={80} y={1150} w={920} t0={s(7)} title="Born by the end of 2026?" lines={['can still qualify if claimed by Dec 2028']} color={E.mustard} size={56} /></>],
  [8, (t, s) => <Ending q="An account and the money in it are two different things." t1={s(9)} note="Whether to claim is a separate question" />],
];

// ---------------- Short 3: what you hand over ----------------
const B3: Beat[] = [
  [0, (t, s) => <><EBg /><Kicker text="TRUMP ACCOUNTS" x={80} y={170} color={E.coral} />
    <EHead text="Claiming costs $0" x={80} y={220} size={96} w={920} />
    <Illo src={IL('laptop-7')} x={80} y={420} w={920} t0={0.2} />
    <ETag text="HERE'S WHAT YOU HAND OVER" x={540} y={1030} t0={s(1)} bg={E.coral} fg={E.card} size={48} anchor="center" /></>],
  [2, (t, s) => { const items = ['Name', 'Birth date', 'Social Security number', 'Contact details'];
    return <><EBg /><Kicker text="THE DATA" x={80} y={170} color={E.coral} />
    <ECard x={80} y={230} w={920} t0={0.2} title="Already on file" lines={["your child's basic record"]} color={E.grey} size={52} />
    <ECard x={80} y={450} w={920} t0={s(3)} title="Claiming adds you" color={E.coral} size={52} />
    {items.map((it, i) => { const k = ease(t, s(3) + 1 + i * 0.9, 0.35); return <div key={it} style={{ position: 'absolute', left: 130, top: 590 + i * 74, opacity: k, translate: `${(1 - k) * 20}px 0px`, display: 'flex', gap: 20, alignItems: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 44, color: E.ink }}>
      <div style={{ width: 20, height: 20, borderRadius: 10, background: E.coral }} />{it}</div>; })}
    <Illo src={IL('sign-7')} x={160} y={920} w={760} t0={s(4)} />
    <ETag text="UNDER PENALTY OF PERJURY" x={540} y={1390} t0={s(4) + 0.6} bg={E.red} fg={E.card} size={42} anchor="center" /></>; }],
  [5, (t, s) => { const tiles: [string, number, React.ReactNode][] = [
      ['Photo ID', 0.6, <><rect x="6" y="20" width="88" height="60" rx="9" fill={E.mustard} /><circle cx="30" cy="46" r="10" fill={E.ink} /><rect x="18" y="58" width="24" height="12" rx="6" fill={E.ink} /><rect x="50" y="38" width="34" height="7" rx="3" fill={E.card} /><rect x="50" y="52" width="26" height="7" rx="3" fill={E.card} /></>],
      ['Live selfie', 2.4, <><rect x="28" y="6" width="44" height="88" rx="9" fill={E.ink} /><rect x="33" y="15" width="34" height="62" rx="3" fill={E.blue} /><circle cx="50" cy="40" r="10" fill={E.card} /><rect x="40" y="52" width="20" height="14" rx="7" fill={E.card} /></>],
      ['Facial geometry from selfies', s(6) + 0.3, <><path d="M14 30 V14 H30 M70 14 H86 V30 M86 70 V86 H70 M30 86 H14 V70" fill="none" stroke={E.coral} strokeWidth="7" strokeLinecap="round" /><circle cx="50" cy="48" r="20" fill={E.coral} /><circle cx="43" cy="45" r="2.8" fill={E.card} /><circle cx="57" cy="45" r="2.8" fill={E.card} /><path d="M42 55 Q50 61 58 55" fill="none" stroke={E.card} strokeWidth="3" strokeLinecap="round" /></>]];
    return <><EBg /><Kicker text="THE ADULT'S IDENTITY CHECK" x={80} y={170} color={E.coral} />
    <EHead text="To verify you online" x={80} y={220} size={84} w={920} />
    {tiles.map(([lab, a, icon], i) => { const k = ease(t, a, 0.45); const x = i < 2 ? 80 + i * 480 : 80, y = i < 2 ? 400 : 800, w = i < 2 ? 440 : 920;
      return <div key={lab} style={{ position: 'absolute', left: x, top: y + (1 - k) * 30, width: w, height: 360, opacity: k, background: E.card, borderRadius: 28, boxShadow: shadow }}>
        <svg viewBox="0 0 100 100" style={{ position: 'absolute', left: w / 2 - 90, top: 40, width: 180, height: 180 }}>{icon}</svg>
        <div style={{ position: 'absolute', left: 10, right: 10, top: 250, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 48, color: E.ink }}>{lab}</div></div>; })}
    <ECard x={80} y={1200} w={920} t0={s(6) + 2.8} title="+ device data" lines={['collected as you use it']} color={E.grey} size={50} />
    <EText text="Help center + Trump Accounts privacy statement" x={84} y={1440} t0={0.6} size={26} w={900} /></>; }],
  [7, (t, s) => <><EBg /><Kicker text="WHO HOLDS IT" x={80} y={170} color={E.coral} />
    <Box x={80} y={230} w={920} t0={0.2} title="Robinhood" sub="runs the accounts" color={E.green} size={70} />
    <ECard x={80} y={490} w={920} t0={s(8)} title="Can't sell the account data" lines={['no advertising or marketing use']} color={E.green} size={50} />
    <ECard x={80} y={720} w={920} t0={s(9)} title="Treasury's privacy review" lines={['encryption · access controls']} color={E.blue} size={50} />
    <ETag text="RISK IT NAMES: IDENTITY THEFT" x={80} y={950} t0={s(9) + 3} bg={E.red} fg={E.card} size={40} />
    <ETag text="SOME RECORDS: 7 YEARS AFTER IT ENDS" x={80} y={1080} t0={s(10)} bg={E.mustard} fg={E.ink} size={40} />
    <EText text="sometimes longer" x={100} y={1170} t0={s(10) + 2.5} size={34} w={600} />
    <ETag text="CAN'T SIMPLY ASK FOR DELETION" x={80} y={1250} t0={s(10) + 4.2} bg={E.ink} fg={E.paper} size={40} /></>],
  [11, (t, s) => <Ending q="A fair trade for what claiming can bring in?" t1={s(12)} note="Start at TrumpAccounts.gov" />],
];

const Beat: React.FC<{ b: number; render: Beat[1]; SENT: [number, number][] }> = ({ b, render, SENT }) => { const t = useT(); const s: S = (k) => SENT[k][0] - SENT[b][0] + 0.1; return <>{render(t, s)}</>; };

const frames = (SENT: [number, number][]) => Math.round((SENT[SENT.length - 1][1] + 1.5) * FPS);
export const SHORT1_FRAMES = frames(S1), SHORT2_FRAMES = frames(S2), SHORT3_FRAMES = frames(S3);

const ShortBase: React.FC<{ B: Beat[]; SENT: [number, number][]; voice: string }> = ({ B, SENT, voice }) => { useEFonts();
  const total = frames(SENT); const st = B.map(([b]) => (b === 0 ? 0 : Math.round((SENT[b][0] - 0.1) * FPS)));
  return <AbsoluteFill style={{ background: E.paper }}>
    {B.map(([b, render], k) => <Sequence key={b} from={st[k]} durationInFrames={(k < B.length - 1 ? st[k + 1] : total) - st[k]}><Beat b={b} render={render} SENT={SENT} />{k < B.length - 1 && <Foot />}</Sequence>)}
    <Audio src={staticFile(`trumpacct/${voice}.wav`)} />
  </AbsoluteFill>; };

export const TrumpShort1: React.FC = () => <ShortBase B={B1} SENT={S1} voice="short1" />;
export const TrumpShort2: React.FC = () => <ShortBase B={B2} SENT={S2} voice="short2" />;
export const TrumpShort3: React.FC = () => <ShortBase B={B3} SENT={S3} voice="short3" />;

// Covers (1080x1920 stills): big question on paper, illustration below.
const COVERS = [
  { kick: 'TRUMP ACCOUNTS', big: 'Only 1 in 8 claimed', sub: 'Missing out, or right to wait?', ill: 'crowd' },
  { kick: 'TRUMP ACCOUNTS', big: "What's actually in your kid's account?", sub: 'Having one ≠ $1,000 inside', ill: 'gift' },
  { kick: 'TRUMP ACCOUNTS', big: 'What you hand over to claim it', sub: 'ID · selfie · face scan', ill: 'laptop-7' },
];
export const TrumpShortCover: React.FC<{ n: number }> = ({ n }) => { useEFonts(); const c = COVERS[n - 1];
  return <AbsoluteFill><EBg />
    <div style={{ position: 'absolute', left: 80, top: 200, fontFamily: SANS, fontWeight: 900, fontSize: 40, letterSpacing: 6, color: E.coral }}>{c.kick}</div>
    <div style={{ position: 'absolute', left: 80, top: 270, width: 920, fontFamily: SERIF, fontWeight: 700, fontSize: 124, lineHeight: 1.04, color: E.ink }}>{c.big}</div>
    <div style={{ position: 'absolute', left: 80, top: 820, background: E.mustard, color: E.ink, fontFamily: SANS, fontWeight: 900, fontSize: 52, padding: '14px 30px', borderRadius: 14 }}>{c.sub}</div>
    <Illo src={IL(c.ill)} x={80} y={1000} w={920} t0={-5} zoom={0} />
  </AbsoluteFill>; };
