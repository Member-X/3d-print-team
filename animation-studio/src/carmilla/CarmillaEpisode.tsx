import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { TL } from './timelines';

// Carmilla: The Portrait in the East Wing (Kisses & Crimes, retelling of Le Fanu): one episode, 1080x1920. Audio is mixed afterwards.
// Same rules as The Lost and Found Tomorrow: title on screen over the opening shot (not read aloud), captions for spoken lines only,
// the portrait's name plate and the handwritten notes are lettered in post (the frames are drawn blank), one slow push/pull per picture.
const W = 1280, H = 1920; // 1024x1536 frames scaled to cover 1080x1920
const SANS = '"Segoe UI", Helvetica, Arial, sans-serif';
const SERIF = 'Georgia, "Times New Roman", serif';
const HAND = '"Segoe Script", "Segoe Print", "Bradley Hand", cursive';
const GOLD = '#d4ad5c';
const BUR = '#a8344b';
const PALE = '#f3ece0';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type CmProps = { num: number; ver?: 'id' };
const STR = {
  en: { titles: ['', 'THE GIRL IN THE CARRIAGE', 'THE GIRL WHO LEFT', 'THE PORTRAIT', 'THE OTHER GUEST', 'THE BITE', 'THE KEY', 'STAY UNTIL MORNING', 'THE NAME IN THE STONE', 'UNTIL THE BELL', 'THE EMPTY FRAME'],
    name: 'CARMILLA', sub: 'THE PORTRAIT IN THE EAST WING',
    who: { CARMILLA: 'CARMILLA', SPIELSDORF: 'GENERAL SPIELSDORF' } as Record<string, string>,
    next: 'NEXT', end: 'THE END', follow: "Follow so you don't miss it", followLast: 'Follow for the next Kisses & Crimes story',
    plate: ['MIRCALLA KARNSTEIN', '1698'], note: 'Come to the window when the house goes quiet.' },
  id: { titles: ['', 'GADIS DI KERETA KUDA', 'GADIS YANG PERGI', 'LUKISAN', 'TAMU YANG LAIN', 'GIGITAN', 'KUNCI', 'TINGGALLAH SAMPAI PAGI', 'NAMA DI BATU', 'SAMPAI LONCENG BERBUNYI', 'BINGKAI KOSONG'],
    name: 'CARMILLA', sub: 'LUKISAN DI SAYAP TIMUR',
    who: { CARMILLA: 'CARMILLA', SPIELSDORF: 'JENDERAL SPIELSDORF' } as Record<string, string>,
    next: 'BERIKUTNYA', end: 'TAMAT', follow: 'Ikuti biar nggak ketinggalan', followLast: 'Ikuti untuk kisah Kisses & Crimes berikutnya',
    plate: ['MIRCALLA KARNSTEIN', '1698'], note: 'Datanglah ke jendela saat rumah sudah sunyi.' },
};
const S = (p: CmProps) => STR[p.ver ?? 'en'];
const tlOf = (p: CmProps) => TL[p.ver ? `${p.ver}-${p.num}` : String(p.num)];
const endOf = (p: CmProps) => tlOf(p).endAt as number;
const shotSpan = (p: CmProps, n: number): [number, number] | null => {
  const tl = tlOf(p); const i = tl.shots.findIndex((s: { n: number }) => s.n === n);
  if (i < 0) return null;
  return [tl.shots[i].start as number, (tl.shots[i + 1]?.start ?? tl.total) as number];
};

