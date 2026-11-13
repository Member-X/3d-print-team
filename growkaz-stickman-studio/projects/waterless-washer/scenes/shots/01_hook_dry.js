// 01 — hook, setup, chapter 1 dry cleaning (a01–c12)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, head, CAST } from '/engine/sketch-kit.js';
import { check, cross, arrow } from '../props.js';
import { S, SB } from '../lib.js';
import { BLUE, AQUA, STEEL, DARK, RED, YEL, CREAM, SLATE, GRN, ORG, PURP, pw, pb, popAt, rnd, WX, shirt, suit, washer, co2Machine, gauge, jug, drop, noWater, molecule, gasCloud, can, gasCan, flame, barrel, warn, anchor, cylinder, chCard, starLabel, sparkle, puff, basket } from '../wash.js';

const ok = (g, x, y, s, a) => check(g, x, y, s, a);

S('a01', 'laundry', (g, t, info) => {
  washer(g, WX, GY(), 1.25, { t, label: 'NO WATER', labelA: pw(info, 'drop', 1.6, t), labelBg: AQUA });
  noWater(g, 760, 480, 1.3, pb(info, 'single', 1.8, t));
}, [1.0, 1.08, 0, -60, 0, -20]);

S('a02', 'plant', (g, t, info) => {
  co2Machine(g, 1000, GY(), 1.05, { t, liquid: 0.45 });
  pill(g, 'REAL', 1000, 210, pw(info, 'real', 0.3, t), { size: 48, bg: GRN });
  pill(g, 'RUNNING NOW', 1560, 330, pw(info, 'running', 1.0, t), { size: 34 });
}, [1.02, 1.08, 0, -20]);

S('a03', 'paper', (g, t) => {
  const a = popAt(t, 0); g.save(); g.translate(960, 520); g.scale(a, a); blob(g, 0, 0, 230, 230, '#dfe8f5'); anchor(g, 0, 20, 1.3); g.restore();
  pill(g, 'U.S. NAVY TESTED', 960, 860, popAt(t, 0.3), { size: 46, bg: YEL });
}, [1, 1.05, 0, 0]);

S('a04', 'paper', (g, t, info) => {
  const m = popAt(t, 0.2); g.save(); g.translate(960, 300); g.scale(m * 1.3, m * 1.3); molecule(g, 0, 0, 1, 'co2', Math.sin(t) * 0.1); g.restore();
  hand(g, 'CARBON DIOXIDE', 960, 420, { size: 54, alpha: m });
  const bA = pw(info, 'breathe', 1.6, t);
  toon(g, { x: 420, y: GY(), t, look: 0.8, expr: bA > 0 ? 'o' : 'smile' });
  if (bA > 0) gasCloud(g, 640 + bA * 60, 500, 150, t, '#dfe6f2', bA), hand(g, 'CO2', 700, 508, { size: 40, alpha: bA });
  const fA = pb(info, 'fizz', 3.4, t); if (fA > 0) { g.save(); g.translate(1450, GY()); g.scale(fA, fA); can(g, 0, 0, 1.5, t); g.restore(); }
}, [1, 1.05, 0, -10]);

S('a05', 'paper', (g, t, info) => {
  const k1 = pb(info, 'squeezes', 0.3, t), k2 = pb(info, 'liquid', 2.0, t), k3 = pb(info, 'dry', 5.0, t);
  const P = [[360, k1, 'SQUEEZE'], [960, k2, 'LIQUID'], [1560, k3, 'DRY']];
  P.forEach(([x, k, lbl], i) => { if (k <= 0) return; g.save(); g.translate(x, 520); g.scale(k, k); box(g, -250, -300, 500, 560, 26, CREAM); g.restore(); pill(g, lbl, x, 880, k, { size: 44, bg: i === 1 ? AQUA : YEL }); });
  if (k1 > 0) { g.save(); g.translate(360, 520); g.scale(k1 * 0.8, k1 * 0.8); cylinder(g, 0, 240, 300, 420, ease.inOut(prog(t, 0.6, 2.4)), t, false); g.restore(); }
  if (k2 > 0) { g.save(); g.translate(960, 520); g.scale(k2, k2); co2Machine(g, 0, 210, 0.55, { t, liquid: 0.6 }); g.restore(); }
  if (k3 > 0) { g.save(); g.translate(1560, 500 - k3 * 20); g.scale(k3 * 1.6, k3 * 1.6); shirt(g, 0, 0, 1.4, BLUE); g.restore(); sparkle(g, 1660, 350, 1, k3); sparkle(g, 1450, 640, 0.7, k3); }
  for (const [x0, k] of [[620, k2], [1220, k3]]) if (k > 0) arrow(g, x0, 520, x0 + 80, 520, clamp(k), INK, 8);
}, [1, 1.04, 0, -10]);

