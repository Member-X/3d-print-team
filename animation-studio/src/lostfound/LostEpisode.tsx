import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { TL } from './timelines';

// The Lost and Found Tomorrow (Kisses & Crimes, the user's original story): one episode, 1080x1920. Audio is mixed afterwards.
// Same rules as The Hour I Borrowed: title on screen over the opening shot (not read aloud), captions for spoken lines only,
// tags / card / phone / engraving lettered in post (the frames are drawn blank), one slow push/pull per picture.
// Story calendar (so "tomorrow" reads on the tags): Ep1-2 Oct 14, Ep3 Oct 15, Ep4 Oct 16, Ep5-9 Oct 17 (the ring day), Ep10 Oct 18.
const W = 1280, H = 1920; // 1024x1536 frames scaled to cover 1080x1920
const SANS = '"Segoe UI", Helvetica, Arial, sans-serif';
const MONO = '"Courier New", "Consolas", monospace';
const HAND = '"Segoe Print", "Bradley Hand", cursive';
const SERIF = 'Georgia, "Times New Roman", serif';
const YEL = '#e9c43c';
const PALE = '#f3efe6';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type LfProps = { num: number; ver?: 'id' };
const STR = {
  en: { titles: ['', "TOMORROW'S DATE", 'THE FIRST CLAIM', 'THE EMPTY SLEEVE', 'THE WRONG STORY', 'CUT IN HALF', 'THE JEWELER', 'TWO EMPTY SLOTS', "WHAT I'D LOSE", "SIX O'CLOCK", 'BOTH HALVES'],
    big: ['THE LOST', 'AND FOUND', 'TOMORROW'], name: 'THE LOST AND FOUND TOMORROW',
    who: { OWEN: 'OWEN', RUTH: 'RUTH', MINA: 'MINA', BAKER: 'THE BAKER', PARAMEDIC: 'PARAMEDIC' } as Record<string, string>,
    next: 'NEXT', end: 'THE END', follow: "Follow so you don't miss it", followLast: 'Follow for the next Kisses & Crimes story',
    claim: 'CLAIM TAG', found: 'DATE FOUND', today: 'TODAY', sign: 'OWNER SIGNATURE',
    backs: { 2: 'The recording of Dad playing this violin.', 8: 'The quilt your sister made you.' } as Record<number, string>,
    card: ['HARTLEY JEWELERS', 'Ring sizing and cutting', 'OCT 18 · 10:00 AM'], canceled: 'Appointment canceled',
    sms: { 5: ['Owen', 'Tonight, can we talk about your ring?'] } as Record<number, string[]>, date: (d: number) => `OCT ${d}` },
  // Indonesian dub "Barang Temuan dari Besok" (titles from localization/id/titles-descriptions.json; backs/sms/card[1] must match the dub's spoken lines)
  id: { titles: ['', 'TANGGAL BESOK', 'KLAIM PERTAMA', 'SAMPUL YANG KOSONG', 'CERITA YANG SALAH', 'TERBELAH DUA', 'TUKANG EMAS', 'DUA TEMPAT KOSONG', 'YANG AKAN HILANG', 'JAM ENAM', 'DUA BELAHAN'],
    big: ['BARANG', 'TEMUAN', 'DARI BESOK'], name: 'BARANG TEMUAN DARI BESOK',
    who: { OWEN: 'OWEN', RUTH: 'RUTH', MINA: 'MINA', BAKER: 'TUKANG ROTI', PARAMEDIC: 'PARAMEDIS' } as Record<string, string>,
    next: 'BERIKUTNYA', end: 'TAMAT', follow: 'Ikuti biar nggak ketinggalan', followLast: 'Ikuti untuk kisah Kisses & Crimes berikutnya',
    claim: 'LABEL KLAIM', found: 'TANGGAL DITEMUKAN', today: 'HARI INI', sign: 'TANDA TANGAN PEMILIK',
    backs: { 2: 'Rekaman Ayah memainkan biola ini.', 8: 'Selimut perca buatan kakakmu.' } as Record<number, string>,
    card: ['TOKO PERHIASAN HARTLEY', 'Ubah ukuran dan potong cincin', '18 OKT · 10.00'], canceled: 'Janji dibatalkan',
    sms: { 5: ['Owen', 'Nanti malam, kita bisa ngobrol soal cincinmu?'] } as Record<number, string[]>, date: (d: number) => `${d} OKT` },
};
const S = (p: LfProps) => STR[p.ver ?? 'en'];
const tlOf = (p: LfProps) => TL[p.ver ? `${p.ver}-${p.num}` : String(p.num)];
const endOf = (p: LfProps) => tlOf(p).endAt as number;
const shotSpan = (p: LfProps, n: number): [number, number] | null => {
  const tl = tlOf(p); const i = tl.shots.findIndex((s: { n: number }) => s.n === n);
  if (i < 0) return null;
  return [tl.shots[i].start as number, (tl.shots[i + 1]?.start ?? tl.total) as number];
};

