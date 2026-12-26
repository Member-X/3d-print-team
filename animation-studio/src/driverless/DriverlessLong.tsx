// EP002 "Would you ride in a driverless taxi?" Long (Jaxon's House), editorial style from EP001 (ekit).
// Data-driven: scenes.json is ChatGPT's machine-readable storyboard (E:/JaxonsHouse/.../animation/scenes.json).
// Storyboard beat times are in the 0.9 voice timing; they are re-mapped to the speed-1.0 voice by cue number.
// "Make it entertaining" (Steve, 2026-12-25): constant gentle motion, Priya/Ben reaction badges, count-up numbers,
// varied card entrances per scene, turn-beat payoffs, chapter progress strip, light sound effects.
import React from 'react';
import { Sequence, Audio, staticFile, Img, interpolate } from 'remotion';
import { useT, ease, pop } from '../adaptive/kit';
import { useEFonts, E, EHead, ETag, SERIF, SANS } from '../trumpacct/ekit';
import { NEW, DURATION } from './timeline';
import SCENES from './scenes.json';

const FPS = 30;
type Beat = { at: number; show: string; title?: string | null; sub?: string | null; value?: number | null; unit?: string | null; illo?: string | null };
type TB = Beat & { t: number; src?: string[] };
type Scene = { n: number; chapter: string; cues: [number, number]; kind: string; turn?: boolean; illos: string[]; layout: string; label?: string | null; quiet?: boolean; reveal?: boolean; folder?: number | null; who?: 'priya' | 'ben' | 'none' | null; stop?: number | null; clock?: string | null; msg?: { from: string; text: string } | null; path?: boolean; bike?: 'hide' | 'show'; diagram?: 'bag' | 'walker';
  beats: Beat[]; bars?: { title?: string; axis?: string; rows: { label: string; value: number; text?: string }[] } | null; sources: string[] };
const SC = SCENES as unknown as Scene[];
const shadow = '0 10px 30px rgba(60,40,10,0.12)';
const IL = (id: string) => `driverless/ill/${id}.png`;
const COL = [E.teal, E.mustard, E.coral, E.blue, E.green];
const INK_Y = '#9a6c08'; const fig = (c: string) => (c === E.mustard ? INK_Y : c);
const CHAPTERS = SC.map((s) => s.chapter).filter((c, i, a) => a.indexOf(c) === i);

const START = SC.map((s, i) => (i === 0 ? 0 : NEW[s.cues[0] - 1][0] - 0.1));
// beat 'at' values are absolute seconds in the voice (scenes_v3, one-ride Long, D068)
const BEATS: TB[][] = SC.map((s, i) => s.beats.map((b) => ({ ...b, t: Math.max(0, b.at - START[i]) })));
// Harm / incident scenes: plain text only, no faces, pictures, pops, pulses or sounds (ChatGPT entertainment review MUST 4).
const QUIET = new Set(SC.filter((s) => s.quiet).map((s) => s.n));
const REVEAL = new Set(SC.filter((s) => s.reveal).map((s) => s.n));
const words = (i: number) => BEATS[i].filter((b) => b.title && b.show !== 'illo' && b.show !== 'none');
const txt = (s: Scene) => JSON.stringify(s.beats) + ' ' + (s.label ?? '');
const who = (s: Scene) => ({ priya: /Priya/.test(txt(s)), ben: /\bBen\b/.test(txt(s)) });

// ---------- background: paper with a slow drifting dot grain ----------
const Paper: React.FC<{ still?: boolean }> = ({ still }) => { const t0 = useT(); const t = still ? 0 : t0;
  return <div style={{ position: 'absolute', inset: 0, background: E.paper,
    backgroundImage: 'radial-gradient(rgba(80,60,20,0.07) 1px, transparent 1.4px)', backgroundSize: '7px 7px', backgroundPosition: `${(t * 3) % 7}px ${(t * 2) % 7}px` }} />; };

// ---------- top strip: chapter name + progress through the 13 chapters ----------
const Strip: React.FC<{ chapter: string }> = ({ chapter }) => { const ci = CHAPTERS.indexOf(chapter);
  return <>
    <div style={{ position: 'absolute', left: 120, top: 62, fontFamily: SANS, fontWeight: 900, fontSize: 24, letterSpacing: 4, color: E.coral, textTransform: 'uppercase' }}>{chapter}</div>
    <div style={{ position: 'absolute', left: 120, top: 40, display: 'flex', gap: 6 }}>
      {CHAPTERS.map((_, k) => <div key={k} style={{ width: 34, height: 6, borderRadius: 3, background: k < ci ? E.teal : k === ci ? E.mustard : E.line }} />)}</div>
  </>; };

// ---------- chapter number: a brief in-scene pill beside the strip (no overlay, no extra time; ChatGPT answer 1) ----------
const ChapterTag: React.FC<{ n: number }> = ({ n }) => { const t = useT(); const k = pop(t, 0.1, 0.45) * (1 - ease(t, 4, 0.5)); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: 670, top: 30, scale: `${k}`, transformOrigin: 'left center', background: E.mustard, color: E.ink, fontFamily: SANS, fontWeight: 900, fontSize: 24, letterSpacing: 3, padding: '6px 16px', borderRadius: 999 }}>CHAPTER {n} OF {CHAPTERS.length}</div>; };

// ---------- three folders tracker for the safety chapter: which question this study can answer (MUST 1) ----------
const Folders: React.FC<{ on: number; quiet: boolean }> = ({ on, quiet }) => <div style={{ position: 'absolute', right: 120, top: 100, display: 'flex', gap: 10 }}>
  {['Insurance claims', 'Crashes', 'People killed'].map((l, k) => <div key={l} style={{ fontFamily: SANS, fontWeight: 900, fontSize: 22, padding: '8px 16px 6px', borderRadius: '10px 10px 0 0',
    background: k === on ? (quiet ? E.grey : E.mustard) : '#e6d9bd', color: k === on ? E.ink : E.sub, borderBottom: `4px solid ${k === on ? E.ink : 'transparent'}` }}>{l}</div>)}</div>;

