// 03 — chapter 4 washing with air, chapter 5 beads (f01–g15)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, head, CAST } from '/engine/sketch-kit.js';
import { check, cross, arrow, sun } from '../props.js';
import { stopwatch } from '../fails.js';
import { S, SB } from '../lib.js';
import { BLUE, AQUA, STEEL, DARK, RED, YEL, CREAM, SLATE, GRN, ORG, PURP, TAN, pw, pb, popAt, rnd, WX, shirt, jacket, washer, co2Machine, tank, jug, drop, noWater, molecule, gasCloud, storm, germ, stink, sparkle, puff, bead, beads, hotel, trophy, filter, fiber, fish, chCard, house, priceTag } from '../wash.js';

const airSwirl = (g, x, y, w, t, a = 1, col = '#9fd0f0') => { g.save(); g.globalAlpha *= a; for (let k = 0; k < 3; k++) { g.strokeStyle = col; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 20; i++) { const p = i / 20; g.lineTo(x - w / 2 + p * w, y + (k - 1) * 60 + Math.sin(p * 7 + t * 4 + k) * 20); } g.stroke(); } g.restore(); };

S('f01', 'paper', (g, t, info) => {
  chCard(g, t, 4, 'WASHING\nWITH AIR', (g, t) => { washer(g, 0, 200, 0.9, { t, inside: (g, t) => airSwirl(g, 0, 0, 180, t, 1, '#6fb8ff') }); });
  pill(g, 'MARCH 2006 · JAPAN', 1200, 860, pw(info, 'march', 0.2, t), { size: 36, bg: '#ffb8a8' }); pill(g, 'SANYO "AQUA"', 1640, 860, pw(info, 'aqua', 3.4, t), { size: 36, bg: AQUA });
}, [1, 1.04, 0, -10]);

S('f02', 'laundry', (g, t, info) => {
  washer(g, WX, GY(), 1.25, { t, water: 0.45, label: 'NORMAL WASH', labelA: pw(info, 'water', 2.6, t), labelBg: AQUA });
}, [1.0, 1.08, 0, -50, 0, -20]);

SB('f03', 'laundry', (g, t, info) => {
  const cx = 960, cy = 520;
  box(g, cx - 640, cy - 200, 1280, 400, 40, '#dfe5ef'); flat(g, cx - 340, cy, 170, 60, '#8fe8ff');
  const pr = pw(info, 'air', 1.2, t), bx = cx + 300;
  box(g, bx - 200, cy - 90, 400, 180, 90, pr > 0 ? '#6fb8ff' : '#c9cdd8'); hand(g, 'AIR WASH', bx, cy + 10, { size: 64, color: pr > 0 ? CREAM : INK });
  if (pr > 0) soft(g, bx, cy, 300, '#6fb8ff', 0.4 * pr);
  pill(g, 'FIRST HOME DRUM WASHER TO CLEAN WITH AIR', cx, cy + 340, pw(info, 'first', 3.4, t), { size: 36, bg: YEL });
});

S('f04', 'paper', (g, t, info) => {
  const a = popAt(t, 0.2), k = ease.inOut(prog(t, wt(info, 'three', 2.4) - 0.2, wt(info, 'three', 2.4) + 0.6));
  if (k < 1) { g.save(); g.globalAlpha *= 1 - k; molecule(g, 760, 500, 2.0 * a, 'o2'); hand(g, 'OXYGEN  (O2)', 760, 760, { size: 56 }); g.restore(); }
  if (k > 0) { g.save(); g.globalAlpha *= k; molecule(g, 960, 500, 2.2, 'o3'); hand(g, 'OZONE  (O3)', 960, 760, { size: 70 }); g.restore(); }
  if (k < 0.5 && t > wt(info, 'three', 2.4) - 1.5) bead(g, lerp(1400, 1060, k * 2), 300, 60, '#6fb8ff');
  pill(g, '3 ATOMS INSTEAD OF 2', 960, 920, pw(info, 'instead', 3.4, t), { size: 40 });
}, [1, 1.05, 0, 0]);

