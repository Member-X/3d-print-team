// Trump Accounts Long, option C editorial style (2026-12-23). Every claim follows the fact-checked script
// (E:/Claude/Jaxon's House/trump-accounts-claim-it). Beats start at sentence j; s(k) = sentence k inside the beat.
import React from 'react';
import { Sequence, Audio, staticFile } from 'remotion';
import { useT, ease, pop } from '../adaptive/kit';
import { SENT, DURATION } from './timeline';
import { useEFonts, E, EBg, Illo, Kicker, EHead, EText, ECard, ETag, Bars, SERIF, SANS } from './ekit';

const FPS = 30;
type S = (k: number) => number;
const IL = (n: string) => `trumpacct/ill/${n}.png`;
const shadow = '0 10px 30px rgba(60,40,10,0.12)';

// ---------- side kickers ----------
const K = {
  claim: ['THE CASE FOR CLAIMING IT', E.green], leave: ['THE CASE FOR LEAVING IT', E.coral],
  rules: ['WHAT THE RULES SAY', E.blue], know: ['WHAT WE KNOW', E.mustard], q: ['THE QUESTION', E.teal],
} as const;
const Side: React.FC<{ k: keyof typeof K }> = ({ k }) => <Kicker text={K[k][0]} color={K[k][1]} />;

// ---------- pieces ----------
const Chapter: React.FC<{ n: number; title: string; ill: string }> = ({ n, title, ill }) => { const t = useT();
  return <><EBg tone="ink" />
    <Illo src={IL(ill)} x={980} y={250} w={820} t0={0.05} zoom={0.05} dur={3} />
    <div style={{ position: 'absolute', left: 120, top: 330, width: 96, height: 96, borderRadius: 48, background: E.mustard, color: E.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 56, scale: `${pop(t, 0.1)}` }}>{n}</div>
    <EHead text={title} x={120} y={460} size={78} w={800} color={E.paper} t0={0} />
    <EText text={`chapter ${n} of 7`} x={124} y={660} t0={0.15} size={30} color={E.mustard} />
  </>; };

const Dots: React.FC<{ x: number; y: number; lit: number; t0: number; gap?: number; r?: number }> = ({ x, y, lit, t0, gap = 62, r = 16 }) => { const t = useT();
  return <svg style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080 }}>
    {Array.from({ length: 70 }, (_, i) => { const cx = x + (i % 14) * gap, cy = y + Math.floor(i / 14) * (gap + 22); const on = i % 14 < lit && Math.floor(i / 14) === 0 ? 0 : 0;
      const col = (i < 14 && i % 14 < lit) ? E.green : '#c9bfa8'; const k = ease(t, t0 + (i < 14 && i % 14 < lit ? 0.25 + (i % 14) * 0.12 : 0), 0.3);
      return <g key={i} opacity={i < 14 && i % 14 < lit ? 0.35 + 0.65 * k : 1}><circle cx={cx} cy={cy - r * 1.3} r={r * 0.75} fill={col} /><rect x={cx - r} y={cy - r * 0.4} width={r * 2} height={r * 2} rx={r * 0.9} fill={col} />{on}</g>; })}
  </svg>; };

const Step: React.FC<{ n: number; title: string; sub: string; x: number; y: number; t0: number }> = ({ n, title, sub, x, y, t0 }) =>
  <ECard x={x} y={y} w={540} t0={t0} title={`${n} · ${title}`} lines={[sub]} color={E.blue} size={36} />;

const Arrow: React.FC<{ x: number; y: number; t0: number; w?: number }> = ({ x, y, t0, w = 90 }) => { const t = useT();
  return <svg style={{ position: 'absolute', left: x, top: y, width: w, height: 40, opacity: ease(t, t0, 0.4) }} viewBox={`0 0 ${w} 40`}><path d={`M4 20 H${w - 22}`} stroke={E.sub} strokeWidth="6" strokeLinecap="round" /><path d={`M${w - 26} 8 L${w - 4} 20 L${w - 26} 32 Z`} fill={E.sub} /></svg>; };

const Box: React.FC<{ x: number; y: number; w: number; t0: number; title: string; sub?: string; color?: string; size?: number }> = ({ x, y, w, t0, title, sub, color = E.ink, size = 44 }) => { const t = useT(); const k = ease(t, t0, 0.45);
  return <div style={{ position: 'absolute', left: x, top: y + (1 - k) * 24, width: w, opacity: k, background: E.card, borderRadius: 22, padding: '26px 10px', boxShadow: shadow, textAlign: 'center' }}>
    <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: size, color, lineHeight: 1.1 }}>{title}</div>
    {sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: E.sub, marginTop: 6 }}>{sub}</div>}
  </div>; };

const Cross: React.FC<{ x: number; y: number; t0: number }> = ({ x, y, t0 }) => { const t = useT(); const k = pop(t, t0);
  return k <= 0 ? null : <svg style={{ position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, scale: `${k}` }} viewBox="0 0 68 68"><circle cx="34" cy="34" r="32" fill={E.red} /><path d="M22 22 L46 46 M46 22 L22 46" stroke={E.card} strokeWidth="8" strokeLinecap="round" /></svg>; };
const Tick: React.FC<{ x: number; y: number; t0: number }> = ({ x, y, t0 }) => { const t = useT(); const k = pop(t, t0);
  return k <= 0 ? null : <svg style={{ position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, scale: `${k}` }} viewBox="0 0 68 68"><circle cx="34" cy="34" r="32" fill={E.green} /><path d="M20 35 L30 45 L49 24" fill="none" stroke={E.card} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg>; };

// age timeline: marks [{age, label, sub, at, color, up}]
const AgeLine: React.FC<{ x: number; y: number; w: number; from: number; to: number; ticks: [number, string][]; marks: { a: number; label: string; sub?: string; at: number; color: string; up: boolean }[]; t0?: number }> = ({ x, y, w, from, to, ticks, marks, t0 = 0.2 }) => { const t = useT();
  const X = (a: number) => x + ((a - from) / (to - from)) * w; const k = ease(t, t0, 0.8);
  return <>
    <svg style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080 }}>
      <line x1={x} y1={y} x2={x + w * k} y2={y} stroke={E.ink} strokeWidth={6} strokeLinecap="round" />
      {ticks.map(([a]) => <line key={a} x1={X(a)} y1={y - 14} x2={X(a)} y2={y + 14} stroke={E.ink} strokeWidth={5} opacity={k} />)}
      {marks.map((m, i) => { const p = pop(t, m.at); return p <= 0 ? null : <g key={i}><line x1={X(m.a)} y1={m.up ? y - 22 : y + 58} x2={X(m.a)} y2={m.up ? y - 70 : y + 96} stroke={m.color} strokeWidth={4} /><circle cx={X(m.a)} cy={y} r={16 * p} fill={m.color} stroke={E.card} strokeWidth={4} /></g>; })}
    </svg>
    {ticks.map(([a, l]) => <div key={a} style={{ position: 'absolute', left: X(a) - 60, width: 120, top: y + 22, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 26, color: E.sub, opacity: k }}>{l}</div>)}
    {marks.map((m, i) => { const o = ease(t, m.at + 0.1, 0.4); return <div key={i} style={{ position: 'absolute', left: X(m.a) - 300, width: 600, top: m.up ? y - 200 : y + 100, height: 120, display: 'flex', flexDirection: 'column', justifyContent: m.up ? 'flex-end' : 'flex-start', textAlign: 'center', opacity: o }}>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 34, color: m.color, lineHeight: 1.1 }}>{m.label}</div>
      {m.sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 26, color: E.sub }}>{m.sub}</div>}</div>; })}
  </>; };

