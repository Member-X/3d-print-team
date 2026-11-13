// MotionSample.tsx — 2D motion-graphics style sample for the "Smooth Curves With Adaptive Layer Height" video.
// Flat shapes, bold type, spring motion. Core Remotion only (no add-on packages).
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring, Easing, staticFile, delayRender, continueRender } from 'remotion';

export const MG = { bg: '#13203b', panel: '#1c2d50', ink: '#f4f1ea', sub: '#9fb0cf', orange: '#ff9f43', teal: '#2ec4b6', yellow: '#ffd23f', red: '#ff5a5f' };
const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

// load the channel fonts (Fredoka for titles, Nunito for labels)
export const useFonts = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    const faces = [
      new FontFace('Fredoka', `url(${staticFile('fonts/fredoka-latin-700-normal.woff2')})`, { weight: '700' }),
      new FontFace('Nunito', `url(${staticFile('fonts/nunito-latin-900-normal.woff2')})`, { weight: '900' }),
    ];
    Promise.all(faces.map((f) => f.load())).then((loaded) => { loaded.forEach((f) => (document as any).fonts.add(f)); continueRender(handle); }).catch(() => continueRender(handle));
  }, [handle]);
};

// one layer stack for a dome of radius R; layers = list of thickness values (px)
type Layer = { z: number; t: number };
const domeHalfWidth = (R: number, z: number) => R * Math.sqrt(Math.max(0, 1 - (z / R) ** 2));
const fixedLayers = (R: number, t: number): Layer[] => { const out: Layer[] = []; for (let z = 0; z < R - 0.5; z += t) out.push({ z, t: Math.min(t, R - z) }); return out; };
const adaptiveLayers = (R: number, tMax: number, tMin: number): Layer[] => { const out: Layer[] = []; let z = 0; while (z < R - 0.5) { const k = Math.pow(z / R, 1.6); const t = Math.min(tMax + (tMin - tMax) * k, R - z); out.push({ z, t }); z += t; } return out; };
const mix = (a: string, b: string, k: number) => { const p = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`; };

const Dome: React.FC<{ layers: Layer[]; R: number; tMin: number; tMax: number; colored: boolean; reveal: number; cx: number; by: number }> = ({ layers, R, tMin, tMax, colored, reveal, cx, by }) => {
  const shown = Math.floor(layers.length * reveal);
  return (
    <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
      {/* ideal curve */}
      <path d={`M ${cx - R} ${by} A ${R} ${R} 0 0 1 ${cx + R} ${by}`} fill="none" stroke={MG.sub} strokeWidth={3} strokeDasharray="10 10" opacity={0.6} />
      {layers.slice(0, shown).map((L, i) => {
        const w = domeHalfWidth(R, L.z + L.t); const k = (tMax - L.t) / (tMax - tMin || 1);
        const col = colored ? mix(MG.teal, MG.orange, Math.max(0, Math.min(1, k))) : MG.ink;
        return <rect key={i} x={cx - w} y={by - L.z - L.t} width={w * 2} height={Math.max(1, L.t - 1.5)} rx={Math.min(6, L.t / 2)} fill={col} />;
      })}
    </svg>
  );
};

const Title: React.FC<{ text: string; color?: string; y: number; delay?: number; size?: number }> = ({ text, color = MG.ink, y, delay = 0, size = 96 }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  return (
    <div style={{ position: 'absolute', left: 120, top: y, display: 'flex', gap: size * 0.02, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color }}>
      {text.split('').map((ch, i) => {
        const s = spring({ frame: frame - delay - i * 1.2, fps, config: { damping: 14, stiffness: 160 } });
        return <span key={i} style={{ display: 'inline-block', translate: `0px ${(1 - s) * 60}px`, opacity: s, whiteSpace: 'pre' }}>{ch}</span>;
      })}
    </div>
  );
};

const Pill: React.FC<{ text: string; x: number; y: number; delay: number; bg: string; fg?: string }> = ({ text, x, y, delay, bg, fg = MG.bg }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 12 } });
  return <div style={{ position: 'absolute', left: x, top: y, scale: `${s}`, transformOrigin: 'left center', background: bg, color: fg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 38, padding: '14px 30px', borderRadius: 40, letterSpacing: 1 }}>{text}</div>;
};

const Bar: React.FC<{ label: string; value: number; max: number; y: number; color: string; delay: number }> = ({ label, value, max, y, color, delay }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 20 } });
  return (
    <div style={{ position: 'absolute', left: 120, top: y, fontFamily: 'Nunito', fontWeight: 900, color: MG.ink }}>
      <div style={{ fontSize: 30, color: MG.sub, marginBottom: 8 }}>{label}</div>
      <div style={{ width: 620 * (value / max) * s, height: 34, borderRadius: 17, background: color }} />
    </div>
  );
};

const SceneFixed: React.FC = () => {
  const frame = useCurrentFrame(); const R = 380, t = 38;
  const reveal = interpolate(frame, [20, 110], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const lens = interpolate(frame, [110, 135], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  return (
    <AbsoluteFill style={{ background: MG.bg }}>
      <Title text="STAIR STEPS" y={140} />
      <Title text="every layer the same" y={260} size={44} color={MG.sub} delay={10} />
      <Dome layers={fixedLayers(R, t)} R={R} tMin={t} tMax={t} colored={false} reveal={reveal} cx={1300} by={900} />
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <circle cx={1300} cy={560} r={150 * lens} fill="none" stroke={MG.yellow} strokeWidth={10} />
        <line x1={1300 + 106 * lens} y1={560 + 106 * lens} x2={1300 + 190 * lens} y2={560 + 190 * lens} stroke={MG.yellow} strokeWidth={16} strokeLinecap="round" />
      </svg>
      <Pill text="WIDE STEPS ON TOP" x={120} y={520} delay={125} bg={MG.yellow} />
      <Pill text="SIDES LOOK FINE" x={120} y={620} delay={140} bg={MG.teal} />
    </AbsoluteFill>
  );
};

const SceneAdaptive: React.FC = () => {
  const frame = useCurrentFrame(); const R = 380, tMax = 38, tMin = 9;
  const reveal = interpolate(frame, [10, 100], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const wipe = interpolate(frame, [0, 18], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: MG.bg }}>
      <AbsoluteFill style={{ background: MG.panel, clipPath: `inset(${(1 - wipe) * 100}% 0 0 0)` }} />
      <Title text="ADAPTIVE" y={140} color={MG.orange} />
      <Title text="thin only where it curves" y={260} size={44} color={MG.sub} delay={10} />
      <Dome layers={adaptiveLayers(R, tMax, tMin)} R={R} tMin={tMin} tMax={tMax} colored reveal={reveal} cx={1300} by={900} />
      <Pill text="THICK: STEEP SIDES" x={120} y={400} delay={95} bg={MG.teal} />
      <Pill text="THIN: GENTLE TOP" x={120} y={490} delay={110} bg={MG.orange} />
      <Bar label="ALL THIN LAYERS" value={10} max={10} y={640} color={MG.red} delay={130} />
      <Bar label="ADAPTIVE" value={5.5} max={10} y={740} color={MG.teal} delay={145} />
    </AbsoluteFill>
  );
};

export const MotionSample: React.FC = () => {
  useFonts(); const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: MG.bg }}>
      <Sequence durationInFrames={6 * fps}><SceneFixed /></Sequence>
      <Sequence from={6 * fps} durationInFrames={7 * fps}><SceneAdaptive /></Sequence>
    </AbsoluteFill>
  );
};
