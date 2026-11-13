// fails.js — props for the "7 Print Fails" video (sketchbook style).
import { E, ease, prog, clamp, lerp, shade, alpha, mix } from '/engine/core.js';
import { INK, bg, blob, flat, box, sbox, line, curve, soft, pill, hand, wt } from '/engine/sketch-kit.js';
import { spool, printer, thermo, nozzle, gear, drop, check, cross, arrow, bubble } from './props.js';
import { paper } from './sets.js';

export const PART = '#5cc46a', PART2 = '#ff8a3d', PETG = '#4f9bd8', RED = '#ff5a4e', YEL = '#ffd23f', CREAM = '#fff8ec', SLATE = '#5a6390';
export const pw = (info, word, fb, t, d = 0.3) => { const w = wt(info, word, fb); return ease.out(prog(t, w - 0.1, w - 0.1 + d)); };
export const pb = (info, word, fb, t, d = 0.35) => { const w = wt(info, word, fb); return ease.outBack(prog(t, w - 0.1, w - 0.1 + d)); };
export const popAt = (t, t0, d = 0.35) => ease.outBack(prog(t, t0, t0 + d));
// deterministic pseudo-random
export const rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// ---------- printed parts (x = centre, by = bottom) ----------
function layerLines(g, x0, y0, w, h, col, step = 16, from = 0) {
  g.strokeStyle = alpha(shade(col, -0.35), 0.55); g.lineWidth = 2;
  for (let y = y0 + h - step; y > y0 + 4; y -= step) { if (y0 + h - y < from) continue; g.beginPath(); g.moveTo(x0 + 6, y); g.lineTo(x0 + w - 6, y); g.stroke(); }
}
export function block(g, x, by, w, h, col = PART, o = {}) {
  if (h <= 2) return;
  sbox(g, x - w / 2, by - h, w, h, o.r ?? 8, col, 0.14, 0.22); layerLines(g, x - w / 2, by - h, w, h, col, o.step || 16);
}
// elephant foot: flare k (0..1) on the bottom few layers
export function footBlock(g, x, by, w, h, col, k = 0, bevel = 0) {
  const f = 26 * k, fh = 34;
  g.fillStyle = shade(col, -0.05); g.beginPath();
  g.moveTo(x - w / 2, by - fh - 6); g.quadraticCurveTo(x - w / 2 - f * 0.4, by - fh * 0.4, x - w / 2 - f, by);
  g.lineTo(x + w / 2 + f, by); g.quadraticCurveTo(x + w / 2 + f * 0.4, by - fh * 0.4, x + w / 2, by - fh - 6); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  block(g, x, by - (k > 0 ? 6 : 0), w, h - (k > 0 ? 6 : 0), col);
  if (bevel > 0) { g.fillStyle = '#f3ead8'; const b = 22 * bevel; g.beginPath(); g.moveTo(x - w / 2 - f - 2, by + 1); g.lineTo(x - w / 2 + b, by + 1); g.lineTo(x - w / 2 - 2, by - b - 4); g.closePath(); g.fill(); g.beginPath(); g.moveTo(x + w / 2 + f + 2, by + 1); g.lineTo(x + w / 2 - b, by + 1); g.lineTo(x + w / 2 + 2, by - b - 4); g.closePath(); g.fill(); line(g, [[x - w / 2 + b, by], [x - w / 2, by - b]], 4, INK); line(g, [[x + w / 2 - b, by], [x + w / 2, by - b]], 4, INK); }
}
// tower that has shifted sideways by off px above fraction frac of its height
export function shiftTower(g, x, by, w, h, col, off = 0, frac = 0.5, ghost = 0) {
  const h1 = h * frac; block(g, x, by, w, h1, col);
  if (ghost > 0) { g.save(); g.globalAlpha *= ghost; g.setLineDash([12, 10]); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x - w / 2, by - h, w, h - h1); g.setLineDash([]); g.restore(); }
  block(g, x + off, by - h1, w, h - h1, col);
}
// tower that goes gappy above frac (k 0..1 how bad)
export function gappyTower(g, x, by, w, h, col, frac = 0.5, k = 1, upTo = 1) {
  const h1 = h * frac, hh = h * upTo; block(g, x, by, w, Math.min(h1, hh), col);
  if (hh <= h1) return;
  const y0 = by - hh, y1 = by - h1;
  for (let y = y1 - 14, i = 0; y > y0; y -= 14, i++) {
    const segs = 6; for (let s = 0; s < segs; s++) { if (rnd(i * 7 + s) < k * 0.45) continue; const sx = x - w / 2 + s * (w / segs); box(g, sx + 2, y, w / segs - 4 * k - 2, 10 - 4 * k, 4, alpha(col, 1 - k * 0.35)); }
  }
}
// warped plate seen from the side: lift = corner rise in px
export function chip(g, x, by, w, th, col, lift = 0) {
  g.fillStyle = col; g.beginPath(); g.moveTo(x - w / 2, by - lift); g.quadraticCurveTo(x, by + lift * 0.5, x + w / 2, by - lift);
  g.lineTo(x + w / 2, by - lift - th); g.quadraticCurveTo(x, by + lift * 0.5 - th, x - w / 2, by - lift - th); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 3.5; g.stroke();
  g.strokeStyle = alpha(shade(col, -0.35), 0.5); g.lineWidth = 2; for (let k = 1; k < 3; k++) { const yy = -th * k / 3; g.beginPath(); g.moveTo(x - w / 2 + 6, by - lift + yy); g.quadraticCurveTo(x, by + lift * 0.5 + yy, x + w / 2 - 6, by - lift + yy); g.stroke(); }
}
// a wall with a raised "A" and echo ripples to its right (k 0..1)
export function rippleWall(g, x, y, w, h, col, k = 1, letter = 'A') {
  sbox(g, x, y, w, h, 14, col, 0.1, 0.12); layerLines(g, x, y, w, h, col, 18);
  hand(g, letter, x + w * 0.24, y + h * 0.52, { size: h * 0.6, color: shade(col, -0.3) });
  for (let i = 0; i < 5; i++) { const xx = x + w * 0.42 + i * 46, a = k * (1 - i * 0.17); if (a <= 0) continue; g.strokeStyle = alpha(shade(col, -0.4), a); g.lineWidth = 5; g.beginPath(); for (let yy = y + h * 0.15; yy < y + h * 0.88; yy += 8) g.lineTo(xx + Math.sin(yy * 0.08 + i) * 3, yy); g.stroke(); }
}
// two towers + strings (k = how stringy 0..1)
export function stringTowers(g, cx, by, gap, h, col, k = 1, t = 0) {
  block(g, cx - gap / 2, by, 110, h, col); block(g, cx + gap / 2, by, 110, h, col);
  const n = Math.round(9 * k);
  for (let i = 0; i < n; i++) { const y = by - h * (0.2 + 0.75 * rnd(i + 3)), sag = 20 + 50 * rnd(i + 9); g.strokeStyle = alpha(col, 0.85); g.lineWidth = 2.2; g.beginPath(); g.moveTo(cx - gap / 2 + 55, y); g.quadraticCurveTo(cx, y + sag + Math.sin(t * 2 + i) * 4, cx + gap / 2 - 55, y + 10 * rnd(i)); g.stroke(); }
}
// spaghetti nest: k = amount 0..1, deterministic scribble loops
export function nest(g, cx, cy, r, col = PART, k = 1, t = 0) {
  const n = Math.round(46 * k); g.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const a = rnd(i) * 6.28, rr = r * (0.2 + 0.8 * rnd(i + 50)), x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.5, lr = 22 + 40 * rnd(i + 99);
    g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(x, y, lr, lr * 0.6, rnd(i + 7) * 3, 0, 5.2); g.stroke();
    g.strokeStyle = shade(col, (rnd(i + 3) - 0.5) * 0.3); g.lineWidth = 5; g.beginPath(); g.ellipse(x, y, lr, lr * 0.6, rnd(i + 7) * 3, 0, 5.2); g.stroke();
  }
}
// box with an open top + lid
export function boxPart(g, x, by, w, h, col, flare = 0, bevel = 0) { footBlock(g, x, by, w, h, col, flare, bevel); box(g, x - w / 2 + 14, by - h + 4, w - 28, 14, 6, shade(col, -0.25)); }
export function lid(g, x, y, w, col) { box(g, x - w / 2 - 14, y - 44, w + 28, 44, 10, shade(col, 0.05)); box(g, x - w / 2 - 14, y - 44, 22, 70, 6, shade(col, -0.05)); box(g, x + w / 2 - 8, y - 44, 22, 70, 6, shade(col, -0.05)); }

