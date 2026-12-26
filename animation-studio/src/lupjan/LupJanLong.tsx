// LupJanLong.tsx: January Layerling update (Long, 1920x1080). Footage: layerling-recorder/lj-long.mjs. NO music.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop } from '../adaptive/kit';
import { LJ as BD } from './timeline';

const FPS = 30;
const F = (x: number) => Math.round(x * FPS);
const T = BD.t;
type Sec = [string, string, number, number];
const SECS = BD.sections as unknown as Sec[];
const clipLen = (k: string) => (BD.clipDur as Record<string, number>)[k];

const CHIP: Record<string, [string, string]> = {
  DRAWERS_THAT_RUN_ON_RAILS: ['1 · DRAWERS ON RAILS', '#2f7de1'], FRONTS_AND_HANDLES: ['1 · FRONTS AND HANDLES', '#2f7de1'],
  A_BEARING_THAT_PRINTS_ASSEMBLED: ['2 · PRINT-IN-PLACE BEARING', '#8b5cf6'], A_CABLE_CHAIN_IN_ONE_PIECE: ['3 · CABLE CHAIN', '#10b981'],
  FRENCH_CLEATS_FOR_THE_WALL: ['4 · FRENCH CLEATS', '#0ea5e9'], A_ROOF_FOR_A_MODEL_HOUSE: ['5 · HOUSE ROOF', '#ef4444'],
  ADAPTERS_BETWEEN_TWO_SHAPES: ['6 · ADAPTER', '#eab308'], BLEND_SHAPES_THAT_FLOW_TOGETHER: ['7 · BLEND', '#ec4899'],
  TURN_IT_INTO_A_VIDEO: ['8 · TURNTABLE VIDEO', C.orange], WHICH_ONE_FIRST: ['WHICH ONE FIRST?', C.orange],
};

const Footage: React.FC<{ src: string; dur: number }> = ({ src, dur }) => {
  const len = clipLen(src) ?? dur; const rate = Math.min(1.6, Math.max(0.5, len / dur));
  return <OffthreadVideo src={staticFile(`lupjan/${src}.mp4`)} muted playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};
const At: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => (
  <Sequence from={F(a)} durationInFrames={Math.max(1, F(b) - F(a))} layout="none">{children}</Sequence>
);
const Chip: React.FC<{ text: string; color: string }> = ({ text, color }) => {
  const t = useT(); const k = pop(t, 0.3, 0.45);
  return (
    <div style={{ position: 'absolute', left: 112, top: 150, display: 'flex', alignItems: 'center', gap: 14, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 1.5) }}>
      <div style={{ width: 18, height: 54, borderRadius: 9, background: color }} />
      <div style={{ background: C.bg, color: C.ink, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 44, padding: '6px 26px', borderRadius: 18, boxShadow: '0 8px 22px rgba(0,0,0,.3)', letterSpacing: 1 }}>{text}</div>
    </div>
  );
};
const Card: React.FC<{ lines: { text: string; color?: string; size?: number }[]; y?: number; t0?: number; low?: boolean; bl?: boolean; tl?: boolean }> = ({ lines, y = 150, t0 = 0, low, bl, tl }) => {
  const t = useT(); const k = pop(t, t0, 0.5);
  return (
    <div style={tl ? { position: 'absolute', left: 90, top: 110, display: 'flex' } : bl ? { position: 'absolute', left: 90, bottom: 175, display: 'flex' } : low ? { position: 'absolute', right: 40, bottom: 40, display: 'flex' } : { position: 'absolute', left: 240, right: 0, top: y, display: 'flex', justifyContent: 'center' }}>
      <div style={{ background: C.bg, borderRadius: low ? 26 : 36, padding: low ? '14px 34px 18px' : '22px 56px 28px', transformOrigin: tl ? 'left top' : bl ? 'left bottom' : low ? 'right bottom' : undefined, boxShadow: '0 14px 40px rgba(0,0,0,.35)', scale: `${k}`, opacity: Math.min(1, k * 1.5), textAlign: 'center' }}>
        {lines.map((l, i) => <div key={i} style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: (l.size ?? 72) * (low ? 0.66 : 1), color: l.color ?? C.ink, lineHeight: 1.1 }}>{l.text}</div>)}
      </div>
    </div>
  );
};
const ChipRow: React.FC<{ chips: [string, string, number][]; y: number; size?: number }> = ({ chips, y, size = 56 }) => {
  const t = useT();
  return (
    <div style={{ position: 'absolute', top: y, left: 160, width: 1600, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 24 }}>
      {chips.map(([text, bg, t0]) => { const k = pop(t, t0, 0.4); return (
        <div key={text} style={{ background: bg, color: C.bg, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, padding: `${size * 0.22}px ${size * 0.6}px`, borderRadius: size, boxShadow: '0 8px 22px rgba(0,0,0,.3)', scale: `${k}`, opacity: Math.min(1, k * 1.5) }}>{text}</div>
      ); })}
    </div>
  );
};
const XFade: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame(); const o = on ? interpolate(f, [0, 0.5 * FPS], [0, 1], { extrapolateRight: 'clamp' }) : 1;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const Dim: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: '#1d2433', opacity: interpolate(f, [0, 0.6 * FPS], [0, 0.55], { extrapolateRight: 'clamp' }) }} />; };

