// LayerlingLong.tsx: "Every Kind of Lid" (Long, 1920x1080, 9:21).
// Footage: public/layerling/long/*.mp4 (layerling-recorder/lids-long.mjs, one clip per voice section)
// and public/layerling/long/PART2.mp4 (the bin build, bin-with-lid-16x9.mp4, already timed to its voice).
// Each section's clip is sped up or slowed so it fills the section exactly. Overlays use the voice's sentence times.
// Rendered without sound; the voice and music are mixed in afterwards with ffmpeg.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, staticFile, useVideoConfig } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, ease, pop, Pill } from '../adaptive/kit';
import { LT } from './longTimeline';

const FPS = 30;
type Clip = { src: string; from?: number; to?: number };
const P2 = { start: LT.part2[0], end: LT.part2[1] };

// which footage fills each section (sections not listed play their own clip)
const CLIPS: Record<string, Clip[]> = {
  PROMISE: [{ src: 'LINEUP', from: 0, to: 19 }],
  'TWO QUESTIONS': [{ src: 'LINEUP', from: 19, to: 28 }],
  HANDLE: [{ src: 'HANDLE_TAB', from: -8 }, { src: 'HANDLE_NOTCH', from: -8 }],
  'BOTH SIDES': [{ src: 'BOTH SIDES', from: 4 }],
  FLAT: [{ src: 'FLAT', from: 3 }],
  'RE-HOOK': [{ src: 'HINGE', from: -6 }, { src: 'ROUND JARS', from: -6 }],
  'WHICH LID': [{ src: 'LINEUP', from: 28, to: 44 }],
  OUTRO: [{ src: 'LINEUP', from: 44 }],
};

const Footage: React.FC<{ clip: Clip; dur: number }> = ({ clip, dur }) => {
  const len = LT.clipDur[clip.src];
  const a = clip.from === undefined ? 0 : clip.from < 0 ? len + clip.from : clip.from;
  const b = Math.min(len - 0.05, clip.to ?? len);
  const rate = Math.max(0.25, (b - a) / dur);
  return <OffthreadVideo src={staticFile(`layerling/long/${clip.src}.mp4`)} muted trimBefore={Math.round(a * FPS)} playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};

// ---------- overlays ----------
const At: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => (
  <Sequence from={Math.round(a * FPS)} durationInFrames={Math.max(1, Math.round((b - a) * FPS))} layout="none">{children}</Sequence>
);

/** Section title chip, top left of the 3D view. */
const Chip: React.FC<{ text: string; color?: string }> = ({ text, color = C.orange }) => {
  const t = useT(); const k = pop(t, 0.1, 0.45);
  return (
    <div style={{ position: 'absolute', left: 112, top: 150, display: 'flex', alignItems: 'center', gap: 14, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 1.5) }}>
      <div style={{ width: 18, height: 54, borderRadius: 9, background: color }} />
      <div style={{ background: C.bg, color: C.ink, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 44, padding: '6px 26px', borderRadius: 18, boxShadow: '0 8px 22px rgba(0,0,0,.3)', letterSpacing: 1 }}>{text}</div>
    </div>
  );
};

/** Big centered card with a dark backing. */
const Card: React.FC<{ lines: { text: string; color?: string; size?: number }[]; y?: number; t0?: number }> = ({ lines, y = 330, t0 = 0 }) => {
  const t = useT(); const k = pop(t, t0, 0.5);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: C.bg, borderRadius: 40, padding: '30px 64px 36px', boxShadow: '0 14px 40px rgba(0,0,0,.35)', scale: `${k}`, opacity: Math.min(1, k * 1.5), textAlign: 'center' }}>
        {lines.map((l, i) => <div key={i} style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: l.size ?? 96, color: l.color ?? C.ink, lineHeight: 1.08 }}>{l.text}</div>)}
      </div>
    </div>
  );
};

const Tag: React.FC<{ text: string; x?: number; y?: number; bg?: string; size?: number; t0?: number }> = ({ text, x = 960, y = 930, bg = C.yellow, size = 46, t0 = 0.1 }) => (
  <Pill text={text} x={x} y={y} anchor="center" t0={t0} bg={bg} size={size} />
);