S('f05', 'paper', (g, t, info) => {
  const fl = (t > 0.8 && t < 1.4) || (t > 1.9 && t < 2.2) ? 1 : 0;
  storm(g, 1250, 260, 1.3, t, fl); if (fl) soft(g, 1250, 400, 500, YEL, 0.25);
  const sn = pw(info, 'smell', 2.4, t);
  toon(g, { x: 560, y: GY(), t, look: 0.7, expr: sn > 0 ? 'smile' : 'o' });
  if (sn > 0) for (let i = 0; i < 3; i++) curve(g, [1100 - i * 20, 520 + i * 60], [900, 450 + i * 60 + Math.sin(t * 4 + i) * 20], [700, 360 + i * 30], 6, alpha('#6fb8ff', sn));
  pill(g, 'THAT CLEAN SMELL = PARTLY OZONE', 1250, 860, pw(info, 'ozone', 4.0, t), { size: 36, bg: AQUA });
}, [1, 1.05, 0, -10]);

S('f06', 'sky', (g, t, info) => {
  g.fillStyle = '#1d2a5a'; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 1.32); // space
  for (let i = 0; i < 30; i++) flat(g, rnd(i) * 1920, rnd(i + 3) * 300, 3, 3, '#fff3c4');
  g.strokeStyle = alpha('#6fb8ff', 0.85); g.lineWidth = 50; g.beginPath(); g.arc(960, 2400, 1950, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  blob(g, 960, 2400, 1880, 1880, '#5cc46a'); g.save(); g.beginPath(); g.arc(960, 2400, 1880, 0, 7); g.clip(); flat(g, 700, 640, 300, 60, BLUE); flat(g, 1400, 600, 260, 50, BLUE); g.restore();
  sun(g, 1700, 120, 70, t);
  const k = ease.inOut(prog(t, 0.6, 2.2));
  for (let i = 0; i < 4; i++) { const x0 = 1650 - i * 80, y0 = 180, x1 = lerp(x0, 1100 - i * 120, k), y1 = lerp(y0, 440 - i * 10, k); line(g, [[x0, y0], [x1, y1]], 8, alpha(PURP, 0.8)); if (k > 0.98) line(g, [[x1, y1], [x1 + 60, y1 - 90]], 8, alpha(PURP, 0.5)); }
  pill(g, 'OZONE LAYER', 520, 360, pw(info, 'layer', 1.6, t), { size: 40, bg: AQUA });
  pill(g, 'BLOCKS UV', 1250, 260, pw(info, 'ultraviolet', 2.8, t), { size: 40, bg: '#d9c2f0' });
}, [1, 1.04, 0, -10]);

S('f07', 'paper', (g, t, info) => {
  const c = pw(info, 'irritates', 1.6, t);
  toon(g, { x: 700, y: GY(), t, look: 0.5, expr: c > 0 ? 'o' : 'flat', surprise: c * 0.3, hands: { front: [70, -340] } });
  for (let i = 0; i < 8; i++) { const p = (t * 0.3 + i / 8) % 1; molecule(g, 900 + rnd(i) * 600 + Math.sin(t + i) * 30, 300 + rnd(i + 4) * 400, 0.45, 'o3', t + i); }
  pill(g, 'GROUND LEVEL', 1250, 180, popAt(t, 0.2), { size: 40 }); pill(g, 'IRRITATES LUNGS', 1250, 860, c, { size: 44, bg: '#ffb8a8' });
  if (c > 0) for (let i = 0; i < 3; i++) line(g, [[860 + i * 20, 470 - i * 30], [900 + i * 30, 440 - i * 40]], 6, INK);
}, [1, 1.05, 0, -10]);

S('f08', 'paper', (g, t, info) => {
  const G = [[700, 400, 'germs', 1.2], [1000, 620, 'germs', 1.6], [1300, 380, 'molecules', 2.6], [1450, 680, 'smell', 3.2]];
  G.forEach(([x, y, w, fb], i) => { const tw = wt(info, w, fb) + i * 0.15, hitK = clamp((t - tw) / 0.5), mk = clamp((t - tw + 0.8) / 0.8);
    if (i < 2) germ(g, x, y, 1.3, t, '#7cd36d', hitK); else { if (hitK < 1) { g.save(); g.globalAlpha *= 1 - hitK; stink(g, x, y + 60, t, 1); blob(g, x, y + 80, 40, 40, '#a0c060'); g.restore(); } }
    if (mk > 0 && mk < 1) molecule(g, lerp(200, x, mk), lerp(200 + i * 100, y, mk), 0.5, 'o3', t * 3); if (hitK > 0 && hitK < 1) sparkle(g, x, y, 1.2, 1 - hitK); });
  pill(g, 'GERMS', 850, 900, pw(info, 'germs', 1.2, t), { size: 40, bg: '#b6ecb0' }); pill(g, 'SMELLS', 1380, 900, pw(info, 'smell', 3.2, t), { size: 40, bg: '#e0e8a0' });
}, [1, 1.04, 0, -10]);

