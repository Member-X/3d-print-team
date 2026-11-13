// 03 — chapter 4 PLA Pure, re-hook, chapter 5 layer lines (f01–h14)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon } from '/engine/sketch-kit.js';
import { spool, printer, nozzle, thermo, check, cross, arrow, bubble } from '../props.js';
import { magnifier, sticky, mug, sponge, bubbles, trash } from '../fails.js';
import { S } from '../lib.js';
import { BLUE, STEEL, DARK, RED, YEL, CREAM, SLATE, GRN, ORG, PURP, BRASS, SS, NAT, PINK, PLA, PETG, KC, pw, pb, popAt, inAt, rnd, popDraw, cutter, pcup, scoop, stamp, sheet, corn, cane, toyBlock, babyBowl, wrapper, bleach, grooves, ring, glue, lab, bar, chCard, spoolL, germ, sparkle, clipboard } from '../food.js';

const PUREC = '#bfe6c4';
const pureSpool = (g, x, y, r, t = 0, lab = true) => { spool(g, x, y, r, PUREC, { rot: t * 0.5 }); if (lab) { box(g, x - r * 0.62, y - r * 0.2, r * 1.24, r * 0.4, 12, GRN); hand(g, 'PLA PURE', x, y + r * 0.08, { size: r * 0.24, color: CREAM }); } };
const ING = [(g) => { corn(g, -50, 0, 0.7); cane(g, 50, 0, 0.45); }, (g) => toyBlock(g, 0, 0, 0.9), (g) => babyBowl(g, 0, 0, 0.75), (g) => wrapper(g, 0, 0, 0.75)];
const INGL = ['PLA (CORN + CANE)', 'ACRYLIC (TOYS)', 'PIGMENTS (BABY BOWLS)', 'WAX (PACKAGING)'];

// ---------- chapter 4 ----------
S('f01', 'paper', (g, t) => chCard(g, t, 4, 'BAMBU LAB\nPLA PURE', (g, t) => pureSpool(g, 0, 0, 210, t)), [1, 1.04, 0, -10]);

S('f02', 'paper', (g, t, info) => {
  pureSpool(g, 960, 470, 220, t);
  const f = pb(info, 'food', 1.4, t); popDraw(g, 480, 520, f, (g) => cutter(g, 0, 0, 0.9, PUREC)); pill(g, 'FOOD', 480, 760, f, { size: 48, bg: YEL });
  const k = pb(info, 'kids', 2.4, t); popDraw(g, 1450, 640, k, (g) => toyBlock(g, 0, 0, 1.2, BLUE)); pill(g, 'KIDS', 1450, 760, k, { size: 48, bg: YEL });
}, [1, 1.05, 0, -10]);

S('f03', 'paper', (g, t) => {
  pureSpool(g, 620, 500, 200, t);
  popDraw(g, 1300, 460, popAt(t, 0.2), (g) => { blob(g, 0, 0, 170, 170, YEL); hand(g, '5', 0, 40, { size: 260 }); });
  pill(g, 'INGREDIENTS', 1300, 760, popAt(t, 0.5), { size: 60, bg: CREAM });
}, [1, 1.05, 0, 0]);

S('f04', 'paper', (g, t, info) => {
  const W = [['corn', 1.2], ['acrylic', 3.4], ['pigments', 5.8], ['wax', 7.4]];
  W.forEach(([w, fb], i) => { const a = pb(info, w, fb, t), x = 330 + i * 420; popDraw(g, x, 680, a * 1.5, ING[i]); if (a > 0) pill(g, INGL[i], x, 820, a, { size: 34, bg: CREAM }); });
  pill(g, 'PLA PURE: THE 5 INGREDIENTS', 960, 160, popAt(t, 0.1), { size: 48, bg: YEL });
}, [1, 1.03, 0, -10]);

S('f05', 'paper', (g, t, info) => {
  ING.forEach((fn, i) => { const x = 330 + i * 420; popDraw(g, x, 640, 1.5, fn); check(g, x + 130, 300, 1.2, popAt(t, 0.8 + i * 0.3)); });
  stamp(g, 'EU FOOD CONTACT', 960, 860, pw(info, 'european', 2.6, t), GRN, -0.05, 64);
  pill(g, 'PIGMENTS INCLUDED', 960, 170, pw(info, 'pigments', 1.4, t), { size: 46, bg: '#e6d2f5' });
}, [1, 1.03, 0, -10]);

