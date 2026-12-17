// LayerlingShortX.tsx: the two extra vertical Shorts (1080x1920), Section view (S2) and Fit test (S3).
// Footage: public/layerling/s2|s3/*.mp4 (layerling-recorder/shorts-extra.mjs, menus hidden), one or two clips per voice section,
// each sped up or slowed to fill its section. Layout like LayerlingShort: card at the top, word captions at y 1330.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, OffthreadVideo, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, pop, H1, Pill } from '../adaptive/kit';
import { SX } from './shortsTimeline';

type Card = [string, string, string] | null;
type Cfg = { dir: 's2' | 's3'; clips: string[][]; cards: Card[]; hook: [string, string]; close: [string, string]; overlays?: (k: number, dur: number) => React.ReactNode };

const Footage: React.FC<{ src: string; dir: string; dur: number; len: number; push?: [number, number] }> = ({ src, dir, dur, len, push = [1, 1] }) => {
  const t = useT(); const k = push[0] + (push[1] - push[0]) * Math.min(1, t / dur);
  return (
    <AbsoluteFill style={{ transformOrigin: '540px 600px', scale: `${k * 1.06}` }}>
      <OffthreadVideo src={staticFile(`layerling/${dir}/${src}.mp4`)} muted playbackRate={Math.max(0.3, (len - 0.1) / dur)} style={{ width: 1080, height: 1920 }} />
    </AbsoluteFill>
  );
};

const StepCard: React.FC<{ n: string; title: string; value: string }> = ({ n, title, value }) => {
  const t = useT(); const k = pop(t, 0.05, 0.45);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 150, display: 'flex', alignItems: 'center', gap: 28, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 1.5) }}>
      {n && <div style={{ width: 120, height: 120, flexShrink: 0, borderRadius: 60, background: C.orange, color: C.bg, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,0,0,.25)' }}>{n}</div>}
      <div style={{ background: C.bg, borderRadius: 30, padding: '18px 34px', boxShadow: '0 8px 24px rgba(0,0,0,.25)' }}>
        <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 68, color: C.ink, lineHeight: 1.05 }}>{title}</div>
        {value && <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 44, color: C.yellow, marginTop: 4 }}>{value}</div>}
      </div>
    </div>
  );
};

const Title: React.FC<{ a: string; b: string; bColor?: string; pills?: boolean }> = ({ a, b, bColor = C.yellow, pills }) => (
  <>
    <div style={{ position: 'absolute', left: 60, right: 60, top: 150, background: C.bg, borderRadius: 34, padding: '26px 30px 34px', boxShadow: '0 8px 24px rgba(0,0,0,.25)' }}>
      <div style={{ position: 'relative', height: 230 }}>
        <H1 text={a} center y={0} size={96} />
        <H1 text={b} center y={112} size={96} color={bColor} t0={0.25} />
      </div>
    </div>
    {pills && <>
      <Pill text="LIKE" x={170} y={1480} anchor="center" t0={1.6} bg={C.yellow} size={50} />
      <Pill text="SHARE" x={430} y={1480} anchor="center" t0={2.0} bg={C.teal} size={50} />
      <Pill text="SUBSCRIBE" x={800} y={1480} anchor="center" t0={2.4} bg={C.orange} size={50} />
    </>}
  </>
);

const Captions: React.FC<{ words: [string, number, number][] }> = ({ words }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const groups = React.useMemo(() => { const g: number[][] = []; let cur: number[] = [], chars = 0; words.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; }, [words]);
  const i = words.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = groups.find((g) => g.includes(i)) ?? [i];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>
      {group.map((k) => <span key={k} style={{ color: k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{words[k][0]}</span>)}
    </div>
  );
};

/** Ring sliding along the fit test's holes, stopping on one (positions measured on the S3_READ frame). */
const HoleScan: React.FC<{ holes: number[][] }> = ({ holes }) => {
  const t = useT(); if (!holes.length) return null;
  const stop = Math.min(2, holes.length - 1), p = Math.min(stop, Math.max(0, (t - 0.4) / 0.6));
  const i = Math.floor(p), fr = p - i, a = holes[i], b = holes[Math.min(holes.length - 1, i + 1)];
  const x = a[0] + (b[0] - a[0]) * fr, y = a[1] + (b[1] - a[1]) * fr, done = p >= stop;
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
      <circle cx={x} cy={y} r={a[2] * 1.3} fill="none" stroke={C.bg} strokeWidth={18} />
      <circle cx={x} cy={y} r={a[2] * 1.3} fill="none" stroke={done ? C.green : C.yellow} strokeWidth={10} />
    </svg>
  );
};

