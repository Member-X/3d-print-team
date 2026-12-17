import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { TL } from './timelines';

// The Blue Lunchbox (Kisses & Crimes, the user's original story): one episode, 1080x1920. Audio is mixed afterwards.
// From the user's handoff: title on screen over the opening shot (not read aloud), captions for spoken lines only,
// the receipt (Ep 1) and the note (Ep 2) lettered in post, one slow push/pull per picture.
const W = 1280, H = 1920; // 1024x1536 frames scaled to cover 1080x1920
const SANS = '"Segoe UI", Helvetica, Arial, sans-serif';
const COBALT = '#4a6fd8';
const RUST = '#d9824c';
const PALE = '#f3efe6';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type BlProps = { num: number; ver?: 'id' };
// All on-screen words per language. 'id' = Indonesian dub (Kotak Bekal Biru), same frames.
const STR = {
  en: { titles: ['', "YESTERDAY'S RECEIPT", 'UNDER THE TRAY', 'THE MAN WHO DROWNED', 'KEEP THE CAMERA ROLLING', 'TWO SNACKS', 'THE MAN WHO CAME BACK', 'THE EMPTY DRAWER', 'RETURN TO SENDER', 'TELL HER YOURSELF', 'WHAT FRANK DID'], small: 'THE', big: ['BLUE', 'LUNCHBOX'], name: 'THE BLUE LUNCHBOX',
    who: { ELI: 'ELI', RAY: 'RAY', INTERVIEWER: 'INTERVIEWER', TESSA: 'TESSA' } as Record<string, string>, next: 'NEXT', end: 'THE END', follow: "Follow so you don't miss it", followLast: 'Follow for the next Kisses & Crimes story',
    rc: ["RAY'S BAIT & TACKLE", 'OLD RAMP RD', 'DATE', 'YESTERDAY 4:12 PM', 'SALT&VINEGAR CHIPS', 'CHERRY CHEW', 'TOTAL', 'CASH · THANK YOU'], note: ['Old ramp.', "Six o'clock.", 'Bring the box.'],
    cards: { 7: { shot: 7, at: 53.8, lines: ['Cash short.', 'Go over it with', 'Ray tomorrow.'] }, 8: { shot: 6, at: 43.4, lines: ['Come home and', 'I tell them you and', 'Mara started it.'] }, 10: { shot: 8, at: 63.8, lines: ['Tomorrow.', "Six o'clock."] } } as Record<number, { shot: number; at: number; lines: string[] }> },
  id: { titles: ['', 'STRUK KEMARIN', 'DI BAWAH NAMPAN', 'PRIA YANG TENGGELAM', 'JANGAN MATIKAN KAMERA', 'DUA CAMILAN', 'PRIA YANG KEMBALI', 'LACI YANG KOSONG', 'KEMBALI KE PENGIRIM', 'KATAKAN SENDIRI PADANYA', 'APA YANG DILAKUKAN FRANK'], small: '', big: ['KOTAK BEKAL', 'BIRU'], name: 'KOTAK BEKAL BIRU',
    who: { ELI: 'ELI', RAY: 'AYAH', INTERVIEWER: 'PEWAWANCARA', TESSA: 'TESSA' } as Record<string, string>, next: 'BERIKUTNYA', end: 'TAMAT', follow: 'Ikuti biar nggak ketinggalan', followLast: 'Ikuti untuk kisah Kisses & Crimes berikutnya',
    rc: ['TOKO UMPAN RAY', 'JL. DERMAGA LAMA', 'TGL:', 'KEMARIN · JAM 16.12', 'KERIPIK GARAM & CUKA', 'PERMEN KUNYAH CERI', 'TOTAL', 'TUNAI · TERIMA KASIH'], note: ['Dermaga lama.', 'Jam enam.', 'Bawa kotaknya.'], cards: { 7: { shot: 7, at: 71.4, lines: ['Kas kurang.', 'Bahas sama Ray', 'besok.'] }, 8: { shot: 6, at: 56.6, lines: ['Kalau kau pulang,', 'kubilang ke mereka', 'kau dan Mara yang', 'menyulut kebakaran itu.'] }, 10: { shot: 8, at: 82.9, lines: ['Besok.', 'Jam enam.'] } } as Record<number, { shot: number; at: number; lines: string[] }> },
};
const S = (p: BlProps) => STR[p.ver ?? 'en'];
const tlOf = (p: BlProps) => TL[p.ver ? `${p.ver}-${p.num}` : String(p.num)];
const endOf = (p: BlProps) => tlOf(p).endAt as number;

