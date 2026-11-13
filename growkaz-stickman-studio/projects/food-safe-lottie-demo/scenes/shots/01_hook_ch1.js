// 01 — hook, setup, chapter 1 what food safe means (a01–c14)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, head } from '/engine/sketch-kit.js';
import { spool, printer, nozzle, check, cross, arrow, bubble } from '../props.js';
import { magnifier, sticky, mug, steam, bulb, sponge } from '../fails.js';
import { S, SB } from '../lib.js';
import { BLUE, STEEL, DARK, RED, YEL, CREAM, SLATE, GRN, ORG, PURP, BRASS, NAT, PLA, PETG, KC, pw, pb, popAt, inAt, rnd, popDraw, cutter, starCookie, dough, pcup, scoop, stamp, sheet, corn, cane, post, factory, book, megaphone, lab, chCard, spoolL, glitter, specks, germ, warn, sparkle, priceTag, clipboard } from '../food.js';


const Q = (g, x, y, s = 1, a = 1, col = BLUE) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); hand(g, '?', x, y, { size: 160 * s, color: col, shadow: INK }); g.restore(); };

// ---------- hook ----------
S('a01', 'workshop', (g, t) => {
  const k = clamp(t / 2.2);
  printer(g, 1300, 620, 0.95, { t, slow: true, part: (g, bx, by) => { g.save(); g.beginPath(); g.rect(-170, by - 30 * k - 2, 340, 30 * k + 2); g.clip(); g.translate(bx, by - 14); g.scale(0.85, 0.32); cutter(g, 0, 0, 1, PETG); g.restore(); } });
  toon(g, { x: 560, y: GY(), t, look: 0.8, expr: 'smile', hands: { front: [90, -300] } });
  bubble(g, 720, 300, 300, 160, popAt(t, 0.6)); if (popAt(t, 0.6) > 0) { cutter(g, 700, 300, 0.4 * popAt(t, 0.6), YEL); hand(g, 'B-DAY!', 800, 360, { size: 34, alpha: inAt(t, 0.8) }); }
}, [1, 1.06, 0, -20]);

S('a02', 'kitchen', (g, t, info) => {
  dough(g, 1180, KC - 30, 640, 140);
  const stop = pw(info, 'thought', 3.6, t), lower = ease.inOut(prog(t, 0.2, 2.6)) * (1 - 0.15 * stop);
  toon(g, { x: 640, y: GY(), t, look: 0.9, expr: stop > 0 ? 'o' : 'smile', surprise: stop * 0.6, hands: { front: [lerp(300, 360, lower), lerp(-420, -330, lower)] } });
  g.save(); g.translate(lerp(960, 1080, lower), lerp(420, 560, lower)); g.scale(1, 0.45); cutter(g, 0, 0, 0.75, PETG); g.restore();
  if (stop > 0) { line(g, [[620, 300], [600, 250]], 6, INK); line(g, [[680, 290], [700, 240]], 6, INK); }
}, [1.02, 1.08, 0, -20]);

S('a03', 'paper', (g, t) => {
  popDraw(g, 960, 520, popAt(t, 0.1) * 1.6, (g) => cutter(g, 0, 0, 1, PETG, Math.sin(t) * 0.06));
  pill(g, 'SAFE TO TOUCH FOOD?', 960, 880, popAt(t, 0.5), { size: 64, bg: YEL });
  Q(g, 1360, 400, 1, popAt(t, 0.8));
}, [1, 1.06, 0, 0]);

S('a04', 'paper', (g, t, info) => {
  spoolL(g, 620, 520, 220, PLA, 'PLA', { size: 54, rot: t * 0.6 });
  const c = pb(info, 'corn', 2.2, t); if (c > 0) { popDraw(g, 1380, 760, c * 1.6, (g) => corn(g, 0, 0, 1)); arrow(g, 1220, 500, 880, 480, c); pill(g, 'MADE FROM CORN', 1380, 880, c, { size: 44, bg: CREAM }); }
}, [1, 1.05, 0, -10]);

S('a05', 'kitchen', (g, t) => {
  toon(g, { x: 760, y: GY(), t, look: 0.5, expr: 'flat', hands: { front: [150, -360], back: [-150, -360] } });
  bubble(g, 1150, 330, 340, 190, popAt(t, 0.3)); if (popAt(t, 0.3) > 0) { hand(g, 'FINE...?', 1150, 350, { size: 70 }); }
}, [1.04, 1.1, 0, 0]);

