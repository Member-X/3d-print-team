// Two style-test scenes for option C (not part of the Long).
import React from 'react';
import { Sequence } from 'remotion';
import { useT, ease } from '../adaptive/kit';
import { useEFonts, E, EBg, Illo, Kicker, EHead, EText, ECard, ETag, Bars, SERIF } from './ekit';

const Hook: React.FC = () => {
  const t = useT();
  return <><EBg />
    <Illo src="trumpacct/ill/test/family-7.png" x={900} y={230} w={900} t0={0.2} />
    <Kicker text="TRUMP ACCOUNTS" t0={0.1} />
    <div style={{ position: 'absolute', left: 120, top: 150, fontFamily: SERIF, fontWeight: 700, fontSize: 128, color: E.ink, opacity: ease(t, 0.4, 0.5) }}>70 million+</div>
    <EText text="kids already have one, opened by the government" x={124} y={340} t0={0.9} size={38} w={680} />
    <ECard x={124} y={520} w={620} t0={2.0} title="≈ 1 in 8 claimed" lines={['about 9.2 million by December 17']} color={E.coral} size={54} />
    <ETag text="FREE MONEY? OR GOOD REASONS TO WAIT?" x={124} y={760} t0={3.2} bg={E.mustard} fg={E.ink} size={30} />
    <EText text="General information, not financial or tax advice." x={124} y={1010} t0={0.5} size={22} />
  </>;
};

const Growth: React.FC = () => <><EBg />
  <Kicker text="THE CASE FOR CLAIMING IT" color={E.green} />
  <EHead text="Then there's time" y={125} />
  <EText text="$1,000 · nothing added · about 18 years · nothing taken out" x={124} y={225} t0={0.4} size={32} w={1400} />
  <Bars x={120} y={300} w={1060} max={3380} noteAt={5} note="Annual return after costs, before tax, not adjusted for inflation. Examples, not a forecast."
    rows={[
      { label: '-2% a year', value: 695, text: '$695', color: E.red, at: 4.0 },
      { label: '0% a year', value: 1000, text: '$1,000', color: E.grey, at: 3.4 },
      { label: '3% a year', value: 1702, text: '$1,702', color: E.blue, at: 0.8 },
      { label: '5% a year', value: 2407, text: '$2,407', color: '#3f9a7a', at: 1.6 },
      { label: '7% a year', value: 3380, text: '$3,380', color: E.green, at: 2.4 },
    ]} />
  <Illo src="trumpacct/ill/test/grow2-21.png" x={1240} y={330} w={600} t0={0.6} round={20} />
</>;

export const TrumpEditorialSample: React.FC = () => { useEFonts(); return <>
  <Sequence durationInFrames={210}><Hook /></Sequence>
  <Sequence from={210} durationInFrames={210}><Growth /></Sequence>
</>; };
