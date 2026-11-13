// noz.js — props for "0.2 vs 0.4 vs 0.6 vs 0.8: Which Nozzle Should You Use?"
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { paper } from './sets.js';

export const BRASS = '#d9b24a', HSTEEL = '#5a6078', SSTEEL = '#c3cad8', RED = '#ff5a4e', YEL = '#ffd23f', GRN = '#5cc46a', BLUE = '#4f9bd8',
  ORG = '#ff8a3d', CREAM = '#fff8ec', SLATE = '#5a6390', PURP = '#a66bd8', DARK = '#3a4166';
export const SIZES = { '0.2': PURP, '0.4': GRN, '0.6': BLUE, '0.8': ORG };
const ob = (x) => ease.outBack(clamp(x));
export const popAt = (t, t0, d = 0.35) => ob(prog(t, t0, t0 + d));
export const inAt = (t, t0, d = 0.3) => ease.out(prog(t, t0, t0 + d));
export const popDraw = (g, x, y, k, fn) => { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(g); g.restore(); };
export const sc = (g, x, y, s, rot = 0) => { g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s, s); };
export const poly = (g, pts, col, w = 3) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.stroke(); } };

// nozzle drawn tip-down with a hole sized to `mm`. (x,y) = tip. o.label shows "0.4" pill under it, o.wear rounds the tip
export function nz(g, x, y, s = 1, mm = 0.4, col = BRASS, o = {}) {
  sc(g, x, y, s);
  const hole = 14 + mm * 60, w = o.wear || 0;
  box(g, -70, -250, 140, 70, 10, shade(col, -0.08));                  // thread
  for (let i = 0; i < 4; i++) line(g, [[-70, -238 + i * 16], [70, -232 + i * 16]], 3, shade(col, -0.3));
  sbox(g, -95, -185, 190, 80, 12, col, 0.14);                         // hex
  poly(g, [[-75, -105], [75, -105], [hole / 2 + 20 + w * 18, -12 + w * 10], [-hole / 2 - 20 - w * 18, -12 + w * 10]], col);
  box(g, -hole / 2 - 20 - w * 18, -14 + w * 10, hole + 40 + w * 36, 14, 6 + w * 6, shade(col, -0.1));
  flat(g, 0, 0 + w * 10, hole / 2 + w * 8, 7, '#1d2238');
  flat(g, -40, -150, 14, 26, 'rgba(255,255,255,.45)');
  if (o.shine) flat(g, 30 + w * 4, -6, 20 * w, 8 * w, 'rgba(255,255,255,.7)');
  g.restore();
  if (o.label) pill(g, o.label, x, y + 70 * s, o.la ?? 1, { size: o.lsize || 40, bg: o.lbg || SIZES[o.label] || CREAM, fg: o.lfg || INK });
}
// the full hot end: heater block + heatsink + nozzle
export function hotend(g, x, y, s = 1, mm = 0.4, ncol = BRASS, o = {}) {
  sc(g, x, y, s);
  for (let i = 0; i < 6; i++) box(g, -110, -520 + i * 34, 220, 18, 6, '#c3cad8');
  box(g, -40, -540, 80, 220, 10, '#8a93ab');
  sbox(g, -120, -320, 240, 130, 14, o.sock ? '#e8ecf4' : '#c9cdd8', 0.14);
  if (o.glow) soft(g, 0, -255, 220, RED, 0.35 * o.glow);
  g.restore();
  nz(g, x, y, s * 0.75, mm, ncol);
}
export function marker(g, x, y, s = 1, rot = 0) {
  sc(g, x, y, s, rot);
  sbox(g, -40, -320, 80, 260, 20, '#3a4c8a', 0.14); box(g, -44, -360, 88, 60, 14, '#2c3a6e');
  poly(g, [[-40, -60], [40, -60], [26, 0], [-26, 0]], '#e8ecf4'); poly(g, [[-26, 0], [26, 0], [18, 40], [-18, 40]], '#1d2238');
  g.restore();
}
export function pencil(g, x, y, s = 1, rot = 0) {
  sc(g, x, y, s, rot);
  box(g, -16, -360, 32, 300, 6, YEL); line(g, [[0, -360], [0, -60]], 3, shade(YEL, -0.2));
  box(g, -16, -400, 32, 44, 8, '#ff9aa8'); box(g, -17, -366, 34, 14, 2, '#c3cad8');
  poly(g, [[-16, -60], [16, -60], [0, 0]], '#f2c98a'); poly(g, [[-5, -16], [5, -16], [0, 0]], '#1d2238', 0);
  g.restore();
}
// cross-section of one extruded line: w,h in px, centre x,y
export function lineXS(g, x, y, w, h, col, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; g.save(); g.globalAlpha *= a;
  box(g, x - w / 2, y - h / 2, w, h, Math.min(h / 2, w / 2), col);
  flat(g, x - w * 0.2, y - h * 0.18, w * 0.18, h * 0.12, 'rgba(255,255,255,.4)');
  if (o.dims) {
    line(g, [[x - w / 2, y + h / 2 + 30], [x + w / 2, y + h / 2 + 30]], 4, INK); line(g, [[x - w / 2, y + h / 2 + 18], [x - w / 2, y + h / 2 + 42]], 4, INK); line(g, [[x + w / 2, y + h / 2 + 18], [x + w / 2, y + h / 2 + 42]], 4, INK);
    hand(g, o.dims[0], x, y + h / 2 + 76, { size: 40 });
    line(g, [[x + w / 2 + 30, y - h / 2], [x + w / 2 + 30, y + h / 2]], 4, INK);
    hand(g, o.dims[1], x + w / 2 + 50, y + 6, { size: 40, align: 'left' });
  }
  g.restore();
}
// a stack of extruded lines as a wall (n side by side), each lw wide, lh tall, layers rows
export function wallXS(g, x, by, n, lw, lh, layers, col, k = 1) {
  for (let r = 0; r < layers; r++) for (let i = 0; i < n; i++) {
    if ((r * n + i) / (layers * n) > k) continue;
    box(g, x + i * lw * 0.95, by - (r + 1) * lh, lw, lh, lh / 2, i % 2 ? shade(col, -0.08) : col);
  }
}
export function poster(g, x, y, w, h, k = 0, col = '#3a4c8a') {
  box(g, x - w / 2, y - h / 2, w, h, 6, '#ffffff'); g.save(); g.beginPath(); g.rect(x - w / 2, y - h / 2, w, h); g.clip();
  const rows = 6; for (let i = 0; i < rows; i++) { const kk = clamp(k * rows - i); if (kk > 0) line(g, [[x - w / 2 - 10, y - h / 2 + (i + 0.5) * h / rows], [x - w / 2 - 10 + (w + 20) * kk, y - h / 2 + (i + 0.5) * h / rows]], h / rows + 6, col); }
  g.restore(); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(x - w / 2, y - h / 2, w, h);
}
export function rice(g, x, y, s = 1, txt = '', a = 1) { blob(g, x, y, 90 * s, 36 * s, '#fbf6ea', 0.2); if (txt && a > 0) hand(g, txt, x, y + 6 * s, { size: 22 * s, alpha: a }); }
export function noodle(g, x0, x1, y, th, col, k = 1) { if (k <= 0) return; box(g, x0, y - th / 2, (x1 - x0) * k, th, th / 2, col); }
export function hook(g, x, y, s = 1, col = BLUE, bend = 0) {
  sc(g, x, y, s); box(g, -50, -40, 100, 80, 12, col); g.lineCap = 'round';
  g.strokeStyle = INK; g.lineWidth = 46; g.beginPath(); g.moveTo(0, 30); g.lineTo(0, 150 + bend * 30); g.quadraticCurveTo(0, 230 + bend * 50, 70 + bend * 40, 210 + bend * 70); g.stroke();
  g.strokeStyle = col; g.lineWidth = 38; g.stroke(); g.restore();
}
export function bag(g, x, y, s = 1, label = '5 KG') { sc(g, x, y, s); poly(g, [[-90, 0], [90, 0], [120, 220], [-120, 220]], '#c98b4f'); curve(g, [-40, 0], [0, -70], [40, 0], 10, INK); hand(g, label, 0, 130, { size: 50, color: CREAM }); g.restore(); }
// tiny figurine (miniature). blur 0..1 melts the details
export function mini(g, x, by, s = 1, blur = 0, col = '#9aa1b5') {
  g.save(); if (blur) g.filter = `blur(${blur * 7 * s}px)`; sc(g, x, by, s);
  flat(g, 0, 0, 120, 22, shade(col, -0.25)); box(g, -110, -30, 220, 30, 12, shade(col, -0.15));
  box(g, -50, -260, 100, 230, 40, col); blob(g, 0, -320, 62, 62, col);
  if (blur < 0.5) { blob(g, -22, -326, 8, 10, INK); blob(g, 22, -326, 8, 10, INK); box(g, -60, -190, 120, 18, 6, YEL); blob(g, 0, -181, 14, 14, BRASS); box(g, 60, -250, 40, 140, 18, col); for (let i = 0; i < 4; i++) box(g, 66 + i * 8, -114, 6, 26, 3, shade(col, -0.2)); sbox(g, -150, -250, 90, 130, 30, '#c94f4f', 0.1); hand(g, 'A', -105, -178, { size: 40, color: CREAM }); }
  g.restore(); g.restore();
}
export function blurText(g, str, x, y, size, blur = 0, col = INK) { g.save(); if (blur) g.filter = `blur(${blur}px)`; hand(g, str, x, y, { size, color: col }); g.restore(); }
// slicer window with a time + weight readout
export function slicerCard(g, x, y, w, title, time, grams, col = GRN, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; const h = 300;
  box(g, x - w / 2, y - h / 2, w, h, 18, '#e8ecf4'); box(g, x - w / 2, y - h / 2, w, 60, 18, SLATE); hand(g, title, x, y - h / 2 + 32, { size: 38, color: CREAM });
  hand(g, time, x, y + 10, { size: 74, color: INK }); if (grams) hand(g, grams, x, y + 96, { size: 44, color: shade(col, -0.25) });
  g.restore();
}
export function seesaw(g, x, y, tilt, L, R, mid) {
  poly(g, [[x - 60, y + 120], [x + 60, y + 120], [x, y]], '#8a93ab'); sc(g, x, y, 1, tilt);
  box(g, -460, -26, 920, 26, 10, '#c98b4f'); if (L) pill(g, L, -360, -80, 1, { size: 44, bg: BLUE }); if (R) pill(g, R, 360, -80, 1, { size: 44, bg: PURP }); if (mid) mid(g); g.restore();
}
export function zipBag(g, x, y, s = 1, label = '', a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; sc(g, x, y, s); box(g, -150, -170, 300, 340, 14, 'rgba(220,235,250,.75)'); line(g, [[-150, -140], [150, -140]], 8, BLUE); if (label) { box(g, -110, 60, 220, 80, 8, CREAM); hand(g, label, 0, 104, { size: 46 }); } g.restore(); g.restore(); }
export function screen(g, x, y, w, h, lines, col = '#262b40', a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a; box(g, x - w / 2 - 16, y - h / 2 - 16, w + 32, h + 32, 20, '#4a5068'); box(g, x - w / 2, y - h / 2, w, h, 10, col);
  lines.forEach((l, i) => hand(g, l.t, x, y - h / 2 + 70 + i * 70, { size: l.size || 44, color: l.col || '#8fe8ff' })); g.restore();
}
// chapter card for this video (10 chapters)
export function chCard(g, t, n, title, icon) {
  paper(g); const pop = ob(prog(t, 0, 0.4));
  g.save(); g.translate(520, 600); g.scale(pop, pop); g.rotate(Math.sin(t * 1.5) * 0.02); icon(g, t); g.restore();
  const a = ease.out(prog(t, 0.15, 0.5)); g.save(); g.globalAlpha *= a;
  blob(g, 1000, 270, 74, 74, YEL); hand(g, String(n), 1000, 276, { size: 96 });
  const lines = title.split('\n'), sz = Math.max(...lines.map((l) => l.length)) > 14 ? 96 : 116;
  lines.forEach((l, i) => hand(g, l, 920, 470 + i * (sz + 10) - (lines.length - 1) * 40, { size: sz, align: 'left', shadow: alpha(BLUE, 0.55) }));
  hand(g, `chapter ${n} of 10`, 924, 470 + lines.length * (sz + 10) - (lines.length - 1) * 40, { size: 50, align: 'left', color: SLATE });
  g.restore();
}
export function nozzleRow(g, y, s, t, k = 1, o = {}) {
  ['0.2', '0.4', '0.6', '0.8'].forEach((m, i) => { const p = ob(prog(t, (o.t0 || 0) + i * 0.15, (o.t0 || 0) + i * 0.15 + 0.35)) * k; popDraw(g, 480 + i * 320, y, p, (g) => nz(g, 0, 0, s, +m, o.col || BRASS, { label: m })); });
}
export function bin(g, x, by, s = 1, col = BLUE) { sc(g, x, by, s); poly(g, [[-160, -200], [160, -200], [130, 0], [-130, 0]], col); box(g, -60, -150, 120, 26, 13, shade(col, -0.25)); g.restore(); }
export function sandpaper(g, x, y, w, h, t = 0) { box(g, x, y, w, h, 8, '#c98b4f'); for (let i = 0; i < 60; i++) { const r = Math.sin(i * 91.7) * 0.5 + 0.5, q = Math.sin(i * 37.3) * 0.5 + 0.5; flat(g, x + 10 + r * (w - 20), y + 8 + q * (h - 16), 4, 4, '#6b4a2a'); } }
export function grit(g, x0, y0, x1, y1, t, n = 12, col = '#2b2f40') { for (let i = 0; i < n; i++) { const p = (t * 0.9 + i / n) % 1, j = Math.sin(i * 12.9) * 18; flat(g, lerp(x0, x1, p) + j, lerp(y0, y1, p), 7, 3, col, i); } }
