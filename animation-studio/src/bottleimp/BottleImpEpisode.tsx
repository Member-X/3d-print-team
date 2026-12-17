import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing } from 'remotion';
import { TL } from './timelines';

// The Bottle Imp: one graphic-novel motion-comic episode (1080x1920). Audio is mixed afterwards with ffmpeg.
const W = 1280, H = 1920; // 1024x1536 frames scaled to cover 1080x1920 (100 px cropped each side)
const SERIF = 'Georgia, "Times New Roman", serif';
const AMBER = '#ffb347';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export type EpNum = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
type Move = { s: [number, number]; o: [[number, number], [number, number]]; glow?: [number, number, number] };
type Unit = '$' | '¢' | 'c' | '?';
type CounterEv = { t: number; v: number; kind: 'stamp' | 'roll' | 'flash' | 'glitch' | 'show'; unit?: Unit; note?: string; red?: boolean };
type Ep = {
  num: EpNum; title: string; next: string;
  moves: Record<number, Move>;
  titleAt: [number, number];
  rules: { at: [number, number, number]; end: number; top: number }[];
  counter: CounterEv[];
  hideCaps: [number, number][];
  dims: { t: [number, number, number, number]; k: number }[];
  fromBlack: number[]; slowIn?: Record<number, number>; shake: { shot: number; at: number }[];
  flare?: { shot: number; t: [number, number, number]; k: [number, number, number] };
  endAt?: number; endHeader?: string; endSub?: string;
  img?: Record<number, string>; // shot number -> public path, to reuse another episode's frame
  tl?: keyof typeof TL; // timeline key when it isn't the episode number (dubs, e.g. 'id1')
  txt?: Txt; // on-screen text for a dubbed version
};
type Txt = { series: string; episode: string; rulesHead: string; rules: string[]; price: string; centimes: string; who: Record<string, string>; next: string; follow: string };
const EN: Txt = { series: 'THE BOTTLE IMP', episode: 'EPISODE', rulesHead: 'THE RULES', rules: ['ANY WISH.', 'SELL IT FOR LESS THAN YOU PAID.', 'DIE HOLDING IT, AND YOU BURN.'],
  price: 'PRICE', centimes: 'CENTIMES', who: { 'OLD MAN': 'THE OLD MAN' }, next: 'NEXT · EPISODE', follow: "Follow so you don't miss it" };
const tlOf = (ep: Ep) => TL[ep.tl ?? ep.num];
const txtOf = (ep: Ep) => ep.txt ?? EN;

