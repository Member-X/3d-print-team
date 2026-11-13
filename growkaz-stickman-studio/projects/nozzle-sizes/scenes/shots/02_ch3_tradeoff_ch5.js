// 02 — ch3 bigger can mean stronger (d01–d14), ch4 tradeoff placeholder (e01, replaced by Manim chalkboard), ch5 where big nozzles struggle (f01–f13)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { printer, gear, check, cross, arrow, bubble, bracketL } from '../props.js';
import { magnifier, caliper } from '../fails.js';
import { pw, pb, stamp } from '../food.js';
import { toolCase, vase } from '../icons.js';
import { S } from '../lib.js';
import { BRASS, HSTEEL, SSTEEL, RED, YEL, GRN, BLUE, ORG, CREAM, SLATE, PURP, popAt, inAt, popDraw, sc, poly, nz, lineXS, wallXS, hook, bag, mini, blurText, screen, bin, marker, chCard } from '../noz.js';

const PX = 600;
const ringTop = (g, x, y, w, h, lw, n, col) => { for (let i = 0; i < n; i++) { g.strokeStyle = i % 2 ? shade(col, -0.12) : col; g.lineWidth = lw; const o = lw * (i + 0.5); g.beginPath(); g.roundRect(x - w / 2 + o, y - h / 2 + o, w - 2 * o, h - 2 * o, 40); g.stroke(); } };
const bars = (g, x, by, vals, cols, labels, k) => vals.forEach((v, i) => { const h = v * clamp(k * 1.4 - i * 0.3); box(g, x + i * 200 - 70, by - h, 140, h, 10, cols[i]); hand(g, labels[i], x + i * 200, by + 50, { size: 40 }); });

// ---------- CH3 BIGGER CAN MEAN STRONGER ----------
S('d01', 'paper', (g, t) => chCard(g, t, 3, 'BIGGER CAN MEAN\nSTRONGER', (g) => { hook(g, -40, -200, 0.9, BLUE); bag(g, 30, 60, 0.6); }), [1, 1.04, 0, -10]);

S('d02', 'workshop', (g, t, info) => {
  toon(g, { x: 520, y: GY(), t, look: 0.8, expr: 'flat', hands: { front: [120, -320] } });
  bubble(g, 860, 300, 360, 200, popAt(t, 0.3)); if (popAt(t, 0.3) > 0) { bracketL(g, 840, 300, 0.5, BLUE, 0.6); hand(g, 'WEAK?', 900, 380, { size: 40 }); }
  const k = pw(info, 'other', 3.8, t); if (k > 0) { popDraw(g, 1380, 560, k, (g) => bracketL(g, 0, 0, 1.0, BLUE, 0)); lot(g, 'star', 1600, 300, 160, t - wt(info, 'other', 3.8)); }
}, [1, 1.05, 0, -15]);

S('d03', 'paper', (g, t, info) => {
  box(g, 660, 300, 600, 480, 40, '#e9eef6'); for (let i = 0; i < 9; i++) line(g, [[700 + i * 60, 360], [700 + i * 60 + 120, 720]], 4, '#c3cad8');
  ringTop(g, 960, 540, 600, 480, 26, 2, BLUE);
  pill(g, 'WALLS = MOST OF THE STRENGTH', 960, 880, pw(info, 'walls', 1.4, t), { size: 48, bg: YEL }); arrow(g, 1420, 300, 1265, 400, pw(info, 'walls', 1.4, t), RED, 6);
}, [1, 1.05, 0, 0]);

S('d04', 'paper', (g, t, info) => {
  screen(g, 960, 470, 760, 260, [{ t: 'WALL LOOPS', col: '#c3cad8' }, { t: '2', size: 110, col: YEL }], '#262b40', popAt(t, 0.2));
  pill(g, 'BAMBU STUDIO · ORCA · PRUSASLICER', 960, 800, popAt(t, 0.8), { size: 44, bg: CREAM });
  pill(g, 'A NUMBER OF LINES', 960, 920, pw(info, 'number', 3.4, t), { size: 44, bg: YEL });
}, [1, 1.05, 0, 0]);

S('d05', 'paper', (g, t, info) => {
  wallXS(g, 700, 760, 2, 0.45 * PX * 0.8, 0.2 * PX * 0.8, 4, GRN, ease.out(prog(t, 0.2, 1.4)));
  pill(g, '0.4 × 2 WALLS', 920, 300, popAt(t, 0.2), { size: 50, bg: GRN }); pill(g, '≈ 0.9 mm', 920, 860, pw(info, 'nine', 2.6, t), { size: 56, bg: YEL });
}, [1, 1.05, 0, 0]);