// ---------- one-ride spine (D064): trip map strip, Ben's train clock at the cones, phone texts ----------
const STOPS = ['Venue', 'Pickup', 'City streets', 'School', 'Cones', 'Station'];
const prevStop = (i: number) => { for (let j = i - 1; j >= 0; j--) if (SC[j].stop != null) return SC[j].stop!; return SC[i].stop!; };
const Trip: React.FC<{ i: number }> = ({ i }) => { const t = useT(); const s = SC[i].stop!; const from = prevStop(i);
  const x0 = 600, w = 720, step = w / (STOPS.length - 1); const pos = from === s ? s : interpolate(ease(t, 0.15, 1.1), [0, 1], [from, s]);
  return <div style={{ position: 'absolute', left: x0, top: 34, width: w, height: 60 }}>
    <div style={{ position: 'absolute', left: 0, top: 12, width: w, height: 4, borderRadius: 2, background: E.line }} />
    <div style={{ position: 'absolute', left: 0, top: 12, width: pos * step, height: 4, borderRadius: 2, background: E.teal }} />
    {STOPS.map((n, k) => <React.Fragment key={n}><div style={{ position: 'absolute', left: k * step - 6, top: 8, width: 12, height: 12, borderRadius: 6, background: k <= pos + 0.01 ? E.teal : E.line }} />
      <div style={{ position: 'absolute', left: k * step, top: 26, translate: '-50% 0', fontFamily: SANS, fontWeight: 900, fontSize: 26, opacity: k === s ? 1 : 0, letterSpacing: 0.5, whiteSpace: 'nowrap', color: E.ink, textTransform: 'uppercase' }}>{n}</div></React.Fragment>)}
    <div style={{ position: 'absolute', left: pos * step - 15, top: -2, width: 30, height: 18, borderRadius: 7, background: E.mustard, boxShadow: '0 2px 5px rgba(0,0,0,0.2)', rotate: `${Math.sin(t * 6) * (from === s ? 0 : 3)}deg` }} />
  </div>; };
const Clock: React.FC<{ text: string; held?: boolean }> = ({ text, held }) => { const t = useT(); const k = held ? 1 : pop(t, 0.3, 0.5);
  return <div style={{ position: 'absolute', right: 120, top: 100, scale: `${k}`, transformOrigin: 'right center', display: 'flex', alignItems: 'center', gap: 12, background: E.card, borderRadius: 999, padding: '8px 20px 8px 12px', boxShadow: shadow, border: `3px solid ${E.coral}` }}>
    <div style={{ width: 30, height: 30, borderRadius: 15, border: `3px solid ${E.ink}`, position: 'relative' }}><div style={{ position: 'absolute', left: 12, top: 3, width: 3, height: 12, background: E.ink, transformOrigin: '50% 100%', rotate: `${t * 30}deg` }} /></div>
    <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 34, color: E.ink }}>Ben's train: {text}</div></div>; };
const Msg: React.FC<{ m: { from: string; text: string }; held: boolean }> = ({ m, held }) => { const t = useT(); const k = held ? 1 : pop(t, 0.4, 0.5); const ben = m.from.toLowerCase() === 'ben';
  return <div style={{ position: 'absolute', right: 120, bottom: 100, scale: `${k}`, transformOrigin: 'right bottom', maxWidth: 560, zIndex: 5, textAlign: 'right' }}>
    <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 28, color: E.sub, marginBottom: 6 }}>{m.from}, on the phone</div>
    <div style={{ display: 'inline-block', background: ben ? E.coral : E.teal, color: ben ? E.ink : '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 38, padding: '14px 24px', borderRadius: 24, boxShadow: shadow }}>{m.text}</div></div>; };
const Path: React.FC<{ shifted?: boolean }> = ({ shifted }) => { const t = useT(); const k = ease(t, 0.5, 2.2);
  return <svg style={{ position: 'absolute', left: 0, top: 0 }} width={1920} height={1080}><g transform={shifted ? 'translate(380 175) scale(0.9355) translate(-340 -130)' : undefined}><defs><clipPath id="ws"><rect x={600} y={250} width={720} height={200} /></clipPath></defs><path clipPath="url(#ws)" d="M 960 450 C 900 400, 1030 340, 965 262" stroke={E.mustard} strokeWidth={10} strokeLinecap="round" fill="none" strokeDasharray="1 26" pathLength={1} style={{ strokeDasharray: `${k} 1` }} /></g></svg>; };
// station / walker: a drawn side view (no driver in the seat, rear rider, open trunk), ChatGPT step 8
const Trunk: React.FC<{ item: 'bag' | 'walker'; x: number; y: number; w: number; t0: number; riderT: number; inT: number; outT: number; askT: number }> = ({ item, x, y, w, t0, riderT, inT, outT, askT }) => { const t = useT();
  const k = ease(t, t0, 0.6); const rider = item === 'walker' ? ease(t, riderT, 0.5) : 0;
  const into = item === 'walker' ? ease(t, inT, 1.1) : 1 - ease(t, outT, 1.1); // 1 = in the trunk, 0 = at the curb
  const ix = 1150 + (1005 - 1150) * into, iy = into * -40; const ask = ease(t, askT, 0.5); const pulse = 1 + 0.06 * Math.sin(t * 5) * ask;
  return <div style={{ position: 'absolute', left: x, top: y, width: w, height: w * 768 / 1344, borderRadius: 26, background: E.card, boxShadow: shadow, opacity: k, overflow: 'hidden' }}>
    <svg viewBox="0 0 1240 708" width="100%" height="100%">
      <rect x={0} y={600} width={1240} height={108} fill="#e6dcc6" /><rect x={1090} y={590} width={150} height={20} fill="#cbbd9c" />
      <text x={520} y={232} textAnchor="middle" fontFamily={SANS} fontWeight={900} fontSize={34} fill={E.sub}>No one in the driver’s seat</text>
      <path d="M 470 245 L 520 268" stroke={E.sub} strokeWidth={5} strokeLinecap="round" />
      <path d="M 870 274 L 1015 188" stroke={E.ink} strokeWidth={14} strokeLinecap="round" />
      <path d="M 180 520 L 180 432 Q 190 402 240 396 L 380 386 L 470 292 Q 490 272 520 272 L 820 272 Q 850 272 870 296 L 950 386 L 1040 396 Q 1060 402 1060 432 L 1060 520 Z" fill="#f4f1ea" stroke={E.ink} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 488 300 L 640 300 L 640 384 L 405 384 Z" fill="#cfe3e6" stroke={E.ink} strokeWidth={5} /><path d="M 660 300 L 845 300 L 912 384 L 660 384 Z" fill="#cfe3e6" stroke={E.ink} strokeWidth={5} />
      <rect x={958} y={398} width={96} height={112} rx={8} fill="#3b3a36" />
      <path d="M 585 384 L 600 318 Q 604 306 616 308 L 628 312" stroke={E.ink} strokeWidth={9} fill="none" strokeLinecap="round" /><ellipse cx={505} cy={350} rx={10} ry={30} fill="none" stroke={E.ink} strokeWidth={7} />
      <path d="M 805 384 L 820 318 Q 824 306 836 308 L 848 312" stroke={E.ink} strokeWidth={9} fill="none" strokeLinecap="round" />
      <g opacity={rider}><circle cx={772} cy={326} r={22} fill={E.coral} /><path d="M 752 384 Q 756 350 774 350 Q 794 350 798 384 Z" fill={E.coral} /></g>
      <circle cx={330} cy={540} r={60} fill={E.ink} /><circle cx={330} cy={540} r={24} fill="#bdb39d" /><circle cx={900} cy={540} r={60} fill={E.ink} /><circle cx={900} cy={540} r={24} fill="#bdb39d" />
      <g transform={`translate(${ix - 1005} ${iy})`}>{item === 'bag'
        ? <g><rect x={972} y={430} width={66} height={70} rx={10} fill={E.coral} stroke={E.ink} strokeWidth={5} /><path d="M 990 430 Q 1005 405 1020 430" stroke={E.ink} strokeWidth={6} fill="none" /></g>
        : <g stroke={E.teal} strokeWidth={9} strokeLinecap="round" fill="none"><path d={into > 0.5 ? 'M 985 412 L 985 500 M 1025 412 L 1025 500 M 985 440 L 1025 440' : 'M 975 470 L 990 560 M 1035 470 L 1020 560 M 975 470 L 1035 470 M 982 510 L 1028 510'} /><circle cx={into > 0.5 ? 985 : 990} cy={into > 0.5 ? 505 : 566} r={8} fill={E.teal} /></g>}</g>
      <g opacity={ask}><path d="M 780 450 Q 880 360 990 440" stroke={E.mustard} strokeWidth={9} strokeDasharray="4 20" strokeLinecap="round" fill="none" />
        <g transform={`translate(885 330) scale(${pulse})`}><circle r={44} fill={E.mustard} /><text y={18} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={56} fill={E.ink}>?</text></g></g>
    </svg></div>; };
const thread = (i: number): TB[] => { const out: TB[] = []; for (let j = 0; j < i; j++) if (SC[j].layout === 'texts') BEATS[j].filter((b) => b.show === 'text').forEach((b) => out.push({ ...b, t: -9 }));
  return out; };
const Texts: React.FC<{ items: TB[] }> = ({ items: own }) => { const t = useT();
  const items = own.filter((b, k) => own.findIndex((x) => x.title === b.title && x.sub === b.sub) === k);
  return <div style={{ position: 'absolute', left: 660, top: 150, width: 600, height: 760, borderRadius: 60, background: E.ink, padding: 22, boxShadow: '0 30px 60px rgba(0,0,0,0.25)' }}>
    <div style={{ width: '100%', height: '100%', borderRadius: 42, background: '#f7f2e8', padding: '70px 30px', display: 'flex', flexDirection: 'column', gap: 26 }}>
      {items.map((b) => { const me = (b.sub ?? '').toLowerCase() === 'ben'; const k = pop(t, b.t, 0.45);
        return <div key={`${b.sub}-${b.title}`} style={{ alignSelf: me ? 'flex-start' : 'flex-end', maxWidth: 430, scale: `${k}`, transformOrigin: me ? 'left bottom' : 'right bottom' }}>
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 28, color: E.sub, textAlign: me ? 'left' : 'right', marginBottom: 6 }}>{b.sub}</div>
          <div style={{ background: me ? E.coral : E.teal, color: me ? E.ink : '#fff', fontFamily: SANS, fontWeight: 800, fontSize: 38, lineHeight: 1.25, padding: '18px 26px', borderRadius: 28 }}>{b.title}</div></div>; })}
    </div></div>; };

