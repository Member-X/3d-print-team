// PCThumb.tsx: thumbnail for "What a 3D Printer Really Costs You Per Year" (1920x1080). Our own drawings only.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, Box3 } from '../adaptive/kit';
import { PrinterBox, Plate, HotEnd, Glue, Gear } from './ckit';

const big = (color: string, size: number): React.CSSProperties => ({ fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: '14px #0e1a33', paintOrder: 'stroke fill', letterSpacing: 2 });
const segs: [string, number, string][] = [['FILAMENT', 520, C.orange], ['PARTS', 178, C.teal], ['POWER', 119, C.yellow]];

// 1080x1920 covers for the three Shorts
const Cover: React.FC<{ a: string; b: string; bc: string; pill: string; pc: string; art: React.ReactNode }> = ({ a, b, bc, pill, pc, art }) => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><circle cx={540} cy={1180} r={430} fill={C.panel2} />{art}</svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center' }}>
        <div style={big('#f5f1e8', 120)}>{a}</div>
        <div style={{ ...big(bc, 230), marginTop: 10 }}>{b}</div>
        <div style={{ marginTop: 30, display: 'inline-block', background: pc, color: '#0e1a33', fontFamily: 'Nunito', fontWeight: 900, fontSize: 60, padding: '16px 44px', borderRadius: 70, whiteSpace: 'nowrap' }}>{pill}</div>
      </div>
    </AbsoluteFill>
  );
};
export const PCPowerCover: React.FC = () => <Cover a="3,450 HOURS" b="≈$119" bc={C.yellow} pill="IN ELECTRICITY" pc={C.yellow} art={<PrinterBox x={540} by={1560} s={1.05} t={1.3} />} />;
export const PCBoxCover: React.FC = () => <Cover a="THIS BOX =" b="$2.10" bc={C.yellow} pill="NOT JUST FILAMENT" pc={C.orange} art={<Box3 x={540} y={1150} s={3.2} color={C.teal} />} />;
export const PCPartsCover: React.FC = () => <Cover a="EXTRA COSTS" b="$178" bc={C.teal} pill="MORE THAN MY POWER" pc={C.teal} art={<g><Plate x={540} y={1330} s={2.2} /><HotEnd x={330} y={1080} s={1.8} size="" /><HotEnd x={770} y={1060} s={1.8} size="" color={C.teal} /><Glue x={560} y={1050} s={1.8} /><Gear x={380} y={1420} r={95} /></g>} />;

export const PCThumb: React.FC = () => {
  useFonts();
  const W = 900; const tot = 817;
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <circle cx={1470} cy={560} r={450} fill={C.panel2} />
        <PrinterBox x={1470} by={1010} s={1.05} t={1.3} />
      </svg>
      <div style={{ position: 'absolute', left: 70, top: 70 }}>
        <div style={big('#f5f1e8', 120)}>MY PRINTER'S</div>
        <div style={big('#f5f1e8', 120)}>YEAR COST</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 30, marginTop: 10 }}><div style={big(C.yellow, 260)}>$817</div><div style={{ ...big('#f5f1e8', 90), marginBottom: 30 }}>TO RUN</div></div>
      </div>
      <div style={{ position: 'absolute', left: 70, top: 640, width: W, fontFamily: 'Nunito', fontWeight: 900 }}>
        <div style={{ display: 'flex', height: 110, borderRadius: 55, overflow: 'hidden', border: '8px solid #0e1a33' }}>
          {segs.map(([l, v, c]) => <div key={l} style={{ width: W * v / tot, background: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, color: '#0e1a33' }}>{v > 150 ? l : ''}</div>)}
        </div>
        <div style={{ marginTop: 34, display: 'inline-block', background: C.yellow, color: '#0e1a33', fontSize: 62, padding: '16px 44px', borderRadius: 70, whiteSpace: 'nowrap' }}>POWER WAS THE CHEAPEST</div>
      </div>
    </AbsoluteFill>
  );
};
