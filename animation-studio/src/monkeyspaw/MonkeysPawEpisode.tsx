import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { TL } from './timelines';

// The Monkey's Paw (Kisses & Crimes, story 3): one graphic-novel motion-comic episode (1080x1920). Audio is mixed afterwards.
// Same layout as East Lynne (badge, title band, captions, end card). Series device: the WISHES LEFT counter (3 -> 0).
// Every SFX cue with "knock" in it jolts the picture and dims it for a moment.
const W = 1280, H = 1920; // 1024x1536 frames scaled to cover 1080x1920
const SERIF = 'Georgia, "Times New Roman", serif';
const BONE = '#ddd2b0';
const BLOOD = '#c0303a';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type MpNum = 1 | 2 | 3 | 4 | 5;
type Ep = { num: MpNum; title: string; next: string; wishes: number; endHeader?: string; endSub?: string };

export const EPISODES: Record<MpNum, Ep> = {
  1: { num: 1, title: 'THREE WISHES', next: 'TWO HUNDRED\nPOUNDS', wishes: 3 },
  2: { num: 2, title: 'TWO HUNDRED POUNDS', next: 'CAUGHT IN THE\nMACHINERY', wishes: 3 },
  3: { num: 3, title: 'CAUGHT IN THE MACHINERY', next: 'THE SECOND\nWISH', wishes: 2 },
  4: { num: 4, title: 'THE SECOND WISH', next: 'THE THIRD\nWISH', wishes: 2 },
  5: { num: 5, title: 'THE THIRD WISH', next: 'THE END', wishes: 1, endHeader: "THE MONKEY'S PAW", endSub: 'Follow for the next Kisses & Crimes story' },
};

const tlOf = (ep: Ep) => (TL as any)[ep.num];
const endOf = (ep: Ep) => tlOf(ep).endAt as number;
const knocks = (ep: Ep) => (tlOf(ep).sfx as { at: number; end: number; text: string }[]).filter((s) => /knock/i.test(s.text));

// Knock times inside an SFX cue: 1 knock, "two"/"another, and another" = 2, "storm" = 9 quick ones.
export const knockTimes = (text: string, at: number, end: number): number[] => {
  const tx = text.toLowerCase();
  const k = /storm|fusillade/.test(tx) ? 9 : /two|and another/.test(tx) ? 2 : 1;
  if (k === 1) return [at + 0.15];
  const step = (end - at - 0.2) / k;
  return Array.from({ length: k }, (_, i) => at + 0.1 + i * step);
};
const jolt = (ep: Ep, t: number) => {
  let x = 0, d = 0;
  for (const s of knocks(ep)) for (const kt of knockTimes(s.text, s.at, s.end)) {
    const age = t - kt;
    if (age >= 0 && age < 0.35) { const f = 1 - age / 0.35; x += Math.sin(age * 90) * 14 * f; d = Math.max(d, 0.45 * f); }
  }
  return { x, d };
};

const autoMove = (n: number): { s: [number, number]; o: [[number, number], [number, number]] } => {
  const pts: [number, number][] = [[0.5, 0.18], [0.45, 0.3], [0.55, 0.12], [0.5, 0.36], [0.4, 0.2], [0.6, 0.28]]; // high, to keep heads in frame
  const p = pts[n % pts.length], q = pts[(n + 2) % pts.length];
  return n % 3 === 1 ? { s: [1.16, 1.0], o: [p, q] } : { s: [1.0, 1.14], o: [p, q] };
};

// Quick cuts inside one picture: the shot is split into segments of at most ~2.8 s, cutting on line starts where
// possible; each segment gets its own framing (wide / medium / close on a different point) with a slight punch-in.
const FRAMINGS: { s: number; o: [number, number] }[] = [
  // zoom origins sit high (faces are usually in the top third) so close framings keep heads in frame
  { s: 1.0, o: [0.5, 0.45] }, { s: 1.25, o: [0.5, 0.16] }, { s: 1.15, o: [0.35, 0.26] },
  { s: 1.3, o: [0.62, 0.2] }, { s: 1.18, o: [0.6, 0.42] }, { s: 1.22, o: [0.42, 0.14] },
];
const segsOf = (ep: Ep, a: number, b: number): number[] => {
  const ls = (tlOf(ep).lines as { s: number }[]).map((l) => l.s).filter((s) => s > a + 1.2 && s < b - 1.0);
  const cuts = [a];
  for (const s of ls) if (s - cuts[cuts.length - 1] >= 1.6) cuts.push(s);
  const out = [cuts[0]];
  for (let k = 0; k < cuts.length; k++) {
    const end = k + 1 < cuts.length ? cuts[k + 1] : b;
    let x = cuts[k];
    while (end - x > 3.2) { x += Math.max(2.2, (end - x) / Math.ceil((end - x) / 2.8)); if (end - x > 0.9) out.push(x); }
    if (k + 1 < cuts.length) out.push(cuts[k + 1]);
  }
  return out;
};