S('d06', 'paper', (g, t, info) => {
  wallXS(g, 340, 760, 2, 0.45 * PX * 0.8, 0.2 * PX * 0.8, 4, GRN, 1); hand(g, '≈ 0.9 mm', 560, 860, { size: 48 });
  wallXS(g, 1040, 760, 2, 0.65 * PX * 0.8, 0.3 * PX * 0.8, 3, BLUE, ease.out(prog(t, 0.2, 1.2))); pill(g, '≈ 1.3 mm', 1340, 860, pw(info, 'three', 2.2, t), { size: 56, bg: YEL });
}, [1, 1.05, 0, 0]);

S('d07', 'paper', (g, t, info) => {
  screen(g, 560, 440, 500, 220, [{ t: 'WALL LOOPS: 2', col: '#c3cad8' }, { t: 'NO CHANGE', col: GRN }]);
  pill(g, '~45% MORE FILAMENT IN THE WALLS', 1100, 760, pw(info, 'half', 2.4, t), { size: 50, bg: YEL });
  lot(g, 'up', 1460, 430, 220, t - wt(info, 'half', 2.4));
}, [1, 1.05, 0, 0]);

S('d08', 'paper', (g, t, info) => {
  pill(g, 'CNC KITCHEN TEST', 960, 180, popAt(t, 0.2), { size: 56, bg: CREAM });
  hook(g, 640, 360, 1.0, GRN, 0.1); bag(g, 700, 620, 0.7, '?'); hook(g, 1260, 360, 1.0, BLUE, 0); bag(g, 1320, 620, 0.9, 'MORE');
  pill(g, 'SAME WALL COUNT', 960, 960, pw(info, 'force', 3.0, t), { size: 44, bg: YEL });
}, [1, 1.05, 0, 0]);

S('d09', 'paper', (g, t, info) => {
  wallXS(g, 460, 760, 1, 360, 70, 5, GRN); wallXS(g, 1100, 760, 1, 360, 100, 4, BLUE);
  hand(g, '=', 960, 560, { size: 160, alpha: popAt(t, 0.4) }); pill(g, 'LAYER BOND: NO BETTER', 960, 880, popAt(t, 0.6), { size: 50, bg: '#ffb8a8' });
}, [1, 1.05, 0, 0]);

S('d10', 'paper', (g, t) => {
  wallXS(g, 600, 800, 2, 0.65 * PX * 0.9, 0.3 * PX * 0.9, 3, BLUE, ease.out(prog(t, 0.1, 1.2)));
  pill(g, 'JUST MORE FILAMENT', 960, 260, popAt(t, 0.6), { size: 60, bg: YEL });
}, [1, 1.05, 0, 0]);

S('d11', 'paper', (g, t, info) => {
  wallXS(g, 300, 760, 3, 0.45 * PX * 0.8, 0.2 * PX * 0.8, 4, GRN, 1); hand(g, '0.4 · 3 walls ≈ 1.3', 620, 860, { size: 44 });
  hand(g, '≈', 960, 620, { size: 150, alpha: popAt(t, 0.6) });
  wallXS(g, 1080, 760, 2, 0.65 * PX * 0.8, 0.3 * PX * 0.8, 3, BLUE, 1); hand(g, '0.6 · 2 walls ≈ 1.3', 1380, 860, { size: 44 });
  pill(g, 'SAME THICKNESS ≈ SAME STRENGTH', 960, 220, pw(info, 'disappears', 2.8, t), { size: 50, bg: YEL });
}, [1, 1.05, 0, 0]);

S('d12', 'paper', (g, t, info) => {
  hook(g, 600, 380, 0.9, GRN); bag(g, 660, 620, 0.7, 'OK'); lot(g, 'check', 600, 230, 140, t - 0.6);
  hook(g, 1300, 380, 0.9, BLUE); bag(g, 1360, 620, 0.7, 'OK'); lot(g, 'check', 1300, 230, 140, t - 0.9);
  pill(g, '0.6 GETS THERE FASTER', 1300, 930, pw(info, 'faster', 4.0, t), { size: 46, bg: '#b6ecb0' }); lot(g, 'clock', 1640, 760, 150, t - wt(info, 'faster', 4.0));
}, [1, 1.05, 0, 0]);