S('f06', 'paper', (g, t, info) => {
  line(g, [[960, 200], [960, 900]], 5, '#c9cdd8');
  hand(g, 'MOST BRANDS', 480, 220, { size: 70 }); spool(g, 480, 500, 150, PETG); check(g, 480, 760, 1.5, popAt(t, 0.5)); pill(g, 'FINISHED SPOOL TESTED', 480, 880, popAt(t, 0.5), { size: 36, bg: CREAM });
  const p = pw(info, 'ingredient', 3.6, t); hand(g, 'PLA PURE', 1440, 220, { size: 70, alpha: p });
  if (p > 0) { pureSpool(g, 1440, 500, 150, t, false); for (let i = 0; i < 5; i++) check(g, 1240 + i * 100, 760, 0.9, popAt(t, wt(info, 'ingredient', 3.6) + i * 0.18)); pill(g, 'EVERY INGREDIENT TESTED', 1440, 880, p, { size: 36, bg: '#b6ecb0' }); }
}, [1, 1.03, 0, 0]);

S('f07', 'paper', (g, t, info) => {
  popDraw(g, 760, 720, popAt(t, 0.1), (g) => toyBlock(g, 0, 0, 2.4, BLUE));
  stamp(g, 'EU TOY SAFETY', 1320, 480, pw(info, 'toy', 1.6, t), BLUE, 0.08, 66);
}, [1, 1.05, 0, 0]);

S('f08', 'paper', (g, t) => {
  sheet(g, 960, 540, 1.1, 'THE FINE PRINT', [], 1);
  const m = popAt(t, 0.3); if (m > 0) magnifier(g, 1000, 520, 200 * m, (g) => { for (let i = 0; i < 5; i++) line(g, [[820, 440 + i * 40], [1180, 440 + i * 40]], 8, '#b8bfcd'); });
  toon(g, { x: 300, y: GY(), t, look: 0.9, expr: 'flat', s: 0.9 });
}, [1, 1.05, 0, 0]);

S('f09', 'paper', (g, t, info) => {
  pureSpool(g, 520, 480, 170, t); check(g, 520, 740, 1.5, popAt(t, 0.3));
  const p = pw(info, 'print', 2.6, t); if (p > 0) { popDraw(g, 1400, 500, p, (g) => cutter(g, 0, 0, 0.9, PUREC)); hand(g, '?', 1400, 780, { size: 140, color: BLUE, shadow: INK, alpha: p }); }
  pill(g, 'CERTIFICATION COVERS THE FILAMENT', 960, 930, popAt(t, 0.4), { size: 42, bg: YEL });
}, [1, 1.04, 0, -10]);

S('f10', 'paper', (g, t, info) => {
  nozzle(g, 520, 660, 2.4, BRASS); cross(g, 520, 520, 110, pw(info, 'brass', 2.0, t));
  const n = pb(info, 'new', 1.0, t); popDraw(g, 1300, 640, n, (g) => nozzle(g, 0, 0, 2.4, SS)); sparkle(g, 1450, 360, 1, n);
  pill(g, 'BRAND NEW', 1300, 180, n, { size: 48, bg: '#b6ecb0' });
  pill(g, 'FOR PLA PURE ONLY', 1300, 860, pw(info, 'only', 3.8, t), { size: 46, bg: YEL });
}, [1, 1.04, 0, 0]);

S('f11', 'paper', (g, t, info) => {
  const a = pw(info, 'glue', 1.4, t); popDraw(g, 420, 700, a, (g) => glue(g, 0, 0, 1.2)); cross(g, 420, 560, 120, pw(info, 'glue', 1.8, t, 0.4)); pill(g, 'NO GLUE', 420, 850, a, { size: 48, bg: YEL });
  const h = pw(info, 'forty', 4.6, t); if (h > 0) { thermo(g, 940, 760, 480, 0.45, RED); pill(g, 'UNDER 140°F / 60°C', 960, 850, h, { size: 46, bg: YEL }); }
  const l = pw(info, 'liquids', 8.0, t); if (l > 0) { popDraw(g, 1500, 720, l, (g) => pcup(g, 0, 0, 0.9, PUREC, { liquid: 1, liqCol: BLUE })); cross(g, 1500, 580, 120, l); pill(g, 'NO LIQUIDS', 1500, 850, l, { size: 48, bg: YEL }); }
}, [1, 1.03, 0, -10]);