S('f09', 'laundry', (g, t, info) => {
  washer(g, WX, GY(), 1.25, { t, spin: 0.8, inside: (g, t) => { for (let i = 0; i < 3; i++) shirt(g, -40 + i * 40, 30 - i * 10, 0.55, [BLUE, RED, YEL][i], t * 0.8 + i); for (let i = 0; i < 6; i++) { const a = t * 2 + i; flat(g, Math.cos(a) * 60, Math.sin(a) * 50, 8, 8, '#6fb8ff'); } } });
  airSwirl(g, WX - 520, 520, 520, t, pw(info, 'sprayed', 0.6, t), '#6fb8ff');
  for (let i = 0; i < 5; i++) { const p = (t * 0.4 + i / 5) % 1; molecule(g, WX - 760 + p * 520, 460 + Math.sin(p * 8 + i) * 60, 0.35, 'o3', t); }
  stopwatch(g, 400, 300, 110, clamp(t / 4.5)); pill(g, '~30 MIN', 400, 470, pw(info, 'half', 3.0, t), { size: 40 });
  const f = pw(info, 'fresh', 4.6, t); if (f > 0) { pill(g, 'FRESH', WX, 260, f, { size: 54, bg: '#b6ecb0' }); sparkle(g, WX + 230, 380, 1, f); }
}, [1, 1.05, 0, -30]);

S('f10', 'paper', (g, t) => { noWater(g, 960, 520, 3.0, popAt(t, 0.05)); hand(g, 'NO WATER AT ALL', 960, 920, { size: 70, alpha: popAt(t, 0.3) }); }, [1, 1.08, 0, 0]);

S('f11', 'paper', (g, t, info) => {
  washer(g, 460, 900, 1.0, { t, water: 0.25 });
  const k = ease.inOut(prog(t, wt(info, 'kept', 2.6) - 0.2, wt(info, 'kept', 2.6) + 1.2));
  line(g, [[640, 860], [960, 860]], 24, '#c9cdd8');
  sbox(g, 1000, 540, 360, 360, 30, '#f4f6fb', 0.1); g.save(); g.beginPath(); g.rect(1020, 560, 320, 320); g.clip(); box(g, 1020, lerp(880, 640, k), 320, 300, 0, alpha(BLUE, 0.55));
  const bz = pw(info, 'bubbles', 4.6, t); for (let i = 0; i < 14; i++) { const by = 870 - ((t * 120 + rnd(i) * 300) % 260); flat(g, 1040 + rnd(i + 2) * 280, by, 9, 9, alpha('#ffffff', 0.9 * bz)); } g.restore();
  pill(g, 'SAVED RINSE WATER', 1180, 470, pw(info, 'rinse', 3.2, t), { size: 36 }); pill(g, 'OZONE BUBBLES', 1180, 960, bz, { size: 36, bg: AQUA });
  const r = pw(info, 'again', 6.2, t); if (r > 0) { curve(g, [1180, 520], [820, 220], [500, 420], 10, GRN); line(g, [[470, 380], [500, 420], [540, 390]], 10, GRN); pill(g, 'REUSED', 820, 230, r, { size: 44, bg: '#b6ecb0' }); }
}, [1, 1.04, 0, -10]);

S('f12', 'paper', (g, t, info) => {
  const L = 560, R = 1360, a = pw(info, 'water', 2.6, t);
  shirt(g, L, 520, 2.2, CREAM, 0, { stain: 1 }); airSwirl(g, L, 300, 360, t, 0.8); hand(g, 'AIR', L, 840, { size: 70 });
  cross(g, L, 520, 120, ease.inOut(prog(t, 1.2, 1.7)));
  if (a > 0) { shirt(g, R, 520, 2.2, CREAM, 0, { stain: 1 - clamp(a) }); drop(g, R, 230, 1.6); hand(g, 'WATER', R, 840, { size: 70 }); check(g, R + 200, 380, 1.6, a); }
}, [1, 1.04, 0, -10]);