export const EPISODES: Record<EpNum, Ep> = {
  1: {
    num: 1, title: 'FIFTY DOLLARS', next: 'IT ALWAYS\nCOMES BACK',
    moves: {
      1: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.55, 0.55]] },
      2: { s: [1.04, 1.2], o: [[0.4, 0.55], [0.3, 0.62]] },
      3: { s: [1.14, 1.0], o: [[0.5, 0.75], [0.5, 0.7]], glow: [0.5, 0.76, 1.2] },
      4: { s: [1.18, 1.05], o: [[0.5, 0.95], [0.5, 0.15]] },
      5: { s: [1.0, 1.22], o: [[0.5, 0.4], [0.55, 0.32]] },
      6: { s: [1.0, 1.14], o: [[0.5, 0.5], [0.37, 0.7]], glow: [0.37, 0.75, 0.7] },
      7: { s: [1.0, 1.3], o: [[0.4, 0.5], [0.45, 0.35]], glow: [0.3, 0.8, 1.0] },
      8: { s: [1.15, 1.05], o: [[0.25, 0.4], [0.6, 0.65]] },
      9: { s: [1.0, 1.18], o: [[0.5, 0.5], [0.4, 0.3]], glow: [0.35, 0.22, 1.0] },
      10: { s: [1.0, 1.1], o: [[0.5, 0.5], [0.55, 0.7]] },
      11: { s: [1.15, 1.0], o: [[0.5, 0.6], [0.5, 0.6]], glow: [0.47, 0.8, 0.5] },
      12: { s: [1.22, 1.0], o: [[0.55, 0.6], [0.5, 0.5]], glow: [0.53, 0.7, 0.8] },
    },
    titleAt: [10.6, 13.7],
    rules: [{ at: [40.25, 46.9, 49.9], end: 56.4, top: 300 }, { at: [78.55, 79.7, 82.6], end: 85.4, top: 620 }],
    counter: [{ t: 54.85, v: 90, kind: 'stamp' }, { t: 68.25, v: 50, kind: 'roll' }],
    hideCaps: [[78.3, 86]],
    dims: [{ t: [40.0, 40.6, 56.2, 56.6], k: 0.28 }],
    fromBlack: [3], shake: [{ shot: 10, at: 68.3 }],
    flare: { shot: 9, t: [65.1, 67.6, 68.3], k: [0.6, 1.8, 2.4] },
    endAt: 85.6,
  },
  2: {
    num: 2, title: 'IT ALWAYS COMES BACK', next: 'TWO GRAVES\nAND A HOUSE',
    moves: {
      1: { s: [1.0, 1.1], o: [[0.3, 0.78], [0.45, 0.55]], glow: [0.22, 0.85, 0.6] },
      2: { s: [1.0, 1.15], o: [[0.35, 0.7], [0.43, 0.6]], glow: [0.22, 0.86, 0.6] },
      3: { s: [1.0, 1.18], o: [[0.5, 0.4], [0.58, 0.55]], glow: [0.58, 0.6, 0.9] },
      4: { s: [1.05, 1.22], o: [[0.5, 0.5], [0.45, 0.72]] },
      5: { s: [1.15, 1.0], o: [[0.5, 0.5], [0.5, 0.55]], glow: [0.49, 0.68, 0.4] },
      6: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.43, 0.62]], glow: [0.43, 0.64, 0.5] },
      7: { s: [1.0, 1.15], o: [[0.3, 0.75], [0.32, 0.35]], glow: [0.32, 0.33, 0.5] },
      8: { s: [1.12, 1.0], o: [[0.5, 0.4], [0.5, 0.5]] },
      9: { s: [1.0, 1.15], o: [[0.5, 0.6], [0.55, 0.75]] },
      10: { s: [1.0, 1.22], o: [[0.5, 0.5], [0.5, 0.58]], glow: [0.5, 0.6, 0.9] },
      11: { s: [1.15, 1.0], o: [[0.6, 0.3], [0.5, 0.5]], glow: [0.56, 0.72, 0.7] },
    },
    titleAt: [2.3, 5.6],
    rules: [{ at: [0.05, 0.35, 0.65], end: 1.95, top: 620 }],
    counter: [{ t: 0, v: 50, kind: 'show' }, { t: 54.4, v: 60, kind: 'flash' }, { t: 66.2, v: 50, kind: 'glitch' }],
    hideCaps: [[0, 2.05]],
    dims: [{ t: [-1, 0, 1.9, 2.4], k: 0.5 }],
    fromBlack: [], shake: [{ shot: 3, at: 15.0 }],
    flare: { shot: 10, t: [66.1, 68.6, 70.4], k: [0.5, 1.5, 2.0] },
    endAt: 74.0,
  },
  3: {
    num: 3, title: 'TWO GRAVES AND A HOUSE', next: 'LOOK UPON\nTHE IMP',
    moves: {
      1: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.45, 0.4]], glow: [0.5, 0.86, 0.8] },
      2: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.45, 0.45]] },
      3: { s: [1.12, 1.0], o: [[0.5, 0.5], [0.5, 0.5]] },
      4: { s: [1.0, 1.18], o: [[0.5, 0.4], [0.62, 0.35]] },
      5: { s: [1.15, 1.0], o: [[0.4, 0.6], [0.6, 0.35]] },
      6: { s: [1.2, 1.0], o: [[0.5, 0.3], [0.4, 0.45]] },
      7: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.3, 0.65]] },
      8: { s: [1.0, 1.2], o: [[0.5, 0.6], [0.45, 0.3]] },
      9: { s: [1.0, 1.15], o: [[0.5, 0.75], [0.5, 0.4]] },
      10: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.55, 0.4]], glow: [0.57, 0.46, 0.6] },
      11: { s: [1.25, 1.0], o: [[0.6, 0.4], [0.5, 0.5]] },
    },
    titleAt: [2.3, 5.6],
    rules: [{ at: [0.05, 0.35, 0.65], end: 1.95, top: 620 }],
    counter: [{ t: 0, v: 50, kind: 'show' }],
    hideCaps: [[0, 2.05]],
    dims: [{ t: [-1, 0, 1.9, 2.4], k: 0.5 }],
    fromBlack: [], slowIn: { 2: 1.0, 11: 1.6 }, shake: [],
    endAt: 89.6,
  },
  4: {
    num: 4, title: 'LOOK UPON THE IMP', next: 'THE MARK',
    moves: {
      1: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.5, 0.45]], glow: [0.49, 0.53, 0.6] },
      2: { s: [1.0, 1.15], o: [[0.5, 0.4], [0.5, 0.35]], glow: [0.25, 0.7, 0.8] },
      3: { s: [1.0, 1.15], o: [[0.6, 0.55], [0.3, 0.75]], glow: [0.7, 0.58, 0.7] },
      4: { s: [1.0, 1.2], o: [[0.5, 0.5], [0.43, 0.55]], glow: [0.43, 0.64, 1.0] },
      5: { s: [1.0, 1.22], o: [[0.5, 0.5], [0.5, 0.48]], glow: [0.5, 0.55, 1.2] },
      6: { s: [1.15, 1.0], o: [[0.5, 0.55], [0.5, 0.5]], glow: [0.5, 0.57, 0.4] },
      7: { s: [1.0, 1.12], o: [[0.5, 0.3], [0.3, 0.65]], glow: [0.28, 0.66, 0.6] },
      8: { s: [1.15, 1.0], o: [[0.5, 0.4], [0.5, 0.45]] },
      9: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.45, 0.55]] },
      10: { s: [1.0, 1.15], o: [[0.5, 0.6], [0.5, 0.3]] },
      11: { s: [1.0, 1.15], o: [[0.5, 0.6], [0.6, 0.25]] },
    },
    titleAt: [2.3, 5.6], rules: [{ at: [0.05, 0.35, 0.65], end: 1.95, top: 620 }],
    counter: [{ t: 0, v: 50, kind: 'show' }, { t: 19.4, v: 49, kind: 'roll' }],
    hideCaps: [[0, 2.05]], dims: [{ t: [-1, 0, 1.9, 2.4], k: 0.5 }],
    fromBlack: [], shake: [{ shot: 5, at: 26.7 }],
    flare: { shot: 4, t: [20.6, 24.5, 26.6], k: [0.8, 1.6, 2.4] },
  },
  5: {
    num: 5, title: 'THE MARK', next: 'TWO CENTS',
    img: { 4: 'bottleimp/ep01/shot01.png', 5: 'bottleimp/ep01/shot02.png' },
    moves: {
      1: { s: [1.0, 1.1], o: [[0.5, 0.5], [0.4, 0.4]] },
      2: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.5, 0.3]] },
      3: { s: [1.15, 1.0], o: [[0.5, 0.65], [0.6, 0.2]] },
      4: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.55, 0.55]] },
      5: { s: [1.04, 1.2], o: [[0.4, 0.55], [0.3, 0.62]] },
      6: { s: [1.2, 1.0], o: [[0.5, 0.3], [0.7, 0.75]] },
      7: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.4, 0.5]] },
      8: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.34, 0.6]], glow: [0.34, 0.6, 0.5] },
      9: { s: [1.0, 1.2], o: [[0.5, 0.4], [0.45, 0.35]] },
      10: { s: [1.1, 1.0], o: [[0.6, 0.5], [0.4, 0.45]] },
    },
    titleAt: [2.3, 5.6], rules: [{ at: [0.05, 0.35, 0.65], end: 1.95, top: 620 }],
    counter: [{ t: 0, v: 0, kind: 'show', unit: '?' }],
    hideCaps: [[0, 2.05]], dims: [{ t: [-1, 0, 1.9, 2.4], k: 0.5 }],
    fromBlack: [], shake: [],
  },
  6: {
    num: 6, title: 'TWO CENTS', next: 'ONE CENT',
    moves: {
      1: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.45, 0.4]] },
      2: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.65, 0.35]] },
      3: { s: [1.12, 1.0], o: [[0.5, 0.5], [0.5, 0.5]] },
      4: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.55, 0.3]] },
      5: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.5, 0.55]] },
      6: { s: [1.0, 1.25], o: [[0.5, 0.6], [0.52, 0.55]] },
      7: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.45, 0.35]] },
      8: { s: [1.0, 1.1], o: [[0.5, 0.5], [0.3, 0.5]] },
      9: { s: [1.0, 1.18], o: [[0.5, 0.5], [0.4, 0.35]], glow: [0.75, 0.6, 0.9] },
      10: { s: [1.0, 1.2], o: [[0.5, 0.5], [0.5, 0.35]] },
    },
    titleAt: [2.3, 5.6], rules: [{ at: [0.05, 0.35, 0.65], end: 1.95, top: 620 }],
    counter: [{ t: 0, v: 0, kind: 'show', unit: '?' }, { t: 20.5, v: 49, kind: 'stamp' }, { t: 22.5, v: 20, kind: 'roll' },
      { t: 24.5, v: 5, kind: 'roll' }, { t: 26.3, v: 50, kind: 'flash', unit: '¢' }, { t: 28.0, v: 10, kind: 'roll', unit: '¢' },
      { t: 64.2, v: 2, kind: 'flash', unit: '¢', red: true }],
    hideCaps: [[0, 2.05]], dims: [{ t: [-1, 0, 1.9, 2.4], k: 0.5 }],
    fromBlack: [], shake: [],
  },
  7: {
    num: 7, title: 'ONE CENT', next: 'CENTIMES',
    moves: {
      1: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.3, 0.6]] },
      2: { s: [1.1, 1.0], o: [[0.5, 0.4], [0.5, 0.4]] },
      3: { s: [1.0, 1.2], o: [[0.5, 0.5], [0.5, 0.7]], glow: [0.78, 0.3, 0.6] },
      4: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.45, 0.45]], glow: [0.4, 0.66, 1.0] },
      5: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.6, 0.45]] },
      6: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.45, 0.35]], glow: [0.9, 0.3, 0.6] },
      7: { s: [1.12, 1.0], o: [[0.5, 0.5], [0.5, 0.5]] },
      8: { s: [1.0, 1.12], o: [[0.4, 0.4], [0.75, 0.45]] },
      9: { s: [1.2, 1.0], o: [[0.5, 0.5], [0.5, 0.5]] },
      10: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.4, 0.75]] },
      11: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.6, 0.45]] },
    },
    titleAt: [2.3, 5.6], rules: [{ at: [0.05, 0.35, 0.65], end: 1.95, top: 620 }],
    counter: [{ t: 0, v: 2, kind: 'show', unit: '¢' }, { t: 18.5, v: 1, kind: 'flash', unit: '¢', red: true, note: 'CAN NEVER BE SOLD' }],
    hideCaps: [[0, 2.05]], dims: [{ t: [-1, 0, 1.9, 2.4], k: 0.5 }],
    fromBlack: [], shake: [],
    flare: { shot: 4, t: [23.1, 24.5, 27.0], k: [0.8, 2.0, 1.5] },
  },
  8: {
    num: 8, title: 'CENTIMES', next: 'THREE\nCENTIMES',
    moves: {
      1: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.45, 0.45]] },
      2: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.5, 0.35]] },
      3: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.45, 0.65]] },
      4: { s: [1.0, 1.25], o: [[0.5, 0.5], [0.4, 0.55]] },
      5: { s: [1.15, 1.0], o: [[0.5, 0.4], [0.5, 0.5]] },
      6: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.6, 0.45]] },
      7: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.45, 0.6]] },
      8: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.47, 0.7]], glow: [0.47, 0.77, 0.8] },
      9: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.4, 0.6]], glow: [0.3, 0.78, 0.6] },
      10: { s: [1.15, 1.0], o: [[0.4, 0.75], [0.5, 0.5]] },
      11: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.55, 0.4]] },
    },
    titleAt: [2.3, 5.6], rules: [{ at: [0.05, 0.35, 0.65], end: 1.95, top: 620 }],
    counter: [{ t: 0, v: 1, kind: 'show', unit: '¢', red: true }, { t: 22.4, v: 5, kind: 'flash', unit: 'c', note: 'FIVE = ONE CENT' }],
    hideCaps: [[0, 2.05]], dims: [{ t: [-1, 0, 1.9, 2.4], k: 0.5 }],
    fromBlack: [], shake: [],
  },
  9: {
    num: 9, title: 'THREE CENTIMES', next: 'GOING\nANYWAY', endHeader: 'NEXT · THE FINAL EPISODE',
    moves: {
      1: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.45, 0.5]] },
      2: { s: [1.2, 1.0], o: [[0.5, 0.55], [0.5, 0.5]] },
      3: { s: [1.0, 1.2], o: [[0.5, 0.5], [0.48, 0.55]], glow: [0.48, 0.67, 0.9] },
      4: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.5, 0.45]], glow: [0.53, 0.5, 0.9] },
      5: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.55, 0.35]] },
      6: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.75, 0.4]] },
      7: { s: [1.12, 1.0], o: [[0.5, 0.5], [0.5, 0.5]] },
      8: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.6, 0.4]] },
      9: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.4, 0.4]] },
      10: { s: [1.0, 1.25], o: [[0.5, 0.5], [0.55, 0.6]], glow: [0.43, 0.76, 0.8] },
      11: { s: [1.0, 1.2], o: [[0.5, 0.5], [0.5, 0.35]] },
    },
    titleAt: [2.3, 5.6], rules: [{ at: [0.05, 0.35, 0.65], end: 1.95, top: 620 }],
    counter: [{ t: 0, v: 5, kind: 'show', unit: 'c' }, { t: 18.0, v: 4, kind: 'roll', unit: 'c' }, { t: 31.8, v: 3, kind: 'flash', unit: 'c', red: true }],
    hideCaps: [[0, 2.05]], dims: [{ t: [-1, 0, 1.9, 2.4], k: 0.5 }],
    fromBlack: [], shake: [{ shot: 4, at: 31.8 }],
    flare: { shot: 4, t: [31.6, 32.3, 34.2], k: [0.8, 2.0, 1.2] },
  },
  10: {
    num: 10, title: 'GOING ANYWAY', next: 'THE BOTTLE IMP', endHeader: 'THE END', endSub: 'Follow for the next story',
    moves: {
      1: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.45, 0.4]] },
      2: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.45, 0.6]] },
      3: { s: [1.0, 1.3], o: [[0.5, 0.5], [0.52, 0.55]] },
      4: { s: [1.0, 1.2], o: [[0.5, 0.5], [0.5, 0.45]] },
      5: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.5, 0.4]], glow: [0.6, 0.64, 0.8] },
      6: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.35, 0.35]] },
      7: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.55, 0.35]] },
      8: { s: [1.15, 1.0], o: [[0.5, 0.45], [0.5, 0.5]] },
      9: { s: [1.0, 1.12], o: [[0.5, 0.5], [0.6, 0.5]] },
      10: { s: [1.0, 1.15], o: [[0.5, 0.5], [0.5, 0.4]] },
      11: { s: [1.15, 1.0], o: [[0.5, 0.4], [0.5, 0.5]] },
      12: { s: [1.0, 1.25], o: [[0.5, 0.5], [0.5, 0.62]], glow: [0.48, 0.66, 1.0] },
    },
    titleAt: [2.3, 5.6], rules: [{ at: [0.05, 0.35, 0.65], end: 1.95, top: 620 }],
    counter: [{ t: 0, v: 3, kind: 'show', unit: 'c', red: true }, { t: 31.6, v: 2, kind: 'flash', unit: 'c' }, { t: 79.5, v: 2, kind: 'flash', unit: 'c', note: 'ONE MORE SALE' }],
    hideCaps: [[0, 2.05]], dims: [{ t: [-1, 0, 1.9, 2.4], k: 0.5 }],
    fromBlack: [], shake: [{ shot: 5, at: 35.1 }],
    flare: { shot: 12, t: [75.4, 79.5, 83.5], k: [0.6, 1.4, 2.2] },
  },
};