S('f12', 'paper', (g, t) => {
  line(g, [[380, 760], [1540, 760]], 6, INK); g.save(); g.setLineDash([30, 22]); line(g, [[560, 600], [560, 900]], 10, '#ffffff'); g.restore();
  pureSpool(g, lerp(560, 760, ease.inOut(prog(t, 0.3, 2))), 640, 110, t * 4);
  pill(g, 'A REALLY GOOD START', 1180, 360, popAt(t, 0.3), { size: 56, bg: '#b6ecb0' });
}, [1, 1.05, 0, -10]);

S('f13', 'paper', (g, t) => {
  hand(g, 'STILL ON YOU:', 960, 200, { size: 90, alpha: inAt(t, 0.1), shadow: alpha(GRN, 0.6) });
  ['STAINLESS NOZZLE', 'CLEAN PRINTER', 'WASH IT WELL', 'NO HOT LIQUIDS'].forEach((s, i) => pill(g, s, i % 2 ? 1300 : 620, 440 + Math.floor(i / 2) * 220, popAt(t, 0.3 + i * 0.25), { size: 56, bg: i % 2 ? YEL : CREAM }));
}, [1, 1.05, 0, 0]);

// ---------- re-hook ----------
S('g01', 'paper', (g, t) => {
  spool(g, 640, 500, 170, PUREC); check(g, 640, 760, 1.5, popAt(t, 0.3));
  nozzle(g, 1280, 600, 2.4, SS); check(g, 1280, 760, 1.5, popAt(t, 1.0));
}, [1, 1.05, 0, 0]);

S('g02', 'paper', (g, t, info) => {
  ring(g, 960, 600, 1100, 300);
  germ(g, 620, 560, 1.6 * popAt(t, 0.1) + 0.01, t); popDraw(g, 1300, 580, popAt(t, 0.4), (g) => sponge(g, 0, 0, 1.6, 0.1));
  hand(g, 'VS', 960, 520, { size: 120, color: RED, shadow: INK, alpha: popAt(t, 0.6) });
  pill(g, 'THE BIG ARGUMENT', 960, 170, pw(info, 'argues', 1.4, t), { size: 54, bg: YEL });
}, [1, 1.06, 0, 0]);

// ---------- chapter 5 ----------
S('h01', 'paper', (g, t) => chCard(g, t, 5, 'DO LAYER LINES\nTRAP GERMS?', (g, t) => { magnifier(g, 0, 0, 200, (g) => { grooves(g, -200, -200, 400, 400, PLA, 6); germ(g, -40, -20, 0.6, t); germ(g, 60, 90, 0.5, t + 1); }); }), [1, 1.04, 0, -10]);

S('h02', 'paper', (g, t, info) => {
  grooves(g, 360, 240, 1200, 600, PLA, 6);
  for (let i = 0; i < 6; i++) { const a = popAt(t, 1.2 + i * 0.3); if (a > 0) germ(g, 480 + i * 190, 290 + (i % 6) * 100, 0.55 * a, t + i); }
  pill(g, 'HIDING IN THE GROOVES?', 960, 940, pw(info, 'hiding', 3.0, t), { size: 50, bg: YEL });
}, [1.02, 1.08, 0, 0]);

S('h03', 'paper', (g, t) => {
  grooves(g, 360, 240, 1200, 600, PLA, 6);
  for (let i = 0; i < 6; i++) germ(g, 480 + i * 190, 290 + (i % 6) * 100, 0.55, t + i);
  const x = lerp(300, 1600, ease.inOut(prog(t, 0.3, 2.6))); sponge(g, x, 220, 1.4); bubbles(g, x, 260, t, 0.8);
}, [1, 1.05, 0, 0]);

S('h04', 'paper', (g, t, info) => {
  const a = popAt(t, 0.2); if (a > 0) { g.save(); g.translate(960, 480); g.rotate(-0.03); g.scale(a, a); box(g, -520, -170, 1040, 340, 20, CREAM); hand(g, 'NEVER USE PRINTS', 0, -40, { size: 90, color: RED }); hand(g, 'WITH FOOD!', 0, 80, { size: 90, color: RED }); g.restore(); }
  pill(g, 'THE OLD RULE, FOR YEARS', 960, 860, pw(info, 'years', 1.8, t), { size: 48, bg: '#d6d9e4' });
}, [1, 1.05, 0, 0]);

