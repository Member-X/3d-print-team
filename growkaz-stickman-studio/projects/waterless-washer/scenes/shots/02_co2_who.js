// 02 — chapter 2 gas into liquid, chapter 3 who's using it (d01–e12)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, head, CAST } from '/engine/sketch-kit.js';
import { check, cross, arrow } from '../props.js';
import { helmet } from '../icons.js';
import { stopwatch } from '../fails.js';
import { S, SB } from '../lib.js';
import { BLUE, AQUA, STEEL, DARK, RED, YEL, CREAM, SLATE, GRN, ORG, PURP, TAN, pw, pb, popAt, rnd, WX, shirt, jacket, washer, co2Machine, gauge, tank, jug, drop, noWater, molecule, gasCloud, dryIce, flame, warn, anchor, coin, cylinder, chCard, sparkle, puff, pressureArrows, house, basket } from '../wash.js';

const MX = 1000;
S('d01', 'paper', (g, t) => chCard(g, t, 2, 'TURNING GAS\nINTO A LIQUID', (g, t) => { gasCloud(g, 0, 0, 380, t); molecule(g, 0, 0, 1.4, 'co2', Math.sin(t) * 0.2); }), [1, 1.04, 0, -10]);

S('d02', 'paper', (g, t) => {
  toon(g, { x: 620, y: GY(), t, look: 0.4, expr: 'flat', hands: { front: [150, -300] } });
  g.save(); g.translate(800, 610); g.rotate(1.9); box(g, -50, -150, 100, 220, 20, alpha('#ffffff', 0.7)); box(g, -26, -190, 52, 44, 8, DARK); g.restore();
  for (let i = 0; i < 4; i++) { const p = (t * 0.5 + i / 4) % 1; molecule(g, 960 + Math.sin(i * 2 + t * 2) * 60 + p * 120, 600 - p * 380, 0.4, 'co2', t + i); }
  pill(g, 'CAN\'T POUR IT', 1400, 760, popAt(t, 0.3), { size: 46 });
}, [1, 1.05, 0, -10]);

S('d03', 'paper', (g, t, info) => {
  dryIce(g, 820, 820, 1.6, t);
  pill(g, 'DRY ICE', 820, 300, popAt(t, 0.2), { size: 50 });
  pill(g, '= FROZEN CO2', 1430, 560, pw(info, 'frozen', 2.6, t), { size: 50, bg: AQUA });
}, [1, 1.05, 0, -10]);

S('d04', 'paper', (g, t, info) => {
  box(g, 200, 820, 1520, 40, 10, '#c98b4f');
  const k = lerp(1.4, 0.5, ease.inOut(prog(t, 0.4, 3.6)));
  dryIce(g, 700, 820, k, t * 1.6);
  const p = pb(info, 'puddle', 3.4, t); if (p > 0) { flat(g, 1300, 800, 170, 26, alpha(BLUE, 0.6)); cross(g, 1300, 790, 90, clamp(p)); }
  pill(g, 'STRAIGHT TO GAS', 700, 220, pw(info, 'straight', 1.4, t), { size: 44 }); pill(g, 'NO PUDDLE', 1300, 620, p, { size: 44, bg: '#ffb8a8' });
}, [1, 1.05, 0, -10]);

S('d05', 'paper', (g, t, info) => {
  const B = [['SOLID', 360, '#eef6fb'], ['LIQUID', 960, AQUA], ['GAS', 1560, '#dfe6f2']];
  B.forEach(([l, x, c], i) => { box(g, x - 200, 420, 400, 260, 26, c); hand(g, l, x, 560, { size: 70 }); });
  const k = ease.inOut(prog(t, 0.6, 2.2)), bx = lerp(360, 1560, k), by = 400 - Math.sin(k * Math.PI) * 260;
  dryIce(g, bx, by, 0.4 * (1 - k * 0.5), t);
  if (k > 0.4) cross(g, 960, 550, 150, clamp((k - 0.4) * 2));
  pill(g, 'NORMAL AIR PRESSURE', 960, 860, pw(info, 'normal', 0.3, t), { size: 44 });
}, [1, 1.04, 0, -10]);