S('f13', 'paper', (g, t, info) => {
  [['ODORS', 'odors', 0.6, 520], ['GERMS', 'germs', 1.2, 960]].forEach(([l, w, fb, x], i) => { const a = pb(info, w, fb, t); if (a <= 0) return; check(g, x - 120, 280, 1.2, a); hand(g, l, x + 20, 290, { size: 70, alpha: clamp(a) }); });
  const j = pw(info, 'jacket', 4.6, t), p = pw(info, 'pillow', 5.4, t);
  if (j > 0) jacket(g, 700, 680, 2.0 * j, '#8a5a34', { hood: false });
  if (p > 0) { g.save(); g.translate(1250, 700); g.scale(p, p); sbox(g, -200, -110, 400, 220, 90, '#f4f6fb', 0.1); g.restore(); }
  pill(g, "THINGS YOU'D RATHER NOT SOAK", 960, 960, pw(info, 'soak', 4.0, t), { size: 36 });
  germ(g, 1450, 300, 0.8, t, '#7cd36d', ease.inOut(prog(t, 1.4, 2.0)));
}, [1, 1.04, 0, -10]);

S('f14', 'paper', (g, t, info) => {
  pill(g, 'SANYO', 560, 540, popAt(t, 0.1), { size: 70, bg: AQUA });
  arrow(g, 820, 540, 1120, 540, clamp(prog(t, 0.5, 1.0)), INK, 10);
  pill(g, 'PANASONIC', 1380, 540, pw(info, 'panasonic', 1.2, t), { size: 70, bg: '#c9d4f0' });
  hand(g, 'later bought by', 960, 440, { size: 44, color: SLATE, alpha: popAt(t, 0.4) });
}, [1, 1.05, 0, 0]);

S('f15', 'paper', (g, t, info) => {
  g.save(); g.translate(760, 420); g.rotate(1.2 * ease.inOut(prog(t, 0.4, 1.4)));
  g.fillStyle = alpha('#ffffff', 0.8); g.beginPath(); g.moveTo(-80, -120); g.lineTo(80, -120); g.lineTo(60, 100); g.lineTo(-60, 100); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.restore();
  const k = clamp(prog(t, 1.2, 4.6));
  for (let i = 0; i < Math.floor(k * 60); i++) { const p = clamp(k * 3 - (i / 60) * 2); bead(g, 860 + rnd(i) * 80 + p * 200 * rnd(i + 3), 440 + p * 420 - (p >= 1 ? rnd(i + 8) * 60 : 0), 14); }
  pill(g, 'A LITTLE WATER', 1400, 380, pw(info, 'waterless', 1.8, t), { size: 40, bg: AQUA }); pill(g, 'BEADS', 1400, 560, pw(info, 'beads', 4.2, t), { size: 56, bg: YEL });
}, [1, 1.05, 0, -10]);

// chapter 5
S('g01', 'paper', (g, t, info) => {
  chCard(g, t, 5, 'A LITTLE WATER,\nA LOT OF BEADS', (g, t) => { washer(g, 0, 200, 0.9, { t, inside: (g, t) => { beads(g, 0, 20, 30, 80, 60, t, 1.2); drop(g, 0, -40, 0.6); } }); });
  pill(g, 'XEROS · UNIVERSITY OF LEEDS', 1340, 900, pw(info, 'leeds', 2.6, t), { size: 34, bg: '#c9d4f0' });
}, [1, 1.04, 0, -10]);

S('g02', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, wt(info, 'replace', 1.0) - 0.1, wt(info, 'beads', 2.6) + 0.2));
  box(g, 660, 700, 600, 30, 10, STEEL); box(g, 940, 730, 40, 160, 6, DARK); box(g, 800, 880, 320, 30, 8, DARK);
  for (let i = 0; i < 3; i++) { g.save(); g.globalAlpha *= 1 - k; jug(g, 760 + i * 200, 700 - k * 200, 0.9, BLUE); g.restore(); }
  if (k > 0) { g.save(); g.translate(960, 700); g.scale(k, k); g.fillStyle = CREAM; g.beginPath(); g.moveTo(-200, 0); g.lineTo(-170, -260); g.lineTo(170, -260); g.lineTo(200, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); beads(g, 0, -120, 30, 150, 90, 0, 0, 3, 16); g.restore(); }
  pill(g, 'MOST OF THE WATER → BEADS', 960, 220, pw(info, 'most', 1.0, t), { size: 44 });
}, [1, 1.05, 0, -10]);