/** Two magnets side by side: pulling together, then one flipped and pushing apart. */
const Magnets: React.FC<{ flipAt: number }> = ({ flipAt }) => {
  const t = useT(); const k = pop(t, 0, 0.5); const f = ease(t, flipAt, 0.6);
  const flipped = f > 0.5;
  const gap = flipped ? 30 + 90 * f : 90 - 80 * ease(t, 0.6, 0.8);
  // a bar magnet lying flat: left half / right half
  const mag = (cx: number, left: string, right: string) => (
    <g>
      <rect x={cx - 130} y={190} width={130} height={110} rx={16} fill={left === 'N' ? C.red : C.blue} />
      <rect x={cx} y={190} width={130} height={110} rx={16} fill={right === 'N' ? C.red : C.blue} />
      <text x={cx - 65} y={265} fontFamily="Fredoka" fontWeight={700} fontSize={64} fill="#fff" textAnchor="middle">{left}</text>
      <text x={cx + 65} y={265} fontFamily="Fredoka" fontWeight={700} fontSize={64} fill="#fff" textAnchor="middle">{right}</text>
    </g>
  );
  return (
    <div style={{ position: 'absolute', left: 1000, top: 250, width: 820, height: 440, background: C.bg, borderRadius: 36, boxShadow: '0 14px 40px rgba(0,0,0,.35)', scale: `${k}`, opacity: Math.min(1, k * 1.5) }}>
      <svg width={820} height={440}>
        <text x={410} y={95} fontFamily="Fredoka" fontWeight={700} fontSize={44} fill={flipped ? C.red : C.green} textAnchor="middle">{flipped ? 'FLIPPED: PUSHES APART' : 'MARK THE FACES THAT TOUCH'}</text>
        {mag(410 - gap / 2 - 130, 'S', 'N')}
        {flipped ? mag(410 + gap / 2 + 130, 'N', 'S') : mag(410 + gap / 2 + 130, 'S', 'N')}
        {flipped && <g transform="translate(410 370)"><circle r={40} fill={C.red} /><path d="M -16 -16 L 16 16 M 16 -16 L -16 16" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g>}
        {!flipped && t > 1.4 && <g transform="translate(410 370)"><circle r={40} fill={C.green} /><path d="M -18 2 L -5 15 L 19 -12" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </svg>
    </div>
  );
};

/** Fit-test reading: a ring moves along the holes and stops on one. Hole centers from the READ THE TEST frame. */
const HoleScan: React.FC = () => {
  const t = useT();
  const H = LT.holes; if (!H.length) return null;
  const stop = 2; // index of the hole it stops on (0.15)
  const p = Math.min(stop, Math.max(0, (t - 0.8) / 0.9));
  const i = Math.floor(p), fr = p - i;
  const a = H[i], b = H[Math.min(H.length - 1, i + 1)];
  const x = a[0] + (b[0] - a[0]) * fr, y = a[1] + (b[1] - a[1]) * fr;
  const done = p >= stop;
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      <circle cx={x} cy={y} r={a[2] * 1.25} fill="none" stroke={C.bg} strokeWidth={18} />
      <circle cx={x} cy={y} r={a[2] * 1.25} fill="none" stroke={done ? C.green : C.yellow} strokeWidth={10} />
    </svg>
  );
};

/** A centered row of pills that pop in one by one (wraps onto more lines). */
const ChipRow: React.FC<{ chips: [string, string, number][]; y: number; size?: number; width?: number }> = ({ chips, y, size = 46, width = 1500 }) => {
  const t = useT();
  return (
    <div style={{ position: 'absolute', top: y, left: (1920 - width) / 2, width, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 22 }}>
      {chips.map(([text, bg, t0]) => { const k = pop(t, t0, 0.4); return (
        <div key={text} style={{ background: bg, color: C.bg, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, padding: `${size * 0.22}px ${size * 0.6}px`, borderRadius: size, boxShadow: '0 8px 22px rgba(0,0,0,.3)', scale: `${k}`, opacity: Math.min(1, k * 1.5) }}>{text}</div>
      ); })}
    </div>
  );
};

const CHEAT: [string, string][] = [
  ['Push-in · Over the top', 'everyday bins'],
  ['Click bumps · Magnets', 'stays shut'],
  ['Hinge', "won't get lost"],
  ['Latches', 'carried around'],
  ['Slide-in', 'pencil boxes'],
  ['Screw on · Bayonet', 'round jars'],
];
const CHEAT_T = [532.31, 535.03, 537.72, 539.76, 542.03, 544.16];

const CheatSheet: React.FC<{ s0: number }> = ({ s0 }) => {
  const t = useT(); const k = pop(t, 0, 0.5);
  return (
    <div style={{ position: 'absolute', left: 360, right: 360, top: 120, background: C.bg, borderRadius: 40, padding: '28px 48px', boxShadow: '0 14px 40px rgba(0,0,0,.35)', scale: `${k}`, opacity: Math.min(1, k * 1.5) }}>
      <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 70, color: C.yellow, textAlign: 'center', marginBottom: 14 }}>WHICH LID?</div>
      {CHEAT.map(([a, b], i) => {
        const r = ease(t, CHEAT_T[i] - s0 - 0.1, 0.4);
        return (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: i ? `2px solid ${C.dim}` : 'none', opacity: r, translate: `${(1 - r) * 40}px 0` }}>
            <span style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 52, color: C.ink }}>{a}</span>
            <span style={{ fontFamily: 'Nunito', fontWeight: 900, fontSize: 44, color: C.orange }}>{b}</span>
          </div>
        );
      })}
    </div>
  );
};

