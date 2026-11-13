// 01 — hook, setup, ch1 what a nozzle does, ch2 the math (a01–c12)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { spool, printer, gear, check, cross, arrow, bubble, thermo } from '../props.js';
import { magnifier, speedo, stopwatch } from '../fails.js';
import { pw, pb, priceTag, clock } from '../food.js';
import { planter, proto, tub } from '../icons.js';
import { S } from '../lib.js';
import { BRASS, HSTEEL, SSTEEL, RED, YEL, GRN, BLUE, ORG, CREAM, SLATE, PURP, SIZES, popAt, inAt, popDraw, sc, poly, nz, hotend, marker, pencil, lineXS, wallXS, poster, rice, noodle, slicerCard, chCard, nozzleRow, blurText, screen, bin } from '../noz.js';

const Q = (g, x, y, s = 1, a = 1) => { if (a > 0) hand(g, '?', x, y, { size: 220 * s, color: YEL, shadow: INK, alpha: clamp(a) }); };
const PX = 600; // px per mm for cross-sections

// ---------- HOOK ----------
S('a01', 'workshop', (g, t) => {
  printer(g, 1300, 620, 0.95, { t, slow: true });
  toon(g, { x: 560, y: GY(), t, look: 0.8, expr: 'smile', hands: { front: [120, -330] } });
  const k = popAt(t, 1.0); if (k > 0) { arrow(g, 860, 420, 1260, 340, k, RED); pill(g, 'ONE NOZZLE', 860, 470, k, { size: 50, bg: YEL }); }
}, [1, 1.06, 0, -20]);

S('a02', 'paper', (g, t, info) => {
  nz(g, 760, 760, 2.4, 0.4, SSTEEL);
  const k = pw(info, 'four', 2.2, t);
  for (let i = 0; i < 4; i++) { const p = clamp(k * 4 - i); if (p > 0) box(g, 1180, 560 - i * 26 - (1 - p) * 120, 420, 18, 3, i % 2 ? '#ffffff' : '#f2f4f8'); }
  if (k > 0.9) { line(g, [[1640, 480], [1640, 580]], 4, INK); pill(g, '4 SHEETS ≈ 0.4 mm', 1390, 700, inAt(t, wt(info, 'four', 2.2) + 0.5), { size: 46, bg: YEL }); arrow(g, 1160, 520, 860, 740, inAt(t, wt(info, 'four', 2.2) + 0.8), RED, 6); }
}, [1, 1.06, 0, 0]);

S('a03', 'paper', (g, t, info) => {
  nz(g, 520, 600, 1.4, 0.6, BRASS, { label: '0.6' });
  const k = ease.inOut(prog(t, 0.6, 3.4)); planter(g, 1150, 860, 1.6 * Math.max(0.05, k), BLUE);
  lot(g, 'clock', 1550, 360, 230, t - 1.0);
  pill(g, 'HOURS SOONER', 1150, 950, pw(info, 'hours', 2.6, t), { size: 54, bg: '#b6ecb0' });
}, [1, 1.05, 0, -10]);

S('a04', 'paper', (g, t, info) => {
  nz(g, 480, 560, 1.4, 0.2, SSTEEL, { label: '0.2' });
  hand(g, 'so tiny!', 1100, 560, { size: 22 });
  magnifier(g, 1100, 540, 220 * popAt(t, 1.2) + 1, (g) => hand(g, 'so tiny!', 1100, 560, { size: 110 }));
  toon(g, { x: 1600, y: GY(), s: 0.8, t, look: -0.7, dir: -1, expr: 'flat' });
}, [1, 1.05, 0, 0]);

// ---------- SETUP ----------
S('a05', 'paper', (g, t, info) => {
  nozzleRow(g, 560, 1.0, t);
  const k = pw(info, 'four', 1.4, t); if (k > 0) { g.strokeStyle = RED; g.lineWidth = 8; g.beginPath(); g.ellipse(800, 500, 150 * k, 230 * k, 0, 0, 7); g.stroke(); pill(g, 'THE DEFAULT', 800, 860, k, { size: 54, bg: YEL }); }
}, [1, 1.05, 0, 0]);

