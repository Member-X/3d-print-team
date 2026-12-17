// LayerlingUpdatesLong.tsx — "5 New Layerling Features" (Layerling 1.192-1.194), 1920x1080.
// Footage: public/lupdec/*.mp4 from layerling-recorder/lupd-long.mjs, one clip per voice section, each sped up or
// slowed (0.5x-1.6x) to fill its section. Intro, re-hook, "which one first" and outro reuse the showcase clips.
import React from 'react';
import { AbsoluteFill, Sequence, OffthreadVideo, staticFile, Audio, useCurrentFrame, interpolate, Img, Easing } from 'remotion';
import { useFonts } from '../scenes/MotionSample';
import { C, useT, pop } from '../adaptive/kit';
import { LU } from './timeline';

const FPS = 30;
type Part = { src: string; from: number; at: number }; // at = seconds into the section
// sections built from the showcase clips; times follow the narration (.srt)
const REUSE: Record<string, Part[]> = {
  HOOK: [{ src: 'SHOW_BOARD', from: 0, at: 0 }, { src: 'SHOW_TRAY', from: 0, at: 8.4 }, { src: 'SHOW_LAMP', from: 0, at: 12.8 }, { src: 'SHOW_BOARD', from: 12, at: 17.0 }],
  RE_HOOK: [{ src: 'SHOW_LAMP', from: 4, at: 0 }],
  WHICH_ONE_FIRST: [{ src: 'SHOW_TRAY', from: 4, at: 0 }, { src: 'SHOW_BOARD', from: 6, at: 8.5 }],
  OUTRO: [{ src: 'SHOW_BOARD', from: 2, at: 0 }],
};
const CHIP: Record<string, string> = {
  PEGBOARD_PARTS: 'WALL-SYSTEM', THE_NEW_HOOK_STYLES: 'HOOK STYLES · NEW', A_BOARD_TO_SHOW_THEM_OFF: 'NORDIC BOARD',
  BEFORE_YOU_PRINT_A_HOOK: 'BEFORE YOU PRINT', BOXES_AND_LABELS: 'LABEL HOLDER · GRIP NOTCHES', A_TRAY_FOR_EVERY_TOOL: 'TOOL INSERT · NEW',
  TOOL_INSERT_SETTINGS: 'TOOL INSERT SETTINGS', OPEN_WALLS_WITH_VORONOI_CELLS: 'OPEN WALL · VORONOI', PARTIAL_CYLINDERS_AND_RINGS: 'ANGLES · OPEN FRAME',
  TEXTURES_TREE_RINGS_AND_COPY_PASTE: 'TREE RINGS · COPY & PASTE',
};
const clipLen = (k: string) => (LU.clipDur as Record<string, number>)[k];

const Footage: React.FC<{ src: string; from: number; dur: number; fit: boolean }> = ({ src, from, dur, fit }) => {
  const len = clipLen(src) ?? dur;
  const a = Math.min(from, Math.max(0, len - 1));
  const rate = fit ? Math.min(1.6, Math.max(0.5, (len - a) / dur)) : Math.min(1, Math.max(0.5, (len - a) / dur));
  return <OffthreadVideo src={staticFile(`lupdec/${src}.mp4`)} muted trimBefore={Math.round(a * FPS)} playbackRate={rate} style={{ width: 1920, height: 1080 }} />;
};
const Chip: React.FC<{ text: string }> = ({ text }) => {
  const t = useT(); const k = pop(t, 0.2, 0.45);
  return <div style={{ position: 'absolute', left: 112, top: 150, scale: `${k}`, transformOrigin: 'left center', opacity: Math.min(1, k * 1.5), fontFamily: 'Nunito', fontWeight: 900, fontSize: 40, color: C.bg, background: C.orange, padding: '10px 26px', borderRadius: 18, boxShadow: '0 6px 0 rgba(0,0,0,0.25)' }}>{text}</div>;
};

const XF = 0.6; // crossfade between sections (s): each section stays XF longer under the next one, which fades in
const FadeIn: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame(); const o = on ? interpolate(f, [0, XF * FPS], [0, 1], { extrapolateRight: 'clamp' }) : 1;
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};
type Fx = { photo?: readonly number[]; zoom?: readonly (readonly number[])[] };
const FX = ((LU as unknown as { effects?: Record<string, Fx> }).effects ?? {}) as Record<string, Fx>;
const RAMP = 0.7;
/** Zooms the footage toward the side panel during the given windows (s from the section start), so the settings are readable. */
const PanelZoom: React.FC<{ fx?: Fx; children: React.ReactNode }> = ({ fx, children }) => {
  const t = useCurrentFrame() / FPS; let k = 0;
  for (const [a, b] of fx?.zoom ?? []) k = Math.max(k, interpolate(t, [a, a + RAMP, b - RAMP, b], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) }));
  return <AbsoluteFill style={{ transform: `scale(${1 + 0.5 * k})`, transformOrigin: '1905px 560px' }}>{children}</AbsoluteFill>;
};
/** The real photo on screen while the narrator explains how to take it. */
const PhotoCard: React.FC<{ fx?: Fx }> = ({ fx }) => {
  const t = useCurrentFrame() / FPS; if (!fx?.photo) return null; const [a, b] = fx.photo;
  const o = interpolate(t, [a, a + 0.5, b - 0.5, b], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  if (o <= 0) return null; const z = interpolate(t, [a, b], [1, 1.08]);
  return <AbsoluteFill style={{ opacity: o, background: '#f4f1ea', alignItems: 'center', justifyContent: 'center' }}>
    <Img src={staticFile('lupdec/photo.jpg')} style={{ height: 900, borderRadius: 18, boxShadow: '0 12px 40px rgba(0,0,0,0.25)', transform: `scale(${z})` }} />
  </AbsoluteFill>;
};
export const LayerlingUpdatesLong: React.FC<{ withAudio?: boolean }> = ({ withAudio = false }) => {
  useFonts();
  const secs = LU.sections as unknown as [string, string, number, number][];
  return (
    <AbsoluteFill style={{ background: '#f4f1ea' }}>
      {secs.map(([key], i) => {
        const s = i === 0 ? 0 : secs[i][2] - 0.1; const e = i < secs.length - 1 ? secs[i + 1][2] - 0.1 : LU.total;
        const parts: Part[] = clipLen(key) !== undefined ? [{ src: key, from: 0, at: 0 }] : REUSE[key] ?? [{ src: 'SHOW_BOARD', from: 0, at: 0 }];
        return (
          <Sequence key={key} from={Math.round(s * FPS)} durationInFrames={Math.max(1, Math.round((e - s + (i < secs.length - 1 ? XF : 0)) * FPS))}>
            <FadeIn on={i > 0}>
            <PanelZoom fx={FX[key]}>
            {parts.map((p, j) => {
              const pe = j < parts.length - 1 ? parts[j + 1].at : e - s;
              return (
                <Sequence key={j} from={Math.round(p.at * FPS)} durationInFrames={Math.max(1, Math.round((pe - p.at) * FPS))}>
                  <Footage src={p.src} from={p.from} dur={pe - p.at} fit={clipLen(key) !== undefined} />
                </Sequence>
              );
            })}
            </PanelZoom>
            <PhotoCard fx={FX[key]} />
            {CHIP[key] && <Chip text={CHIP[key]} />}
            </FadeIn>
          </Sequence>
        );
      })}
      {withAudio && <Audio src={staticFile('lupdec/voice.wav')} />}
    </AbsoluteFill>
  );
};
export const LU_TOTAL = LU.total;