/** Arrow from below to the lid's lip in the zoomed cut. */
const LipArrow: React.FC<{ t0: number; at: [number, number]; text: string }> = ({ t0, at, text }) => {
  const t = useT(); const k = ease(t, t0, 0.6); if (k <= 0) return null;
  const sx = 330, sy = 1150, ex = sx + (at[0] - sx) * k, ey = sy + (at[1] - sy) * k;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={C.bg} strokeWidth={22} strokeLinecap="round" />
        <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={C.yellow} strokeWidth={12} strokeLinecap="round" />
        {k > 0.95 && <circle cx={at[0]} cy={at[1]} r={38} fill="none" stroke={C.yellow} strokeWidth={10} />}
      </svg>
      <Pill text={text} x={sx} y={sy + 20} anchor="center" t0={t0 + 0.4} bg={C.yellow} size={44} />
    </>
  );
};

const CFG: Record<'s2' | 's3', Cfg> = {
  s2: {
    dir: 's2',
    clips: [['S2_HOOK'], ['S2_ON'], ['S2_PICK'], ['S2_HIDE'], ['S2_ZOOM'], ['S2_JAR'], ['S2_CLOSE']],
    cards: [null, ['1', 'SECTION VIEW', 'cut it open'], ['2', 'MOVE THE CUT', 'pick the spot'], ['3', 'HIDE THE PLANE', 'striped = cut face'], ['4', 'ZOOM IN', 'the lid in the wall'], ['', 'ANY DESIGN', 'threads · hinges · walls'], null],
    hook: ['SEE INSIDE', 'BEFORE YOU PRINT'],
    close: ['CHECK IT', 'BEFORE YOU PRINT'],
    overlays: (k, dur) => k === 4 ? <LipArrow t0={Math.max(0, dur - 4.2)} at={SX.s2.lip as [number, number]} text="LID'S LIP · 0.2 mm GAP" /> : null,
  },
  s3: {
    dir: 's3',
    clips: [['S3_HOOK'], ['S3_GAP'], ['S3_FIT'], ['S3_READ'], ['S3_USE'], ['S3_CLOSE']],
    cards: [null, ['', 'THE GAP', '0.2 mm per side'], ['', 'FIT TEST', 'Settings › Workplane › Printer play'], ['', 'SNUGGEST HOLE', '= your starting gap'], ['', 'EVERY NEW LID', 'starts from your number'], null],
    hook: ['LID TOO TIGHT?', 'OR TOO LOOSE?'],
    close: ['LESS', 'GUESSING'],
    overlays: (k, dur) => k === 1 ? <LipArrow t0={Math.max(0, dur - 3.4)} at={SX.s3.lip as [number, number]} text="0.2 mm GAP" /> : k === 3 ? <HoleScan holes={SX.s3.holes} /> : null,
  },
};

export const LayerlingShortX: React.FC<{ which: 's2' | 's3'; withAudio?: boolean }> = ({ which, withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const cfg = CFG[which], T = SX[which];
  const starts = T.sect.map((s, i) => (i === 0 ? 0 : Math.round((s - 0.1) * fps)));
  const end = Math.round(T.duration * fps);
  return (
    <AbsoluteFill style={{ background: '#faf7f0' }}>
      {cfg.clips.map((list, k) => {
        const from = starts[k], len = (k < cfg.clips.length - 1 ? starts[k + 1] : end) - from;
        const card = cfg.cards[k], last = k === cfg.clips.length - 1;
        return (
          <Sequence key={k} from={from} durationInFrames={len}>
            {list.map((src, j) => {
              const a = Math.round((len * j) / list.length), b = Math.round((len * (j + 1)) / list.length);
              return <Sequence key={src} from={a} durationInFrames={b - a}><Footage src={src} dir={cfg.dir} dur={(b - a) / fps} len={T.clipDur[src]} push={k === 0 ? [1, 1.08] : [1, 1]} /></Sequence>;
            })}
            {card && <StepCard n={card[0]} title={card[1]} value={card[2]} />}
            {k === 0 && <><Title a={cfg.hook[0]} b={cfg.hook[1]} /><Pill text="FREE IN LAYERLING" x={540} y={470} anchor="center" t0={0.3} bg={C.teal} size={56} /></>}
            {last && <Title a={cfg.close[0]} b={cfg.close[1]} bColor={C.green} pills />}
            {cfg.overlays?.(k, len / fps)}
          </Sequence>
        );
      })}
      <Captions words={T.words} />
      {withAudio && <Audio src={staticFile(`layerling/${which}/voice.wav`)} />}
    </AbsoluteFill>
  );
};