const Shot: React.FC<{ p: CmProps; i: number; t: number }> = ({ p, i, t }) => {
  const tl = tlOf(p);
  const sh = tl.shots[i], n = sh.n as number;
  const a = sh.start as number, b = i + 1 < tl.shots.length ? (tl.shots[i + 1].start as number) : tl.total;
  const inward = n % 2 === 1;
  const q = interpolate(t, [a - 0.35, b + 0.35], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const s = inward ? 1.03 + 0.07 * q : 1.10 - 0.07 * q;
  const drift = (n % 3) - 1;
  const ox = 0.5 + drift * 0.06 * q, oy = 0.35;
  const fadeIn = i === 0 ? 1 : interpolate(t, [a - 0.45, a], [0, 1], clamp);
  const img = `carmilla/ep${String(p.num).padStart(2, '0')}/shot${String(n).padStart(2, '0')}.png`;
  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -100, top: 0, width: W, height: H, transformOrigin: `${ox * W}px ${oy * H}px`, transform: `scale(${s})` }}>
        <Img src={staticFile(img)} style={{ width: W, height: H }} />
      </div>
    </AbsoluteFill>
  );
};

type Cap = { text: string; s: number; e: number; who: string };
const capsFor = (p: CmProps): Cap[] => {
  const out: Cap[] = [];
  for (const l of tlOf(p).lines as { text: string; s: number; e: number; who: string }[]) {
    const chunks: string[] = []; let cur = '';
    for (const w of l.text.split(' ')) {
      if (cur && (cur + ' ' + w).length > 24) { chunks.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
      if (/[.?!,]$/.test(w) && cur.length > 12) { chunks.push(cur); cur = ''; }
    }
    if (cur) chunks.push(cur);
    const total = chunks.reduce((k, c) => k + c.length, 0);
    let t0 = l.s;
    for (const c of chunks) { const d = (l.e - l.s) * c.length / total; out.push({ text: c, s: t0, e: t0 + d, who: l.who }); t0 += d; }
  }
  return out;
};
const WHO_COL: Record<string, string> = { LAURA: '#ffffff', CARMILLA: '#f0a9b8', SPIELSDORF: '#b9c9da' };

const Captions: React.FC<{ p: CmProps; caps: Cap[]; t: number }> = ({ p, caps, t }) => {
  if (t > endOf(p) + 0.3) return null;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1500, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.who !== 'LAURA' && <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, letterSpacing: 6, color: WHO_COL[c.who] ?? '#fff', opacity: 0.9, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{S(p).who[c.who] ?? c.who}</div>}
      <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '9px #06080d', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
    </div>
  );
};

const Badge: React.FC<{ p: CmProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [3.4, 3.9, endOf(p) - 0.2, endOf(p) + 0.4], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 56, top: 110, padding: '12px 22px', opacity: o, background: 'rgba(8,6,8,0.82)', borderLeft: `8px solid ${BUR}` }}>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: GOLD }}>{S(p).name}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 50, color: PALE, letterSpacing: 2 }}>EPISODE {p.num}</div>
    </div>
  );
};

const Title: React.FC<{ p: CmProps; t: number }> = ({ p, t }) => {
  const a = 0.15, b = 3.8;
  const o = interpolate(t, [a, a + 0.4, b - 0.5, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  const st = S(p);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 300, padding: '30px 40px 34px', textAlign: 'center', opacity: o, background: 'linear-gradient(rgba(8,6,8,0), rgba(8,6,8,0.85) 20%, rgba(8,6,8,0.85) 80%, rgba(8,6,8,0))' }}>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 150, letterSpacing: 10, color: PALE, lineHeight: 1, textShadow: `0 0 34px ${BUR}cc, 0 4px 14px #000` }}>{st.name}</div>
      <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 38, letterSpacing: 3, color: GOLD, marginTop: 10, textShadow: '0 3px 10px #000' }}>{st.sub}</div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: st.titles[p.num].length > 18 ? 34 : 40, letterSpacing: 5, color: '#f0a9b8', marginTop: 22, textShadow: '0 3px 10px #000' }}>EPISODE {p.num} · {st.titles[p.num]}</div>
    </div>
  );
};