const Shot: React.FC<{ p: LfProps; i: number; t: number }> = ({ p, i, t }) => {
  const tl = tlOf(p);
  const sh = tl.shots[i], n = sh.n as number;
  const a = sh.start as number, b = i + 1 < tl.shots.length ? (tl.shots[i + 1].start as number) : tl.total;
  const inward = n % 2 === 1;
  const q = interpolate(t, [a - 0.35, b + 0.35], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const s = inward ? 1.03 + 0.07 * q : 1.10 - 0.07 * q;
  const drift = (n % 3) - 1;
  const ox = 0.5 + drift * 0.06 * q, oy = 0.35;
  const fadeIn = i === 0 ? 1 : interpolate(t, [a - 0.35, a], [0, 1], clamp);
  const img = `lostfound/ep${String(p.num).padStart(2, '0')}/shot${String(n).padStart(2, '0')}.png`;
  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -100, top: 0, width: W, height: H, transformOrigin: `${ox * W}px ${oy * H}px`, transform: `scale(${s})` }}>
        <Img src={staticFile(img)} style={{ width: W, height: H }} />
      </div>
    </AbsoluteFill>
  );
};

type Cap = { text: string; s: number; e: number; who: string };
const capsFor = (p: LfProps): Cap[] => {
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
const WHO_COL: Record<string, string> = { CAM: '#ffffff', OWEN: '#f2b98f', RUTH: '#a9cdf2', MINA: '#f5dc7a', BAKER: '#d9c7a8', PARAMEDIC: '#a6dcb6' };

const Captions: React.FC<{ p: LfProps; caps: Cap[]; t: number }> = ({ p, caps, t }) => {
  if (t > endOf(p) + 0.3) return null;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1500, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.who !== 'CAM' && <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, letterSpacing: 6, color: WHO_COL[c.who] ?? '#fff', opacity: 0.9, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{S(p).who[c.who] ?? c.who}</div>}
      <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '9px #06080d', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
    </div>
  );
};

const Badge: React.FC<{ p: LfProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [3.4, 3.9, endOf(p) - 0.2, endOf(p) + 0.4], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 56, top: 110, padding: '12px 22px', opacity: o, background: 'rgba(8,8,10,0.82)', borderLeft: `8px solid ${YEL}` }}>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 20, letterSpacing: 4, color: YEL }}>{S(p).name}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 50, color: PALE, letterSpacing: 2 }}>EPISODE {p.num}</div>
    </div>
  );
};

const Title: React.FC<{ p: LfProps; t: number }> = ({ p, t }) => {
  const a = 0.15, b = 3.8;
  const o = interpolate(t, [a, a + 0.4, b - 0.5, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  const st = S(p);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 280, padding: '26px 40px 30px', textAlign: 'center', opacity: o, background: 'linear-gradient(rgba(8,8,10,0), rgba(8,8,10,0.84) 20%, rgba(8,8,10,0.84) 80%, rgba(8,8,10,0))' }}>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 100, letterSpacing: 4, color: PALE, lineHeight: 1.02, textShadow: `0 0 30px ${YEL}77, 0 4px 14px #000` }}>{st.big[0]}<br />{st.big[1]}<br /><span style={{ color: YEL }}>{st.big[2]}</span></div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: st.titles[p.num].length > 16 ? 36 : 40, letterSpacing: 5, color: YEL, marginTop: 18, textShadow: '0 3px 10px #000' }}>EPISODE {p.num} · {st.titles[p.num]}</div>
    </div>
  );
};