S('d06', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, wt(info, 'squeeze', 0.3) - 0.1, wt(info, 'liquid', 2.0) + 0.4));
  cylinder(g, 760, 800, 460, 560, k, t, false); pill(g, k > 0.7 ? 'LIQUID' : 'GAS', 1440, 720, 1, { size: 44, bg: k > 0.7 ? AQUA : '#dfe6f2' });
  pressureArrows(g, 760, 580, 260, k);
  pill(g, 'ROOM TEMPERATURE', 1440, 520, pw(info, 'room', 2.8, t), { size: 44, bg: '#ffe0b0' });
}, [1, 1.05, 0, -10]);

S('d07', 'plant', (g, t, info) => {
  co2Machine(g, MX, GY(), 1.1, { t, liquid: 0.4 });
  pill(g, 'TERSUS SOLUTIONS', MX, 170, pw(info, 'tersus', 1.6, t), { size: 50 });
}, [1.04, 1.0, -40, 0]);

S('d08', 'plant', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.2, 1.6)), sh = pw(info, 'seal', 2.3, t);
  co2Machine(g, MX, GY(), 1.1, { t, inside: (g, t) => { for (let i = 0; i < Math.floor(k * 4); i++) shirt(g, -60 + i * 40, 60 - (i % 2) * 30, 0.55, [BLUE, ORG, YEL, RED][i], i * 0.5); } });
  toon(g, { x: 420, y: GY(), t, look: 0.8, expr: 'smile', hands: { front: [150, -300] } });
  if (k < 1) shirt(g, lerp(560, MX, k), lerp(600, 620, k), 0.6, [BLUE, ORG, YEL, RED][Math.floor(k * 4) % 4], t * 3);
  if (sh > 0) { pill(g, 'SEALED', MX, 160, sh, { size: 46, bg: STEEL, fg: CREAM }); for (let i = 0; i < 4; i++) line(g, [[MX + Math.cos(i * 1.57 + 0.7) * 220, 640 + Math.sin(i * 1.57 + 0.7) * 220], [MX + Math.cos(i * 1.57 + 0.7) * 260, 640 + Math.sin(i * 1.57 + 0.7) * 260]], 8, INK); }
}, [1, 1.05, 0, -20]);

S('d09', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.6, 4.6)), psi = k * 950;
  gauge(g, 960, 520, 300, psi / 1200, Math.round(psi) + ' PSI');
  if (psi > 900) soft(g, 960, 520, 420, RED, 0.25);
  pill(g, 'POUNDS PER SQUARE INCH', 960, 950, pw(info, 'pounds', 4.6, t), { size: 36 });
}, [1, 1.08, 0, 0]);

S('d10', 'paper', (g, t, info) => {
  const a = popAt(t, 0.2), b = pb(info, 'lot', 1.6, t);
  g.save(); g.translate(560, 560); g.scale(a, a);
  blob(g, 0, 0, 200, 200, '#262b40'); blob(g, 0, 0, 100, 100, '#8a93ab'); gauge(g, 0, -330, 90, 35 / 1200, '35'); g.restore();
  hand(g, 'CAR TIRE', 560, 900, { size: 54, alpha: a });
  if (b > 0) { g.save(); g.translate(1350, 520); g.scale(b, b); gauge(g, 0, 0, 260, 950 / 1200, '950'); g.restore(); hand(g, 'CO2 WASHER', 1350, 900, { size: 54 }); }
}, [1, 1.05, 0, -10]);

SB('d11', 'plant', (g, t, info) => {
  const lk = ease.inOut(prog(t, 0, 2.6));
  g.save(); g.translate(960, 560); g.scale(1.6, 1.6); g.translate(-MX, -GY() + 270);
  co2Machine(g, MX, GY(), 1, { t, liquid: 0.15 + 0.6 * lk });
  g.restore();
  pill(g, 'LIQUID CO2', 960, 160, pw(info, 'liquid', 1.0, t), { size: 44, bg: AQUA }); pill(g, 'GENTLE TUMBLE', 960, 960, pw(info, 'gently', 2.8, t), { size: 40 });
});

