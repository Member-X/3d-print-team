// TrayLong.tsx — "Turn a picture into a holiday snack tray" (Layerling walkthrough), 1920x1080.
// Layerling chapters: public/traysnack/<SECTION>.mp4 from layerling-recorder/tray-long.mjs, fitted to the voice section.
// Other chapters are picture/text screens timed to the voiceover (times = seconds from the section start, from the .srt).
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, Img, staticFile, Audio, interpolate } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop, ease } from '../adaptive/kit';
import { TS } from './timeline';

const FPS = 30;
const CREAM = '#fbf6ef', INK = '#13203b', GREEN = '#2f8f4e', RED = '#c0392b', BROWN = '#b5651d';
const CHIP: Record<string, string> = {
  PICTURE_INTO_A_SKETCH: 'ADD THE PICTURE', TRACE_IT: 'TRACE: DARK SHAPE', MAKE_IT_A_TRAY: 'FINISH + HOLLOW', ADD_DIVIDERS: 'DIVIDERS',
  TRACE_A_COLOR_PICTURE: 'TRACE: OBJECT', TRAY_NUMBER_TWO: 'TRAY NUMBER TWO', CHECK_EXPORT_AND_PRINT: 'CHECK + EXPORT',
};

const Footage: React.FC<{ src: string; from?: number; dur: number; dim?: number }> = ({ src, from = 0, dur, dim = 0 }) => {
  const len = (TS.clipDur as Record<string, number>)[src] ?? dur;
  const a = Math.min(from, Math.max(0, len - 1)); const rate = Math.min(1.6, Math.max(0.5, (len - a) / dur));
  return <AbsoluteFill>
    <OffthreadVideo src={staticFile(`traysnack/${src}.mp4`)} muted trimBefore={Math.round(a * FPS)} playbackRate={rate} style={{ width: 1920, height: 1080 }} />
    {dim > 0 && <AbsoluteFill style={{ background: `rgba(251,246,239,${dim})` }} />}
  </AbsoluteFill>;
};
const Chip: React.FC<{ text: string }> = ({ text }) => {
  const t = useT(); const k = pop(t, 0.2, 0.45);
  return <div style={{ position: 'absolute', left: 112, top: 150, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 1.5), fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, color: C.bg, background: C.orange, padding: '10px 26px', borderRadius: 18, boxShadow: '0 6px 0 rgba(0,0,0,0.25)' }}>{text}</div>;
};

/** pops in at t0 (seconds into the section), optional fade-out at t1 */
const In: React.FC<{ t0: number; t1?: number; style?: React.CSSProperties; children: React.ReactNode; from?: 'left' | 'up' | 'scale' }> = ({ t0, t1, style, children, from = 'up' }) => {
  const t = useT(); const k = pop(t, t0, 0.45); const out = t1 === undefined ? 1 : 1 - ease(t, t1, 0.35);
  if (k <= 0 || out <= 0) return null;
  const tr = from === 'left' ? `translateX(${(1 - Math.min(1, k)) * -60}px)` : from === 'scale' ? `scale(${0.85 + 0.15 * k})` : `translateY(${(1 - Math.min(1, k)) * 40}px)`;
  return <div style={{ position: 'absolute', opacity: Math.min(1, k * 1.4) * out, transform: tr, ...style }}>{children}</div>;
};
const Pill: React.FC<{ text: string; bg?: string; fg?: string; size?: number }> = ({ text, bg = C.orange, fg = INK, size = 40 }) =>
  <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: size, color: fg, background: bg, padding: '12px 30px', borderRadius: 20, boxShadow: '0 6px 0 rgba(0,0,0,0.18)', whiteSpace: 'nowrap' }}>{text}</div>;
const Card: React.FC<{ w: number; children: React.ReactNode; dark?: boolean }> = ({ w, children, dark }) =>
  <div style={{ width: w, background: dark ? 'rgba(19,32,59,0.94)' : '#fff', color: dark ? '#fff' : INK, borderRadius: 30, padding: '34px 44px', boxShadow: '0 14px 40px rgba(19,32,59,0.18)', fontFamily: 'Nunito', fontWeight: 900 }}>{children}</div>;