const drumCut = (g, cx, cy, R, t, o = {}) => {
  blob(g, cx, cy, R + 30, R + 30, '#c9cdd8'); g.save(); g.beginPath(); g.arc(cx, cy, R, 0, 7); g.clip(); g.fillStyle = '#e4edf5'; g.fillRect(cx - R, cy - R, R * 2, R * 2);
  if (o.water) { g.fillStyle = alpha(BLUE, 0.4); g.fillRect(cx - R, cy + R - R * 2 * o.water, R * 2, R * 2); }
  if (o.inside) o.inside(g); g.restore(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
  if (o.holes) for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; blob(g, cx + Math.cos(a) * (R + 14), cy + Math.sin(a) * (R + 14), 8, 8, DARK); }
};

S('g03', 'paper', (g, t, info) => {
  const b = pw(info, 'beads', 0.8, t), w = pw(info, 'water', 1.8, t, 0.8), d = pw(info, 'detergent', 2.6, t);
  drumCut(g, 760, 560, 320, t, { water: 0.12 * w, inside: (g) => { beads(g, 760, 640 - (1 - b) * 400, Math.floor(40 * b), 220, 120, t, 0.8, 0, 14); if (d > 0) for (let i = 0; i < 5; i++) drop(g, 700 + i * 30, lerp(300, 800, d) - i * 20, 0.5, PURP); } });
  pill(g, 'BEADS', 1400, 360, b, { size: 44, bg: YEL }); pill(g, 'A LITTLE WATER', 1400, 540, w, { size: 44, bg: AQUA }); pill(g, 'DETERGENT', 1400, 720, d, { size: 44, bg: '#d9c2f0' });
}, [1, 1.05, 0, -10]);

S('g04', 'paper', (g, t, info) => {
  shirt(g, 960, 560, 4.0, BLUE, Math.sin(t) * 0.05);
  for (let i = 0; i < 22; i++) { const p = (t * 0.6 + rnd(i)) % 1; bead(g, 500 + p * 900, 300 + rnd(i + 5) * 500 + Math.sin(p * 9 + i) * 40, 22); }
  const k = clamp(t / 3.4); for (let i = 0; i < 14; i++) { const fly = clamp(k * 1.5 - rnd(i) * 0.6); flat(g, 860 + rnd(i + 2) * 200 + fly * (rnd(i + 9) - 0.5) * 900, 500 + rnd(i + 3) * 200 - fly * 300, 12, 9, alpha('#7a5a3a', 1 - fly)); }
  pill(g, 'DIRT OFF', 1500, 220, pw(info, 'dirt', 2.6, t), { size: 44, bg: '#b6ecb0' });
}, [1.05, 1.1, 0, -10]);

S('g05', 'paper', (g, t, info) => {
  box(g, 300, 640, 1320, 60, 20, alpha(BLUE, 0.45)); box(g, 300, 420, 1320, 220, 20, '#7ab8f0');
  for (let i = 0; i < 9; i++) bead(g, 380 + ((i * 150 + t * 120) % 1200), 600 + Math.sin(t * 3 + i) * 10, 34);
  pill(g, 'WATER = SLIDE', 700, 820, pw(info, 'lubricant', 1.4, t), { size: 46, bg: AQUA }); pill(g, 'BEADS = SCRUB', 1250, 820, pw(info, 'scrubbing', 4.2, t), { size: 46, bg: YEL });
  hand(g, 'FABRIC', 960, 535, { size: 50, color: CREAM });
}, [1, 1.04, 0, -10]);

S('g06', 'paper', (g, t, info) => {
  drumCut(g, 760, 400, 260, t, { holes: true, inside: (g) => beads(g, 760, 460, Math.floor(30 * (1 - clamp(prog(t, 0.8, 3.0)))), 160, 90, t, 1.2, 0, 14) });
  sbox(g, 560, 780, 400, 180, 26, '#dfe5ef', 0.1); hand(g, 'HOLDING TANK', 760, 1000, { size: 40 });
  const k = clamp(prog(t, 0.8, 3.0)); for (let i = 0; i < Math.floor(k * 30); i++) { const p = clamp(k * 2 - i / 30); bead(g, 620 + rnd(i) * 280, lerp(660, 900 - rnd(i + 2) * 60, p), 13); }
  pill(g, 'USED AGAIN', 1400, 600, pw(info, 'again', 4.2, t), { size: 50, bg: '#b6ecb0' });
  if (pw(info, 'again', 4.2, t) > 0) { curve(g, [960, 860], [1300, 760], [1060, 360], 10, GRN); }
}, [1, 1.05, 0, -10]);

