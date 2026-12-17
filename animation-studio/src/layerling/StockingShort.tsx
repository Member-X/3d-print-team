// StockingShort.tsx: "Christmas stocking gift box" Short, 1080x1920, voice only (no music).
// One take of the real Layerling UI (layerling-recorder/sg-short.mjs) with a camera that zooms to each button
// and onto the model (keys from make_sg_timeline.py). Cards at the top, word captions at y 1450.
import React from 'react';
import { AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop, H1, Pill } from '../adaptive/kit';
import { SG } from './stockingTimeline';

type Key = number[];
const KEYS: Key[] = SG.keys;
const smooth = (x: number) => x * x * (3 - 2 * x);
function cam(t: number) {
  let i = KEYS.findIndex((q) => q[0] > t); if (i <= 0) i = i === 0 ? 1 : KEYS.length - 1;
  const a = KEYS[i - 1], b = KEYS[i];
  const f = b[6] === 1 || b[0] - a[0] < 0.12 ? (t >= b[0] ? 1 : 0) : smooth(Math.min(1, Math.max(0, (t - a[0]) / Math.min(0.55, b[0] - a[0]))));
  const s = Math.exp(Math.log(a[1]) + (Math.log(b[1]) - Math.log(a[1])) * f);
  const L = (j: number) => a[j] + (b[j] - a[j]) * f;
  return { s, fx: L(2), fy: L(3), sx: L(4), sy: L(5) };
}

const Footage: React.FC = () => {
  const t = useT(); const { s, fx, fy, sx, sy } = cam(t);
  return (
    <div style={{ position: 'absolute', left: sx - fx * s, top: sy - fy * s, width: 1080 * s, height: 1920 * s, borderRadius: 14 * s, overflow: 'hidden', boxShadow: '0 18px 60px rgba(0,0,0,.55)' }}>
      <OffthreadVideo src={staticFile('layerling/stocking/SG_MAIN.mp4')} muted style={{ width: '100%', height: '100%' }} />
    </div>
  );
};

const StepCard: React.FC<{ n: string; title: string; value: string; t0: number }> = ({ n, title, value, t0 }) => {
  const t = useT() - t0; const kk = pop(t, 0.05, 0.45); if (t < 0) return null;
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 150, display: 'flex', alignItems: 'center', gap: 28, scale: `${kk}`, transformOrigin: 'left center', opacity: Math.min(1, kk * 1.5) }}>
      {n && <div style={{ width: 120, height: 120, flexShrink: 0, borderRadius: 60, background: C.orange, color: C.bg, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,0,0,.25)' }}>{n}</div>}
      <div style={{ background: C.bg, borderRadius: 30, padding: '18px 34px', boxShadow: '0 8px 24px rgba(0,0,0,.35)', border: '3px solid rgba(255,255,255,.12)' }}>
        <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 64, color: C.ink, lineHeight: 1.05 }}>{title}</div>
        {value && <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 42, color: C.yellow, marginTop: 4 }}>{value}</div>}
      </div>
    </div>
  );
};

const Title: React.FC<{ a: string; b: string }> = ({ a, b }) => (
  <div style={{ position: 'absolute', left: 60, right: 60, top: 150, background: C.bg, borderRadius: 34, padding: '26px 30px 34px', boxShadow: '0 8px 24px rgba(0,0,0,.35)' }}>
    <div style={{ position: 'relative', height: 230 }}>
      <H1 text={a} center y={0} size={96} />
      <H1 text={b} center y={112} size={96} color={C.yellow} t0={0.25} />
    </div>
  </div>
);

const Captions: React.FC<{ words: [string, number, number][] }> = ({ words }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const groups = React.useMemo(() => { const g: number[][] = []; let cur: number[] = [], chars = 0; words.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; }, [words]);
  const i = words.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = groups.find((g) => g.includes(i)) ?? [i];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1450, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 80 }}>
      {group.map((q) => <span key={q} style={{ color: q === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{words[q][0]}</span>)}
    </div>
  );
};

// section starts from the voice (.srt)
const S = { how: 3.78, outline: 7.66, size: 14.97, hollow: 18.66, lid: 24.15, cuff: 34.75, loop: 42.73, end: 46.93 };
const between = (t: number, a: number, b: number) => t >= a && t < b;
export const StockingShort: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const t = useT();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Footage />
      {between(t, 0, S.outline) && <><Title a="STOCKING" b="GIFT BOX" /><Pill text="FREE CAD · LAYERLING" x={540} y={1330} anchor="center" t0={S.how} bg={C.teal} size={48} /></>}
      {between(t, S.outline, S.size) && <StepCard t0={S.outline} n="1" title="THE OUTLINE" value="Import SVG · or trace a picture" />}
      {between(t, S.size, S.hollow) && <StepCard t0={S.size} n="" title="115 × 172 mm" value="the stocking's outline" />}
      {between(t, S.hollow, S.lid) && <StepCard t0={S.hollow} n="2" title="40 mm TALL" value="Hollow · 2 mm walls · open top" />}
      {between(t, S.lid, S.cuff) && <StepCard t0={S.lid} n="3" title="PUSH IN LID" value="+ Click bumps · test the fit" />}
      {between(t, S.cuff, S.loop) && <StepCard t0={S.cuff} n="4" title="THE CUFF" value="2 mm · print white · glue on" />}
      {between(t, S.loop, S.end) && <StepCard t0={S.loop} n="5" title="A LOOP" value="Group it onto the box" />}
      {t >= S.end && <><Title a="FILL IT" b="& GIFT IT" /><Pill text="FREE CAD · LAYERLING" x={540} y={1330} anchor="center" t0={S.end + 0.4} bg={C.teal} size={48} /></>}
      <Captions words={SG.words} />
      {withAudio && <Audio src={staticFile('layerling/stocking/voice.wav')} />}
    </AbsoluteFill>
  );
};