// setup
S('b01', 'laundry', (g, t) => {
  washer(g, WX, GY(), 1.1, { t, inside: null });
  const k = ease.out(prog(t, 0, 1.6)), x = lerp(300, 900, k);
  toon(g, { x, y: GY(), t, pose: k < 0.98 ? 'walk' : 'stand', look: 0.7, expr: 'smile', hands: { front: [90, -230], back: [60, -240] } });
  basket(g, x + 110, GY() - 150, 0.75);
}, [1.0, 1.05, 0, -20]);

S('b02', 'stage', (g, t, info) => {
  const a = popAt(t, 0.3); g.save(); g.translate(760, GY()); g.scale(a, a); jug(g, 0, 0, 2.2, BLUE, '14'); g.restore();
  pill(g, 'GALLONS PER LOAD', 760, 300, pw(info, 'gallons', 2.0, t), { size: 40 });
  const s = pb(info, 'energy', 0.6, t); if (s > 0) starLabel(g, 1300, 560, 1.4 * s, '14 GAL');
}, [1, 1.05, 0, -10]);

S('b03', 'stage', (g, t, info) => {
  const J = [[460, 1.4, '14', BLUE, 0], [960, 2.0, '20', '#3f86c6', pb(info, 'twenty', 0.8, t)], [1480, 2.9, '40+', '#2f6aa8', pb(info, 'forty', 4.0, t)]];
  J.forEach(([x, s, l, c, a], i) => { const k = i === 0 ? 1 : a; if (k <= 0) return; g.save(); g.translate(x, GY()); g.scale(k, k); jug(g, 0, 0, s, c, l); g.restore(); });
  pill(g, 'ENERGY STAR', 460, 520, 1, { size: 30, bg: GRN });
  pill(g, 'STANDARD', 960, 360, pb(info, 'twenty', 0.8, t), { size: 30 });
  pill(g, 'OLD TOP-LOADER', 1480, 200, pb(info, 'top', 2.6, t), { size: 30, bg: '#ffb8a8' });
}, [1, 1.05, 0, -10]);

S('b04', 'paper', (g, t, info) => {
  const n = Math.floor(clamp(prog(t, 0.2, 2.2)) * 24);
  for (let i = 0; i < n; i++) { const c = i % 8, r = Math.floor(i / 8); jug(g, 300 + c * 110 + r * 55, 900 - r * 150, 0.65, BLUE); }
  pill(g, 'THOUSANDS OF GALLONS A YEAR', 760, 260, pw(info, 'thousands', 1.2, t), { size: 40 });
  const I = [['PUMPED IN', 'pumped', 3.4, BLUE], ['HEATED', 'heated', 4.0, ORG], ['DOWN THE DRAIN', 'drain', 4.6, SLATE]];
  I.forEach(([l, w, fb, c], i) => pill(g, l, 1520, 420 + i * 170, pb(info, w, fb, t), { size: 40, bg: i === 1 ? '#ffc79a' : i === 0 ? AQUA : '#c9d4f0' }));
}, [1, 1.05, 0, -15]);

S('b05', 'paper', (g, t, info) => {
  const v = Math.round(lerp(14, 0, ease.inOut(prog(t, 0.4, 2.6))));
  box(g, 660, 340, 600, 300, 30, DARK); box(g, 690, 370, 540, 240, 20, '#1d2238');
  hand(g, String(v), 960, 500, { size: 200, color: v === 0 ? GRN : AQUA }); hand(g, 'GALLONS / LOAD', 960, 700, { size: 44, color: SLATE });
  pill(g, 'GOAL: ZERO', 960, 840, pw(info, 'zero', 2.0, t), { size: 50, bg: GRN });
}, [1, 1.06, 0, 0]);