// ---------- fail icons (each fits a ~240 box, (x,y) = bottom centre) ----------
export const FAILS = [
  { key: 'ghost', name: 'GHOSTING', n: 7 }, { key: 'foot', name: 'ELEPHANT FOOT', n: 6 }, { key: 'string', name: 'STRINGING', n: 5 },
  { key: 'under', name: 'UNDER-EXTRUSION', n: 4 }, { key: 'shift', name: 'LAYER SHIFT', n: 3 }, { key: 'warp', name: 'WARPING', n: 2 }, { key: 'spag', name: 'SPAGHETTI', n: 1 },
];
export const FK = Object.fromEntries(FAILS.map(f => [f.key, f]));
export function failIcon(g, key, x, y, s = 1, t = 0, col = PART) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (key === 'ghost') rippleWall(g, -110, -190, 220, 190, col, 1);
  else if (key === 'foot') footBlock(g, 0, 0, 150, 180, col, 1);
  else if (key === 'string') stringTowers(g, 0, 0, 200, 190, col, 1, t);
  else if (key === 'under') gappyTower(g, 0, 0, 140, 210, col, 0.45, 1);
  else if (key === 'shift') shiftTower(g, -20, 0, 130, 210, col, 50, 0.5);
  else if (key === 'warp') chip(g, 0, -10, 240, 36, col, 50);
  else if (key === 'spag') nest(g, 0, -70, 110, col, 0.7, t);
  g.restore();
}

