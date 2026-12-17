import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { TL } from './timelines';

// The Picture of Dorian Gray (Kisses & Crimes, story 4): one episode, 1080x1920. Audio is mixed afterwards.
// Same pacing as The Monkey's Paw (quick cuts inside each picture, title over the first seconds, "Previously" tag,
// captions, end card). Series device: THE PORTRAIT, a small gilt-framed inset top-right that worsens stage by stage.
// Built for both script versions (claude / gemini) so they can be compared on the same template.
const W = 1280, H = 1920; // 1024x1536 frames scaled to cover 1080x1920
const SERIF = 'Georgia, "Times New Roman", serif';
const GOLD = '#d9b45a';
const PALE = '#f2e8cf';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type DgProps = { ver: 'claude' | 'gemini' | 'id'; num: number };
// ver 'id' = Indonesian dub of the Gemini version: same frames, Indonesian labels (UI below).
const UI = (p: DgProps) => p.ver === 'id'
  ? { prev: 'SEBELUMNYA', next: 'BERIKUTNYA · EPISODE', follow: 'Ikuti agar tidak ketinggalan', portrait: 'LUKISAN ITU', who: { WOMAN: 'WANITA' } as Record<string, string> }
  : { prev: 'PREVIOUSLY', next: 'NEXT · EPISODE', follow: "Follow so you don't miss it", portrait: 'THE PORTRAIT', who: {} as Record<string, string> };
type Ep = { title: string; next: string; endHeader?: string; endSub?: string };

export const EPISODES: Record<string, Ep> = {
  'claude-1': { title: 'I WOULD GIVE MY SOUL', next: 'PRINCE\nCHARMING' },
  'gemini-1': { title: 'THE FATAL WISH', next: 'THE CRUEL\nMOUTH' },
  'gemini-2': { title: 'THE CRUEL MOUTH', next: 'TOO LATE\nTO REPENT' },
  'gemini-3': { title: 'TOO LATE TO REPENT', next: 'THE YELLOW\nBOOK' },
  'gemini-4': { title: 'THE YELLOW BOOK', next: 'THE SECRET\nUNVEILED' },
  'gemini-5': { title: 'THE SECRET UNVEILED', next: "A FRIEND'S\nMURDER" },
  'gemini-6': { title: "A FRIEND'S MURDER", next: 'ASHES IN\nTHE GRATE' },
  'gemini-7': { title: 'ASHES IN THE GRATE', next: 'SHADOWS BY\nTHE DOCKS' },
  'gemini-8': { title: 'SHADOWS BY THE DOCKS', next: 'THE HUNTED\nMAN' },
  'gemini-9': { title: 'THE HUNTED MAN', next: 'THE KNIFE AND\nTHE CANVAS' },
  'gemini-10': { title: 'THE KNIFE AND THE CANVAS', next: 'THE END', endHeader: 'THE PICTURE OF DORIAN GRAY', endSub: 'Follow for the next Kisses & Crimes story' },
  'id-1': { title: 'PERMINTAAN PEMBAWA PETAKA', next: 'BIBIR YANG\nKEJAM' },
  'id-2': { title: 'BIBIR YANG KEJAM', next: 'TERLAMBAT\nBERTOBAT' },
  'id-3': { title: 'TERLAMBAT BERTOBAT', next: 'BUKU\nKUNING' },
  'id-4': { title: 'BUKU KUNING', next: 'RAHASIA\nTERUNGKAP' },
  'id-5': { title: 'RAHASIA TERUNGKAP', next: 'SAHABAT\nDIBUNUH' },
  'id-6': { title: 'SAHABAT DIBUNUH', next: 'ABU DI\nPERAPIAN' },
  'id-7': { title: 'ABU DI PERAPIAN', next: 'BAYANG-BAYANG DI\nDERMAGA' },
  'id-8': { title: 'BAYANG-BAYANG DI DERMAGA', next: 'DIBURU' },
  'id-9': { title: 'DIBURU', next: 'PISAU DAN\nKANVAS' },
  'id-10': { title: 'PISAU DAN KANVAS', next: 'TAMAT', endHeader: 'LUKISAN DORIAN GRAY', endSub: 'Ikuti untuk kisah Kisses & Crimes berikutnya' },
};

const key = (p: DgProps) => `${p.ver}-${p.num}`;
const tlOf = (p: DgProps) => TL[key(p)];
const endOf = (p: DgProps) => tlOf(p).endAt as number;