const endOf = (ep: Ep) => ep.endAt ?? (tlOf(ep) as { endAt?: number }).endAt ?? tlOf(ep).total - 4;

const Shot: React.FC<{ ep: Ep; i: number; t: number }> = ({ ep, i, t }) => {
  const tl = tlOf(ep);
  const sh = tl.shots[i], n = sh.n, m = ep.moves[n];
  const a = sh.start, b = i + 1 < tl.shots.length ? tl.shots[i + 1].start : tl.total;
  const p = interpolate(t, [a, b + 0.4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const s = m.s[0] + (m.s[1] - m.s[0]) * p;
  const ox = m.o[0][0] + (m.o[1][0] - m.o[0][0]) * p, oy = m.o[0][1] + (m.o[1][1] - m.o[0][1]) * p;
  const fadeIn = i === 0 ? 1 : ep.fromBlack.includes(n) ? interpolate(t, [a + 0.3, a + 1.6], [0, 1], clamp) : interpolate(t, [a - (ep.slowIn?.[n] ?? 0.35), a], [0, 1], clamp);
  const sk = ep.shake.find((x) => x.shot === n);
  const shake = sk ? Math.sin((t - sk.at) * 60) * 14 * Math.max(0, 1 - Math.abs(t - sk.at) / 0.45) * (t >= sk.at ? 1 : 0) : 0;
  let glowK = 0;
  if (m.glow) {
    glowK = m.glow[2] * (0.75 + 0.25 * Math.sin(t * 3.1) + 0.12 * Math.sin(t * 7.7));
    if (ep.flare && ep.flare.shot === n) glowK *= interpolate(t, ep.flare.t, ep.flare.k, clamp);
  }
  return (
    <AbsoluteFill style={{ opacity: fadeIn, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: -100 + shake, top: 0, width: W, height: H, transformOrigin: `${ox * W}px ${oy * H}px`, transform: `scale(${s})` }}>
        <Img src={staticFile(ep.img?.[n] ?? `bottleimp/ep${String(ep.num).padStart(2, '0')}/shot${String(n).padStart(2, '0')}.png`)} style={{ width: W, height: H }} />
        {m.glow && (
          <div style={{ position: 'absolute', left: m.glow[0] * W - 330, top: m.glow[1] * H - 330, width: 660, height: 660, borderRadius: '50%', mixBlendMode: 'screen', opacity: Math.min(1, glowK * 0.55),
            background: 'radial-gradient(circle, rgba(255,170,60,0.85) 0%, rgba(255,110,20,0.35) 35%, rgba(255,80,0,0) 70%)' }} />
        )}
      </div>
    </AbsoluteFill>
  );
};

// ---- captions: each line split into short phrases, timed by length
type Cap = { text: string; s: number; e: number; who: string };
const capsFor = (ep: Ep): Cap[] => {
  const out: Cap[] = [];
  for (const l of tlOf(ep).lines) {
    const chunks: string[] = []; let cur = '';
    for (const w of l.text.split(' ')) {
      if (cur && (cur + ' ' + w).length > 24) { chunks.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
      if (/[.?!,]$/.test(w) && cur.length > 12) { chunks.push(cur); cur = ''; }
    }
    if (cur) chunks.push(cur);
    const total = chunks.reduce((k, c) => k + c.length, 0);
    let t0 = l.s;
    for (const c of chunks) { const d = (l.e - l.s) * c.length / total; out.push({ text: c, s: t0, e: t0 + d, who: l.who }); t0 += d; }
  }
  return out;
};
const WHO: Record<string, string> = { NARRATOR: '#ffffff', KEAWE: AMBER, 'OLD MAN': '#c9d6e8', LOPAKA: '#9fd9c4', KOKUA: '#f5a3b5', 'YOUNG MAN': '#cdbdf2', STRANGER: '#e3d3a8', BOATSWAIN: '#ff9d7a' };

const Captions: React.FC<{ ep: Ep; caps: Cap[]; t: number }> = ({ ep, caps, t }) => {
  if (ep.hideCaps.some(([a, b]) => t > a && t < b) || t > endOf(ep) + 0.3) return null;
  const c = caps.find((x) => t >= x.s && t < x.e + 0.15);
  if (!c) return null;
  const pop = interpolate(t, [c.s, c.s + 0.12], [0.92, 1], clamp);
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: 1520, textAlign: 'center', transform: `scale(${pop})` }}>
      {c.who !== 'NARRATOR' && <div style={{ fontFamily: SERIF, fontSize: 34, letterSpacing: 6, color: WHO[c.who] ?? '#ffffff', opacity: 0.85, marginBottom: 6, textShadow: '0 2px 8px #000' }}>{txtOf(ep).who[c.who] ?? c.who}</div>}
      <span style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 70, lineHeight: 1.1, color: WHO[c.who] ?? '#ffffff', WebkitTextStroke: '9px #0b0705', paintOrder: 'stroke fill', textShadow: '0 6px 18px rgba(0,0,0,0.8)' }}>{c.text}</span>
    </div>
  );
};

