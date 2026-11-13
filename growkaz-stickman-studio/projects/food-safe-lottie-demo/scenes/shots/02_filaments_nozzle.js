// 02 — chapter 2 the filaments, chapter 3 the nozzle problem (d01–e11)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon } from '/engine/sketch-kit.js';
import { spool, printer, nozzle, thermo, check, cross, arrow, bubble } from '../props.js';
import { magnifier, sticky, mug, steam, chip, bed, bigHead } from '../fails.js';
import { S } from '../lib.js';
import { lot } from '/engine/lottie-kit.js';
import { BLUE, STEEL, DARK, RED, YEL, CREAM, SLATE, GRN, ORG, PURP, BRASS, SS, NAT, PLA, PETG, PP, KC, pw, pb, popAt, inAt, rnd, popDraw, cutter, pcup, scoop, dishwasher, waterBottle, yogurt, tub, stamp, sheet, corn, cane, chCard, spoolL, specks, priceTag, sparkle } from '../food.js';

const ABSC = ORG, ASAC = YEL, NYC = '#e8dcc0', TPUC = PURP;
const box3 = (g, x, by, s = 1) => { g.save(); g.translate(x, by); g.scale(s, s); sbox(g, -110, -150, 220, 150, 10, '#e9c08a', 0.1); line(g, [[-110, -110], [110, -110]], 5, '#c98b4f'); hand(g, 'PACKAGING', 0, -50, { size: 30, color: '#8a5a34' }); g.restore(); };

// ---------- chapter 2 ----------
S('d01', 'paper', (g, t) => chCard(g, t, 2, 'THE FILAMENTS,\nONE BY ONE', (g, t) => { [PLA, PETG, PP, ABSC, PURP].forEach((c, i) => spool(g, -240 + i * 120, 60 - (i % 2) * 70, 90, c, { rot: t + i, shadow: false })); }), [1, 1.04, 0, -10]);

S('d02', 'workshop', (g, t) => {
  popDraw(g, 1250, 440, popAt(t, 0.1), (g) => spool(g, 0, 0, 210, PLA, { rot: t * 0.5, label: 'PLA', labelSize: 60 }));
  toon(g, { x: 620, y: GY(), t, look: 0.8, expr: 'smile', hands: { front: [200, -330] } });
  pill(g, 'WHERE MOST PEOPLE START', 1250, 860, popAt(t, 0.5), { size: 44, bg: CREAM });
}, [1, 1.05, 0, -20]);

S('d03', 'paper', (g, t, info) => {
  popDraw(g, 360, 820, popAt(t, 0.1), (g) => corn(g, 0, 0, 1.4));
  popDraw(g, 620, 820, pb(info, 'sugarcane', 1.4, t), (g) => cane(g, 0, 0, 0.9));
  arrow(g, 760, 520, 940, 520, pw(info, 'sugarcane', 1.6, t)); spool(g, 1110, 520, 150, PLA, { rot: t * 0.5 });
  const p = pw(info, 'packaging', 4.0, t); if (p > 0) { popDraw(g, 1560, 640, p, (g) => box3(g, 0, 0, 1.3)); pill(g, 'RAW RESIN: SOME FOOD PACKAGING', 1300, 900, p, { size: 40, bg: YEL }); }
}, [1, 1.04, 0, -10]);

S('d04', 'paper', (g, t) => {
  spool(g, 640, 500, 200, PLA, { rot: t * 0.5 });
  thermo(g, 1300, 760, 520, lerp(0.15, 0.55, ease.inOut(prog(t, 0, 1.2))), RED);
  pill(g, 'WEAK SPOT: HEAT', 960, 900, popAt(t, 0.2), { size: 58, bg: '#ffb8a8' });
  lot(g, 'flame', 1345, 860, 230, t - 0.35);
}, [1, 1.05, 0, 0]);

S('d05', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, 0, 2.4)); thermo(g, 520, 820, 620, lerp(0.2, 0.62, k), RED, [[0.62, '140°F / 60°C', clamp(k * 2 - 1)]]);
  const d = ease.inOut(prog(t, 2.4, 4.4)); pcup(g, 1300, 840, 1.6, PLA, { droop: d });
  if (d > 0.3) pill(g, 'SOFTENS', 1300, 320, inAt(t, 3.2), { size: 54, bg: YEL });
  lot(g, 'warn', 1530, 315, 150, t - 3.3);
}, [1, 1.05, 0, -10]);

