// akit.tsx: motion pieces for "Do Audiobooks Count as Reading?" (point-counterpoint channel).
// PRINT side = warm (orange/paper), AUDIO side = cool (blue/teal). All SVG pieces use center origins unless noted.
import React from 'react';
import { C, useT, ease, inout, pop, lerp, mix } from '../adaptive/kit';

export const PRINT = '#ff9f43', AUDIO = '#4f9bd8', PAPER = '#f4ead2', PAPERLINE = '#c9b991';
export const YES = C.teal, NO = C.orange;
export const SKIN = ['#f1c27d', '#c68642', '#8d5524', '#e0ac69', '#ffdbac'];

// split-screen background: warm left, cool right; merge 0..1 slides both tints into one centered panel
export const SplitBg: React.FC<{ merge?: number; labels?: boolean; t0?: number }> = ({ merge = 0, labels = true, t0 = 0 }) => {
  const t = useT(); const k = ease(t, t0, 0.5); const m = Math.max(0, Math.min(1, merge));
  const lw = 960 * k * (1 - m), rw = 960 * k * (1 - m);
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: C.bg }} />
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: lw, background: '#2a2438' }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: rw, background: '#16304f' }} />
      {m > 0 && <div style={{ position: 'absolute', inset: 0, background: mix('#2a2438', '#16304f', 0.5), opacity: m }} />}
      <div style={{ position: 'absolute', left: 958, top: 0, bottom: 0, width: 4, background: C.dim, opacity: k * (1 - m) }} />
      {labels && m < 1 && <>
        <div style={{ position: 'absolute', left: 40, top: 30, fontFamily: 'Nunito', fontWeight: 900, fontSize: 30, letterSpacing: 4, color: PRINT, opacity: ease(t, t0 + 0.2) * (1 - m) }}>PRINT</div>
        <div style={{ position: 'absolute', right: 40, top: 30, fontFamily: 'Nunito', fontWeight: 900, fontSize: 30, letterSpacing: 4, color: AUDIO, opacity: ease(t, t0 + 0.2) * (1 - m) }}>AUDIO</div>
      </>}
    </>
  );
};

// claim label in the top-right corner: YES SIDE / NO SIDE / WHAT THE RESEARCH SAYS
export const Side: React.FC<{ kind: 'yes' | 'no' | 'research' | 'both'; t0?: number }> = ({ kind, t0 = 0.4 }) => {
  const t = useT(); const k = pop(t, t0);
  const [txt, bg] = kind === 'yes' ? ['YES SIDE', YES] : kind === 'no' ? ['NO SIDE', NO] : kind === 'both' ? ['BOTH SIDES', C.yellow] : ['WHAT THE RESEARCH SAYS', C.ink];
  if (k <= 0) return null;
  return <div style={{ position: 'absolute', right: 40, top: 30, scale: `${k}`, transformOrigin: 'right center', background: bg, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 28, letterSpacing: 2, padding: '10px 24px', borderRadius: 30 }}>{txt}</div>;
};

