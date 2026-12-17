import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { TL } from './timelines';

// The Hour I Borrowed (Kisses & Crimes, the user's original story): one episode, 1080x1920. Audio is mixed afterwards.
// Same rules as The Blue Lunchbox: title on screen over the opening shot (not read aloud), captions for spoken lines only,
// ticket words and phone texts lettered in post (the frames are drawn blank), one slow push/pull per picture.
const W = 1280, H = 1920; // 1024x1536 frames scaled to cover 1080x1920
const SANS = '"Segoe UI", Helvetica, Arial, sans-serif';
const MONO = '"Courier New", "Consolas", monospace';
const HAND = '"Segoe Print", "Bradley Hand", cursive';
const BRASS = '#d9a441';
const PALE = '#f3efe6';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type HbProps = { num: number; ver?: 'id' };
const STR = {
  en: { titles: ['', 'THE DAY WE MET', 'UNDER THE SAUCER', 'HOW LONG?', 'THE JOKE', 'WHAT SHE HEARD', 'THE WEDDING TICKET', 'OPEN THE WINDOW', 'THE FIRST DANCE', 'ONE HOUR LEFT', 'THE PORCH LIGHT'],
    big: ['THE HOUR', 'I BORROWED'], name: 'THE HOUR I BORROWED', who: { IRIS: 'IRIS', LEAH: 'LEAH', CLERK: 'THE CLERK' } as Record<string, string>,
    next: 'NEXT', end: 'THE END', follow: "Follow so you don't miss it", followLast: 'Follow for the next Kisses & Crimes story',
    ticket: 'PAWN TICKET', tk: { 1: 'THE DAY WE MET', 4: 'OUR FIRST DATE', 6: 'OUR WEDDING DAY' } as Record<number, string>,
    three: ['THE DAY WE MET', 'OUR FIRST DATE', 'OUR WEDDING DAY'], leah: 'Leah', me: 'Dad', dad: 'Leah',
    sms: { 2: ['Do you know anything about this?', 'Mom put that there for me.'], 9: ['', 'Five minutes away.'] } as Record<number, string[]> },
  // Indonesian dub "Satu Jam yang Kupinjam" (titles from localization/id/titles-descriptions.json; sms must match the dub's spoken lines)
  id: { titles: ['', 'HARI KAMI BERTEMU', 'DI BAWAH TATAKAN POT', 'UDAH BERAPA LAMA?', 'LELUCON ITU', 'YANG DIA DENGAR', 'KARCIS PERNIKAHAN', 'BUKA JENDELANYA', 'DANSA PERTAMA', 'SATU JAM TERAKHIR', 'LAMPU TERAS'],
    big: ['SATU JAM', 'YANG KUPINJAM'], name: 'SATU JAM YANG KUPINJAM', who: { IRIS: 'IRIS', LEAH: 'LEAH', CLERK: 'PENJAGA TOKO' } as Record<string, string>,
    next: 'BERIKUTNYA', end: 'TAMAT', follow: 'Ikuti biar nggak ketinggalan', followLast: 'Ikuti untuk kisah Kisses & Crimes berikutnya',
    ticket: 'KARCIS GADAI', tk: { 1: 'HARI KAMI BERTEMU', 4: 'KENCAN PERTAMA', 6: 'HARI PERNIKAHAN' } as Record<number, string>,
    three: ['HARI KAMI BERTEMU', 'KENCAN PERTAMA', 'HARI PERNIKAHAN'], leah: 'Leah', me: 'Ayah', dad: 'Leah',
    sms: { 2: ['Kamu tahu soal ini?', 'Ibu yang naruh itu di sana, buat aku.'], 9: ['', 'Lima menit lagi sampai.'] } as Record<number, string[]> },
};
const S = (p: HbProps) => STR[p.ver ?? 'en'];
const tlOf = (p: HbProps) => TL[p.ver ? `${p.ver}-${p.num}` : String(p.num)];
const endOf = (p: HbProps) => tlOf(p).endAt as number;
const shotSpan = (p: HbProps, n: number): [number, number] | null => {
  const tl = tlOf(p); const i = tl.shots.findIndex((s: { n: number }) => s.n === n);
  if (i < 0) return null;
  return [tl.shots[i].start as number, (tl.shots[i + 1]?.start ?? tl.total) as number];
};