S('a06', 'workshop', (g, t) => {
  printer(g, 1300, 620, 0.95, { t });
  toon(g, { x: 560, y: GY(), t, look: 0.8, expr: 'smile' });
  pill(g, 'FINE FOR A LOT OF THINGS', 960, 160, popAt(t, 0.8), { size: 50, bg: CREAM });
  lot(g, 'check', 1640, 160, 170, t - 1.2);
}, [1, 1.05, 0, -15]);

S('a07', 'paper', (g, t) => {
  popDraw(g, 760, 640, popAt(t, 0.1), (g) => nz(g, 0, 0, 1.8, 0.4, BRASS));
  if (popAt(t, 0.8) > 0) priceTag(g, 1180, 420, 'CHEAP', popAt(t, 0.8));
  pill(g, 'ONE OF THE CHEAPEST PARTS', 960, 900, popAt(t, 1.2), { size: 50, bg: YEL });
}, [1, 1.05, 0, 0]);

S('a08', 'paper', (g, t, info) => {
  hotend(g, 700, 820, 1.0, 0.4, HSTEEL);
  const k = pw(info, 'whole', 2.4, t); if (k > 0) { g.setLineDash([18, 14]); g.strokeStyle = RED; g.lineWidth = 6; g.strokeRect(560, 280, 280, 590); g.setLineDash([]); pill(g, 'THE WHOLE HOT END', 700, 210, k, { size: 46, bg: YEL }); }
  pill(g, 'BAMBU LAB', 1300, 360, popAt(t, 0.4), { size: 54, bg: CREAM });
  pill(g, 'STILL A CHEAP UPGRADE', 1300, 560, pw(info, 'cheaper', 4.5, t), { size: 50, bg: '#b6ecb0' });
  lot(g, 'coin', 1300, 770, 200, t - wt(info, 'cheaper', 4.5));
}, [1, 1.05, 0, -10]);

S('a09', 'paper', (g, t, info) => {
  nz(g, 960, 520, 1.3, 0.4, BRASS);
  pill(g, 'SPEED', 480, 780, pw(info, 'speed', 0.8, t), { size: 70, bg: BLUE });
  pill(g, 'STRENGTH', 960, 780, pw(info, 'strength', 1.3, t), { size: 70, bg: ORG });
  pill(g, 'DETAIL', 1440, 780, pw(info, 'detail', 1.9, t), { size: 70, bg: PURP });
}, [1, 1.05, 0, 0]);

S('a10', 'paper', (g, t, info) => {
  lineXS(g, 640, 560, 0.45 * PX * 0.7, 0.2 * PX * 0.7, GRN, { a: popAt(t, 0.3) });
  lineXS(g, 1260, 560, 0.65 * PX * 0.7, 0.3 * PX * 0.7, BLUE, { a: popAt(t, 1.0) });
  pill(g, 'THE SIMPLE MATH', 960, 860, pw(info, 'math', 3.5, t), { size: 56, bg: YEL });
}, [1, 1.05, 0, 0]);

S('a11', 'paper', (g, t, info) => {
  nz(g, 520, 460, 1.0, 0.8, BRASS, { label: '0.8' }); blurText(g, 'ABC', 520, 760, 130, 6 * inAt(t, 0.5));
  const k = pw(info, 'tiny', 2.6, t); popDraw(g, 1360, 460, k, (g) => nz(g, 0, 0, 1.0, 0.2, SSTEEL, { label: '0.2' }));
  lot(g, 'clock', 1360, 760, 190, t - wt(info, 'wait', 3.8));
}, [1, 1.05, 0, 0]);