S('a06', 'paper', (g, t, info) => {
  const X = [520, 960, 1400];
  X.forEach((x, i) => { const a = popAt(t, 0.2 + i * 0.35); if (a <= 0) return; popDraw(g, x, 520, a, (g) => { sbox(g, -170, -170, 340, 340, 24, i === 0 ? '#c9ecc9' : '#e8ecf4', 0.1); hand(g, String(i + 1), -120, -110, { size: 60, color: SLATE }); }); });
  const f = pw(info, 'filament', 3.0, t); if (f > 0) { spool(g, 520, 500, 90 * f, PLA); pill(g, 'FILAMENT', 520, 790, f, { size: 48, bg: YEL }); }
  Q(g, 960, 560, 0.9, popAt(t, 0.9)); Q(g, 1400, 560, 0.9, popAt(t, 1.2));
  pill(g, '3 THINGS', 960, 180, popAt(t, 0.1), { size: 60, bg: CREAM });
}, [1, 1.05, 0, 0]);

// ---------- setup ----------
S('b01', 'kitchen', (g, t, info) => {
  const items = [['cookie', 2.2, (g) => { g.save(); g.scale(1, 0.5); cutter(g, 0, -40, 0.6, PETG); g.restore(); }], ['scoops', 3.0, (g) => scoop(g, 0, -60, 0.8, PLA)], ['holders', 3.8, (g) => { sbox(g, -70, -140, 140, 140, 14, ORG, 0.12); flat(g, 0, -140, 64, 14, shade(ORG, -0.3)); }], ['mugs', 4.6, (g) => pcup(g, 0, 0, 0.7, PURP)]];
  items.forEach(([w, fb, fn], i) => popDraw(g, 380 + i * 400, KC, pb(info, w, fb, t), fn));
  pill(g, 'PRINTED FOR THE KITCHEN', 960, 160, popAt(t, 0.2), { size: 50, bg: CREAM });
}, [1, 1.05, 0, -20]);

S('b02', 'paper', (g, t) => {
  for (let i = 0; i < 7; i++) { const a = popAt(t, 0.1 + i * 0.12); if (a <= 0) continue; const x0 = 400 + rnd(i) * 1100, y0 = 300 + rnd(i + 4) * 400; arrow(g, x0, y0, x0 + (rnd(i + 8) - 0.5) * 500, y0 + (rnd(i + 2) - 0.5) * 300, a, [RED, BLUE, GRN, ORG][i % 4], 7); }
  pill(g, 'CONFUSING ADVICE', 960, 900, popAt(t, 0.4), { size: 60, bg: YEL });
}, [1, 1.06, 0, 0]);

S('b03', 'paper', (g, t) => {
  post(g, 960, 480, 1000, 'forum_user_1', 'Everything is fine!', popAt(t, 0.1), -0.03, (g, x, y) => check(g, x, y, 1.6));
}, [1, 1.05, 0, -10]);

S('b04', 'paper', (g, t, info) => {
  post(g, 760, 360, 900, 'forum_user_1', 'Everything is fine!', 1, -0.03, (g, x, y) => check(g, x, y, 1.4));
  const a = popAt(t, 0.1); post(g, 1120, 640, 1000, 'forum_user_2', 'Layer lines = GERMS!', a, 0.03, (g, x, y) => germ(g, x, y, 0.9, t));
}, [1, 1.05, 0, -10]);

S('b05', 'stage', (g, t) => {
  toon(g, { x: 700, y: GY(), t, look: 0.7, expr: 'smile', hands: { front: [170, -330] } });
  magnifier(g, 1000, 420, 120 * popAt(t, 0.2) + 0.1);
  pill(g, "LET'S SORT IT OUT", 1300, 200, popAt(t, 0.4), { size: 56, bg: YEL });
}, [1, 1.05, 0, -10]);

S('b06', 'paper', (g, t, info) => {
  const L = [['"FOOD SAFE" ON A SPOOL', 'means', 0.8], ['WHICH FILAMENTS HOLD UP', 'which', 3.0], ['THE HIDDEN METAL PROBLEM', 'metal', 5.4], ['DO LAYER LINES TRAP GERMS?', 'layer', 7.4]];
  L.forEach(([s, w, fb], i) => { const a = pw(info, w, fb, t); const y = 260 + i * 170; box(g, 420, y - 40, 80, 80, 12, '#ffffff'); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(420, y - 40, 80, 80); if (a > 0) { hand(g, s, 540, y + 8, { size: 62, align: 'left', alpha: a }); check(g, 460, y, 1.1, a); } });
}, [1, 1.04, 0, -10]);

S('b07', 'paper', (g, t) => {
  popDraw(g, 720, 780, popAt(t, 0.1) * 1.4, (g) => lab(g, 0, 0, 1));
  sheet(g, 1240, 540, 0.85, 'RESEARCH', [], popAt(t, 0.4), 0.05);
}, [1, 1.05, 0, 0]);

S('b08', 'stage', (g, t) => {
  toon(g, { x: 760, y: GY(), t, look: 0.6, expr: 'flat', hands: { front: [80, -380] } });
  Q(g, 1200, 520, 2, popAt(t, 0.2));
}, [1, 1.06, 0, 0]);