S('d12', 'paper', (g, t, info) => {
  const cx = 860, cy = 540, R = 340;
  g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); g.fillStyle = '#dfe9f2'; g.fillRect(cx - R, cy - R, R * 2, R * 2);
  for (let i = -6; i <= 6; i++) { box(g, cx - R, cy + i * 56 - 18, R * 2, 36, 18, i % 2 ? BLUE : '#3f86c6'); }
  for (let i = -6; i <= 6; i++) box(g, cx + i * 56 - 16, cy - R, 32, R * 2, 16, alpha(i % 2 ? '#6fb0e8' : '#2f6aa8', 0.55));
  const fl = ease.inOut(prog(t, wt(info, 'slips', 1.6) - 0.2, wt(info, 'grime', 3.6) + 0.8));
  for (let i = 0; i < 14; i++) { const gx = cx - R + 40 + rnd(i) * (R * 2 - 80), gy = cy - R + 40 + rnd(i + 7) * (R * 2 - 80); flat(g, gx + fl * 500, gy - fl * 60, 14, 10, alpha('#7a5a3a', 1 - fl)); }
  g.fillStyle = alpha(AQUA, 0.5 * fl); g.fillRect(cx - R, cy - R, R * 2, R * 2);
  g.restore(); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
  pill(g, 'TINY PORES', 1480, 360, pw(info, 'pores', 2.4, t), { size: 44 }); pill(g, 'GRIME OUT', 1480, 640, pw(info, 'grime', 3.6, t), { size: 44, bg: '#b6ecb0' });
  if (fl > 0.1) arrow(g, 1220, 540, 1400, 520, clamp(fl * 1.4), INK, 8);
}, [1, 1.05, 0, -10]);

S('d13', 'paper', (g, t, info) => {
  const a = popAt(t, 0.2); g.save(); g.translate(700, 820); g.scale(a, a);
  box(g, -180, -260, 360, 260, 20, '#c9cdd8'); for (let i = 0; i < 3; i++) curve(g, [-120 + i * 120, -40], [-90 + i * 120, -140], [-120 + i * 120, -230], 12, ORG); g.restore();
  cross(g, 700, 690, 180, ease.inOut(prog(t, 1.4, 2.0)));
  pill(g, 'NO WATER TO HEAT', 1350, 560, pw(info, 'heat', 2.4, t), { size: 50 });
}, [1, 1.05, 0, -10]);

S('d14', 'paper', (g, t) => {
  const k = ease.inOut(prog(t, 0.6, 2.2)), psi = 950 * (1 - k);
  gauge(g, 960, 520, 300, psi / 1200, Math.round(psi) + ' PSI');
  if (k > 0.2) for (let i = 0; i < 5; i++) gasCloud(g, 1400 + i * 60, 500 - k * 200 - i * 40, 80, t + i, '#dfe6f2', k * 0.8);
}, [1, 1.05, 0, 0]);

S('d15', 'plant', (g, t, info) => {
  const ev = ease.inOut(prog(t, 0.2, 2.4)), lift = ease.inOut(pw(info, 'dry', 3.6, t, 1.0));
  co2Machine(g, MX, GY(), 1.1, { t, liquid: 0.6 * (1 - ev), fog: Math.sin(ev * Math.PI), inside: lift > 0 ? (g, t) => tumbleLite(g, t) : undefined });
  if (lift > 0) { shirt(g, lerp(MX, 1560, lift), lerp(640, 500, lift), 1.6, BLUE); sparkle(g, 1660, 400, 1, lift); sparkle(g, 1470, 620, 0.7, lift); pill(g, 'DRY', 1560, 300, lift, { size: 56, bg: YEL }); }
  pill(g, 'NO DRYER', 520, 300, pw(info, 'dryer', 4.6, t), { size: 40, bg: '#ffb8a8' });
}, [1, 1.05, 0, -20]);
function tumbleLite(g, t) { shirt(g, -40, 50, 0.55, ORG, 0.4); shirt(g, 50, 40, 0.55, RED, -0.3); }

S('d16', 'paper', (g, t) => {
  stopwatch(g, 760, 540, 240, clamp(t / 2.2));
  pill(g, '20–30 MINUTES', 1360, 540, popAt(t, 0.3), { size: 60 });
}, [1, 1.05, 0, 0]);

S('d17', 'plant', (g, t, info) => {
  box(g, 820, 60, 280, 120, 14, '#9aa3b8'); for (let i = 0; i < 4; i++) line(g, [[850, 90 + i * 24], [1070, 90 + i * 24]], 6, DARK); line(g, [[960, 180], [960, 420]], 40, '#9aa3b8');
  co2Machine(g, 960, GY(), 0.9, { t, liquid: 0.3 });
  cross(g, 960, 120, 120, ease.inOut(prog(t, 0.6, 1.1)));
  pill(g, 'NO VENT', 1380, 160, popAt(t, 0.7), { size: 44, bg: '#ffb8a8' });
}, [1, 1.05, 0, -10]);