S('d06', 'paper', (g, t, info) => {
  mug(g, 620, 640, 2.4); steam(g, 600, 400, t, 1); lot(g, 'cross', 640, 560, 340, t - wt(info, 'coffee', 0.9));
  dishwasher(g, 1320, 760, 0.95, {}); lot(g, 'cross', 1320, 600, 360, t - wt(info, 'dishwasher', 1.6));
  pill(g, 'NO HOT COFFEE', 620, 900, pw(info, 'coffee', 0.9, t), { size: 44, bg: CREAM }); pill(g, 'NO DISHWASHER', 1320, 900, pw(info, 'dishwasher', 1.6, t), { size: 44, bg: CREAM });
}, [1, 1.05, 0, 0]);

S('d07', 'paper', (g, t, info) => {
  popDraw(g, 560, 780, popAt(t, 0.1), (g) => waterBottle(g, 0, 0, 1.8));
  const a = pw(info, 'bottles', 2.0, t); arrow(g, 760, 520, 1000, 520, a);
  popDraw(g, 1250, 520, a, (g) => spool(g, 0, 0, 190, PETG, { rot: t * 0.5, label: 'PETG', labelSize: 56 }));
  pill(g, 'COUSIN OF PET', 560, 900, popAt(t, 0.5), { size: 44, bg: CREAM });
  lot(g, 'star', 1440, 330, 140, t - wt(info, 'bottles', 2.0) - 0.2);
}, [1, 1.05, 0, -10]);

S('d08', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.2, 2.6)); thermo(g, 520, 820, 620, lerp(0.2, 0.8, k), RED, [[0.62, '140°F  PLA', clamp(k * 3 - 1.5)], [0.8, '175°F / 80°C  PETG', clamp(k * 2 - 1)]]);
  spool(g, 1400, 480, 170, PETG, { rot: t * 0.5 });
  lot(g, 'up', 1400, 800, 190, t - 2.4);
}, [1, 1.05, 0, -10]);

S('d09', 'paper', (g, t, info) => {
  spool(g, 760, 480, 200, PETG, { rot: t * 0.5 });
  const b = pw(info, 'brands', 0.6, t); if (b > 0) { pill(g, 'FOOD-CONTACT VERSIONS', 1300, 380, b, { size: 46, bg: '#b6ecb0' }); sheet(g, 1320, 640, 0.5 * b, 'CERT', [], 1, 0.06); }
  lot(g, 'check', 1660, 380, 160, t - wt(info, 'brands', 0.6) - 0.3);
}, [1, 1.05, 0, 0]);

S('d10', 'kitchen', (g, t, info) => {
  popDraw(g, 560, KC, popAt(t, 0.1), (g) => scoop(g, 0, -60, 1.1, PETG));
  popDraw(g, 960, KC, popAt(t, 0.3), (g) => { g.save(); g.scale(1, 0.5); cutter(g, 0, -80, 0.8, PETG); g.restore(); });
  popDraw(g, 1360, KC, popAt(t, 0.5), (g) => pcup(g, 0, 0, 0.9, PETG));
  const s = pw(info, 'safer', 1.8, t); if (s > 0) { pill(g, 'THE SAFER PICK', 960, 200, s, { size: 60, bg: '#b6ecb0' }); check(g, 1240, 200, 1.4, s); }
}, [1, 1.05, 0, -15]);

S('d11', 'paper', (g, t, info) => {
  popDraw(g, 380, 800, popAt(t, 0.1), (g) => yogurt(g, 0, 0, 1.5));
  popDraw(g, 720, 800, pb(info, 'storage', 2.6, t), (g) => tub(g, 0, 0, 1.3));
  const a = pw(info, 'storage', 3.0, t); arrow(g, 900, 520, 1100, 520, a);
  popDraw(g, 1380, 520, a, (g) => spool(g, 0, 0, 190, PP, { rot: t * 0.5, label: 'PP', labelSize: 60 }));
}, [1, 1.05, 0, -10]);