S('g07', 'stage', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.4, 2.0)), by = GY();
  box(g, 560, by - 600 * k, 280, 600 * k, 16, BLUE); box(g, 1080, by - 180 * k, 280, 180 * k, 16, AQUA);
  hand(g, 'NORMAL WASHER', 700, by + 60, { size: 40 }); hand(g, 'XEROS', 1220, by + 60, { size: 40 });
  pill(g, 'ABOUT 70% LESS WATER', 1220, 360, pw(info, 'seventy', 1.6, t), { size: 44, bg: '#b6ecb0' });
  pill(g, "COMPANY'S CLAIM · EARLY REPORTS SAID MORE", 960, 160, pw(info, 'early', 3.4, t), { size: 32, bg: '#ffe0b0' });
}, [1, 1.04, 0, -10]);

S('g08', 'paper', (g, t, info) => {
  hotel(g, 760, 960, 1.3);
  pill(g, 'FIRST: BUSINESSES', 1400, 420, popAt(t, 0.2), { size: 44 }); pill(g, 'HOTELS', 1400, 600, pw(info, 'hotels', 1.6, t), { size: 50, bg: YEL });
}, [1, 1.05, 0, -10]);

S('g09', 'paper', (g, t, info) => {
  const a = popAt(t, 0.3); g.save(); g.translate(760, 860); g.scale(a * 2, a * 2); trophy(g, 0, 0, 1); g.restore();
  for (let i = 0; i < 4; i++) sparkle(g, 560 + i * 140, 300 + (i % 2) * 120, 0.8, popAt(t, 0.6 + i * 0.15));
  pill(g, 'BEST OF CES 2018', 1350, 420, pw(info, 'best', 1.6, t), { size: 50, bg: YEL }); pill(g, 'LAS VEGAS', 1350, 600, pw(info, 'vegas', 4.6, t), { size: 40, bg: '#ffb8a8' });
  washer(g, 1350, 1000, 0.5, { t, inside: (g, t) => beads(g, 0, 20, 20, 70, 50, t, 1) });
}, [1, 1.05, 0, -10]);

S('g10', 'paper', (g, t, info) => {
  box(g, 200, 420, 1520, 24, 6, '#9a7a50'); box(g, 200, 860, 1520, 24, 6, '#9a7a50');
  [400, 700, 1300, 1600].forEach((x, i) => washer(g, x, 860, 0.9, { t: t + i, inside: null }));
  g.save(); g.setLineDash([18, 12]); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(860, 480, 280, 370); g.setLineDash([]); g.restore();
  hand(g, '?', 1000, 690, { size: 200, color: SLATE, alpha: popAt(t, 0.6) });
  pill(g, 'NOT IN STORES', 1000, 300, pw(info, 'store', 3.0, t), { size: 44, bg: '#ffb8a8' });
}, [1, 1.05, 0, -10]);

S('g11', 'paper', (g, t) => {
  box(g, 940, 380, 40, 560, 8, STEEL);
  const r = lerp(0, Math.PI * 0.85, ease.inOut(prog(t, 0.2, 1.0)));
  g.save(); g.translate(960, 400); g.scale(Math.cos(r), 1); g.fillStyle = GRN; g.beginPath(); g.moveTo(-240, -80); g.lineTo(160, -80); g.lineTo(260, 0); g.lineTo(160, 80); g.lineTo(-240, 80); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.restore();
  hand(g, 'NEW DIRECTION', 960, 220, { size: 60, alpha: popAt(t, 0.6) });
}, [1, 1.05, 0, 0]);

