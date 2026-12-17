import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { TL } from './timelines';

// The Witness Table (Kisses & Crimes, the user's original story): one episode, 1080x1920. Audio is mixed afterwards.
// Same layout as The Blue Lunchbox: title over the opening shot (not read aloud), captions for spoken lines only,
// one slow push/pull per picture. Texts, the exhibit, the thread and the dates are lettered here (cards in timelines.ts).
const W = 1280, H = 1920; // 2:3 frames scaled to cover 1080x1920
const SANS = '"Segoe UI", Helvetica, Arial, sans-serif';
const AMBER = '#d9a441';
const NAVY = '#6d8fc9';
const PALE = '#f3efe6';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type WtProps = { num: number; lang?: 'en' | 'id' };
const TITLES = ['', 'A STRANGER UNDER OATH', 'TWO CHIPPED MUGS', 'THE SENTENCE THEY KEPT', 'ONLY TRYING TO HELP', 'THE WHOLE THREAD', 'WHO SENT IT?', 'I KNEW HER', 'BEFORE THE LOCKS', 'THE SPARE KEY', 'A CLEAN MUG'];
const NAME = 'THE WITNESS TABLE';
// Indonesian dub "Meja Saksi" (2026-12-08). English renders exactly as before.
const TITLES_ID = ['', 'ORANG ASING DI BAWAH SUMPAH', 'DUA MUG GOMPAL', 'KALIMAT YANG MEREKA PILIH', 'CUMA MAU MEMBANTU', 'SELURUH PERCAKAPAN', 'SIAPA YANG MENGIRIMNYA?', 'AKU KENAL DIA', 'SEBELUM KUNCINYA DIGANTI', 'KUNCI CADANGAN', 'MUG YANG BERSIH'];
const ID = (p: WtProps) => p.lang === 'id';
const titlesOf = (p: WtProps) => (ID(p) ? TITLES_ID : TITLES);
const nameOf = (p: WtProps) => (ID(p) ? 'MEJA SAKSI' : NAME);
const WHO_ID: Record<string, string> = { JUNE: 'JUNE', GRANT: 'GRANT', LAWYER: 'PENGACARA' };
const WHO: Record<string, string> = { JUNE: 'JUNE', GRANT: 'GRANT', LAWYER: 'LAWYER' };
const WHO_COL: Record<string, string> = { NIA: '#ffffff', JUNE: '#a9c4ff', GRANT: '#cfcfcf', LAWYER: '#f0d39a' };
const tlOf = (p: WtProps) => TL[ID(p) ? `id-${p.num}` : String(p.num)];
const endOf = (p: WtProps) => tlOf(p).endAt as number;

const Shot: React.FC<{ p: WtProps; i: number; t: number }> = ({ p, i, t }) => {
  const tl = tlOf(p);
  const sh = tl.shots[i], n = sh.n as number;
  const a = sh.start as number, b = i + 1 < tl.shots.length ? (tl.shots[i + 1].start as number) : tl.total;
  const inward = n % 2 === 1;
  const q = interpolate(t, [a - 0.35, b + 0.35], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const s = inward ? 1.03 + 0.07 * q : 1.10 - 0.07 * q;
  const drift = (n % 3) - 1;
  const ox = 0.5 + drift * 0.06 * q, oy = 0.35;
  const fadeIn = i === 0 ? 1 : interpolate(t, [a - 0.35, a], [0, 1], clamp);
  const img = `witness/ep${String(p.num).padStart(2, '0')}/shot${String(n).padStart(2, '0')}.png`;
  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -100, top: 0, width: W, height: H, transformOrigin: `${ox * W}px ${oy * H}px`, transform: `scale(${s})` }}>
        <Img src={staticFile(img)} style={{ width: W, height: H }} />
      </div>
    </AbsoluteFill>
  );
};

type Cap = { text: string; s: number; e: number; who: string };
const capsFor = (p: WtProps): Cap[] => {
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

const Captions: React.FC<{ p: WtProps; caps: Cap[]; t: number }> = ({ p, caps, t }) => {
  if (t > endOf(p) + 0.3) return null;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1500, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.who !== 'NIA' && <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, letterSpacing: 6, color: WHO_COL[c.who] ?? '#fff', opacity: 0.9, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{(ID(p) ? WHO_ID : WHO)[c.who] ?? c.who}</div>}
      <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '9px #06080d', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
    </div>
  );
};