const Mark: React.FC<{ ok?: boolean | 'dot' }> = ({ ok = true }) =>
  <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 52, height: 52, borderRadius: 26, marginRight: 22, flex: 'none', fontSize: 32, color: '#fff', background: ok === 'dot' ? C.orange : ok ? GREEN : RED }}>{ok === 'dot' ? '•' : ok ? '✓' : '✕'}</span>;
const Row: React.FC<{ t0: number; text: string; ok?: boolean | 'dot'; size?: number; gap?: number }> = ({ t0, text, ok, size = 40, gap = 20 }) => {
  const t = useT(); const k = pop(t, t0, 0.4); if (k <= 0) return <div style={{ height: size * 1.3 + gap }} />;
  return <div style={{ display: 'flex', alignItems: 'center', fontSize: size, lineHeight: 1.25, marginBottom: gap, opacity: Math.min(1, k * 1.4), transform: `translateX(${(1 - Math.min(1, k)) * -40}px)` }}><Mark ok={ok} /><span>{text}</span></div>;
};
const Title: React.FC<{ text: string; color?: string; t0?: number }> = ({ text, color = INK, t0 = 0.1 }) =>
  <In t0={t0} style={{ left: 0, right: 0, top: 70, textAlign: 'center' }}><div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84, color }}>{text}</div></In>;
const Pic: React.FC<{ src: string; t0: number; t1?: number; x: number; y: number; w: number; label?: string; labelBg?: string }> = ({ src, t0, t1, x, y, w, label, labelBg = GREEN }) =>
  <In t0={t0} t1={t1} from="scale" style={{ left: x, top: y }}>
    <div style={{ width: w, background: '#fff', borderRadius: 28, padding: 22, boxShadow: '0 14px 40px rgba(19,32,59,0.2)' }}><Img src={staticFile(`traysnack/${src}`)} style={{ width: '100%', display: 'block', borderRadius: 14 }} /></div>
    {label && <div style={{ position: 'absolute', left: 26, bottom: -28 }}><Pill text={label} bg={labelBg} fg="#fff" size={34} /></div>}
  </In>;

// ---------- picture / text chapters ----------
const Hook: React.FC = () => <>
  <In t0={0.2} t1={20.4} style={{ left: 0, right: 0, top: 46, display: 'flex', justifyContent: 'center' }}><Pill text="A PICTURE  →  A SNACK TRAY" bg={INK} fg="#fff" size={58} /></In>
  <Pic src="christmas-tree-silhouette-black.png" t0={0.6} t1={20.4} x={70} y={560} w={300} label="Free picture" />
  <Pic src="gingerbread-man-ai.jpg" t0={4.5} t1={20.4} x={1540} y={560} w={300} label="AI picture" labelBg={BROWN} />
  <In t0={8.3} t1={13.0} style={{ left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'center' }}><Pill text="About 5 minutes each · Layerling, free in your browser" size={42} /></In>
  <In t0={13.3} t1={17.4} style={{ left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'center' }}><Pill text="Two ways to trace: Dark shape · Object" size={42} /></In>
  <In t0={17.7} t1={20.4} style={{ left: 0, right: 0, bottom: 70, display: 'flex', justifyContent: 'center' }}><Pill text="→ a tray file, ready to print" size={42} /></In>
</>;