const Label: React.FC<{ text?: string | null }> = ({ text }) => text ? <div style={{ position: 'absolute', right: 120, top: 46, background: E.ink, color: E.paper, fontFamily: SANS, fontWeight: 900, fontSize: 26, padding: '8px 18px', borderRadius: 10, letterSpacing: 1 }}>{text}</div> : null;

// sources: every line, de-duplicated, readable on a phone (ChatGPT final pass), visible from the first frame
const Foot: React.FC<{ lines: string[]; joined?: boolean; left?: number }> = ({ lines: raw, joined, left = 120 }) => { const lines = raw.filter((l, i) => raw.indexOf(l) === i); if (!lines.length) return null;
  if (joined) return <div style={{ position: 'absolute', left, right: 380, bottom: 64, fontFamily: SANS, fontWeight: 800, fontSize: 26, color: E.sub, lineHeight: 1.3 }}>Sources: {lines.join('  ·  ')}</div>;
  return <div style={{ position: 'absolute', left, right: 380, bottom: 64, fontFamily: SANS, fontWeight: 800, fontSize: 26, color: E.sub, lineHeight: 1.3 }}>
    {lines.map((l, i) => <div key={i}>{/^(Hypothetical|Illustrated|As of)/.test(l) ? l : `Source: ${l}`}</div>)}</div>; };

// ---------- picture: alternating slow pan + push, gentle float ----------
const Picture: React.FC<{ id: string; x: number; y: number; w: number; t0: number; dir: number; hide?: number }> = ({ id, x, y, w, t0, dir, hide = 0 }) => { const t = useT(); const k = ease(t, t0, 0.6);
  const p = Math.min(1, Math.max(0, (t - t0) / 12)); const z = 1.04 + 0.07 * p + 0.42 * hide; const px = dir * (p - 0.5) * 40 * (1 - hide) - hide * w * 0.17; const fy = Math.sin(t * 0.8) * 4;
  return <div style={{ position: 'absolute', left: x, top: y + (1 - k) * 30 + fy, width: w, height: w * 768 / 1344, overflow: 'hidden', borderRadius: 26, opacity: k, boxShadow: shadow, rotate: `${(1 - k) * dir * 1.5}deg` }}>
    <Img src={staticFile(IL(id))} style={{ width: '100%', height: '100%', objectFit: 'cover', scale: `${z}`, translate: `${px}px 0px` }} />
    {id === 'R8' && ['Insurance claims', 'Crashes', 'People killed'].map((l, j) => <div key={l} style={{ position: 'absolute', left: `${[21, 48.5, 79][j]}%`, top: '30%', translate: '-50% 0', scale: `${z}`, width: w * 0.22, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: w * 0.034, color: E.ink, lineHeight: 1.1 }}>{l}</div>)}</div>; };