const Badge: React.FC<{ p: WtProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [3.4, 3.9, endOf(p) - 0.2, endOf(p) + 0.4], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 56, top: 110, padding: '12px 22px', opacity: o, background: 'rgba(6,8,13,0.82)', borderLeft: `8px solid ${AMBER}` }}>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: 5, color: AMBER }}>{nameOf(p)}</div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 50, color: PALE, letterSpacing: 2 }}>EPISODE {p.num}</div>
    </div>
  );
};

const Title: React.FC<{ p: WtProps; t: number }> = ({ p, t }) => {
  const a = 0.15, b = 3.8;
  const o = interpolate(t, [a, a + 0.4, b - 0.5, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: ID(p) ? 1010 : 250, padding: '26px 40px 30px', textAlign: 'center', opacity: o, background: 'linear-gradient(rgba(6,8,13,0), rgba(6,8,13,0.82) 20%, rgba(6,8,13,0.82) 80%, rgba(6,8,13,0))' }}>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 38, letterSpacing: 14, color: AMBER, textShadow: '0 3px 10px #000' }}>{ID(p) ? '' : 'THE'}</div>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 112, letterSpacing: 4, color: PALE, lineHeight: 1.0, textShadow: `0 0 30px ${AMBER}88, 0 4px 14px #000` }}>{ID(p) ? <>MEJA<br />SAKSI</> : <>WITNESS<br />TABLE</>}</div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: titlesOf(p)[p.num].length > 20 ? 34 : 40, letterSpacing: 5, color: NAVY, marginTop: 18, textShadow: '0 3px 10px #000' }}>EPISODE {p.num} · {titlesOf(p)[p.num]}</div>
    </div>
  );
};

type Card = { kind: string; a: number; b: number; side?: string; who?: string; time?: string; body?: string; head?: string; lines?: string[]; hi?: number[]; rows?: string[][]; to?: string; lowered?: boolean };