const Phone: React.FC<{ x: number; y: number; t0: number }> = ({ x, y, t0 }) => { const t = useT(); const k = ease(t, t0, 0.5);
  const rows = ['Balance', 'History', 'Statements', 'Add money'];
  return <div style={{ position: 'absolute', left: x, top: y + (1 - k) * 30, opacity: k, width: 380, height: 700, background: E.ink, borderRadius: 48, padding: 22 }}>
    <div style={{ background: E.paper, borderRadius: 30, height: '100%', padding: '34px 26px' }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, color: E.sub }}>CHILD'S ACCOUNT</div>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 56, color: E.ink, margin: '6px 0 26px' }}>$ •••</div>
      {rows.map((r) => <div key={r} style={{ background: E.card, borderRadius: 14, padding: '16px 18px', marginBottom: 14, fontFamily: SANS, fontWeight: 800, fontSize: 28, color: E.ink, boxShadow: shadow }}>{r}</div>)}
      <div style={{ border: `3px dashed ${E.grey}`, borderRadius: 14, padding: '14px 18px', fontFamily: SANS, fontWeight: 800, fontSize: 28, color: E.grey }}>Change fund 🔒</div>
    </div></div>; };

const ROWS: [string, string, string, string][] = [
  ['Purpose', 'retirement', 'education', 'retirement'],
  ['Earned income needed?', 'no', 'no', 'yes'],
  ['Contribution limit', '$5,000 a year (2026–27)', 'plan caps the total balance', 'up to earnings, max $7,500 across IRAs (2026)'],
  ['Tax on the way out', "deposits, gifts, growth taxed; your after-tax money isn't", 'tax-free for qualified education', 'tax-free if qualified'],
];
const Table: React.FC<{ hi: 0 | 1 | 2; t0?: number }> = ({ hi, t0 = 0.2 }) => { const t = useT(); const k = ease(t, t0, 0.5);
  const heads = ['Trump Account', '529 plan', 'Custodial Roth']; const cols = [E.ink, E.teal, E.coral];
  return <div style={{ position: 'absolute', left: 120, top: 235, width: 1680, opacity: k, background: E.card, borderRadius: 24, boxShadow: shadow, padding: '18px 30px' }}>
    <div style={{ display: 'grid', gridTemplateColumns: '330px 1fr 1fr 1fr', columnGap: 18, rowGap: 0, fontFamily: SANS }}>
      <div />{heads.map((h, i) => <div key={h} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: cols[i], opacity: i === hi ? 1 : 0.4, padding: '6px 14px 14px', borderBottom: `5px solid ${i === hi ? cols[i] : E.line}` }}>{h}</div>)}
      {ROWS.map((r) => <React.Fragment key={r[0]}>
        <div style={{ fontWeight: 900, fontSize: 24, color: E.sub, padding: '13px 0', borderBottom: `2px solid ${E.line}` }}>{r[0].toUpperCase()}</div>
        {[1, 2, 3].map((c) => <div key={c} style={{ fontWeight: 800, fontSize: 27, lineHeight: 1.22, color: E.ink, opacity: c - 1 === hi ? 1 : 0.35, padding: '13px 14px', borderBottom: `2px solid ${E.line}`, background: c - 1 === hi ? 'rgba(227,169,59,0.12)' : undefined }}>{r[c]}</div>)}
      </React.Fragment>)}
    </div></div>; };

const Foot: React.FC<{ text?: string }> = ({ text = 'General information, not financial or tax advice.' }) => <EText text={text} x={124} y={1020} t0={0.3} size={22} w={1600} />;