S('d12', 'paper', (g, t, info) => {
  spool(g, 640, 500, 210, PP, { rot: t * 0.5 });
  pill(g, 'FOOD SAFE', 1320, 360, pw(info, 'food', 2.0, t), { size: 50, bg: '#b6ecb0' });
  pill(g, 'DISHWASHER SAFE', 1320, 490, pw(info, 'dishwasher', 2.8, t), { size: 50, bg: '#b6ecb0' });
  pill(g, "(THE MAKER'S OWN RATING)", 1320, 630, pw(info, 'rate', 1.4, t), { size: 36, bg: CREAM });
}, [1, 1.05, 0, -10]);

S('d13', 'paper', (g, t, info) => {
  printer(g, 760, 900, 1.0, { t, part: (g, bx, by) => chip(g, bx, by, 220, 26, PP, 40 * ease.inOut(prog(t, 0.2, 2.0))) });
  pill(g, 'HARD TO PRINT', 1420, 300, popAt(t, 0.3), { size: 56, bg: '#ffb8a8' });
  pill(g, 'WARPS', 1420, 460, pw(info, 'warps', 1.8, t), { size: 50, bg: YEL }); pill(g, "WON'T STICK", 1420, 580, pw(info, 'sticks', 2.8, t), { size: 50, bg: YEL });
}, [1, 1.04, 0, -10]);

S('d14', 'paper', (g, t, info) => {
  popDraw(g, 680, 480, popAt(t, 0.1), (g) => spool(g, 0, 0, 180, ABSC, { rot: t * 0.5, label: 'ABS', labelSize: 56 }));
  popDraw(g, 1240, 480, pb(info, 'asa', 1.2, t), (g) => spool(g, 0, 0, 180, ASAC, { rot: t * 0.5, label: 'ASA', labelSize: 56 }));
}, [1, 1.05, 0, 0]);

S('d15', 'paper', (g, t, info) => {
  spool(g, 560, 480, 150, ABSC, { rot: t * 0.3 }); spool(g, 900, 480, 150, ASAC, { rot: t * 0.3 });
  const a = popAt(t, 0.4); if (a > 0) { g.save(); g.translate(1400, 470); g.rotate(0.06); g.scale(a, a); line(g, [[0, 60], [0, 320]], 14, '#8a5a34'); box(g, -230, -110, 460, 190, 16, CREAM); hand(g, 'NOT FOR FOOD', 0, -6, { size: 64, color: RED }); hand(g, 'please :)', 0, 54, { size: 36, color: SLATE }); g.restore(); }
  pill(g, "PRINTER & FILAMENT MAKERS' ADVICE", 960, 900, pw(info, 'guides', 0.6, t), { size: 40, bg: CREAM });
}, [1, 1.05, 0, -10]);

S('d16', 'paper', (g, t, info) => {
  popDraw(g, 560, 460, popAt(t, 0.1), (g) => spool(g, 0, 0, 150, NYC, { rot: t * 0.4, label: 'NYLON', labelSize: 44 }));
  popDraw(g, 960, 460, pb(info, 'tpu', 1.2, t), (g) => spool(g, 0, 0, 150, TPUC, { rot: t * 0.4, label: 'TPU', labelSize: 44 }));
  popDraw(g, 1360, 460, pb(info, 'rest', 2.0, t), (g) => spool(g, 0, 0, 150, '#7a8296', { rot: t * 0.4, label: '...', labelSize: 44 }));
  const e = pw(info, 'exact', 3.0, t); if (e > 0) pill(g, 'IT DEPENDS ON THE EXACT PRODUCT', 960, 900, e, { size: 48, bg: YEL });
}, [1, 1.04, 0, -10]);

S('d17', 'paper', (g, t, info) => {
  [0, 1, 2].forEach(i => { spool(g, 620 + i * 340, 460, 130, [NYC, TPUC, PETG][i], { rot: t * 0.4 }); const a = popAt(t, 0.6 + i * 0.25); sheet(g, 720 + i * 340, 650, 0.32 * a, '', [], 1, 0.1); check(g, 700 + i * 340, 380, 1.1, a); });
  pill(g, 'A FEW GRADES: PAPERWORK', 960, 900, popAt(t, 0.3), { size: 50, bg: '#b6ecb0' });
}, [1, 1.05, 0, 0]);