// open book (center origin), lines optionally highlighted 0..1 in reading order
export const OpenBook: React.FC<{ x: number; y: number; s?: number; k?: number; hl?: number; lines?: number; cover?: string; flip?: number }> = ({ x, y, s = 1, k = 1, hl = 0, lines = 7, cover = PRINT, flip = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * lerp(0.8, 1, k)})`} opacity={Math.min(1, k * 1.5)}>
    <path d="M -230 -150 Q -115 -175 0 -140 Q 115 -175 230 -150 L 230 160 Q 115 135 0 170 Q -115 135 -230 160 Z" fill={cover} />
    <path d="M -215 -140 Q -110 -160 -4 -128 L -4 152 Q -110 125 -215 146 Z" fill={PAPER} />
    <path d="M 215 -140 Q 110 -160 4 -128 L 4 152 Q 110 125 215 146 Z" fill={PAPER} />
    {Array.from({ length: lines * 2 }).map((_, i) => {
      const side = i < lines ? -1 : 1; const r = i % lines; const yy = -100 + r * 34; const p = Math.max(0, Math.min(1, hl * lines * 2 - i));
      const x0 = side < 0 ? -190 : 30, w = 150 - (r === lines - 1 ? 50 : 0);
      return <g key={i}><rect x={x0} y={yy} width={w} height={10} rx={5} fill={PAPERLINE} /><rect x={x0} y={yy} width={w * p} height={10} rx={5} fill={C.yellow} /></g>;
    })}
    {flip > 0 && flip < 1 && <path d={`M 4 -128 Q ${lerp(110, -110, flip)} -160 ${lerp(215, -215, flip)} -140 L ${lerp(215, -215, flip)} 146 Q ${lerp(110, -110, flip)} 125 4 152 Z`} fill={mix(PAPER, '#d8cba8', Math.abs(flip - 0.5) < 0.5 ? 1 - Math.abs(flip - 0.5) * 2 : 0)} stroke={PAPERLINE} strokeWidth={2} />}
  </g>
);

// closed book standing (center origin)
export const ClosedBook: React.FC<{ x: number; y: number; s?: number; k?: number; color?: string; title?: string; tag?: string; rot?: number }> = ({ x, y, s = 1, k = 1, color = PRINT, title, tag, rot = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * k})`}>
    <rect x={-95} y={-130} width={190} height={260} rx={12} fill={color} />
    <rect x={-95} y={-130} width={24} height={260} rx={6} fill={mix(color, '#000000', 0.25)} />
    <rect x={-50} y={-80} width={110} height={14} rx={7} fill={PAPER} opacity={0.85} />
    <rect x={-50} y={-54} width={80} height={10} rx={5} fill={PAPER} opacity={0.6} />
    {title && <text x={12} y={40} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={34} fill={C.bg}>{title}</text>}
    {tag && <g><rect x={-80} y={70} width={170} height={40} rx={10} fill={C.ink} /><text x={5} y={99} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={22} fill={C.bg}>{tag}</text></g>}
  </g>
);

export const Headphones: React.FC<{ x: number; y: number; s?: number; k?: number; color?: string }> = ({ x, y, s = 1, k = 1, color = AUDIO }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <path d="M -110 30 A 110 110 0 0 1 110 30" fill="none" stroke={color} strokeWidth={26} strokeLinecap="round" />
    <rect x={-150} y={10} width={70} height={120} rx={30} fill={color} /><rect x={80} y={10} width={70} height={120} rx={30} fill={color} />
    <rect x={-136} y={30} width={42} height={80} rx={20} fill={mix(color, '#000000', 0.3)} /><rect x={94} y={30} width={42} height={80} rx={20} fill={mix(color, '#000000', 0.3)} />
  </g>
);

// animated audio waveform (left edge x, center y)
export const Wave: React.FC<{ x: number; y: number; w: number; h: number; t: number; k?: number; color?: string; n?: number; prog?: number }> = ({ x, y, w, h, t, k = 1, color = AUDIO, n = 48, prog = 1 }) => k <= 0 ? null : (
  <g opacity={k}>{Array.from({ length: n }).map((_, i) => {
    const a = 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7 + t * 6) * Math.cos(i * 0.6 - t * 3.3)); const hh = h * a * k; const on = i / n <= prog;
    return <rect key={i} x={x + i * (w / n)} y={y - hh / 2} width={w / n * 0.6} height={hh} rx={3} fill={on ? color : C.dim} />;
  })}</g>
);