const Shot: React.FC<{ p: BlProps; i: number; t: number }> = ({ p, i, t }) => {
  const tl = tlOf(p);
  const sh = tl.shots[i], n = sh.n as number;
  const a = sh.start as number, b = i + 1 < tl.shots.length ? (tl.shots[i + 1].start as number) : tl.total;
  const inward = n % 2 === 1;
  const q = interpolate(t, [a - 0.35, b + 0.35], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const s = inward ? 1.03 + 0.07 * q : 1.10 - 0.07 * q;
  const drift = (n % 3) - 1;
  const ox = 0.5 + drift * 0.06 * q, oy = 0.35;
  const fadeIn = i === 0 ? 1 : interpolate(t, [a - 0.35, a], [0, 1], clamp);
  const img = `bluelunchbox/ep${String(p.num).padStart(2, '0')}/shot${String(n).padStart(2, '0')}.png`;
  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -100, top: 0, width: W, height: H, transformOrigin: `${ox * W}px ${oy * H}px`, transform: `scale(${s})` }}>
        <Img src={staticFile(img)} style={{ width: W, height: H }} />
      </div>
    </AbsoluteFill>
  );
};

type Cap = { text: string; s: number; e: number; who: string };
const capsFor = (p: BlProps): Cap[] => {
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
const WHO_COL: Record<string, string> = { MARA: '#ffffff', ELI: '#a9c4ff', RAY: '#e8c38f', INTERVIEWER: '#cfcfcf' };

const Captions: React.FC<{ p: BlProps; caps: Cap[]; t: number }> = ({ p, caps, t }) => {
  if (t > endOf(p) + 0.3) return null;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1500, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.who !== 'MARA' && <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, letterSpacing: 6, color: WHO_COL[c.who] ?? '#fff', opacity: 0.9, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{S(p).who[c.who] ?? c.who}</div>}
      <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '9px #06080d', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
    </div>
  );
};

const Badge: React.FC<{ p: BlProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [3.4, 3.9, endOf(p) - 0.2, endOf(p) + 0.4], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 56, top: 110, padding: '12px 22px', opacity: o, background: 'rgba(6,8,13,0.82)', borderLeft: `8px solid ${COBALT}` }}>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: 5, color: COBALT }}>{S(p).name}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 50, color: PALE, letterSpacing: 2 }}>EPISODE {p.num}</div>
    </div>
  );
};

const Title: React.FC<{ p: BlProps; t: number }> = ({ p, t }) => {
  const a = 0.15, b = 3.8;
  const o = interpolate(t, [a, a + 0.4, b - 0.5, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 300, padding: '26px 40px 30px', textAlign: 'center', opacity: o, background: 'linear-gradient(rgba(6,8,13,0), rgba(6,8,13,0.82) 20%, rgba(6,8,13,0.82) 80%, rgba(6,8,13,0))' }}>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 38, letterSpacing: 14, color: RUST, textShadow: '0 3px 10px #000' }}>{S(p).small}</div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: p.ver === 'id' ? 104 : 112, letterSpacing: 4, color: PALE, lineHeight: 1.0, textShadow: `0 0 30px ${COBALT}aa, 0 4px 14px #000` }}>{S(p).big[0]}<br />{S(p).big[1]}</div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: S(p).titles[p.num].length > 20 ? 34 : 40, letterSpacing: 5, color: COBALT, marginTop: 18, textShadow: '0 3px 10px #000' }}>EPISODE {p.num} · {S(p).titles[p.num]}</div>
    </div>
  );
};