S('a12', 'workshop', (g, t) => {
  toon(g, { x: 760, y: GY(), t, look: 0.9, expr: 'flat', hands: { front: [60, -360] } });
  bubble(g, 1180, 330, 360, 220, popAt(t, 0.4)); Q(g, 1180, 400, 0.6, popAt(t, 0.6));
}, [1, 1.06, 0, -20]);

S('a13', 'paper', (g, t, info) => {
  ['0.6', '0.8'].forEach((m, i) => popDraw(g, 1180 + i * 360, 520, popAt(t, 0.1 + i * 0.15), (g) => nz(g, 0, 0, 1.0, +m, BRASS, { label: m })));
  pill(g, 'FASTER', 1360, 820, pw(info, 'faster', 1.2, t), { size: 48, bg: BLUE }); pill(g, 'STRONGER', 1360, 920, pw(info, 'stronger', 1.8, t), { size: 48, bg: ORG });
  nz(g, 560, 520, 1.2, 0.4, BRASS, { label: '0.4' }); Q(g, 560, 260, 0.7, pw(info, 'still', 3.2, t));
}, [1, 1.05, 0, 0]);

S('a14', 'paper', (g, t) => {
  Q(g, 960, 560, 1.2, popAt(t, 0.1)); pill(g, 'ANSWER AT THE END', 960, 860, popAt(t, 0.5), { size: 56, bg: YEL });
  lot(g, 'star', 1340, 360, 170, t - 0.6);
}, [1, 1.05, 0, 0]);

// ---------- CH1 WHAT A NOZZLE ACTUALLY DOES ----------
S('b01', 'paper', (g, t) => chCard(g, t, 1, 'WHAT A NOZZLE\nACTUALLY DOES', (g, t) => { marker(g, -110, 120, 0.9, -0.3); pencil(g, 120, 140, 0.9, 0.25); }), [1, 1.04, 0, -10]);

S('b02', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.3, 2.4)); poster(g, 620, 500, 640, 460, k, BLUE);
  marker(g, lerp(320, 900, (k * 6) % 1), 300 + Math.floor(k * 6) * 76, 0.7, -0.4);
  const r = pw(info, 'rice', 3.4, t); if (r > 0) { rice(g, 1440, 520, 1.6 * r); cross(g, 1440, 520, 120, pw(info, 'rice', 3.4, t, 0.5)); }
}, [1, 1.05, 0, 0]);

S('b03', 'paper', (g, t) => {
  rice(g, 640, 520, 2.0, 'name', inAt(t, 0.8)); pencil(g, 700 + Math.sin(t * 6) * 20, 500, 0.8, 0.3);
  const k = clamp(t / 30); poster(g, 1360, 520, 520, 380, k, '#c9a24a'); pencil(g, 1120 + (t * 90) % 480, 370, 0.6, 0.3);
  lot(g, 'clock', 1360, 860, 160, t - 1.4);
}, [1, 1.05, 0, 0]);

S('b04', 'paper', (g, t) => {
  marker(g, 560, 520, 0.9, -0.2); hand(g, '=', 760, 470, { size: 120 }); popDraw(g, 960, 520, popAt(t, 0.4), (g) => nz(g, 0, 0, 1.0, 0.8, BRASS, { label: '0.8' }));
  pencil(g, 1260, 520, 0.9, 0.2); hand(g, '=', 1440, 470, { size: 120 }); popDraw(g, 1620, 520, popAt(t, 0.8), (g) => nz(g, 0, 0, 1.0, 0.2, SSTEEL, { label: '0.2' }));
}, [1, 1.05, 0, 0]);

S('b05', 'paper', (g, t) => {
  const k = ease.inOut(prog(t, 0.2, 2.6)); nz(g, lerp(500, 1400, k), 560, 1.6, 0.4, BRASS);
  box(g, 360, 600, 1200, 40, 10, '#3a4166'); noodle(g, 500, 1400, 580, 0.42 * 90, GRN, k);
  pill(g, 'HOLE SIZE = LINE WIDTH', 960, 820, popAt(t, 1.2), { size: 52, bg: YEL });
}, [1, 1.05, 0, -10]);