S('d18', 'paper', (g, t) => {
  tank(g, 960, 760, 360, STEEL, 'CO2', 1);
  const L = [['CAUGHT', 960, 230], ['CLEANED', 1480, 640], ['USED AGAIN', 440, 640]];
  L.forEach(([l, x, y], i) => pill(g, l, x, y, popAt(t, 0.2 + i * 0.45), { size: 46, bg: [AQUA, '#b6ecb0', YEL][i] }));
  const k = clamp(t / 1.6); g.strokeStyle = INK; g.lineWidth = 8; g.setLineDash([20, 14]); g.lineDashOffset = -t * 60; g.beginPath(); g.arc(960, 560, 380, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); g.stroke(); g.setLineDash([]);
}, [1, 1.05, 0, 0]);

S('d19', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.4, 2.4)), v = Math.round(98 * k);
  box(g, 360, 440, 1200, 140, 70, '#e2e6ee'); box(g, 360, 440, 1200 * 0.98 * k + 1, 140, 70, AQUA);
  hand(g, v + '%', 960, 330, { size: 150 }); hand(g, 'OF THE CO2 REUSED', 960, 680, { size: 56, color: SLATE });
  pill(g, "THE COMPANY'S OWN NUMBER", 960, 860, pw(info, 'company', 4.4, t), { size: 40, bg: '#ffe0b0' });
  pill(g, 'ONE SITE IN EUROPE', 960, 170, popAt(t, 0.2), { size: 36, bg: '#c9d4f0' });
}, [1, 1.04, 0, 0]);

S('d20', 'paper', (g, t, info) => {
  const a = popAt(t, 0.2), b = pw(info, 'real', 1.5, t);
  g.save(); g.globalAlpha *= 1 - b; check(g, 960, 420, 3, a); hand(g, 'SCIENCE CHECKS OUT', 960, 700, { size: 70, alpha: a }); g.restore();
  if (b > 0) { for (let i = 0; i < 5; i++) coin(g, 560 + i * 80, 720 - (i % 2) * 40, 60, popAt(t, wt(info, 'paying', 2.6) + i * 0.1)); hand(g, 'WHO PAYS FOR THIS?', 1280, 520, { size: 80, alpha: b }); co2Machine(g, 1300, 960, 0.4, { t, liquid: 0.4 }); }
}, [1, 1.05, 0, 0]);

// chapter 3
S('e01', 'paper', (g, t, info) => {
  chCard(g, t, 3, "WHO'S\nUSING IT", (g, t) => { jacket(g, -60, 0, 1.6, ORG); coin(g, 140, 160, 70); });
  pill(g, 'HARD TO CLEAN', 1180, 860, pw(info, 'hard', 1.6, t), { size: 36, bg: '#c9d4f0' }); pill(g, 'PRICEY', 1560, 860, pw(info, 'expensive', 2.4, t), { size: 36, bg: '#ffe0b0' });
}, [1, 1.04, 0, -10]);

S('e02', 'paper', (g, t, info) => {
  anchor(g, 460, 600, 1.4);
  // map pin on a coastline
  g.fillStyle = '#b6ecb0'; g.beginPath(); g.moveTo(760, 300); g.quadraticCurveTo(900, 500, 860, 820); g.lineTo(1500, 820); g.lineTo(1500, 300); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.fillStyle = alpha(BLUE, 0.35); g.fillRect(620, 300, 200, 520);
  const p = pb(info, 'port', 1.4, t); if (p > 0) { g.save(); g.translate(900, 560); g.scale(p, p); blob(g, 0, -60, 46, 46, RED); flat(g, 0, -60, 16, 16, CREAM); g.fillStyle = RED; g.beginPath(); g.moveTo(-30, -36); g.lineTo(0, 10); g.lineTo(30, -36); g.fill(); g.restore(); }
  pill(g, 'PORT HUENEME, CA', 1200, 460, p, { size: 40 });
  pill(g, 'CALIFORNIA ENERGY COMMISSION', 1060, 900, pw(info, 'energy', 4.4, t), { size: 34, bg: '#c9d4f0' });
}, [1, 1.05, 0, -10]);