// Story text the viewer must read (handoff): the receipt in Ep 1 SHOT 04 and the note in Ep 2 SHOT 02.
const Insert: React.FC<{ p: BlProps; t: number }> = ({ p, t }) => {
  const tl = tlOf(p);
  const card = S(p).cards[p.num];
  const shotN = p.num === 1 ? 4 : p.num === 2 ? 2 : card ? card.shot : 0;
  const i = tl.shots.findIndex((s: { n: number }) => s.n === shotN);
  if (i < 0) return null;
  const a = tl.shots[i].start as number, b = tl.shots[i + 1]?.start ?? tl.total;
  const end = p.num === 2 ? Math.min(b, a + 3.4) : b; // the note holds, then we cut to Mara at the door
  const a0 = card ? card.at - 0.2 : a; // eps 6-10: the card appears as the line is read
  const o = interpolate(t, [a0 + 0.2, a0 + 0.6, end - 0.35, end], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  const rise = interpolate(t, [a0 + 0.2, a0 + 0.7], [30, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (p.num === 1) {
    const mono = '"Consolas", "Courier New", monospace'; const rc = S(p).rc;
    return (
      <div style={{ position: 'absolute', left: 285, top: 515, width: 510, minHeight: 940, boxSizing: 'border-box', opacity: o, transform: `translateY(${rise}px) rotate(-1.5deg)`, background: '#f7f5ef', boxShadow: '0 14px 40px rgba(0,0,0,0.6)', padding: '40px 36px 50px', fontFamily: mono, color: '#2b2b2b', fontSize: 30, lineHeight: 1.45 }}>
        <div style={{ textAlign: 'center', fontWeight: 700, fontSize: 34 }}>{rc[0]}</div>
        <div style={{ textAlign: 'center', fontSize: 24, marginBottom: 22 }}>{rc[1]}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(217,130,76,0.22)' }}><span>{rc[2]}</span><span>{rc[3]}</span></div>
        <div style={{ borderTop: '3px dashed #999', margin: '16px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>{rc[4]}</span><span>1.49</span></div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>{rc[5]}</span><span>0.25</span></div>
        <div style={{ borderTop: '3px dashed #999', margin: '16px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}><span>{rc[6]}</span><span>1.74</span></div>
        <div style={{ textAlign: 'center', fontSize: 22, marginTop: 20 }}>{rc[7]}</div>
      </div>
    );
  }
  return (
    <div style={{ position: 'absolute', left: 220, top: 880, width: 640, opacity: o, transform: `translateY(${rise}px) rotate(2deg)`, background: '#fbf6e8', boxShadow: '0 14px 40px rgba(0,0,0,0.6)', padding: '60px 50px', fontFamily: '"Segoe Print", "Bradley Hand", cursive', color: '#1f2a4d', fontSize: 64, lineHeight: 1.35, backgroundImage: 'repeating-linear-gradient(transparent, transparent 84px, rgba(74,111,216,0.25) 86px)' }}>
      {(card ? card.lines : S(p).note).map((l, k) => <div key={k} style={card && card.lines.some((x) => x.length > 15) ? { fontSize: 52 } : undefined}>{l}</div>)}
    </div>
  );
};

const EndCard: React.FC<{ p: BlProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [endOf(p), endOf(p) + 0.8], [0, 1], clamp);
  if (o <= 0) return null;
  const last = p.num === 10;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.78 * o})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: o, padding: '0 60px' }}>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 40, letterSpacing: 12, color: COBALT }}>{last ? S(p).name : `${S(p).next} · EPISODE ${p.num + 1}`}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: last ? 120 : 92, lineHeight: 1.1, color: PALE, marginTop: 24 }}>{last ? S(p).end : S(p).titles[p.num + 1]}</div>
        <div style={{ fontFamily: SANS, fontSize: 38, color: '#d6d2c8', marginTop: 50 }}>{last ? S(p).followLast : S(p).follow}</div>
      </div>
    </AbsoluteFill>
  );
};

export const BlueEpisode: React.FC<BlProps> = (p) => {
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
      <Insert p={p} t={t} />
      <Title p={p} t={t} />
      <Badge p={p} t={t} />
      <Captions p={p} caps={caps} t={t} />
      <EndCard p={p} t={t} />
    </AbsoluteFill>
  );
};
export const blTotal = (k: string) => TL[k]?.total as number | undefined;
export const blKeys = () => Object.keys(TL);