/** Side view of two French cleat rails: the object rail drops onto the wall rail (a drawing, not the app). */
const CleatDiagram: React.FC<{ spacer?: boolean }> = ({ spacer }) => {
  const t = useT(); const k = pop(t, 0.1, 0.5);
  const lift = spacer ? 0 : interpolate(t, [0.3, 1.6, 2.8, 3.8], [-140, 0, 0, -140], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#f4f1ea', opacity: Math.min(1, k) }}>
      <svg viewBox="0 0 1920 1080">
        <rect x="560" y="120" width="120" height="860" fill="#c9c2b2" />
        {/* 45 degree slopes: the wall rail is high at its outer edge, the object rail drops into the pocket behind it */}
        <polygon points="680,560 770,470 770,640 680,640" fill="#2f7de1" />
        {spacer && <rect x="680" y="830" width="90" height="110" fill="#1f9e89" />}
        <g transform={`translate(0 ${lift})`}>
          <polygon points="680,410 770,410 770,470 680,560" fill="#ec4899" />
          <rect x="770" y="300" width="90" height="640" fill="#8b5cf6" />
        </g>
        <g fontFamily="Fredoka" fontWeight="700" fontSize="46" fill="#1d2433">
          <text x="520" y="560" textAnchor="end">WALL</text>
          <text x="1000" y="470">YOUR SHELF OR HOLDER</text>
          <text x="520" y="640" textAnchor="end" fill="#2f7de1">WALL RAIL</text>
          <text x="1000" y="380" fill="#ec4899">OBJECT RAIL</text>
          {spacer && <text x="1000" y="900" fill="#1f9e89">SPACER, AS THICK AS ONE RAIL</text>}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
const Tag: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: 'absolute', right: 440, top: 150, background: C.bg, color: C.ink, fontFamily: 'Fredoka', fontWeight: 700, fontSize: 34, padding: '6px 22px', borderRadius: 16, boxShadow: '0 8px 22px rgba(0,0,0,.3)' }}>{text}</div>
);
const LIST: [string, string, 'c_drawers' | 'c_roofs', number][] = [
  ['DRAWERS', '#2f7de1', 'c_drawers', 0.3], ['BEARING', '#8b5cf6', 'c_drawers', 1.3], ['CABLE CHAIN', '#10b981', 'c_drawers', 2.7], ['FRENCH CLEATS', '#0ea5e9', 'c_drawers', 3.9],
  ['HOUSE ROOF', '#ef4444', 'c_roofs', 0.4], ['ADAPTER', '#eab308', 'c_roofs', 1.8], ['BLEND', '#ec4899', 'c_roofs', 2.8], ['TURNTABLE VIDEO', C.orange, 'c_roofs', 4.3],
];