S('e03', 'stage', (g, t, info) => {
  // scale with laundry
  box(g, 260, 760, 420, 40, 10, STEEL); box(g, 440, 800, 60, 120, 6, DARK); box(g, 330, 900, 260, 30, 8, DARK);
  for (let i = 0; i < 6; i++) shirt(g, 340 + (i % 3) * 110, 700 - Math.floor(i / 3) * 70, 0.9, [BLUE, ORG, YEL, RED, GRN, PURP][i], (i - 2) * 0.2);
  pill(g, '150 LB OF LAUNDRY', 470, 320, pw(info, 'hundred', 4.0, t), { size: 36 });
  const n = Math.floor(clamp(prog(t, 1.4, 3.2)) * 8);
  for (let i = 0; i < n; i++) jug(g, 900 + (i % 4) * 150, 900 - Math.floor(i / 4) * 230, 1.0, BLUE);
  pill(g, '~117 GALLONS SAVED', 1220, 260, pw(info, 'seventeen', 2.0, t), { size: 46, bg: '#b6ecb0' });
}, [1, 1.04, 0, -10]);

S('e04', 'paper', (g, t) => {
  const a = popAt(t, 0.1); g.save(); g.translate(760, 600); g.scale(a, a); jacket(g, 0, 0, 2.6, TAN, { stripes: true, hood: false }); g.restore();
  const b = popAt(t, 0.4); g.save(); g.translate(1300, 760); g.scale(b, b); helmet(g, 0, 0, 1.4, RED); g.restore();
  pill(g, 'FIREFIGHTERS', 1050, 180, popAt(t, 0.2), { size: 50 });
}, [1, 1.05, 0, -10]);

S('e05', 'paper', (g, t, info) => {
  const sm = ease.inOut(prog(t, wt(info, 'smoke', 3.6) - 0.3, wt(info, 'soot', 4.4) + 0.6));
  jacket(g, 760, 600, 2.6, TAN, { stripes: true, hood: false, soot: sm });
  for (let i = 0; i < 5; i++) { const p = (t * 0.3 + i / 5) % 1; gasCloud(g, 560 + i * 100 + p * 60, 300 - p * 160, 90, t + i, '#8a8f9e', 0.5 * sm * (1 - p)); }
  pill(g, 'TURNOUT GEAR', 760, 960, pw(info, 'turnout', 0.3, t), { size: 40 });
  const r = pw(info, 'skin', 6.2, t); toon(g, { x: 1400, y: GY(), t, look: -0.6, dir: -1, expr: r > 0 ? 'o' : 'flat', surprise: r * 0.6, hands: { front: [80, -260] } });
}, [1, 1.05, 0, -10]);

S('e06', 'plant', (g, t, info) => {
  co2Machine(g, MX, GY(), 1.1, { t, liquid: 0.4, inside: (g, t) => jacket(g, Math.sin(t) * 20, 20, 0.7, TAN, { stripes: true, hood: false, rot: t * 0.6 }) });
  pill(g, 'A CALIFORNIA GEAR COMPANY', MX, 160, pw(info, 'gear', 1.4, t), { size: 42 });
}, [1, 1.05, 0, -20]);

S('e07', 'sky', (g, t) => {
  g.fillStyle = '#8a93ab'; g.beginPath(); g.moveTo(200, 1000); g.lineTo(760, 360); g.lineTo(1100, 700); g.lineTo(1400, 420); g.lineTo(1900, 1000); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.fillStyle = CREAM; g.beginPath(); g.moveTo(760, 360); g.lineTo(840, 450); g.lineTo(700, 430); g.closePath(); g.fill();
  jacket(g, 960, 640, 2.0, ORG, { rot: Math.sin(t * 2) * 0.05 });
  pill(g, 'OUTDOOR CLOTHING', 960, 200, popAt(t, 0.1), { size: 48 });
}, [1, 1.06, 0, -10]);