S('b06', 'stage', (g, t, info) => {
  const D = [['GAS', 'liquid', 2.2, AQUA], ['AIR', 'air', 3.4, '#dff3ff'], ['BEADS', 'beads', 4.4, CREAM]];
  D.forEach(([l, w, fb, c], i) => {
    const x = 460 + i * 500, o = ease.inOut(pw(info, w, fb, t, 0.5));
    box(g, x - 170, 300, 340, 620, 16, c);
    if (i === 0) { co2Machine(g, x, 760, 0.35, { t, liquid: 0.5 }); } else if (i === 1) { for (let k = 0; k < 3; k++) curve(g, [x - 110, 500 + k * 90], [x, 450 + k * 90 + Math.sin(t * 3 + k) * 20], [x + 110, 500 + k * 90], 10, '#9fd0f0'); } else { for (let k = 0; k < 26; k++) blob(g, x - 110 + rnd(k) * 220, 420 + rnd(k + 9) * 360, 14, 14, '#f4f6fb'); }
    g.save(); g.translate(x - 170, 300); g.scale(1 - o * 0.85, 1); box(g, 0, 0, 340, 620, 16, '#c98b4f'); blob(g, 290, 320, 14, 14, YEL); g.restore();
    pill(g, l, x, 230, ease.out(prog(t, 0.2 + i * 0.3, 0.5 + i * 0.3)), { size: 50, bg: YEL });
  });
}, [1, 1.04, 0, -10]);

S('b07', 'paper', (g, t, info) => {
  const P = [['WHO USES IT', 'who', 0.3, '#c9d4f0'], ['WHAT IT\'S GOOD AT', 'good', 1.4, '#b6ecb0'], ['WHERE IT FALLS SHORT', 'short', 2.6, '#ffb8a8']];
  P.forEach(([l, w, fb, c], i) => { const a = pb(info, w, fb, t); if (a <= 0) return; g.save(); g.translate(960, 300 + i * 220); g.scale(a, a); g.rotate((i - 1) * 0.02); box(g, -460, -80, 920, 160, 30, c); hand(g, l, 0, 10, { size: 70 }); g.restore(); });
}, [1, 1.04, 0, 0]);

S('b08', 'paper', (g, t) => {
  toon(g, { x: 640, y: GY(), t, look: 0.4, expr: 'flat', hands: { front: [60, -330] } });
  const a = popAt(t, 0.2); g.save(); g.translate(1250, 470); g.scale(a, a); g.rotate(Math.sin(t * 2) * 0.05); hand(g, '?', 0, 0, { size: 460, color: BLUE, shadow: alpha(INK, 0.2) }); g.restore();
}, [1, 1.06, 0, -10]);

S('b09', 'laundry', (g, t, info) => {
  g.save(); g.setLineDash([22, 16]); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(WX - 210, GY() - 500, 420, 500); g.setLineDash([]); g.restore();
  hand(g, '?', WX, GY() - 240, { size: 260, color: SLATE, alpha: popAt(t, 0.3) });
  pill(g, 'WHY NOT HERE?', WX, GY() - 580, pw(info, 'sitting', 1.4, t), { size: 40 });
}, [1, 1.08, 0, -40, 0, -10]);

// chapter 1
S('c01', 'paper', (g, t) => chCard(g, t, 1, "DRY CLEANING\nISN'T DRY", (g, t) => suit(g, 0, 80, 1.6)), [1, 1.04, 0, -10]);

S('c02', 'paper', (g, t, info) => {
  suit(g, 620, 560, 1.7);
  pill(g, 'DRY = NO LIQUID?', 1300, 380, pw(info, 'think', 0.3, t), { size: 50 });
  const n = pb(info, 'doesn', 2.7, t); if (n > 0) { g.save(); g.translate(1300, 650); g.scale(n, n); g.rotate(-0.12); box(g, -240, -90, 480, 180, 20, RED); box(g, -224, -74, 448, 148, 14, '#ff7a70'); hand(g, 'NOPE', 0, 12, { size: 120, color: CREAM }); g.restore(); }
}, [1, 1.05, 0, -15]);

