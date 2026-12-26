// TrumpAccounts.tsx: "Trump Accounts: Should Parents Claim Them?" (Long, 16:9), Jaxon's House, point-counterpoint, no music.
// Beat keys are sentence indexes (timeline.ts); each beat starts 0.1 s before its sentence; s(j) = when sentence j starts inside the beat.
// Every claim on screen follows the fact-checked script (E:/Claude/Jaxon's House/trump-accounts-claim-it). Generic screens only, no real app, no likenesses.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { SENT, DURATION } from './timeline';
import { C, useT, ease, inout, pop, lerp, H1, Pill, Label, Bg, Layer, Chapter, Check, Cross } from '../adaptive/kit';
import { Person, Thought, Scale } from '../audiobooks/akit';
import { CLAIM, LEAVE, RULES, KNOW, SKIN, SplitT, SideT, Note, Kid, KidGrid, Account, Padlock, OpenHand, Share, Coin, Door, Card, Stamp, Growth, Dashboard, Flow, AgeLine, House, ZipMap, Face, Table3 } from './tkit';

const TOTAL = 7;
type S = (j: number) => number;
type BeatDef = [number, (t: number, s: S) => React.ReactNode];
const DISC = 'General information, not financial or tax advice.';
const Src: React.FC<{ text: string }> = ({ text }) => <Note text={text} />;
const Big: React.FC<{ text: string; x: number; y: number; t0: number; color?: string; size?: number }> = ({ text, x, y, t0, color = C.ink, size = 120 }) => { const t = useT(); const k = pop(t, t0, 0.5); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y, translate: '-50% -50%', scale: `${k}`, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, whiteSpace: 'pre', textAlign: 'center', lineHeight: 1.0 }}>{text}</div>; };

