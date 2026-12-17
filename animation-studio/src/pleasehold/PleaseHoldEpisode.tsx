import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { TL } from './timelines';

// Please Hold for the Next Caller, Season 1 (Kisses & Crimes original): one episode, 1080x1920. Audio is mixed afterwards.
// Same rules as Carmilla: title on screen over the opening shot (not read aloud), captions for spoken lines only, small text
// (the broadcast note, the complaint email, the payment record, the clock and phone times) lettered here, one slow push/pull per picture.
const W = 1280, H = 1920; // 1024x1536 frames scaled to cover 1080x1920
const SANS = '"Segoe UI", Helvetica, Arial, sans-serif';
const MONO = 'Consolas, "Courier New", monospace';
const AMBER = '#e8a33c';
const RED = '#d6453d';
const PALE = '#f1ece4';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type PhProps = { num: number; ver?: 'id' };
const STR = {
  en: { titles: ['', 'THE SECOND CALLER', 'DURING THE BREAK', 'THE FAREWELL', 'WHO BROUGHT IT IN?', 'THE DOOR ACROSS THE HALL', 'WHY HE NEEDED HER DEAD', 'OPEN THE BOOTH', 'SAY WHAT YOU DID', 'THE LIVE MIC', 'MY NAME IS NORA'],
    name: 'PLEASE HOLD', sub: 'FOR THE NEXT CALLER',
    who: { 'MAYA LIVE': 'ON AIR', 'MAYA OFF AIR': 'MIC OFF', 'NORA PHONE': 'LINE ONE', 'NORA CLIP': 'THE FAREWELL', 'NORA ARCHIVE': 'FUNDRAISER RECORDING', NORA: 'NORA', 'NORA LIVE': 'NORA · ON AIR', CAL: 'CAL', 'EVAN PHONE': 'LINE TWO · EVAN' } as Record<string, string>,
    next: 'NEXT', end: 'THE END', follow: "Follow so you don't miss it", followLast: 'Follow for Season 2',
    note: ['BROADCAST NOTE', 'Segment: Farewell, Nora', 'Supplied by: Evan (husband)', 'Audio clean-up: Cal'],
    mail: ['To: Emergency Fund Board', 'From: Nora', 'Sent: Tuesday, 9:14 AM', 'Subject: Emergency fund payments'],
    pay: ['PAYMENT RECORD', 'Emergency relief fund', 'Recipient:', 'EVAN ROSS RENOVATIONS LLC'],
    clock: ['CLOCK 2:10', 'PHONE 2:13'] },
  id: { titles: ['', 'PENELEPON KEDUA', 'SAAT JEDA', 'PERPISAHAN', 'SIAPA YANG MEMBAWANYA?', 'PINTU DI SEBERANG LORONG', 'KENAPA DIA BUTUH ISTRINYA MATI', 'BUKA BILIKNYA', 'KATAKAN APA YANG KAMU LAKUKAN', 'MIKROFON SIARAN', 'NAMAKU NORA'],
    name: 'MOHON TUNGGU', sub: 'UNTUK PENELEPON BERIKUTNYA',
    who: { 'MAYA LIVE': 'SIARAN', 'MAYA OFF AIR': 'MIK MATI', 'NORA PHONE': 'SALURAN SATU', 'NORA CLIP': 'PERPISAHAN', 'NORA ARCHIVE': 'REKAMAN PENGGALANGAN DANA', NORA: 'NORA', 'NORA LIVE': 'NORA · SIARAN', CAL: 'CAL', 'EVAN PHONE': 'SALURAN DUA · EVAN' } as Record<string, string>,
    next: 'BERIKUTNYA', end: 'TAMAT', follow: 'Ikuti biar nggak ketinggalan', followLast: 'Ikuti untuk Season 2',
    note: ['CATATAN SIARAN', 'Segmen: Perpisahan, Nora', 'Dibawa oleh: Evan (suami)', 'Perbaikan audio: Cal'],
    mail: ['Kepada: Dewan Dana Darurat', 'Dari: Nora', 'Dikirim: Selasa, 09.14', 'Perihal: Pembayaran dana darurat'],
    pay: ['CATATAN PEMBAYARAN', 'Dana bantuan darurat', 'Penerima:', 'EVAN ROSS RENOVATIONS LLC'],
    clock: ['JAM 2.10', 'PONSEL 2.13'] },
};
const S = (p: PhProps) => STR[p.ver ?? 'en'];
const tlOf = (p: PhProps) => TL[p.ver ? `${p.ver}-${p.num}` : String(p.num)];
const endOf = (p: PhProps) => tlOf(p).endAt as number;
const shotSpan = (p: PhProps, n: number): [number, number] | null => {
  const tl = tlOf(p); const i = tl.shots.findIndex((s: { n: number }) => s.n === n);
  if (i < 0) return null;
  return [tl.shots[i].start as number, (tl.shots[i + 1]?.start ?? tl.total) as number];
};