S('d18', 'paper', (g, t) => {
  for (let i = 0; i < 8; i++) { const x = 300 + (i % 4) * 440, y = 330 + Math.floor(i / 4) * 340; spool(g, x, y, 110, ['#7a8296', TPUC, NYC, ORG, YEL, PURP, '#262b40', RED][i], { shadow: false }); if (i !== 2) cross(g, x, y, 70, popAt(t, 0.15 + i * 0.07)); else check(g, x, y, 1.2, popAt(t, 0.8)); }
  pill(g, "MOST DON'T", 960, 930, popAt(t, 0.3), { size: 60, bg: '#ffb8a8' });
}, [1, 1.04, 0, 0]);

// ---------- chapter 3 ----------
S('e01', 'paper', (g, t) => chCard(g, t, 3, 'THE NOZZLE\nPROBLEM', (g, t) => { nozzle(g, 0, 120, 2.6, BRASS); soft(g, 0, 160, 160, ORG, 0.4); }), [1, 1.04, 0, -10]);

S('e02', 'paper', (g, t, info) => {
  spool(g, 380, 440, 150, PETG, { rot: t * 0.5 }); sheet(g, 380, 760, 0.35, '', [], 1, -0.05); check(g, 470, 690, 1.2);
  printer(g, 1200, 920, 1.0, { t, filament: PETG });
  const k = pw(info, 'printer', 2.6, t, 0.8); if (k > 0) arrow(g, 540, 380, lerp(540, 980, k), lerp(380, 360, k), k, PETG, 10);
  pill(g, 'STILL NOT DONE', 960, 140, pw(info, 'done', 0.8, t), { size: 54, bg: YEL });
}, [1, 1.04, 0, -10]);

S('e03', 'paper', (g, t, info) => {
  popDraw(g, 720, 600, popAt(t, 0.1), (g) => nozzle(g, 0, 160, 3.2, BRASS));
  pill(g, 'BRASS', 720, 900, popAt(t, 0.4), { size: 56, bg: YEL });
  const c = pw(info, 'copper', 2.8, t); if (c > 0) { blob(g, 1260, 400, 90 * c, 90 * c, '#d98a5a'); hand(g, 'COPPER', 1260, 560, { size: 50, alpha: c }); }
  const z = pw(info, 'zinc', 3.6, t); if (z > 0) { blob(g, 1560, 400, 90 * z, 90 * z, '#b8c0cc'); hand(g, 'ZINC', 1560, 560, { size: 50, alpha: z }); }
}, [1, 1.05, 0, -10]);

S('e04', 'paper', (g, t, info) => {
  nozzle(g, 600, 760, 3.2, BRASS);
  const m = popAt(t, 0.3); if (m > 0) magnifier(g, 1250, 460, 230 * m, (g) => { for (let i = 0; i < 30; i++) blob(g, 1250 + (rnd(i) - 0.5) * 380, 460 + (rnd(i + 7) - 0.5) * 380, 18, 18, i % 3 ? '#d98a5a' : '#b8c0cc'); const l = pw(info, 'lead', 2.4, t); for (let i = 0; i < 4; i++) blob(g, 1180 + (rnd(i + 40) - 0.5) * 260, 440 + (rnd(i + 50) - 0.5) * 260, 20 * l, 20 * l, '#4a5068'); });
  pill(g, 'LEAD ~3%', 1250, 860, pw(info, 'percent', 4.0, t), { size: 56, bg: '#ffb8a8' });
  pill(g, 'EASIER TO MACHINE', 600, 220, pw(info, 'machine', 5.6, t), { size: 40, bg: CREAM });
}, [1, 1.04, 0, -10]);

S('e05', 'paper', (g, t) => {
  const w = ease.inOut(prog(t, 0, 3)); nozzle(g, 960, 640, 2.6, BRASS, w);
  specks(g, 960, 680, t, clamp(w * 2), BRASS);
  for (let i = 0; i < 3; i++) box(g, 720, 920 - i * 40, 480, 34, 10, PETG);
  for (let i = 0; i < 6; i++) blob(g, 760 + rnd(i) * 400, 860 + rnd(i + 3) * 80, 6, 6, BRASS);
  pill(g, 'METAL BITS IN YOUR PRINT', 960, 180, popAt(t, 1.0), { size: 50, bg: YEL });
}, [1, 1.06, 0, 0]);