const B: BeatDef[] = [
  // ---------- HOOK ----------
  [0, (t, s) => <><Bg />
    <Layer><KidGrid x={330} y={300} t={t} t0={0.2} /></Layer>
    <Big text="70,000,000+" x={960} y={190} t0={0.3} color={C.ink} size={110} />
    <Label text="kids with an investment account in their name" x={960} y={262} t0={1.2} size={36} color={C.sub} />
    {t > s(1) && <Pill text="MOST PARENTS NEVER OPENED ONE" x={960} y={900} anchor="center" t0={s(1)} bg={C.panel2} fg={C.ink} size={40} />}
    {t > s(2) && <Stamp text="OPENED AUTOMATICALLY" x={1560} y={200} t0={s(2) + 0.3} color={C.yellow} size={32} />}
    <Note text={DISC} left /><Note text="each icon ≈ 1 million kids" /></>],
  [3, (t, s) => { const lit = Math.round(Math.min(9, Math.max(0, (t - 1.2) * 4))); return <><Bg />
    <Layer><KidGrid x={330} y={300} t={t + 5} t0={0} lit={lit} /></Layer>
    <Big text="9.2 MILLION CLAIMED" x={960} y={190} t0={0.6} color={CLAIM} size={96} />
    <Label text="by December 17, according to SpaceX" x={960} y={262} t0={1.4} size={36} color={C.sub} />
    {t > s(4) && <Pill text="≈ 1 IN 8" x={960} y={890} anchor="center" t0={s(4)} bg={C.yellow} size={60} />}
    {t > s(5) && <Pill text="MISSING OUT ON FREE MONEY?" x={120} y={1000 - 70} t0={s(5)} bg={CLAIM} size={34} />}
    {t > s(6) && <Pill text="OR GOOD REASONS TO WAIT?" x={1800 - 620} y={1000 - 70} t0={s(6)} bg={LEAVE} size={34} />}
    <Note text="SpaceX release, Dec 21, 2026 · approximate" /></>; }],
  // ---------- SETUP ----------
  [7, (t, s) => <><Bg /><H1 text="TRUMP ACCOUNTS" size={92} />
    <Layer><Account x={1420} y={520} k={pop(t, 0.4)} label="OPENED FOR YOU" lock><Kid x={-140} y={90} s={1.6} color={C.sub} /><text x={-80} y={0} fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.ink}>YOUR CHILD</text><text x={-80} y={45} fontFamily="Nunito" fontWeight={900} fontSize={26} fill={C.sub}>OCT 2026</text></Account></Layer>
    {t > s(8) && <><Pill text="LAW PASSED IN 2025" x={120} y={300} t0={s(8)} bg={C.panel2} fg={C.ink} size={40} /><Pill text="AUTO-OPENED FROM OCTOBER" x={120} y={400} t0={s(8) + 2.6} bg={C.panel2} fg={C.ink} size={40} /></>}
    {t > s(9) && <><Pill text="✓ VALID SOCIAL SECURITY NUMBER" x={120} y={560} t0={s(9) + 0.5} bg={CLAIM} size={38} /><Pill text="✓ UNDER 18" x={120} y={660} t0={s(9) + 2.2} bg={CLAIM} size={38} /><Label text="there's a good chance one is already waiting" x={120} y={780} t0={s(9) + 3.8} size={34} color={C.ink} anchor="left" /></>}
    <Note text={DISC} /></>],
  [10, (t, s) => <><Bg /><H1 text="SO WHAT IS IT?" size={84} />
    <Card x={160} y={300} w={700} t0={0.3} title="COLLEGE FUND" color={C.sub} size={52} dim /><Card x={1000} y={300} w={800} t0={1.4} title="BANK ACCOUNT TO DIP INTO" color={C.sub} size={44} dim />
    <Layer><Cross x={800} y={300} s={1.1} k={pop(t, 0.9)} /><Cross x={1800} y={300} s={1.1} k={pop(t, 2.2)} /></Layer>
    {t > s(11) && <><Big text="IRA" x={960} y={640} t0={s(11)} color={C.yellow} size={190} /><Label text="INDIVIDUAL RETIREMENT ACCOUNT · in your child's name" x={960} y={790} t0={s(11) + 1} size={42} color={C.ink} /></>}</>],
  [12, (t, s) => <><Bg /><H1 text="TWO SEPARATE DECISIONS" size={80} center y={110} />
    <Layer><Door x={620} y={820} k={pop(t, s(13) - 0.2)} color={C.blue} label="DOOR 1" q /><Door x={1300} y={820} k={pop(t, s(14) - 0.2)} color={C.teal} label="DOOR 2" q /></Layer>
    {t > s(13) && <Pill text="CLAIM IT?" x={620} y={260} anchor="center" t0={s(13)} bg={C.blue} size={44} />}
    {t > s(14) && <Pill text="ADD YOUR OWN MONEY?" x={1300} y={260} anchor="center" t0={s(14)} bg={C.teal} size={44} />}
    {t > s(15) && <><Pill text="STRONGEST CASE: CLAIM IT" x={120} y={960} t0={s(15)} bg={CLAIM} size={32} /><Pill text="STRONGEST CASE: LEAVE IT" x={1260} y={960} t0={s(15) + 2.4} bg={LEAVE} size={32} /></>}
    {t > s(16) && <Stamp text="NO VERDICT" x={960} y={990} t0={s(16)} color={C.red} size={34} rot={0} />}
    {t > s(17) && <Label text="that part is yours" x={960} y={890} t0={s(17)} size={34} color={C.yellow} />}</>],
  // ---------- CH1 WHAT'S IN THERE ----------
  [18, () => <Chapter n={1} total={TOTAL} title={"WHAT'S ACTUALLY\nIN THERE"} icon={<Account x={0} y={0} s={0.8} label="ACCOUNT" />} />],
  [19, (t, s) => <><Bg /><SideT kind="rules" /><H1 text="NOT EVERY CHILD GETS THE SAME" size={66} />
    <Layer><Account x={1450} y={560} s={1.25} k={pop(t, 0.2)} lock>{t > s(20) && <Coin x={0} y={30} r={80} k={pop(t, s(20) + 0.8)} text="$1K" color={t > s(24) ? '#5a6a8a' : C.yellow} />}</Account></Layer>
    <Card x={120} y={280} w={860} t0={s(20)} title="$1,000 FEDERAL DEPOSIT · one time" color={C.yellow} size={46} from="top" lines={t > s(21) ? ['U.S. citizens born 2025 through 2028'] : []} />
    {t > s(23) && <Card x={120} y={520} w={860} t0={s(23)} title="A PARENT MUST ELECT IT" color={LEAVE} size={46} lines={['on IRS Form 4547']} />}
    {t > s(24) && <><Stamp text="ACCOUNT ≠ $1,000 INSIDE" x={1450} y={880} t0={s(24) + 0.4} color={LEAVE} size={40} rot={-4} /></>}</>],
  [25, (t, s) => <><Bg /><SideT kind="rules" /><H1 text="THEN THERE ARE PRIVATE GIFTS" size={66} />
    {t > s(26) && <Card x={120} y={260} w={820} t0={s(26)} title="$250 PER CHILD · DELL GIFT" color={C.teal} size={46} from="top" lines={['Michael and Susan Dell', '25 million children born 2016 through 2024']} />}
    {t > s(27) && <><Layer><ZipMap x={1130} y={250} t={t} t0={s(27) + 0.3} cell={100} /></Layer>
      <Card x={120} y={560} w={820} t0={s(27) + 1.5} title="AUTO-OPENED ACCOUNTS" color={CLAIM} size={40} lines={['ZIP codes with median FAMILY income', 'about $117,300 or less']} /></>}
    {t > s(28) && <Label text="figure from the program's partner" x={1370} y={780} t0={s(28)} size={32} color={C.sub} />}
    <Note text="green = ZIP areas in · grey = out (illustration)" /></>],
  [29, (t, s) => <><Bg /><SideT kind="rules" /><H1 text="THE NEIGHBORHOOD'S INCOME, NOT YOURS" size={62} />
    <Layer><ZipMap x={200} y={300} t={t} t0={0} cell={100} /><House x={1400} y={720} s={1.5} k={pop(t, 0.8)} /><Cross x={1560} y={420} s={1.2} k={pop(t, 1.6)} /></Layer>
    <Label text="ZIP-code median" x={440} y={820} t0={0.4} size={36} color={CLAIM} /><Label text="your household income" x={1400} y={780} t0={1.0} size={36} color={C.ink} />
    {t > s(30) && <Pill text="+ CHILDREN ON MILITARY BASES" x={120} y={930} t0={s(30)} bg={C.teal} size={36} />}
    {t > s(31) && <Pill text="DEPOSITED AS CASH · NO APPLICATION" x={1000} y={930} t0={s(31)} bg={C.panel2} fg={C.ink} size={36} />}</>],
  [32, (t, s) => { const slide = inout(t, 1.0, 1.2); return <><Bg /><SideT kind="rules" /><H1 text="DECEMBER 21: SPACEX SHARES" size={70} />
    <Layer>
      <Account x={560} y={620} k={pop(t, 0.2)} claimed label="CLAIMED" />
      <Account x={1360} y={620} k={pop(t, 0.4)} dim={1} label="NOT CLAIMED" />
      <Share x={lerp(260, 500, slide)} y={lerp(300, 640, slide)} k={pop(t, 0.6)} />
      <Share x={lerp(860, 630, slide)} y={lerp(300, 640, slide)} k={pop(t, 0.8)} />
      {t > s(33) && <Share x={1360} y={340} k={pop(t, s(33) + 1.5)} dim />}
    </Layer>
    {t > s(33) && <><Pill text="2 SHARES PER CHILD" x={560} y={850} anchor="center" t0={s(33)} bg={C.yellow} size={40} /><Label text="1 from the company · 1 from Elon Musk" x={560} y={940} t0={s(33) + 1.2} size={32} color={C.ink} /><Label text="claimed accounts only" x={1360} y={850} t0={s(33) + 3.4} size={34} color={C.sub} /></>}</>; }],
  [34, (t, s) => <><Bg /><SideT kind="rules" /><H1 text="AND MORE MONEY, MORE RULES" size={70} />
    {['OTHER DONORS', 'EMPLOYERS', 'STATES'].map((l, i) => <Card key={l} x={120 + i * 380} y={300 + i * 40} w={340} t0={0.4 + i * 0.9} title={l} color={[C.teal, C.blue, C.orange][i]} size={40} lines={['own rules']} />)}
    {t > s(35) && <Pill text="CHECK YOUR CHILD'S ACTUAL ACCOUNT" x={120} y={680} t0={s(35)} bg={C.yellow} size={42} />}
    {t > s(36) && <Stamp text="$0 TO CLAIM · $0 TO KEEP" x={1500} y={480} t0={s(36)} color={CLAIM} size={44} rot={-6} />}</>],
  [37, (t, s) => <><Bg panel /><H1 text="FINDING THIS USEFUL?" size={80} center y={260} />
    <Pill text="👍 LIKE" x={960} y={480} anchor="center" t0={0.6} bg={C.yellow} size={70} />
    {t > s(38) && <Label text="it helps YouTube show it to other parents" x={960} y={660} t0={s(38)} size={42} color={C.ink} />}</>],
  // ---------- CH2 CASE FOR CLAIMING ----------
  [39, () => <Chapter n={2} total={TOTAL} title={'THE CASE FOR\nCLAIMING IT'} icon={<OpenHand x={0} y={-10} s={1.3} />} />],
  [40, (t, s) => <><Bg /><SideT kind="claim" t0={0.2} /><H1 text="MONEY YOUR FAMILY DIDN'T EARN" size={60} y={110} />
    <Layer><Account x={480} y={600} k={pop(t, 0.3)} claimed label="CLAIMED"><Coin x={-80} y={40} r={60} k={pop(t, 1.0)} text="$" /><Coin x={60} y={40} r={60} k={pop(t, 1.4)} text="$" /></Account></Layer>
    <Stamp text="CLAIMING COSTS NOTHING" x={480} y={880} t0={2.2} color={CLAIM} size={40} rot={-4} />
    {t > s(41) && <Card x={1020} y={360} w={800} t0={s(41)} title="$0 OF YOUR OWN MONEY" color={CLAIM} size={50} lines={['needed to get the federal deposit']} />}</>],
  [42, (t, s) => { const w0 = 1400; const old = inout(t, s(46), 1); return <><Bg /><SideT kind="claim" t0={0.1} /><H1 text="SOME GIFTS ONLY REACH CLAIMED ACCOUNTS" size={56} y={110} />
    <Layer><Account x={360} y={460} s={0.8} claimed label="CLAIMED"><Share x={-60} y={40} s={0.9} k={pop(t, 0.6)} /><Share x={70} y={40} s={0.9} k={pop(t, 0.9)} /></Account>
      <Account x={1000} y={460} s={0.8} dim={1} label="NOT CLAIMED" /></Layer>
    {t > s(44) && <Card x={1300} y={330} w={520} t0={s(44)} title="BORN BY END OF 2026" color={C.yellow} size={40} lines={["can still qualify"]} />}
    {t > s(45) && <><Label text="CLAIM BY DEC 2028 · SHARES MUST ARRIVE BEFORE THE YEAR THE CHILD TURNS 18" x={960} y={700} t0={s(45)} size={34} color={C.yellow} />
      <div style={{ position: 'absolute', left: 260, top: 790, width: w0, fontFamily: 'Nunito', fontWeight: 900 }}>
        <div style={{ fontSize: 30, color: C.sub, marginBottom: 8 }}>BABY: time left to get the shares</div>
        <div style={{ height: 40, borderRadius: 20, background: CLAIM, width: w0 * ease(t, s(45) + 1, 0.8) }} />
        {t > s(46) && <><div style={{ fontSize: 30, color: C.sub, margin: '18px 0 8px' }}>OLDER KID: a lot shorter</div><div style={{ height: 40, borderRadius: 20, background: LEAVE, width: w0 * 0.18 * old }} /></>}
      </div></>}</>; }],
  [47, (t, s) => { const reach = inout(t, 0.4, 1.4); const win = t > s(48) + 3; return <><Bg /><SideT kind="claim" t0={0.1} /><H1 text="AND THERE'S CONTROL" size={72} y={110} />
    <Layer><Account x={960} y={560} s={0.85} k={pop(t, 0.2)} claimed={win} label={win ? 'CONTROL' : 'ONE CHILD'} />
      <Person x={lerp(260, 470, reach)} y={940} s={0.95} t={t} skin={SKIN[1]} shirt={C.teal} mouth="flat" />
      <Person x={lerp(1660, 1450, reach * 0.8)} y={940} s={0.95} t={t + 1} skin={SKIN[3]} shirt={C.orange} mouth="flat" />
      {win && <Coin x={470} y={560} r={56} k={pop(t, s(48) + 3)} text="🔑" color={CLAIM} />}</Layer>
    {t > s(48) && <Label text="e.g. separated parents" x={960} y={820} t0={s(48) + 0.4} size={34} color={C.sub} />}
    {win && <Pill text="FIRST TO COMPLETE THE CLAIM GETS CONTROL" x={960} y={985} anchor="center" t0={s(48) + 3.2} bg={CLAIM} size={38} />}</>; }],
  [49, (t, s) => <><Bg /><SideT kind="claim" t0={0.1} /><H1 text="THEN THERE'S TIME" size={66} y={90} />
    <Label text="$1,000 · nothing added · about 18 years · nothing taken out" x={120} y={190} t0={s(50)} size={34} color={C.ink} anchor="left" />
    <Layer><Coin x={230} y={694} r={15} k={pop(t, s(50))} text="" /><Growth x={230} y={290} w={1200} h={560} t={t} at={{ '3%': s(52), '5%': s(53), '7%': s(54), '0%': s(56), '-2%': s(56) + 1.6 }} /></Layer>
    <Label text="annual return after costs · before tax · not adjusted for inflation" x={830} y={970} t0={s(52)} size={28} color={C.sub} />
    {t > s(55) && <Stamp text="EXAMPLES, NOT A FORECAST" x={760} y={420} t0={s(55)} color={C.red} size={44} rot={-6} />}</>],
  [57, (t, s) => <><Bg /><SideT kind="claim" t0={0.1} /><H1 text="A VERY CHEAP FUND" size={72} />
    <Flow x={160} y={320} t0={0.3} items={[['CASH', C.yellow], ['S&P 500\nINDEX FUND', CLAIM]]} w={460} gap={140} />
    {t > s(58) && <><Label text="State Street · ticker SPYM" x={1010} y={490} t0={s(58) + 1} size={34} color={C.ink} /><Big text="0.02% a year" x={1500} y={390} t0={s(58) + 3.6} color={C.yellow} size={70} /></>}
    {t > s(59) && <><Layer><Coin x={960} y={790} r={90} k={pop(t, s(59))} text="20¢" /></Layer><Label text="a year on $1,000" x={960} y={900} t0={s(59) + 0.5} size={38} color={C.ink} /></>}</>],
  [60, (t, s) => <><Bg /><SideT kind="claim" t0={0.1} /><H1 text="COLLEGE AID, TOO" size={72} />
    <Card x={260} y={330} w={1400} t0={s(61)} title="2027–28 FAFSA HANDBOOK" color={CLAIM} size={56} lines={['Department of Education', 'Trump Account balance: NOT reported as an asset']} />
    {t > s(61) + 4 && <Layer><Check x={1580} y={360} s={1.3} k={pop(t, s(61) + 4.2)} /></Layer>}</>],
  [62, (t, s) => <><Bg /><SideT kind="claim" t0={0.1} /><H1 text="AND ON PRIVACY…" size={72} />
    <Layer><g transform={`translate(480 600) scale(${pop(t, 0.4)})`}><path d="M 0 -200 L 170 -130 L 150 60 Q 100 170 0 220 Q -100 170 -150 60 L -170 -130 Z" fill={CLAIM} /><path d="M -60 10 L -15 55 L 70 -40" stroke={C.bg} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g></Layer>
    <Card x={860} y={330} w={900} t0={0.8} title="REGULATED BROKERAGE ACCOUNT" color={CLAIM} size={48} lines={['what supporters point out']} />
    {t > s(63) && <Card x={860} y={590} w={900} t0={s(63)} title="AN ADVISER TOLD NPR:" color={C.yellow} size={42} lines={['same kind of federal rules', 'as a bank account']} />}</>],
  // ---------- CH3 CASE FOR LEAVING ----------
  [64, () => <Chapter n={3} total={TOTAL} title={'THE CASE FOR\nLEAVING IT'} icon={<Padlock x={0} y={-20} s={1.3} />} />],
  [65, (t, s) => <><SplitT hi="leave" /><SideT kind="leave" t0={0.1} /><H1 text="FREE MONEY ISN'T THE PROBLEM" size={64} y={110} />
    <Layer><Scale x={960} y={960} s={1.1} k={pop(t, 0.4)} tilt={Math.sin(t * 1.4) * 5} color={LEAVE} left={<g transform={`scale(${pop(t, s(66) + 0.5)})`}><rect x={-80} y={-90} width={160} height={80} rx={12} fill={LEAVE} /><text y={-40} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={24} fill={C.bg}>HAND OVER</text></g>} right={<g transform={`scale(${pop(t, s(66) + 2.2)})`}><rect x={-80} y={-90} width={160} height={80} rx={12} fill={C.ink} /><text y={-40} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={24} fill={C.bg}>GET BACK</text></g>} /></Layer>
    {t > s(66) && <Label text="look at what you hand over, and what you get back" x={960} y={250} t0={s(66)} size={40} color={C.ink} />}</>],
  [67, (t, s) => { const fields = ['NAME', 'BIRTH DATE', 'SSN •••-••-••••', 'CONTACT DETAILS']; return <><Bg /><SideT kind="leave" t0={0.1} /><H1 text="START WITH THE DATA" size={72} />
    <Card x={120} y={280} w={700} t0={s(68)} title="TREASURY: CHILD RECORD" color={C.sub} size={42} lines={['already on file', 'it opened the account']} />
    {t > s(69) && <Card x={960} y={280} w={840} t0={s(69)} title="CLAIMING ADDS YOU" color={LEAVE} size={48} from="left" lines={[]} />}
    {t > s(70) && fields.map((f, i) => <Pill key={f} text={f} x={960 + (i % 2) * 420} y={420 + Math.floor(i / 2) * 100} t0={s(70) + i * 0.9} bg={C.panel2} fg={C.ink} size={32} />)}
    {t > s(70) + 4 && <Label text="+ your child's details" x={1380} y={640} t0={s(70) + 4.5} size={32} color={C.sub} />}
    {t > s(71) && <Card x={960} y={720} w={840} t0={s(71)} title={"\"I'M AUTHORIZED TO ACT FOR THEM\""} color={C.red} size={38} lines={['confirmed under penalty of perjury']} />}</>; }],
  [72, (t, s) => <><Bg /><SideT kind="leave" t0={0.1} /><H1 text="THE PRIVACY STATEMENT LISTS…" size={66} />
    {['ID DOCUMENTS', 'DEVICE DATA', 'FACIAL GEOMETRY FROM SELFIES'].map((l, i) => <Pill key={l} text={l} x={120} y={300 + i * 120} t0={0.8 + i * 1.6} bg={LEAVE} size={40} />)}
    <Layer><Face x={1400} y={500} s={1.5} k={pop(t, 4.0)} /></Layer>
    <Label text="for identity checks" x={1400} y={720} t0={4.4} size={34} color={C.ink} />
    {t > s(73) && <><Pill text="CHECKS THE ADULT" x={120} y={700} t0={s(73)} bg={C.panel2} fg={C.ink} size={36} /><Pill text="NOT EVERY FAMILY IS ASKED FOR ALL OF IT" x={120} y={810} t0={s(73) + 1.6} bg={C.panel2} fg={C.ink} size={36} /></>}</>],
  [74, (t, s) => <><Bg /><SideT kind="leave" t0={0.1} /><H1 text="WHO HOLDS IT" size={72} />
    <Flow x={120} y={290} t0={0.3} items={[['TREASURY\nruns it', C.sub], ['BNY\nfinancial agent', RULES], ['ROBINHOOD\nruns accounts', CLAIM]]} w={460} gap={140} />
    {t > s(76) && <><Card x={140} y={510} w={800} t0={s(76)} title="NO ACCOUNT FEES" color={CLAIM} size={42} lines={["Robinhood's own statement"]} /><Card x={1000} y={510} w={800} t0={s(76) + 2.5} title="NO SALE · NO MARKETING" color={CLAIM} size={42} lines={['policy for these accounts']} /></>}
    {t > s(77) && <Card x={140} y={760} w={1660} t0={s(77)} title="TREASURY'S PRIVACY REVIEW: encryption · access controls" color={RULES} size={40} />}</>],
  [78, (t, s) => <><Bg /><SideT kind="leave" t0={0.1} /><H1 text="TREASURY'S OWN REVIEW ALSO SAYS" size={66} />
    <Card x={120} y={300} w={820} t0={0.3} title="RISK: IDENTITY THEFT" color={C.red} size={52} lines={['named in the review itself']} />
    {t > s(79) && <><Card x={1000} y={300} w={800} t0={s(79)} title="SOME RECORDS: UP TO 7 YEARS" color={LEAVE} size={46} lines={['after the relationship ends']} /></>}
    {t > s(80) && <><Pill text="DELETE ON REQUEST?" x={1000} y={620} t0={s(80)} bg={C.panel2} fg={C.ink} size={40} /><Layer><Cross x={1640} y={655} s={1.0} k={pop(t, s(80) + 0.8)} /></Layer></>}</>],
  [81, (t, s) => <><Bg /><SideT kind="leave" t0={0.1} /><H1 text="THEN THERE'S CONTROL" size={70} />
    <Dashboard x={180} y={240} t0={0.3} rows={['BALANCE', 'HISTORY', 'STATEMENTS', 'ADD MONEY']} grey={['CHANGE FUND']} />
    {t > s(82) && <Label text="the dashboard, not the steering wheel" x={1200} y={290} t0={s(82)} size={40} color={C.ink} />}
    {t > s(83) && <Card x={760} y={380} w={1000} t0={s(83)} title="1 FUND FOR CASH" color={LEAVE} size={46} lines={["you can't pick another, for now"]} />}
    {t > s(84) && [0, 1, 2, 3].map((i) => <Card key={i} x={760 + i * 255} y={640} w={235} t0={s(84) + 0.4 + i * 0.4} title={`FUND ${i + 2}`} color={C.dim} size={34} dim lines={['announced', 'not yet']} />)}</>],
  [85, (t, s) => <><Bg /><SideT kind="leave" t0={0.1} /><H1 text="MOVING IT, OR GETTING OUT" size={66} />
    <Card x={120} y={280} w={1680} t0={0.3} title="WHOLE BALANCE → ANOTHER TRUMP ACCOUNT PROVIDER" color={RULES} size={42} lines={t > s(86) ? ['allowed by law · Fidelity and Schwab plan to support it · NOT LIVE YET'] : ['allowed by law']} />
    {t > s(87) && <><Card x={120} y={520} w={1680} t0={s(87)} title="→ A COLLEGE PLAN OR YOUR OWN BROKERAGE" color={C.red} size={42} lines={['not while your child is young']} /><Layer><Cross x={1720} y={560} s={1.0} k={pop(t, s(87) + 1)} /></Layer></>}
    {t > s(88) && <Card x={120} y={760} w={1680} t0={s(88)} title="CLOSE A CLAIMED ACCOUNT" color={LEAVE} size={42} lines={t > s(89) ? ['only in limited circumstances'] : ['no easy way back']} />}</>],
  [90, (t, s) => { const drop = inout(t, s(93), 1.4); return <><Bg /><SideT kind="leave" t0={0.1} /><H1 text="GIFTED STOCK HAS ITS OWN RULE" size={66} />
    <Layer><Share x={420} y={520} s={2.0} k={pop(t, 0.3)} />
      <circle cx={420} cy={520} r={170} fill="none" stroke={LEAVE} strokeWidth={14} strokeDasharray={`${1068 * ease(t, s(91), 4)} 1068`} transform="rotate(-90 420 520)" /></Layer>
    {t > s(91) && <Card x={760} y={300} w={1040} t0={s(91)} title="HOLD FOR 5 YEARS" color={LEAVE} size={52} lines={['or until the year your child turns 18, if that comes first']} />}
    {t > s(92) && <><Pill text="SELL WHEN THE PRICE LOOKS GOOD?" x={760} y={560} t0={s(92)} bg={C.panel2} fg={C.ink} size={36} /><Layer><Cross x={1600} y={596} s={0.9} k={pop(t, s(92) + 0.8)} /></Layer></>}
    {t > s(93) && <Layer><polyline points={`760,${760} 900,${740} 1040,${780} 1180,${760 + drop * 40} 1320,${760 + drop * 110} 1460,${760 + drop * 170}`} fill="none" stroke={C.red} strokeWidth={10} strokeLinecap="round" /><text x={1500} y={760 + drop * 180} fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.red}>one stock can fall</text></Layer>}</>; }],
  [94, (t, s) => <><Bg /><SideT kind="leave" t0={0.1} /><H1 text="LOCKED FOR A LONG TIME" size={72} />
    <Layer><AgeLine x={160} y={560} w={1600} from={0} to={60} t={t} t0={0.3} ticks={[0, 18, 59.5]} marks={[
      [17.6, 'JAN 1 OF THE YEAR THEY TURN 18\ntax period ends', LEAVE, s(95) + 0.5, true],
      [18.4, '18TH BIRTHDAY\nRobinhood lock ends', C.yellow, s(96) + 0.4, false],
      [40, 'NORMAL IRA RULES', RULES, s(97) + 0.2, true]]} /></Layer></>],
  [98, (t, s) => <><Bg /><SideT kind="leave" t0={0.1} /><H1 text="TAX ON THE WAY OUT" size={72} />
    <Card x={120} y={280} w={820} t0={0.3} title="YOUR AFTER-TAX MONEY" color={CLAIM} size={44} lines={['not taxed again']} />
    {t > s(99) && <Card x={980} y={280} w={820} t0={s(99)} title="DEPOSIT + GIFTS + GROWTH" color={LEAVE} size={44} lines={['generally taxed as income']} />}
    {t > s(100) && <Card x={120} y={540} w={1680} t0={s(100)} title="BEFORE AGE 59½: +10% ON THE TAXABLE PART" color={C.red} size={46} />}
    {t > s(101) && <Card x={120} y={720} w={1680} t0={s(101)} title="EXCEPTIONS TO THE EXTRA 10%: college costs · first home" color={RULES} size={40} lines={['income tax still applies']} />}</>],
  [102, (t, s) => <><Bg /><SideT kind="leave" t0={0.1} /><H1 text="IF YOUR CHILD GETS SSI" size={72} />
    <Layer><AgeLine x={200} y={520} w={1500} from={14} to={19} t={t} t0={0.3} ticks={[15, 16, 17, 18]} marks={[
      [15.2, 'IGNORED\nduring childhood', CLAIM, 1.6, true],
      [17.5, 'ABLE ROLLOVER\nthe year they turn 17', RULES, s(104) + 0.6, false],
      [18.0, 'COUNTS FROM JAN 1\nof the year they turn 18', LEAVE, s(103) + 0.4, true]]} /></Layer>
    {t > s(105) && <Pill text="MEDICAID, SNAP: OWN RULES · CHECK EACH ONE" x={960} y={900} anchor="center" t0={s(105)} bg={C.panel2} fg={C.ink} size={38} />}</>],
  // ---------- CH4 IF YOU DON'T CLAIM ----------
  [106, () => <Chapter n={4} total={TOTAL} title={"WHAT HAPPENS IF\nYOU DON'T CLAIM"} icon={<Account x={0} y={0} s={0.8} dim={1} label="NOT CLAIMED" />} />],
  [107, (t, s) => { const age = inout(t, s(111), 2); return <><Bg /><SideT kind="rules" t0={0.1} /><H1 text="IT DOESN'T DISAPPEAR" size={72} />
    <Layer><Account x={560} y={560} k={pop(t, 0.2)} dim={0.6} label="NOT CLAIMED">{t > s(110) && <><Coin x={-70} y={40} r={55} k={pop(t, s(110) + 0.6)} /><Coin x={60} y={40} r={55} k={pop(t, s(110) + 1)} /></>}</Account>
      <circle cx={560} cy={560} r={260 + Math.sin(t * 3) * 10} fill="none" stroke={CLAIM} strokeWidth={5} opacity={0.4} />
      {t > s(111) && <Person x={lerp(1250, 1450, age)} y={900} s={lerp(0.6, 1.05, age)} t={t} skin={SKIN[2]} shirt={C.teal} />}</Layer>
    {t > s(108) && <Pill text="PARENTS CAN'T OPT OUT" x={1060} y={260} t0={s(108)} bg={C.panel2} fg={C.ink} size={36} />}
    {t > s(109) && <Pill text="NO DEADLINE TO CLAIM IT" x={1060} y={360} t0={s(109)} bg={RULES} size={36} />}
    {t > s(110) && <Label text="gift money stays invested" x={560} y={870} t0={s(110) + 1} size={36} color={CLAIM} />}
    {t > s(111) && <Label text={age > 0.95 ? 'AGE 18+: claims it after an ID check' : `AGE ${Math.round(lerp(1, 18, age))}`} x={1450} y={940} t0={s(111)} size={34} color={C.ink} />}</>; }],
  [112, (t, s) => <><Bg /><SideT kind="rules" t0={0.1} /><H1 text="BUT SOME THINGS NEED A CLAIM" size={66} />
    <Layer><Door x={1400} y={900} s={1.2} k={pop(t, 0.3)} color={C.dim} label="NOT CLAIMED" /></Layer>
    {t > s(113) && <Card x={120} y={290} w={860} t0={s(113)} title="$1,000 ELECTION" color={C.yellow} size={46} lines={['made by an adult claiming the child', "not something your child can do later"]} />}
    {t > s(114) && <Card x={120} y={560} w={860} t0={s(114)} title="SPACEX SHARES" color={C.yellow} size={46} lines={['claimed accounts · deadlines apply']} />}
    {t > s(115) && <Pill text="KEEPS THE ACCOUNT · CAN MISS SOME MONEY" x={120} y={850} t0={s(115)} bg={LEAVE} size={36} />}</>],
  [116, (t, s) => <><Bg /><SideT kind="rules" t0={0.1} /><H1 text="IF YOU DO CLAIM" size={72} />
    <Card x={120} y={290} w={540} t0={0.3} title="1 · TrumpAccounts.gov" color={RULES} size={40} lines={['official website or app']} />
    {t > s(117) && <><Card x={690} y={290} w={540} t0={s(117)} title="2 · VERIFY YOUR ID" color={RULES} size={40} lines={['parent or guardian']} /><Card x={1260} y={290} w={540} t0={s(117) + 2.6} title="3 · FORM 4547" color={RULES} size={40} lines={['the claim form itself']} /></>}
    {t > s(118) && <div style={{ position: 'absolute', left: 1290, top: 560, display: 'flex', gap: 22, alignItems: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 38, color: C.ink, opacity: ease(t, s(118)) }}><div style={{ width: 64, height: 64, borderRadius: 12, border: `6px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: CLAIM, fontSize: 52 }}>{t > s(118) + 1 ? '✓' : ''}</div>ELECT $1,000</div>}
    {t > s(119) && <Pill text="ALREADY ELECTED? DON'T DO IT AGAIN" x={120} y={760} t0={s(119)} bg={C.panel2} fg={C.ink} size={38} />}</>],
  [120, (t, s) => <><Bg /><SideT kind="rules" t0={0.1} /><H1 text="WATCH FOR SCAMS" size={72} color={C.red} />
    {t > s(122) && <><Card x={160} y={300} w={760} t0={s(122)} title="PROCESSING FEE?" color={C.red} size={52} lines={['claiming is free: red flag']} /><Layer><Cross x={860} y={330} s={1.1} k={pop(t, s(122) + 0.6)} /></Layer></>}
    {t > s(123) && <><Card x={1000} y={300} w={760} t0={s(123)} title="PASSWORD OR CODE?" color={C.red} size={52} lines={['never to someone who contacted you']} /><Layer><Cross x={1700} y={330} s={1.1} k={pop(t, s(123) + 0.6)} /></Layer></>}
    {t > s(123) + 1.5 && <Pill text="GO TO TrumpAccounts.gov YOURSELF" x={960} y={700} anchor="center" t0={s(123) + 1.5} bg={RULES} size={42} />}</>],
  // ---------- CH5 YOUR OWN MONEY ----------
  [124, () => <Chapter n={5} total={TOTAL} title={'IF YOU ADD YOUR\nOWN MONEY'} icon={<Door x={0} y={170} s={0.75} color={C.teal} open={0.4} />} />],
  [125, (t, s) => <><Bg /><H1 text="DOOR 2: YOUR OWN MONEY?" size={70} />
    <Layer><Door x={960} y={860} s={1.1} k={pop(t, 0.2)} color={C.teal} open={inout(t, s(126), 1)} /></Layer>
    {t > s(126) && <><Pill text="CLAIM IT SIDE" x={200} y={420} t0={s(126)} bg={CLAIM} size={36} /><Pill text="LEAVE IT SIDE" x={1400} y={420} t0={s(126) + 0.3} bg={LEAVE} size={36} /></>}
    {t > s(127) && <Pill text="BOTH SAY: IT DEPENDS WHAT THE MONEY IS FOR" x={960} y={960} anchor="center" t0={s(127)} bg={C.yellow} size={40} />}</>],
  [128, (t, s) => { const fill = inout(t, 1.0, 2.5); return <><Bg /><SideT kind="rules" t0={0.1} /><H1 text="$5,000 A YEAR PER CHILD" size={72} />
    <Label text="families + friends + employers, in total · 2026 and 2027" x={120} y={220} t0={0.4} size={36} color={C.ink} anchor="left" />
    <div style={{ position: 'absolute', left: 120, top: 330, width: 1680, height: 110, borderRadius: 30, background: C.panel, border: `6px solid ${C.ink}`, overflow: 'hidden' }}>
      <div style={{ display: 'flex', height: '100%', width: `${fill * 100}%` }}>{[['FAMILY', C.teal, 0.4], ['FRIENDS', C.blue, 0.25], ['EMPLOYER', C.orange, 0.35]].map(([l, c, w]) => <div key={l as string} style={{ width: `${(w as number) * 100}%`, background: c as string, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 34, color: C.bg }}>{l as string}</div>)}</div>
    </div>
    <Label text="$5,000" x={1800} y={460} t0={1.0} size={40} color={C.ink} anchor="center" />
    {t > s(129) && <><Label text="DOESN'T COUNT TOWARD IT:" x={120} y={590} t0={s(129)} size={36} color={C.sub} anchor="left" /><Card x={120} y={650} w={800} t0={s(129) + 0.5} title="$1,000 FEDERAL DEPOSIT" color={C.yellow} size={40} /><Card x={980} y={650} w={820} t0={s(129) + 2.5} title="TREASURY GIFTS TO WHOLE GROUPS" color={C.teal} size={40} lines={['like the Dell gift']} /></>}</>; }],
  [130, (t, s) => <><Bg /><SideT kind="rules" t0={0.1} /><H1 text="EMPLOYERS CAN CHIP IN" size={72} />
    <Label text="through a qualifying program" x={120} y={220} t0={0.4} size={36} color={C.sub} anchor="left" />
    {t > s(131) && <Card x={120} y={300} w={1680} t0={s(131)} title="UP TO $2,500 A YEAR PER EMPLOYEE, NOT PER CHILD" color={C.orange} size={44} lines={['no federal income tax for the employee going in']} />}
    {t > s(132) && <Card x={120} y={520} w={1680} t0={s(132)} title="TAXED COMING OUT · COUNTS TOWARD THE CHILD'S $5,000" color={LEAVE} size={42} />}
    {t > s(133) && <Card x={120} y={720} w={1680} t0={s(133)} title="EXAMPLE: DELL TECHNOLOGIES" color={RULES} size={42} lines={["match for employees' newborns · separate from the Dell family's gift"]} />}</>],
  [134, (t, s) => <><Bg /><SideT kind="rules" t0={0.1} /><H1 text="ONE MORE CATCH AT 18" size={72} />
    {t > s(135) && <Flow x={120} y={300} t0={s(135)} items={[['TRUMP\nACCOUNT', C.sub], ['ROTH IRA', CLAIM]]} w={420} gap={140} />}
    {t > s(136) && <><Card x={1140} y={280} w={660} t0={s(136)} title="TAXABLE PART" color={LEAVE} size={44} lines={['counts as income that year']} /><Card x={1140} y={520} w={660} t0={s(136) + 4} title="KIDDIE TAX" color={LEAVE} size={44} lines={['can apply for some students']} /></>}
    {t > s(137) && <Stamp text="ROTH CONVERSION AT 18 ≠ AUTOMATICALLY TAX-FREE" x={960} y={850} t0={s(137)} color={C.red} size={42} rot={-3} />}</>],
  [138, (t, s) => { const rows: [string, string, string, string][] = [
      ['PURPOSE', 'retirement', 'education', 'retirement'],
      ['EARNED INCOME NEEDED?', 'no', 'no', 'yes'],
      ['CONTRIBUTION LIMIT', '$5,000 a year (2026–27)', 'plan caps the total balance', 'up to earnings, max $7,500 across IRAs (2026)'],
      ['TAX ON THE WAY OUT', 'deposits, gifts, growth taxed; your after-tax money isn\'t', 'tax-free for qualified education', 'tax-free if qualified']];
    const hi = t < s(143) ? 1 : t < s(146) ? 2 : 0;
    return <><Bg /><SideT kind="rules" t0={0.1} /><H1 text={hi === 1 ? 'IF THE GOAL IS COLLEGE' : hi === 2 ? 'IF YOUR TEEN HAS A JOB' : "THE TRUMP ACCOUNT'S PITCH"} size={64} y={100} />
      <Table3 x={100} y={240} hi={hi} head={['TRUMP ACCOUNT', '529 PLAN', 'CUSTODIAL ROTH']} t0s={[0.3, 0.8, 1.2, 1.6, 2.0]} rows={rows} />
      {hi === 1 && t > s(140) && <Pill text="PARENT KEEPS CONTROL · CAN SWITCH TO ANOTHER FAMILY MEMBER" x={960} y={900} anchor="center" t0={s(140)} bg={RULES} size={32} />}
      {hi === 1 && t > s(141) && <Pill text="OTHER USES: GROWTH TAXED + 10% (some exceptions) · some states add a tax break" x={960} y={990} anchor="center" t0={s(141)} bg={C.panel2} fg={C.ink} size={28} />}
      {hi === 0 && <Pill text="NO INCOME NEEDED · START FROM BABY" x={960} y={850} anchor="center" t0={0.3} bg={CLAIM} size={34} />}
      {hi === 0 && t > s(148) && <Pill text="TRADE-OFF: LOCKED · NARROW CHOICE · MOSTLY TAXED" x={960} y={960} anchor="center" t0={s(148)} bg={LEAVE} size={34} />}</>; }],
  // ---------- CH6 WHY SO FEW ----------
  [149, () => <Chapter n={6} total={TOTAL} title={'WHY SO FEW\nHAVE CLAIMED'} icon={<g><Kid x={-60} y={60} s={2} color={CLAIM} /><Kid x={60} y={60} s={2} /></g>} />],
  [150, (t, s) => <><Bg /><SideT kind="know" t0={0.1} />
    <Layer><KidGrid x={505} y={220} t={t + 5} t0={0} lit={9} s={0.7} gap={70} /></Layer>
    <Big text="≈ 1 IN 8 CLAIMED" x={960} y={150} t0={0.2} color={CLAIM} size={86} />
    {t > s(152) && <Stamp text="NOBODY KNOWS THE SPLIT" x={960} y={700} t0={s(152)} color={C.yellow} size={52} rot={-4} />}
    {t > s(153) && <Card x={120} y={790} w={830} t0={s(153)} title="AWARENESS: SURVEYED" color={CLAIM} size={38} lines={['Urban Institute: lowest among families who stand to gain most']} />}
    {t > s(154) && <Card x={990} y={790} w={810} t0={s(154)} title="REASONS FOR NOT CLAIMING" color={LEAVE} size={38} lines={['not surveyed']} />}</>],
  [155, (t, s) => { const B4: [string, number][] = [['PRIVACY?', s(156)], ['SIGN-UP GLITCHES?', s(157)], ['DISTRUST?', s(158)], ["DIDN'T KNOW?", s(159)]]; return <><Bg /><SideT kind="know" t0={0.1} /><H1 text="WHAT WE HAVE IS REPORTING" size={66} />
    <Layer>{Array.from({ length: 12 }).map((_, i) => <Kid key={i} x={240 + i * 130} y={1010} s={1.1} />)}
      {B4.map(([txt, a], i) => <g key={txt}><Thought x={330 + i * 420} y={520 + Math.sin(t * 1.5 + i) * 12} s={0.9} k={pop(t, a)}><text y={14} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={txt.length > 12 ? 34 : 44} fill={C.bg}>{txt}</text></Thought></g>)}</Layer>
    <Label text="REPORTED (NPR), NOT MEASURED" x={960} y={250} t0={0.6} size={36} color={C.yellow} /></>; }],
  [160, (t, s) => <><Bg /><SideT kind="know" t0={0.1} /><H1 text="LATE NOVEMBER 2026" size={72} />
    <Card x={260} y={300} w={1400} t0={0.4} title="> 90% OF DELL-FUNDED ACCOUNTS UNCLAIMED" color={LEAVE} size={52} lines={['Michael Dell']} />
    {t > s(161) && <><Layer><path d={`M 400 820 Q 900 ${820 - 120 * ease(t, s(161), 1)} 1500 ${780 - 200 * ease(t, s(161), 1)}`} stroke={CLAIM} strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={1500} cy={780 - 200 * ease(t, s(161), 1)} r={22} fill={CLAIM} /></Layer><Label text="claims have picked up since" x={960} y={880} t0={s(161) + 0.4} size={40} color={CLAIM} /></>}</>],
  // ---------- CH7 THE QUESTION ----------
  [162, () => <Chapter n={7} total={TOTAL} title={"SO HERE'S\nWHERE IT LANDS"} icon={<g><OpenHand x={-70} y={0} s={0.6} /><Padlock x={80} y={-10} s={0.6} /></g>} />],
  [163, (t, s) => <><SplitT /><Layer><OpenHand x={480} y={380} s={1.0} k={pop(t, 0.3)} />{t > s(164) && <Padlock x={1440} y={360} s={1.0} k={pop(t, s(164))} />}</Layer>
    <Card x={120} y={560} w={720} t0={0.6} title="MONEY YOU DIDN'T EARN" color={CLAIM} size={42} lines={['and years to grow']} />
    {t > s(164) && <Card x={1080} y={560} w={720} t0={s(164) + 0.2} title="KEEP YOUR DETAILS" color={LEAVE} size={42} lines={['no ID check handed over', 'wait to see how the rules settle']} />}
    {t > s(165) && <Pill text="BOTH SIDES HAVE A REAL CASE" x={960} y={850} anchor="center" t0={s(165)} bg={C.ink} size={44} />}
    {t > s(166) && <Pill text="RULES ARE STILL CHANGING · CHECK THE LATEST" x={960} y={960} anchor="center" t0={s(166)} bg={C.yellow} size={36} />}</>],
  [167, (t) => <><Bg panel /><H1 text="LIKE HEARING BOTH SIDES?" size={80} center y={220} />
    <Pill text="👍 LIKE" x={520} y={480} anchor="center" t0={1.6} bg={C.yellow} size={58} /><Pill text="↗ SHARE" x={960} y={480} anchor="center" t0={2.6} bg={C.teal} size={58} /><Pill text="SUBSCRIBE" x={1400} y={480} anchor="center" t0={6.6} bg={C.red} fg={C.ink} size={58} />
    {t > 3 && <Label text="…with a parent who's wondering the same thing" x={960} y={620} t0={3.2} size={38} color={C.ink} />}</>],
  [168, (t, s) => <><SplitT labels={false} /><H1 text="OVER TO YOU" size={84} center y={100} />
    <Layer><Door x={560} y={720} k={pop(t, 0.3)} color={C.blue} label="CLAIM IT?" q /><Door x={1360} y={720} k={pop(t, s(170) - 0.1)} color={C.teal} label="ADD YOUR OWN MONEY?" q /></Layer>
    {t > s(169) && <Label text="If one were already open for your child, would you claim it?" x={960} y={830} t0={s(169)} size={36} color={C.ink} />}
    {t > s(171) && <Pill text="💬 TELL ME WHY IN THE COMMENTS" x={960} y={890} anchor="center" t0={s(171)} bg={C.yellow} size={40} />}
    <Note text="Rules as of Dec 23, 2026 · TrumpAccounts.gov · Not financial or tax advice" /></>],
];

const Beat: React.FC<{ b: number; render: (t: number, s: S) => React.ReactNode }> = ({ b, render }) => { const t = useT(); const s: S = (j) => SENT[j][0] - SENT[b][0] + (b === 0 ? 0 : 0.1); return <AbsoluteFill>{render(t, s)}</AbsoluteFill>; };
export const TrumpAccounts: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = B.map(([i]) => (i === 0 ? 0 : Math.round((SENT[i][0] - 0.1) * fps)));
  const end = Math.round(DURATION * fps);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {B.map(([b, render], k) => <Sequence key={k} from={starts[k]} durationInFrames={(k < B.length - 1 ? starts[k + 1] : end) - starts[k]}><Beat b={b} render={render} /></Sequence>)}
      {withAudio && <Audio src={staticFile('trumpacct/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const TRUMP_FRAMES = Math.round(DURATION * 30);
export const TRUMP_STARTS = B.map(([i]) => i);

// 1280x720 thumbnail: CLAIM IT? | LEAVE IT? split, account box in the middle
export const TrumpThumb: React.FC = () => { useFonts(); return (
  <AbsoluteFill style={{ background: C.bg }}>
    <div style={{ position: 'absolute', left: 0, top: 0, width: 640, height: 720, background: '#163a33' }} />
    <div style={{ position: 'absolute', left: 640, top: 0, width: 640, height: 720, background: '#3a2f1c' }} />
    <svg width={1280} height={720} style={{ position: 'absolute' }}>
      <OpenHand x={250} y={500} s={1.25} />
      <Padlock x={1030} y={480} s={1.3} />
      <g transform="translate(640 470) scale(0.85)"><rect x={-210} y={-150} width={420} height={300} rx={34} fill={C.panel2} stroke={C.yellow} strokeWidth={10} /><text y={-20} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={84} fill={C.yellow}>TRUMP</text><text y={70} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={84} fill={C.yellow}>ACCOUNT</text><text y={125} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.ink}>ALREADY OPEN FOR YOUR KID</text></g>
    </svg>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 26, display: 'flex', justifyContent: 'space-around', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 112, lineHeight: 1.0, textShadow: '0 6px 0 rgba(0,0,0,0.35)' }}>
      <span style={{ color: CLAIM }}>CLAIM IT?</span><span style={{ color: LEAVE }}>LEAVE IT?</span>
    </div>
  </AbsoluteFill>
); };