const RulesCard: React.FC<{ tx: Txt; t: number; at: [number, number, number]; end: number; top: number }> = ({ tx, t, at, end, top }) => {
  if (t < at[0] - 0.3 || t > end + 0.5) return null;
  const box = at[0] < 0.3 ? interpolate(t, [end, end + 0.5], [1, 0], clamp) : interpolate(t, [at[0] - 0.3, at[0], end, end + 0.5], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 50, right: 50, top, padding: '34px 30px', opacity: box, background: 'rgba(12,8,5,0.82)', border: `3px solid ${AMBER}`, boxShadow: '0 0 40px rgba(255,140,40,0.35)', textAlign: 'center' }}>
      <div style={{ fontFamily: SERIF, fontSize: 30, letterSpacing: 10, color: AMBER, marginBottom: 14 }}>{tx.rulesHead}</div>
      {tx.rules.map((r, k) => {
        const o = at[k] < 0.3 ? 1 : interpolate(t, [at[k], at[k] + 0.35], [0, 1], clamp);
        const burn = k === 2 ? 0.5 + 0.5 * Math.sin(t * 9) : 0;
        return <div key={k} style={{ whiteSpace: 'pre-line', fontFamily: SERIF, fontWeight: 700, fontSize: 43, lineHeight: 1.3, opacity: o, transform: `translateY(${(1 - o) * 14}px)`, color: k === 2 ? '#ff6a3a' : '#f4ead8', textShadow: k === 2 ? `0 0 ${12 + burn * 16}px rgba(255,80,20,0.9)` : 'none' }}>{r}</div>;
      })}
    </div>
  );
};