// The yellow claim tag: front = typed date found (always tomorrow) and a blank signature line; back = the price, handwritten.
const Tag: React.FC<{ p: LfProps; date?: string; back?: string }> = ({ p, date, back }) => (
  <div style={{ width: 560, height: 330, boxSizing: 'border-box', background: '#f0cf4a', boxShadow: '0 16px 40px rgba(0,0,0,0.65)', position: 'relative', padding: '40px 40px 30px',
    clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 14% 100%, 0 50%)' }}>
    <div style={{ position: 'absolute', left: 30, top: 150, width: 26, height: 26, borderRadius: 13, background: 'rgba(20,14,8,0.85)' }} />
    <div style={{ marginLeft: 70 }}>
      {back ? (
        <div style={{ fontFamily: HAND, fontSize: 40, lineHeight: 1.35, color: '#1f2f6a', marginTop: 34, transform: 'rotate(-2deg)' }}>{back}</div>
      ) : (<>
        <div style={{ fontFamily: MONO, fontSize: 26, letterSpacing: 6, color: '#5a4710' }}>{S(p).claim}</div>
        <div style={{ borderTop: '2px dashed #9a8126', margin: '12px 0 18px' }} />
        <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: '#5a4710' }}>{S(p).found}</div>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 54, color: '#231b05', letterSpacing: 2 }}>{date}</div>
        <div style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 3, color: '#5a4710', marginTop: 22, borderTop: '2px solid #5a4710', paddingTop: 6, width: 330 }}>{S(p).sign}</div>
      </>)}
    </div>
  </div>
);

const Chip: React.FC<{ text: string; o: number }> = ({ text, o }) => (
  <div style={{ position: 'absolute', right: 70, top: 300, opacity: o, padding: '10px 22px', background: 'rgba(8,8,10,0.85)', border: `3px solid ${PALE}`, fontFamily: MONO, fontWeight: 700, fontSize: 40, color: PALE, letterSpacing: 3 }}>{text}</div>
);

const Bubble: React.FC<{ from: string; text: string; o: number; rise: number }> = ({ from, text, o, rise }) => (
  <div style={{ position: 'absolute', left: 90, right: 90, top: 700, opacity: o, transform: `translateY(${rise}px)` }}>
    <div style={{ fontFamily: SANS, fontSize: 32, fontWeight: 700, color: PALE, marginBottom: 10, textShadow: '0 2px 8px #000' }}>{from}</div>
    <div style={{ maxWidth: 800, padding: '26px 36px', borderRadius: 40, background: '#e9e6df', color: '#1b1b1b', fontFamily: SANS, fontSize: 54, fontWeight: 600, lineHeight: 1.2, boxShadow: '0 14px 36px rgba(0,0,0,0.55)' }}>{text}</div>
  </div>
);

