// EtaThumb.tsx: thumbnail (1920x1080) + 3 Short covers (1080x1920) for "Why Your Slicer's Time Estimate Is Wrong".
// The thumbnail uses a real Bambu Studio screenshot (P2S nozzle test, total 1h57m).
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, Clock } from '../adaptive/kit';
import { Purge } from '../printcost/ckit';

const big = (color: string, size: number): React.CSSProperties => ({ fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: '14px #0e1a33', paintOrder: 'stroke fill', letterSpacing: 2 });
const SPOOLS = ['#2ec4b6', '#ff9f43', '#ffd23f'];

export const EtaThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}><circle cx={1420} cy={560} r={470} fill={C.panel2} /></svg>
      <div style={{ position: 'absolute', left: 1050, top: 200, width: 810, height: 609, borderRadius: 28, overflow: 'hidden', border: '8px solid #0e1a33', boxShadow: '0 24px 60px rgba(0,0,0,0.5)', rotate: '2deg' }}>
        <Img src={staticFile('nozzle/slice-truss-04.png')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', left: 4, top: 272, width: 400, height: 116, border: `9px solid ${C.yellow}`, borderRadius: 22 }} />
      </div>
      <div style={{ position: 'absolute', left: 70, top: 90 }}>
        <div style={big('#f5f1e8', 130)}>SLICER SAYS</div>
        <div style={{ ...big(C.teal, 205), marginTop: 6 }}>2 HOURS?</div>
        <div style={{ ...big(C.yellow, 150), marginTop: 30 }}>REALLY:</div>
        <div style={{ ...big(C.yellow, 200), marginTop: 6 }}>LONGER</div>
      </div>
      <div style={{ position: 'absolute', left: 70, top: 900, display: 'inline-block', background: C.orange, color: '#0e1a33', fontFamily: 'Nunito', fontWeight: 900, fontSize: 60, padding: '14px 44px', borderRadius: 70, whiteSpace: 'nowrap' }}>WHAT IT MISSES</div>
    </AbsoluteFill>
  );
};

const Cover: React.FC<{ a: string; b: string; bc: string; pill: string; pc: string; art: React.ReactNode }> = ({ a, b, bc, pill, pc, art }) => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}><circle cx={540} cy={1240} r={430} fill={C.panel2} />{art}</svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center' }}>
        <div style={big('#f5f1e8', 110)}>{a}</div>
        <div style={{ ...big(bc, 220), marginTop: 10 }}>{b}</div>
        <div style={{ marginTop: 30, display: 'inline-block', background: pc, color: '#0e1a33', fontFamily: 'Nunito', fontWeight: 900, fontSize: 60, padding: '16px 44px', borderRadius: 70, whiteSpace: 'nowrap' }}>{pill}</div>
      </div>
    </AbsoluteFill>
  );
};
export const EtaStartCover: React.FC = () => <Cover a="SLICER SAYS" b="20 MIN" bc={C.teal} pill="WHY IT RUNS LATE" pc={C.orange} art={<Clock x={540} y={1240} r={330} t={2.2} />} />;
export const EtaColorsCover: React.FC = () => <Cover a="200 COLOR CHANGES" b="3h 20m" bc={C.red} pill="JUST SWAPPING" pc={C.yellow} art={<g transform="translate(540 1000) scale(1.9)"><Purge x={0} y={0} t={1.3} colors={SPOOLS} /></g>} />;
export const EtaFormulaCover: React.FC = () => <Cover a="2-HOUR ESTIMATE" b="≈ 2h 16m" bc={C.yellow} pill="WORK OUT YOURS" pc={C.teal} art={<Clock x={540} y={1240} r={330} t={4.1} />} />;