S('h05', 'paper', (g, t) => {
  popDraw(g, 760, 780, popAt(t, 0.1), (g) => lab(g, 0, 0, 1.6));
  stamp(g, 'TESTED', 1300, 480, popAt(t, 0.5), BLUE, -0.1, 90);
}, [1, 1.06, 0, 0]);

S('h06', 'paper', (g, t, info) => {
  box(g, 260, 700, 1400, 40, 10, '#c9d1de');
  [['PLA', PLA], ['PLA+', '#7fd68a'], ['PETG', PETG]].forEach(([l, c], i) => { const x = 520 + i * 440, a = popAt(t, 0.4 + i * 0.4); popDraw(g, x, 700, a, (g) => { sbox(g, -120, -200, 240, 200, 14, c, 0.14); for (let k = 1; k < 8; k++) line(g, [[-110, -k * 25], [110, -k * 25]], 2, shade(c, -0.35)); }); pill(g, l, x, 800, a, { size: 46, bg: CREAM }); const gm = pw(info, 'bacteria', 4.4, t); if (gm > 0) { germ(g, x - 40, 470, 0.45 * gm, t + i); germ(g, x + 50, 450, 0.35 * gm, t + i + 2); } });
  pill(g, '2023 CONFERENCE PAPER', 960, 170, popAt(t, 0.2), { size: 50, bg: YEL });
}, [1, 1.04, 0, -10]);

S('h07', 'paper', (g, t, info) => {
  line(g, [[300, 160], [300, 260], [380, 260]], 18, STEEL); g.strokeStyle = alpha('#9fd0f0', 0.9); g.lineWidth = 12; g.beginPath(); g.moveTo(380, 270); g.lineTo(380, 420); g.stroke();
  pill(g, '120°F / 50°C', 380, 500, pw(info, 'twenty', 0.8, t), { size: 46, bg: '#ffd8b8' });
  popDraw(g, 380, 760, pw(info, 'soap', 3.8, t), (g) => { sbox(g, -60, -180, 120, 180, 20, GRN, 0.12); box(g, -20, -220, 40, 44, 8, CREAM); hand(g, 'SOAP', 0, -80, { size: 30, color: CREAM }); });
  box(g, 1020, 860, 520, 6, 2, INK);
  const d = ease.inOut(prog(t, wt(info, 'ninety', 6.2) - 0.6, wt(info, 'ninety', 6.2) + 0.6)); bar(g, 1150, 860, 160, lerp(560, 56, d), RED, 'BEFORE'); bar(g, 1400, 860, 160, 56, GRN, 'AFTER', d);
  if (d > 0.5) pill(g, '~90% FEWER', 1280, 220, inAt(t, wt(info, 'ninety', 6.2)), { size: 54, bg: YEL });
}, [1, 1.03, 0, -10]);

S('h08', 'paper', (g, t, info) => {
  popDraw(g, 520, 820, popAt(t, 0.2), (g) => bleach(g, 0, 0, 1.6));
  box(g, 1020, 860, 520, 6, 2, INK); bar(g, 1150, 860, 160, 56, GRN, 'SOAP'); const b = pw(info, 'better', 3.0, t, 0.6); bar(g, 1400, 860, 160, lerp(56, 14, b), BLUE, '+ BLEACH');
  pill(g, 'EVEN BETTER', 1280, 300, b, { size: 54, bg: '#b6ecb0' });
  pill(g, 'DILUTED, AFTER WASHING', 520, 240, pw(info, 'diluted', 1.4, t), { size: 40, bg: CREAM });
}, [1, 1.04, 0, 0]);

S('h09', 'paper', (g, t) => {
  const tilt = Math.sin(t * 2) * 0.08; line(g, [[960, 300], [960, 820]], 14, DARK); box(g, 820, 820, 280, 30, 10, DARK);
  g.save(); g.translate(960, 320); g.rotate(tilt); line(g, [[-420, 0], [420, 0]], 12, DARK); for (const k of [-1, 1]) { line(g, [[k * 400, 0], [k * 400, 200]], 4, INK); flat(g, k * 400, 210, 140, 30, k < 0 ? '#b6ecb0' : '#ffb8a8'); } g.restore();
  pill(g, "LET'S BE FAIR", 960, 960, popAt(t, 0.3), { size: 54, bg: YEL });
}, [1, 1.05, 0, 0]);