// ---- the price counter (series signature)
const Counter: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const evs = ep.counter;
  if (t < evs[0].t) return null;
  let k = 0; while (k + 1 < evs.length && t >= evs[k + 1].t) k++;
  const ev = evs[k], unit: Unit = ev.unit ?? '$', prevEv = k > 0 ? evs[k - 1] : ev, prev = (prevEv.unit ?? '$') === unit ? prevEv.v : ev.v, dt = t - ev.t;
  let v = ev.v, flash = 0, jitter = 0, scale = 1;
  if (ev.kind === 'roll') { v = interpolate(dt, [0, 1.15], [prev, ev.v], { ...clamp, easing: Easing.out(Easing.cubic) }); flash = interpolate(dt, [0, 0.25, 1.75], [0, 1, 0], clamp); }
  if (ev.kind === 'stamp') scale = interpolate(dt, [0, 0.25], [1.6, 1], clamp);
  if (ev.kind === 'flash') { scale = interpolate(dt, [0, 0.3], [1.35, 1], clamp); flash = interpolate(dt, [0, 0.2, 1.5], [0, 1, 0], clamp); }
  if (ev.kind === 'glitch') {
    flash = interpolate(dt, [0, 0.1, 1.4], [0, 1, 0], clamp);
    if (dt < 0.7) { jitter = Math.sin(dt * 90) * 10; v = Math.floor(dt * 20) % 2 === 0 ? prev : ev.v; }
  }
  const fade = interpolate(t, [endOf(ep) - 0.2, endOf(ep) + 0.4], [1, 0], clamp);
  const hot = flash > 0.05 || !!ev.red;
  const n = Math.round(v);
  const label = unit === '?' ? '?' : unit === '$' ? `$${n}` : unit === '¢' ? `${n}¢` : `${n}c`;
  return (
    <div style={{ position: 'absolute', right: 56, top: 110, padding: '14px 26px', opacity: fade, transform: `translateX(${jitter}px) scale(${scale})`, transformOrigin: 'right top', background: 'rgba(12,8,5,0.8)', border: `2px solid ${hot ? '#ff5a2a' : AMBER}`, textAlign: 'right' }}>
      <div style={{ fontFamily: SERIF, fontSize: 24, letterSpacing: 6, color: AMBER }}>{unit === 'c' ? txtOf(ep).centimes : txtOf(ep).price}</div>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 76, color: hot ? '#ff7a4a' : '#f4ead8', textShadow: `0 0 ${Math.max(flash, ev.red ? 0.5 : 0) * 30}px rgba(255,80,20,1)` }}>{label}</div>
      {ev.note && <div style={{ fontFamily: SERIF, fontSize: 22, letterSpacing: 3, color: '#ff7a4a', maxWidth: 260, marginLeft: 'auto' }}>{ev.note}</div>}
    </div>
  );
};

