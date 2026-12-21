// Foto Keluarga yang Berubah / The Family Photo That Changed (Kisses & Crimes complete story), one 1920x1080 Long, ID master + EN dub.
// Painted stills from foto-keluarga/gen_timeline.py. User notes (picture-notes.md): only the key stills get a slow push
// (portrait, palm, log, jasmine edge, door); the rest hold still. The wallet-photo fade is long crossfades between stages
// built from one master. Chapter cards sit in their own silent 2.5 s holds. No animated mouths or blinks.
// Audio (voice + room tone + knocks) is mixed afterwards by foto-keluarga/build_long.ps1.
import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from 'remotion';
import { FK } from './data';

type Lang = 'id' | 'en';
type Seg = { panel: string; start: number; push: boolean; fade: number };
type LD = { end: number; segs: Seg[]; cards: [number, number, number, string][]; caps: [string, string, number, number][] };
const D = FK.lang as unknown as Record<Lang, LD>;
export const fkTotal = (lang: Lang) => D[lang].end + 4.5;

const FPS = 30;
const SANS = '"Segoe UI", Helvetica, Arial, sans-serif';
const PALE = '#f6f0e4', WARM = '#e8c27a', SOFT = '#d9cfbf';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const WHO_COL: Record<string, string> = { RINA: '#ffffff', BAYU: '#ffd9a0', IBU: '#f3c6d6', DOKTER: '#b9d3ff', 'BU NARTI': '#c8f0c0', 'PAK SATPAM': '#b9d3ff', 'PENJUAL MELATI': '#f2ecc0' };
const WHO_NAME: Record<Lang, Record<string, string>> = {
  id: {},
  en: { IBU: 'MOM', DOKTER: 'DOCTOR', 'PAK SATPAM': 'GUARD', 'PENJUAL MELATI': 'JASMINE SELLER' },
};
const TITLE: Record<Lang, [string, string]> = { id: ['FOTO KELUARGA YANG BERUBAH', 'CERITA LENGKAP'], en: ['THE FAMILY PHOTO THAT CHANGED', 'THE COMPLETE STORY'] };
const PART: Record<Lang, string> = { id: 'BAGIAN', en: 'PART' };

const Panel: React.FC<{ seg: Seg; idx: number; a: number; b: number; t: number }> = ({ seg, idx, a, b, t }) => {
  let s = 1.0, ox = 50;
  if (seg.push) {
    const q = interpolate(t, [a, b], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
    s = 1.0 + 0.07 * q; ox = 50 + ((idx % 3) - 1) * 6 * q;
  }
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `${ox}% 45%` }}>
      <Img src={staticFile(`fotokeluarga/${seg.panel}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </AbsoluteFill>
  );
};

type Cap = { text: string; s: number; e: number; who: string };
const chunk = (caps: [string, string, number, number][]): Cap[] => {
  const out: Cap[] = [];
  for (const [who, text, s, e] of caps) {
    const chunks: string[] = []; let cur = '';
    for (const w of text.replace(/\s+/g, ' ').split(' ')) {
      if (cur && (cur + ' ' + w).length > 46) { chunks.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
      if (/[.?!]["”]?$/.test(w) && cur.length > 20) { chunks.push(cur); cur = ''; }
    }
    if (cur) chunks.push(cur);
    const total = chunks.reduce((k, c) => k + c.length, 0); let t0 = s;
    for (const c of chunks) { const d = (e - s) * c.length / total; out.push({ text: c, s: t0, e: t0 + d, who }); t0 += d; }
  }
  return out;
};

export const FotoLong: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const d = D[lang]; const end = d.end;
  const caps = React.useMemo(() => chunk(d.caps), [d]);
  const c = t <= end ? caps.find((x) => t >= x.s && t < x.e + 0.15) : undefined;
  const titleO = interpolate(t, [0.3, 0.9, 5.2, 6.0], [0, 1, 1, 0], clamp);
  const card = d.cards.find(([s, e]) => t >= s - 0.2 && t < e);
  const cardO = card ? interpolate(t, [card[0] - 0.2, card[0] + 0.4, card[1] - 0.45, card[1] - 0.02], [0, 1, 1, 0], clamp) : 0;
  const endO = interpolate(t, [end + 0.6, end + 1.8], [0, 1], clamp);
  const [tn, ts] = TITLE[lang];
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {d.segs.map((seg, i) => {
        const nx = d.segs[i + 1];
        const a = seg.start, b = nx ? nx.start + Math.max(nx.fade, 0.05) : end + 5;
        if (t < a || t >= b) return null;
        const o = i === 0 ? 1 : interpolate(t, [a, a + Math.max(seg.fade, 0.05)], [0, 1], clamp);
        return <AbsoluteFill key={i} style={{ opacity: o, overflow: 'hidden' }}><Panel seg={seg} idx={i} a={a} b={b} t={t} /></AbsoluteFill>;
      })}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.55) 100%)' }} />
      {titleO > 0 && (
        <div style={{ position: 'absolute', right: 70, top: 90, width: 760, textAlign: 'right', opacity: titleO }}>
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 70, letterSpacing: 4, color: PALE, lineHeight: 1.05, textShadow: '0 4px 18px rgba(0,0,0,0.85)' }}>{tn}</div>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, letterSpacing: 9, color: WARM, marginTop: 14, textShadow: '0 3px 10px #000' }}>{ts}</div>
        </div>
      )}
      {cardO > 0 && card && (
        <AbsoluteFill style={{ background: `rgba(6,8,13,${0.72 * cardO})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center', opacity: cardO }}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 34, letterSpacing: 14, color: SOFT }}>{PART[lang]} {card[2]}</div>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 92, color: PALE, marginTop: 10, textShadow: '0 4px 18px #000' }}>{card[3]}</div>
        </AbsoluteFill>
      )}
      {c && (
        <div style={{ position: 'absolute', left: 160, right: 160, bottom: 60, textAlign: 'center' }}>
          {c.who !== 'RINA' && <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, letterSpacing: 6, color: WHO_COL[c.who] ?? '#e6e6e6', opacity: 0.92, marginBottom: 4, textShadow: '0 2px 8px #000' }}>{WHO_NAME[lang][c.who] ?? c.who}</div>}
          <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 50, lineHeight: 1.15, color: WHO_COL[c.who] ?? '#fff', WebkitTextStroke: '8px #06080d', paintOrder: 'stroke fill', textShadow: '0 5px 16px rgba(0,0,0,0.8)' }}>{c.text}</span>
        </div>
      )}
      {endO > 0 && (
        <AbsoluteFill style={{ background: `rgba(6,8,13,${0.86 * endO})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center', opacity: endO }}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 38, letterSpacing: 12, color: SOFT }}>{tn}</div>
          <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 110, color: PALE, marginTop: 20 }}>{lang === 'id' ? 'TAMAT' : 'THE END'}</div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