// simple person (origin = feet center). phones/book/talk/eyes options
export const Person: React.FC<{ x: number; y: number; s?: number; k?: number; skin?: string; shirt?: string; phones?: boolean; book?: boolean; t?: number; mouth?: 'smile' | 'flat' | 'open' | 'shh'; eyesUp?: number; seated?: boolean; hair?: string }> = ({ x, y, s = 1, k = 1, skin = SKIN[0], shirt = C.teal, phones, book, t = 0, mouth = 'smile', eyesUp = 0, seated, hair = '#3b2a20' }) => {
  if (k <= 0) return null; const bob = Math.sin(t * 2.4) * 3; const body = seated ? 150 : 210;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * lerp(0.7, 1, k)})`} opacity={Math.min(1, k * 1.5)}>
      <rect x={-62} y={-body} width={124} height={body} rx={50} fill={shirt} />
      <g transform={`translate(0 ${-body - 62 + bob})`}>
        <circle r={62} fill={skin} />
        <path d="M -62 -8 A 62 62 0 0 1 62 -8 Q 30 -40 -10 -34 Q -40 -30 -62 -8 Z" fill={hair} />
        <circle cx={-22} cy={6 - eyesUp * 14} r={7} fill={C.bg} /><circle cx={22} cy={6 - eyesUp * 14} r={7} fill={C.bg} />
        {mouth === 'smile' && <path d="M -20 28 Q 0 44 20 28" stroke={C.bg} strokeWidth={6} fill="none" strokeLinecap="round" />}
        {mouth === 'flat' && <path d="M -16 32 L 16 32" stroke={C.bg} strokeWidth={6} strokeLinecap="round" />}
        {mouth === 'open' && <ellipse cx={0} cy={32} rx={12} ry={10 + Math.abs(Math.sin(t * 9)) * 6} fill={C.bg} />}
        {mouth === 'shh' && <path d="M -14 32 L 14 32" stroke={C.bg} strokeWidth={6} strokeLinecap="round" />}
        {phones && <g><path d="M -66 -4 A 66 66 0 0 1 66 -4" fill="none" stroke={AUDIO} strokeWidth={12} /><rect x={-80} y={-14} width={26} height={44} rx={10} fill={AUDIO} /><rect x={54} y={-14} width={26} height={44} rx={10} fill={AUDIO} /></g>}
      </g>
      {book && <g transform={`translate(0 ${-body * 0.55})`}><path d="M -70 -10 L 0 6 L 70 -10 L 70 40 L 0 56 L -70 40 Z" fill={PRINT} /><path d="M -62 -4 L 0 10 L 62 -4 L 62 32 L 0 46 L -62 32 Z" fill={PAPER} /></g>}
    </g>
  );
};

// speech bubble (HTML), tail at bottom-left unless right
export const Bubble: React.FC<{ text: string; x: number; y: number; t0?: number; size?: number; bg?: string; fg?: string; right?: boolean; w?: number }> = ({ text, x, y, t0 = 0.3, size = 40, bg = C.ink, fg = C.bg, right, w }) => {
  const t = useT(); const k = pop(t, t0); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y, scale: `${k}`, transformOrigin: right ? 'right bottom' : 'left bottom', width: w }}>
    <div style={{ background: bg, color: fg, fontFamily: 'Nunito', fontWeight: 900, fontSize: size, padding: `${size * 0.45}px ${size * 0.7}px`, borderRadius: size * 0.7, whiteSpace: w ? 'normal' : 'nowrap', lineHeight: 1.2 }}>{text}</div>
    <div style={{ position: 'absolute', [right ? 'right' : 'left']: size, bottom: -size * 0.45, width: 0, height: 0, borderLeft: `${size * 0.4}px solid transparent`, borderRight: `${size * 0.4}px solid transparent`, borderTop: `${size * 0.5}px solid ${bg}` }} />
  </div>;
};

// progress bar (HTML)
export const Progress: React.FC<{ x: number; y: number; w: number; k: number; label?: string; color?: string; t0?: number }> = ({ x, y, w, k, label, color = AUDIO, t0 = 0 }) => {
  const t = useT(); const a = ease(t, t0, 0.4);
  return <div style={{ position: 'absolute', left: x, top: y, width: w, opacity: a, fontFamily: 'Nunito', fontWeight: 900 }}>
    <div style={{ height: 26, borderRadius: 13, background: C.dim, overflow: 'hidden' }}><div style={{ width: `${k * 100}%`, height: '100%', background: color }} /></div>
    {label && <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 30, color: C.sub }}><span>{label}</span><span style={{ color: C.ink }}>{Math.round(k * 100)}%</span></div>}
  </div>;
};

// card that flips from back (?) to front text; HTML. flip 0..1
export const FlipCard: React.FC<{ x: number; y: number; w: number; h: number; t0: number; flip?: number; front: string; color?: string; back?: string; size?: number }> = ({ x, y, w, h, t0, flip = 1, front, color = C.teal, back = '?', size = 44 }) => {
  const t = useT(); const k = pop(t, t0); if (k <= 0) return null;
  const sx = Math.abs(Math.cos(flip * Math.PI)); const showFront = flip > 0.5;
  return <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, translate: `${(1 - k) * 200}px ${(1 - k) * -80}px`, rotate: `${(1 - k) * -12}deg`, scale: `${sx} 1`, background: showFront ? color : C.panel2, border: `6px solid ${showFront ? C.ink : C.dim}`, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: showFront ? size : 140, color: showFront ? C.bg : C.yellow, padding: 20, boxSizing: 'border-box', lineHeight: 1.1, whiteSpace: 'pre-line' }}>{showFront ? front : back}</div>;
};

// scrolling comment thread (HTML)
export const Thread: React.FC<{ x: number; y: number; w: number; items: [string, string, number, string?][]; hot?: number }> = ({ x, y, w, items, hot = -1 }) => {
  const t = useT();
  return <div style={{ position: 'absolute', left: x, top: y, width: w, fontFamily: 'Nunito', fontWeight: 800 }}>
    {items.map(([who, txt, a, col], i) => { const k = ease(t, a, 0.35); if (k <= 0) return null; const h = i === hot;
      return <div key={i} style={{ display: 'flex', gap: 18, alignItems: 'flex-start', marginBottom: 18, opacity: k, translate: `${(1 - k) * 40}px 0px`, marginLeft: who.startsWith('↳') ? 70 : 0 }}>
        <div style={{ width: 56, height: 56, borderRadius: 28, background: col || C.panel2, flexShrink: 0 }} />
        <div style={{ background: h ? C.yellow : C.panel, color: h ? C.bg : C.ink, borderRadius: 18, padding: '12px 22px', fontSize: 32, scale: h ? `${1 + 0.04 * ease(t, a + 0.2)}` : undefined, transformOrigin: 'left center' }}><div style={{ fontSize: 22, color: h ? C.bg : C.sub }}>{who.replace('↳', '')}</div>{txt}</div>
      </div>; })}
  </div>;
};

// letters appearing over a finger tracing under them (child decoding). SVG, origin left baseline
export const Trace: React.FC<{ x: number; y: number; word: string; t: number; t0: number; per?: number; size?: number; color?: string; wobble?: number }> = ({ x, y, word, t, t0, per = 0.45, size = 130, color = C.ink, wobble = 0 }) => {
  const n = word.length; const p = Math.max(0, Math.min(n, (t - t0) / per)); const fx = x + (Math.min(p, n - 0.01)) * size * 0.72;
  return <g>
    {word.split('').map((ch, i) => { const on = p > i; const wb = wobble ? Math.sin(t * 7 + i * 2) * wobble : 0; return <text key={i} x={x + i * size * 0.72 + size * 0.3} y={y + wb} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={size} fill={on ? C.yellow : color} transform={wobble ? `rotate(${Math.sin(t * 5 + i) * wobble} ${x + i * size * 0.72 + size * 0.3} ${y})` : undefined}>{ch}</text>; })}
    {t > t0 - 0.3 && <g transform={`translate(${fx + size * 0.3} ${y + 40})`}><rect x={-18} y={0} width={36} height={110} rx={18} fill={SKIN[3]} /><ellipse cx={0} cy={4} rx={14} ry={10} fill="#f7d9b5" /></g>}
  </g>;
};

// braille cells for a word; fingertip glides; dots light as touched. Origin left center
const BR: Record<string, number[]> = { R: [1, 2, 3, 5], E: [1, 5], A: [1], D: [1, 4, 5], B: [1, 2], O: [1, 3, 5], K: [1, 3] };
export const Braille: React.FC<{ x: number; y: number; word: string; t: number; t0: number; per?: number; cell?: number }> = ({ x, y, word, t, t0, per = 0.5, cell = 110 }) => {
  const p = (t - t0) / per; const fx = x + Math.max(0, Math.min(word.length, p)) * cell;
  return <g>
    <rect x={x - 40} y={y - 120} width={word.length * cell + 60} height={240} rx={24} fill={PAPER} />
    {word.split('').map((ch, i) => (BR[ch] || []).map((d) => { const col = d > 3 ? 1 : 0; const row = (d - 1) % 3; const lit = p > i + 0.3; return <circle key={`${i}-${d}`} cx={x + i * cell + col * 40} cy={y - 50 + row * 50} r={14} fill={lit ? C.orange : PAPERLINE} />; }))}
    {word.split('').map((ch, i) => { const k = ease(t, t0 + (i + 0.5) * per, 0.3); return <text key={i} x={x + i * cell + 20} y={y - 160} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={80} fill={C.yellow} opacity={k}>{ch}</text>; })}
    {t > t0 - 0.4 && <g transform={`translate(${fx + 20} ${y - 10})`}><rect x={-26} y={0} width={52} height={200} rx={26} fill={SKIN[1]} /><ellipse cx={0} cy={6} rx={20} ry={14} fill="#d9985a" /></g>}
  </g>;
};

// brain outline (side view) with glowing meaning spots; origin center
export const Brain: React.FC<{ x: number; y: number; s?: number; k?: number; glow?: number; color?: string; t?: number }> = ({ x, y, s = 1, k = 1, glow = 0, color = C.ink, t = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <path d="M -170 20 C -200 -60 -150 -150 -60 -160 C -10 -200 80 -190 120 -140 C 190 -120 210 -40 180 20 C 200 70 150 120 90 110 C 60 150 -10 150 -40 120 C -110 140 -180 100 -170 20 Z" fill={C.panel2} stroke={color} strokeWidth={8} />
    <path d="M -110 -60 C -70 -90 -30 -40 10 -80 M 30 -110 C 60 -70 110 -100 130 -50 M -120 40 C -70 10 -30 70 20 30 M 50 10 C 80 50 130 20 150 60" stroke={C.dim} strokeWidth={7} fill="none" strokeLinecap="round" />
    {[[-80, -40], [40, -60], [100, 30], [-30, 60], [-120, 10]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={26 + Math.sin(t * 3 + i) * 4} fill={C.yellow} opacity={glow * (0.55 + 0.35 * Math.sin(t * 3 + i * 1.3))} />)}
    <rect x={-30} y={110} width={50} height={60} rx={20} fill={C.panel2} stroke={color} strokeWidth={8} />
  </g>
);

// walker / cyclist (origin = ground center), animated by t
export const Walker: React.FC<{ x: number; y: number; t: number; s?: number; color?: string }> = ({ x, y, t, s = 1, color = C.teal }) => { const a = Math.sin(t * 8) * 28;
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={color} strokeWidth={14} strokeLinecap="round" fill="none">
    <circle cx={0} cy={-190} r={30} fill={color} stroke="none" /><line x1={0} y1={-160} x2={0} y2={-80} />
    <line x1={0} y1={-80} x2={Math.sin(a * Math.PI / 180) * 70} y2={0} /><line x1={0} y1={-80} x2={-Math.sin(a * Math.PI / 180) * 70} y2={0} />
    <line x1={0} y1={-140} x2={-Math.sin(a * Math.PI / 180) * 55} y2={-90} /><line x1={0} y1={-140} x2={Math.sin(a * Math.PI / 180) * 55} y2={-90} />
  </g>; };
export const Cyclist: React.FC<{ x: number; y: number; t: number; s?: number; color?: string }> = ({ x, y, t, s = 1, color = C.orange }) => { const r = t * 360;
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={color} strokeWidth={12} strokeLinecap="round" fill="none">
    <circle cx={-80} cy={-55} r={55} /><circle cx={80} cy={-55} r={55} />
    <g transform={`translate(-80 -55) rotate(${r})`}><line x1={-50} y1={0} x2={50} y2={0} strokeWidth={4} /><line x1={0} y1={-50} x2={0} y2={50} strokeWidth={4} /></g>
    <g transform={`translate(80 -55) rotate(${r})`}><line x1={-50} y1={0} x2={50} y2={0} strokeWidth={4} /><line x1={0} y1={-50} x2={0} y2={50} strokeWidth={4} /></g>
    <path d="M -80 -55 L -10 -55 L 40 -130 L -40 -130 Z M -10 -55 L -40 -150 M 40 -130 L 80 -55 M 40 -130 L 30 -165" />
    <circle cx={-20} cy={-260} r={30} fill={color} stroke="none" /><line x1={-30} y1={-230} x2={-40} y2={-150} /><line x1={-30} y1={-215} x2={30} y2={-165} />
    <line x1={-40} y1={-150} x2={-10 + Math.cos(r * Math.PI / 180) * 25} y2={-55 + Math.sin(r * Math.PI / 180) * 25} />
  </g>; };

// restaurant (origin = ground center)
export const Restaurant: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-200} y={-300} width={400} height={300} rx={10} fill={C.panel2} />
    <path d="M -230 -300 L 230 -300 L 200 -360 L -200 -360 Z" fill={C.red} />
    {[-160, -80, 0, 80, 160].map((a, i) => <path key={i} d={`M ${a - 40} -300 Q ${a} -260 ${a + 40} -300`} fill={i % 2 ? C.ink : C.red} />)}
    <rect x={-50} y={-170} width={100} height={170} rx={8} fill={C.bg} />
    <rect x={-170} y={-230} width={90} height={80} rx={8} fill={C.yellow} opacity={0.8} /><rect x={80} y={-230} width={90} height={80} rx={8} fill={C.yellow} opacity={0.8} />
  </g>
);

// balance scale (origin = base center). tilt in degrees
export const Scale: React.FC<{ x: number; y: number; s?: number; k?: number; tilt?: number; left?: React.ReactNode; right?: React.ReactNode; color?: string }> = ({ x, y, s = 1, k = 1, tilt = 0, left, right, color = C.ink }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <rect x={-80} y={-20} width={160} height={20} rx={8} fill={color} /><rect x={-10} y={-300} width={20} height={280} fill={color} />
    <g transform={`translate(0 -300) rotate(${tilt})`}>
      <rect x={-220} y={-8} width={440} height={16} rx={8} fill={color} /><circle r={18} fill={C.yellow} />
      {[-200, 200].map((a, i) => <g key={a} transform={`translate(${a} 0) rotate(${-tilt})`}>
        <line x1={0} y1={0} x2={-70} y2={120} stroke={color} strokeWidth={5} /><line x1={0} y1={0} x2={70} y2={120} stroke={color} strokeWidth={5} />
        <path d="M -90 120 L 90 120 Q 80 160 0 160 Q -80 160 -90 120 Z" fill={color} />
        <g transform="translate(0 100)">{i ? right : left}</g>
      </g>)}
    </g>
  </g>
);

// vinyl record (center origin)
export const Record: React.FC<{ x: number; y: number; r?: number; t: number; k?: number; label?: string }> = ({ x, y, r = 160, t, k = 1, label = '' }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k}) rotate(${t * 120})`}>
    <circle r={r} fill="#111827" />{[0.9, 0.78, 0.66, 0.54].map((f) => <circle key={f} r={r * f} fill="none" stroke="#2b3346" strokeWidth={3} />)}
    <circle r={r * 0.34} fill={C.red} /><circle r={8} fill={C.ink} />
    <text y={-r * 0.12} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={r * 0.09} fill={C.ink}>{label}</text>
  </g>
);

