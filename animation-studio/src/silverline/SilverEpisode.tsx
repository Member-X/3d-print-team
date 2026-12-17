// The Silver Line / Garis Perak (Kisses & Crimes original, Indonesian master + English dub), 1080x1920.
// Painterly frames (ComfyUI). Faces talk by swapping repainted variants of the same painting (<panel>_<SPEAKER>_{m1,m2,eyes}.png):
// mouth follows the voice loudness on lines marked as on-screen in panels.json, eyes close for blinks.
// One slow push/pull per picture, title over the opening shot (not read aloud), episode badge always on screen, end card.
// Audio (voice) is mixed afterwards with music by the build script.
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';
import { EP as EP01 } from './ep01';

type Lang = 'id' | 'en';
type Seg = { panel: string; start: number; talk: (string[] | number)[][] };
type EpData = { title: Record<string, string[]>; lamp: Record<string, number[]>; overlay: Record<string, { text: string; x: number; y: number }>;
  faces: Record<string, Record<string, string[]>>;
  lang: Record<string, { end: number; segs: Seg[]; amp: number[]; caps: [string, string, number, number][] }> };
const EPS: Record<number, EpData> = { 1: EP01 as unknown as EpData };
export const slNums = () => Object.keys(EPS).map(Number);
export const slTotal = (num: number, lang: Lang) => EPS[num].lang[lang].end + 3.0; // + end card

const FPS = 30;
const SANS = '"Segoe UI", Helvetica, Arial, sans-serif';
const SILVER = '#d8dde4', WARM = '#e8c27a', PALE = '#f6f0e4';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const NEXT: Record<Lang, string[]> = {
  id: ['', 'IKAN HARI MINGGU', 'TANGKAPAN MUSIM LALU', 'NAMAKU DI DINDING', 'DUA TANGGAL', 'KENAPA DIA MENYIMPANNYA', 'KIRIMAN TERAKHIR', 'BIARKAN DI LAYAR', 'SATU HARI MINGGU LAGI', 'KURSI YANG KOSONG', 'TARIK KENCANG'],
  en: ['', 'SUNDAY FISH', "LAST SEASON'S CATCH", 'HER NAME ON THE WALL', 'TWO DATES', 'WHY SHE KEPT IT', 'THE LAST DELIVERY', 'LEAVE IT ON THE SCREEN', 'ONE MORE SUNDAY', 'THE EMPTY CHAIR', 'PULL IT TIGHT'],
};
const WHO_COL: Record<string, string> = { LENA: '#ffffff', DAMAR: '#ffd9a0', NISA: '#ffe98a', RATIH: '#b9d3ff', 'BU SARI': '#f6b8a8' };

const Panel: React.FC<{ ep: EpData; tag: string; seg: Seg; idx: number; a: number; b: number; t: number; f: number; lang: Lang }> = ({ ep, tag, seg, idx, a, b, t, f, lang }) => {
  const d = ep.lang[lang];
  const q = interpolate(t, [a, b], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const inward = idx % 2 === 0;
  const s = inward ? 1.02 + 0.08 * q : 1.10 - 0.08 * q;
  const ox = 50 + ((idx % 3) - 1) * 6 * q;
  const faces = ep.faces[seg.panel] ?? {};
  const amp = d.amp[Math.min(d.amp.length - 1, f)] ?? 0;
  const speaking = seg.talk.find((x) => t >= (x[1] as number) && t <= (x[2] as number));
  const who = speaking ? (speaking[0] as string[]) : [];
  const src = (n: string) => staticFile(`silverline/${tag}/${n}.png`);
  const layer = (n: string, on: boolean) => <Img key={n} src={src(n)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: on ? 1 : 0 }} />;
  const lamp = ep.lamp[seg.panel];
  const flick = 0.55 + 0.25 * Math.sin(f / 3.1) * Math.sin(f / 7.3 + 1) + 0.1 * Math.sin(f / 1.7);
  const ov = ep.overlay[seg.panel];
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `${ox}% 40%` }}>
      <Img src={src(seg.panel)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      {Object.entries(faces).map(([sp, vars], k) => {
        const talking = who.includes(sp);
        const mouth = talking ? (amp > 0.5 ? 2 : amp > 0.16 ? 1 : 0) : 0;
        const p = (f + k * 53 + idx * 17) % 112; const blink = p < 4 && mouth === 0;
        return <React.Fragment key={sp}>
          {/* mouths off: user 2026-12-07 'I don't like the animated mouths, it looks odd'. Blinks stay. */}
          {/* blinks off too: user 2026-12-07 'strange twitching on the eyes... needs to get removed'. Faces are still pictures. */}
        </React.Fragment>;
      })}
      {lamp && <div style={{ position: 'absolute', left: `${lamp[0] * 100}%`, top: `${lamp[1] * 100}%`, width: 760, height: 760, marginLeft: -380, marginTop: -380,
        borderRadius: '50%', mixBlendMode: 'screen', opacity: flick * 0.5,
        background: 'radial-gradient(circle, rgba(255,190,100,0.5) 0%, rgba(255,150,60,0.16) 35%, rgba(0,0,0,0) 70%)' }} />}
      {ov && <div style={{ position: 'absolute', left: 0, right: 0, top: `${ov.y * 100}%`, textAlign: 'center', fontFamily: 'Georgia, serif', fontSize: 40,
        letterSpacing: 3, color: 'rgba(40,52,70,0.82)', transform: 'rotate(-4deg)' }}>{ov.text}</div>}
    </AbsoluteFill>
  );
};