const Shot: React.FC<{ p: HbProps; i: number; t: number }> = ({ p, i, t }) => {
  const tl = tlOf(p);
  const sh = tl.shots[i], n = sh.n as number;
  const a = sh.start as number, b = i + 1 < tl.shots.length ? (tl.shots[i + 1].start as number) : tl.total;
  const inward = n % 2 === 1;
  const q = interpolate(t, [a - 0.35, b + 0.35], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const s = inward ? 1.03 + 0.07 * q : 1.10 - 0.07 * q;
  const drift = (n % 3) - 1;
  const ox = 0.5 + drift * 0.06 * q, oy = 0.35;
  const fadeIn = i === 0 ? 1 : interpolate(t, [a - 0.35, a], [0, 1], clamp);
  const img = `hourborrowed/ep${String(p.num).padStart(2, '0')}/shot${String(n).padStart(2, '0')}.png`;
  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -100, top: 0, width: W, height: H, transformOrigin: `${ox * W}px ${oy * H}px`, transform: `scale(${s})` }}>
        <Img src={staticFile(img)} style={{ width: W, height: H }} />
      </div>
    </AbsoluteFill>
  );
};

type Cap = { text: string; s: number; e: number; who: string };
const capsFor = (p: HbProps): Cap[] => {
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
const WHO_COL: Record<string, string> = { DANIEL: '#ffffff', IRIS: '#f2b98f', LEAH: '#a6dcb6', CLERK: '#c9c4f2' };

const Captions: React.FC<{ p: HbProps; caps: Cap[]; t: number }> = ({ p, caps, t }) => {
  if (t > endOf(p) + 0.3) return null;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1500, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.who !== 'DANIEL' && <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, letterSpacing: 6, color: WHO_COL[c.who] ?? '#fff', opacity: 0.9, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{S(p).who[c.who] ?? c.who}</div>}
      <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '9px #06080d', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
    </div>
  );
};

const Badge: React.FC<{ p: HbProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [3.4, 3.9, endOf(p) - 0.2, endOf(p) + 0.4], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 56, top: 110, padding: '12px 22px', opacity: o, background: 'rgba(10,7,4,0.82)', borderLeft: `8px solid ${BRASS}` }}>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: 5, color: BRASS }}>{S(p).name}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 50, color: PALE, letterSpacing: 2 }}>EPISODE {p.num}</div>
    </div>
  );
};

const Title: React.FC<{ p: HbProps; t: number }> = ({ p, t }) => {
  const a = 0.15, b = 3.8;
  const o = interpolate(t, [a, a + 0.4, b - 0.5, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 300, padding: '26px 40px 30px', textAlign: 'center', opacity: o, background: 'linear-gradient(rgba(10,7,4,0), rgba(10,7,4,0.84) 20%, rgba(10,7,4,0.84) 80%, rgba(10,7,4,0))' }}>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: p.ver === 'id' ? 96 : 108, letterSpacing: 4, color: PALE, lineHeight: 1.02, textShadow: `0 0 30px ${BRASS}88, 0 4px 14px #000` }}>{S(p).big[0]}<br />{S(p).big[1]}</div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: S(p).titles[p.num].length > 18 ? 36 : 40, letterSpacing: 5, color: BRASS, marginTop: 18, textShadow: '0 3px 10px #000' }}>EPISODE {p.num} · {S(p).titles[p.num]}</div>
    </div>
  );
};

// A pawn ticket: cream card, punched hole, the corner clipped once it has been traded.
const Ticket: React.FC<{ p: HbProps; text: string; clipped: boolean; back?: boolean; style?: React.CSSProperties }> = ({ p, text, clipped, back, style }) => (
  <div style={{ width: 520, height: 300, boxSizing: 'border-box', background: '#f3ead6', boxShadow: '0 16px 40px rgba(0,0,0,0.65)', position: 'relative', padding: '44px 40px 30px',
    clipPath: clipped ? 'polygon(0 0, 86% 0, 100% 22%, 100% 100%, 0 100%)' : undefined, ...style }}>
    <div style={{ position: 'absolute', left: 240, top: 16, width: 26, height: 26, borderRadius: 13, background: 'rgba(20,14,8,0.85)' }} />
    {back ? (
      <div style={{ fontFamily: HAND, fontSize: 92, color: '#1f3c8a', textAlign: 'center', marginTop: 50, transform: 'rotate(-4deg)' }}>{text}</div>
    ) : (<>
      <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: 6, color: '#7a5a2a', textAlign: 'center', marginTop: 8 }}>{S(p).ticket}</div>
      <div style={{ borderTop: '2px dashed #b09a72', margin: '14px 0 22px' }} />
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: text.length > 16 ? 38 : text.length > 14 ? 44 : 50, color: '#2a2118', textAlign: 'center', letterSpacing: 2 }}>{text}</div>
    </>)}
  </div>
);

