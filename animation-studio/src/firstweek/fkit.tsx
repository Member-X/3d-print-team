// fkit.tsx: pieces for "Your First Week With a 3D Printer": real web stills (cropped, privacy blur, highlight),
// Layerling clips, the real Bambu Studio slice of our own test part, and simple diagrams.
import React, { useEffect, useMemo, useState } from 'react';
import { Img, OffthreadVideo, Sequence, Freeze, staticFile, delayRender, continueRender } from 'remotion';
import { C, useT, ease, inout, pop, lerp } from '../adaptive/kit';

// ---------- web stills (all 1332 x 896, from the user's Chrome) ----------
export type Rect = [number, number, number, number]; // x0, y0, x1, y1 in source pixels
const SRC_W = 1332, SRC_H = 896;
// user's MakerWorld avatar (top right) is always blurred when it is in view
const AVATAR: Rect = [1255, 10, 1305, 64];
export const Still: React.FC<{ src: string; x: number; y: number; w: number; crop?: Rect; to?: Rect; k?: number; blur?: Rect[]; hi?: Rect; hiK?: number; hiColor?: string; t0?: number; radius?: number; mw?: boolean; shadow?: boolean }> = ({ src, x, y, w, crop = [0, 0, SRC_W, SRC_H], to, k = 0, blur = [], hi, hiK = 1, hiColor = C.yellow, t0 = 0, radius = 18, mw = true, shadow = true }) => {
  const t = useT(); const a = ease(t, t0, 0.45);
  const c = to ? (crop.map((v, i) => lerp(v, to[i], k)) as Rect) : crop;
  const sw = c[2] - c[0], sh = c[3] - c[1]; const s = w / sw; const h = sh * s;
  // keep the box size fixed at the starting crop's aspect so a zoom does not resize the card
  const h0 = (crop[3] - crop[1]) * (w / (crop[2] - crop[0]));
  const blurs = mw ? [...blur, AVATAR] : blur;
  const sy = h0 / h; const S = s * (to ? Math.max(1, sy) : 1);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h0, borderRadius: radius, overflow: 'hidden', opacity: a, scale: `${lerp(0.96, 1, a)}`, boxShadow: shadow ? '0 18px 50px rgba(0,0,0,0.45)' : undefined, background: '#000' }}>
      <div style={{ position: 'absolute', left: -c[0] * S, top: -c[1] * S, width: SRC_W * S, height: SRC_H * S }}>
        <Img src={staticFile(`firstweek/${src}`)} style={{ width: '100%', height: '100%' }} />
        {blurs.map((b, i) => <div key={i} style={{ position: 'absolute', left: b[0] * S, top: b[1] * S, width: (b[2] - b[0]) * S, height: (b[3] - b[1]) * S, backdropFilter: 'blur(14px)', background: 'rgba(40,44,52,0.55)', borderRadius: 10 * S }} />)}
        {hi && <div style={{ position: 'absolute', left: hi[0] * S - 8, top: hi[1] * S - 8, width: (hi[2] - hi[0]) * S + 16, height: (hi[3] - hi[1]) * S + 16, border: `${6}px solid ${hiColor}`, borderRadius: 14, opacity: hiK, scale: `${lerp(1.15, 1, Math.min(1, hiK))}` }} />}
      </div>
    </div>
  );
};

// ---------- Layerling clips ----------
// seg = [sourceStart, sourceEnd] seconds; plays at 1x from beat time `at`, then holds its last frame.
export const Clip: React.FC<{ src: string; seg: [number, number]; at?: number; x: number; y: number; w: number; crop?: Rect; t0?: number }> = ({ src, seg, at = 0, x, y, w, crop = [0, 0, 1920, 1080], t0 = 0 }) => {
  const t = useT(); const a = ease(t, t0, 0.4); const len = seg[1] - seg[0];
  const sw = crop[2] - crop[0], sh = crop[3] - crop[1]; const s = w / sw; const h = sh * s;
  const vid = <OffthreadVideo src={staticFile(`firstweek/${src}`)} muted startFrom={Math.round(seg[0] * 30)} style={{ width: 1920 * s, height: 1080 * s }} />;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 18, overflow: 'hidden', opacity: a, boxShadow: '0 18px 50px rgba(0,0,0,0.45)', background: '#f7f3ea' }}>
      <div style={{ position: 'absolute', left: -crop[0] * s, top: -crop[1] * s }}>
        {t < at + len ? <Sequence from={Math.round(at * 30)} layout="none">{vid}</Sequence> : <Freeze frame={Math.round(len * 30) - 1}>{vid}</Freeze>}
      </div>
    </div>
  );
};