S('b09', 'kitchen', (g, t) => {
  popDraw(g, 960, KC + 4, popAt(t, 0.1) * 1.5, (g) => pcup(g, 0, 0, 1, PETG, { liquid: 1 }));
  steam(g, 960, 300, t, 0.8);
  pill(g, 'EVERY SINGLE DAY?', 960, 150, popAt(t, 0.5), { size: 60, bg: YEL });
}, [1, 1.08, 0, 0]);

// ---------- chapter 1 ----------
S('c01', 'paper', (g, t) => chCard(g, t, 1, 'WHAT "FOOD SAFE"\nREALLY MEANS', (g, t) => { spool(g, 0, 0, 200, NAT, { rot: t }); pill(g, 'FOOD SAFE?', 60, 240, 1, { size: 50, bg: YEL }); }), [1, 1.04, 0, -10]);

S('c02', 'paper', (g, t, info) => {
  spool(g, 800, 520, 230, PETG, { rot: t * 0.5 });
  const a = pw(info, 'approved', 2.0, t); if (a > 0) { g.save(); g.translate(1180, 420); g.rotate(-0.1); box(g, -230 * a, -70, 460 * a, 140, 14, YEL); g.restore(); hand(g, 'FDA APPROVED', 1180, 430, { size: 66, alpha: a }); }
}, [1, 1.05, 0, -10]);

S('c03', 'paper', (g, t, info) => {
  spool(g, 800, 520, 230, PETG, { rot: t * 0.5 });
  g.save(); g.translate(1180, 420); g.rotate(-0.1); box(g, -230, -70, 460, 140, 14, YEL); g.restore(); hand(g, 'FDA APPROVED', 1180, 430, { size: 66 });
  const x = pw(info, 'approve', 1.4, t, 0.5); if (x > 0) line(g, [[1040, 450], [lerp(1040, 1350, x), lerp(450, 400, x)]], 12, RED);
  pill(g, "THE FDA DOESN'T APPROVE FILAMENT", 960, 900, popAt(t, 0.6), { size: 48, bg: CREAM });
}, [1, 1.05, 0, 0]);

S('c04', 'paper', (g, t, info) => {
  popDraw(g, 700, 520, popAt(t, 0.1), (g) => book(g, 0, 0, 1.1, 'TITLE 21'));
  const p = pw(info, 'plastics', 1.4, t); if (p > 0) pill(g, 'RULES FOR PLASTICS', 1320, 400, p, { size: 50, bg: YEL });
  const f = pw(info, 'food', 2.2, t); if (f > 0) pill(g, 'THAT TOUCH FOOD', 1320, 520, f, { size: 50, bg: YEL });
}, [1, 1.05, 0, -10]);

S('c05', 'paper', (g, t, info) => {
  popDraw(g, 460, 760, popAt(t, 0.1), (g) => factory(g, 0, 0, 1.1));
  const s = pb(info, 'filament', 0.8, t); if (s > 0) { arrow(g, 680, 560, 960, 520, s); spool(g, 1100, 520, 140 * s, PETG); }
  const c = pw(info, 'complies', 1.6, t); if (c > 0) { pill(g, 'COMPLIES', 1100, 740, c, { size: 48, bg: '#b6ecb0' }); }
  const o = pw(info, 'own', 3.6, t); if (o > 0) pill(g, "THE COMPANY'S OWN CLAIM", 1480, 300, o, { size: 40, bg: CREAM });
  const r = pw(info, 'raw', 5.4, t); if (r > 0) pill(g, 'RAW MATERIAL ONLY', 1480, 400, r, { size: 40, bg: YEL });
}, [1, 1.05, 0, -10]);

S('c06', 'paper', (g, t, info) => {
  spool(g, 480, 500, 170, PETG); check(g, 480, 760, 1.6);
  const p = popAt(t, 0.3); popDraw(g, 1440, 640, p, (g) => cutter(g, 0, -120, 0.9, PETG)); Q(g, 1440, 780, 0.6, p);
  const gp = pw(info, 'gap', 2.2, t); if (gp > 0) { g.save(); g.setLineDash([24, 18]); line(g, [[700, 520], [lerp(700, 1220, gp), 520]], 8, RED); g.setLineDash([]); g.restore(); pill(g, 'BIG GAP', 960, 420, gp, { size: 60, bg: '#ffb8a8' }); }
}, [1, 1.05, 0, 0]);

