// NozThumb.tsx — thumbnail: the two real truss stands, two timers (left stand = 0.4).
import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { useFonts } from '../scenes/MotionSample';

const stroke = (w: number) => ({ WebkitTextStroke: `${w}px #13203b`, paintOrder: 'stroke fill' as const });
const Timer: React.FC<{ x: number; y: number; nozzle: string; time: string; color: string }> = ({ x, y, nozzle, time, color }) => (
  <div style={{ position: 'absolute', left: x, top: y, background: '#13203b', border: `10px solid ${color}`, borderRadius: 34, padding: '10px 34px 18px', textAlign: 'center', boxShadow: '0 12px 30px rgba(0,0,0,.5)' }}>
    <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 70, color }}>{nozzle}</div>
    <div style={{ fontFamily: 'Fredoka', fontWeight: 700, fontSize: 130, color: '#fff', lineHeight: 1 }}>⏱ {time}</div>
  </div>
);
export const NozThumb: React.FC = () => {
  useFonts();
  return <AbsoluteFill style={{ background: '#000' }}>
    <Img src={staticFile('nozzle/ph-both-front.jpg')} style={{ position: 'absolute', left: -120, top: -60, width: 2160, height: 1215, objectFit: 'cover' }} />
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 60%, rgba(0,0,0,.55) 100%)' }} />
    <div style={{ position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: 'Fredoka', fontWeight: 700, fontSize: 150, color: '#ffd23f', ...stroke(16) }}>4× FASTER?</div>
    <Timer x={110} y={700} nozzle="0.4" time="2:03" color="#2ec4b6" />
    <Timer x={1290} y={700} nozzle="0.8" time="1:06" color="#ff9f43" />
  </AbsoluteFill>;
};