S('d13', 'paper', (g, t, info) => {
  nz(g, 480, 520, 1.2, 0.4, BRASS, { label: '0.4' });
  const k = ease.inOut(prog(t, wt(info, 'width', 3.2) - 0.2, wt(info, 'width', 3.2) + 1.0));
  screen(g, 1200, 420, 640, 220, [{ t: 'LINE WIDTH', col: '#c3cad8' }, { t: k > 0.5 ? '0.60 mm' : '0.42 mm', size: 90, col: YEL }]);
  pill(g, 'FAKE A BIGGER NOZZLE', 1200, 760, pw(info, 'fake', 1.0, t), { size: 50, bg: YEL }); lot(g, 'bulb', 1560, 230, 150, t - wt(info, 'fake', 1.0));
}, [1, 1.05, 0, 0]);

S('d14', 'paper', (g, t, info) => {
  popDraw(g, 480, 560, pw(info, 'shelf', 0.6, t), (g) => bracketL(g, 0, 0, 1.0, BLUE, 0));
  popDraw(g, 960, 760, pw(info, 'tool', 1.6, t), (g) => toolCase(g, 0, 0, 1.2, ORG));
  popDraw(g, 1420, 380, pw(info, 'weight', 3.0, t), (g) => { hook(g, 0, 0, 0.8, BLUE); bag(g, 50, 220, 0.6); });
  nz(g, 960, 300, 0.8, 0.6, BRASS, { label: '0.6', la: pw(info, 'friend', 5.2, t) }); lot(g, 'heart', 1140, 230, 140, t - wt(info, 'friend', 5.2));
}, [1, 1.05, 0, -10]);

// ---------- CH4 THE TRADEOFF (placeholder: the final video swaps in the Manim chalkboard clip here) ----------
S('e01', 'paper', (g, t) => {
  box(g, 0, 0, E.W, E.H, 0, '#26402f'); hand(g, 'THE TRADEOFF: MORE FILAMENT', 960, 480, { size: 90, color: '#f2efe6' }); hand(g, '(chalkboard segment)', 960, 600, { size: 50, color: '#a8e6a1' });
}, [1, 1, 0, 0]);

// ---------- CH5 WHERE BIG NOZZLES STRUGGLE ----------
S('f01', 'paper', (g, t) => chCard(g, t, 5, 'WHERE BIG\nNOZZLES STRUGGLE', (g) => { nz(g, 0, -40, 0.8, 0.8, BRASS); g.save(); g.filter = 'blur(5px)'; hand(g, 'ABC', 0, 120, { size: 110 }); g.restore(); }), [1, 1.04, 0, -10]);

S('f02', 'paper', (g, t) => { popDraw(g, 960, 700, popAt(t, 0.1), (g) => marker(g, 0, 0, 1.3, Math.sin(t * 2) * 0.1)); pill(g, 'REMEMBER THE MARKER?', 960, 860, popAt(t, 0.4), { size: 50, bg: YEL }); }, [1, 1.05, 0, 0]);

S('f03', 'paper', (g, t, info) => {
  g.lineJoin = 'miter'; g.strokeStyle = GRN; g.lineWidth = 14; g.strokeRect(400, 340, 380, 380); hand(g, 'THIN LINE', 590, 800, { size: 44 });
  g.lineJoin = 'round'; g.strokeStyle = BLUE; g.lineWidth = 70; g.beginPath(); g.roundRect(1140, 340, 380, 380, 60); g.stroke(); hand(g, 'FAT LINE', 1330, 800, { size: 44 });
  pill(g, 'ROUNDER CORNERS', 960, 200, pw(info, 'rounder', 3.4, t), { size: 50, bg: YEL });
}, [1, 1.05, 0, 0]);

S('f04', 'paper', (g, t) => { blurText(g, 'Hello', 560, 560, 150, 0); hand(g, '0.4', 560, 760, { size: 50 }); blurText(g, 'Hello', 1360, 560, 150, 10 * inAt(t, 0.3, 1.0)); hand(g, '0.8', 1360, 760, { size: 50 }); }, [1, 1.05, 0, 0]);

S('f05', 'paper', (g, t) => {
  box(g, 360, 380, 1200, 320, 20, BLUE); const k = ease.inOut(prog(t, 0.3, 1.8));
  [40, 30, 20].forEach((r, i) => blob(g, 620 + i * 340, 540, Math.max(0, r * (1 - k * (0.4 + i * 0.3))), Math.max(0, r * (1 - k * (0.4 + i * 0.3))), '#f3ead8'));
  pill(g, 'TINY HOLES SHRINK', 960, 820, popAt(t, 0.6), { size: 50, bg: YEL });
}, [1, 1.05, 0, 0]);