S('c03', 'paper', (g, t) => {
  box(g, 560, 520, 800, 400, 30, STEEL); box(g, 600, 560, 720, 320, 20, '#d6cfe8');
  const k = ease.inOut(prog(t, 0.3, 1.4));
  g.save(); g.beginPath(); g.rect(600, 560, 720, 320); g.clip(); suit(g, 960, lerp(300, 720, k), 1.2);
  g.fillStyle = alpha(PURP, 0.55); g.beginPath(); g.moveTo(600, 640); for (let i = 0; i <= 18; i++) g.lineTo(600 + i * 40, 640 + Math.sin(t * 5 + i) * 8); g.lineTo(1320, 880); g.lineTo(600, 880); g.closePath(); g.fill(); g.restore();
  if (k < 0.6) suit(g, 960, lerp(300, 720, k), 1.2);
  pill(g, 'SOAKED IN LIQUID', 960, 230, ease.out(prog(t, 1.2, 1.6)), { size: 44 });
}, [1, 1.05, 0, -10]);

S('c04', 'paper', (g, t) => {
  box(g, 560, 420, 800, 440, 30, STEEL); box(g, 600, 460, 720, 360, 20, alpha(PURP, 0.45));
  box(g, 700, 300, 520, 110, 20, CREAM); hand(g, 'NOT WATER', 960, 362, { size: 70 });
  noWater(g, 960, 650, 1.2, popAt(t, 0.4));
}, [1, 1.05, 0, 0]);

S('c05', 'paper', (g, t, info) => {
  pill(g, '1800s', 960, 180, popAt(t, 0.1), { size: 60, bg: '#e8dcc0' });
  gasCan(g, 760, 860, 1.6);
  const f = pb(info, 'fire', 2.4, t); if (f > 0) { flame(g, 1120, 700, 1.6 * f, t); flame(g, 1260, 760, 1.0 * f, t + 1); soft(g, 1180, 650, 300, ORG, 0.35 * f); }
  pill(g, 'GASOLINE', 760, 520, pw(info, 'gasoline', 1.6, t), { size: 44 });
}, [1, 1.05, 0, -10]);

S('c06', 'paper', (g, t, info) => {
  line(g, [[200, 860], [1720, 860]], 8, INK);
  [['1800s', 360, 0], ['1930s', 960, 'thirties'], ['1940s', 1400, 'forties']].forEach(([l, x, w], i) => { const a = i === 0 ? 1 : pb(info, w, 1.0 + i, t); blob(g, x, 860, 18, 18, a > 0 ? INK : '#c9cdd8'); hand(g, l, x, 930, { size: 46, alpha: 0.4 + 0.6 * clamp(a) }); });
  const b = pb(info, 'chemical', 3.4, t); if (b > 0) { g.save(); g.translate(1180, 780); g.scale(b, b); barrel(g, 0, 0, 1.6, PURP, 'PERC'); g.restore(); }
  hand(g, 'perchloroethylene', 1180, 280, { size: 60, color: PURP, alpha: pw(info, 'perchloroethylene', 4.6, t) });
  gasCan(g, 360, 760, 0.9);
}, [1, 1.04, 0, -10]);

S('c07', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, wt(info, 'grease', 0.8) - 0.2, wt(info, 'grease', 0.8) + 0.8));
  shirt(g, 600, 520, 2.6, CREAM, 0, { stain: 1 - k });
  barrel(g, 1000, 760, 0.8, PURP, 'PERC');
  if (k > 0 && k < 1) sparkle(g, 640, 560, 1, 1 - k);
  if (k >= 1) ok(g, 600, 260, 2, 1);
  const b = pw(info, 'burn', 1.8, t); if (b > 0) { flame(g, 1450, 600, 1.4, t); cross(g, 1450, 540, 130, ease.inOut(prog(t, wt(info, 'burn', 1.8), wt(info, 'burn', 1.8) + 0.5))); }
  pill(g, 'BEATS GASOLINE', 1450, 860, pw(info, 'beats', 2.4, t), { size: 40 });
}, [1, 1.05, 0, -10]);