S('g12', 'paper', (g, t, info) => {
  const a = popAt(t, 0.2); g.save(); g.translate(460, 540); g.scale(a, a); g.rotate(-0.05); box(g, -170, -230, 340, 460, 14, CREAM); hand(g, 'LICENSE', 0, -150, { size: 50 }); for (let i = 0; i < 5; i++) line(g, [[-120, -60 + i * 50], [120 - (i % 2) * 60, -60 + i * 50]], 6, '#c9cdd8'); g.restore();
  const m = pw(info, 'manufacturers', 2.6, t); if (m > 0) { arrow(g, 680, 520, 860, 520, clamp(m), INK, 8); for (let i = 0; i < 3; i++) { g.save(); g.translate(980 + i * 130, 560); g.scale(m * 0.6, m * 0.6); sbox(g, -90, -200, 180, 200, 10, '#c9cdd8', 0.1); box(g, -60, -280, 40, 80, 6, '#9aa3b8'); g.restore(); } }
  const f = pw(info, 'xfiltra', 4.6, t); if (f > 0) { filter(g, 1150, 860, 0.9 * f, t, 0.4); pill(g, 'XFILTRA', 1500, 860, f, { size: 44, bg: YEL }); }
}, [1, 1.04, 0, -10]);

S('g13', 'paper', (g, t, info) => {
  const k = clamp(prog(t, 0.8, 4.0));
  filter(g, 960, 480, 1.6, t, k);
  for (let i = 0; i < 6; i++) { const p = (t * 0.5 + i / 6) % 1; if (p < 0.6) fiber(g, 400 + p * 700, 480 + Math.sin(p * 9 + i) * 40, 1.2, [PURP, ORG, BLUE, RED][i % 4], p * 6); }
  pill(g, 'TINY PLASTIC FIBERS', 960, 140, pw(info, 'plastic', 1.0, t), { size: 44 });
  const v = Math.round(90 * ease.out(prog(t, wt(info, 'ninety', 5.0) - 1.4, wt(info, 'ninety', 5.0) + 0.2)));
  hand(g, v + '%+', 960, 860, { size: 120, alpha: v > 0 ? 1 : 0 }); hand(g, 'caught (company figure)', 960, 970, { size: 40, color: SLATE, alpha: v > 0 ? 1 : 0 });
}, [1, 1.04, 0, -10]);

S('g14', 'paper', (g, t, info) => {
  g.fillStyle = alpha(BLUE, 0.5); g.beginPath(); g.moveTo(-100, 620); for (let i = 0; i <= 22; i++) g.lineTo(i * 100 - 100, 620 + Math.sin(i * 0.8 + t * 2) * 14); g.lineTo(2100, 1200); g.lineTo(-100, 1200); g.closePath(); g.fill();
  for (let i = 0; i < 14; i++) { const p = (t * 0.15 + rnd(i)) % 1; fiber(g, p * 2000 - 40, 720 + rnd(i + 3) * 260, 1.3, [PURP, ORG, RED, GRN][i % 4], t + i); }
  fish(g, 700 + Math.sin(t) * 60, 820, 1.4, ORG, t); fish(g, 1300 - Math.sin(t) * 60, 900, 1.1, YEL, t);
  pill(g, 'RIVERS', 600, 320, pw(info, 'rivers', 3.0, t), { size: 44, bg: AQUA }); pill(g, 'OCEANS', 1300, 320, pw(info, 'oceans', 3.8, t), { size: 44, bg: AQUA });
}, [1, 1.05, 0, -10]);

S('g15', 'stage', (g, t, info) => {
  const C = [['GAS', AQUA], ['AIR', '#dff3ff'], ['BEADS', CREAM]];
  C.forEach(([l, c], i) => { const x = 460 + i * 500, a = popAt(t, 0.3 + i * 0.4); if (a <= 0) return; g.save(); g.translate(x, 560); g.scale(a, a); box(g, -190, -260, 380, 480, 24, c); hand(g, l, 0, -160, { size: 80 }); check(g, 0, 60, 2.2, 1); g.restore(); });
  const q = pw(info, 'holding', 3.2, t); if (q > 0) { for (let i = 0; i < 3; i++) { g.save(); g.globalAlpha *= q; line(g, [[460 + i * 500 - 190, 820 + i * 0], [460 + i * 500 + 190, 300]], 10, DARK); g.restore(); } pill(g, "WHAT'S HOLDING THEM BACK?", 960, 940, q, { size: 46, bg: '#ffb8a8' }); }
}, [1, 1.04, 0, -10]);
