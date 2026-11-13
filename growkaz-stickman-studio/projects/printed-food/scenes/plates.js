// plates.js — props for "Smooth vs Textured PEI: Which Build Plate Should You Use?"
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { paper } from './sets.js';
import { popAt, inAt, popDraw, sc, poly, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE, PURP, DARK } from './noz.js';
export { popAt, inAt, popDraw, sc, poly, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE, PURP, DARK };

export const SMOOTH = '#c9a24a', TEXT = '#3d3f4f', GLASS = '#cfe9f5', COOL = '#2c2f3a', STEEL = '#b8bfcc', PART = '#5cc46a', PETGC = '#4f9bd8', TPUC = '#a66bd8', ABSC = '#ff8a3d';
const rnd = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// build plate seen at a slight angle (front edge thicker). cx,cy centre; type smooth|textured|glass|cool|steel
export function plate(g, cx, cy, w, h, type = 'smooth', o = {}) {
  const col = { smooth: SMOOTH, textured: TEXT, glass: GLASS, cool: COOL, steel: STEEL }[type] || type;
  box(g, cx - w / 2 + 8, cy - h / 2 + 14, w, h, 18, 'rgba(15,20,45,.18)');
  box(g, cx - w / 2, cy - h / 2, w, h, 18, col);
  box(g, cx - w / 2, cy + h / 2 - 16, w, 16, 8, shade(col, -0.25));
  g.save(); g.beginPath(); g.roundRect(cx - w / 2, cy - h / 2, w, h - 16, 18); g.clip();
  if (type === 'smooth') { g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.moveTo(cx - w * 0.3, cy - h / 2); g.lineTo(cx - w * 0.1, cy - h / 2); g.lineTo(cx - w * 0.35, cy + h / 2); g.lineTo(cx - w * 0.55, cy + h / 2); g.fill(); }
  if (type === 'textured') for (let i = 0; i < Math.floor(w * h / 900); i++) flat(g, cx - w / 2 + rnd(i) * w, cy - h / 2 + rnd(i + 99) * h, 3, 2, i % 3 ? '#5a5d70' : '#2a2c38');
  if (type === 'glass') { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(cx - w * 0.38, cy - h / 2, w * 0.06, h); g.fillRect(cx - w * 0.28, cy - h / 2, w * 0.02, h); }
  if (type === 'cool') for (let i = 0; i < 40; i++) flat(g, cx - w / 2 + rnd(i) * w, cy - h / 2 + rnd(i + 7) * h, 2, 2, '#3e4252');
  if (o.glue) { g.lineCap = 'round'; g.strokeStyle = alpha('#eef8ff', 0.5); g.lineWidth = o.glueW || 26; for (let i = 0; i < 4; i++) { const k = clamp(o.glue * 4 - i); if (k <= 0) continue; g.beginPath(); g.moveTo(cx - w * 0.35, cy - h * 0.25 + i * h * 0.16); g.lineTo(cx - w * 0.35 + w * 0.7 * k, cy - h * 0.25 + i * h * 0.16 + 4); g.stroke(); } }
  g.restore();
  if (o.label) pill(g, o.label, cx, cy + h / 2 + 56, o.la ?? 1, { size: o.lsize || 44, bg: o.lbg || CREAM });
}
// a printed block standing on a plate (bottom at by). lift 0..1 peels the corners up
export function part(g, x, by, w, h, col = PART, lift = 0, o = {}) {
  const L = lift * 60, R = lift * 60 * (o.oneSide ? 0 : 1);
  g.fillStyle = col; g.beginPath(); g.moveTo(x - w / 2, by - L); g.quadraticCurveTo(x, by + (L + R) * 0.35, x + w / 2, by - R); g.lineTo(x + w / 2 - 6, by - h - (L + R) * 0.3); g.quadraticCurveTo(x, by - h + (L + R) * 0.2, x - w / 2 + 6, by - h - (L + R) * 0.3); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  box(g, x - w / 2 + 14, by - h + 14, w - 28, 16, 8, shade(col, -0.18));
  for (let i = 1; i < 6; i++) line(g, [[x - w / 2 + 4, by - h * i / 6 - L * (1 - i / 6)], [x + w / 2 - 4, by - h * i / 6 - R * (1 - i / 6)]], 2, alpha(shade(col, -0.35), 0.5));
}
// spring-steel sheet seen from the side, flexed. bend 0..1
export function sheetSide(g, cx, cy, w, bend, col = SMOOTH) {
  const sag = bend * 120; g.strokeStyle = INK; g.lineWidth = 22; g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx - w / 2, cy - sag); g.quadraticCurveTo(cx, cy + sag, cx + w / 2, cy - sag); g.stroke();
  g.strokeStyle = col; g.lineWidth = 14; g.stroke();
}
export function magnetBase(g, cx, cy, w) { box(g, cx - w / 2, cy, w, 40, 10, '#4a5068'); for (let i = 0; i < 8; i++) box(g, cx - w / 2 + 20 + i * (w - 40) / 8, cy + 8, (w - 40) / 8 - 10, 22, 4, i % 2 ? '#ff5a4e' : '#4f9bd8'); }
export function glueStick(g, x, y, s = 1, rot = 0) { sc(g, x, y, s, rot); sbox(g, -40, -160, 80, 200, 18, '#7b57c9', 0.14); box(g, -36, -200, 72, 50, 14, '#f4f6fb'); box(g, -44, 30, 88, 30, 10, '#5a3ea8'); hand(g, 'GLUE', 0, -60, { size: 34, color: CREAM }); g.restore(); }
export function hairspray(g, x, y, s = 1) { sc(g, x, y, s); sbox(g, -55, -260, 110, 260, 26, '#ff8aa8', 0.14); box(g, -30, -310, 60, 56, 10, '#e8ecf4'); box(g, -8, -330, 16, 22, 4, INK); hand(g, 'SPRAY', 0, -130, { size: 30, color: CREAM }); g.restore(); }
export function fingerprint(g, x, y, s = 1, a = 1, col = '#e7b48a') { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.strokeStyle = col; g.lineWidth = 5 * s; for (let i = 1; i < 7; i++) { g.beginPath(); g.ellipse(x, y, 10 * i * s, 14 * i * s, 0.2, Math.PI * 0.1, Math.PI * 1.9); g.stroke(); } g.restore(); }
export function scraper(g, x, y, s = 1, rot = 0, col = '#ffd23f') { sc(g, x, y, s, rot); box(g, -30, -200, 60, 160, 20, col); poly(g, [[-70, -50], [70, -50], [80, 20], [-80, 20]], shade(col, 0.1)); g.restore(); }
// top view of a part with brim rings / mouse ears
export function brimTop(g, x, y, w, h, rings = 0, ears = 0, col = PART) {
  for (let i = rings; i > 0; i--) { g.strokeStyle = shade(col, 0.15); g.lineWidth = 10; g.beginPath(); g.roundRect(x - w / 2 - i * 14, y - h / 2 - i * 14, w + i * 28, h + i * 28, 10 + i * 10); g.stroke(); }
  if (ears > 0) for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) blob(g, x + dx * w / 2, y + dy * h / 2, 46 * ears, 46 * ears, shade(col, 0.15));
  box(g, x - w / 2, y - h / 2, w, h, 10, col);
}
export function tug(g, x, y, k = 0.5, L = 'GRIP', R = 'PULL', t = 0) {
  const off = (k - 0.5) * 300 + Math.sin(t * 5) * 8;
  line(g, [[x - 520, y], [x + 520, y]], 14, '#c98b4f'); blob(g, x + off, y, 26, 26, RED);
  pill(g, L, x - 560, y - 80, 1, { size: 50, bg: GRN }); pill(g, R, x + 560, y - 80, 1, { size: 50, bg: '#ffb8a8' });
  line(g, [[x, y - 50], [x, y + 50]], 4, INK);
}
export function shrinkArrows(g, x, y, w, a = 1, t = 0) { if (a <= 0) return; const p = (Math.sin(t * 4) + 1) / 2; g.save(); g.globalAlpha *= a; for (const d of [-1, 1]) { const x0 = x + d * (w / 2 + 60 + p * 20), x1 = x + d * (w / 2 + 10); line(g, [[x0, y], [x1, y]], 8, RED); line(g, [[x1 + d * 22, y - 18], [x1, y], [x1 + d * 22, y + 18]], 8, RED); } g.restore(); }
export function draft(g, x, y, t, a = 1) { if (a <= 0) return; for (let i = 0; i < 4; i++) { const p = (t * 0.8 + i / 4) % 1; g.save(); g.globalAlpha *= a * Math.sin(p * Math.PI); curve(g, [x + p * 400, y + i * 40], [x + p * 400 + 60, y + i * 40 - 30], [x + p * 400 + 120, y + i * 40], 6, '#9fd0f0'); g.restore(); } }
export function chalkCheat(g, rows, t) { box(g, 220, 150, 1480, 790, 24, '#fff8ec'); hand(g, 'PLATE CHEAT SHEET', 960, 215, { size: 58 }); rows.forEach(([f, col, plate, temp], i) => { const a = popAt(t, 0.2 + i * 0.25); if (a <= 0) return; pill(g, f, 400, 330 + i * 140, a, { size: 46, bg: col }); hand(g, plate, 560, 336 + i * 140, { size: 42, align: 'left', alpha: a }); hand(g, temp, 1660, 336 + i * 140, { size: 40, align: 'right', alpha: a, color: SLATE }); }); }
export function chCard(g, t, n, title, icon, total = 9) {
  paper(g); const pop = ease.outBack(clamp(prog(t, 0, 0.4)));
  g.save(); g.translate(520, 600); g.scale(pop, pop); g.rotate(Math.sin(t * 1.5) * 0.02); icon(g, t); g.restore();
  const a = ease.out(prog(t, 0.15, 0.5)); g.save(); g.globalAlpha *= a;
  blob(g, 1000, 270, 74, 74, YEL); hand(g, String(n), 1000, 276, { size: 96 });
  const lines = title.split('\n'), sz = Math.max(...lines.map((l) => l.length)) > 14 ? 96 : 116;
  lines.forEach((l, i) => hand(g, l, 920, 470 + i * (sz + 10) - (lines.length - 1) * 40, { size: sz, align: 'left', shadow: alpha(ORG, 0.55) }));
  hand(g, `chapter ${n} of ${total}`, 924, 470 + lines.length * (sz + 10) - (lines.length - 1) * 40, { size: 50, align: 'left', color: SLATE });
  g.restore();
}