export const LupJanLong: React.FC = () => {
  useFonts();
  const sec = (k: string) => { const i = SECS.findIndex((s) => s[0] === k); return { a: i === 0 ? 0 : SECS[i][2] - 0.1, b: i < SECS.length - 1 ? SECS[i + 1][2] - 0.1 : BD.total }; };
  const XF = 0.5;
  const setup = sec('SETUP'), video = sec('TURN_IT_INTO_A_VIDEO');
  return (
    <AbsoluteFill style={{ background: '#f4f1ea' }}>
      {SECS.map(([key], i) => {
        if (!clipLen(key)) return null;
        const { a, b } = sec(key); const last = i === SECS.length - 1;
        return (
          <Sequence key={key} from={F(a)} durationInFrames={F(b - a + (last ? 0 : XF))}>
            <XFade on={i > 0}><Footage src={key} dur={b - a} /></XFade>
          </Sequence>
        );
      })}

      {SECS.filter(([k]) => CHIP[k]).map(([k]) => { const { a, b } = sec(k); return (
        <At key={'c' + k} a={a} b={b}><Chip text={CHIP[k][0]} color={CHIP[k][1]} /></At>
      ); })}

      <At a={T.free} b={setup.a}><AbsoluteFill style={{ translate: '410px 0px' }}><Card lines={[{ text: 'NEW IN LAYERLING', size: 66 }, { text: 'FREE CAD IN YOUR BROWSER', size: 44, color: C.orange }]} y={130} /></AbsoluteFill></At>

      {/* what's coming */}
      <At a={T.c_drawers} b={setup.b}>
        <Dim />
        <ChipRow y={360} size={60} chips={LIST.map(([text, color, key, d]) => [text, color, T[key] - T.c_drawers + d] as [string, string, number])} />
      </At>

      <At a={sec('HOOK').a + 2.4} b={sec('HOOK').a + 4.8}><Tag text="TURN IS SIMULATED" /></At>
      <At a={T.think} b={T.setting}><Tag text="TURN IS SIMULATED" /></At>
      <At a={T.like} b={T.like + 6}><ChipRow y={250} chips={[['LIKE IF THIS HELPS', C.yellow, 0.2]]} size={52} /></At>
      <At a={T.fitvid} b={T.fitvid + 3.2}><Card lines={[{ text: 'FIT TEST VIDEO', size: 56 }, { text: 'LINKED IN THE DESCRIPTION', size: 44, color: C.sub }]} bl /></At>

      <At a={T.weight} b={T.has}><CleatDiagram /></At>
      <At a={T.spacer} b={T.build}><CleatDiagram spacer /></At>

      {/* the clip Layerling saved, full screen */}
      {clipLen('turntable_Untitled_design_1') ? (
        <At a={T.saved} b={video.b}>
          <AbsoluteFill style={{ background: '#1d2433', justifyContent: 'center', alignItems: 'center' }}>
            <OffthreadVideo src={staticFile('lupjan/turntable_Untitled_design_1.mp4')} muted style={{ width: 1600, height: 900, objectFit: 'contain', borderRadius: 24 }} />
          </AbsoluteFill>
          <Card lines={[{ text: 'THE VIDEO LAYERLING SAVED', size: 48 }]} bl />
        </At>
      ) : null}

      <At a={T.earlier} b={T.outro}><Card lines={[{ text: 'EARLIER UPDATE VIDEO', size: 56 }, { text: 'LINKED IN THE DESCRIPTION', size: 44, color: C.sub }]} bl /></At>
      <At a={T.comment} b={BD.total}><Card lines={[{ text: 'WHICH WOULD YOU MAKE FIRST?', size: 60 }]} y={170} /></At>
      <At a={T.outro} b={BD.total}>
        <ChipRow y={820} chips={[['LIKE', C.yellow, 0.9], ['SHARE', C.teal, 2.0], ['SUBSCRIBE', C.orange, 4.2]]} />
        <At a={4.6} b={BD.total}><Card lines={[{ text: 'THE LAYERS EXPLAINED', size: 52, color: C.sub }]} y={960 - 660} /></At>
      </At>
    </AbsoluteFill>
  );
};
export const LUPJAN_TOTAL = BD.total;