// chapter card: big icon left, circled number, name
export function chapterCard(g, t, key, sub) {
  paper(g); const f = FK[key], pop = ease.outBack(prog(t, 0, 0.4));
  g.save(); g.translate(560, 760); g.scale(pop * 2.1, pop * 2.1); g.rotate(Math.sin(t * 1.5) * 0.02); failIcon(g, key, 0, 0, 1, t); g.restore();
  const a = ease.out(prog(t, 0.15, 0.5)); g.save(); g.globalAlpha *= a;
  blob(g, 1010, 300, 74, 74, YEL); hand(g, '#' + f.n, 1010, 306, { size: 96 });
  hand(g, f.name, 940, 540, { size: f.name.length > 10 ? 118 : f.name.length > 8 ? 150 : 190, align: 'left', shadow: alpha(PART, 0.8) });
  hand(g, sub || `fail ${8 - f.n} of 7`, 944, 700, { size: 54, align: 'left', color: SLATE });
  g.restore();
}

// ---------- tools & bits ----------
export function magnifier(g, x, y, r, inside) {
  if (inside) { g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.fillStyle = '#fbf6ea'; g.fillRect(x - r, y - r, r * 2, r * 2); inside(g); g.restore(); }
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.strokeStyle = '#8a93ab'; g.lineWidth = 8; g.stroke();
  line(g, [[x + r * 0.72, y + r * 0.72], [x + r * 1.3, y + r * 1.3]], 34, '#8a5a34');
}
export function slicer(g, x, y, w, rows, t, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a;
  const h = 110 + rows.length * 120; box(g, x, y, w, h, 18, '#e8ecf4'); box(g, x, y, w, 64, 18, SLATE); hand(g, 'SLICER', x + 34, y + 34, { size: 40, align: 'left', color: CREAM });
  for (const c of [0, 1, 2]) flat(g, x + w - 40 - c * 36, y + 32, 9, 9, ['#ff5a4e', '#ffd23f', '#5cc46a'][c]);
  rows.forEach((r, i) => {
    const yy = y + 130 + i * 120, v = lerp(r.v0, r.v1, ease.inOut(prog(t, r.t0 ?? 0, r.t1 ?? 0.6)));
    hand(g, r.label, x + 34, yy, { size: 40, align: 'left' });
    if (r.toggle) { const on = v > 0.5; box(g, x + w - 170, yy - 26, 120, 52, 26, on ? PART : '#c9cdd8'); blob(g, x + w - 170 + (on ? 94 : 26), yy, 22, 22, CREAM); return; }
    const sx = x + 34, sw = w - 68, sy = yy + 46; box(g, sx, sy - 7, sw, 14, 7, '#c9cdd8'); box(g, sx, sy - 7, sw * v, 14, 7, r.col || PETG); blob(g, sx + sw * v, sy, 22, 22, CREAM);
    if (r.arrow) { const d = r.v1 < r.v0 ? 1 : -1; const ax = x + w - 60; line(g, [[ax, yy - 22 * d], [ax, yy + 22 * d]], 6, r.col || PETG); line(g, [[ax - 14, yy + 8 * d], [ax, yy + 22 * d], [ax + 14, yy + 8 * d]], 6, r.col || PETG); }
  });
  g.restore();
}
export function screwdriver(g, x, y, rot = 0, s = 1) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); line(g, [[0, 0], [0, 150]], 10, '#8a93ab'); box(g, -26, 150, 52, 150, 22, RED); g.restore(); }
export function moon(g, x, y, r) { blob(g, x, y, r, r, '#fff3c4'); flat(g, x + r * 0.45, y - r * 0.2, r * 0.8, r * 0.8, '#2b3358'); }
export function mug(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); sbox(g, -40, -90, 80, 90, 12, '#ff8a3d'); g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(44, -46, 24, -1.4, 1.4); g.stroke(); g.restore(); }
export function steam(g, x, y, t, a = 1, col = '#ffffff') { for (let i = 0; i < 3; i++) { const p = (t * 0.7 + i / 3) % 1; g.save(); g.globalAlpha *= a * (1 - p); g.strokeStyle = col; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k < 5; k++) g.lineTo(x + (i - 1) * 22 + Math.sin(k + t * 4 + i) * 8, y - p * 80 - k * 18); g.stroke(); g.restore(); } }
export function dryer(g, x, y, s = 1, label = '', a = 1, t = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); sbox(g, -170, -300, 340, 300, 26, '#e8ecf4'); box(g, -140, -270, 280, 200, 18, '#cfe0ee');
  box(g, -90, -50, 180, 34, 10, '#262b40'); if (label) hand(g, label, 0, -32, { size: 26, color: '#ffb020', alpha: a });
  soft(g, 0, -170, 160, '#ffb020', 0.25 * a); g.restore();
}
export function heatGun(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); sbox(g, -40, -40, 220, 80, 30, '#ff8a3d'); box(g, 180, -26, 70, 52, 10, '#8a93ab'); box(g, -10, 30, 60, 140, 20, '#3a4166'); g.restore(); }
export function speedo(g, x, y, r, k) {
  blob(g, x, y, r, r, CREAM); g.lineCap = 'round';
  for (const [a0, a1, c] of [[Math.PI, Math.PI * 1.55, '#5cc46a'], [Math.PI * 1.55, Math.PI * 1.8, YEL], [Math.PI * 1.8, Math.PI * 2, RED]]) { g.strokeStyle = c; g.lineWidth = r * 0.16; g.beginPath(); g.arc(x, y, r * 0.78, a0, a1); g.stroke(); }
  const a = Math.PI * (1 + clamp(k)); line(g, [[x, y], [x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7]], 10, INK); blob(g, x, y, r * 0.1, r * 0.1, INK);
}
export function camIcon(g, x, y, s = 1, rec = 0) { g.save(); g.translate(x, y); g.scale(s, s); sbox(g, -90, -60, 180, 120, 22, '#3a4166'); blob(g, 0, 0, 44, 44, '#262b40'); blob(g, 0, 0, 22, 22, '#8fe8ff'); if (rec > 0.5) blob(g, 62, -38, 12, 12, RED); g.restore(); }
export function trash(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#8a93ab'; g.beginPath(); g.moveTo(-90, -230); g.lineTo(90, -230); g.lineTo(70, 0); g.lineTo(-70, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3.5; g.stroke(); for (const xx of [-40, 0, 40]) line(g, [[xx, -200], [xx * 0.85, -30]], 5, '#5a6390'); box(g, -104, -256, 208, 30, 12, '#5a6390'); g.restore(); }
export function bulb(g, x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; soft(g, x, y, 160 * s, YEL, 0.5); blob(g, x, y, 60 * s, 64 * s, YEL); box(g, x - 28 * s, y + 52 * s, 56 * s, 40 * s, 8, '#8a93ab'); g.restore(); }
export function motor(g, x, y, s = 1, jolt = 0) { g.save(); g.translate(x + jolt * 14 * Math.sin(jolt * 40), y); g.scale(s, s); sbox(g, -110, -110, 220, 220, 20, '#4a5068'); box(g, -80, -80, 160, 160, 14, '#5a6390'); blob(g, 0, 0, 36, 36, '#8a93ab'); line(g, [[0, 0], [0, -150]], 16, '#8a93ab'); g.restore(); }
export function eleFoot(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -120, -600, 240, 560, 60, '#9aa1b5'); g.fillStyle = '#9aa1b5'; g.beginPath(); g.ellipse(0, -30, 140, 40, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); for (const tx of [-80, 0, 80]) blob(g, tx, -14, 34, 20, CREAM); for (let i = 0; i < 4; i++) curve(g, [-90, -200 - i * 90], [0, -185 - i * 90], [90, -200 - i * 90], 4, '#6a7188'); g.restore(); }
export function spider(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); line(g, [[0, -400], [0, -30]], 2, INK); for (const k of [-1, 1]) for (let i = 0; i < 4; i++) curve(g, [0, 0], [k * 40, -24 + i * 12], [k * 60, 20 + i * 10], 5, INK); blob(g, 0, 0, 30, 26, '#262b40'); flat(g, -9, -6, 6, 6, '#fff'); flat(g, 9, -6, 6, 6, '#fff'); g.restore(); }
export function caliper(g, x, y, s = 1, open = 0.5) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -20, -30, 420, 40, 6, '#c9cdd8'); for (let i = 0; i < 20; i++) line(g, [[i * 20, -30], [i * 20, -16 - (i % 5 ? 0 : 8)]], 2, INK); box(g, -30, -30, 30, 120, 6, '#a8afc2'); box(g, 40 + open * 300, -50, 60, 140, 8, '#a8afc2'); g.restore(); }
export function sticky(g, str, x, y, rot = 0, col = YEL, size = 44, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); box(g, -130, -110, 260, 220, 6, col); hand(g, str, 0, 0, { size }); g.restore(); }
export function acUnit(g, x, y, s = 1, t = 0, on = 1) { g.save(); g.translate(x, y); g.scale(s, s); sbox(g, -170, -90, 340, 180, 20, '#e8ecf4'); for (let i = 0; i < 5; i++) line(g, [[-140, 30 + i * 10], [140, 30 + i * 10]], 3, '#8a93ab'); g.restore(); if (on > 0) for (let i = 0; i < 4; i++) { const p = (t * 0.9 + i / 4) % 1; g.save(); g.globalAlpha *= on * (1 - p); g.strokeStyle = '#8fd0f0'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 120 * s + i * 70 * s, y + 100 * s + p * 40); g.quadraticCurveTo(x - 60 * s + i * 70 * s + p * 200, y + 200 * s + p * 120, x + i * 60 * s + p * 380, y + 260 * s + p * 160); g.stroke(); g.restore(); } }
export function enclosure(g, cx, by, s, k = 1, warm = 0) { if (k <= 0) return; const yy = lerp(-700, 0, ease.out(k)); g.save(); g.translate(cx, by + yy); g.scale(s, s); g.fillStyle = alpha('#cfe8f6', 0.35); g.fillRect(-280, -560, 560, 560); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-280, -560, 560, 560); box(g, -290, -580, 580, 30, 8, '#8a93ab'); if (warm > 0) soft(g, 0, -260, 300, '#ff8a3d', 0.3 * warm); g.restore(); }
export function stopwatch(g, x, y, r, k) { blob(g, x, y - r - 20, 22, 18, '#8a93ab'); blob(g, x, y, r, r, CREAM); g.fillStyle = alpha(PETG, 0.5); g.beginPath(); g.moveTo(x, y); g.arc(x, y, r * 0.85, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(k)); g.closePath(); g.fill(); line(g, [[x, y], [x + Math.cos(-Math.PI / 2 + Math.PI * 2 * k) * r * 0.75, y + Math.sin(-Math.PI / 2 + Math.PI * 2 * k) * r * 0.75]], 8, INK); }
export function sponge(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); sbox(g, -90, -50, 180, 100, 20, YEL); box(g, -90, -50, 180, 30, 14, '#5cc46a'); for (let i = 0; i < 6; i++) flat(g, -60 + i * 24, 20 + (i % 2) * 10, 6, 6, '#d4a020'); g.restore(); }
export function bubbles(g, x, y, t, a = 1) { for (let i = 0; i < 6; i++) { const p = (t * 0.5 + i / 6) % 1; g.save(); g.globalAlpha *= a * (1 - p); g.strokeStyle = '#8fd0f0'; g.lineWidth = 4; g.beginPath(); g.arc(x + (rnd(i) - 0.5) * 160, y - p * 120, 10 + rnd(i + 3) * 14, 0, 7); g.stroke(); g.restore(); } }
export function catBox(g, x, y, w, h, label, col, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; sbox(g, x - w / 2, y - h, w, h, 18, col, 0.1); box(g, x - w / 2 - 14, y - h - 20, w + 28, 34, 10, shade(col, -0.15)); g.restore(); pill(g, label, x, y + 60, a, { size: 40, bg: CREAM }); }
export function bell(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = YEL; g.beginPath(); g.moveTo(-70, 40); g.quadraticCurveTo(-70, -90, 0, -90); g.quadraticCurveTo(70, -90, 70, 40); g.lineTo(90, 60); g.lineTo(-90, 60); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); blob(g, 0, 76, 20, 20, YEL); g.restore(); }
// a print head drawn big (cx, tipY = nozzle tip)
export function bigHead(g, cx, tipY, s = 1, col = '#262b40') { g.save(); g.translate(cx, tipY); g.scale(s, s); sbox(g, -110, -260, 220, 170, 18, col, 0.12); box(g, -40, -90, 80, 40, 8, '#8a93ab'); g.fillStyle = '#c9a24a'; g.beginPath(); g.moveTo(-34, -52); g.lineTo(34, -52); g.lineTo(10, 0); g.lineTo(-10, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); flat(g, 60, -200, 14, 14, '#5fe8c8'); g.restore(); }
export function bed(g, x0, x1, y, col = '#3a4166', hot = 0) { box(g, x0, y, x1 - x0, 34, 8, col); if (hot > 0) { soft(g, (x0 + x1) / 2, y + 10, (x1 - x0) * 0.55, RED, 0.35 * hot); for (let i = 0; i < 4; i++) { const xx = lerp(x0 + 60, x1 - 60, i / 3); g.save(); g.globalAlpha *= hot * 0.7; g.strokeStyle = RED; g.lineWidth = 5; g.beginPath(); g.moveTo(xx, y + 50); g.quadraticCurveTo(xx + 14, y + 70, xx, y + 90); g.stroke(); g.restore(); } } }