S('e06', 'paper', (g, t, info) => {
  nozzle(g, 560, 700, 2.6, BRASS);
  sheet(g, 1240, 520, 0.95, 'PRUSA SAYS:', ['A standard brass', 'nozzle is not', 'considered', 'food safe.'], popAt(t, 0.2), 0.03);
  pill(g, 'ONE OF THE BIG PRINTER MAKERS', 1240, 960, pw(info, 'makers', 1.4, t), { size: 36, bg: CREAM });
}, [1, 1.04, 0, -10]);

S('e07', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.3, 1.6));
  g.save(); g.translate(lerp(960, 420, k), lerp(520, 640, k)); g.rotate(k * -0.5); nozzle(g, 0, 0, 2.6, BRASS); g.restore(); if (k > 0.6) cross(g, 420, 520, 90, inAt(t, 1.4));
  const s = pw(info, 'stainless', 1.6, t); if (s > 0) { g.save(); g.translate(1300, lerp(200, 540, ease.out(s))); nozzle(g, 0, 0, 2.6, SS); g.restore(); sparkle(g, 1440, 340, 1, s); pill(g, 'STAINLESS STEEL', 1300, 820, s, { size: 52, bg: '#e8ecf4' }); }
}, [1, 1.04, 0, 0]);

S('e08', 'paper', (g, t) => {
  bigHead(g, 960, 760, 2.2);
  pill(g, 'THE REST OF THE HOT END', 960, 190, popAt(t, 0.2), { size: 54, bg: YEL });
}, [1.04, 1.12, 0, 0]);

S('e09', 'paper', (g, t, info) => {
  bigHead(g, 760, 600, 1.8);
  const k = clamp((t - 2.0) / 4.0), blk = '#262b40';
  for (let i = 0; i < 14; i++) { const y = 610 + i * 26 - ((t * 60) % 26); if (y > 980) continue; const c = (i / 14) > (1 - k) ? NAT : blk; blob(g, 760 + Math.sin(i + t * 3) * 8, y, 16, 14, c); }
  if (k < 0.4) { g.save(); g.beginPath(); g.rect(700, 620, 120, 340); g.clip(); glitterDots(g, 760, 780, t); g.restore(); }
  pill(g, 'LAST PRINT: GLITTERY BLACK', 1380, 330, popAt(t, 0.6), { size: 40, bg: '#d6d9e4' });
  const p = pw(info, 'push', 5.0, t); if (p > 0) { pill(g, 'PURGE IT OUT', 1380, 480, p, { size: 54, bg: YEL }); spool(g, 1380, 720, 120, NAT, { rot: t }); }
}, [1, 1.04, 0, -10]);
const glitterDots = (g, x, y, t) => { for (let i = 0; i < 10; i++) { const p = (t * 0.8 + rnd(i)) % 1; blob(g, x + (rnd(i + 3) - 0.5) * 60, y - 120 + p * 260, 5, 5, '#fff3a0'); } };

S('e10', 'workshop', (g, t) => {
  toon(g, { x: 560, y: GY(), t, look: 0.8, expr: 'smile', hands: { front: [230, -300] } });
  const a = popAt(t, 0.3); popDraw(g, 1200, 560, a, (g) => { sbox(g, -200, -40, 400, 120, 16, '#c98b4f', 0.1); nozzle(g, -60, -10, 0.9, SS); hand(g, 'KITCHEN', 80, 30, { size: 40, color: CREAM }); });
}, [1, 1.05, 0, -20]);

S('e11', 'paper', (g, t, info) => {
  nozzle(g, 700, 640, 2.8, SS); sparkle(g, 840, 360, 1, popAt(t, 0.2));
  priceTag(g, 1300, 420, 'CHEAP', 1.4 * popAt(t, 0.3) + 0.01);
  const k = pw(info, 'exactly', 2.0, t); if (k > 0) pill(g, 'YOU KNOW WHERE IT\'S BEEN', 1300, 720, k, { size: 44, bg: '#b6ecb0' });
}, [1, 1.05, 0, 0]);
