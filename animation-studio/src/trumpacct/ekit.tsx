// Editorial explainer kit for the Trump Accounts Long (option C, 2026-12-23):
// cream paper, dark-teal ink, serif headlines, white cards, illustrated scenes from ComfyUI (public/trumpacct/ill/).
import React from 'react';
import { Img, staticFile, delayRender, continueRender } from 'remotion';
import { useT, ease, pop } from '../adaptive/kit';

export const E = {
  paper: '#f6efe0', paper2: '#efe5d0', ink: '#1d3a45', sub: '#5b6f76', line: '#d9ccb2',
  teal: '#2f7a78', mustard: '#e3a93b', coral: '#de7458', green: '#2e8b57', red: '#d0473f', grey: '#97a3ad', blue: '#5f8fc0', card: '#fffdf8',
};
export const SERIF = 'Georgia, "Times New Roman", serif';
export const SANS = 'Nunito';

// Nunito 800 + 900 (the only weights in public/fonts); Georgia is a system font.
export const useEFonts = () => {
  const [h] = React.useState(() => delayRender('efonts'));
  React.useEffect(() => {
    const faces = [new FontFace('Nunito', `url(${staticFile('fonts/nunito-latin-800-normal.woff2')})`, { weight: '800' }), new FontFace('Nunito', `url(${staticFile('fonts/nunito-latin-900-normal.woff2')})`, { weight: '900' })];
    Promise.all(faces.map((f) => f.load())).then((l) => { l.forEach((f) => (document as any).fonts.add(f)); continueRender(h); }).catch(() => continueRender(h));
  }, [h]);
};

export const EBg: React.FC<{ tone?: 'paper' | 'ink' }> = ({ tone = 'paper' }) => (
  <div style={{ position: 'absolute', inset: 0, background: tone === 'ink' ? E.ink : E.paper,
    backgroundImage: `radial-gradient(${tone === 'ink' ? 'rgba(255,255,255,0.05)' : 'rgba(80,60,20,0.07)'} 1px, transparent 1.4px)`, backgroundSize: '7px 7px' }} />
);

// Illustration with a slow push-in and a fade/slide entrance.
export const Illo: React.FC<{ src: string; x: number; y: number; w: number; t0?: number; zoom?: number; dur?: number; round?: number }> = ({ src, x, y, w, t0 = 0, zoom = 0.06, dur = 10, round = 28 }) => {
  const t = useT(); const k = ease(t, t0, 0.7); const z = 1 + zoom * Math.min(1, Math.max(0, (t - t0) / dur));
  return <div style={{ position: 'absolute', left: x, top: y + (1 - k) * 30, width: w, height: w * 768 / 1344, overflow: 'hidden', borderRadius: round, opacity: k }}>
    <Img src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', scale: `${z}` }} />
  </div>;
};

export const Kicker: React.FC<{ text: string; x?: number; y?: number; t0?: number; color?: string }> = ({ text, x = 120, y = 90, t0 = 0, color = E.coral }) => {
  const t = useT(); const k = ease(t, t0, 0.4);
  return <div style={{ position: 'absolute', left: x, top: y, fontFamily: SANS, fontWeight: 900, fontSize: 26, letterSpacing: 5, color, opacity: k }}>{text}</div>;
};

export const EHead: React.FC<{ text: string; x?: number; y?: number; t0?: number; size?: number; color?: string; w?: number; center?: boolean }> = ({ text, x = 120, y = 130, t0 = 0, size = 72, color = E.ink, w = 1100, center }) => {
  const t = useT(); const k = ease(t, t0, 0.5);
  return <div style={{ position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, width: center ? undefined : w, top: y, textAlign: center ? 'center' : 'left',
    fontFamily: SERIF, fontWeight: 700, fontSize: size, lineHeight: 1.08, color, opacity: k, translate: `0px ${(1 - k) * 24}px` }}>{text}</div>;
};

export const EText: React.FC<{ text: string; x: number; y: number; t0?: number; size?: number; color?: string; w?: number; center?: boolean; weight?: number }> = ({ text, x, y, t0 = 0, size = 34, color = E.sub, w = 900, center, weight = 800 }) => {
  const t = useT(); const k = ease(t, t0, 0.4);
  return <div style={{ position: 'absolute', left: center ? x - w / 2 : x, top: y, width: w, textAlign: center ? 'center' : 'left', fontFamily: SANS, fontWeight: weight, fontSize: size, lineHeight: 1.3, color, opacity: k }}>{text}</div>;
};

// White card with a colored edge, title + lines.
export const ECard: React.FC<{ x: number; y: number; w: number; t0?: number; title: string; lines?: string[]; color?: string; size?: number }> = ({ x, y, w, t0 = 0, title, lines = [], color = E.teal, size = 38 }) => {
  const t = useT(); const k = ease(t, t0, 0.45);
  return <div style={{ position: 'absolute', left: x, top: y + (1 - k) * 26, width: w, opacity: k, background: E.card, borderRadius: 18, borderLeft: `10px solid ${color}`,
    boxShadow: '0 10px 30px rgba(60,40,10,0.12)', padding: '22px 30px' }}>
    <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: size, color: E.ink, lineHeight: 1.15 }}>{title}</div>
    {lines.map((l, i) => <div key={i} style={{ fontFamily: SANS, fontWeight: 800, fontSize: size * 0.62, color: E.sub, marginTop: 8 }}>{l}</div>)}
  </div>;
};

export const ETag: React.FC<{ text: string; x: number; y: number; t0?: number; bg?: string; fg?: string; size?: number; anchor?: 'left' | 'center' }> = ({ text, x, y, t0 = 0, bg = E.ink, fg = E.paper, size = 30, anchor = 'left' }) => {
  const t = useT(); const k = pop(t, t0);
  return k <= 0 ? null : <div style={{ position: 'absolute', left: x, top: y, translate: anchor === 'center' ? '-50% 0px' : undefined, scale: `${k}`, transformOrigin: anchor === 'center' ? 'center' : 'left center',
    background: bg, color: fg, fontFamily: SANS, fontWeight: 900, fontSize: size, padding: `${size * 0.35}px ${size * 0.75}px`, borderRadius: 10, letterSpacing: 1, whiteSpace: 'nowrap' }}>{text}</div>;
};

// Horizontal bar chart, like the user's reference (projected balance after 18 years).
export const Bars: React.FC<{ x: number; y: number; w: number; rows: { label: string; value: number; text: string; color: string; at: number }[]; max: number; note?: string; noteAt?: number }> = ({ x, y, w, rows, max, note, noteAt = 0 }) => {
  const t = useT();
  return <div style={{ position: 'absolute', left: x, top: y, width: w, background: E.card, borderRadius: 22, padding: '34px 44px', boxShadow: '0 10px 30px rgba(60,40,10,0.12)' }}>
    {rows.map((r, i) => { const k = ease(t, r.at, 1.0); const o = ease(t, r.at - 0.2, 0.3);
      return <div key={i} style={{ marginBottom: 26, opacity: Math.max(0.0, o) }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontWeight: 800, fontSize: 32, color: E.ink, marginBottom: 10 }}>
          <span>{r.label}</span><span style={{ fontFamily: SERIF }}>{r.text}</span></div>
        <div style={{ height: 34, background: '#efe9dc', borderRadius: 10 }}>
          <div style={{ width: `${(r.value / max) * 100 * k}%`, height: '100%', background: r.color, borderRadius: 10 }} /></div>
      </div>; })}
    {note && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, color: E.sub, opacity: ease(t, noteAt, 0.4) }}>{note}</div>}
  </div>;
};