S('c08', 'paper', (g, t, info) => {
  puff(g, 1300, 300, 420, '#b8b2c6');
  toon(g, { x: 700, y: GY(), t, look: 0.6, expr: 'o', surprise: 0.4, hands: { front: [70, -340], back: [-60, -330] } });
  warn(g, 1250, 640, 1.8, popAt(t, 0.3));
  pill(g, 'PEOPLE', 1100, 860, pw(info, 'people', 1.1, t), { size: 40, bg: '#ffb8a8' }); pill(g, 'AIR', 1420, 860, pw(info, 'air', 1.8, t), { size: 40, bg: '#ffb8a8' });
}, [1, 1.05, 0, -10]);

S('c09', 'paper', (g, t, info) => {
  line(g, [[300, 620], [1620, 620]], 10, INK);
  const a = pb(info, '1991', 1.6, t), b = pb(info, '2023', 5.2, t);
  pill(g, 'CALIFORNIA', 960, 220, popAt(t, 0.1), { size: 56, bg: YEL });
  barrel(g, 960, 520, 0.8, PURP, 'PERC');
  if (a > 0) { blob(g, 520, 620, 24, 24, RED); hand(g, '1991', 520, 720, { size: 70 }); pill(g, 'TOXIC', 520, 840, a, { size: 44, bg: '#ff8a7e' }); }
  if (b > 0) { blob(g, 1400, 620, 24, 24, GRN); hand(g, '2023', 1400, 720, { size: 70 }); pill(g, 'PHASED OUT', 1400, 840, b, { size: 44, bg: '#b6ecb0' }); cross(g, 960, 410, 120, ease.inOut(prog(t, wt(info, '2023', 5.2), wt(info, '2023', 5.2) + 0.5))); }
}, [1, 1.04, 0, -10]);

S('c10', 'paper', (g, t) => {
  const a = popAt(t, 0.2); g.save(); g.translate(960, 540); g.scale(a, a); g.rotate(-0.03);
  box(g, -560, -260, 1120, 520, 30, CREAM); hand(g, 'dry  (in dry cleaning)', -480, -150, { size: 56, align: 'left', color: SLATE });
  hand(g, '= NO WATER', -480, 20, { size: 150, align: 'left', shadow: alpha(BLUE, 0.6) }); line(g, [[-480, 140], [480, 140]], 4, '#c9cdd8'); g.restore();
}, [1, 1.05, 0, 0]);

S('c11', 'paper', (g, t, info) => {
  toon(g, { x: 380, y: GY(), t, look: 0.7, expr: 'flat', hands: { front: [60, -330] } });
  const B = [[820, PURP], [1160, ORG], [1500, AQUA]];
  B.forEach(([x, c], i) => { const a = popAt(t, wt(info, 'liquid', 1.6) - 0.3 + i * 0.4); if (a <= 0) return; g.save(); g.translate(x, 860); g.scale(a, a);
    g.fillStyle = alpha('#ffffff', 0.7); g.beginPath(); g.moveTo(-90, -300); g.lineTo(90, -300); g.lineTo(90, 0); g.lineTo(-90, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    box(g, -86, -150, 172, 148, 6, alpha(c, 0.7)); hand(g, '?', 0, -380, { size: 90 }); g.restore(); });
  pill(g, 'SAFEST?', 1160, 260, pw(info, 'safest', 4.0, t), { size: 48 });
}, [1, 1.05, 0, -10]);

S('c12', 'paper', (g, t, info) => {
  box(g, 1020, 260, 700, 400, 26, CREAM);
  [['CHEAP', 'cheap', 0.8], ['FLOATS AWAY', 'floats', 1.6]].forEach(([l, w, fb], i) => { const a = pb(info, w, fb, t); hand(g, l, 1180, 380 + i * 150, { size: 64, align: 'left', alpha: 0.35 + 0.65 * clamp(a) }); ok(g, 1110, 370 + i * 150, 1.1, a); });
  const b = pw(info, 'breathing', 3.6, t);
  toon(g, { x: 480, y: GY(), t, look: 0.8, expr: b > 0 ? 'o' : 'smile' });
  if (b > 0) { gasCloud(g, 700 + b * 80, 480, 140, t, '#dfe6f2', b); molecule(g, 780, 480, 0.6 * b, 'co2', t * 0.5); }
}, [1, 1.05, 0, -10]);