// ---- episode badge: always on screen so viewers know which part they're watching
const Badge: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const o = interpolate(t, [endOf(ep) - 0.2, endOf(ep) + 0.4], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 56, top: 110, padding: '14px 22px', opacity: o, background: 'rgba(12,8,5,0.8)', border: `2px solid ${AMBER}` }}>
      <div style={{ fontFamily: SERIF, fontSize: 22, letterSpacing: 5, color: AMBER }}>{txtOf(ep).series}</div>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 52, color: '#f4ead8', letterSpacing: 2 }}>{txtOf(ep).episode} {ep.num}</div>
    </div>
  );
};

const Title: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const [a, b] = ep.titleAt;
  const o = interpolate(t, [a, a + 0.7, b - 0.5, b], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 360, padding: '30px 40px 34px', textAlign: 'center', opacity: o, background: 'linear-gradient(rgba(8,5,3,0), rgba(8,5,3,0.78) 18%, rgba(8,5,3,0.78) 82%, rgba(8,5,3,0))' }}>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 92, letterSpacing: 6, color: '#f4ead8', textShadow: '0 0 30px rgba(255,140,40,0.6), 0 4px 14px #000' }}>{txtOf(ep).series}</div>
      <div style={{ fontFamily: SERIF, fontSize: ep.title.length > 20 ? 31 : 40, letterSpacing: ep.title.length > 20 ? 5 : 8, color: AMBER, marginTop: 18, textShadow: '0 3px 10px #000' }}>{txtOf(ep).episode} {ep.num} · {ep.title}</div>
    </div>
  );
};