const Shot: React.FC<{ ep: Ep; i: number; t: number }> = ({ ep, i, t }) => {
  const tl = tlOf(ep);
  const sh = tl.shots[i], n = sh.n as number;
  const a = sh.start as number, b = i + 1 < tl.shots.length ? (tl.shots[i + 1].start as number) : tl.total;
  const segs = React.useMemo(() => segsOf(ep, a, b), [ep, a, b]);
  let k = 0; for (let j = 0; j < segs.length; j++) if (t >= segs[j]) k = j;
  const sa = segs[k], sb = k + 1 < segs.length ? segs[k + 1] : b;
  const lastShot = i === tl.shots.length - 1;
  // first segment of each shot (and the whole last shot) uses the old slow drift; later segments cut to new framings
  let s: number, ox: number, oy: number;
  if (k === 0 || lastShot) {
    const m = autoMove(n); const p = interpolate(t, [a, (lastShot ? b : sb) + 0.4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
    s = m.s[0] + (m.s[1] - m.s[0]) * p; ox = m.o[0][0] + (m.o[1][0] - m.o[0][0]) * p; oy = m.o[0][1] + (m.o[1][1] - m.o[0][1]) * p;
  } else {
    const f = FRAMINGS[(n * 2 + k) % FRAMINGS.length];
    const p = interpolate(t, [sa, sb], [0, 1], clamp);
    const punch = interpolate(t, [sa, sa + 0.18], [0.035, 0], clamp);
    s = f.s + 0.05 * p + punch; ox = f.o[0]; oy = f.o[1];
  }
  const fadeIn = i === 0 ? 1 : interpolate(t, [a - 0.35, a], [0, 1], clamp);
  const prev = n === 0;
  const img = prev ? `monkeyspaw/ep${String(ep.num).padStart(2, '0')}/shot00.png` : `monkeyspaw/ep${String(ep.num).padStart(2, '0')}/shot${String(n).padStart(2, '0')}.png`;
  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -100, top: 0, width: W, height: H, transformOrigin: `${ox * W}px ${oy * H}px`, transform: `scale(${s})` }}>
        <Img src={staticFile(img)} style={{ width: W, height: H, filter: prev ? 'grayscale(0.85) sepia(0.35) brightness(0.8)' : 'none' }} />
      </div>
    </AbsoluteFill>
  );
};

// "PREVIOUSLY" tag over the recap shot (shot 0, from mp_recap.py).
const Previously: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const tl = tlOf(ep);
  if (tl.shots[0].n !== 0) return null;
  const b = tl.shots[1].start as number;
  const o = interpolate(t, [0, 0.3, b - 0.3, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', opacity: o, fontFamily: SERIF, fontSize: 44, letterSpacing: 14, color: BONE, textShadow: '0 3px 12px #000' }}>PREVIOUSLY</div>;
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
const WHO_COL: Record<string, string> = { NARRATOR: '#ffffff', 'MR WHITE': '#d8c8a0', 'MRS WHITE': '#e8b0b8', HERBERT: '#a8d0f0', MORRIS: '#e8a070', MAN: '#c8c8c8' };
const WHO_NAME: Record<string, string> = { MAN: 'THE MAN FROM MAW AND MEGGINS', MORRIS: 'SERGEANT-MAJOR MORRIS' };

const Captions: React.FC<{ ep: Ep; caps: Cap[]; t: number }> = ({ ep, caps, t }) => {
  if (t > endOf(ep) + 0.3) return null;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1520, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.who !== 'NARRATOR' && <div style={{ fontFamily: SERIF, fontSize: 32, letterSpacing: 5, color: WHO_COL[c.who] ?? '#fff', opacity: 0.9, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{WHO_NAME[c.who] ?? c.who}</div>}
      <span style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '9px #050706', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
    </div>
  );
};

const Badge: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const o = interpolate(t, [endOf(ep) - 0.2, endOf(ep) + 0.4], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 56, top: 110, padding: '14px 22px', opacity: o, background: 'rgba(6,8,7,0.82)', border: `2px solid ${BONE}` }}>
      <div style={{ fontFamily: SERIF, fontSize: 22, letterSpacing: 5, color: BONE }}>THE MONKEY'S PAW</div>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 52, color: '#f0ead8', letterSpacing: 2 }}>EPISODE {ep.num}</div>
    </div>
  );
};