// ---------- beats ----------
type Beat = [number, (t: number, s: S) => React.ReactNode];
const B: Beat[] = [
  [0, (t, s) => <><EBg /><Kicker text="TRUMP ACCOUNTS" color={E.coral} />
    <Illo src={IL('family-7')} x={900} y={230} w={900} t0={0.2} />
    <div style={{ position: 'absolute', left: 120, top: 150, fontFamily: SERIF, fontWeight: 700, fontSize: 128, color: E.ink, opacity: ease(t, 0.2, 0.5) }}>70 million+</div>
    <EText text="American kids with an investment account in their name" x={124} y={330} t0={0.8} size={38} w={700} />
    <ECard x={124} y={500} w={720} t0={s(1)} title="Most parents never opened one" color={E.grey} size={42} />
    <ETag text="THE GOVERNMENT DID IT, AUTOMATICALLY" x={124} y={660} t0={s(2)} bg={E.mustard} fg={E.ink} />
    <Foot /></>],
  [3, (t, s) => <><EBg /><Kicker text="TRUMP ACCOUNTS" color={E.coral} />
    <EHead text="9.2 million claimed" y={130} size={86} color={E.green} />
    <EText text="by December 17, according to SpaceX · each icon ≈ 1 million kids" x={124} y={240} t0={0.4} size={32} w={1500} />
    <Dots x={160} y={400} lit={9} t0={0.6} />
    <ETag text="≈ 1 IN 8" x={1080} y={360} t0={s(4)} bg={E.ink} fg={E.paper} size={64} />
    <ETag text="MISSING OUT ON FREE MONEY?" x={1080} y={540} t0={s(5)} bg={E.green} fg={E.card} size={32} />
    <ETag text="OR GOOD REASONS TO WAIT?" x={1080} y={630} t0={s(6)} bg={E.coral} fg={E.card} size={32} />
    <Foot text="SpaceX release, Dec 21, 2026 · approximate" /></>],
  [7, (t, s) => <><EBg /><Side k="rules" /><EHead text="These are called Trump Accounts" y={125} size={68} w={1700} />
    <Illo src={IL('mailbox')} x={1000} y={300} w={800} t0={0.3} />
    <ECard x={120} y={300} w={800} t0={s(8)} title="A law passed in 2025" lines={['the government started opening them automatically in October']} color={E.blue} />
    <ECard x={120} y={500} w={800} t0={s(9)} title="Valid Social Security number + under 18" lines={["there's a good chance one is already waiting"]} color={E.green} /></>],
  [10, (t, s) => <><EBg /><Side k="rules" /><EHead text="So what is it?" y={125} size={70} />
    <ECard x={120} y={270} w={760} t0={0.2} title="A college fund" color={E.grey} size={46} /><Cross x={860} y={290} t0={0.8} />
    <ECard x={1000} y={270} w={800} t0={1.3} title="A bank account to dip into" color={E.grey} size={46} /><Cross x={1780} y={290} t0={2.0} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 200, color: E.mustard, scale: `${pop(t, s(11))}` }}>IRA</div>
    <EText text="an individual retirement account, in your child's name" x={960} y={740} t0={s(11) + 0.8} size={40} w={1400} center color={E.ink} /></>],
  [12, (t, s) => <><EBg /><Side k="q" /><EHead text="Two separate decisions" y={125} size={70} />
    <Illo src={IL('doors')} x={820} y={250} w={980} t0={0.2} />
    <ETag text="1 · CLAIM THE ACCOUNT?" x={120} y={340} t0={s(13)} bg={E.teal} fg={E.card} size={34} />
    <ETag text="2 · ADD YOUR OWN MONEY?" x={120} y={430} t0={s(14)} bg={E.mustard} fg={E.ink} size={34} />
    <ETag text="STRONGEST CASE: CLAIM IT" x={120} y={590} t0={s(15)} bg={E.green} fg={E.card} />
    <ETag text="STRONGEST CASE: LEAVE IT" x={120} y={670} t0={s(15) + 1.4} bg={E.coral} fg={E.card} />
    <ETag text="NO VERDICT · THAT PART IS YOURS" x={120} y={820} t0={s(16)} bg={E.ink} fg={E.paper} size={34} /></>],
  [18, () => <Chapter n={1} title="What's actually in there" ill="gift" />],
  [19, (t, s) => <><EBg /><Side k="rules" /><EHead text="Not every child gets the same thing" y={125} size={64} w={1700} />
    <ECard x={120} y={290} w={860} t0={s(20)} title="$1,000 federal deposit · one time" color={E.mustard} />
    <ECard x={120} y={460} w={860} t0={s(21)} title="U.S. citizens born 2025 through 2028" color={E.blue} />
    <ECard x={120} y={630} w={860} t0={s(22)} title="A parent has to elect it" lines={['on IRS Form 4547']} color={E.coral} />
    <div style={{ position: 'absolute', left: 1180, top: 300, width: 520, height: 520, borderRadius: 260, background: E.mustard, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 150, color: E.ink, scale: `${pop(t, s(20) + 0.3)}`, boxShadow: shadow, opacity: t > s(23) ? 0.45 : 1 }}>$1,000</div>
    <ETag text="HAVING AN ACCOUNT ≠ $1,000 INSIDE" x={1440} y={870} t0={s(23)} bg={E.red} fg={E.card} anchor="center" /></>],
  [24, (t, s) => <><EBg /><Side k="rules" /><EHead text="Then there are private gifts" y={125} size={68} />
    <Illo src={IL('gift')} x={1120} y={260} w={700} t0={0.2} />
    <ECard x={120} y={260} w={940} t0={s(25)} title="$250 per child · Michael and Susan Dell" lines={['for 25 million children born 2016 through 2024']} color={E.teal} />
    <ECard x={120} y={450} w={940} t0={s(26)} title="Auto-opened accounts" lines={['ZIP codes with a median family income of about $117,300 or less']} color={E.blue} />
    <EText text="figure from the program's partner" x={150} y={605} t0={s(27)} size={26} w={900} />
    <ETag text="THE NEIGHBORHOOD'S INCOME, NOT YOURS" x={120} y={680} t0={s(28)} bg={E.mustard} fg={E.ink} />
    <ETag text="+ CHILDREN ON MILITARY BASES" x={120} y={780} t0={s(29)} bg={E.teal} fg={E.card} />
    <ETag text="DEPOSITED AS CASH · NO APPLICATION" x={120} y={880} t0={s(30)} bg={E.ink} fg={E.paper} /></>],
  [31, (t, s) => <><EBg /><Side k="rules" /><EHead text="December 21: SpaceX shares" y={125} size={68} />
    <div style={{ position: 'absolute', left: 260, top: 280, width: 560, height: 300, borderRadius: 22, background: E.card, boxShadow: shadow, opacity: ease(t, 0.3, 0.4), borderTop: `12px solid ${E.green}` }}><div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: E.green, textAlign: 'center', marginTop: 22 }}>Claimed account</div></div>
    <div style={{ position: 'absolute', left: 1100, top: 280, width: 560, height: 300, borderRadius: 22, background: E.card, boxShadow: shadow, opacity: ease(t, 0.6, 0.4), borderTop: `12px solid ${E.grey}` }}><div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: E.grey, textAlign: 'center', marginTop: 22 }}>Not claimed</div></div>
    {[0, 1].map((i) => { const p = ease(t, 1.2 + i * 0.6, 0.9); return <div key={i} style={{ position: 'absolute', left: 430 + i * 120, top: 120 + p * 330, width: 100, height: 100, borderRadius: 50, background: E.mustard, opacity: p > 0 ? 1 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 22, color: E.ink, boxShadow: shadow }}>SHARE</div>; })}
    <ECard x={260} y={640} w={1400} t0={s(32)} title="2 shares per child" lines={['one from the company, one from Elon Musk · claimed accounts only']} color={E.green} size={46} /></>],
  [33, (t, s) => <><EBg /><Side k="rules" /><EHead text="And more money, more rules" y={125} size={68} />
    <Box x={120} y={290} w={520} t0={0.4} title="Other donors" sub="own rules" color={E.teal} />
    <Box x={700} y={290} w={520} t0={1.2} title="Employers" sub="own rules" color={E.blue} />
    <Box x={1280} y={290} w={520} t0={2.0} title="Some states" sub="own rules" color={E.coral} />
    <ETag text="CHECK YOUR CHILD'S ACTUAL ACCOUNT" x={960} y={560} t0={s(34)} bg={E.mustard} fg={E.ink} size={36} anchor="center" />
    <ECard x={560} y={700} w={800} t0={s(35)} title="$0 to claim · $0 to keep" color={E.green} size={52} /></>],
  [36, (t, s) => <><EBg tone="ink" />
    <EHead text="Finding this useful?" y={330} size={84} center color={E.paper} />
    <ETag text="👍 LIKE" x={960} y={500} t0={0.6} bg={E.mustard} fg={E.ink} size={54} anchor="center" />
    <EText text="It helps YouTube show it to other parents." x={960} y={660} t0={s(37)} size={40} w={1400} center color={E.paper} /></>],
  [38, () => <Chapter n={2} title="The case for claiming it" ill="family-21" />],
  [39, (t, s) => <><EBg /><Side k="claim" /><EHead text="Money your family didn't earn" y={125} size={70} w={1700} />
    <Illo src={IL('family-7')} x={1000} y={300} w={800} t0={0.3} />
    <ECard x={120} y={320} w={800} t0={1.6} title="Claiming costs nothing" color={E.green} size={50} />
    <ECard x={120} y={500} w={800} t0={s(40)} title="$0 of your own money" lines={['needed to get the federal deposit']} color={E.green} size={50} /></>],
  [41, (t, s) => { const w = 1100; return <><EBg /><Side k="claim" /><EHead text="Some gifts only reach claimed accounts" y={125} size={64} w={1700} />
    <ECard x={120} y={270} w={820} t0={s(42)} title="Example: the SpaceX shares" color={E.mustard} />
    <ECard x={980} y={270} w={820} t0={s(43)} title="Born by the end of 2026" lines={['can still qualify']} color={E.green} />
    <ETag text="CLAIM BY DEC 2028 · SHARES MUST ARRIVE BEFORE THE YEAR THE CHILD TURNS 18" x={120} y={470} t0={s(44)} bg={E.ink} fg={E.paper} size={30} />
    <EText text="A baby: time left to get the shares" x={124} y={600} t0={s(44) + 1.5} size={32} w={1200} color={E.ink} />
    <div style={{ position: 'absolute', left: 120, top: 650, height: 46, borderRadius: 12, background: E.green, width: w * ease(t, s(44) + 1.7, 1.2) }} />
    <EText text="An older kid: a lot shorter" x={124} y={740} t0={s(45)} size={32} w={1200} color={E.ink} />
    <div style={{ position: 'absolute', left: 120, top: 790, height: 46, borderRadius: 12, background: E.coral, width: w * 0.18 * ease(t, s(45) + 0.2, 0.8) }} /></>; }],
  [46, (t, s) => <><EBg /><Side k="claim" /><EHead text="And there's control" y={125} size={70} />
    <Illo src={IL('separated')} x={120} y={280} w={1000} t0={0.3} />
    <ECard x={1180} y={330} w={620} t0={s(47)} title="Two adults could claim the same child" lines={['say, separated parents']} color={E.grey} size={42} />
    <ECard x={1180} y={560} w={620} t0={s(47) + 3.5} title="Whoever completes the claim first gets control" color={E.green} size={42} /></>],
  [48, (t, s) => <><EBg /><Side k="claim" /><EHead text="Then there's time" y={125} size={70} />
    <EText text="$1,000 · nothing added · about 18 years · nothing taken out" x={124} y={225} t0={s(49)} size={32} w={1400} />
    <div style={{ opacity: ease(t, s(51) - 0.6, 0.4) }}><Bars x={120} y={300} w={1060} max={3380} noteAt={s(54)} note="Annual return after costs, before tax, not adjusted for inflation."
      rows={[
        { label: '7% a year', value: 3380, text: '$3,380', color: E.green, at: s(53) },
        { label: '5% a year', value: 2407, text: '$2,407', color: '#3f9a7a', at: s(52) },
        { label: '3% a year', value: 1702, text: '$1,702', color: E.blue, at: s(51) },
        { label: '0% a year', value: 1000, text: '$1,000', color: E.grey, at: s(55) + 1.2 },
        { label: '-2% a year', value: 695, text: '$695', color: E.red, at: s(55) + 2.6 },
      ]} /></div>
    <Illo src={IL('grow2-21')} x={1240} y={330} w={600} t0={s(50)} round={20} />
    <ETag text="EXAMPLES, NOT PREDICTIONS" x={1540} y={720} t0={s(54)} bg={E.coral} fg={E.card} anchor="center" /></>],
  [56, (t, s) => <><EBg /><Side k="claim" /><EHead text="A very cheap fund" y={125} size={70} />
    <Box x={120} y={300} w={420} t0={0.3} title="Cash" color={E.mustard} size={56} />
    <Arrow x={570} y={350} t0={s(57)} />
    <Box x={690} y={280} w={620} t0={s(57)} title="S&P 500 index fund" sub="State Street · ticker SPYM" color={E.green} size={50} />
    <div style={{ position: 'absolute', left: 1380, top: 300, fontFamily: SERIF, fontWeight: 700, fontSize: 90, color: E.ink, opacity: ease(t, s(57) + 2.5, 0.5) }}>0.02%</div>
    <EText text="a year" x={1390} y={410} t0={s(57) + 2.7} size={36} w={300} color={E.ink} />
    <div style={{ position: 'absolute', left: 760, top: 600, width: 200, height: 200, borderRadius: 100, background: E.mustard, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 80, color: E.ink, scale: `${pop(t, s(58))}`, boxShadow: shadow }}>20¢</div>
    <EText text="a year on $1,000" x={1000} y={680} t0={s(58) + 0.3} size={40} w={600} color={E.ink} /></>],
  [59, (t, s) => <><EBg /><Side k="claim" /><EHead text="College aid, too" y={125} size={70} />
    <Illo src={IL('college')} x={1060} y={280} w={740} t0={0.2} />
    <ECard x={120} y={330} w={880} t0={s(60)} title="2027–28 FAFSA Handbook" lines={['Department of Education', 'Trump Account balances: NOT reported as assets']} color={E.green} size={48} /><Tick x={970} y={340} t0={s(60) + 4} /></>],
  [61, (t, s) => <><EBg /><Side k="claim" /><EHead text="And on privacy…" y={125} size={70} />
    <svg style={{ position: 'absolute', left: 1240, top: 280, width: 420, height: 480, scale: `${pop(t, 0.3)}` }} viewBox="0 0 100 115"><path d="M50 4 L92 20 V52 C92 80 72 100 50 110 C28 100 8 80 8 52 V20 Z" fill={E.green} /><path d="M30 56 L45 71 L72 40" fill="none" stroke={E.card} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <ECard x={120} y={320} w={980} t0={0.5} title="A regulated brokerage account" lines={['what supporters point out']} color={E.green} size={48} />
    <ECard x={120} y={540} w={980} t0={s(62)} title="An adviser told NPR:" lines={['the same kind of federal rules as a bank account']} color={E.green} size={44} /></>],
  [63, () => <Chapter n={3} title="The case for leaving it" ill="laptop-7" />],
  [64, (t, s) => <><EBg /><Side k="leave" /><EHead text="Free money isn't the problem." y={125} size={72} w={1700} />
    <Illo src={IL('laptop-7')} x={1000} y={300} w={800} t0={0.3} />
    <EText text="It's about what you hand over, and what you get back." x={124} y={260} t0={s(65)} size={40} w={800} color={E.ink} />
    <Box x={120} y={430} w={380} t0={s(65) + 0.6} title="Hand over" color={E.coral} />
    <Box x={540} y={430} w={380} t0={s(65) + 1.8} title="Get back" color={E.green} /></>],
  [66, (t, s) => { const items = ['Name', 'Birth date', 'Social Security number', 'Contact details', "+ your child's details"];
    return <><EBg /><Side k="leave" /><EHead text="Start with the data" y={125} size={70} />
    <ECard x={120} y={290} w={640} t0={s(67)} title="Already on file" lines={["the child's basic record", 'the program opened the account']} color={E.grey} />
    <ECard x={860} y={290} w={940} t0={s(68)} title="Claiming adds you" color={E.coral} />
    {items.map((it, i) => { const a = s(69) + i * 0.75; const k = ease(t, a, 0.35);
      return <div key={it} style={{ position: 'absolute', left: 900 + (i % 2) * 450, top: 395 + Math.floor(i / 2) * 64, opacity: k, translate: `${(1 - k) * 20}px 0px`, display: 'flex', gap: 14, alignItems: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 32, color: E.ink }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, background: E.coral }} />{it}</div>; })}
    <Illo src={IL('sign-7')} x={1180} y={600} w={620} t0={s(70)} round={20} />
    <ECard x={120} y={680} w={980} t0={s(70)} title={'"I\'m allowed to act for my child."'} lines={['confirmed under penalty of perjury']} color={E.red} size={44} /></>; }],
  [71, (t, s) => { const tiles: [string, React.ReactNode][] = [
      ['ID documents', <><rect x="6" y="20" width="88" height="60" rx="9" fill={E.mustard} /><circle cx="30" cy="46" r="10" fill={E.ink} /><rect x="18" y="58" width="24" height="12" rx="6" fill={E.ink} /><rect x="50" y="38" width="34" height="7" rx="3" fill={E.card} /><rect x="50" y="52" width="26" height="7" rx="3" fill={E.card} /></>],
      ['Device data', <><rect x="28" y="6" width="44" height="88" rx="9" fill={E.ink} /><rect x="33" y="15" width="34" height="62" rx="3" fill={E.blue} /><circle cx="50" cy="85" r="3.5" fill={E.card} /></>],
      ['Facial geometry from selfies', <><path d="M14 30 V14 H30 M70 14 H86 V30 M86 70 V86 H70 M30 86 H14 V70" fill="none" stroke={E.coral} strokeWidth="7" strokeLinecap="round" /><circle cx="50" cy="48" r="20" fill={E.coral} /><circle cx="43" cy="45" r="2.8" fill={E.card} /><circle cx="57" cy="45" r="2.8" fill={E.card} /><path d="M42 55 Q50 61 58 55" fill="none" stroke={E.card} strokeWidth="3" strokeLinecap="round" /></>]];
    return <><EBg /><Side k="leave" /><EHead text="What the privacy statement lists" y={125} size={66} w={1600} />
    {tiles.map(([lab, icon], i) => { const a = 0.6 + i * 1.6; const k = ease(t, a, 0.5);
      return <div key={lab} style={{ position: 'absolute', left: 150 + i * 560, top: 330 + (1 - k) * 30, width: 500, height: 380, opacity: k, background: E.card, borderRadius: 26, boxShadow: shadow }}>
        <svg viewBox="0 0 100 100" style={{ position: 'absolute', left: 170, top: 50, width: 160, height: 160, scale: `${pop(t, a + 0.2)}` }}>{icon}</svg>
        <div style={{ position: 'absolute', left: 20, right: 20, top: 250, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: E.ink, lineHeight: 1.15 }}>{lab}</div></div>; })}
    <EText text="for identity checks" x={960} y={750} t0={5.5} size={34} w={900} center />
    <ETag text="FOR CHECKING THE ADULT WHO CLAIMS" x={960} y={840} t0={s(72)} bg={E.ink} fg={E.paper} anchor="center" /></>; }],
  [73, (t, s) => <><EBg /><Side k="leave" /><EHead text="Who holds it" y={125} size={70} />
    <Box x={150} y={250} w={460} t0={0.2} title="Treasury" sub="runs the program" color={E.ink} size={50} />
    <Arrow x={620} y={300} t0={s(74)} />
    <Box x={730} y={250} w={460} t0={s(74)} title="BNY" sub="financial agent" color={E.blue} size={50} />
    <Arrow x={1200} y={300} t0={s(74) + 2.2} />
    <Box x={1310} y={250} w={460} t0={s(74) + 2.2} title="Robinhood" sub="runs the accounts" color={E.green} size={50} />
    <ECard x={150} y={480} w={780} t0={s(75)} title="✓ No account fees" lines={["Robinhood's own statement", 'policy: no selling the data, no marketing use']} color={E.green} size={40} />
    <ECard x={990} y={480} w={780} t0={s(76)} title="Treasury's privacy review" lines={['encryption · access controls']} color={E.blue} size={40} />
    <ETag text="RISK IT NAMES: IDENTITY THEFT" x={990} y={700} t0={s(77)} bg={E.red} fg={E.card} />
    <ETag text="SOME RECORDS KEPT UP TO 7 YEARS" x={990} y={790} t0={s(78)} bg={E.mustard} fg={E.ink} />
    <ETag text="CAN'T SIMPLY ASK FOR DELETION" x={990} y={880} t0={s(79)} bg={E.ink} fg={E.paper} /></>],
  [80, (t, s) => <><EBg /><Side k="leave" /><EHead text="Then there's control" y={125} size={70} />
    <Phone x={160} y={250} t0={0.3} />
    <EText text="The dashboard, not the steering wheel." x={660} y={280} t0={s(81)} size={46} w={1150} color={E.ink} weight={900} />
    <ECard x={660} y={420} w={1100} t0={s(82)} title="One fund for cash" lines={["you can't pick another, for now"]} color={E.coral} />
    <ECard x={660} y={610} w={1100} t0={s(83)} title="4 more index funds announced" lines={["not selectable yet"]} color={E.grey} /></>],
  [84, (t, s) => <><EBg /><Side k="leave" /><EHead text="Moving it, or getting out" y={125} size={70} />
    <ECard x={120} y={260} w={1680} t0={s(84)} title="Whole balance → another Trump Account provider" lines={['allowed by law']} color={E.blue} size={42} />
    <ETag text="FIDELITY AND SCHWAB PLAN TO SUPPORT IT · NOT LIVE YET" x={150} y={410} t0={s(85)} bg={E.mustard} fg={E.ink} />
    <ECard x={120} y={500} w={1680} t0={s(86)} title="→ A college plan or your own brokerage" lines={['not while your child is young']} color={E.red} size={42} /><Cross x={1760} y={520} t0={s(86) + 1.5} />
    <ECard x={120} y={700} w={1680} t0={s(87)} title="Close a claimed account" lines={['no easy way back · only in limited circumstances']} color={E.coral} size={42} /></>],
  [89, (t, s) => { const ring = ease(t, s(90) + 0.5, 3); const drop = ease(t, s(92), 1.5); return <><EBg /><Side k="leave" /><EHead text="Gifted stock has its own rule" y={125} size={70} />
    <svg style={{ position: 'absolute', left: 140, top: 280, width: 360, height: 360 }} viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke={E.line} strokeWidth="6" /><circle cx="50" cy="50" r="44" fill="none" stroke={E.coral} strokeWidth="6" strokeDasharray={`${276 * ring} 276`} transform="rotate(-90 50 50)" strokeLinecap="round" /><circle cx="50" cy="50" r={34 * pop(t, 0.3)} fill={E.mustard} /><text x="50" y="56" textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize="15" fill={E.ink}>SHARE</text></svg>
    <ECard x={600} y={290} w={1200} t0={s(90)} title="Hold for 5 years" lines={['or until the year your child turns 18, if that comes first']} color={E.coral} size={48} />
    <ETag text="SELL WHEN THE PRICE LOOKS GOOD?" x={600} y={500} t0={s(91)} bg={E.ink} fg={E.paper} /><Cross x={1330} y={526} t0={s(91) + 1} />
    {t > s(92) && <svg style={{ position: 'absolute', left: 600, top: 620, width: 900, height: 260 }}><polyline points={`0,60 180,40 360,80 ${360 + 180 * drop},${80 + 60 * drop} ${360 + 360 * drop},${80 + 150 * drop}`} fill="none" stroke={E.red} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></svg>}
    <EText text="a single stock can go down" x={1340} y={820} t0={s(92) + 1} size={32} w={500} color={E.red} /></>; }],
  [93, (t, s) => <><EBg /><Side k="leave" /><EHead text="Locked for a long time" y={125} size={70} />
    <AgeLine x={160} y={560} w={1600} from={0} to={60} ticks={[[0, 'birth'], [18, '18'], [59.5, '59½']]} marks={[
      { a: 17.6, label: 'Jan 1 of the year they turn 18', sub: 'special tax period ends', at: s(94), color: E.coral, up: true },
      { a: 18.4, label: '18th birthday', sub: "Robinhood's withdrawal lock ends", at: s(95), color: E.mustard, up: false },
      { a: 40, label: 'Normal IRA rules', at: s(96), color: E.blue, up: true }]} /></>],
  [97, (t, s) => <><EBg /><Side k="leave" /><EHead text="Tax on the way out" y={125} size={70} />
    <ECard x={120} y={270} w={820} t0={0.2} title="Your after-tax money" lines={['not taxed again']} color={E.green} />
    <ECard x={980} y={270} w={820} t0={s(98)} title="Deposit + gifts + growth" lines={['generally taxed as income']} color={E.mustard} />
    <ECard x={120} y={470} w={1680} t0={s(99)} title="Before age 59½: an extra 10% on the taxable part" color={E.red} />
    <ECard x={120} y={620} w={1680} t0={s(100)} title="Exceptions to the extra 10%: college costs, a first home" lines={['income tax still applies']} color={E.blue} /></>],
  [101, (t, s) => <><EBg /><Side k="leave" /><EHead text="If your child gets SSI" y={125} size={70} />
    <AgeLine x={200} y={560} w={1520} from={14} to={19} ticks={[[15, '15'], [16, '16'], [17, '17'], [18, '18']]} marks={[
      { a: 15.4, label: 'Ignored', sub: 'during childhood', at: 0.6, color: E.green, up: true },
      { a: 18, label: 'Counts from Jan 1', sub: 'of the year they turn 18', at: s(102), color: E.coral, up: true },
      { a: 17, label: 'ABLE rollover option', sub: 'the year they turn 17', at: s(103), color: E.blue, up: false }]} />
    <ETag text="MEDICAID, SNAP: OWN RULES · CHECK EACH ONE" x={960} y={900} t0={s(104)} bg={E.ink} fg={E.paper} anchor="center" /></>],
  [105, () => <Chapter n={4} title="What happens if you don't claim" ill="envelope" />],
  [106, (t, s) => <><EBg /><Side k="rules" /><EHead text="It doesn't disappear" y={125} size={70} />
    <Illo src={IL('envelope')} x={1060} y={280} w={740} t0={0.2} />
    <ETag text="PARENTS CAN'T OPT OUT" x={120} y={290} t0={s(107)} bg={E.blue} fg={E.card} />
    <ETag text="NO DEADLINE TO CLAIM THE ACCOUNT" x={120} y={380} t0={s(108)} bg={E.blue} fg={E.card} />
    <ECard x={120} y={490} w={880} t0={s(109)} title="Gift money stays invested" color={E.green} />
    <ECard x={120} y={660} w={880} t0={s(110)} title="Your child can claim it as an adult" lines={['after verifying their identity']} color={E.teal} /></>],
  [111, (t, s) => <><EBg /><Side k="rules" /><EHead text="But some things need a claim" y={125} size={70} />
    <ECard x={120} y={290} w={1680} t0={s(112)} title="The $1,000 election" lines={['made by a parent or another adult claiming the child · not something your child can do later']} color={E.mustard} />
    <ECard x={120} y={490} w={1680} t0={s(113)} title="SpaceX shares" lines={['claimed accounts · deadlines apply']} color={E.mustard} />
    <ETag text="LEAVING IT: KEEPS THE ACCOUNT · CAN MISS SOME MONEY" x={960} y={720} t0={s(114)} bg={E.coral} fg={E.card} size={34} anchor="center" /></>],
  [115, (t, s) => <><EBg /><Side k="rules" /><EHead text="If you do claim" y={125} size={70} />
    <Step n={1} title="TrumpAccounts.gov" sub="official website or app" x={120} y={290} t0={0.4} />
    <Step n={2} title="Verify your ID" sub="parent or guardian" x={690} y={290} t0={s(116)} />
    <Step n={3} title="IRS Form 4547" sub="the claim form itself" x={1260} y={290} t0={s(116) + 3} />
    <div style={{ position: 'absolute', left: 1300, top: 520, display: 'flex', gap: 20, alignItems: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 40, color: E.ink, opacity: ease(t, s(117)) }}>
      <div style={{ width: 64, height: 64, borderRadius: 12, border: `6px solid ${E.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: E.green, fontSize: 52 }}>{t > s(117) + 1 ? '✓' : ''}</div>Elect $1,000</div>
    <ETag text="ALREADY ELECTED? DON'T DO IT AGAIN" x={1150} y={660} t0={s(118)} bg={E.ink} fg={E.paper} /></>],
  [119, (t, s) => <><EBg /><Side k="rules" /><EHead text="Be careful: scams" y={125} size={70} color={E.red} />
    <Illo src={IL('scam')} x={1060} y={280} w={740} t0={0.2} />
    <ECard x={120} y={300} w={880} t0={s(121)} title="A processing fee?" lines={['claiming is free · red flag']} color={E.red} /><Cross x={970} y={320} t0={s(121) + 1} />
    <ECard x={120} y={490} w={880} t0={s(122)} title="Your password or a one-time code?" lines={['never to someone who contacted you']} color={E.red} /><Cross x={970} y={510} t0={s(122) + 1} />
    <ETag text="GO TO TrumpAccounts.gov YOURSELF" x={120} y={700} t0={s(122) + 2} bg={E.ink} fg={E.paper} /></>],
  [123, () => <Chapter n={5} title="If you add your own money" ill="coinjar" />],
  [124, (t, s) => <><EBg /><Side k="q" /><EHead text="The second door" y={125} size={70} />
    <Illo src={IL('doors')} x={1000} y={280} w={800} t0={0.2} />
    <EText text="Should you put in your own money?" x={124} y={280} t0={0.3} size={44} w={820} color={E.ink} weight={900} />
    <EText text="Both sides often agree on one thing:" x={124} y={420} t0={s(125)} size={36} w={820} />
    <ECard x={120} y={500} w={820} t0={s(126)} title="It depends on what the money is for" color={E.mustard} size={50} /></>],
  [127, (t, s) => { const f = ease(t, 0.6, 1.4); return <><EBg /><Side k="rules" /><EHead text="$5,000 a year per child" y={125} size={70} />
    <EText text="families + friends + employers, in total · 2026 and 2027" x={124} y={225} t0={0.3} size={32} w={1500} />
    <div style={{ position: 'absolute', left: 120, top: 300, width: 1680, height: 90, borderRadius: 16, background: '#efe9dc', overflow: 'hidden' }}>
      <div style={{ display: 'flex', height: '100%', width: `${f * 100}%` }}>{([['Family', E.teal, 0.4], ['Friends', E.blue, 0.25], ['Employer', E.mustard, 0.35]] as [string, string, number][]).map(([l, c, w]) => <div key={l} style={{ width: `${w * 100}%`, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 34, color: E.card }}>{l}</div>)}</div></div>
    <div style={{ position: 'absolute', right: 120, top: 400, fontFamily: SERIF, fontWeight: 700, fontSize: 48, color: E.ink, opacity: ease(t, 2) }}>$5,000</div>
    <EText text="Doesn't count toward it:" x={124} y={520} t0={s(128)} size={34} w={900} color={E.ink} weight={900} />
    <ECard x={120} y={590} w={800} t0={s(128) + 0.4} title="The $1,000 federal deposit" color={E.grey} size={40} />
    <ECard x={980} y={590} w={820} t0={s(128) + 2.4} title="Treasury gifts to whole groups" lines={['like the Dell gift']} color={E.grey} size={40} /></>; }],
  [129, (t, s) => <><EBg /><Side k="rules" /><EHead text="Employers can chip in" y={125} size={70} />
    <EText text="through a qualifying program" x={124} y={225} t0={0.4} size={32} w={1200} />
    <ECard x={120} y={300} w={1680} t0={s(130)} title="Up to $2,500 a year per employee, not per child" lines={["no federal income tax for the employee going in"]} color={E.mustard} />
    <ECard x={120} y={490} w={1680} t0={s(131)} title="Taxed when it comes out" lines={["counts toward the child's $5,000"]} color={E.coral} />
    <ECard x={120} y={680} w={1680} t0={s(132)} title="Example: Dell Technologies" lines={["a match for employees' newborns · separate from the Dell family's gift"]} color={E.blue} /></>],
  [133, (t, s) => <><EBg /><Side k="rules" /><EHead text="One more catch at 18" y={125} size={70} />
    <Box x={120} y={290} w={480} t0={0.3} title="Trump Account" color={E.ink} size={48} />
    <Arrow x={630} y={335} t0={s(134)} />
    <Box x={750} y={290} w={480} t0={s(134)} title="Roth IRA" sub="normal rules" color={E.green} size={48} />
    <ECard x={120} y={500} w={820} t0={s(135)} title="Taxable part" lines={['counts as income that year']} color={E.mustard} />
    <ECard x={980} y={500} w={820} t0={s(135) + 4} title="Kiddie tax" lines={['can apply for some students']} color={E.mustard} />
    <ETag text="CONVERTING AT 18 ISN'T AUTOMATICALLY FREE" x={960} y={760} t0={s(136)} bg={E.red} fg={E.card} size={34} anchor="center" /></>],
  [137, (t, s) => <><EBg /><Side k="rules" /><EHead text="If the goal is college" y={125} size={62} />
    <Table hi={1} />
    <ETag text="PARENT KEEPS CONTROL · CAN SWITCH TO ANOTHER FAMILY MEMBER" x={120} y={720} t0={s(139)} bg={E.teal} fg={E.card} />
    <ETag text="OTHER USES: GROWTH TAXED + 10% (SOME EXCEPTIONS) · SOME STATES ADD A TAX BREAK" x={120} y={805} t0={s(140)} bg={E.ink} fg={E.paper} size={28} /></>],
  [142, (t, s) => <><EBg /><Side k="rules" /><EHead text="If your teen has a job" y={125} size={62} />
    <Table hi={2} />
    <ETag text="FROM A JOB OR THEIR OWN SMALL BUSINESS" x={120} y={720} t0={0.6} bg={E.coral} fg={E.card} />
    <ETag text="QUALIFIED WITHDRAWALS IN RETIREMENT: TAX-FREE" x={120} y={805} t0={s(144)} bg={E.green} fg={E.card} /></>],
  [145, (t, s) => <><EBg /><Side k="rules" /><EHead text="The Trump Account's pitch" y={125} size={62} />
    <Table hi={0} />
    <ETag text="NO INCOME NEEDED · START FROM BABY" x={120} y={720} t0={0.4} bg={E.green} fg={E.card} />
    <ETag text="TRADE-OFF: LOCKED FOR YEARS · NARROW CHOICE · MOSTLY TAXED" x={120} y={805} t0={s(147)} bg={E.coral} fg={E.card} /></>],
  [148, () => <Chapter n={6} title="Why so few have claimed" ill="crowd" />],
  [149, (t, s) => <><EBg /><Side k="know" /><EHead text="≈ 1 in 8 claimed" y={125} size={80} color={E.green} />
    <Dots x={160} y={340} lit={9} t0={0.2} gap={56} r={14} />
    <ETag text="WHY SO LOW? NOBODY KNOWS THE SPLIT" x={1000} y={300} t0={s(151)} bg={E.mustard} fg={E.ink} size={32} />
    <ECard x={1000} y={420} w={800} t0={s(152)} title="Awareness: surveyed" lines={['Urban Institute: lowest among families who stand to gain most']} color={E.green} size={40} />
    <ECard x={1000} y={640} w={800} t0={s(153)} title="Reasons for not claiming" lines={['not surveyed']} color={E.coral} size={40} /></>],
  [154, (t, s) => <><EBg /><Side k="know" /><EHead text="What we have is reporting" y={125} size={70} />
    <EText text="what parents told NPR · reported, not measured" x={124} y={225} t0={0.3} size={32} w={1200} />
    <Illo src={IL('crowd')} x={1000} y={300} w={800} t0={0.2} />
    <ETag text="WORRIED ABOUT HANDING OVER INFORMATION" x={120} y={330} t0={s(155)} bg={E.coral} fg={E.card} />
    <ETag text="GLITCHES WHEN SIGNING UP" x={120} y={430} t0={s(156)} bg={E.coral} fg={E.card} />
    <ETag text="DON'T TRUST WHO'S BEHIND IT" x={120} y={530} t0={s(157)} bg={E.coral} fg={E.card} />
    <ETag text="MAY NOT KNOW THEIRS EXISTS" x={120} y={630} t0={s(158)} bg={E.coral} fg={E.card} /></>],
  [159, (t, s) => { const r = ease(t, s(160), 1.4); return <><EBg /><Side k="know" /><EHead text="Late November 2026" y={125} size={70} />
    <ECard x={120} y={290} w={1200} t0={0.3} title="More than 90% of the accounts the Dell gift went into were still unclaimed" lines={['Michael Dell, end of November']} color={E.mustard} size={44} />
    {t > s(160) && <svg style={{ position: 'absolute', left: 300, top: 560, width: 1000, height: 300 }}><polyline points={`0,260 ${900 * r},${260 - 200 * r}`} fill="none" stroke={E.green} strokeWidth={12} strokeLinecap="round" /><circle cx={900 * r} cy={260 - 200 * r} r={16} fill={E.green} /></svg>}
    <EText text="claims have picked up since" x={1240} y={640} t0={s(160) + 1} size={36} w={600} color={E.green} weight={900} /></>; }],
  [161, () => <Chapter n={7} title="So here's where it lands" ill="ending" />],
  [162, (t, s) => <><EBg />
    <div style={{ position: 'absolute', left: 0, top: 0, width: 960, height: 1080, background: 'rgba(46,139,87,0.08)' }} />
    <div style={{ position: 'absolute', left: 960, top: 0, width: 960, height: 1080, background: 'rgba(222,116,88,0.10)' }} />
    <Kicker text="CLAIM IT" color={E.green} /><Kicker text="LEAVE IT" x={1040} color={E.coral} t0={s(163)} />
    <ECard x={120} y={220} w={740} t0={0.2} title="Money your family didn't earn" lines={['and years to grow']} color={E.green} size={48} />
    <ECard x={1040} y={220} w={760} t0={s(163)} title="Keep your details" lines={['no ID check handed over', 'wait to see how the rules settle']} color={E.coral} size={48} />
    <ETag text="BOTH SIDES HAVE A REAL CASE" x={960} y={620} t0={s(164)} bg={E.ink} fg={E.paper} size={40} anchor="center" />
    <ETag text="THE RULES ARE STILL CHANGING · CHECK THE LATEST" x={960} y={740} t0={s(165)} bg={E.mustard} fg={E.ink} size={34} anchor="center" /></>],
  [166, (t, s) => <><EBg tone="ink" />
    <EHead text="Like hearing both sides?" y={300} size={84} center color={E.paper} />
    <ETag text="👍 LIKE" x={600} y={500} t0={s(166) + 2.6} bg={E.mustard} fg={E.ink} size={50} anchor="center" />
    <ETag text="↗ SHARE" x={960} y={500} t0={s(166) + 3.4} bg={E.teal} fg={E.card} size={50} anchor="center" />
    <ETag text="SUBSCRIBE" x={1340} y={500} t0={s(166) + 6.5} bg={E.red} fg={E.card} size={50} anchor="center" />
    <EText text="…with a parent who's wondering the same thing" x={960} y={650} t0={s(166) + 4} size={36} w={1400} center color={E.paper} /></>],
  [167, (t, s) => <><EBg /><Side k="q" /><EHead text="Over to you" y={125} size={76} />
    <Illo src={IL('ending')} x={1000} y={280} w={800} t0={0.2} />
    <ECard x={120} y={300} w={820} t0={s(168)} title="If one were already open for your child, would you claim it?" color={E.teal} size={44} />
    <ECard x={120} y={530} w={820} t0={s(169)} title="Would you put in any of your own money?" color={E.mustard} size={44} />
    <ETag text="💬 TELL ME WHY IN THE COMMENTS" x={120} y={760} t0={s(170)} bg={E.ink} fg={E.paper} size={34} />
    <Foot text="Rules as of Dec 23, 2026 · TrumpAccounts.gov · Not financial or tax advice" /></>],
];

const Beat: React.FC<{ b: number; render: Beat[1] }> = ({ b, render }) => { const t = useT(); const s: S = (k) => SENT[k][0] - SENT[b][0] + 0.1; return <>{render(t, s)}</>; };

export const ED_FRAMES = Math.round(DURATION * FPS);
export const TrumpEditorial: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => { useEFonts();
  const st = B.map(([b]) => (b === 0 ? 0 : Math.round((SENT[b][0] - 0.1) * FPS)));
  return <>
    {B.map(([b, render], k) => <Sequence key={b} from={st[k]} durationInFrames={(k < B.length - 1 ? st[k + 1] : ED_FRAMES) - st[k]}><Beat b={b} render={render} /></Sequence>)}
    {withAudio && <Audio src={staticFile('trumpacct/voice.wav')} />}
  </>; };
