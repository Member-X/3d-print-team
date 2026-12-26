// Style sample 2 for option C: "the case for leaving it", sentences 63-79 (about 3:52-4:59), with the voice.
import React from 'react';
import { Sequence, Audio, staticFile } from 'remotion';
import { useT, ease, pop } from '../adaptive/kit';
import { SENT } from './timeline';
import { useEFonts, E, EBg, Illo, Kicker, EHead, EText, ECard, ETag, SERIF, SANS } from './ekit';

const FPS = 30, A = 63, Z = 80;           // first sentence, first sentence after the sample
const T0 = SENT[A][0] - 0.1;              // sample start in the voiceover (s)
const s = (j: number, b: number) => SENT[j][0] - SENT[b][0] + 0.1; // sentence j inside a beat that starts at sentence b

// --- small code-drawn icons (flat, editorial) ---
const Ic: React.FC<{ x: number; y: number; k: number; children: React.ReactNode; size?: number }> = ({ x, y, k, children, size = 120 }) => k <= 0 ? null :
  <svg style={{ position: 'absolute', left: x, top: y, width: size, height: size, scale: `${k}`, overflow: 'visible' }} viewBox="0 0 100 100">{children}</svg>;
const IdCard = () => <><rect x="6" y="20" width="88" height="60" rx="9" fill={E.mustard} /><circle cx="30" cy="46" r="10" fill={E.ink} /><rect x="18" y="58" width="24" height="12" rx="6" fill={E.ink} /><rect x="50" y="38" width="34" height="7" rx="3" fill={E.card} /><rect x="50" y="52" width="26" height="7" rx="3" fill={E.card} /></>;
const Phone = () => <><rect x="28" y="6" width="44" height="88" rx="9" fill={E.ink} /><rect x="33" y="15" width="34" height="62" rx="3" fill={E.blue} /><circle cx="50" cy="85" r="3.5" fill={E.card} /></>;
const FaceScan = () => <><path d="M14 30 V14 H30 M70 14 H86 V30 M86 70 V86 H70 M30 86 H14 V70" fill="none" stroke={E.coral} strokeWidth="7" strokeLinecap="round" /><circle cx="50" cy="48" r="20" fill={E.coral} /><circle cx="43" cy="45" r="2.8" fill={E.card} /><circle cx="57" cy="45" r="2.8" fill={E.card} /><path d="M42 55 Q50 61 58 55" fill="none" stroke={E.card} strokeWidth="3" strokeLinecap="round" /></>;
const Building: React.FC<{ c: string }> = ({ c }) => <><path d="M10 34 L50 10 L90 34 Z" fill={c} />{[20, 40, 60, 80].map((x) => <rect key={x} x={x - 5} y="38" width="10" height="40" fill={c} />)}<rect x="8" y="80" width="84" height="10" rx="2" fill={c} /></>;
const AppIcon: React.FC<{ c: string }> = ({ c }) => <><rect x="10" y="10" width="80" height="80" rx="20" fill={c} /><path d="M30 62 L45 46 L56 56 L72 36" fill="none" stroke={E.card} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></>;

// --- beats ---
const Opener: React.FC = () => <><EBg />
  <Illo src="trumpacct/ill/test/laptop-7.png" x={900} y={250} w={900} t0={0.2} />
  <Kicker text="THE CASE FOR LEAVING IT" color={E.coral} t0={0.1} />
  <EHead text="Free money isn't the problem." y={130} size={76} w={760} t0={s(64, A)} />
  <EText text="Look at what you hand over, and what you get back." x={124} y={330} t0={s(65, A)} size={40} w={700} color={E.ink} />
</>;

const Data: React.FC = () => { const b = 66; const t = useT();
  const items = ['Name', 'Birth date', 'Social Security number', 'Contact details', "+ your child's details"];
  return <><EBg />
    <Kicker text="THE CASE FOR LEAVING IT" color={E.coral} />
    <EHead text="Start with the data" y={125} size={70} />
    <ECard x={120} y={290} w={640} t0={s(67, b)} title="Already on file" lines={["the child's basic record", 'the program opened the account']} color={E.grey} />
    <ECard x={860} y={290} w={940} t0={s(68, b)} title="Claiming adds you" color={E.coral} />
    {items.map((it, i) => { const a = s(69, b) + i * 0.75; const k = ease(t, a, 0.35);
      return <div key={it} style={{ position: 'absolute', left: 900 + (i % 2) * 450, top: 395 + Math.floor(i / 2) * 64, opacity: k, translate: `${(1 - k) * 20}px 0px`,
        display: 'flex', gap: 14, alignItems: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 32, color: E.ink }}>
        <div style={{ width: 16, height: 16, borderRadius: 8, background: E.coral }} />{it}</div>; })}
    <Illo src="trumpacct/ill/test/sign-7.png" x={1180} y={600} w={620} t0={s(70, b)} round={20} /><ECard x={120} y={680} w={980} t0={s(70, b)} title={'"I\'m allowed to act for my child."'} lines={['confirmed under penalty of perjury']} color={E.red} size={44} />
  </>; };