// the brass name plate on the portrait frame, and the handwritten invitation
const Plate: React.FC<{ p: CmProps }> = ({ p }) => (
  <div style={{ padding: '18px 44px', background: 'linear-gradient(#c9a457, #8a6a2c)', border: '3px solid #5d4519', boxShadow: '0 12px 30px rgba(0,0,0,0.7)', textAlign: 'center' }}>
    <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 46, letterSpacing: 5, color: '#2c1f08' }}>{S(p).plate[0]}</div>
    <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: '#2c1f08' }}>{S(p).plate[1]}</div>
  </div>
);
const Note: React.FC<{ p: CmProps }> = ({ p }) => (
  <div style={{ width: 720, padding: '44px 50px', boxSizing: 'border-box', background: '#efe4c8', boxShadow: '0 16px 40px rgba(0,0,0,0.7)', border: '1px solid #b9a575' }}>
    <div style={{ fontFamily: HAND, fontSize: 52, lineHeight: 1.35, color: '#3a2412' }}>{S(p).note}</div>
  </div>
);

const Inserts: React.FC<{ p: CmProps; t: number }> = ({ p, t }) => {
  const n = p.num; const els: React.ReactNode[] = [];
  const fade = (a: number, b: number) => interpolate(t, [a, a + 0.4, b - 0.35, b], [0, 1, 1, 0], clamp);
  const up = (a: number) => interpolate(t, [a, a + 0.5], [30, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const at = (shot: number, delay: number, key: string, make: (o: number, a: number) => React.ReactNode) => {
    const sp = shotSpan(p, shot); if (!sp) return;
    const en = p.ver ? shotSpan({ num: p.num }, shot) : null;
    if (en) delay *= (sp[1] - sp[0]) / (en[1] - en[0]);
    const a = sp[0] + delay, b = sp[1]; const o = fade(a, b);
    if (o > 0) els.push(<React.Fragment key={key}>{make(o, a)}</React.Fragment>);
  };
  if (n === 3) at(2, 0.3, 'plate', (o, a) => (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1130, display: 'flex', justifyContent: 'center', opacity: o, transform: `translateY(${up(a)}px)` }}><Plate p={p} /></div>));
  if (n === 4) {
    const note = (rot: number) => (o: number, a: number) => (
      <div style={{ position: 'absolute', left: 180, top: 820, opacity: o, transform: `translateY(${up(a)}px) rotate(${rot}deg)` }}><Note p={p} /></div>);
    at(4, 2.2, 'note1', note(-3)); // "On the back, someone had written..."
    at(5, 0.4, 'note2', note(2));
  }
  return <>{els}</>;
};

const EndCard: React.FC<{ p: CmProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [endOf(p), endOf(p) + 0.8], [0, 1], clamp);
  if (o <= 0) return null;
  const last = p.num === 10;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.8 * o})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: o, padding: '0 60px' }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 40, letterSpacing: 12, color: GOLD }}>{last ? S(p).name : `${S(p).next} · EPISODE ${p.num + 1}`}</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: last ? 120 : 88, lineHeight: 1.1, color: PALE, marginTop: 24 }}>{last ? S(p).end : S(p).titles[p.num + 1]}</div>
        <div style={{ fontFamily: SANS, fontSize: 38, color: '#d6d0c6', marginTop: 50 }}>{last ? S(p).followLast : S(p).follow}</div>
      </div>
    </AbsoluteFill>
  );
};

export const CarmillaEpisode: React.FC<CmProps> = (p) => {
  const tl = tlOf(p);
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const caps = React.useMemo(() => capsFor(p), [p.num, p.ver]);
  let idx = tl.shots.length - 1;
  for (let i = 0; i < tl.shots.length; i++) if (t >= tl.shots[i].start) idx = i;
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {idx > 0 && <Shot p={p} i={idx - 1} t={t} />}
      <Shot p={p} i={idx} t={t} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.75) 100%)' }} />
      <Inserts p={p} t={t} />
      <Title p={p} t={t} />
      <Badge p={p} t={t} />
      <Captions p={p} caps={caps} t={t} />
      <EndCard p={p} t={t} />
    </AbsoluteFill>
  );
};
export const cmTotal = (k: string) => TL[k]?.total as number | undefined;
export const cmKeys = () => Object.keys(TL);
