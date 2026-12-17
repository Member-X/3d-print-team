import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { TL } from './timelines';

// East Lynne (Kisses & Crimes, story 2): one graphic-novel motion-comic episode (1080x1920). Audio is mixed afterwards.
// Same look as The Bottle Imp (badge, title band, captions, end card) without the price counter; the series device is
// the WHO KNOWS row (portrait circles that light when a character learns a secret), from Episode 3.
const W = 1280, H = 1920; // 1024x1536 frames scaled to cover 1080x1920
const SERIF = 'Georgia, "Times New Roman", serif';
const GOLD = '#e9c27a';
const ROSE = '#d9707a';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type ElNum = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
type Move = { s: [number, number]; o: [[number, number], [number, number]] };
type Who = { at: number; name: string; img: string; state: 'lit' | 'red' | 'dim' }[];
type Ep = { num: ElNum; title: string; next: string; moves?: Record<number, Move>; shake?: { shot: number; at: number }[]; who?: Who; endHeader?: string; endSub?: string };

export const EPISODES: Partial<Record<ElNum, Ep>> = {
  1: { num: 1, title: 'GUARDING THE DEAD', next: 'TWO SLAPS' },
  2: { num: 2, title: 'TWO SLAPS', next: 'NO TEA\nFOR THE BRIDE', shake: [{ shot: 5, at: 0 }] },
  3: { num: 3, title: 'NO TEA FOR THE BRIDE', next: 'STEP INTO\nHER SHOES', who: [{ at: 71.3, name: 'RICHARD', img: 'eastlynne/who/richard.png', state: 'lit' }] },
  4: { num: 4, title: 'STEP INTO HER SHOES', next: 'THE HIGH ROAD', who: [{ at: 0, name: 'RICHARD', img: 'eastlynne/who/richard.png', state: 'lit' }] },
  5: { num: 5, title: 'THE HIGH ROAD', next: 'THREE IN\nTHE MORNING', who: [{ at: 0, name: 'RICHARD', img: 'eastlynne/who/richard.png', state: 'lit' }, { at: 37.2, name: 'BARBARA', img: 'eastlynne/who/barbara.png', state: 'lit' }, { at: 37.6, name: 'CARLYLE', img: 'eastlynne/who/carlyle.png', state: 'lit' }] },
  6: { num: 6, title: 'THREE IN THE MORNING', next: 'REPORTED DEAD', who: [{ at: 0, name: 'RICHARD', img: 'eastlynne/who/richard.png', state: 'lit' }, { at: 0, name: 'BARBARA', img: 'eastlynne/who/barbara.png', state: 'lit' }, { at: 0, name: 'CARLYLE', img: 'eastlynne/who/carlyle.png', state: 'lit' }] },
  8: { num: 8, title: 'MADAME VINE', next: 'THORN', who: [{ at: 69.5, name: 'CORNY', img: 'eastlynne/who/corny.png', state: 'red' }, { at: 9999, name: 'JOYCE', img: 'eastlynne/who/joyce.png', state: 'dim' }, { at: 9999, name: 'CARLYLE', img: 'eastlynne/who/carlyle.png', state: 'dim' }] },
  9: { num: 9, title: 'THORN', next: 'UNTIL\nETERNITY', who: [{ at: 0, name: 'CORNY', img: 'eastlynne/who/corny.png', state: 'red' }, { at: 0, name: 'JOYCE', img: 'eastlynne/who/joyce.png', state: 'lit' }, { at: 9999, name: 'CARLYLE', img: 'eastlynne/who/carlyle.png', state: 'dim' }] },
  10: { num: 10, title: 'UNTIL ETERNITY', next: "THE MONKEY'S\nPAW", endHeader: 'THE END · NEXT STORY', endSub: 'Follow for the next Kisses & Crimes story', who: [{ at: 21.8, name: 'CORNY', img: 'eastlynne/who/corny.png', state: 'lit' }, { at: 0, name: 'JOYCE', img: 'eastlynne/who/joyce.png', state: 'lit' }, { at: 32.5, name: 'CARLYLE', img: 'eastlynne/who/carlyle.png', state: 'lit' }] },
  7: { num: 7, title: 'REPORTED DEAD', next: 'MADAME VINE', who: [{ at: 0, name: 'RICHARD', img: 'eastlynne/who/richard.png', state: 'lit' }, { at: 0, name: 'BARBARA', img: 'eastlynne/who/barbara.png', state: 'lit' }, { at: 0, name: 'CARLYLE', img: 'eastlynne/who/carlyle.png', state: 'lit' }] },
};