// thought bubble drifting (center origin)
export const Thought: React.FC<{ x: number; y: number; s?: number; k?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k = 1, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <ellipse cx={0} cy={0} rx={190} ry={120} fill={C.ink} />{[[-150, 150, 26], [-190, 210, 16]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={C.ink} />)}
    {children}
  </g>
);

// speed dial (center origin)
export const Dial: React.FC<{ x: number; y: number; r?: number; v: number; k?: number }> = ({ x, y, r = 110, v, k = 1 }) => { const a = lerp(-120, 120, (v - 0.5) / 1.5);
  return k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={r} fill={C.panel2} stroke={AUDIO} strokeWidth={10} />
    {[0.5, 1, 1.5, 2].map((m) => { const b = lerp(-120, 120, (m - 0.5) / 1.5) * Math.PI / 180; return <text key={m} x={Math.sin(b) * r * 0.68} y={-Math.cos(b) * r * 0.68 + 10} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={r * 0.22} fill={C.sub}>{m}x</text>; })}
    <line x1={0} y1={0} x2={Math.sin(a * Math.PI / 180) * r * 0.8} y2={-Math.cos(a * Math.PI / 180) * r * 0.8} stroke={C.yellow} strokeWidth={10} strokeLinecap="round" /><circle r={14} fill={C.yellow} />
    <text y={r + 50} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={r * 0.36} fill={C.ink}>{v.toFixed(1)}x</text>
  </g>; };