// ---------- Priya / Ben reaction badges ----------
const Badge: React.FC<{ who: 'priya' | 'ben'; t0: number }> = ({ who: w, t0 }) => { const t = useT(); const k = pop(t, t0, 0.5); if (k <= 0) return null;
  const bob = Math.sin((t - t0) * 2.2) * 5; const left = w === 'priya';
  return <div style={{ position: 'absolute', [left ? 'left' : 'right']: 40, bottom: 175 + bob, width: 150, height: 150, scale: `${k}`, borderRadius: 75, border: `6px solid ${left ? E.green : E.coral}`, background: E.card, boxShadow: shadow, overflow: 'hidden' } as React.CSSProperties}>
    <Img src={staticFile(`driverless/${w}.png`)} style={{ width: '100%', height: '100%' }} /></div>; };

// ---------- count-up number ----------
// decimals follow the value itself (86.8 -> 1 place, 0.63 -> 2 places)
const dp = (x: number) => { const s = String(x); return s.includes('.') ? s.split('.')[1].length : 0; };
const fmt = (v: number, frac: boolean, d = 2) => frac ? v.toFixed(d) : Math.round(v).toLocaleString('en-US');
const CountUp: React.FC<{ value: number; t0: number; color: string; unit?: string | null; pre?: string }> = ({ value, t0, color: c0, unit, pre }) => { const t = useT(); const color = fig(c0);
  const k = interpolate(t, [t0, t0 + 1.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (x) => 1 - Math.pow(1 - x, 3) });
  const frac = !Number.isInteger(value);
  return <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 84, color, lineHeight: 1 }}>{pre ? <span style={{ fontSize: 44, fontFamily: SANS, fontWeight: 900 }}>{pre} </span> : null}{fmt(value * k, frac, dp(value))}{unit ? (/^[%+]/.test(unit) ? <>{unit[0]}<span style={{ fontSize: 40, fontFamily: SANS, fontWeight: 900 }}>{unit.slice(1)}</span></> : <span style={{ fontSize: 40, fontFamily: SANS, fontWeight: 900 }}> {unit}</span>) : null}</div>; };

// ---------- card with three entrance styles ----------
const Card: React.FC<{ b: TB; x: number; y: number; w: number; color: string; dim: number; style: number; quiet?: boolean }> = ({ b, x, y, w, color, dim, style: st0, quiet }) => { const t = useT();
  const style = quiet ? 3 : st0; const k = style === 1 ? pop(t, b.t, 0.45) : ease(t, b.t, 0.45);
  const tr = style === 0 ? `${(1 - k) * 80}px 0px` : style === 2 ? `0px ${(1 - k) * -40}px` : '0px 0px';
  const num = b.value != null && b.show !== 'bar', q = b.show === 'question'; const pre = num && /^(over|about|nearly|almost)$/i.test(b.title ?? '') ? b.title! : undefined;
  const longUnit = null;
  return <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: Math.min(1, k) * (q ? 1 : dim), translate: tr, scale: style === 1 ? `${0.6 + 0.4 * k}` : undefined, transformOrigin: 'left center',
    background: q && !quiet ? E.mustard : E.card, borderRadius: 18, borderLeft: q && !quiet ? undefined : `10px solid ${quiet ? E.grey : color}`, boxShadow: shadow, padding: '20px 28px' }}>
    {num && <CountUp value={b.value!} t0={quiet ? -9 : b.t} color={quiet ? E.ink : color} unit={b.unit} pre={pre} />}
    {b.title && !pre && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: num ? 38 : q ? 46 : 40, color: E.ink, lineHeight: 1.15, marginTop: num ? 8 : 0 }}>{b.title}</div>}
    {(b.sub || longUnit) && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: q ? E.ink : E.sub, marginTop: 8, lineHeight: 1.3 }}>{[longUnit, b.sub].filter(Boolean).join(' · ')}</div>}
  </div>; };

const BarChart: React.FC<{ bars: NonNullable<Scene['bars']>; t0: number; x: number; y: number; w: number; beats: TB[]; prev?: string[] }> = ({ bars, t0, x, y, w, beats, prev = [] }) => { const t = useT();
  const max = Math.max(...bars.rows.map((r) => Math.abs(r.value)), 1); const signed = bars.rows.some((r) => r.value < 0);
  // each row appears on the beat that names it (else in order from the start)
  const rowT = bars.rows.map((r, i) => { const key = r.label.split(' •')[0].toLowerCase(); const b = beats.find((x) => (x.title ?? '').toLowerCase().includes(key)); return prev.includes(r.label) ? -9 : b ? b.t : t0 + 0.4 + i * 0.6; });
  return <div style={{ position: 'absolute', left: x, top: y, width: w, background: E.card, borderRadius: 22, padding: '30px 40px', boxShadow: shadow, opacity: prev.length ? 1 : ease(t, t0, 0.4) }}>
    {bars.title && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: E.ink, marginBottom: 18 }}>{bars.title}</div>}
    {bars.rows.slice(0, 5).map((r, i) => { const k = ease(t, rowT[i], 1.1); const o = ease(t, rowT[i] - 0.1, 0.3);
      if (signed) { const half = 50, pct = (Math.abs(r.value) / max) * half * k;
        return <div key={i} style={{ marginBottom: 18, opacity: o }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: E.ink, marginBottom: 8 }}><span>{r.label}</span><span style={{ fontFamily: SERIF }}>{r.text ?? r.value}</span></div>
          <div style={{ position: 'relative', height: 32, background: '#efe9dc', borderRadius: 9 }}>
            <div style={{ position: 'absolute', left: '50%', top: -6, bottom: -6, width: 4, marginLeft: -2, background: E.ink }} />
            <div style={{ position: 'absolute', top: 0, bottom: 0, ...(r.value < 0 ? { right: '50%' } : { left: '50%' }), width: `${pct}%`, background: r.value < 0 ? E.teal : E.coral, borderRadius: 9 }} /></div></div>; }
      return <div key={i} style={{ marginBottom: 18, opacity: o }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: E.ink, marginBottom: 8 }}><span>{r.label}</span><span style={{ fontFamily: SERIF, opacity: k }}>{r.text ?? r.value}</span></div>
        <div style={{ height: 32, background: '#efe9dc', borderRadius: 9 }}><div style={{ width: `${(r.value / max) * 100 * k}%`, height: '100%', background: COL[i % COL.length], borderRadius: 9 }} /></div></div>; })}
    {bars.axis && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: E.sub, lineHeight: 1.25 }}>{bars.axis}{signed ? ' · left of the line = fewer, right = more' : ''}</div>}
  </div>; };