// ---------- real slice of our test part (Bambu Studio CLI, P2S 0.4, 0.20 mm) ----------
type SliceLayer = { z: number; model: number[][][]; support: number[][][] };
const cache: Record<string, SliceLayer[]> = {};
export const useSlice = (name: string) => {
  const [d, setD] = useState<SliceLayer[] | null>(cache[name] ?? null);
  const [h] = useState(() => (cache[name] ? null : delayRender(`slice ${name}`)));
  useEffect(() => { if (cache[name]) return; fetch(staticFile(`firstweek/${name}.json`)).then((r) => r.json()).then((j) => { cache[name] = j.layers; setD(j.layers); if (h !== null) continueRender(h); }); }, [name, h]);
  return d;
};
// iso view: x right, y away, z up
export const SliceView: React.FC<{ name: string; cx: number; by: number; s?: number; upTo: number; floatHi?: number; showSupport?: boolean }> = ({ name, cx, by, s = 13, upTo, floatHi = 0, showSupport = true }) => {
  const L = useSlice(name);
  const geo = useMemo(() => {
    if (!L) return null;
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const l of L) for (const seg of l.model) for (const p of seg) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    const P = (p: number[], z: number) => `${(cx + (p[0] - mx) * s - (p[1] - my) * s * 0.42).toFixed(1)} ${(by - z * s + (p[1] - my) * s * 0.32).toFixed(1)}`;
    const d = (segs: number[][][], z: number) => segs.map((g) => 'M ' + g.map((p) => P(p, z)).join(' L ')).join(' ');
    const postMaxX = x0 + 12.5;
    return L.map((l) => {
      const arm = l.model.filter((g) => g.some((p) => p[0] > postMaxX));
      return { z: l.z, model: d(l.model, l.z), support: d(l.support, l.z), arm: d(arm, l.z) };
    });
  }, [L, cx, by, s]);
  if (!geo) return null;
  return <g>
    {geo.filter((l) => l.z <= upTo + 1e-6).map((l, i) => <g key={i}>
      {showSupport && l.support && <path d={l.support} stroke={C.teal} strokeWidth={1.2} fill="none" opacity={0.85} />}
      <path d={l.model} stroke={C.orange} strokeWidth={1.3} fill="none" />
      {floatHi > 0 && l.z > 22 && l.z < 23.1 && l.arm && <path d={l.arm} stroke={C.red} strokeWidth={3} fill="none" opacity={floatHi} />}
    </g>)}
  </g>;
};
export const LayerSlider: React.FC<{ x: number; y: number; h: number; v: number; max: number }> = ({ x, y, h, v, max }) => (
  <g><rect x={x - 6} y={y} width={12} height={h} rx={6} fill={C.dim} /><rect x={x - 6} y={y + h * (1 - v / max)} width={12} height={h * (v / max)} rx={6} fill={C.teal} />
    <rect x={x - 34} y={y + h * (1 - v / max) - 18} width={68} height={36} rx={10} fill={C.ink} />
    <text x={x + 50} y={y + h * (1 - v / max) + 12} fontFamily="Nunito" fontWeight={900} fontSize={32} fill={C.ink}>{v.toFixed(1)} mm</text></g>
);