S('b06', 'paper', (g, t, info) => {
  nz(g, 600, 520, 1.6, 0.4, BRASS, { label: '0.4' });
  lineXS(g, 1260, 520, 0.42 * PX, 0.2 * PX, GRN, { a: popAt(t, 0.5), dims: ['0.40–0.45 mm', ''] });
  pill(g, 'A LITTLE WIDER THAN THE HOLE', 960, 900, pw(info, 'wider', 1.6, t), { size: 48, bg: CREAM });
}, [1, 1.05, 0, 0]);

S('b07', 'paper', (g, t, info) => {
  pill(g, 'LINE WIDTH', 640, 420, popAt(t, 0.2), { size: 64, bg: GRN });
  hand(g, '≠', 960, 440, { size: 160, alpha: popAt(t, 1.0) });
  pill(g, 'LAYER HEIGHT', 1280, 420, pw(info, 'layer', 2.0, t), { size: 64, bg: BLUE });
  toon(g, { x: 960, y: GY(), s: 0.7, t, look: 0.3, expr: 'o', surprise: 0.4 });
}, [1, 1.05, 0, 0]);

S('b08', 'paper', (g, t) => {
  const k = ease.out(prog(t, 0.2, 1.5)); for (let i = 0; i < 5; i++) if (k * 5 > i) lineXS(g, 960, 760 - i * 110, 0.45 * PX, 0.2 * PX * 0.9, i % 2 ? shade(GRN, -0.1) : GRN);
  line(g, [[1180, 650], [1180, 760]], 6, RED); pill(g, 'HOW TALL', 1360, 700, popAt(t, 1.2), { size: 50, bg: '#ffb8a8' });
  pill(g, 'A SEPARATE DIAL', 960, 180, popAt(t, 1.8), { size: 50, bg: CREAM });
}, [1, 1.05, 0, 0]);

S('b09', 'paper', (g, t, info) => {
  nz(g, 520, 520, 1.5, 0.4, BRASS, { label: '0.4' });
  lineXS(g, 1200, 520, 0.42 * PX, 0.3 * PX, GRN, { a: popAt(t, 0.6), dims: ['', '≈ 0.3 mm'] });
  pill(g, 'MAX ≈ 3/4 OF THE NOZZLE', 1160, 860, pw(info, 'quarters', 2.6, t), { size: 50, bg: YEL });
}, [1, 1.05, 0, 0]);

S('b10', 'paper', (g, t) => {
  lineXS(g, 960, 540, 0.45 * PX * 1.3, 0.2 * PX * 1.3, GRN, { dims: ['WIDTH = NOZZLE', 'HEIGHT = LAYER'] });
}, [1, 1.06, 0, 0]);

S('b11', 'paper', (g, t) => {
  gear(g, 640, 520, 170, GRN, t * 0.3, 14); pill(g, 'THIN LINES: SHARP', 640, 820, popAt(t, 0.3), { size: 44, bg: CREAM });
  g.save(); g.filter = 'blur(6px)'; gear(g, 1280, 520, 170, BLUE, t * 0.3, 14); g.restore(); pill(g, 'WIDE LINES: SOFT', 1280, 820, popAt(t, 0.7), { size: 44, bg: CREAM });
  arrow(g, 820, 300, 1100, 300, popAt(t, 1.2), INK, 6); hand(g, 'SIDE TO SIDE', 960, 220, { size: 46, alpha: popAt(t, 1.2) });
}, [1, 1.05, 0, 0]);

S('b12', 'paper', (g, t) => {
  for (let i = 0; i < 6; i++) { const w = 380 * Math.cos(i / 6 * 1.4); box(g, 640 - w / 2, 800 - (i + 1) * 70, w, 70, 10, i % 2 ? shade(BLUE, -0.1) : BLUE); }
  for (let i = 0; i < 18; i++) { const w = 380 * Math.cos(i / 18 * 1.4); box(g, 1280 - w / 2, 800 - (i + 1) * 23.3, w, 23.3, 6, i % 2 ? shade(GRN, -0.1) : GRN); }
  pill(g, 'THICK LAYERS', 640, 880, popAt(t, 0.3), { size: 44, bg: CREAM }); pill(g, 'THIN LAYERS', 1280, 880, popAt(t, 0.6), { size: 44, bg: CREAM });
}, [1, 1.05, 0, 0]);