const Shot: React.FC<{ p: PhProps; i: number; t: number }> = ({ p, i, t }) => {
  const tl = tlOf(p);
  const sh = tl.shots[i], n = sh.n as number;
  const a = sh.start as number, b = i + 1 < tl.shots.length ? (tl.shots[i + 1].start as number) : tl.total;
  const inward = n % 2 === 1;
  const q = interpolate(t, [a - 0.35, b + 0.35], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const s = inward ? 1.03 + 0.07 * q : 1.10 - 0.07 * q;
  const drift = (n % 3) - 1;
  const ox = 0.5 + drift * 0.06 * q, oy = 0.35;
  const fadeIn = i === 0 ? 1 : interpolate(t, [a - 0.45, a], [0, 1], clamp);
  const img = `pleasehold/ep${String(p.num).padStart(2, '0')}/shot${String(n).padStart(2, '0')}.png`;
  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -100, top: 0, width: W, height: H, transformOrigin: `${ox * W}px ${oy * H}px`, transform: `scale(${s})` }}>
        <Img src={staticFile(img)} style={{ width: W, height: H }} />
      </div>
    </AbsoluteFill>
  );
};

type Cap = { text: string; s: number; e: number; who: string };
const capsFor = (p: PhProps): Cap[] => {
  const out: Cap[] = [];
  for (const l of tlOf(p).lines as { text: string; s: number; e: number; who: string }[]) {
    const chunks: string[] = []; let cur = '';
    for (const w of l.text.split(' ')) {
      if (cur && (cur + ' ' + w).length > 24) { chunks.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
      if (/[.?!,]["”]?$/.test(w) && cur.length > 12) { chunks.push(cur); cur = ''; }
    }
    if (cur) chunks.push(cur);
    const total = chunks.reduce((k, c) => k + c.length, 0);
    let t0 = l.s;
    for (const c of chunks) { const d = (l.e - l.s) * c.length / total; out.push({ text: c, s: t0, e: t0 + d, who: l.who }); t0 += d; }
  }
  return out;
};
const colOf = (who: string) => who.startsWith('NORA') ? '#9fd8ea' : who === 'CAL' ? '#cfd6df' : who.startsWith('EVAN') ? '#f0a7a0' : who === 'MAYA LIVE' ? '#ffd28a' : '#ffffff';

const Captions: React.FC<{ p: PhProps; caps: Cap[]; t: number }> = ({ p, caps, t }) => {
  if (t > endOf(p) + 0.3) return null;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1500, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.who !== 'MAYA' && <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: colOf(c.who), opacity: 0.92, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{S(p).who[c.who] ?? c.who}</div>}
      <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: colOf(c.who), WebkitTextStroke: '9px #05070c', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
    </div>
  );
};

const Badge: React.FC<{ p: PhProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [3.4, 3.9, endOf(p) - 0.2, endOf(p) + 0.4], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 56, top: 110, padding: '12px 22px', opacity: o, background: 'rgba(6,8,12,0.82)', borderLeft: `8px solid ${RED}` }}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 24, letterSpacing: 6, color: AMBER }}>{S(p).name}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 50, color: PALE, letterSpacing: 2 }}>EPISODE {p.num}</div>
    </div>
  );
};

const Title: React.FC<{ p: PhProps; t: number }> = ({ p, t }) => {
  const a = 0.15, b = 3.8;
  const o = interpolate(t, [a, a + 0.4, b - 0.5, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  const st = S(p);
  const blink = Math.floor(t * 2.2) % 2 === 0 ? 1 : 0.35;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 300, padding: '30px 40px 34px', textAlign: 'center', opacity: o, background: 'linear-gradient(rgba(6,8,12,0), rgba(6,8,12,0.86) 20%, rgba(6,8,12,0.86) 80%, rgba(6,8,12,0))' }}>
      <div style={{ display: 'inline-block', fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: 8, color: '#fff', background: RED, padding: '6px 18px', opacity: blink, boxShadow: `0 0 24px ${RED}` }}>ON AIR</div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 122, letterSpacing: 6, color: PALE, lineHeight: 1.05, marginTop: 18, textShadow: `0 0 30px ${AMBER}88, 0 4px 14px #000` }}>{st.name}</div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, letterSpacing: 8, color: AMBER, marginTop: 8, textShadow: '0 3px 10px #000' }}>{st.sub} · S1</div>
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: st.titles[p.num].length > 20 ? 32 : 40, letterSpacing: 5, color: '#9fd8ea', marginTop: 22, textShadow: '0 3px 10px #000' }}>EPISODE {p.num} · {st.titles[p.num]}</div>
    </div>
  );
};