// ---------- first layer cross-sections (illustration) ----------
// kind: high = round strands with gaps, good = flat lines pressed together, low = ridged, squeezed out
export const FirstLayer: React.FC<{ x: number; y: number; w: number; kind: 'high' | 'good' | 'low'; k?: number }> = ({ x, y, w, kind, k = 1 }) => {
  const n = 7; const step = w / n; const col = kind === 'good' ? C.green : kind === 'high' ? C.orange : C.red;
  return <g opacity={k} transform={`translate(0 ${(1 - k) * 30})`}>
    <rect x={x - 20} y={y} width={w + 40} height={26} rx={6} fill="#56627f" />
    {Array.from({ length: n }).map((_, i) => {
      const cx = x + step * (i + 0.5);
      if (kind === 'high') return <ellipse key={i} cx={cx} cy={y - step * 0.3} rx={step * 0.32} ry={step * 0.3} fill={col} />;
      if (kind === 'good') return <rect key={i} x={cx - step * 0.53} y={y - step * 0.36} width={step * 1.06} height={step * 0.36} rx={step * 0.16} fill={col} />;
      return <path key={i} d={`M ${cx - step * 0.5} ${y} L ${cx - step * 0.5} ${y - step * 0.18} Q ${cx - step * 0.25} ${y - step * 0.42} ${cx} ${y - step * 0.2} Q ${cx + step * 0.25} ${y - step * 0.42} ${cx + step * 0.5} ${y - step * 0.18} L ${cx + step * 0.5} ${y} Z`} fill={col} />;
    })}
    {/* nozzle */}
    <g transform={`translate(${x + w * 0.5} ${y - (kind === 'high' ? step * 1.25 : kind === 'good' ? step * 0.72 : step * 0.45)})`}><path d="M -40 -150 L 40 -150 L 40 -60 L 14 -60 L 6 -20 L -6 -20 L -14 -60 L -40 -60 Z" fill="#c9a24a" /></g>
  </g>;
};

