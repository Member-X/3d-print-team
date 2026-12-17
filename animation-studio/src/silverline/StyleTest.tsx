// The Silver Line: painterly style TEST (2026-12-07). Ep 1 moment, ID master + EN dub.
// Fully painted frames (ComfyUI). Faces move by swapping repainted variants of the SAME painting:
// mouth half-open / open follows the voice loudness, eyes-closed variant for blinks. Slow push per shot, lamp flicker.
import React from 'react';
import { AbsoluteFill, Audio, Img, interpolate, Easing, staticFile, useCurrentFrame } from 'remotion';
import { T } from './testdata';

const FPS = 30;
type Lang = 'id' | 'en';
type Shot = { key: string; img: string; talk?: string; m1?: string; m2?: string; eyes?: string; lamp?: [number, number];
  push: [number, number]; origin: string };
const SHOTS: Shot[] = [
  { key: 'wide', img: 'wide.png', push: [1.0, 1.1], origin: '50% 62%' },
  { key: 'lena', img: 'lena.png', talk: 'LENA', m1: 'lena_m1.png', m2: 'lena_m2.png', eyes: 'lena_eyes.png', push: [1.04, 1.1], origin: '50% 42%' },
  { key: 'thumb', img: 'thumb.png', push: [1.0, 1.4], origin: '32% 36%' },
  { key: 'damar', img: 'damar.png', talk: 'DAMAR', m1: 'damar_m1.png', m2: 'damar_m2.png', eyes: 'damar_eyes.png', lamp: [0.19, 0.71],
    push: [1.08, 1.0], origin: '58% 46%' },
];
const TITLE: Record<Lang, [string, string]> = {
  id: ['GARIS PERAK', 'EPISODE 1: IKAN HARI MINGGU'],
  en: ['THE SILVER LINE', 'EPISODE 1: SUNDAY FISH'],
};
const XF = 12; // crossfade frames

export const styleTestSeconds = (lang: Lang) => T[lang].end + 0.6;

const src = (f: string) => staticFile('silverline/' + f);
const blinkOn = (f: number, seed: number) => { const p = (f + seed * 41) % 104; return p < 4; };

const Painted: React.FC<{ s: Shot; lf: number; len: number; f: number; lang: Lang }> = ({ s, lf, len, f, lang }) => {
  const d = T[lang];
  const amp = d.amp[Math.min(d.amp.length - 1, f)] ?? 0;
  const talking = !!s.talk && d.lines.some((l) => l.speaker === s.talk && f / FPS >= l.start && f / FPS <= l.end);
  const mouth = talking ? (amp > 0.5 ? 2 : amp > 0.16 ? 1 : 0) : 0;
  const blink = !!s.eyes && blinkOn(f, s.key.length) && mouth === 0;
  const k = interpolate(lf, [0, len], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin) });
  const scale = s.push[0] + (s.push[1] - s.push[0]) * k;
  const layer = (file: string | undefined, on: boolean) => file &&
    <Img src={src(file)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: on ? 1 : 0 }} />;
  const flick = 0.55 + 0.25 * Math.sin(f / 3.1) * Math.sin(f / 7.3 + 1) + 0.1 * Math.sin(f / 1.7);
  return (
    <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: s.origin }}>
      <Img src={src(s.img)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      {layer(s.m1, mouth === 1)}
      {layer(s.m2, mouth === 2)}
      {layer(s.eyes, blink)}
      {s.lamp && <div style={{ position: 'absolute', left: `${s.lamp[0] * 100}%`, top: `${s.lamp[1] * 100}%`, width: 700, height: 700,
        marginLeft: -350, marginTop: -350, borderRadius: '50%', mixBlendMode: 'screen', opacity: flick * 0.5,
        background: 'radial-gradient(circle, rgba(255,190,100,0.55) 0%, rgba(255,150,60,0.18) 35%, rgba(0,0,0,0) 70%)' }} />}
    </AbsoluteFill>
  );
};

export const SilverLineStyleTest: React.FC<{ lang: Lang }> = ({ lang }) => {
  const f = useCurrentFrame();
  const d = T[lang];
  // shot i starts with its first line (shot 0 at 0) and runs until the next shot starts
  const starts = SHOTS.map((s, i) => i === 0 ? 0 : Math.round((d.lines.find((l) => l.shot.endsWith(s.key))!.start - 0.35) * FPS));
  const total = Math.round(styleTestSeconds(lang) * FPS);
  const line = d.lines.find((l) => f / FPS >= l.start - 0.05 && f / FPS <= l.end + 0.25);
  const t = f / FPS;
  const titleOp = interpolate(t, [0.4, 1.2, 4.6, 5.6], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {SHOTS.map((s, i) => {
        const a = starts[i], b = i + 1 < SHOTS.length ? starts[i + 1] + XF : total;
        if (f < a || f >= b) return null;
        const op = i === 0 ? 1 : interpolate(f, [a, a + XF], [0, 1], { extrapolateRight: 'clamp' });
        return <AbsoluteFill key={s.key} style={{ opacity: op }}><Painted s={s} lf={f - a} len={b - a} f={f} lang={lang} /></AbsoluteFill>;
      })}
      {/* soft vignette so captions read */}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.7) 100%)' }} />
      <div style={{ position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', opacity: titleOp, fontFamily: 'Georgia, serif', color: '#f4e6c8',
        textShadow: '0 3px 14px #000' }}>
        <div style={{ fontSize: 78, letterSpacing: 10 }}>{TITLE[lang][0]}</div>
        <div style={{ fontSize: 34, letterSpacing: 5, marginTop: 14, color: '#d9c39a' }}>{TITLE[lang][1]}</div>
      </div>
      {line && (
        <div style={{ position: 'absolute', ...(line.shot.endsWith('wide') ? { top: 470 } : { bottom: 300 }), left: 80, right: 80, textAlign: 'center', fontFamily: 'Arial' }}>
          <div style={{ color: '#e8c98a', fontSize: 30, letterSpacing: 6, marginBottom: 10 }}>{line.speaker}</div>
          <span style={{ color: '#fff', fontSize: 52, fontWeight: 800, lineHeight: 1.25, textShadow: '0 4px 14px #000, 0 0 4px #000' }}>{line.text}</span>
        </div>
      )}
      <Audio src={staticFile(`silverline/test-${lang}-voice.wav`)} />
    </AbsoluteFill>
  );
};
