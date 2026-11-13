// Thumbs.tsx — thumbnail (1920x1080) and Short cover (1080x1920) for the filament-by-job video.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C } from '../adaptive/kit';
import { FC, Spool, Car } from './fkit';

const Txt: React.FC<{ text: string; x: number; y: number; size: number; color: string; center?: boolean }> = ({ text, x, y, size, color, center }) => (
  <div style={{ position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, textAlign: center ? 'center' : 'left', top: y, fontFamily: 'Fredoka', fontWeight: 700, fontSize: size, color, lineHeight: 1, WebkitTextStroke: `${size * 0.07}px ${C.bg}`, paintOrder: 'stroke fill' }}>{text}</div>
);
export const FilamentThumb: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Txt text="WHICH" x={70} y={70} size={200} color={C.ink} />
      <Txt text="FILAMENT?" x={70} y={270} size={200} color={C.yellow} />
      <div style={{ position: 'absolute', left: 80, top: 520, background: C.orange, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 64, padding: '16px 42px', borderRadius: 60 }}>PICK BY THE JOB</div>
      <svg width={1920} height={1080} style={{ position: 'absolute', inset: 0 }}>
        <Spool x={310} y={790} r={120} color={FC.pla} label="PLA" />
        <Spool x={640} y={790} r={120} color={FC.petg} label="PETG" />
        <Spool x={970} y={790} r={120} color={FC.tpu} label="TPU" />
        <circle cx={1530} cy={600} r={300} fill={C.panel2} />
        <Spool x={1530} y={380} r={105} color={FC.asa} glow={1} />
        <Car x={1530} y={700} s={1.25} />
        <text x={1530} y={900} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={70} fill={C.yellow}>IN A CAR? ASA</text>
      </svg>
    </AbsoluteFill>
  );
};

export const FilamentCover: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Txt text="WHICH" y={170} x={0} size={190} color={C.ink} center />
      <Txt text="FILAMENT?" y={360} x={0} size={190} color={C.yellow} center />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <Spool x={270} y={900} r={130} color={FC.pla} label="PLA" />
        <Spool x={810} y={900} r={130} color={FC.petg} label="PETG" />
        <Spool x={270} y={1210} r={130} color={FC.asa} label="ASA" />
        <Spool x={810} y={1210} r={130} color={FC.tpu} label="TPU" />
        <text x={540} y={1100} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={150} fill={C.yellow}>?</text>
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1480, display: 'flex', justifyContent: 'center' }}><div style={{ background: C.orange, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 54, padding: '18px 40px', borderRadius: 60 }}>PICK BY THE JOB</div></div>
    </AbsoluteFill>
  );
};

const CoverBase: React.FC<{ l1: string; l2: string; pill: string; children: React.ReactNode }> = ({ l1, l2, pill, children }) => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Txt text={l1} y={170} x={0} size={160} color={C.ink} center />
      <Txt text={l2} y={350} x={0} size={160} color={C.yellow} center />
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>{children}</svg>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1480, display: 'flex', justifyContent: 'center' }}><div style={{ background: C.orange, color: C.bg, fontFamily: 'Nunito', fontWeight: 900, fontSize: 54, padding: '18px 40px', borderRadius: 60 }}>{pill}</div></div>
    </AbsoluteFill>
  );
};
export const FreezerCover: React.FC = () => (
  <CoverBase l1="WILL IT" l2="CRACK?" pill="THE FREEZER TEST">
    <rect x={330} y={700} width={420} height={600} rx={24} fill={C.panel2} stroke={C.blue} strokeWidth={10} />
    <polygon points="450,1180 450,860 500,860 500,1130 650,1130 650,1180" fill={FC.pla} />
    {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={80 + i * 70} cy={560 + ((i * 97) % 700)} r={8 + (i % 3) * 3} fill={C.ink} opacity={0.7} />)}
  </CoverBase>
);
export const PrinterCover: React.FC = () => (
  <CoverBase l1="ASA OR" l2="ABS?" pill="CHECK YOUR PRINTER">
    <Spool x={300} y={960} r={150} color={FC.asa} label="ASA" />
    <Spool x={780} y={960} r={150} color={FC.abs} label="ABS" />
    <text x={540} y={1280} textAnchor="middle" fontFamily="Fredoka" fontWeight={700} fontSize={190} fill={C.yellow}>?</text>
  </CoverBase>
);