S('e08', 'paper', (g, t, info) => {
  pill(g, '2014: PATAGONIA INVESTS', 960, 140, pw(info, '2014', 1.4, t), { size: 40, bg: '#c9d4f0' });
  co2Machine(g, 960, 760, 0.6, { t, liquid: 0.4 });
  line(g, [[80, 300], [560, 300]], 8, STEEL); line(g, [[1360, 300], [1840, 300]], 8, STEEL);
  const k = clamp(prog(t, 3.0, 7.0)), cols = [ORG, BLUE, RED, GRN, YEL, PURP];
  cols.forEach((c, i) => { const p = clamp(k * 1.6 - i * 0.12); const x = p < 0.5 ? lerp(140 + i * 70, 960, p * 2) : lerp(960, 1420 + i * 70, (p - 0.5) * 2), y = p < 0.5 ? lerp(420, 560, p * 2) : lerp(560, 420, (p - 0.5) * 2); jacket(g, x, y, 0.7, p >= 1 ? c : shade(c, -0.25), { soot: p < 0.5 ? 0.6 : 0, hood: false }); });
  pill(g, 'USED', 320, 640, popAt(t, 2.8), { size: 36, bg: '#e8dcc0' }); pill(g, 'RESALE', 1600, 640, pw(info, 'resold', 8.0, t), { size: 40, bg: '#b6ecb0' });
  const B = [['PATAGONIA', 'patagonia', 4.8], ['THE NORTH FACE', 'north', 6.0], ["ARC'TERYX", 'arc', 6.8]];
  B.forEach(([l, w, fb], i) => pill(g, l, 480 + i * 480, 950, pw(info, w, fb, t), { size: 30, bg: CREAM }));
}, [1, 1.03, 0, 0]);

S('e09', 'paper', (g, t, info) => {
  const happy = pw(info, 'gentle', 3.4, t);
  jacket(g, 960, 560, 2.2, BLUE);
  head(g, 960, 520, 50, { skin: '#6fb0e8', hair: BLUE }, { look: 0, expr: happy > 0 ? 'smile' : 'flat', t });
  const a = pw(info, 'hot', 1.0, t); if (a > 0) { jug(g, 420, 700, 1.0 * a, RED); flame(g, 420, 840, 0.8 * a, t); cross(g, 420, 640, 130, clamp(a)); hand(g, 'HOT WATER', 420, 900, { size: 40, alpha: a }); }
  const b = pw(info, 'dryer', 2.2, t); if (b > 0) { washer(g, 1500, 820, 0.7 * b, { t, col: '#f4f6fb', inside: null }); cross(g, 1500, 680, 130, clamp(b)); hand(g, 'TUMBLE DRYER', 1500, 900, { size: 40, alpha: b }); }
  if (happy > 0) { co2Machine(g, 960, 1000, 0.3, { t, liquid: 0.4 }); check(g, 1140, 900, 1.2, happy); }
}, [1, 1.05, 0, -10]);

S('e10', 'paper', (g, t, info) => {
  [['REAL', 'real', 0.5], ['WORKING', 'working', 1.5]].forEach(([l, w, fb], i) => { const a = i === 0 ? popAt(t, 0.2) : pb(info, w, fb, t); check(g, 640, 420 + i * 220, 1.8, a); hand(g, l, 760, 430 + i * 220, { size: 110, align: 'left', alpha: clamp(a) }); });
}, [1, 1.05, 0, 0]);

S('e11', 'laundry', (g, t, info) => {
  washer(g, WX, GY(), 1.1, { t, inside: null });
  const a = pb(info, 'house', 1.0, t); if (a > 0) { g.save(); g.translate(760, 520); g.scale(a, a); g.rotate(-0.1); box(g, -260, -80, 520, 160, 20, RED); hand(g, 'NOT HERE (YET)', 0, 10, { size: 64, color: CREAM }); g.restore(); }
}, [1, 1.05, 0, -15]);

S('e12', 'paper', (g, t, info) => {
  const a = popAt(t, 0.3); g.save(); g.translate(760, 560); g.scale(a, a); g.rotate(Math.sin(t * 2) * 0.03);
  sbox(g, -260, -220, 520, 440, 20, '#d49a5a', 0.15); box(g, -260, -220, 520, 70, 10, '#e9c08a'); hand(g, '?', 0, 60, { size: 260 }); g.restore();
  pill(g, 'BUILT FOR HOMES', 1360, 400, pw(info, 'homes', 2.4, t), { size: 48, bg: '#b6ecb0' });
  pill(g, 'IN STORES · 20 YEARS AGO', 1360, 620, pw(info, 'stores', 4.6, t), { size: 40 });
}, [1, 1.06, 0, -10]);