S('c07', 'paper', (g, t, info) => {
  spool(g, 260, 500, 120, PETG);
  const st = [['melted', 2.0, 'MELTED', (g) => { soft(g, 0, 0, 110, ORG, 0.6); blob(g, 0, 10, 60, 40, PETG); }], ['pushed', 2.8, 'PUSHED', (g) => nozzle(g, 0, 40, 0.9, BRASS)], ['stacked', 4.4, 'STACKED', (g) => { for (let i = 0; i < 5; i++) box(g, -90, 40 - i * 32, 180, 26, 8, PETG); }]];
  st.forEach(([w, fb, l, fn], i) => { const a = pb(info, w, fb, t); const x = 700 + i * 440; if (a <= 0) return; arrow(g, x - 300, 500, x - 120, 500, clamp(a)); popDraw(g, x, 470, a, fn); pill(g, l, x, 700, a, { size: 48, bg: YEL }); });
}, [1, 1.04, 0, -10]);

S('c08', 'paper', (g, t) => {
  blob(g, 960, 560, 330, 120, '#ffffff'); flat(g, 960, 560, 250, 80, '#f1f3f8');
  starCookie(g, 860, 540, 0.8); starCookie(g, 1060, 560, 0.7, 0.5);
  for (let i = 0; i < 3; i++) Q(g, 600 + i * 380, 300, 0.6, popAt(t, 0.3 + i * 0.3), [RED, ORG, PURP][i]);
  pill(g, 'WHAT TOUCHES YOUR FOOD?', 960, 880, popAt(t, 0.5), { size: 50, bg: CREAM });
}, [1, 1.06, 0, 0]);

S('c09', 'paper', (g, t) => {
  [PLA, PETG, ORG, PURP, RED, YEL, '#262b40'].forEach((c, i) => popDraw(g, 360 + i * 200, 520, popAt(t, 0.05 + i * 0.07), (g) => blob(g, 0, 0, 80, 80, c)));
  hand(g, 'COLOR MATTERS', 960, 820, { size: 90, alpha: inAt(t, 0.3), shadow: alpha(PURP, 0.6) });
}, [1, 1.05, 0, 0]);

S('c10', 'paper', (g, t, info) => {
  spoolL(g, 600, 470, 200, NAT, 'NATURAL', { size: 44, rot: t * 0.4 });
  const s = pb(info, 'sparkly', 1.4, t); if (s > 0) { popDraw(g, 1320, 470, s, (g) => spool(g, 0, 0, 200, PURP, { rot: t * 0.4 })); glitter(g, 1320, 470, 170, t, s); }
  const b = pw(info, 'same', 3.4, t); if (b > 0) { arrow(g, 760, 820, 1160, 820, b, SLATE); pill(g, 'SAME BASE', 960, 900, b, { size: 46, bg: CREAM }); }
}, [1, 1.04, 0, -10]);

S('c11', 'paper', (g, t, info) => {
  spool(g, 960, 470, 220, PURP, { rot: t * 0.4 }); glitter(g, 960, 470, 190, t);
  const p = pw(info, 'pigments', 0.4, t); if (p > 0) { pill(g, 'PIGMENTS', 520, 300, p, { size: 50, bg: '#e6d2f5' }); pill(g, 'ADDITIVES', 1400, 300, pw(info, 'additives', 1.1, t), { size: 50, bg: '#e6d2f5' }); }
  const c = pw(info, 'checked', 3.2, t); if (c > 0) { pill(g, 'CHECKED FOR FOOD?', 960, 860, c, { size: 54, bg: YEL }); Q(g, 1260, 640, 0.7, c, RED); }
}, [1, 1.05, 0, 0]);

S('c12', 'paper', (g, t, info) => {
  spoolL(g, 620, 470, 200, PETG, 'FOOD SAFE?', { size: 44, bg: YEL, rot: t * 0.4 });
  const p = pb(info, 'paperwork', 2.4, t); if (p > 0) { sheet(g, 1300, 520, 0.9 * p, 'PAPERWORK', [], 1, 0.04); }
}, [1, 1.05, 0, -10]);

S('c13', 'paper', (g, t, info) => {
  sheet(g, 760, 530, 1.05, 'DATA SHEET', ['Material: PETG', 'Food contact:', '  complies with', '  [named rule]', '', 'Batch / color:', '  natural'], popAt(t, 0.1));
  const r = pw(info, 'names', 3.0, t); if (r > 0) { magnifier(g, 1350, 520, 160, (g) => hand(g, '[named rule]', 1350, 530, { size: 56, color: RED })); }
}, [1, 1.05, 0, -10]);

S('c14', 'paper', (g, t, info) => {
  popDraw(g, 700, 520, popAt(t, 0.1), (g) => megaphone(g, 0, 0, 1.4, -0.15));
  hand(g, '100% FOOD SAFE!!', 1220, 420, { size: 70, alpha: inAt(t, 0.3) });
  stamp(g, 'MARKETING', 1220, 620, pw(info, 'marketing', 1.6, t), RED, -0.1, 70);
}, [1, 1.05, 0, 0]);