S('h10', 'paper', (g, t, info) => {
  sticky(g, 'ONE PAPER', 520, 420, -0.06, YEL, 70, popAt(t, 0.2));
  const c = pw(info, 'conference', 1.4, t); if (c > 0) { popDraw(g, 1100, 760, c, (g) => { box(g, -120, -260, 240, 260, 10, '#c98b4f'); box(g, -160, -290, 320, 40, 10, '#8a5a34'); line(g, [[0, -290], [40, -380]], 6, INK); blob(g, 44, -390, 16, 16, DARK); }); pill(g, 'CONFERENCE', 1100, 860, c, { size: 44, bg: CREAM }); }
  const j = pw(info, 'journal', 3.6, t); if (j > 0) { sheet(g, 1560, 560, 0.6 * j, 'JOURNAL', [], 1, 0.05); pill(g, 'CHECKED MORE STRICTLY', 1560, 860, j, { size: 34, bg: CREAM }); }
}, [1, 1.04, 0, -10]);

S('h11', 'paper', (g, t, info) => {
  pill(g, 'A GOOD SIGN', 620, 460, popAt(t, 0.2), { size: 72, bg: '#b6ecb0' }); check(g, 620, 640, 2, popAt(t, 0.4));
  const f = pw(info, 'final', 1.6, t); pill(g, 'THE FINAL WORD', 1320, 460, f, { size: 72, bg: '#d6d9e4' }); cross(g, 1320, 460, 160, pw(info, 'final', 1.9, t, 0.4));
}, [1, 1.05, 0, 0]);

S('h12', 'paper', (g, t) => {
  hand(g, 'TWO THINGS', 960, 300, { size: 120, alpha: inAt(t, 0.1), shadow: alpha(GRN, 0.6) });
  hand(g, 'nobody argues about', 960, 440, { size: 64, color: SLATE, alpha: inAt(t, 0.4) });
  hand(g, '1', 760, 720, { size: 160, alpha: popAt(t, 0.6), shadow: alpha(YEL, 0.9) }); hand(g, '2', 1160, 720, { size: 160, alpha: popAt(t, 0.8), shadow: alpha(YEL, 0.9) });
}, [1, 1.05, 0, 0]);

S('h13', 'paper', (g, t, info) => {
  const k = pw(info, 'retire', 2.8, t, 0.8);
  g.save(); g.translate(lerp(700, 1340, k), lerp(480, 600, k) - Math.sin(k * Math.PI) * 200); g.rotate(k * 2); scoop(g, 0, 0, 1.6 * (1 - k * 0.5), PLA); for (let i = 0; i < 5; i++) line(g, [[-60 + i * 25, -20 + rnd(i) * 40], [-30 + i * 25, 10 + rnd(i) * 40]], 4, INK); g.restore();
  trash(g, 1340, 900, 1.3);
  pill(g, 'DEEP SCRATCHES = HARDER TO CLEAN', 760, 170, popAt(t, 0.3), { size: 44, bg: YEL });
  if (k > 0.3) pill(g, 'RETIRE IT', 1340, 380, k, { size: 54, bg: '#ffb8a8' });
}, [1, 1.04, 0, 0]);

S('h14', 'paper', (g, t, info) => {
  g.save(); g.translate(580, 520); g.rotate(Math.sin(t * 10) * 0.12); sbox(g, -140, -70, 280, 140, 20, '#4a5068', 0.12); for (let i = 0; i < 30; i++) flat(g, -120 + rnd(i) * 240, -50 + rnd(i + 3) * 100, 5, 5, '#8a93ab'); g.restore();
  pill(g, 'GRITTY', 580, 760, popAt(t, 0.3), { size: 50, bg: '#d6d9e4' }); cross(g, 580, 520, 150, pw(info, 'scratches', 1.8, t, 0.4));
  const s = pw(info, 'soft', 3.2, t); popDraw(g, 1340, 520, s, (g) => sponge(g, 0, 0, 1.8)); if (s > 0) { check(g, 1340, 300, 1.6, s); pill(g, 'SOFT', 1340, 760, s, { size: 50, bg: '#b6ecb0' }); }
}, [1, 1.04, 0, 0]);
