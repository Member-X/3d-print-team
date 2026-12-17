// LayerlingShort.tsx — vertical Short (1080x1920): "A Box With a Lid That Fits, Free in Your Browser".
// Footage: public/layerling/footage.mp4 (Layerling with its menus hidden, recorded by layerling-recorder/bin-short-clean.mjs).
// Each voice section gets one footage clip, sped up or slowed so it fills the section exactly.
// Layout: step card near the top (y 150-330), model in the middle, word captions at y 1330, bottom clear for app buttons.
import React from 'react';
import { AbsoluteFill, Sequence, Audio, OffthreadVideo, Freeze, staticFile, useVideoConfig, useCurrentFrame } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, pop, H1, Pill } from '../adaptive/kit';
import { SWORDS, SECT, SDURATION } from './shortTimeline';

const SRC = staticFile('layerling/footage.mp4');
const FPS_SRC = 30;
const BASE = 1.09; // the recording has an empty strip along the bottom; scale up from the top to fill the frame
const LIP = { x: 815, y: 700 }; // the lid's lip in the source frame at 29.2 s (before BASE scaling)

// [source in, source out] for each voice section; a single number = hold that frame
const CLIPS: (number | [number, number])[] = [29.2, [0.6, 3.0], [3.0, 4.7], [4.7, 8.2], [8.2, 11.7], [11.7, 17.0], [17.6, 19.9], [23.4, 29.2], 29.2];

// step cards: [number, title, value]
const CARDS: ([string, string, string] | null)[] = [
  null,
  ['1', 'SIZE', '60 × 40 × 30 mm'],
  ['2', 'ROUND CORNERS', '6 mm radius'],
  ['3', 'HOLLOW', '2 mm walls · open top'],
  ['4', 'PUSH-IN LID', '0.2 mm gap per side'],
  ['5', 'TEST THE FIT', 'flip it on'],
  ['6', 'SEE-THROUGH', 'check the lip'],
  ['7', 'SLICE IT OPEN', 'section view'],
  null,
];

const Footage: React.FC<{ clip: number | [number, number]; dur: number; push?: [number, number] }> = ({ clip, dur, push = [1, 1] }) => {
  const t = useT();
  const k = push[0] + (push[1] - push[0]) * Math.min(1, t / dur);
  const style: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '540px 0px', scale: `${BASE}` };
  const video = typeof clip === 'number'
    ? <Freeze frame={Math.round(clip * FPS_SRC)}><OffthreadVideo src={SRC} muted style={style} /></Freeze>
    : <OffthreadVideo src={SRC} muted trimBefore={Math.round(clip[0] * FPS_SRC)} playbackRate={(clip[1] - clip[0]) / dur} style={style} />;
  // the push-in zooms toward the lip so it stays in frame
  const ox = 540 + (LIP.x - 540) * BASE, oy = LIP.y * BASE;
  return <AbsoluteFill style={{ transformOrigin: `${ox}px ${oy}px`, scale: `${k}` }}>{video}</AbsoluteFill>;
};

const Card: React.FC<{ n: string; title: string; value: string }> = ({ n, title, value }) => {
  const t = useT(); const k = pop(t, 0.05, 0.45);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 150, display: 'flex', alignItems: 'center', gap: 28, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 1.5) }}>
      <div style={{ width: 120, height: 120, borderRadius: 60, background: C.orange, color: C.bg, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,0,0,.25)' }}>{n}</div>
      <div style={{ background: C.bg, borderRadius: 30, padding: '18px 34px', boxShadow: '0 8px 24px rgba(0,0,0,.25)' }}>
        <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 72, color: C.ink, lineHeight: 1.05 }}>{title}</div>
        <div style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 46, color: C.yellow, marginTop: 4 }}>{value}</div>
      </div>
    </div>
  );
};