const autoMove = (n: number): { s: [number, number]; o: [[number, number], [number, number]] } => {
  const pts: [number, number][] = [[0.5, 0.18], [0.45, 0.3], [0.55, 0.12], [0.5, 0.36], [0.4, 0.2], [0.6, 0.28]];
  const p = pts[n % pts.length], q = pts[(n + 2) % pts.length];
  return n % 3 === 1 ? { s: [1.16, 1.0], o: [p, q] } : { s: [1.0, 1.14], o: [p, q] };
};
const FRAMINGS: { s: number; o: [number, number] }[] = [
  { s: 1.0, o: [0.5, 0.45] }, { s: 1.25, o: [0.5, 0.16] }, { s: 1.15, o: [0.35, 0.26] },
  { s: 1.3, o: [0.62, 0.2] }, { s: 1.18, o: [0.6, 0.42] }, { s: 1.22, o: [0.42, 0.14] },
];
const segsOf = (p: DgProps, a: number, b: number): number[] => {
  const ls = (tlOf(p).lines as { s: number }[]).map((l) => l.s).filter((s) => s > a + 1.2 && s < b - 1.0);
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

const Shot: React.FC<{ p: DgProps; i: number; t: number }> = ({ p, i, t }) => {
  const tl = tlOf(p);
  const sh = tl.shots[i], n = sh.n as number;
  const a = sh.start as number, b = i + 1 < tl.shots.length ? (tl.shots[i + 1].start as number) : tl.total;
  // 2026-11-21: the boss found the quick re-framing cuts (segsOf/FRAMINGS, ~every 2.5 s with a punch-in) glitchy.
  // Now: ONE slow, eased move per picture (gentle push-in or pull-out of ~7%, small drift), no cuts inside a picture.
  const inward = n % 2 === 1;
  const q = interpolate(t, [a - 0.35, b + 0.35], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const s = inward ? 1.03 + 0.07 * q : 1.10 - 0.07 * q;
  const drift = (n % 3) - 1; // -1, 0, 1: left, none, right
  const ox = 0.5 + drift * 0.06 * q, oy = 0.3;
  const fadeIn = i === 0 ? 1 : interpolate(t, [a - 0.35, a], [0, 1], clamp);
  const prev = n === 0;
  const img = `doriangray/${p.ver === 'id' ? 'gemini' : p.ver}/ep${String(p.num).padStart(2, '0')}/shot${String(n).padStart(2, '0')}.png`;
  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -100, top: 0, width: W, height: H, transformOrigin: `${ox * W}px ${oy * H}px`, transform: `scale(${s})` }}>
        <Img src={staticFile(img)} style={{ width: W, height: H, filter: prev ? 'grayscale(0.85) sepia(0.35) brightness(0.8)' : 'none' }} />
      </div>
    </AbsoluteFill>
  );
};