const Inserts: React.FC<{ p: LfProps; t: number }> = ({ p, t }) => {
  const st = S(p); const n = p.num; const els: React.ReactNode[] = [];
  const fade = (a: number, b: number) => interpolate(t, [a, a + 0.4, b - 0.35, b], [0, 1, 1, 0], clamp);
  const up = (a: number) => interpolate(t, [a, a + 0.5], [30, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const at = (shot: number, delay: number, dur?: number, key = 'x', make?: (o: number, a: number) => React.ReactNode) => {
    const sp = shotSpan(p, shot); if (!sp || !make) return;
    // a dub's shot runs longer or shorter than the English: scale the English delay to land on the same words
    const en = p.ver ? shotSpan({ num: p.num }, shot) : null;
    if (en) delay *= (sp[1] - sp[0]) / (en[1] - en[0]);
    const a = sp[0] + delay, b = dur ? Math.min(sp[1], a + dur) : sp[1]; const o = fade(a, b);
    if (o > 0) els.push(<React.Fragment key={key}>{make(o, a)}</React.Fragment>);
  };
  const tag = (day: number) => (o: number, a: number) => (<>
    <Chip text={`${st.today}: ${st.date(day - 1)}`} o={o} />
    <div style={{ position: 'absolute', left: 260, top: 960, opacity: o, transform: `translateY(${up(a)}px) rotate(-3deg)` }}><Tag p={p} date={st.date(day)} /></div>
  </>);
  const back = (txt: string) => (o: number, a: number) => (
    <div style={{ position: 'absolute', left: 250, top: 900, opacity: o, transform: `translateY(${up(a)}px) rotate(2deg)` }}><Tag p={p} back={txt} /></div>);
  if (n === 1) at(3, 7.6, undefined, 'tag', tag(15)); // after the crack and the moon scratch, on "The tag just said..."
  if (n === 3) at(3, 0.6, undefined, 'tag', tag(16));
  if (n === 5) at(1, 3.9, undefined, 'tag', tag(18));
  if (st.backs[n]) {
    const lines = tlOf(p).lines as { text: string; s: number; e: number; shot: number }[];
    const l = lines.find((x) => x.text.includes(st.backs[n].slice(5, 25)));
    if (l) { const a = l.s - 0.3, b = (shotSpan(p, l.shot) ?? [0, l.e + 3])[1]; const o = fade(a, b);
      if (o > 0) els.push(<React.Fragment key="back">{back(st.backs[n])(o, a)}</React.Fragment>); }
  }
  // the engraving inside the cut ring
  if (n === 5) at(2, 0.4, undefined, 'eng', (o) => (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', opacity: o }}>
      <span style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 76, letterSpacing: 8, color: '#f6d98a', textShadow: '0 0 18px rgba(0,0,0,0.9), 0 3px 6px #000' }}>L + C · FOR KEEPS</span>
    </div>));
  // the jeweler's appointment card
  if (n === 6) at(2, 0.3, undefined, 'card', (o, a) => (
    <div style={{ position: 'absolute', left: 190, top: 880, width: 700, padding: '40px 40px', boxSizing: 'border-box', background: '#f6f1e4', opacity: o, textAlign: 'center',
      transform: `translateY(${up(a)}px) rotate(-2deg)`, boxShadow: '0 16px 40px rgba(0,0,0,0.65)', border: '2px solid #c9b98f' }}>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 52, letterSpacing: 6, color: '#2a2118' }}>{st.card[0]}</div>
      <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 40, color: '#5b4a32', marginTop: 12 }}>{st.card[1]}</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 42, color: '#2a2118', marginTop: 26 }}>{st.card[2]}</div>
    </div>));
  // the canceled appointment
  if (n === 7) at(5, 1.0, undefined, 'cx', (o, a) => (
    <div style={{ position: 'absolute', left: 140, right: 140, top: 780, opacity: o, transform: `translateY(${up(a)}px)`, background: '#1b1b1f', borderRadius: 34, padding: '30px 36px', boxShadow: '0 14px 36px rgba(0,0,0,0.6)' }}>
      <div style={{ fontFamily: SANS, fontSize: 32, color: '#b9b9c2' }}>{st.card[0]} · {st.card[2]}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 54, color: '#ff5a52', marginTop: 10 }}>✕ {st.canceled}</div>
    </div>));
  // Owen's text (also voiced and captioned)
  const sms = st.sms[n];
  if (sms) {
    const lines = tlOf(p).lines as { text: string; s: number; e: number; shot: number }[];
    const norm = (x: string) => x.replace(/[^a-z]/gi, '').toLowerCase();
    const l = lines.find((x) => norm(x.text) === norm(sms[1]));
    if (l) { const a = l.s - 0.2, b = (shotSpan(p, l.shot) ?? [0, l.e + 2])[1]; const o = fade(a, b);
      if (o > 0) els.push(<Bubble key="sms" from={sms[0]} text={sms[1]} o={o} rise={up(a)} />); }
  }
  return <>{els}</>;
};

const EndCard: React.FC<{ p: LfProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [endOf(p), endOf(p) + 0.8], [0, 1], clamp);
  if (o <= 0) return null;
  const last = p.num === 10;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.78 * o})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: o, padding: '0 60px' }}>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 40, letterSpacing: 12, color: YEL }}>{last ? S(p).name : `${S(p).next} · EPISODE ${p.num + 1}`}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: last ? 120 : 92, lineHeight: 1.1, color: PALE, marginTop: 24 }}>{last ? S(p).end : S(p).titles[p.num + 1]}</div>
        <div style={{ fontFamily: SANS, fontSize: 38, color: '#d6d2c8', marginTop: 50 }}>{last ? S(p).followLast : S(p).follow}</div>
      </div>
    </AbsoluteFill>
  );
};

export const LostEpisode: React.FC<LfProps> = (p) => {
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
export const lfTotal = (k: string) => TL[k]?.total as number | undefined;
export const lfKeys = () => Object.keys(TL);