const PROMISE_CHIPS: [string, string][] = [['PUSH-IN', C.orange], ['OVER THE TOP', C.teal], ['CLICK BUMPS', C.yellow], ['MAGNETS', C.red], ['HINGES', C.green], ['LATCHES', C.blue], ['SLIDE-IN', C.orange], ['SCREW CAPS', C.teal], ['TWIST-LOCK', C.yellow]];

// section chips (Part 3)
const TITLE: Record<string, [string, string?]> = {
  'WHY GAPS VARY': ['GET THE GAP RIGHT'], 'FIT TEST': ['FIT TEST'], 'BREAKAWAY BASE': ['BREAKAWAY BASE'], 'READ THE TEST': ['READ THE TEST'], 'TIGHT OR LOOSE': ['TIGHT OR LOOSE'],
  'OVER THE TOP': ['OVER THE TOP', C.teal], 'BOTH SIDES': ['BOTH SIDES', C.teal], FLAT: ['FLAT', C.teal], 'SLIDE-IN': ['SLIDE-IN', C.teal],
  'KEEP IT SHUT': ['CLICK BUMPS', C.green], HANDLE: ['HANDLE', C.green], MAGNETS: ['MAGNETS', C.green], 'MAGNET TIPS': ['MAGNET TIPS', C.green],
  HINGE: ['HINGE', C.green], 'HINGE TYPES': ['HINGE TYPES', C.green], LATCHES: ['LATCHES', C.green],
  'ROUND JARS': ['ROUND JARS', C.blue], BAYONET: ['BAYONET', C.blue], 'FLIP-TOP': ['FLIP-TOP', C.blue], TETHER: ['TETHER', C.blue],
  'PRINT CHECK': ['PRINT CHECK', C.yellow], 'PRINTING TIPS': ['PRINTING TIPS', C.yellow],
};