const tlOf = (ep: Ep) => (TL as any)[ep.num];
const endOf = (ep: Ep) => tlOf(ep).endAt as number;

// Default camera moves: alternate slow push-ins and pull-outs, drifting toward a different point each shot.
const autoMove = (n: number): Move => {
  const pts: [number, number][] = [[0.5, 0.4], [0.45, 0.55], [0.55, 0.35], [0.5, 0.6], [0.4, 0.45], [0.6, 0.5]];
  const p = pts[n % pts.length], q = pts[(n + 2) % pts.length];
  return n % 3 === 1 ? { s: [1.16, 1.0], o: [p, q] } : { s: [1.0, 1.14], o: [p, q] };
};

const Shot: React.FC<{ ep: Ep; i: number; t: number }> = ({ ep, i, t }) => {
  const tl = tlOf(ep);
  const sh = tl.shots[i], n = sh.n as number, m = ep.moves?.[n] ?? autoMove(n);
  const a = sh.start as number, b = i + 1 < tl.shots.length ? (tl.shots[i + 1].start as number) : tl.total;
  const p = interpolate(t, [a, b + 0.4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const s = m.s[0] + (m.s[1] - m.s[0]) * p;
  const ox = m.o[0][0] + (m.o[1][0] - m.o[0][0]) * p, oy = m.o[0][1] + (m.o[1][1] - m.o[0][1]) * p;
  const fadeIn = i === 0 ? 1 : interpolate(t, [a - 0.35, a], [0, 1], clamp);
  const sk = ep.shake?.find((x) => x.shot === n);
  const at = sk ? (sk.at || a + 0.6) : 0;
  const shake = sk ? Math.sin((t - at) * 60) * 16 * Math.max(0, 1 - Math.abs(t - at) / 0.45) * (t >= at ? 1 : 0) : 0;
  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -100 + shake, top: 0, width: W, height: H, transformOrigin: `${ox * W}px ${oy * H}px`, transform: `scale(${s})` }}>
        <Img src={staticFile(`eastlynne/ep${String(ep.num).padStart(2, '0')}/shot${String(n).padStart(2, '0')}.png`)} style={{ width: W, height: H }} />
      </div>
    </AbsoluteFill>
  );
};

type Cap = { text: string; s: number; e: number; who: string };
const capsFor = (ep: Ep): Cap[] => {
  const out: Cap[] = [];
  for (const l of tlOf(ep).lines as { text: string; s: number; e: number; who: string }[]) {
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
const WHO_COL: Record<string, string> = { NARRATOR: '#ffffff', ISABEL: '#f2b8c6', CARLYLE: '#a9c8ec', LEVISON: '#9fdcc0', 'LADY MOUNT SEVERN': '#cdb4f0', BARBARA: '#ffe08a', BAILIFF: '#c9c9c9', 'LORD VANE': '#bfe3ff', CORNY: '#e8b48a', RICHARD: '#d6e6a0', WILSON: '#f0c8a0', JOYCE: '#c8d8c0' };
const WHO_NAME: Record<string, string> = { 'LADY MOUNT SEVERN': 'LADY MOUNT SEVERN', CORNY: 'MISS CORNY', 'LORD VANE': 'LITTLE LORD VANE' };

const Captions: React.FC<{ ep: Ep; caps: Cap[]; t: number }> = ({ ep, caps, t }) => {
  if (t > endOf(ep) + 0.3) return null;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1520, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.who !== 'NARRATOR' && <div style={{ fontFamily: SERIF, fontSize: 34, letterSpacing: 6, color: WHO_COL[c.who] ?? '#fff', opacity: 0.9, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{WHO_NAME[c.who] ?? c.who}</div>}
      <span style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '9px #0b0705', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
    </div>
  );
};

const Badge: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const o = interpolate(t, [endOf(ep) - 0.2, endOf(ep) + 0.4], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 56, top: 110, padding: '14px 22px', opacity: o, background: 'rgba(10,8,12,0.8)', border: `2px solid ${GOLD}` }}>
      <div style={{ fontFamily: SERIF, fontSize: 22, letterSpacing: 5, color: GOLD }}>EAST LYNNE</div>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 52, color: '#f4ead8', letterSpacing: 2 }}>EPISODE {ep.num}</div>
    </div>
  );
};