S('f06', 'paper', (g, t) => { box(g, 500, 400, 920, 60, 10, BLUE); box(g, 940, 460, 22, 300, 6, BLUE); box(g, 500, 760, 920, 60, 10, BLUE); arrow(g, 1200, 600, 975, 600, popAt(t, 0.3), RED, 6); pill(g, 'REALLY THIN WALL', 1360, 520, popAt(t, 0.5), { size: 46, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);

S('f07', 'paper', (g, t, info) => {
  box(g, 300, 380, 520, 360, 16, '#e9eef6'); box(g, 545, 420, 30, 280, 15, GRN); hand(g, 'A BIT TOO THIN: SKINNY LINE', 560, 800, { size: 36 }); check(g, 720, 330, 1.2, popAt(t, 0.8));
  const k = pw(info, 'way', 4.2, t); box(g, 1100, 380, 520, 360, 16, '#e9eef6'); g.setLineDash([12, 10]); g.strokeStyle = RED; g.lineWidth = 4; g.strokeRect(1355, 420, 10, 280); g.setLineDash([]);
  if (k <= 0) box(g, 1355, 420, 10, 280, 4, BLUE); hand(g, 'WAY TOO THIN: LEFT OUT', 1360, 800, { size: 36, alpha: k });
  lot(g, 'warn', 1560, 330, 140, t - wt(info, 'way', 4.2));
}, [1, 1.05, 0, 0]);

S('f08', 'paper', (g, t) => {
  box(g, 560, 360, 800, 90, 12, BLUE); box(g, 560, 450, 120, 380, 8, BLUE);
  for (let i = 0; i < 9; i++) box(g, 720 + i * 70, 460, 26, 370, 6, '#e2d6bd'); pill(g, 'SUPPORTS', 1040, 920, popAt(t, 0.3), { size: 50, bg: CREAM });
}, [1, 1.05, 0, 0]);

S('f09', 'workshop', (g, t, info) => {
  const tug = Math.sin(t * 7) * 0.5 + 0.5; toon(g, { x: 760, y: GY(), t, look: 0.9, expr: 'o', surprise: 0.4, hands: { front: [lerp(200, 230, tug), -300], back: [lerp(180, 210, tug), -280] } });
  box(g, 1000, 520, 360, 70, 10, BLUE); for (let i = 0; i < 5; i++) box(g, 1020 + i * 70, 590, 26, 110, 6, '#e2d6bd');
  pill(g, 'BIG NOZZLE SUPPORTS GRAB HARDER', 960, 180, pw(info, 'grab', 1.6, t), { size: 46, bg: YEL }); lot(g, 'cross', 1490, 400, 200, t - wt(info, 'pain', 3.8));
}, [1, 1.05, 0, -10]);

S('f10', 'paper', (g, t) => {
  for (let i = 0; i < 9; i++) { const w = 420 * Math.cos(i / 9 * 1.3); box(g, 960 - w / 2, 860 - (i + 1) * 64, w, 64, 26, i % 2 ? shade(BLUE, -0.1) : BLUE); }
  magnifier(g, 1240, 560, 150 * popAt(t, 0.4) + 1, null); pill(g, 'TALLER LAYERS SHOW', 960, 180, popAt(t, 0.6), { size: 50, bg: YEL });
}, [1, 1.05, 0, 0]);

S('f11', 'paper', (g, t, info) => {
  nz(g, 560, 480, 1.2, 0.6, BRASS, { label: '0.6' }); pill(g, 'THIN LAYERS', 560, 760, popAt(t, 0.3), { size: 46, bg: CREAM });
  lot(g, 'clock', 1160, 420, 220, t - wt(info, 'speed', 2.2)); pill(g, 'SLOWER', 1160, 680, pw(info, 'speed', 2.2, t), { size: 50, bg: '#ffb8a8' });
  pill(g, 'OFTEN LOOKS WORSE (CNC KITCHEN)', 1220, 860, pw(info, 'worse', 6.0, t), { size: 42, bg: YEL });
}, [1, 1.05, 0, 0]);

S('f12', 'paper', (g, t, info) => {
  popDraw(g, 560, 820, popAt(t, 0.2), (g) => bin(g, 0, 0, 1.2, BLUE)); lot(g, 'check', 560, 330, 200, t - wt(info, 'bin', 1.8));
  mini(g, 1360, 860, 1.4, 0.8); lot(g, 'cross', 1360, 520, 300, t - wt(info, 'face', 4.4));
}, [1, 1.05, 0, 0]);

S('f13', 'paper', (g, t, info) => {
  nz(g, 640, 560, 1.4, 0.4, BRASS, { wear: 0.5 + 0.3 * Math.sin(t) });
  pill(g, 'COMING UP: THE NOZZLE-EATERS', 1200, 420, popAt(t, 0.5), { size: 48, bg: YEL }); lot(g, 'warn', 1260, 680, 200, t - wt(info, 'rule', 4.0));
}, [1, 1.05, 0, 0]);