export const LayerlingLong: React.FC = () => {
  useFonts(); const { fps } = useVideoConfig();
  const S = LT.sections;
  // slot for each section: from just before its voice starts to just before the next one; Part 2 is one slot
  const slots: { name: string; a: number; b: number }[] = [];
  S.forEach(([name, start], i) => {
    if (start >= P2.start && start < P2.end) return;
    const a = i === 0 ? 0 : start >= P2.end && S[i - 1][1] < P2.end ? P2.end : start - 0.2;
    const nxt = S[i + 1]; const b = !nxt ? LT.total : nxt[1] >= P2.start && nxt[1] < P2.end ? P2.start : nxt[1] - 0.2;
    slots.push({ name, a, b });
  });
  const sec = (n: string) => slots.find((s) => s.name === n)!;
  const F = (x: number) => Math.round(x * fps);

  return (
    <AbsoluteFill style={{ background: '#faf7f0' }}>
      {/* footage */}
      <Sequence from={F(P2.start)} durationInFrames={F(P2.end) - F(P2.start)}>
        <OffthreadVideo src={staticFile('layerling/long/PART2.mp4')} muted style={{ width: 1920, height: 1080 }} />
      </Sequence>
      {slots.map((s) => {
        const list = CLIPS[s.name] ?? [{ src: s.name }];
        const total = F(s.b) - F(s.a);
        return list.map((c, j) => {
          const from = F(s.a) + Math.round((total * j) / list.length), to = F(s.a) + Math.round((total * (j + 1)) / list.length);
          return <Sequence key={s.name + j} from={from} durationInFrames={to - from}><Footage clip={c} dur={(to - from) / fps} /></Sequence>;
        });
      })}

      {/* section chips */}
      {slots.filter((s) => TITLE[s.name]).map((s) => (
        <Sequence key={'chip' + s.name} from={F(s.a)} durationInFrames={F(s.b) - F(s.a)} layout="none"><Chip text={TITLE[s.name][0]} color={TITLE[s.name][1]} /></Sequence>
      ))}

      {/* intro */}
      <At a={1.6} b={3.6}><Tag text="TOO TIGHT" bg={C.red} y={880} size={64} /></At>
      <At a={5.0} b={6.6}><Tag text="TOO LOOSE" bg={C.red} y={880} size={64} /></At>
      <At a={7.6} b={sec('HOOK').b}><Card lines={[{ text: 'IT COMES DOWN TO', size: 64, color: C.sub }, { text: 'ONE NUMBER', color: C.yellow, size: 120 }]} y={300} /></At>
      <At a={sec('PROMISE').a} b={sec('PROMISE').b}>
        <Card lines={[{ text: 'EVERY KIND OF LID', size: 104 }, { text: 'free, in your browser', size: 54, color: C.orange }]} y={160} />
        <ChipRow y={690} chips={PROMISE_CHIPS.map(([text, bg], i) => [text, bg, 17.6 - sec('PROMISE').a + i * 0.75] as [string, string, number])} />
      </At>

      {/* fit */}
      <At a={148.5} b={sec('WHY GAPS VARY').b}><Tag text="NOZZLE · FILAMENT · SLICER" y={960} /></At>
      <At a={185.4} b={195.2}><HoleScan /></At>
      <At a={200.2} b={sec('READ THE TEST').b}><Tag text="OLD LIDS KEEP THEIR GAP: MAKE THE LID AGAIN" bg={C.orange} y={960} size={42} /></At>
      <At a={sec('TWO QUESTIONS').a + 1.5} b={sec('TWO QUESTIONS').b}>
        <Card lines={[{ text: '1  HOW DOES IT SIT?', size: 88, color: C.teal }]} y={280} />
        <Card lines={[{ text: '2  WHAT KEEPS IT SHUT?', size: 88, color: C.green }]} y={520} t0={1.6} />
      </At>

      {/* closures */}
      <At a={sec('HANDLE').a + 0.3} b={(sec('HANDLE').a + sec('HANDLE').b) / 2}><Tag text="PULL TAB" y={960} /></At>
      <At a={(sec('HANDLE').a + sec('HANDLE').b) / 2} b={sec('HANDLE').b}><Tag text="FINGER NOTCH" y={960} /></At>
      <At a={319.5} b={sec('MAGNETS').b}><Tag text="6 × 2 mm DEFAULT · 8 × 3 · 10 × 3" y={960} /></At>
      <At a={335.8} b={343.0}><Magnets flipAt={3.4} /></At>
      <At a={343.1} b={sec('MAGNET TIPS').b}><Card lines={[{ text: 'KEEP SMALL MAGNETS AWAY', size: 76, color: C.yellow }, { text: 'FROM KIDS AND PETS', size: 76, color: C.yellow }]} y={330} /></At>
      <At a={sec('RE-HOOK').a} b={sec('RE-HOOK').b}><Card lines={[{ text: 'STILL TO COME', size: 60, color: C.sub }, { text: 'FILAMENT-PIN HINGE', size: 80 }, { text: 'SODA-BOTTLE CAPS', size: 80, color: C.orange }]} y={240} /></At>
      <At a={362.0} b={373.8}><Tag text="1.75 mm PIN = A PIECE OF FILAMENT" y={960} /></At>
      <At a={369.6} b={373.8}><Tag text="PRINTED PIN: ABOUT 3 mm" bg={C.orange} y={860} /></At>
      <At a={397.6} b={401.0}><Tag text="TEARDROP HOLES PRINT CLEAN" y={960} /></At>
      <At a={401.1} b={sec('HINGE TYPES').b}><Tag text="FLUSH + PIVOT: NO MAGNETS" bg={C.orange} y={960} /></At>
      <At a={420.5} b={sec('LATCHES').b}><Tag text="LATCHES OR A HANDLE, NOT BOTH" bg={C.orange} y={960} /></At>

      {/* jars */}
      <At a={441.0} b={sec('ROUND JARS').b}><Tag text="JAR SIZES ARE MEASURED: TEST ONE CAP FIRST" bg={C.orange} y={960} size={42} /></At>
      <At a={471.2} b={sec('FLIP-TOP').b}><Tag text="PRINT IN PETG" y={960} /></At>
      <At a={488.8} b={sec('TETHER').b}><Tag text="PETG OR TPU" y={960} /></At>

      {/* finish */}
      <At a={518.0} b={523.9}><Tag text="TIGHT ALL ROUND? TRY 0.25" y={960} /></At>
      <At a={523.9} b={sec('PRINTING TIPS').b}><Tag text="CATCHES AT THE BOTTOM? ELEPHANT'S FOOT" bg={C.orange} y={960} size={42} /></At>
      <At a={sec('WHICH LID').a} b={sec('WHICH LID').b}><CheatSheet s0={sec('WHICH LID').a} /></At>
      <At a={sec('OUTRO').a} b={LT.total}>
        <Card lines={[{ text: 'PRINT THE FIT TEST', size: 70, color: C.yellow }, { text: 'PICK THE LID', size: 70 }, { text: 'CHECK IT ON SCREEN', size: 70, color: C.orange }]} y={170} />
        <ChipRow y={800} size={64} chips={[['LIKE', C.yellow, 555.2 - sec('OUTRO').a], ['SHARE', C.teal, 556.4 - sec('OUTRO').a], ['SUBSCRIBE', C.orange, 558.6 - sec('OUTRO').a]]} />
      </At>
    </AbsoluteFill>
  );
};