const Bubble: React.FC<{ text: string; mine: boolean; o: number; rise: number }> = ({ text, mine, o, rise }) => (
  <div style={{ position: 'absolute', left: 90, right: 90, top: 760, opacity: o, transform: `translateY(${rise}px)`, display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start' }}>
    <div style={{ maxWidth: 760, padding: '26px 36px', borderRadius: 40, background: mine ? '#2f7cf6' : '#e9e6df', color: mine ? '#fff' : '#1b1b1b',
      fontFamily: SANS, fontSize: 54, fontWeight: 600, lineHeight: 1.2, boxShadow: '0 14px 36px rgba(0,0,0,0.55)' }}>{text}</div>
  </div>
);

const Inserts: React.FC<{ p: HbProps; t: number }> = ({ p, t }) => {
  const st = S(p); const n = p.num; const els: React.ReactNode[] = [];
  const fade = (a: number, b: number) => interpolate(t, [a, a + 0.4, b - 0.35, b], [0, 1, 1, 0], clamp);
  const up = (a: number) => interpolate(t, [a, a + 0.5], [30, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  // traded tickets
  const tkShot = n === 6 ? 2 : 1;
  if (st.tk[n]) {
    const sp = shotSpan(p, tkShot);
    if (sp) { const a = sp[0] + (n === 1 ? 3.6 : 0.6); const o = fade(a, sp[1]);
      if (o > 0) els.push(<div key="tk" style={{ position: 'absolute', left: 280, top: 980, opacity: o, transform: `translateY(${up(a)}px) rotate(-3deg)` }}><Ticket p={p} text={st.tk[n]} clipped={n !== 6} /></div>); }
  }
  if (n === 8) {
    const sp = shotSpan(p, 3);
    if (sp) { const a = sp[0] + 0.4; const o = fade(a, sp[1]);
      if (o > 0) st.three.forEach((x, k) => els.push(<div key={`t${k}`} style={{ position: 'absolute', left: 280, top: 620 + k * 250, opacity: interpolate(t, [a + k * 0.9, a + k * 0.9 + 0.4], [0, 1], clamp) * o, transform: `rotate(${(k - 1) * 4}deg)` }}><Ticket p={p} text={x} clipped /></div>)); }
  }
  // the last ticket, whole, with Leah's name on the back
  if (n === 9 || n === 10) {
    const sp = shotSpan(p, 5);
    if (sp) { const a = sp[0] + 0.5; const b = n === 9 ? Math.min(sp[1], a + 4.2) : sp[0] + 5.5; const o = fade(a, b);
      if (o > 0) els.push(<div key="lt" style={{ position: 'absolute', left: 280, top: 900, opacity: o, transform: `translateY(${up(a)}px) rotate(3deg)` }}><Ticket p={p} text={st.leah} clipped={false} back /></div>); }
  }
  // phone texts (also voiced and captioned)
  const sms = st.sms[n];
  if (sms) {
    const lines = tlOf(p).lines as { text: string; s: number; e: number; who: string; shot: number }[];
    const norm = (x: string) => x.replace(/[^a-z]/gi, '').toLowerCase();
    sms.forEach((txt, k) => {
      if (!txt) return;
      const l = lines.find((x) => norm(x.text) === norm(txt));
      if (!l) return;
      const sp = shotSpan(p, l.shot);
      const a = l.s - 0.2, b = sp ? sp[1] : l.e + 2;
      const o = fade(a, b);
      if (o > 0) els.push(<Bubble key={`s${k}`} text={txt} mine={k === 0} o={o} rise={up(a)} />);
    });
  }
  return <>{els}</>;
};

const EndCard: React.FC<{ p: HbProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [endOf(p), endOf(p) + 0.8], [0, 1], clamp);
  if (o <= 0) return null;
  const last = p.num === 10;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.78 * o})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: o, padding: '0 60px' }}>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 40, letterSpacing: 12, color: BRASS }}>{last ? S(p).name : `${S(p).next} · EPISODE ${p.num + 1}`}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: last ? 120 : 92, lineHeight: 1.1, color: PALE, marginTop: 24 }}>{last ? S(p).end : S(p).titles[p.num + 1]}</div>
        <div style={{ fontFamily: SANS, fontSize: 38, color: '#d6d2c8', marginTop: 50 }}>{last ? S(p).followLast : S(p).follow}</div>
      </div>
    </AbsoluteFill>
  );
};

export const HourEpisode: React.FC<HbProps> = (p) => {
  const tl = tlOf(p);
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const caps = React.useMemo(() => capsFor(p), [p.num, p.ver]);
  let idx = tl.shots.length - 1;
  for (let i = 0; i < tl.shots.length; i++) if (t >= tl.shots[i].start) idx = i;
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {idx > 0 && <Shot p={p} i={idx - 1} t={t} />}
      <Shot p={p} i={idx} t={t} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)' }} />
      <Inserts p={p} t={t} />
      <Title p={p} t={t} />
      <Badge p={p} t={t} />
      <Captions p={p} caps={caps} t={t} />
      <EndCard p={p} t={t} />
    </AbsoluteFill>
  );
};
export const hbTotal = (k: string) => TL[k]?.total as number | undefined;
export const hbKeys = () => Object.keys(TL);
