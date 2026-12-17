// The Silver Line / Garis Perak, the complete story as ONE widescreen Long (1920x1080), Indonesian master + English dub.
// Painted 16:9 pictures, one slow push/pull each, soft crossfades. Story title over the opening picture, a chapter title
// at the start of each part (lower left, not read aloud), captions at the bottom, signs/papers/screens lettered per language.
// No animated mouths or blinks (user 2026-12-07). Audio is mixed afterwards by build_long.sh.
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';
import { LONG } from './long';

type Lang = 'id' | 'en';
type Seg = { panel: string; start: number };
type Ov = { text: Record<Lang, string>; x: number; y: number; w?: number; size?: number; color?: string; bg?: string; rot?: number; font?: string; weight?: number; align?: 'left' | 'center' };
type LongData = {
  lamp: Record<string, number[]>; overlay: Record<string, Ov[]>;
  lang: Record<string, { end: number; segs: Seg[]; parts: [number, string][]; caps: [string, string, number, number][] }>;
};
const D = LONG as unknown as LongData;
export const longTotal = (lang: Lang) => D.lang[lang].end + 4.0;

const FPS = 30;
const SANS = '"Segoe UI", Helvetica, Arial, sans-serif';
const SILVER = '#d8dde4', WARM = '#e8c27a', PALE = '#f6f0e4';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const WHO_COL: Record<string, string> = { LENA: '#ffffff', DAMAR: '#ffd9a0', NISA: '#ffe98a', RATIH: '#b9d3ff', 'BU SARI': '#f6b8a8', RUDI: '#c8f0c0' };
const WHO_NAME: Record<Lang, Record<string, string>> = {
  id: { DOKTER: 'DOKTER', PEMBELI: 'PEMBELI', JUBIR: 'JURU BICARA', NELAYAN: 'NELAYAN' },
  en: { DOKTER: 'DOCTOR', PEMBELI: 'BUYER', JUBIR: 'SPOKESMAN', NELAYAN: 'FISHERMAN' },
};
const TITLE: Record<Lang, [string, string]> = { id: ['GARIS PERAK', 'CERITA LENGKAP'], en: ['THE SILVER LINE', 'THE COMPLETE STORY'] };
const PART: Record<Lang, string> = { id: 'BAGIAN', en: 'PART' };

const Panel: React.FC<{ seg: Seg; idx: number; a: number; b: number; t: number; f: number; lang: Lang }> = ({ seg, idx, a, b, t, f, lang }) => {
  const q = interpolate(t, [a, b], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const inward = idx % 2 === 0;
  const s = inward ? 1.02 + 0.06 * q : 1.08 - 0.06 * q;
  const ox = 50 + ((idx % 3) - 1) * 8 * q;
  const lamp = D.lamp[seg.panel];
  const flick = 0.55 + 0.25 * Math.sin(f / 3.1) * Math.sin(f / 7.3 + 1) + 0.1 * Math.sin(f / 1.7);
  const ovs = D.overlay[seg.panel] ?? [];
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `${ox}% 45%` }}>
      <Img src={staticFile(`silverline/long/${seg.panel}.png`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      {lamp && <div style={{ position: 'absolute', left: `${lamp[0] * 100}%`, top: `${lamp[1] * 100}%`, width: 700, height: 700, marginLeft: -350, marginTop: -350,
        borderRadius: '50%', mixBlendMode: 'screen', opacity: flick * 0.5,
        background: 'radial-gradient(circle, rgba(255,190,100,0.5) 0%, rgba(255,150,60,0.16) 35%, rgba(0,0,0,0) 70%)' }} />}
      {ovs.map((o, k) => (
        <div key={k} style={{ position: 'absolute', left: `${o.x * 100}%`, top: `${o.y * 100}%`, width: `${(o.w ?? 0.3) * 100}%`, transform: `translate(-50%, -50%) rotate(${o.rot ?? 0}deg)`,
          textAlign: o.align ?? 'center', fontFamily: o.font ?? SANS, fontWeight: o.weight ?? 700, fontSize: o.size ?? 30, lineHeight: 1.25, color: o.color ?? 'rgba(30,36,48,0.88)',
          background: o.bg, padding: o.bg ? '6px 12px' : 0, whiteSpace: 'pre-line' }}>{o.text[lang]}</div>
      ))}
    </AbsoluteFill>
  );
};