const PickPicture: React.FC = () => <>
  <AbsoluteFill style={{ background: CREAM }} />
  <Title text="What makes a good tray picture?" t0={0.1} />
  <Sequence durationInFrames={Math.round(13.3 * FPS)}>
    <Pic src="christmas-tree-silhouette-black.png" t0={0.3} x={170} y={250} w={560} />
    <div style={{ position: 'absolute', left: 860, top: 300 }}><Card w={900}>
      <Row t0={3.3} text="One solid shape" ok />
      <Row t0={4.6} text="Plain background" ok />
      <Row t0={6.7} text="Chunky" ok />
      <Row t0={8.6} text="Thin branches, skinny tails" ok={false} />
      <In t0={10.3} style={{ position: 'relative', fontSize: 32, color: RED, marginLeft: 74 }}><div>→ walls too narrow to hold anything</div></In>
      <div style={{ height: 40 }} />
    </Card></div>
  </Sequence>
  <Sequence from={Math.round(13.3 * FPS)}>
    <In t0={0.2} from="scale" style={{ left: 110, top: 220 }}><div style={{ width: 1700, borderRadius: 22, overflow: 'hidden', boxShadow: '0 14px 40px rgba(19,32,59,0.25)' }}><Img src={staticFile('traysnack/openclipart-page-crop.png')} style={{ width: '100%', display: 'block' }} /></div></In>
    <In t0={0.6} style={{ left: 110, top: 900 }}><Pill text="openclipart.org · free to use" bg={GREEN} fg="#fff" size={40} /></In>
    <In t0={4.6} style={{ left: 760, top: 900 }}><Pill text={'Search: “christmas tree silhouette”'} bg={INK} fg="#fff" size={40} /></In>
    <In t0={9.3} style={{ left: 1480, top: 900 }}><Pill text="PNG or JPG" size={40} /></In>
  </Sequence>
</>;

const AiPicture: React.FC = () => <>
  <AbsoluteFill style={{ background: CREAM }} />
  <Title text="Gingerbread man: an AI picture" t0={0.1} />
  <Pic src="gingerbread-man-ai.jpg" t0={0.4} x={150} y={240} w={620} label="AI image tool" labelBg={BROWN} />
  <div style={{ position: 'absolute', left: 880, top: 250 }}>
    <In t0={7.5} style={{ position: 'relative' }}><Card w={900} dark>
      <div style={{ fontSize: 34, color: C.orange, marginBottom: 22 }}>HOW I ASKED FOR IT</div>
      <Row t0={9.7} text="Flat cartoon" ok="dot" size={40} gap={14} />
      <Row t0={10.6} text="Straight from the front" ok="dot" size={40} gap={14} />
      <Row t0={12.0} text="Short, thick arms and legs" ok="dot" size={40} gap={14} />
      <Row t0={14.8} text="Plain white background" ok="dot" size={40} gap={14} />
      <Row t0={16.0} text="No shadow" ok="dot" size={40} gap={14} />
    </Card></In>
  </div>
  <In t0={17.8} t1={21.6} style={{ left: 880, top: 900 }}><Pill text="One chunky shape · nothing touching the edges" size={36} bg={GREEN} fg="#fff" /></In>
  <In t0={22.0} style={{ left: 880, top: 900 }}><Pill text="Thin fingers or a shadow? Just ask again" size={36} /></In>
</>;