// turn beat: a mustard ring pulses out from the centre once
const TurnPulse: React.FC = () => { const t = useT(); const k = ease(t, 0.05, 0.9); if (k >= 1) return null;
  return <div style={{ position: 'absolute', left: 960 - 700 * k, top: 540 - 700 * k, width: 1400 * k, height: 1400 * k, borderRadius: '50%', border: `${14 * (1 - k)}px solid ${E.mustard}`, opacity: 1 - k }} />; };

// ---------- layout variety: steps (row with arrows), compare (two columns), board (pinned notes), quote ----------
const StepRow: React.FC<{ items: TB[]; all: TB[]; y: number }> = ({ items, all, y }) => { const t = useT(); const gap = 70; const w = (1680 - gap * 3) / 4;
  const tot = Math.min(4, all.length); const x0 = 120 + ((4 - tot) * (w + gap)) / 2;
  return <>{items.map((b, k) => { const kk = pop(t, b.t, 0.45); const x = x0 + k * (w + gap); const num = all.indexOf(b) + 1;
    return <React.Fragment key={b.t}>
      {k > 0 && <svg style={{ position: 'absolute', left: x - gap + 8, top: y + 90, width: gap - 16, height: 40, opacity: ease(t, b.t, 0.3) }} viewBox="0 0 54 40"><path d="M2 20 H38" stroke={E.sub} strokeWidth="6" strokeLinecap="round" /><path d="M34 8 L52 20 L34 32 Z" fill={E.sub} /></svg>}
      <div style={{ position: 'absolute', left: x, top: y, width: w, minHeight: 220, scale: `${0.7 + 0.3 * kk}`, opacity: Math.min(1, kk), background: E.card, borderRadius: 20, boxShadow: shadow, padding: '22px 24px', borderTop: `10px solid ${COL[(num - 1) % COL.length]}` }}>
        <div style={{ width: 54, height: 54, borderRadius: 27, background: COL[(num - 1) % COL.length], color: E.card, fontFamily: SERIF, fontWeight: 700, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{num}</div>
        {b.value != null && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 56, color: fig(COL[(num - 1) % COL.length]), lineHeight: 1, marginTop: 12 }}>{b.value.toLocaleString('en-US')}{b.unit ? <span style={{ fontSize: 30, fontFamily: SANS, fontWeight: 900 }}> {b.unit}</span> : null}</div>}
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 36, color: E.ink, lineHeight: 1.15, marginTop: 14 }}>{b.title}</div>
        {b.sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: E.sub, marginTop: 8, lineHeight: 1.3 }}>{b.sub}</div>}
      </div></React.Fragment>; })}</>; };

const Compare: React.FC<{ items: TB[]; all: TB[]; style: number; held?: string[]; pairNext?: boolean }> = ({ items: raw, all, style, held = [], pairNext }) => {
  const items = raw.map((b) => (held.includes(`${b.title}|${b.sub}`) ? { ...b, t: -9 } : b));
  const L = items.filter((b, k) => all.indexOf(raw[k]) % 2 === 0).slice(-2), R = items.filter((b, k) => all.indexOf(raw[k]) % 2 === 1).slice(-2);
  if (all.length === 1 && !pairNext) return <>{items.map((b) => <Card key={b.t} b={b} x={460} y={300} w={1000} color={E.teal} dim={1} style={style} />)}</>;
  return <>
    <div style={{ position: 'absolute', left: 950, top: 170, width: 6, height: 700, borderRadius: 3, background: E.line }} />
    {L.map((b, k) => <Card key={b.title ?? b.t} b={b} x={120} y={190 + k * 300} w={790} color={E.green} dim={1} style={style} />)}
    {R.map((b, k) => <Card key={b.title ?? b.t} b={b} x={1010} y={190 + k * 300} w={790} color={E.coral} dim={1} style={style} />)}
  </>; };

const BOARD_COLS = ['Evidence about driving', 'Getting help', 'Still unknown'];
const colOf = (b: TB) => { const x = `${b.title} ${b.sub ?? ''}`.toLowerCase();
  return /unknown|lives|odds|unresolved|trunk|how long|wait/i.test(x) ? 2 : /zzz|unresolved|recovery standard|return date|fix result/.test(x) ? 2 : /help|freeway|bus|blackout|stop|walker|wheelchair|support|crew|agent|outage|emergency/.test(x) ? 1 : 0; };
const boardCols = (items: TB[]): TB[][] => {
  // a beat titled with a column heading carries its note in the sub line (storyboard v3)
  const HEAD: Record<string, number> = { 'evidence about driving': 0, 'getting help': 1, 'still unknown': 2 };
  const notes = items.flatMap((b) => { const h = HEAD[(b.title ?? '').toLowerCase().replace(/[:.]$/, '').trim()];
    if (h === undefined) return [{ b, c: colOf(b) }]; return b.sub ? b.sub.split(' • ').map((x, k) => ({ b: { ...b, t: b.t + k * 0.6, title: x, sub: null }, c: h })) : []; });
  // drop a note whose words already sit inside another note (e.g. carried 'IIHS and Waymo: fewer injury crashes…')
  const norm = (x: string) => x.toLowerCase().replace(/\bthe\b/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const full = notes.map((n) => norm(`${n.b.title} ${n.b.sub ?? ''}`));
  const kept = notes.filter((n, k) => !notes.some((m, j) => j !== k && m.c === n.c && (full[j].includes(norm(n.b.title ?? '')) && full[j].length > full[k].length || (full[j] === full[k] && j < k))));
  // one note per idea: the mileage point is made once (ChatGPT step 8)
  const topic = (n: { b: TB }) => (/mileage/i.test(`${n.b.title} ${n.b.sub ?? ''}`) ? 'mileage' : null);
  const kept2 = kept.filter((n, k) => !topic(n) || !kept.some((m, j) => j > k && m.c === n.c && topic(m) === topic(n)));
  return [0, 1, 2].map((c) => kept2.filter((n) => n.b.title && n.c === c).map((n) => n.b).slice(-3)); };
const Board: React.FC<{ cols: TB[][] }> = ({ cols }) => { const t = useT();
  return <>
    <div style={{ position: 'absolute', left: 100, top: 150, width: 1720, height: 740, borderRadius: 28, background: '#e9dcc0', boxShadow: 'inset 0 0 0 10px #d9c8a4' }} />
    {BOARD_COLS.map((h, c) => <div key={h} style={{ position: 'absolute', left: 150 + c * 560, top: 180, width: 520, fontFamily: SANS, fontWeight: 900, fontSize: 30, letterSpacing: 1, color: [E.teal, E.coral, E.sub][c], textTransform: 'uppercase' }}>{h}</div>)}
    {cols.map((list, c) => list.map((b, r) => { const k = b.t < -0.5 ? 1 : pop(t, b.t, 0.5); const rot = [-1.5, 1.2, -0.8][(r + c) % 3];
      return <div key={`${c}-${b.title}`} style={{ position: 'absolute', left: 150 + c * 560, top: 236 + r * 214, width: 520, minHeight: 150, scale: `${k}`, rotate: `${rot}deg`, background: b.show === 'question' ? E.mustard : E.card, borderRadius: 10, boxShadow: '0 14px 26px rgba(60,40,10,0.18)', padding: '22px 26px 18px', opacity: r < list.length - 1 ? 0.92 : 1 }}>
        <div style={{ position: 'absolute', left: 246, top: -12, width: 28, height: 28, borderRadius: 14, background: [E.teal, E.coral, E.grey][c], boxShadow: '0 3px 6px rgba(0,0,0,0.2)' }} />
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 36, color: E.ink, lineHeight: 1.15 }}>{b.title}</div>
        {b.sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: b.show === 'question' ? E.ink : E.sub, marginTop: 8, lineHeight: 1.2 }}>{b.sub}</div>}
      </div>; }))}</>; };