const EndCard: React.FC<{ ep: Ep; t: number }> = ({ ep, t }) => {
  const o = interpolate(t, [endOf(ep), endOf(ep) + 0.8], [0, 1], clamp);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ background: `rgba(0,0,0,${0.72 * o})`, justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <div style={{ opacity: o }}>
        <div style={{ fontFamily: SERIF, fontSize: 40, letterSpacing: 12, color: AMBER }}>{ep.endHeader ?? `${txtOf(ep).next} ${ep.num + 1}`}</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 96, lineHeight: 1.1, color: '#f4ead8', marginTop: 24, whiteSpace: 'pre-line', textShadow: '0 0 30px rgba(255,120,30,0.6)' }}>{ep.next}</div>
        <div style={{ fontFamily: SERIF, fontSize: 38, color: '#d8cbb4', marginTop: 50 }}>{ep.endSub ?? txtOf(ep).follow}</div>
      </div>
    </AbsoluteFill>
  );
};

// Indonesian dub of Episode 1: same frames and moves, Indonesian voice timings and on-screen text.
const ID_TXT: Txt = { series: 'BOTOL IBLIS', episode: 'EPISODE', rulesHead: 'ATURANNYA', rules: ['APA PUN KEINGINANMU.', 'JUAL DI BAWAH HARGA BELIMU.', 'MATI SAAT MASIH MEMILIKINYA,\nKAU TERBAKAR.'],
  price: 'HARGA', centimes: 'CENTIME', who: { 'OLD MAN': 'PRIA TUA', 'YOUNG MAN': 'PEMUDA', STRANGER: 'ORANG ASING', BOATSWAIN: 'KEPALA KELASI' },
  next: 'BERIKUTNYA · EPISODE', follow: 'Ikuti agar tak ketinggalan' };