const Heart = () => <path d="M0 70 C-120 -10 -90 -120 0 -55 C90 -120 120 -10 0 70 Z" fill="#e0475a" />;
const Pumpkin = () => <g><ellipse cx={-48} cy={10} rx={58} ry={70} fill="#f28c28" /><ellipse cx={48} cy={10} rx={58} ry={70} fill="#f28c28" /><ellipse cx={0} cy={10} rx={58} ry={76} fill="#f9a03f" /><rect x={-9} y={-90} width={18} height={34} rx={6} fill="#4d7c2b" /></g>;
const Bat = () => <path d="M0 -30 L14 -52 L18 -24 C40 -40 80 -40 120 -20 C100 -6 96 14 104 34 C80 20 56 24 40 44 C28 28 14 24 0 40 C-14 24 -28 28 -40 44 C-56 24 -80 20 -104 34 C-96 14 -100 -6 -120 -20 C-80 -40 -40 -40 -18 -24 L-14 -52 Z" fill="#2b2d42" />;
const Egg = () => <ellipse cx={0} cy={0} rx={62} ry={82} fill="#8ecae6" />;
const AnyHoliday: React.FC = () => {
  const t = useT();
  const shapes: [React.FC, number, string, number][] = [[Heart, 2.8, "Valentine's Day", 360], [Pumpkin, 5.9, 'Halloween', 760], [Bat, 6.9, 'Halloween', 1160], [Egg, 8.4, 'Easter', 1560]];
  return <>
    <AbsoluteFill style={{ background: CREAM }} />
    <Title text="Not just for Christmas" t0={0.1} />
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      {shapes.map(([S, t0, , x], i) => { const k = pop(t, t0, 0.45); return k <= 0 ? null : <g key={i} transform={`translate(${x} 330) scale(${1.15 * k})`}><S /></g>; })}
    </svg>
    {shapes.map(([, t0, name, x], i) => <In key={i} t0={t0 + 0.2} style={{ left: x - 170, width: 340, top: 450, textAlign: 'center', fontFamily: 'Nunito', fontWeight: 900, fontSize: 34, color: INK }}><div>{name}</div></In>)}
    <div style={{ position: 'absolute', left: 260, top: 540 }}>
      <In t0={10.2} style={{ position: 'relative' }}><Card w={1400}>
        <div style={{ fontSize: 32, color: C.orange, marginBottom: 18 }}>SAME RULES EVERY TIME</div>
        <Row t0={12.6} text="Chunky shape on a plain background" ok size={38} gap={12} />
        <Row t0={16.1} text="Black silhouette → trace as Dark shape" ok="dot" size={38} gap={12} />
        <Row t0={19.2} text="Colorful drawing → trace as Object" ok="dot" size={38} gap={12} />
        <Row t0={22.3} text="Tip too thin? Widen it before Finish sketch" ok="dot" size={38} gap={12} />
        <Row t0={27.3} text="Move the two points beside it apart, then check again" ok="dot" size={32} gap={0} />
      </Card></In>
    </div>
  </>;
};