// arrow + label pointing at the lid's lip in the cutaway
const LipCallout: React.FC<{ t0: number; scale?: number }> = ({ t0, scale = 1 }) => {
  const t = useT(); const k = ease(t, t0, 0.6); if (k <= 0) return null;
  const tx = 540 + (LIP.x - 540) * BASE * scale, ty = LIP.y * BASE * scale;
  const sx = 370, sy = 1080;
  const ex = sx + (tx - 40 - sx) * k, ey = sy + (ty + 50 - sy) * k;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={C.bg} strokeWidth={22} strokeLinecap="round" />
        <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={C.yellow} strokeWidth={12} strokeLinecap="round" />
        {k > 0.95 && <circle cx={tx - 20} cy={ty + 20} r={34} fill="none" stroke={C.yellow} strokeWidth={10} />}
      </svg>
      <Pill text="LID'S LIP · 0.2 mm GAP" x={sx} y={sy + 20} anchor="center" t0={t0 + 0.4} bg={C.yellow} size={44} />
    </>
  );
};

const GROUPS: number[][] = (() => { const g: number[][] = []; let cur: number[] = [], chars = 0; SWORDS.forEach(([w], i) => { if (cur.length && (cur.length >= 3 || chars + w.length > 20)) { g.push(cur); cur = []; chars = 0; } cur.push(i); chars += w.length + 1; }); if (cur.length) g.push(cur); return g; })();
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const i = SWORDS.findIndex(([, s, e]) => t >= s && t < e + 0.25); if (i < 0) return null;
  const group = GROUPS.find((g) => g.includes(i)) ?? [i];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center', gap: 22, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 84 }}>
      {group.map((k) => <span key={k} style={{ color: k === i ? C.yellow : '#ffffff', WebkitTextStroke: '10px #13203b', paintOrder: 'stroke fill', textTransform: 'uppercase' }}>{SWORDS[k][0]}</span>)}
    </div>
  );
};

const Hook: React.FC = () => (
  <>
    <div style={{ position: 'absolute', left: 60, right: 60, top: 150, background: C.bg, borderRadius: 34, padding: '26px 30px 34px', boxShadow: '0 8px 24px rgba(0,0,0,.25)' }}>
      <div style={{ position: 'relative', height: 230 }}>
        <H1 text="A LID THAT" center y={0} size={104} />
        <H1 text="ACTUALLY FITS" center y={112} size={104} color={C.yellow} t0={0.25} />
      </div>
    </div>
    <Pill text="FREE IN LAYERLING" x={540} y={470} anchor="center" t0={0.3} bg={C.teal} size={56} />
  </>
);

const Close: React.FC = () => (
  <>
    <div style={{ position: 'absolute', left: 60, right: 60, top: 150, background: C.bg, borderRadius: 34, padding: '26px 30px 30px', boxShadow: '0 8px 24px rgba(0,0,0,.25)' }}>
      <div style={{ position: 'relative', height: 220 }}>
        <H1 text="IT FITS" center y={0} size={104} color={C.green} />
        <H1 text="BEFORE YOU PRINT" center y={112} size={84} t0={0.2} />
      </div>
    </div>
    <Pill text="LIKE" x={170} y={1480} anchor="center" t0={2.2} bg={C.yellow} size={50} />
    <Pill text="SHARE" x={430} y={1480} anchor="center" t0={2.6} bg={C.teal} size={50} />
    <Pill text="SUBSCRIBE" x={800} y={1480} anchor="center" t0={3.0} bg={C.orange} size={50} />
  </>
);

export const LayerlingShort: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => {
  useFonts(); const { fps } = useVideoConfig();
  const starts = SECT.map((s, i) => (i === 0 ? 0 : Math.round((s - 0.1) * fps)));
  const end = Math.round(SDURATION * fps);
  return (
    <AbsoluteFill style={{ background: '#faf7f0' }}>
      {CLIPS.map((clip, k) => {
        const from = starts[k], len = (k < CLIPS.length - 1 ? starts[k + 1] : end) - from;
        const card = CARDS[k];
        return (
          <Sequence key={k} from={from} durationInFrames={len}>
            <Footage clip={clip} dur={len / fps} push={k === 0 ? [1.0, 1.12] : k === CLIPS.length - 1 ? [1.0, 1.06] : [1, 1]} />
            {card && <Card n={card[0]} title={card[1]} value={card[2]} />}
            {k === 0 && <Hook />}
            {k === 7 && <LipCallout t0={len / fps - 1.6} />}
            {k === CLIPS.length - 1 && <><LipCallout t0={0} /><Close /></>}
          </Sequence>
        );
      })}
      <Captions />
      {withAudio && <Audio src={staticFile('layerling/short_voice.wav')} />}
    </AbsoluteFill>
  );
};