// Dubs of Episodes 2-10 are retimed automatically: the dub script has the same lines in the same order, so every
// timed effect (title, rules card, counter, dims, shake, flare, hidden captions, end card) keeps its place inside
// its line. Time t in the English timeline maps piecewise-linearly through matching line starts and ends.
type Line = { s: number; e: number };
const warper = (A: { lines: readonly Line[]; endAt: number }, B: { lines: readonly Line[]; endAt: number }) => {
  const pts: [number, number][] = [[0, 0]];
  A.lines.forEach((l, i) => { pts.push([l.s, B.lines[i].s], [l.e, B.lines[i].e]); });
  pts.push([Math.max(A.endAt, pts[pts.length - 1][0] + 0.01), Math.max(B.endAt, pts[pts.length - 1][1] + 0.01)]);
  return (t: number) => {
    if (t <= 0) return t;
    for (let i = 1; i < pts.length; i++) {
      const [a0, b0] = pts[i - 1], [a1, b1] = pts[i];
      if (t <= a1) return a1 === a0 ? b1 : +(b0 + ((t - a0) * (b1 - b0)) / (a1 - a0)).toFixed(3);
    }
    const [a, b] = pts[pts.length - 1]; return +(b + t - a).toFixed(3);
  };
};
const dubOf = (n: EpNum, key: string, txt: Txt, over: Partial<Ep>): Ep | null => {
  const en = EPISODES[n], A = TL[n] as any, B = (TL as any)[key];
  if (!B) return null; // dub not voiced yet
  if (A.lines.length !== B.lines.length) throw new Error(`${key}: ${B.lines.length} lines, English has ${A.lines.length}`);
  const w = warper(A, B), w2 = <T extends number[]>(a: T) => a.map(w) as T;
  return { ...en, tl: key as any, txt, titleAt: w2(en.titleAt), rules: en.rules.map((r) => ({ ...r, at: w2(r.at), end: w(r.end) })),
    counter: en.counter.map((c) => ({ ...c, t: w(c.t) })), hideCaps: en.hideCaps.map(w2), dims: en.dims.map((d) => ({ ...d, t: w2(d.t) })),
    shake: en.shake.map((s) => ({ ...s, at: w(s.at) })), flare: en.flare && { ...en.flare, t: w2(en.flare.t) },
    endAt: en.endAt === undefined ? undefined : w(en.endAt), ...over };
};
const ID_EPS: [EpNum, string, string, Partial<Ep>?][] = [
  [2, 'SELALU KEMBALI', 'DUA KUBURAN\nDAN SEBUAH RUMAH'],
  [3, 'DUA KUBURAN DAN SEBUAH RUMAH', 'TATAP WAJAH\nIBLIS'],
  [4, 'TATAP WAJAH IBLIS', 'TANDA'],
  [5, 'TANDA', 'DUA SEN'],
  [6, 'DUA SEN', 'SATU SEN'],
  [7, 'SATU SEN', 'CENTIME'],
  [8, 'CENTIME', 'TIGA\nCENTIME'],
  [9, 'TIGA CENTIME', 'TETAP\nPERGI', { endHeader: 'BERIKUTNYA · EPISODE TERAKHIR' }],
  [10, 'TETAP PERGI', 'BOTOL IBLIS', { endHeader: 'TAMAT', endSub: 'Ikuti untuk kisah berikutnya' }],
];
const NOTES: Record<string, string> = { 'CAN NEVER BE SOLD': 'TAK BISA DIJUAL LAGI', 'FIVE = ONE CENT': 'LIMA = SATU SEN', 'ONE MORE SALE': 'SATU PENJUALAN LAGI' };
export const DUBS: Record<string, Ep> = {
  id1: { ...EPISODES[1], tl: 'id1', txt: ID_TXT, title: 'LIMA PULUH DOLAR', next: 'SELALU\nKEMBALI',
    titleAt: [11.7, 15.5],
    rules: [{ at: [42.1, 49.66, 54.6], end: 64.0, top: 300 }, { at: [90.5, 92.15, 95.0], end: 98.85, top: 620 }],
    counter: [{ t: 60.3, v: 90, kind: 'stamp' }, { t: 79.0, v: 50, kind: 'roll' }],
    hideCaps: [[90.25, 100]],
    dims: [{ t: [41.85, 42.45, 63.8, 64.2], k: 0.28 }],
    shake: [{ shot: 10, at: 79.05 }],
    flare: { shot: 9, t: [75.5, 78.3, 79.05], k: [0.6, 1.8, 2.4] },
    endAt: 99.0 },
};
for (const [n, title, next, over] of ID_EPS) {
  const key = `id${n}`;
  const ep = dubOf(n, key, ID_TXT, { title, next, ...Object.fromEntries(Object.entries(over ?? {}).filter(([, v]) => v !== undefined)) });
  if (ep) DUBS[key] = { ...ep, counter: ep.counter.map((c) => (c.note ? { ...c, note: NOTES[c.note] ?? c.note } : c)) };
}

export const BottleImpEpisode: React.FC<{ num: EpNum; dub?: string }> = ({ num, dub }) => {
  const ep = dub ? DUBS[dub] : EPISODES[num], tl = tlOf(ep);
  const f = useCurrentFrame(); const { fps } = useVideoConfig(); const t = f / fps;
  const caps = React.useMemo(() => capsFor(ep), [ep]);
  let idx = tl.shots.length - 1;
  for (let i = 0; i < tl.shots.length; i++) if (t >= tl.shots[i].start) idx = i;
  const dim = Math.max(0, ...ep.dims.map((d) => interpolate(t, d.t, [0, d.k, d.k, 0], clamp)));
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {idx > 0 && !ep.fromBlack.includes(tl.shots[idx].n) && <Shot ep={ep} i={idx - 1} t={t} />}
      <Shot ep={ep} i={idx} t={t} />
      <AbsoluteFill style={{ background: `rgba(0,0,0,${dim})` }} />
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.75) 100%)' }} />
      <Title ep={ep} t={t} />
      {ep.rules.map((r, k) => <RulesCard key={k} tx={txtOf(ep)} t={t} at={r.at} end={r.end} top={r.top} />)}
      <Badge ep={ep} t={t} />
      <Counter ep={ep} t={t} />
      <Captions ep={ep} caps={caps} t={t} />
      <EndCard ep={ep} t={t} />
    </AbsoluteFill>
  );
};