const BoardOld: React.FC<{ items: TB[]; all: TB[] }> = ({ items, all }) => { const t = useT();
  return <>
    <div style={{ position: 'absolute', left: 100, top: 150, width: 1720, height: 760, borderRadius: 28, background: '#e9dcc0', boxShadow: 'inset 0 0 0 10px #d9c8a4' }} />
    {items.slice(-4).map((b) => { const j = all.indexOf(b) % 4; const k = pop(t, b.t, 0.5); const rot = [-2.5, 2, -1.5, 3][j];
      return <div key={b.t} style={{ position: 'absolute', left: 170 + (j % 2) * 820, top: 200 + Math.floor(j / 2) * 340, width: 760, minHeight: 250, scale: `${k}`, rotate: `${rot}deg`, background: b.show === 'question' ? E.mustard : E.card, borderRadius: 10, boxShadow: '0 14px 26px rgba(60,40,10,0.18)', padding: '34px 34px 24px' }}>
        <div style={{ position: 'absolute', left: 360, top: -12, width: 28, height: 28, borderRadius: 14, background: COL[j], boxShadow: '0 3px 6px rgba(0,0,0,0.2)' }} />
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 42, color: E.ink, lineHeight: 1.15 }}>{b.title}</div>
        {b.sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 28, color: b.show === 'question' ? E.ink : E.sub, marginTop: 10 }}>{b.sub}</div>}
      </div>; })}</>; };

const Quote: React.FC<{ items: TB[] }> = ({ items }) => { const t = useT(); if (!items.length) return null;
  const qs = items.filter((b) => b.show === 'quote'); const after = items.filter((b) => b.show !== 'quote').slice(-1)[0]; const k = ease(t, items[0].t, 0.6);
  return <div style={{ position: 'absolute', left: 200, right: 200, top: 230, opacity: k, translate: `0px ${(1 - k) * 30}px`, textAlign: 'center' }}>
    {qs.length > 0 && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 60, color: E.ink, lineHeight: 1.25 }}>{qs.map((b) => <span key={b.t} style={{ opacity: ease(t, b.t, 0.5) }}>{b.title}{b.sub ? ` ${b.sub}` : ''} </span>)}</div>}
    {after && <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 34, color: E.sub, marginTop: 30, opacity: ease(t, after.t, 0.5) }}>— {after.title}{after.sub ? ` · ${after.sub}` : ''}</div>}
  </div>; };

// text-led scene: number, words and sub-line together (MUST 3); plain type in quiet scenes
const HeadBlock: React.FC<{ b: TB; quiet: boolean }> = ({ b, quiet }) => { const t = useT(); const k = ease(t, b.t, 0.5);
  return <div style={{ position: 'absolute', left: 160, right: 160, top: 300, textAlign: 'center', opacity: k, translate: `0px ${quiet ? 0 : (1 - k) * 24}px` }}>
    {b.value != null && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 120, color: quiet ? E.ink : E.teal, lineHeight: 1 }}>{/^(over|about)$/i.test(b.title ?? '') ? <span style={{ fontSize: 56, fontFamily: SANS, fontWeight: 900 }}>{b.title} </span> : null}{b.value.toLocaleString('en-US')}{b.unit ? <span style={{ fontSize: 44, fontFamily: SANS, fontWeight: 900 }}> {b.unit}</span> : null}</div>}
    {!(b.value != null && /^(over|about)$/i.test(b.title ?? '')) && <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: b.value != null ? 56 : 80, color: E.ink, lineHeight: 1.12, marginTop: 16 }}>{b.title}</div>}
    {b.sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 36, color: E.sub, marginTop: 18 }}>{b.sub}</div>}
  </div>; };

// caption inside a full picture: title plus its second line (ChatGPT final pass)
const FullTag: React.FC<{ b: TB }> = ({ b }) => { const t = useT(); const k = pop(t, b.t, 0.45); const q = b.show === 'question';
  return <div style={{ position: 'absolute', left: 960, bottom: 1080 - (130 + 1240 * 768 / 1344) + 26, translate: '-50% 0', scale: `${k}`, maxWidth: 1100, textAlign: 'center', background: q ? E.mustard : E.ink, color: q ? E.ink : E.paper, borderRadius: 14, padding: '12px 30px 14px' }}>
    <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 38, letterSpacing: 1 }}>{b.title!.toUpperCase()}</div>
    {b.sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, marginTop: 4, opacity: 0.9 }}>{b.sub}</div>}</div>; };