S('b13', 'paper', (g, t) => {
  pill(g, 'WIDTH', 960, 520, popAt(t, 0.2), { size: 110, bg: GRN }); lot(g, 'star', 1290, 420, 170, t - 0.6);
  pill(g, 'NEXT: ALL ABOUT WIDTH', 960, 820, popAt(t, 1.0), { size: 46, bg: CREAM });
}, [1, 1.05, 0, 0]);

// ---------- CH2 THE MATH OF GOING BIGGER ----------
S('c01', 'paper', (g, t) => chCard(g, t, 2, 'THE MATH OF\nGOING BIGGER', (g) => { lineXS(g, -120, 0, 140, 64, GRN); lineXS(g, 120, -10, 200, 92, BLUE); }), [1, 1.04, 0, -10]);

S('c02', 'paper', (g, t) => {
  const k = ease.inOut(prog(t, 0.2, 1.4)); noodle(g, 300, 1620, 520, 80, GRN, 1); line(g, [[960, 400], [960, 400 + 260 * k]], 10, RED);
  if (k > 0.9) pill(g, 'SLICE IT', 960, 340, popAt(t, 1.4), { size: 46, bg: YEL });
  if (t > 2.0) lineXS(g, 960, 800, 0.45 * PX * 0.8, 0.2 * PX * 0.8, GRN, { a: popAt(t, 2.0) });
}, [1, 1.05, 0, 0]);

S('c03', 'paper', (g, t, info) => {
  nz(g, 520, 520, 1.3, 0.4, BRASS, { label: '0.4' });
  lineXS(g, 1200, 560, 0.45 * PX, 0.2 * PX, GRN, { a: popAt(t, 0.6), dims: ['0.45 mm', '0.2 mm'] });
}, [1, 1.05, 0, 0]);

S('c04', 'paper', (g, t) => {
  const k = ease.inOut(prog(t, 0.2, 1.0)); nz(g, 960, lerp(520, -200, k), 1.4, 0.4, BRASS); nz(g, 960, lerp(1300, 560, k), 1.4, 0.6, BRASS, { label: k > 0.9 ? '0.6' : null });
  pill(g, '0.3 mm LAYERS', 960, 900, popAt(t, 1.4), { size: 50, bg: BLUE });
}, [1, 1.05, 0, 0]);

S('c05', 'paper', (g, t) => {
  lineXS(g, 560, 560, 0.45 * PX, 0.2 * PX, GRN, { dims: ['0.45', '0.2'] });
  lineXS(g, 1260, 560, 0.65 * PX, 0.3 * PX, BLUE, { a: popAt(t, 0.3), dims: ['0.65 mm', '0.3 mm'] });
}, [1, 1.05, 0, 0]);

S('c06', 'paper', (g, t, info) => {
  lineXS(g, 560, 560, 0.45 * PX, 0.2 * PX, GRN); lineXS(g, 1260, 560, 0.65 * PX, 0.3 * PX, BLUE);
  hand(g, '0.09', 560, 800, { size: 60, alpha: popAt(t, 0.8) }); hand(g, '0.195', 1260, 800, { size: 60, alpha: popAt(t, 1.2) });
  pill(g, '× 2.2', 960, 300, pw(info, 'twice', 2.2, t), { size: 90, bg: YEL }); lot(g, 'up', 1220, 280, 170, t - wt(info, 'twice', 2.2));
}, [1, 1.05, 0, 0]);