// ---------- hook made of layers (illustration): upright = layers across the bend, flat = layers along it ----------
export const LayerHook: React.FC<{ x: number; by: number; flat?: boolean; snap?: number; s?: number }> = ({ x, by, flat, snap = 0, s = 1 }) => {
  // hook outline: vertical bar with a J at the bottom, drawn as stacked strips
  const rows = 16;
  if (!flat) {
    // standing: strips are horizontal slices through the J (weak across the curve)
    return <g transform={`translate(${x} ${by}) scale(${s})`}>{Array.from({ length: rows }).map((_, i) => {
      const y = -i * 22; const crack = snap > 0 && i === 5;
      const parts: [number, number][] = i < 4 ? [[-110, 220]] : [[-110, 50], ...(i < 6 ? [[60, 50] as [number, number]] : [])];
      return <g key={i} transform={crack ? `translate(${snap * 30} ${-snap * 40}) rotate(${snap * 12})` : i > 5 && snap > 0 ? `translate(${snap * 30} ${-snap * 40}) rotate(${snap * 12})` : ''}>{parts.map(([px, pw], j) => <rect key={j} x={px} y={y - 20} width={pw} height={20} rx={4} fill={i % 2 ? C.orange : '#e88a2e'} />)}</g>;
    })}{snap > 0 && <path d="M -130 -112 L 130 -112" stroke={C.red} strokeWidth={6} strokeDasharray="14 10" opacity={snap} />}</g>;
  }
  // flat: the J lies on its side and strips run along its whole outline
  return <g transform={`translate(${x} ${by}) scale(${s})`}>{Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M ${-200} ${-60 - i * 14} L 120 ${-60 - i * 14} Q 200 ${-60 - i * 14} 200 ${-120 - i * 14} L 200 ${-150 - i * 14}`} stroke={i % 2 ? C.teal : '#25a89c'} strokeWidth={14} fill="none" strokeLinecap="round" />)}<rect x={-260} y={-14} width={520} height={14} rx={6} fill="#56627f" /></g>;
};

// ---------- small icons ----------
export const Caliper: React.FC<{ x: number; y: number; s?: number; open?: number; reading?: string; k?: number }> = ({ x, y, s = 1, open = 1, reading, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-300} y={-30} width={620} height={60} rx={8} fill="#b9c2d6" />
    <path d="M -300 -30 L -260 -30 L -260 140 L -290 110 Z" fill="#b9c2d6" />
    <g transform={`translate(${open * 120} 0)`}><rect x={-240} y={-50} width={200} height={110} rx={12} fill="#8e9ab8" /><path d="M -240 30 L -210 30 L -210 140 L -240 110 Z" fill="#8e9ab8" />
      <rect x={-225} y={-38} width={170} height={56} rx={8} fill="#1f2a44" />{reading && <text x={-140} y={-1} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={40} fill={C.green}>{reading}</text>}</g>
    {Array.from({ length: 26 }).map((_, i) => <rect key={i} x={-20 + i * 12} y={-30} width={3} height={i % 5 ? 14 : 24} fill="#56627f" />)}
  </g>
);
export const Fingerprint: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s * k})`} opacity={0.85}>{[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} rx={14 + i * 11} ry={20 + i * 13} fill="none" stroke="#e8d9a8" strokeWidth={5} strokeDasharray={i % 2 ? '30 10' : '50 8'} />)}</g>;
export const SearchBar: React.FC<{ x: number; y: number; w: number; text: string; k: number }> = ({ x, y, w, text, k }) => {
  const n = Math.floor(text.length * Math.min(1, Math.max(0, k)));
  return <div style={{ position: 'absolute', left: x, top: y, width: w, height: 96, borderRadius: 48, background: C.ink, display: 'flex', alignItems: 'center', paddingLeft: 40, boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900, fontSize: 48, color: C.bg }}>🔍&nbsp;&nbsp;{text.slice(0, n)}<span style={{ opacity: Math.floor(k * 8) % 2 ? 1 : 0.2 }}>|</span></div>;
};
export const Boat: React.FC<{ x: number; y: number; s?: number; k?: number; color?: string }> = ({ x, y, s = 1, k = 1, color = C.orange }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><path d="M -160 0 L 160 0 L 120 70 L -130 70 Z" fill={color} /><rect x={-70} y={-90} width={120} height={90} rx={8} fill={color} /><rect x={-50} y={-70} width={36} height={36} rx={18} fill={C.bg} /><rect x={-20} y={-150} width={20} height={60} fill={color} /></g>
);
export const Shelf: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => k <= 0 ? null : (
  <g opacity={k}><rect x={x - 300} y={y} width={600} height={34} rx={6} fill="#b08452" /><rect x={x - 340} y={y - 300} width={40} height={500} fill="#8e9ab8" />
    <path d={`M ${x - 300} ${y + 34} L ${x - 300} ${y + 140} L ${x - 190} ${y + 34} Z`} fill={C.teal} stroke={C.ink} strokeWidth={4} /></g>
);
export const Bed: React.FC<{ x: number; y: number; size: number; k?: number; label?: string }> = ({ x, y, size, k = 1, label }) => (
  <g opacity={k}><rect x={x} y={y} width={size} height={size} rx={14} fill="none" stroke={C.sub} strokeWidth={6} strokeDasharray="20 12" />{label && <text x={x + size / 2} y={y + size + 54} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={34} fill={C.sub}>{label}</text>}</g>
);
export const Dryer: React.FC<{ x: number; y: number; k?: number; t?: number }> = ({ x, y, k = 1, t = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-170} y={-150} width={340} height={300} rx={30} fill="#4b5675" /><circle r={105} fill="#2b3346" /><g transform={`rotate(${t * 60})`}><circle r={80} fill="none" stroke={C.orange} strokeWidth={34} /></g><circle r={26} fill="#4b5675" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 60} ${-170 - ((t * 40 + i * 20) % 40)} q 12 -16 0 -32 q -12 -16 0 -32`} stroke={C.red} strokeWidth={7} fill="none" opacity={0.8} />)}</g>
);
export const Car: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M -220 0 L -200 -70 L -110 -80 L -60 -140 L 90 -140 L 150 -80 L 220 -60 L 230 0 Z" fill={C.blue} /><path d="M -40 -126 L 80 -126 L 120 -84 L -80 -84 Z" fill={C.bg} /><circle cx={-130} cy={0} r={44} fill="#2b3346" /><circle cx={140} cy={0} r={44} fill="#2b3346" />
    <circle cx={180} cy={-260} r={60} fill={C.yellow} />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x={176} y={-360} width={8} height={26} rx={4} fill={C.yellow} transform={`rotate(${a} 180 -260)`} />)}</g>
);
export const Desiccant: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-230} y={-170} width={460} height={260} rx={24} fill="rgba(159,176,207,0.25)" stroke={C.sub} strokeWidth={6} /><rect x={-240} y={-200} width={480} height={40} rx={12} fill={C.sub} /><circle cx={-60} cy={-40} r={90} fill={C.orange} /><circle cx={-60} cy={-40} r={30} fill={C.bg} /><rect x={80} y={-10} width={90} height={70} rx={10} fill="#e9eef8" /><text x={125} y={36} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={22} fill={C.bg}>DRY</text></g>
);
