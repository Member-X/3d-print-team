// Vertical Short (1080x1920): "Which 3D Printer Nozzle Should You Use?"
// Layout: header at the top, art in the middle (y 450–1230), captions at y 1330, pills at y <= 1215.
import { E, layer, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { registerShot, INK, cam, wt, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { magnifier } from '../fails.js';
import { pw } from '../food.js';
import { paper } from '../sets.js';
import { BRASS, HSTEEL, SSTEEL, RED, YEL, GRN, BLUE, ORG, CREAM, PURP, popAt, inAt, popDraw, nz, lineXS, hook, bag, mini, slicerCard } from '../noz.js';

const S = (id, fn, c = [1, 1.05, 0, 0, 0, -10]) => registerShot(id, { draw(g, t, info) { layer(g, cam(t, info.dur, ...c), 1, (g) => { paper(g); fn(g, t, info); }); } });
const title = (g, str, t, col = INK, size = 110, y = 300) => hand(g, str, 540, y, { size, color: col, shadow: col === INK ? null : INK, alpha: ease.out(prog(t, 0, 0.3)) });
const PX = 600;

S('s01', (g, t) => {
  hand(g, 'WRONG', 540, 280, { size: 160, color: CREAM, shadow: INK, alpha: popAt(t, 0.05) > 0 ? 1 : 0 });
  hand(g, 'NOZZLE?', 540, 450, { size: 160, color: YEL, shadow: INK, alpha: ease.out(prog(t, 0.25, 0.5)) });
  popDraw(g, 540, 1200, popAt(t, 0.3), (g) => nz(g, 0, 0, 1.9, 0.4, BRASS));
  lot(g, 'star', 830, 760, 200, t - 1.2);
});

S('s02', (g, t) => {
  title(g, 'MOST SHIP WITH', t, INK, 90, 300);
  popDraw(g, 540, 1000, popAt(t, 0.2), (g) => nz(g, 0, 0, 2.0, 0.4, BRASS, { label: '0.4', lsize: 60 }));
});

S('s03', (g, t, info) => {
  title(g, 'GO UP TO 0.6', t, BLUE, 100, 300);
  lineXS(g, 540, 640, 0.45 * PX * 0.9, 0.2 * PX * 0.9, GRN, { a: popAt(t, 0.3) }); hand(g, '0.4', 540, 760, { size: 60, alpha: popAt(t, 0.3) });
  lineXS(g, 540, 960, 0.65 * PX * 0.9, 0.3 * PX * 0.9, BLUE, { a: pw(info, 'six', 1.0, t) }); hand(g, '0.6', 540, 1130, { size: 60, alpha: pw(info, 'six', 1.0, t) });
  pill(g, '≈ 2× FILAMENT PER LINE', 540, 1210, pw(info, 'twice', 2.6, t), { size: 50, bg: YEL }); lot(g, 'up', 880, 900, 200, t - wt(info, 'twice', 2.6));
});

S('s04', (g, t, info) => {
  title(g, 'OFTEN STRONGER', t, ORG, 100, 300);
  hook(g, 540, 560, 1.3, BLUE); bag(g, 620, 900, 1.0, 'HOLDS'); lot(g, 'check', 820, 560, 200, t - wt(info, 'stronger', 1.8));
  pill(g, 'SAME WALL COUNT, MORE FILAMENT', 540, 1210, pw(info, 'walls', 4.6, t), { size: 40, bg: CREAM });
});

S('s05', (g, t) => { title(g, 'THE TRADEOFF', t, RED, 120, 300); lot(g, 'coin', 540, 850, 380, t - 0.3); });

S('s06', (g, t, info) => {
  title(g, 'MY PRINT', t, INK, 100, 300);
  slicerCard(g, 540, 640, 640, '0.4 · 0.2 mm', '7h 31m', '120.54 g', GRN, popAt(t, 0.2));
  slicerCard(g, 540, 1000, 640, '0.6 · 0.3 mm', '6h 02m', '177.41 g', BLUE, pw(info, 'six', 1.4, t));
  pill(g, '+47% FILAMENT · −1.5 h', 540, 1215, pw(info, 'forty', 2.4, t), { size: 46, bg: YEL }); lot(g, 'clock', 900, 470, 150, t - wt(info, 'hour', 4.4));
});

S('s07', (g, t, info) => {
  title(g, 'GO DOWN TO 0.2', t, PURP, 100, 300);
  mini(g, 540, 1130, 1.5, 0); magnifier(g, 600, 780, 200 * pw(info, 'sharp', 2.4, t) + 1, (g) => mini(g, 540, 1130, 1.5, 0));
  pill(g, 'SEVERAL TIMES LONGER', 540, 1215, pw(info, 'longer', 5.0, t), { size: 50, bg: '#ffb8a8' }); lot(g, 'clock', 880, 1000, 170, t - wt(info, 'longer', 5.0));
});

S('s08', (g, t) => {
  title(g, 'CARBON FIBER?', t, INK, 100, 300); title(g, 'GLOW?', t, '#7be08a', 110, 430);
  popDraw(g, 540, 1080, popAt(t, 0.3), (g) => nz(g, 0, 0, 1.8, 0.4, BRASS, { wear: 0.6 }));
});

S('s09', (g, t, info) => {
  popDraw(g, 320, 880, popAt(t, 0.1), (g) => nz(g, 0, 0, 1.3, 0.4, HSTEEL, { label: 'HARDENED', lbg: '#c3cad8', lsize: 44 })); lot(g, 'check', 320, 470, 200, t - 0.4);
  popDraw(g, 780, 880, pw(info, 'never', 1.0, t), (g) => nz(g, 0, 0, 1.3, 0.2, SSTEEL, { label: '0.2', lsize: 50 })); lot(g, 'cross', 780, 700, 300, t - wt(info, 'never', 1.0));
  title(g, 'USE HARDENED STEEL', t, INK, 80, 300);
});

S('s10', (g, t) => {
  hand(g, 'FULL VIDEO', 540, 560, { size: 140, color: YEL, shadow: INK, alpha: popAt(t, 0.1) > 0 ? 1 : 0 });
  hand(g, 'ON MY CHANNEL', 540, 720, { size: 110, color: BLUE, shadow: INK, alpha: popAt(t, 0.3) > 0 ? 1 : 0 });
  nz(g, 540, 1130, 1.4, 0.6, BRASS, {}); lot(g, 'heart', 820, 920, 180, t - 0.6);
});
