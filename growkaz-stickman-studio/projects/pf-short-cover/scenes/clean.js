// clean.js — props for "Why Alcohol Alone Isn't Cleaning Your Build Plate"
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { popAt, inAt, sc, poly, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE, PURP, TEXT, SMOOTH } from './plates.js';

export const OIL = '#e8b84a', SOAPC = '#7cd3a0', IPAC = '#8fb7e8';
// cross-section of a textured surface (bumps). oil 0..1 fills the valleys; lift 0..1 carries it away (soap)
export function texXS(g, x0, x1, y, oil = 0, o = {}) {
  const n = Math.round((x1 - x0) / 80), w = (x1 - x0) / n;
  box(g, x0, y, x1 - x0, 90, 6, '#8a8da0'); box(g, x0, y + 70, x1 - x0, 30, 6, '#b8bfcc');
  g.fillStyle = TEXT; g.beginPath(); g.moveTo(x0, y);
  for (let i = 0; i < n; i++) { const a = x0 + i * w; g.quadraticCurveTo(a + w * 0.25, y - 50, a + w * 0.5, y - 50); g.quadraticCurveTo(a + w * 0.75, y - 50, a + w, y); }
  g.lineTo(x1, y + 20); g.lineTo(x0, y + 20); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  if (oil > 0) for (let i = 0; i < n; i++) { const a = x0 + i * w, lift = (o.lift || 0) * (o.liftAt ? (i % 2) : 1); g.save(); g.globalAlpha *= 0.85 * oil; g.translate(0, -lift * 220); g.fillStyle = OIL; g.beginPath(); g.ellipse(a + w, y - 6, w * 0.32, 14 * oil, 0, 0, 7); g.fill(); g.restore(); }
  if (o.layer) box(g, x0 + 20, y - 92, x1 - x0 - 40, 34, 17, o.layer);
}
export function bottle(g, x, y, label, col, s = 1, rot = 0) { sc(g, x, y, s, rot); sbox(g, -70, -240, 140, 240, 30, col, 0.12); box(g, -26, -290, 52, 54, 10, '#e8ecf4'); hand(g, label, 0, -110, { size: label.length > 6 ? 26 : 34, color: CREAM }); g.restore(); }
export function cloth(g, x, y, s = 1, rot = 0, col = '#ffffff') { sc(g, x, y, s, rot); poly(g, [[-90, -50], [80, -60], [100, 40], [-80, 60]], col); line(g, [[-60, -20], [60, -28]], 3, '#d8dbe6'); line(g, [[-50, 20], [70, 12]], 3, '#d8dbe6'); g.restore(); }
// soap molecule: water-loving head + oily tail
export function soapMol(g, x, y, ang = 0, s = 1) { g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); line(g, [[0, 0], [60, 0]], 8, OIL); blob(g, -8, 0, 16, 16, BLUE); g.restore(); }
export function micelle(g, x, y, r = 70, t = 0) { blob(g, x, y, r * 0.55, r * 0.55, OIL); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + t * 0.3; soapMol(g, x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r * 1.15, a + Math.PI, 0.8); } }
export function ladder(g, x, y, h, k = 3, labels = ['WIPE', 'WASH', 'RESCUE'], hi = -1) {
  line(g, [[x - 160, y], [x - 160, y - h]], 18, '#c98b4f'); line(g, [[x + 160, y], [x + 160, y - h]], 18, '#c98b4f');
  labels.forEach((l, i) => { if (i >= k) return; const yy = y - (i + 0.5) * h / labels.length; line(g, [[x - 160, yy], [x + 160, yy]], 16, '#c98b4f'); pill(g, `${i + 1}. ${l}`, x + 360, yy, 1, { size: 44, bg: i === hi ? YEL : CREAM }); });
}
export function grid(g, x, y, n, m, cell, col, bad = null, t = 0, k = 1) {
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { if ((i * m + j) / (n * m) > k) continue; const cx = x + i * cell * 1.6, cy = y + j * cell * 1.6; const isBad = bad && bad(i, j); if (isBad) { g.save(); g.translate(cx + cell / 2, cy + cell / 2); g.rotate(0.15 * Math.sin(t * 3 + i)); poly(g, [[-cell / 2, -cell / 2 - 10], [cell / 2, -cell / 2], [cell / 2 - 6, cell / 2], [-cell / 2 + 4, cell / 2 - 8]], shade(col, -0.1)); g.restore(); } else box(g, cx, cy, cell, cell, 6, col); }
}
export function steelWool(g, x, y, s = 1) { sc(g, x, y, s); for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? '#8a93ab' : '#b8bfcc'; g.lineWidth = 3; g.beginPath(); g.ellipse(Math.sin(i * 2.1) * 20, Math.cos(i * 1.7) * 14, 70 + (i % 5) * 6, 40 + (i % 3) * 6, i * 0.4, 0, 7); g.stroke(); } g.restore(); }
export function eraser(g, x, y, s = 1) { sc(g, x, y, s); sbox(g, -110, -50, 220, 100, 14, '#f4f6fb', 0.12); box(g, -110, 10, 220, 40, 10, '#4f9bd8'); hand(g, 'ERASER', 0, -12, { size: 30, color: SLATE }); g.restore(); }
export function razor(g, x, y, s = 1, rot = 0) { sc(g, x, y, s, rot); box(g, -30, -200, 60, 160, 16, '#3a4166'); poly(g, [[-80, -50], [80, -50], [80, -20], [-80, -20]], '#c3cad8'); g.restore(); }
export function flashlight(g, x, y, s = 1, rot = 0, on = 1) { if (on > 0) { g.save(); g.globalAlpha *= 0.25 * on; g.fillStyle = '#fff3b0'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(rot - 0.35) * 900, y + Math.sin(rot - 0.35) * 900); g.lineTo(x + Math.cos(rot + 0.35) * 900, y + Math.sin(rot + 0.35) * 900); g.closePath(); g.fill(); g.restore(); } sc(g, x, y, s, rot); box(g, -200, -34, 170, 68, 20, '#3a4166'); poly(g, [[-30, -40], [30, -60], [30, 60], [-30, 40]], '#5a6390'); g.restore(); }
export function glove(g, x, y, s = 1, rot = 0) { sc(g, x, y, s, rot); box(g, -60, -40, 120, 140, 40, '#7aa7f0'); for (let i = 0; i < 4; i++) box(g, -56 + i * 30, -120 - (i === 1 || i === 2 ? 20 : 0), 24, 100, 12, '#7aa7f0'); box(g, 50, -10, 60, 26, 13, '#7aa7f0'); g.restore(); }
export function toothbrush(g, x, y, s = 1, rot = 0) { sc(g, x, y, s, rot); box(g, -220, -14, 300, 28, 14, '#ff8aa8'); box(g, 60, -34, 120, 30, 6, '#f4f6fb'); for (let i = 0; i < 8; i++) line(g, [[70 + i * 14, -34], [70 + i * 14, -64]], 4, '#9fd0f0'); g.restore(); }
export function tape(g, x, y, s = 1) { sc(g, x, y, s, 0.2); box(g, -80, -24, 160, 48, 4, alpha('#ffe08a', 0.9)); g.restore(); }
export function worn(g, cx, cy, w, h, k = 1) { g.save(); g.globalAlpha *= k; g.fillStyle = '#9da0b4'; g.beginPath(); g.ellipse(cx, cy, w / 2, h / 2, 0.2, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.ellipse(cx - w * 0.1, cy - h * 0.1, w * 0.2, h * 0.12, 0.2, 0, 7); g.fill(); g.restore(); }
export function board4(g, t, rows) {
  box(g, 120, 130, 1680, 820, 24, '#fff8ec');
  const cols = [['TEXTURED P-E-I', TEXT], ['SMOOTH P-E-I', SMOOTH], ['GLASS', '#9fd0e8'], ['SPECIAL COATINGS\n(like SuperTack)', '#2c2f3a']];
  cols.forEach(([l, c], i) => { const x = 560 + i * 330; box(g, x - 140, 160, 280, 90, 14, c); l.split('\n').forEach((ll, j, arr) => hand(g, ll, x, 205 + (j - (arr.length - 1) / 2) * 34, { size: arr.length > 1 ? 28 : 34, color: CREAM })); });
  rows.forEach(([label, cells, t0], r) => { const a = popAt(t, t0); if (a <= 0) return; const y = 330 + r * 150; hand(g, label, 250, y, { size: 42, alpha: a }); cells.forEach((cv, i) => { const x = 560 + i * 330; if (cv === 'X') { line(g, [[x - 34, y - 34], [x + 34, y + 34]], 12, RED); line(g, [[x + 34, y - 34], [x - 34, y + 34]], 12, RED); } else if (cv === 'OK') { line(g, [[x - 30, y], [x - 8, y + 24], [x + 34, y - 26]], 12, GRN); } else hand(g, cv, x, y, { size: 28, color: SLATE, alpha: a }); }); });
}