const Previously: React.FC<{ p: DgProps; t: number }> = ({ p, t }) => {
  const tl = tlOf(p);
  if (tl.shots[0].n !== 0) return null;
  const b = tl.shots[1].start as number;
  const o = interpolate(t, [0, 0.3, b - 0.3, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return <div style={{ position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', opacity: o, fontFamily: SERIF, fontSize: 44, letterSpacing: 14, color: GOLD, textShadow: '0 3px 12px #000' }}>{UI(p).prev}</div>;
};

type Cap = { text: string; s: number; e: number; who: string };
const capsFor = (p: DgProps): Cap[] => {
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
const WHO_COL: Record<string, string> = { NARRATOR: '#ffffff', DORIAN: '#f3d77e', 'LORD HENRY': '#b9d3ea', BASIL: '#e0bf96', SIBYL: '#f0b8c4', JAMES: '#c9c9c9', ALAN: '#a9e0c8', WOMAN: '#d9a7e0' };

const Captions: React.FC<{ p: DgProps; caps: Cap[]; t: number }> = ({ p, caps, t }) => {
  if (t > endOf(p) + 0.3) return null;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1520, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.who !== 'NARRATOR' && <div style={{ fontFamily: SERIF, fontSize: 32, letterSpacing: 5, color: WHO_COL[c.who] ?? '#fff', opacity: 0.9, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{UI(p).who[c.who] ?? c.who}</div>}
      <span style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '9px #07060a', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
    </div>
  );
};

const Badge: React.FC<{ p: DgProps; t: number }> = ({ p, t }) => {
  const o = interpolate(t, [endOf(p) - 0.2, endOf(p) + 0.4], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 56, top: 110, padding: '14px 22px', opacity: o, background: 'rgba(8,6,10,0.82)', border: `2px solid ${GOLD}` }}>
      <div style={{ fontFamily: SERIF, fontSize: 22, letterSpacing: 5, color: GOLD }}>DORIAN GRAY</div>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 52, color: PALE, letterSpacing: 2 }}>EPISODE {p.num}</div>
    </div>
  );
};

// THE PORTRAIT: appears at its first [PORTRAIT] cue; each change flashes gold and pops. -1 (final) = stage 0 again.
const PortraitInset: React.FC<{ p: DgProps; t: number }> = ({ p, t }) => {
  const ch = (tlOf(p).portrait ?? []) as { at: number; value: number }[];
  if (!ch.length || t < ch[0].at) return null;
  let v = 0, last = -99;
  for (const c of ch) if (t >= c.at) { v = c.value; last = c.at > 0 ? c.at : -99; } // carried-over stage at 0 s: no flash
  const age = t - last;
  const hot = age >= 0 && age < 2.0 ? 1 - age / 2.0 : 0;
  const pop = age >= 0 && age < 0.6 ? 1 + 0.25 * Math.sin((age / 0.6) * Math.PI) : 1;
  const appear = interpolate(t, [ch[0].at, ch[0].at + 0.5], [0, 1], clamp);
  const o = appear * interpolate(t, [endOf(p) - 0.2, endOf(p) + 0.4], [1, 0], clamp);
  const stage = v < 0 ? 0 : v;
  return (
    <div style={{ position: 'absolute', right: 56, top: 100, width: 170, opacity: o, transform: `scale(${pop})`, transformOrigin: 'top right', textAlign: 'center' }}>
      <div style={{ border: `6px solid ${GOLD}`, outline: '2px solid #5a4214', boxShadow: `0 0 ${10 + 50 * hot}px rgba(217,180,90,${0.35 + 0.6 * hot}), 0 8px 20px #000`, background: '#000' }}>
        {/* cropped to head, body and the hand on the cane, so the decay reads at this small size */}
        <Img src={staticFile(`doriangray/portrait/stage${stage}.png`)} style={{ width: '100%', height: 230, objectFit: 'cover', objectPosition: '50% 12%', display: 'block' }} />
      </div>
      <div style={{ fontFamily: SERIF, fontSize: 18, letterSpacing: 4, color: GOLD, marginTop: 8, textShadow: '0 2px 6px #000' }}>{UI(p).portrait}</div>
    </div>
  );
};

const Title: React.FC<{ p: DgProps; t: number }> = ({ p, t }) => {
  const ep = EPISODES[key(p)];
  const a = 0.2, b = 3.6;
  const o = interpolate(t, [a, a + 0.4, b - 0.5, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 280, padding: '24px 40px 28px', textAlign: 'center', opacity: o, background: 'linear-gradient(rgba(6,4,8,0), rgba(6,4,8,0.8) 20%, rgba(6,4,8,0.8) 80%, rgba(6,4,8,0))' }}>
      <div style={{ fontFamily: SERIF, fontSize: 40, letterSpacing: 12, color: GOLD, textShadow: '0 3px 10px #000' }}>{p.ver === 'id' ? 'LUKISAN' : 'THE PICTURE OF'}</div>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 104, letterSpacing: 6, color: PALE, lineHeight: 1.05, textShadow: '0 0 30px rgba(217,180,90,0.6), 0 4px 14px #000' }}>DORIAN GRAY</div>
      <div style={{ fontFamily: SERIF, fontSize: ep.title.length > 20 ? 32 : 38, letterSpacing: 6, color: GOLD, marginTop: 14, textShadow: '0 3px 10px #000' }}>EPISODE {p.num} · {ep.title}</div>
    </div>
  );
};

const EndCard: React.FC<{ p: DgProps; t: number }> = ({ p, t }) => {
  const ep = EPISODES[key(p)];
  const o = interpolate(t, [endOf(p), endOf(p) + 0.8], [0, 1], clamp);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.75 * o})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: o }}>
        <div style={{ fontFamily: SERIF, fontSize: 40, letterSpacing: 12, color: GOLD }}>{ep.endHeader ?? `${UI(p).next} ${p.num + 1}`}</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 100, lineHeight: 1.1, color: PALE, marginTop: 24, whiteSpace: 'pre-line', textShadow: '0 0 30px rgba(217,180,90,0.6)' }}>{ep.next}</div>
        <div style={{ fontFamily: SERIF, fontSize: 38, color: '#d8cdb4', marginTop: 50 }}>{ep.endSub ?? UI(p).follow}</div>
      </div>
    </AbsoluteFill>
  );
};

export const DorianEpisode: React.FC<DgProps> = (p) => {
  const tl = tlOf(p);
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const caps = React.useMemo(() => capsFor(p), [p.ver, p.num]);
  let idx = tl.shots.length - 1;
  for (let i = 0; i < tl.shots.length; i++) if (t >= tl.shots[i].start) idx = i;
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {idx > 0 && <Shot p={p} i={idx - 1} t={t} />}
      <Shot p={p} i={idx} t={t} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.78) 100%)' }} />
      <Previously p={p} t={t} />
      <Title p={p} t={t} />
      <Badge p={p} t={t} />
      <PortraitInset p={p} t={t} />
      <Captions p={p} caps={caps} t={t} />
      <EndCard p={p} t={t} />
    </AbsoluteFill>
  );
};
export const dgTotal = (k: string) => TL[k]?.total as number | undefined;
export const dgKeys = () => Object.keys(TL);