const Safety: React.FC = () => <>
  <AbsoluteFill style={{ background: CREAM }} />
  <Title text="Snacks and safety" t0={0.1} />
  <In t0={3.2} t1={14.2} style={{ left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center' }}><Pill text="Hours of contact · oily snacks like nuts and chocolate" bg={INK} fg="#fff" size={42} /></In>
  <In t0={8.7} t1={14.2} style={{ left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center' }}><Pill text="More risk than a cookie cutter" bg={RED} fg="#fff" size={42} /></In>
  <In t0={14.5} style={{ left: 0, right: 0, top: 205, display: 'flex', justifyContent: 'center' }}><Pill text="Easiest: wrapped candy, or a food-safe liner" bg={GREEN} fg="#fff" size={42} /></In>
  <div style={{ position: 'absolute', left: 230, top: 320 }}>
    <In t0={18.8} style={{ position: 'relative' }}><Card w={1460}>
      <div style={{ fontSize: 32, color: C.orange, marginBottom: 16 }}>LOOSE SNACKS? SET THE PRINTER UP FOR THE KITCHEN</div>
      <Row t0={22.5} text="Food-contact filament: paperwork covers your color" ok size={34} gap={10} />
      <Row t0={30.1} text="Paperwork covers the filament, not your tray" ok="dot" size={30} gap={10} />
      <Row t0={35.3} text="Stainless steel nozzle, food-only if you can" ok size={34} gap={10} />
      <Row t0={42.7} text="Push fresh filament through first" ok size={34} gap={10} />
      <Row t0={45.4} text="Hand wash, warm soapy water, soft sponge · no dishwasher" ok size={34} gap={10} />
      <Row t0={52.4} text="PLA softens ≈ 140°F / 60°C: let cookies cool first" ok size={34} gap={10} />
      <Row t0={59.8} text="Scratched or cracked? Print a new one" ok size={34} gap={0} />
    </Card></In>
  </div>
  <In t0={63.8} style={{ left: 0, right: 0, top: 960, display: 'flex', justifyContent: 'center' }}><Pill text="Food-safe filaments video: link in the description" size={38} /></In>
</>;

const Recap: React.FC = () => <>
  <div style={{ position: 'absolute', left: 90, top: 200 }}>
    <In t0={0.2} t1={14.5} style={{ position: 'relative' }}><Card w={900} dark>
      <div style={{ fontSize: 34, color: C.orange, marginBottom: 20 }}>THE WHOLE JOB</div>
      <Row t0={2.3} text="1  One solid shape, plain background" ok size={38} gap={12} />
      <Row t0={5.8} text="2  Add it to a sketch, set the width" ok size={38} gap={12} />
      <Row t0={8.6} text="3  Trace · Finish sketch · Hollow" ok size={38} gap={12} />
      <Row t0={11.7} text="4  Dividers for sections" ok size={38} gap={0} />
    </Card></In>
  </div>
  <In t0={14.9} style={{ left: 0, right: 0, top: 90, display: 'flex', justifyContent: 'center' }}><Pill text="What picture would you turn into a tray?" bg={INK} fg="#fff" size={52} /></In>
  <In t0={16.0} style={{ left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center' }}><Pill text="Tell me in the comments" size={40} /></In>
  <In t0={19.3} style={{ left: 0, right: 0, bottom: 80, display: 'flex', justifyContent: 'center', gap: 30 }}>
    <div style={{ display: 'flex', gap: 30 }}><Pill text="LIKE" bg={GREEN} fg="#fff" size={46} /><Pill text="SHARE" bg={C.orange} size={46} /><Pill text="SUBSCRIBE" bg={RED} fg="#fff" size={46} /></div>
  </In>
</>;

const CARDS: Record<string, { bg?: { src: string; from?: number; dim?: number }; C: React.FC }> = {
  HOOK: { bg: { src: 'SHOWCASE' }, C: Hook },
  PICK_A_PICTURE: { C: PickPicture },
  AN_AI_PICTURE: { C: AiPicture },
  ANY_HOLIDAY: { C: AnyHoliday },
  SNACKS_AND_SAFETY: { C: Safety },
  RECAP: { bg: { src: 'SHOWCASE', from: 4, dim: 0.15 }, C: Recap },
};

export const TrayLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  useFonts();
  const secs = TS.sections as unknown as [string, string, number, number][];
  return (
    <AbsoluteFill style={{ background: CREAM }}>
      {secs.map(([key], i) => {
        const s = i === 0 ? 0 : secs[i][2] - 0.1; const e = i < secs.length - 1 ? secs[i + 1][2] - 0.1 : TS.total;
        const card = CARDS[key]; const own = (TS.clipDur as Record<string, number>)[key] !== undefined;
        return (
          <Sequence key={key} from={Math.round(s * FPS)} durationInFrames={Math.max(1, Math.round((e - s) * FPS))}>
            {card?.bg && <Footage src={card.bg.src} from={card.bg.from} dur={e - s} dim={card.bg.dim} />}
            {!card && own && <Footage src={key} dur={e - s} />}
            {card && <Sequence from={Math.round((secs[i][2] - s) * FPS)}><card.C /></Sequence>}
            {CHIP[key] && <Chip text={CHIP[key]} />}
          </Sequence>
        );
      })}
      {withAudio && <Audio src={staticFile('traysnack/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const TRAY_TOTAL = TS.total;

export const TrayThumb: React.FC = () => {
  useFonts();
  return <AbsoluteFill style={{ background: CREAM, overflow: 'hidden' }}>
    <Img src={staticFile('traysnack/thumb-bg.png')} style={{ position: 'absolute', width: 2700, left: -230, top: -260 }} />
    <div style={{ position: 'absolute', left: 50, top: 60, width: 330, background: '#fff', borderRadius: 30, padding: 24, boxShadow: '0 16px 40px rgba(19,32,59,0.3)', rotate: '-5deg' }}>
      <Img src={staticFile('traysnack/christmas-tree-silhouette-black.png')} style={{ width: '100%', display: 'block' }} />
    </div>
    <div style={{ position: 'absolute', left: 430, top: 150, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 150, color: C.orange, WebkitTextStroke: '6px #13203b' }}>→</div>
    <div style={{ position: 'absolute', right: 50, bottom: 50, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 150, lineHeight: 1, color: '#fff', background: INK, padding: '20px 44px', borderRadius: 34, boxShadow: '0 14px 0 rgba(0,0,0,0.25)' }}>PICTURE → TRAY</div>
  </AbsoluteFill>;
};