// documents lettered in the edit
const Paper: React.FC<{ rows: string[]; hl?: number; mono?: boolean }> = ({ rows, hl, mono }) => (
  <div style={{ width: 760, padding: '36px 44px', boxSizing: 'border-box', background: '#f2efe8', boxShadow: '0 16px 40px rgba(0,0,0,0.75)', border: '1px solid #b9b2a2' }}>
    {rows.map((r, i) => (
      <div key={i} style={{ fontFamily: mono ? MONO : SANS, fontWeight: i === 0 ? 800 : 500, fontSize: i === 0 ? 40 : 38, letterSpacing: i === 0 ? 3 : 0, color: '#1b1d22', lineHeight: 1.5,
        background: hl === i ? '#ffd36e' : 'transparent', padding: hl === i ? '0 8px' : 0 }}>{r}</div>
    ))}
  </div>
);
const Screen: React.FC<{ rows: string[]; hl?: number }> = ({ rows, hl }) => (
  <div style={{ width: 760, padding: '34px 40px', boxSizing: 'border-box', background: 'rgba(14,20,30,0.94)', border: '2px solid #3d5470', borderRadius: 26, boxShadow: '0 16px 40px rgba(0,0,0,0.75)' }}>
    {rows.map((r, i) => (
      <div key={i} style={{ fontFamily: SANS, fontWeight: i === 0 || i === hl ? 800 : 500, fontSize: 38, color: i === hl ? '#1b1d22' : '#dfe7f1', lineHeight: 1.55,
        background: i === hl ? AMBER : 'transparent', padding: i === hl ? '0 10px' : 0, borderRadius: 6 }}>{r}</div>
    ))}
  </div>
);
const Chip: React.FC<{ text: string; col: string }> = ({ text, col }) => (
  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 52, color: col, background: 'rgba(6,8,12,0.85)', padding: '10px 26px', border: `2px solid ${col}`, borderRadius: 12 }}>{text}</div>
);

const Inserts: React.FC<{ p: PhProps; t: number }> = ({ p, t }) => {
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
  const st = S(p);
  const box = (top: number, el: React.ReactNode) => (o: number, a: number) => (
    <div style={{ position: 'absolute', left: 0, right: 0, top, display: 'flex', justifyContent: 'center', opacity: o, transform: `translateY(${up(a)}px)` }}>{el}</div>);
  if (n === 2) at(3, 0.3, 'clock', box(1080, <div style={{ display: 'flex', gap: 30 }}><Chip text={st.clock[0]} col={AMBER} /><Chip text={st.clock[1]} col="#9fd8ea" /></div>));
  if (n === 4) at(2, 0.3, 'note', box(820, <Paper rows={st.note} hl={2} mono />));
  if (n === 6) {
    at(3, 0.6, 'mail', box(800, <Screen rows={st.mail} hl={2} />));
    at(4, 0.4, 'pay', box(820, <Paper rows={st.pay} hl={3} mono />));
    at(5, 0.0, 'pay2', box(820, <Paper rows={st.pay} hl={3} mono />));
  }
  return <>{els}</>;
};

const EndCard: React.FC<{ p: PhProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [endOf(p), endOf(p) + 0.8], [0, 1], clamp);
  if (o <= 0) return null;
  const last = p.num === 10;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.8 * o})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: o, padding: '0 60px' }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: 12, color: AMBER }}>{last ? S(p).name : `${S(p).next} · EPISODE ${p.num + 1}`}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: last ? 120 : 84, lineHeight: 1.1, color: PALE, marginTop: 24 }}>{last ? S(p).end : S(p).titles[p.num + 1]}</div>
        <div style={{ fontFamily: SANS, fontSize: 38, color: '#d6d0c6', marginTop: 50 }}>{last ? S(p).followLast : S(p).follow}</div>
      </div>
    </AbsoluteFill>
  );
};

export const PleaseHoldEpisode: React.FC<PhProps> = (p) => {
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
export const phTotal = (k: string) => TL[k]?.total as number | undefined;
export const phKeys = () => Object.keys(TL);