// WISHES LEFT: a big numeral top-right; when it drops it flashes blood-red and pops.
const Counter: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const ch = tlOf(ep).counter as { at: number; value: number }[];
  let v = ep.wishes, last = -99;
  for (const c of ch) if (t >= c.at) { v = c.value; last = c.at; }
  const age = t - last;
  const hot = age >= 0 && age < 2.5 ? 1 - age / 2.5 : 0;
  const pop = age >= 0 && age < 0.5 ? 1 + 0.5 * Math.sin((age / 0.5) * Math.PI) : 1;
  const o = interpolate(t, [endOf(ep) - 0.2, endOf(ep) + 0.4], [1, 0], clamp);
  const col = v === 0 ? BLOOD : hot > 0 ? BLOOD : BONE;
  return (
    <div style={{ position: 'absolute', right: 56, top: 110, padding: '12px 26px', opacity: o, textAlign: 'center', background: 'rgba(6,8,7,0.82)', border: `2px solid ${col}`, boxShadow: hot > 0 ? `0 0 ${40 * hot}px ${BLOOD}` : 'none' }}>
      <div style={{ fontFamily: SERIF, fontSize: 20, letterSpacing: 5, color: col }}>WISHES LEFT</div>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 64, lineHeight: 1, color: col, transform: `scale(${pop})` }}>{v}</div>
    </div>
  );
};

// Title now sits over the opening action (0.2 s to 3.4 s) instead of a separate card later in the episode.
const Title: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const a = 0.2, b = 3.4;
  const o = interpolate(t, [a, a + 0.4, b - 0.5, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 250, padding: '22px 40px 26px', textAlign: 'center', opacity: o, background: 'linear-gradient(rgba(4,6,5,0), rgba(4,6,5,0.78) 20%, rgba(4,6,5,0.78) 80%, rgba(4,6,5,0))' }}>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 80, letterSpacing: 6, color: '#f0ead8', textShadow: `0 0 30px rgba(192,48,58,0.7), 0 4px 14px #000` }}>THE MONKEY'S PAW</div>
      <div style={{ fontFamily: SERIF, fontSize: ep.title.length > 20 ? 30 : 38, letterSpacing: ep.title.length > 20 ? 5 : 8, color: BONE, marginTop: 12, textShadow: '0 3px 10px #000' }}>EPISODE {ep.num} · {ep.title}</div>
    </div>
  );
};

const EndCard: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const o = interpolate(t, [endOf(ep), endOf(ep) + 0.8], [0, 1], clamp);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.75 * o})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: o }}>
        <div style={{ fontFamily: SERIF, fontSize: 40, letterSpacing: 12, color: BONE }}>{ep.endHeader ?? `NEXT · EPISODE ${ep.num + 1}`}</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 96, lineHeight: 1.1, color: '#f0ead8', marginTop: 24, whiteSpace: 'pre-line', textShadow: `0 0 30px rgba(192,48,58,0.7)` }}>{ep.next}</div>
        <div style={{ fontFamily: SERIF, fontSize: 38, color: '#cfc6b0', marginTop: 50 }}>{ep.endSub ?? "Follow so you don't miss it"}</div>
      </div>
    </AbsoluteFill>
  );
};

export const MonkeysPawEpisode: React.FC<{ num: MpNum }> = ({ num }) => {
  const ep = EPISODES[num], tl = tlOf(ep);
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const caps = React.useMemo(() => capsFor(ep), [ep]);
  let idx = tl.shots.length - 1;
  for (let i = 0; i < tl.shots.length; i++) if (t >= tl.shots[i].start) idx = i;
  const j = jolt(ep, t);
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <AbsoluteFill style={{ transform: `translateX(${j.x}px)` }}>
        {idx > 0 && <Shot ep={ep} i={idx - 1} t={t} />}
        <Shot ep={ep} i={idx} t={t} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.78) 100%)' }} />
      {j.d > 0 && <AbsoluteFill style={{ background: `rgba(0,0,0,${j.d})` }} />}
      <Previously ep={ep} t={t} />
      <Title ep={ep} t={t} />
      <Badge ep={ep} t={t} />
      <Counter ep={ep} t={t} />
      <Captions ep={ep} caps={caps} t={t} />
      <EndCard ep={ep} t={t} />
    </AbsoluteFill>
  );
};
export const mpTotal = (n: MpNum) => (TL as any)[n]?.total as number;
