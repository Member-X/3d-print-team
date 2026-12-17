// TrayShortCards.tsx — vertical (1080x1920) text screens for the snack-tray Shorts, timed to each Short's own voiceover
// (cue start times in shortcues.ts, written by build_shorts.py --cues). Rendered silent, then cut in by build_shorts.py.
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop } from '../adaptive/kit';
import { SC } from './shortcues';

const CREAM = '#fbf6ef', INK = '#13203b', GREEN = '#2f8f4e', RED = '#c0392b';
const Row: React.FC<{ t0: number; text: string; ok?: boolean | 'dot'; size?: number }> = ({ t0, text, ok = true, size = 50 }) => {
  const t = useT(); const k = pop(t, t0, 0.4);
  return <div style={{ display: 'flex', alignItems: 'flex-start', fontSize: size, lineHeight: 1.18, marginBottom: 26, opacity: k <= 0 ? 0 : Math.min(1, k * 1.4), transform: `translateX(${(1 - Math.min(1, Math.max(0, k))) * -50}px)` }}>
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, borderRadius: 32, marginRight: 24, flex: 'none', fontSize: 38, color: '#fff', background: ok === 'dot' ? C.orange : ok ? GREEN : RED }}>{ok === 'dot' ? '•' : ok ? '✓' : '✕'}</span><span>{text}</span>
  </div>;
};
const Box: React.FC<{ children: React.ReactNode; dark?: boolean; top: number }> = ({ children, dark, top }) =>
  <div style={{ position: 'absolute', left: 60, right: 60, top, background: dark ? INK : '#fff', color: dark ? '#fff' : INK, borderRadius: 36, padding: '44px 48px 22px', boxShadow: '0 14px 40px rgba(19,32,59,0.18)', fontFamily: 'Nunito', fontWeight: 900 }}>{children}</div>;
const Head: React.FC<{ text: string; color?: string }> = ({ text, color = C.orange }) => <div style={{ fontSize: 40, color, marginBottom: 28 }}>{text}</div>;

/** gingerbread prompt: starts at the Short's cue 1 ("How you ask really matters"), cue 2 is the long prompt line */
export const PromptCard: React.FC = () => {
  useFonts(); const c = SC.gb; const t0 = c[1][0]; const [a, b] = c[2]; const at = (f: number) => a + (b - a) * f - t0;
  const t = useT(); const k = pop(t, 0.1, 0.5);
  return <AbsoluteFill style={{ background: CREAM }}>
    <div style={{ position: 'absolute', left: 290, top: 230, width: 500, opacity: Math.min(1, k * 1.4), scale: `${0.85 + 0.15 * k}`, background: '#fff', borderRadius: 36, padding: 26, boxShadow: '0 14px 40px rgba(19,32,59,0.2)' }}>
      <Img src={staticFile('traysnack/gingerbread-man-ai.jpg')} style={{ width: '100%', display: 'block', borderRadius: 18 }} />
    </div>
    <Box dark top={870}>
      <Head text="HOW I ASKED FOR IT" />
      <Row t0={at(0.0)} text="Flat cartoon" ok="dot" />
      <Row t0={at(0.22)} text="Straight from the front" ok="dot" />
      <Row t0={at(0.42)} text="Short, thick arms and legs" ok="dot" />
      <Row t0={at(0.68)} text="Plain white background" ok="dot" />
      <Row t0={at(0.88)} text="No shadow" ok="dot" />
    </Box>
  </AbsoluteFill>;
};

/** food safety checklist: starts at the Short's cue 1 ("A snack tray holds food for hours") */
export const SafetyCard: React.FC = () => {
  useFonts(); const c = SC.safe; const t0 = c[1][0]; const s = (i: number) => c[i][0] - t0 + 0.15;
  const t = useT();
  const intro = t < s(3) - 0.3;
  return <AbsoluteFill style={{ background: CREAM, fontFamily: 'Nunito', fontWeight: 900 }}>
    {intro ? <Box top={330}>
      <Row t0={s(1)} text="Hours of contact" ok={false} size={58} />
      <Row t0={s(1) + 1.6} text="Oily snacks: nuts, chocolate" ok={false} size={58} />
      <Row t0={s(2)} text="More risk than a cookie cutter" ok={false} size={58} />
    </Box> : <>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 230, textAlign: 'center' }}>
        <div style={{ display: 'inline-block', fontSize: 50, color: '#fff', background: GREEN, padding: '18px 34px', borderRadius: 26, lineHeight: 1.2 }}>Easiest: wrapped candy,<br />or a food-safe liner</div>
      </div>
      {t > s(4) - 0.3 && <Box top={480}>
        <Head text="LOOSE SNACKS" />
        <Row t0={s(4)} text="Food-contact filament (paperwork covers your color)" size={46} />
        <Row t0={s(5)} text="Covers the filament, not your tray" ok="dot" size={42} />
        <Row t0={s(6)} text="Stainless steel nozzle" size={46} />
        <Row t0={s(7)} text="Purge fresh filament first" size={46} />
        <Row t0={s(8)} text="Hand wash · no dishwasher" size={46} />
        <Row t0={s(9)} text="PLA softens ≈ 140°F / 60°C" size={46} />
        <Row t0={s(10)} text="Scratched or cracked? Reprint" size={46} />
      </Box>}
    </>}
  </AbsoluteFill>;
};