const Privacy: React.FC = () => { const b = 71; const t = useT();
  const tiles: [string, React.ReactNode][] = [['ID documents', <IdCard />], ['Device data', <Phone />], ['Facial geometry from selfies', <FaceScan />]];
  return <><EBg />
    <Kicker text="THE CASE FOR LEAVING IT" color={E.coral} />
    <EHead text="What the privacy statement lists" y={125} size={66} w={1600} />
    {tiles.map(([lab, icon], i) => { const a = 0.6 + i * 1.6; const k = ease(t, a, 0.5);
      return <div key={lab} style={{ position: 'absolute', left: 150 + i * 560, top: 330 + (1 - k) * 30, width: 500, height: 380, opacity: k, background: E.card, borderRadius: 26, boxShadow: '0 10px 30px rgba(60,40,10,0.12)' }}>
        <Ic x={170} y={50} k={pop(t, a + 0.2)} size={160}>{icon}</Ic>
        <div style={{ position: 'absolute', left: 20, right: 20, top: 250, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: E.ink, lineHeight: 1.15 }}>{lab}</div>
      </div>; })}
    <EText text="for identity checks" x={960} y={750} t0={5.5} size={34} w={900} center />
    <ETag text="FOR CHECKING THE ADULT · NOT EVERY FAMILY IS ASKED FOR ALL OF IT" x={960} y={840} t0={s(72, b)} bg={E.ink} fg={E.paper} size={30} anchor="center" />
  </>; };

const Holders: React.FC = () => { const b = 73; const t = useT();
  const boxes: [string, string, string, React.ReactNode, number][] = [['Treasury', 'runs the program', E.ink, <Building c={E.ink} />, s(73, b)], ['BNY', 'financial agent', E.blue, <Building c={E.blue} />, s(74, b)], ['Robinhood', 'runs the accounts', E.green, <AppIcon c={E.green} />, s(74, b) + 2.2]];
  return <><EBg />
    <Kicker text="THE CASE FOR LEAVING IT" color={E.coral} />
    <EHead text="Who holds it" y={125} size={70} />
    {boxes.map(([n, sub, c, icon, a], i) => { const k = ease(t, a, 0.5);
      return <React.Fragment key={n}>
        <div style={{ position: 'absolute', left: 150 + i * 580, top: 250, width: 460, opacity: k, translate: `0px ${(1 - k) * 24}px`, background: E.card, borderRadius: 24, padding: '24px 0', boxShadow: '0 10px 30px rgba(60,40,10,0.12)', textAlign: 'center' }}>
          <svg viewBox="0 0 100 100" style={{ width: 96, height: 96 }}>{icon}</svg>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 46, color: c }}>{n}</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: E.sub }}>{sub}</div>
        </div>
        {i < 2 && <svg style={{ position: 'absolute', left: 620 + i * 580, top: 350, width: 100, height: 40, opacity: ease(t, boxes[i + 1][4], 0.4) }} viewBox="0 0 100 40"><path d="M6 20 H78" stroke={E.sub} strokeWidth="6" strokeLinecap="round" /><path d="M74 8 L94 20 L74 32 Z" fill={E.sub} /></svg>}
      </React.Fragment>; })}
    <ECard x={150} y={560} w={780} t0={s(75, b)} title="✓ No account fees" lines={["Robinhood's own statement", 'policy: no selling the data, no marketing use']} color={E.green} size={40} />
    <ECard x={990} y={560} w={780} t0={s(76, b)} title="Treasury's privacy review" lines={['encryption · access controls']} color={E.blue} size={40} />
    <ETag text="RISK IT NAMES: IDENTITY THEFT" x={990} y={760} t0={s(77, b)} bg={E.red} fg={E.card} size={30} />
    <ETag text="SOME RECORDS KEPT UP TO 7 YEARS" x={990} y={840} t0={s(78, b)} bg={E.mustard} fg={E.ink} size={30} />
    <ETag text="CAN'T SIMPLY ASK FOR DELETION" x={990} y={920} t0={s(79, b)} bg={E.ink} fg={E.paper} size={30} />
  </>; };

const BEATS: [number, React.FC][] = [[63, Opener], [66, Data], [71, Privacy], [73, Holders]];
export const SAMPLE2_FRAMES = Math.round((SENT[Z][0] - 0.1 - T0) * FPS);

export const TrumpEditorialSample2: React.FC = () => { useEFonts();
  const st = BEATS.map(([j]) => Math.round((SENT[j][0] - 0.1 - T0) * FPS));
  return <>
    {BEATS.map(([j, C], k) => <Sequence key={j} from={st[k]} durationInFrames={(k < BEATS.length - 1 ? st[k + 1] : SAMPLE2_FRAMES) - st[k]}><C /></Sequence>)}
    <Audio src={staticFile('trumpacct/voice.wav')} startFrom={Math.round(T0 * FPS)} />
  </>; };