// harm scenes: steady plain lines, no arrows, colours, pop-ins or question boxes
const Plain: React.FC<{ items: TB[] }> = ({ items }) => { const t = useT();
  return <div style={{ position: 'absolute', left: 260, right: 260, top: 250 }}>{items.slice(-3).map((b) => <div key={b.t} style={{ opacity: ease(t, b.t, 0.6), marginBottom: 46 }}>
    <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 58, color: E.ink, lineHeight: 1.15 }}>{b.value != null ? `${b.value.toLocaleString('en-US')} ${b.unit ?? ''} · ` : ''}{b.title}</div>
    {b.sub && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: E.sub, marginTop: 10 }}>{b.sub}</div>}</div>)}</div>; };

// fare quotes: four equal cards in fixed slots, each on its spoken beat
const Quotes: React.FC<{ bars: NonNullable<Scene['bars']>; beats: TB[]; held: boolean }> = ({ bars, beats, held }) => { const t = useT();
  const rows = bars.rows.slice(0, 4); const w = 380, gap = 40, x0 = (1920 - (4 * w + 3 * gap)) / 2;
  return <>{bars.title && <div style={{ position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 44, color: E.ink }}>{bars.title}</div>}
    {rows.map((r, i) => { const key = r.label.split(' (')[0].toLowerCase(); const b = beats.find((x) => (x.title ?? '').toLowerCase().includes(key)); const t0 = held ? -9 : b ? b.t : 0.4 + i * 0.6; const k = pop(t, t0, 0.45);
      return <div key={r.label} style={{ position: 'absolute', left: x0 + i * (w + gap), top: 300, width: w, height: 300, scale: `${k}`, background: E.card, borderRadius: 22, boxShadow: shadow, borderTop: `12px solid ${COL[i % COL.length]}`, padding: '34px 30px', textAlign: 'center' }}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 86, color: fig(COL[i % COL.length]), lineHeight: 1 }}>${r.value.toFixed(2)}</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: E.ink, marginTop: 26 }}>{r.label.split(' (')[0]}</div>
        {r.label.includes('(') && <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: E.sub, marginTop: 8 }}>{r.label.split(' (')[1].replace(')', '')}</div>}</div>; })}
    {bars.axis && <div style={{ position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: SANS, fontWeight: 800, fontSize: 34, color: E.sub }}>{bars.axis}</div>}</>; };