// WHO KNOWS: portrait circles top-right; each lights (gold) or turns red at its time.
const WhoKnows: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  if (!ep.who?.length) return null;
  const o = interpolate(t, [endOf(ep) - 0.2, endOf(ep) + 0.4], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', right: 50, top: 110, opacity: o, textAlign: 'right' }}>
      <div style={{ fontFamily: SERIF, fontSize: 22, letterSpacing: 5, color: GOLD, marginBottom: 8 }}>WHO KNOWS?</div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        {ep.who.map((w, k) => {
          const on = interpolate(t, [w.at, w.at + 0.4], [0, 1], clamp);
          const col = w.state === 'red' ? ROSE : GOLD;
          return (
            <div key={k} style={{ width: 92, height: 92, borderRadius: '50%', overflow: 'hidden', border: `4px solid ${on > 0.5 ? col : '#555'}`, boxShadow: on > 0.5 ? `0 0 ${18 * on}px ${col}` : 'none', filter: `grayscale(${1 - on}) brightness(${0.45 + 0.55 * on})` }}>
              <Img src={staticFile(w.img)} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%' }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Title: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const tl = tlOf(ep); const ts = tl.shots.find((s: any) => s.n === tl.titleShot);
  if (!ts) return null;
  const a = ts.start as number, b = a + 3.3;
  const o = interpolate(t, [a, a + 0.6, b - 0.5, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 360, padding: '30px 40px 34px', textAlign: 'center', opacity: o, background: 'linear-gradient(rgba(8,6,10,0), rgba(8,6,10,0.8) 18%, rgba(8,6,10,0.8) 82%, rgba(8,6,10,0))' }}>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 104, letterSpacing: 8, color: '#f4ead8', textShadow: '0 0 30px rgba(217,112,122,0.6), 0 4px 14px #000' }}>EAST LYNNE</div>
      <div style={{ fontFamily: SERIF, fontSize: ep.title.length > 20 ? 31 : 40, letterSpacing: ep.title.length > 20 ? 5 : 8, color: GOLD, marginTop: 18, textShadow: '0 3px 10px #000' }}>EPISODE {ep.num} · {ep.title}</div>
    </div>
  );
};

const EndCard: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const o = interpolate(t, [endOf(ep), endOf(ep) + 0.8], [0, 1], clamp);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.72 * o})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: o }}>
        <div style={{ fontFamily: SERIF, fontSize: 40, letterSpacing: 12, color: GOLD }}>{ep.endHeader ?? `NEXT · EPISODE ${ep.num + 1}`}</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 96, lineHeight: 1.1, color: '#f4ead8', marginTop: 24, whiteSpace: 'pre-line', textShadow: '0 0 30px rgba(217,112,122,0.6)' }}>{ep.next}</div>
        <div style={{ fontFamily: SERIF, fontSize: 38, color: '#d8cbb4', marginTop: 50 }}>{ep.endSub ?? "Follow so you don't miss it"}</div>
      </div>
    </AbsoluteFill>
  );
};

export const EastLynneEpisode: React.FC<{ num: ElNum }> = ({ num }) => {
  const ep = EPISODES[num]!, tl = tlOf(ep);
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const caps = React.useMemo(() => capsFor(ep), [ep]);
  let idx = tl.shots.length - 1;
  for (let i = 0; i < tl.shots.length; i++) if (t >= tl.shots[i].start) idx = i;
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {idx > 0 && <Shot ep={ep} i={idx - 1} t={t} />}
      <Shot ep={ep} i={idx} t={t} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)' }} />
      <Title ep={ep} t={t} />
      <Badge ep={ep} t={t} />
      <WhoKnows ep={ep} t={t} />
      <Captions ep={ep} caps={caps} t={t} />
      <EndCard ep={ep} t={t} />
    </AbsoluteFill>
  );
};
export const elTotal = (n: ElNum) => (TL as any)[n]?.total as number;