S('c07', 'paper', (g, t) => {
  wallXS(g, 360, 820, 1, 400, 30, 16, GRN, 1); hand(g, '16 PASSES', 560, 900, { size: 48 });
  wallXS(g, 1160, 820, 1, 400, 60, 8, BLUE, popAt(t, 0.4)); hand(g, '8 PASSES', 1360, 900, { size: 48, alpha: popAt(t, 0.8) });
  pill(g, 'FEWER PASSES', 960, 200, popAt(t, 1.6), { size: 56, bg: YEL });
}, [1, 1.05, 0, 0]);

S('c08', 'paper', (g, t, info) => {
  hotend(g, 640, 820, 1.0, 0.6, BRASS, { glow: 0.5 + 0.5 * Math.sin(t * 5) });
  const k = ease.inOut(prog(t, 1.4, 3.0)); speedo(g, 1300, 560, 210, lerp(0.3, 0.97, k));
  pill(g, 'MELTING LIMIT', 1300, 860, pw(info, 'melt', 2.0, t), { size: 50, bg: '#ffb8a8' }); lot(g, 'warn', 1560, 330, 160, t - 2.4);
}, [1, 1.05, 0, -10]);

S('c09', 'paper', (g, t, info) => {
  speedo(g, 560, 560, 210, 0.97 + Math.sin(t * 20) * 0.01);
  nz(g, 1260, 460, 1.0, 0.6, BRASS, { label: '0.6' }); hand(g, '2× SPEED?', 1260, 700, { size: 70, alpha: popAt(t, 1.4) });
  lot(g, 'cross', 1260, 680, 300, t - wt(info, 'double', 3.6));
}, [1, 1.05, 0, 0]);

S('c10', 'paper', (g, t, info) => {
  printer(g, 640, 840, 0.75, { t, slow: true }); hand(g, 'OLDER / SLOWER', 640, 920, { size: 44, alpha: popAt(t, 0.3) });
  stopwatch(g, 1320, 540, 170, ease.inOut(prog(t, 0.6, 2.4)) * 0.5);
  pill(g, 'UP TO ~HALF THE TIME', 1320, 820, pw(info, 'half', 2.0, t), { size: 50, bg: '#b6ecb0' });
}, [1, 1.05, 0, 0]);

S('c11', 'paper', (g, t, info) => {
  printer(g, 480, 840, 0.7, { t }); pill(g, 'FAST PRINTER: SMALLER GAIN', 480, 220, popAt(t, 0.3), { size: 40, bg: CREAM });
  popDraw(g, 1000, 840, pw(info, 'bins', 2.4, t), (g) => bin(g, 0, 0, 0.9, BLUE));
  popDraw(g, 1350, 840, pw(info, 'brackets', 2.8, t), (g) => proto(g, 0, 0, 1.1, ORG));
  popDraw(g, 1680, 840, pw(info, 'planters', 3.4, t), (g) => planter(g, 0, 0, 1.3, GRN));
  lot(g, 'clock', 1340, 330, 170, t - wt(info, 'sooner', 4.8));
}, [1, 1.05, 0, -10]);

S('c12', 'paper', (g, t, info) => {
  toon(g, { x: 560, y: GY(), t, look: 0.8, expr: 'smile', hands: { front: [100, -330] } });
  stopwatch(g, 1160, 460, 150, clamp(t / 2.5)); pill(g, '≈ 30 SECONDS', 1160, 720, popAt(t, 0.8), { size: 50, bg: YEL });
}, [1, 1.05, 0, -10]);

S('c13', 'paper', (g, t, info) => {
  slicerCard(g, 640, 520, 520, '0.4 PROFILE', '?h ??m', 'slice it', GRN, popAt(t, 0.2));
  slicerCard(g, 1280, 520, 520, '0.6 PROFILE', '?h ??m', 'slice it', BLUE, pw(info, 'six', 2.6, t));
  pill(g, 'COMPARE THE TIMES', 960, 860, pw(info, 'compare', 4.6, t), { size: 54, bg: YEL });
}, [1, 1.05, 0, 0]);