// notes already pinned earlier in the chapter stay on the board (persistent summary, ChatGPT entertainment MUST 4)
const boardBefore = (i: number): TB[] => { const out: TB[] = []; for (let j = 0; j < i; j++) { const heads = SC[j].beats.some((b) => /^(evidence about driving|getting help|still unknown)$/i.test((b.title ?? '').trim())); if ((SC[j].layout !== 'board' && !heads) || QUIET.has(SC[j].n)) continue; words(j).forEach((b) => out.push({ ...b, t: -9, src: SC[j].sources })); } return out; };
const SceneView: React.FC<{ s: Scene; i: number; first: boolean }> = ({ s, i, first }) => { const t = useT();
  const bs = BEATS[i]; const ws = words(i); const dir = i % 2 ? 1 : -1; const style = s.n % 3;
  const off = 0; const quiet = QUIET.has(s.n);
  let pic: string | null = s.illos[0] ?? null; let picT = off;
  bs.forEach((b) => { if (b.illo && t >= b.t) { pic = b.illo; picT = Math.max(off, b.t); } });
  // a 'none' beat clears the words before it (e.g. the like-ask tag in scene 13)
  const lastNone = bs.filter((b) => b.show === 'none' && t >= b.t).reduce((m, b) => Math.max(m, b.t), -1);
  const rowKeys = (s.bars?.rows ?? []).map((r) => r.label.split(' •')[0].toLowerCase());
  const dup = (b: TB) => s.layout === 'bars' && (b.show === 'bar' || rowKeys.some((k) => (b.title ?? '').toLowerCase().includes(k)));
  const shown = ws.filter((b) => t >= b.t && b.t >= lastNone && !dup(b)); const visible = shown.slice(-3);
  const head = (s.layout === 'title' || s.kind === 'T') && !(s.illos.length && !QUIET.has(s.n));
  const L = QUIET.has(s.n) ? 'plain' : s.layout; const special = L === 'steps' || L === 'compare' || L === 'board' || L === 'quote' || L === 'plain' || L === 'quotes' || L === 'texts';
  // harm rule (storyboard scene 41): a reconstruction picture clears before the incident account
  const harm = s.kind === 'T' && s.label === 'Illustrated reconstruction';
  const firstWord = ws[0]?.t ?? 1e9;
  const preBoard = L === 'board' && !!pic && t < firstWord; // board scenes open on their picture (curb callback, MUST 2)
  const hasPic = !!pic && L !== 'bars' && !(harm && t >= firstWord) && !(quiet && !harm) && (L !== 'board' || preBoard);
  const inset = hasPic && special && !preBoard;
  const full = L === 'illo-full' || (harm && t < firstWord) || preBoard;
  // alternate the picture side scene to scene so consecutive scenes don't look the same
  const picLeft = i % 2 === 0;
  const picX = full ? 260 : picLeft ? 100 : 920, cardX = hasPic && !full ? (picLeft ? 1060 : 120) : 120, cardW = hasPic && !full ? 740 : 1680;
  // badges follow the riders' point of view: only in the hypothetical Priya/Ben story, never on reported events or statistics (ChatGPT answer 2)
  const story = (s.label ?? '').startsWith('Hypothetical') && !quiet;
  const nm = who(s); const qOn = shown.some((b) => b.show === 'question'); const qT = ws.find((b) => b.show === 'question')?.t ?? 0;
  const named = nm.priya || nm.ben;
  const w = s.who ? { priya: story && s.who === 'priya', ben: story && s.who === 'ben' } : { priya: story && (nm.priya || (!named && qOn)), ben: story && (nm.ben || (!named && qOn)) };
  const bT = named ? 0.4 : qT;
  // the empty seat stays in view through the opening numbers (scenes 2-4, MUST 2)
  const seat = false; // 17-min opening device, not used in the one-ride cut
  const clockFull = !!s.clock && !quiet && full; const pw = clockFull ? 1160 : 1240, py = clockFull ? 175 : 130, px0 = clockFull ? 380 : 340;
  const hideBike = pic === 'R6' && s.bike === 'hide' ? 1 : pic === 'R6' && s.bike === 'show' ? 1 - ease(t, (bs[0]?.t ?? 0) + 0.3, 1.2) : 0;
  const bt = (re: RegExp, dflt: number) => bs.find((b) => re.test(`${b.title ?? ''}`))?.t ?? dflt;
  const diag = s.diagram ? { riderT: bt(/seated/i, -9), inT: bt(/goes in the trunk/i, -9), outT: bt(/own bag/i, 1e9), askT: bt(/\?$/, 1e9) } : null;
  const cols = L === 'board' && !preBoard ? boardCols([...boardBefore(i), ...shown.map((b) => ({ ...b, src: s.sources }))]) : null;
  const footLines = cols ? cols.flat().flatMap((b) => b.src ?? s.sources).filter((l) => !/^Hypothetical/.test(l)) : s.sources;
  const benOn = w.ben && !s.msg;
  return <><Paper still={quiet} />
    <Strip chapter={s.chapter} /><Label text={s.label} />
    {s.folder != null && <Folders on={s.folder} quiet={quiet} />}
    {s.stop != null && !quiet && <Trip i={i} />}
    {seat && <div style={{ position: 'absolute', left: 1540, top: 720, width: 260, height: 190 }}><Picture id="R2" x={0} y={0} w={260} t0={0} dir={1} /><div style={{ position: 'absolute', left: 0, top: 154, width: 260, textAlign: 'center', fontFamily: SANS, fontWeight: 900, fontSize: 22, color: E.sub }}>still waiting at the curb</div></div>}
    {hasPic && !inset && (diag ? <Trunk item={s.diagram!} x={full ? px0 : picX} y={full ? py : 170} w={full ? pw : 900} t0={0} {...diag} /> : <Picture id={pic!} x={full ? px0 : picX} y={full ? py : 170} w={full ? pw : 900} t0={picT} dir={dir} hide={hideBike} />)}
    {s.path && pic === 'R11' && <Path shifted={clockFull} />}
    {inset && L !== 'board' && L !== 'quote' && <Picture id={pic!} x={1340} y={L === 'steps' ? 150 : 700} w={460} t0={picT} dir={dir} />}
    {s.layout === 'bars' && s.bars && <BarChart bars={s.bars} t0={off + 0.2} x={120} y={170} w={1100} beats={ws} prev={i > 0 && SC[i - 1].layout === 'bars' ? (SC[i - 1].bars?.rows ?? []).map((r) => r.label) : []} />}
    {L === 'steps' && <StepRow items={shown.slice(-4)} all={ws} y={hasPic ? 520 : 400} />}
    {L === 'compare' && <Compare items={shown} all={ws} style={style} held={i > 0 && SC[i - 1].layout === 'compare' ? SC[i - 1].beats.map((b) => `${b.title}|${b.sub}`) : []} pairNext={SC[i + 1]?.layout === 'compare'} />}
    {cols && <Board cols={cols} />}
    {L === 'plain' && <Plain items={shown} />}
    {L === 'quotes' && s.bars && <Quotes bars={s.bars} beats={ws} held={s.layout === 'quotes' && !s.bars.rows.some((r) => ws.some((b) => (b.title ?? '').toLowerCase().includes(r.label.split(' (')[0].toLowerCase())))} />}
    {L === 'quotes' && s.illos.length === 0 && visible.length > 0 && !s.bars?.rows.some((r) => ws.some((b) => (b.title ?? '').toLowerCase().includes(r.label.split(' (')[0].toLowerCase()))) && <div style={{ position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center' }}>{visible.slice(-2).map((b) => <div key={b.t} style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 46, color: E.ink, marginBottom: 12, opacity: ease(t, b.t, 0.4) }}>{b.title}</div>)}</div>}
    {L === 'quote' && <Quote items={shown} />}
    {L === 'texts' && <Texts items={[...thread(i), ...shown].filter((b, k, a) => a.findIndex((x) => x.title === b.title && x.sub === b.sub) === k)} />}
    {special ? null : head && visible.length > 0 ? <HeadBlock b={visible[visible.length - 1]} quiet={quiet} /> :
      full ? visible.slice(-1).map((b) => <FullTag key={b.t} b={b} />) :
      visible.map((b, k) => { const x = s.layout === 'bars' ? 1300 : cardX, cw = s.layout === 'bars' ? 500 : cardW;
        return <Card key={b.t + (b.title ?? '')} b={b} x={x} y={170 + k * 225} w={cw} color={COL[ws.indexOf(b) % COL.length]} dim={k === visible.length - 1 ? 1 : 0.75} style={style} quiet={quiet} />; })}
    {w.priya && <Badge who="priya" t0={bT} />}{benOn && <Badge who="ben" t0={bT + 0.25} />}
    {s.clock && !quiet && <Clock text={s.clock} held={i > 0 && SC[i - 1].clock === s.clock} />}
    {s.msg && !quiet && <Msg m={s.msg} held={i > 0 && !!SC[i - 1].msg} />}
    <Foot lines={footLines} joined={!!cols} left={w.priya ? 230 : 120} />
  </>; };

// ---------- sound effects (quiet; under the voice) ----------
const Sfx: React.FC<{ name: string; at: number; vol: number }> = ({ name, at, vol }) =>
  <Sequence from={Math.max(0, Math.round(at * FPS))} durationInFrames={60}><Audio src={staticFile(`driverless/sfx/${name}.wav`)} volume={vol} /></Sequence>;

export const DL_FRAMES = Math.round((DURATION + 0.4) * FPS);
export const DriverlessLong: React.FC<{ withAudio?: boolean; sfx?: boolean }> = ({ withAudio = true, sfx = true }) => { useEFonts();
  const st = START.map((x) => Math.round(x * FPS));
  const cues: { name: string; at: number; vol: number }[] = [];
  if (sfx) SC.forEach((s, i) => { const first = i === 0 || SC[i - 1].chapter !== s.chapter;
    if (QUIET.has(s.n)) return;
    if (first && i > 0) cues.push({ name: 'swish', at: START[i], vol: 0.12 });
    if (REVEAL.has(s.n)) { const q = words(i).find((b) => b.show === 'question') ?? words(i)[0]; if (q) cues.push({ name: 'ding', at: START[i] + q.t, vol: 0.06 }); }
  });
  return <>
    {SC.map((s, i) => <Sequence key={s.n} from={st[i]} durationInFrames={(i < SC.length - 1 ? st[i + 1] : DL_FRAMES) - st[i]}>
      <SceneView s={s} i={i} first={i === 0 || SC[i - 1].chapter !== s.chapter} /></Sequence>)}
    {withAudio && <Audio src={staticFile('driverless/voice.wav')} />}
    {withAudio && cues.map((c, k) => <Sfx key={k} {...c} />)}
  </>; };