type Cap = { text: string; s: number; e: number; who: string };
const chunk = (caps: [string, string, number, number][]): Cap[] => {
  const out: Cap[] = [];
  for (const [who, text, s, e] of caps) {
    const clean = text.replace(/\((beat|long)\)/g, '').replace(/\s+/g, ' ').trim();
    const chunks: string[] = []; let cur = '';
    for (const w of clean.split(' ')) {
      if (cur && (cur + ' ' + w).length > 46) { chunks.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
      if (/[.?!]["”]?$/.test(w) && cur.length > 20) { chunks.push(cur); cur = ''; }
    }
    if (cur) chunks.push(cur);
    const total = chunks.reduce((k, c) => k + c.length, 0); let t0 = s;
    for (const c of chunks) { const d = (e - s) * c.length / total; out.push({ text: c, s: t0, e: t0 + d, who }); t0 += d; }
  }
  return out;
};

export const SilverLong: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const d = D.lang[lang]; const end = d.end;
  const caps = React.useMemo(() => chunk(d.caps), [d]);
  const c = t <= end ? caps.find((x) => t >= x.s && t < x.e + 0.15) : undefined;
  const titleO = interpolate(t, [0.2, 0.8, 5.0, 5.8], [0, 1, 1, 0], clamp);
  const part = [...d.parts].reverse().find(([s]) => t >= s - 0.3);
  const partO = part && part[0] > 1 ? interpolate(t, [part[0] - 0.3, part[0] + 0.4, part[0] + 3.6, part[0] + 4.4], [0, 1, 1, 0], clamp) : 0;
  const endO = interpolate(t, [end, end + 1.2], [0, 1], clamp);
  const [tn, ts] = TITLE[lang];
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {d.segs.map((seg, i) => {
        const a = seg.start, b = i + 1 < d.segs.length ? d.segs[i + 1].start + 0.5 : end + 4;
        if (t < a || t >= b) return null;
        const o = i === 0 ? 1 : interpolate(t, [a, a + 0.5], [0, 1], clamp);
        return <AbsoluteFill key={i} style={{ opacity: o, overflow: 'hidden' }}><Panel seg={seg} idx={i} a={a} b={b} t={t} f={f} lang={lang} /></AbsoluteFill>;
      })}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 68%, rgba(0,0,0,0.6) 100%)' }} />
      {titleO > 0 && (
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity: titleO }}>
          <div style={{ padding: '30px 120px 36px', textAlign: 'center', background: 'radial-gradient(ellipse, rgba(6,8,13,0.78) 0%, rgba(6,8,13,0.55) 60%, rgba(6,8,13,0) 100%)' }}>
            <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 120, letterSpacing: 10, color: PALE, lineHeight: 1.0, textShadow: `0 0 34px ${SILVER}88, 0 4px 14px #000` }}>{tn}</div>
            <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, letterSpacing: 10, color: WARM, marginTop: 20, textShadow: '0 3px 10px #000' }}>{ts}</div>
          </div>
        </AbsoluteFill>
      )}
      {partO > 0 && part && (
        <div style={{ position: 'absolute', left: 80, top: 70, padding: '14px 26px 16px', opacity: partO, background: 'rgba(6,8,13,0.72)', borderLeft: `8px solid ${SILVER}` }}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, letterSpacing: 7, color: SILVER }}>{PART[lang]} {d.parts.indexOf(part) + 1}</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 48, color: PALE, letterSpacing: 1 }}>{part[1]}</div>
        </div>
      )}
      {c && (
        <div style={{ position: 'absolute', left: 160, right: 160, bottom: 64, textAlign: 'center' }}>
          {c.who !== 'LENA' && <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, letterSpacing: 6, color: WHO_COL[c.who] ?? '#e6e6e6', opacity: 0.9, marginBottom: 4, textShadow: '0 2px 8px #000' }}>{WHO_NAME[lang][c.who] ?? c.who}</div>}
          <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 50, lineHeight: 1.15, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '8px #06080d', paintOrder: 'stroke fill', textShadow: '0 5px 16px rgba(0,0,0,0.8)' }}>{c.text}</span>
        </div>
      )}
      {endO > 0 && (
        <AbsoluteFill style={{ background: `rgba(6,8,13,${0.88 * endO})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center', opacity: endO }}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 40, letterSpacing: 14, color: SILVER }}>{tn}</div>
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 110, color: PALE, marginTop: 20 }}>{lang === 'id' ? 'TAMAT' : 'THE END'}</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