const CardView: React.FC<{ c: Card; t: number }> = ({ c, t }) => {
  const o = interpolate(t, [c.a, c.a + 0.4, c.b - 0.35, c.b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  const rise = interpolate(t, [c.a, c.a + 0.5], [30, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const box: React.CSSProperties = { position: 'absolute', left: 150, width: 780, opacity: o, transform: `translateY(${rise}px)`, boxShadow: '0 16px 44px rgba(0,0,0,0.65)', fontFamily: SANS };
  if (c.kind === 'text') {
    const out = c.side === 'out';
    return (
      <div style={{ ...box, top: c.to ? 1020 : (c.lowered ? 1020 : 640), background: 'rgba(16,18,24,0.94)', borderRadius: 40, padding: '34px 34px 40px', border: '2px solid #2c3140' }}>
        <div style={{ textAlign: 'center', color: '#9aa3b5', fontSize: 26, marginBottom: 6 }}>{out ? `${c.to ?? 'To:'} June` : 'June'}</div>
        <div style={{ textAlign: 'center', color: '#6f7788', fontSize: 22, marginBottom: 24 }}>{c.time}</div>
        <div style={{ display: 'flex', justifyContent: out ? 'flex-end' : 'flex-start' }}>
          <div style={{ maxWidth: 600, padding: '22px 30px', borderRadius: 34, fontSize: 46, lineHeight: 1.25, fontWeight: 500, color: out ? '#fff' : '#111', background: out ? '#2f6fe4' : '#e6e6ea' }}>{c.body}</div>
        </div>
      </div>
    );
  }
  if (c.kind === 'thread') {
    return (
      <div style={{ ...box, top: 600, background: '#f7f5ef', padding: '40px 40px 46px', color: '#222' }}>
        <div style={{ fontWeight: 700, fontSize: 26, letterSpacing: 4, color: '#777', marginBottom: 20 }}>{c.head ?? 'MESSAGES · NIA → JUNE · MAR 2'}</div>
        {(c.rows ?? []).map((r, k) => (
          <div key={k} style={{ display: 'flex', gap: 24, alignItems: 'baseline', padding: '16px 0', borderTop: k ? '2px dashed #bbb' : undefined, background: k === 1 ? 'rgba(217,164,65,0.28)' : undefined }}>
            <div style={{ fontFamily: '"Consolas", monospace', fontSize: 32, color: '#555', minWidth: 150 }}>{r[0]}</div>
            <div style={{ fontSize: 42, lineHeight: 1.25, fontWeight: 600 }}>{r[1]}</div>
          </div>
        ))}
      </div>
    );
  }
  if (c.kind === 'dates') {
    return (
      <div style={{ ...box, top: 640, background: 'rgba(10,12,18,0.92)', padding: '36px 40px', borderLeft: `10px solid ${AMBER}` }}>
        {(c.rows ?? []).map((r, k) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '18px 0', borderTop: k ? '2px solid #2a2f3b' : undefined, opacity: interpolate(t, [c.a + 0.5 * k, c.a + 0.5 * k + 0.4], [0, 1], clamp) }}>
            <div style={{ fontSize: 32, letterSpacing: 3, color: '#b9c0cf', fontWeight: 600 }}>{r[0]}</div>
            <div style={{ fontSize: 44, color: PALE, fontWeight: 800 }}>{r[1]}</div>
          </div>
        ))}
      </div>
    );
  }
  // doc
  return (
    <div style={{ ...box, top: 720, background: '#f7f5ef', padding: '36px 44px 44px', color: '#222', transform: `translateY(${rise}px) rotate(-1deg)` }}>
      <div style={{ fontWeight: 800, fontSize: 28, letterSpacing: 4, color: '#8a1f1f', borderBottom: '3px solid #8a1f1f', paddingBottom: 10, marginBottom: 18 }}>{c.head}</div>
      {(c.lines ?? []).map((l, k) => (
        <div key={k} style={{ fontFamily: '"Georgia", serif', fontSize: 44, lineHeight: 1.35 }}><span style={{ background: c.hi?.includes(k) ? 'rgba(255,214,64,0.55)' : undefined, padding: '0 6px' }}>{l}</span></div>
      ))}
    </div>
  );
};

const EndCard: React.FC<{ p: WtProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [endOf(p), endOf(p) + 0.8], [0, 1], clamp);
  if (o <= 0) return null;
  const last = p.num === 10;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.78 * o})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: o, padding: '0 60px' }}>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 40, letterSpacing: 12, color: AMBER }}>{last ? nameOf(p) : `${ID(p) ? 'BERIKUTNYA' : 'NEXT'} · EPISODE ${p.num + 1}`}</div>
        <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: last ? 120 : 92, lineHeight: 1.1, color: PALE, marginTop: 24 }}>{last ? (ID(p) ? 'TAMAT' : 'THE END') : titlesOf(p)[p.num + 1]}</div>
        <div style={{ fontFamily: SANS, fontSize: 38, color: '#d6d2c8', marginTop: 50 }}>{ID(p) ? (last ? 'Ikuti untuk cerita Kisses & Crimes berikutnya' : 'Ikuti agar tidak ketinggalan') : (last ? 'Follow for the next Kisses & Crimes story' : "Follow so you don't miss it")}</div>
      </div>
    </AbsoluteFill>
  );
};

export const WitnessEpisode: React.FC<WtProps> = (p) => {
  const tl = tlOf(p);
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const caps = React.useMemo(() => capsFor(p), [p.num]);
  let idx = tl.shots.length - 1;
  for (let i = 0; i < tl.shots.length; i++) if (t >= tl.shots[i].start) idx = i;
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {idx > 0 && <Shot p={p} i={idx - 1} t={t} />}
      <Shot p={p} i={idx} t={t} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)' }} />
      {(tl.cards as Card[]).map((c, k) => <CardView key={k} c={c} t={t} />)}
      <Title p={p} t={t} />
      <Badge p={p} t={t} />
      <Captions p={p} caps={caps} t={t} />
      <EndCard p={p} t={t} />
    </AbsoluteFill>
  );
};
export const wtTotal = (k: string) => TL[k]?.total as number | undefined;
export const wtKeys = (lang: 'en' | 'id' = 'en') => Object.keys(TL).filter((k) => (lang === 'id') === k.startsWith('id-')).map((k) => k.replace('id-', ''));