// player controls row (HTML-free SVG), origin left center
export const Controls: React.FC<{ x: number; y: number; k?: number; paused?: boolean; dim?: boolean; s?: number }> = ({ x, y, k = 1, paused, dim, s = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`} opacity={dim ? 0.3 : 1}>
    <circle cx={0} cy={0} r={50} fill={C.panel2} /><path d="M -14 -16 A 20 20 0 1 0 6 -20" stroke={C.ink} strokeWidth={6} fill="none" /><text x={0} y={10} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={22} fill={C.ink}>15</text>
    <circle cx={130} cy={0} r={64} fill={AUDIO} />{paused ? <path d="M 112 -24 L 152 0 L 112 24 Z" fill={C.bg} /> : <g><rect x={110} y={-24} width={14} height={48} rx={4} fill={C.bg} /><rect x={136} y={-24} width={14} height={48} rx={4} fill={C.bg} /></g>}
    {dim && <line x1={60} y1={60} x2={200} y2={-60} stroke={C.red} strokeWidth={12} strokeLinecap="round" />}
  </g>
);

// equation block (HTML)
export const Block: React.FC<{ text: string; x: number; y: number; w: number; color: string; t0: number; off?: number; zero?: number; dx?: number; dy?: number; size?: number }> = ({ text, x, y, w, color, t0, off = 0, zero = 0, dx = 0, dy = 0, size = 40 }) => {
  const t = useT(); const k = pop(t, t0); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: x + dx, top: y + dy, width: w, height: 150, scale: `${k}`, background: mix(color, C.dim, off), borderRadius: 26, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color: C.bg, textAlign: 'center', lineHeight: 1.05, opacity: 1 - off * 0.5 }}>
    <div style={{ whiteSpace: 'pre-line' }}>{text}</div>
    {zero > 0 && <div style={{ position: 'absolute', right: -24, top: -24, width: 64, height: 64, borderRadius: 32, background: C.red, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, scale: `${zero}` }}>0</div>}
  </div>;
};

// calendar pages ticking (center origin)
export const Calendar: React.FC<{ x: number; y: number; t: number; t0: number; s?: number; unit?: string; rate?: number; max?: number }> = ({ x, y, t, t0, s = 1, unit = 'WEEK', rate = 1.2, max = 6 }) => { const n = Math.max(1, Math.min(max, Math.floor((t - t0) * rate) + 1));
  return <g transform={`translate(${x} ${y}) scale(${s * pop(t, t0)})`}>
    <rect x={-110} y={-110} width={220} height={220} rx={20} fill={C.ink} /><rect x={-110} y={-110} width={220} height={60} rx={20} fill={C.red} />
    <text y={-68} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={30} fill={C.ink}>{unit}</text>
    <text y={60} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={110} fill={C.bg}>{n}</text>
  </g>; };

// study card (HTML)
export const StudyCard: React.FC<{ x: number; y: number; w: number; t0: number; year: string; lines: string[]; color?: string; small?: string }> = ({ x, y, w, t0, year, lines, color = C.yellow, small }) => {
  const t = useT(); const k = pop(t, t0); if (k <= 0) return null;
  return <div style={{ position: 'absolute', left: x, top: y, width: w, scale: `${k}`, transformOrigin: 'left top', background: C.panel, borderRadius: 26, borderLeft: `14px solid ${color}`, padding: '22px 30px', boxSizing: 'border-box', fontFamily: 'Nunito', fontWeight: 900 }}>
    <div style={{ fontFamily: 'Fredoka', fontSize: 52, color }}>{year}</div>
    {lines.map((l, i) => <div key={i} style={{ fontSize: 32, color: C.ink, opacity: ease(t, t0 + 0.3 + i * 0.35), marginTop: 6 }}>{l}</div>)}
    {small && <div style={{ fontSize: 22, color: C.sub, marginTop: 10 }}>{small}</div>}
  </div>;
};

export const Eye: React.FC<{ x: number; y: number; s?: number; k?: number; closed?: number }> = ({ x, y, s = 1, k = 1, closed = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><path d="M -100 0 Q 0 -80 100 0 Q 0 80 -100 0 Z" fill={C.ink} /><ellipse rx={36} ry={36 * (1 - closed)} fill={PRINT} /><ellipse rx={16} ry={16 * (1 - closed)} fill={C.bg} />{closed > 0.5 && <path d="M -100 0 Q 0 60 100 0" stroke={C.bg} strokeWidth={8} fill="none" />}</g>
);
export const Ear: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}><path d="M -40 60 C -80 0 -70 -90 0 -100 C 70 -100 90 -30 60 10 C 40 40 20 40 20 70 C 20 110 -20 110 -40 60 Z" fill={SKIN[3]} /><path d="M -10 30 C -30 -10 -20 -60 15 -60 C 45 -60 50 -20 30 0" stroke="#b5835a" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
);

// circular "going round in circles" arrow: 3/4 arc with a solid arrowhead at its end, spins with rot (deg). Center origin.
export const LoopArrow: React.FC<{ x: number; y: number; r?: number; rot?: number; color?: string; sw?: number; k?: number }> = ({ x, y, r = 90, rot = 0, color = C.yellow, sw = 16, k = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <path d={`M ${-r} 0 A ${r} ${r} 0 1 1 ${sw * 0.9} ${r}`} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" />
    <path d={`M ${-sw * 1.6} ${r} L ${sw * 1.1} ${r - sw * 1.7} L ${sw * 1.1} ${r + sw * 1.7} Z`} fill={color} />
  </g>
);