type Cap = { text: string; s: number; e: number; who: string };
const chunk = (caps: [string, string, number, number][]): Cap[] => {
  const out: Cap[] = [];
  for (const [who, text, s, e] of caps) {
    const chunks: string[] = []; let cur = '';
    for (const w of text.split(' ')) {
      if (cur && (cur + ' ' + w).length > 24) { chunks.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
      if (/[.?!,]["”]?$/.test(w) && cur.length > 12) { chunks.push(cur); cur = ''; }
    }
    if (cur) chunks.push(cur);
    const total = chunks.reduce((k, c) => k + c.length, 0); let t0 = s;
    for (const c of chunks) { const d = (e - s) * c.length / total; out.push({ text: c, s: t0, e: t0 + d, who }); t0 += d; }
  }
  return out;
};

export const SilverEpisode: React.FC<{ num: number; lang: Lang }> = ({ num, lang }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const ep = EPS[num]; const d = ep.lang[lang]; const tag = `ep${String(num).padStart(2, '0')}`;
  const end = d.end;
  const caps = React.useMemo(() => chunk(d.caps), [d]);
  const c = t <= end ? caps.find((x) => t >= x.s && t < x.e + 0.15) : undefined;
  const [name, sub] = ep.title[lang];
  const titleO = interpolate(t, [0.15, 0.55, 4.3, 4.8], [0, 1, 1, 0], clamp);
  const badgeO = interpolate(t, [4.4, 4.9], [0, 1], clamp);
  const endO = interpolate(t, [end - 0.2, end + 0.5], [0, 1], clamp);
  const last = num === 10;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {d.segs.map((seg, i) => {
        const a = seg.start, b = i + 1 < d.segs.length ? d.segs[i + 1].start + 0.35 : end + 3;
        if (t < a || t >= b) return null;
        const o = i === 0 ? 1 : interpolate(t, [a, a + 0.35], [0, 1], clamp);
        return <AbsoluteFill key={i} style={{ opacity: o, overflow: 'hidden' }}><Panel ep={ep} tag={tag} seg={seg} idx={i} a={a} b={b} t={t} f={f} lang={lang} /></AbsoluteFill>;
      })}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 66%, rgba(0,0,0,0.62) 100%)' }} />
      {titleO > 0 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: 250, padding: '26px 40px 30px', textAlign: 'center', opacity: titleO,
          background: 'linear-gradient(rgba(6,8,13,0), rgba(6,8,13,0.8) 20%, rgba(6,8,13,0.8) 80%, rgba(6,8,13,0))' }}>
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 104, letterSpacing: 6, color: PALE, lineHeight: 1.0, textShadow: `0 0 30px ${SILVER}88, 0 4px 14px #000` }}>{name}</div>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: sub.length > 30 ? 32 : 38, letterSpacing: 5, color: WARM, marginTop: 18, textShadow: '0 3px 10px #000' }}>{sub}</div>
        </div>
      )}
      <div style={{ position: 'absolute', left: 56, top: 110, padding: '12px 22px', opacity: badgeO * (1 - endO), background: 'rgba(6,8,13,0.8)', borderLeft: `8px solid ${SILVER}` }}>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 22, letterSpacing: 5, color: SILVER }}>{name}</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 50, color: PALE, letterSpacing: 2 }}>EPISODE {num}</div>
      </div>
      {c && (
        <div style={{ position: 'absolute', left: 60, right: 60, top: 1500, textAlign: 'center', transform: `scale(${interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp)})` }}>
          {c.who !== 'LENA' && <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, letterSpacing: 6, color: WHO_COL[c.who] ?? '#fff', opacity: 0.9, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{c.who}</div>}
          <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '9px #06080d', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
        </div>
      )}
      {endO > 0 && (
        <AbsoluteFill style={{ background: `rgba(6,8,13,${0.86 * endO})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center', opacity: endO }}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 40, letterSpacing: 12, color: SILVER }}>{last ? name : (lang === 'id' ? `BERIKUTNYA · EPISODE ${num + 1}` : `NEXT · EPISODE ${num + 1}`)}</div>
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: last ? 120 : 88, lineHeight: 1.1, color: PALE, marginTop: 24, padding: '0 60px' }}>{last ? (lang === 'id' ? 'TAMAT' : 'THE END') : NEXT[lang][num + 1]}</div>
          <div style={{ fontFamily: SANS, fontSize: 38, color: '#d6d2c8', marginTop: 50 }}>{lang === 'id' ? 'Ikuti agar tidak ketinggalan' : "Follow so you don't miss it"}</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
