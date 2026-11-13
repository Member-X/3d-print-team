// fprint.js — props for "Can You 3D Print Food?" (sketch style). Reusable for future food/printing videos.
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { sc, poly, YEL, RED, GRN, CREAM, SLATE, ORG, PINK, BLUE, STEEL, DARK } from './food.js';

export const CHOC = '#6b3e26', DOUGH = '#f1d39a', SAUCE = '#d9452b', CHEESE = '#ffd56a', MUSH = '#c9c4b5', SALMON = '#ff9a7a', MEAT = '#c8434a', FAT = '#f6e7d8', LASERB = '#4f7dff', LASERR = '#ff4a3d';

// ---- the food printer: gantry frame, syringe head on a rail, plate with a printed spiral ----
export function syringe(g, x, y, s = 1, col = CHOC, fill = 1, push = 0) {
  sc(g, x, y, s);
  box(g, -34, -230, 68, 200, 14, '#eef3f8');                 // barrel
  box(g, -28, -30 - 190 * fill, 56, 190 * fill, 10, col);   // paste inside
  box(g, -10, -260 - (1 - push) * 70, 20, 90 + (1 - push) * 70, 6, STEEL); // plunger rod
  box(g, -46, -270 - (1 - push) * 70, 92, 20, 8, DARK);
  poly(g, [[-30, -30], [30, -30], [8, 10], [-8, 10]], '#cfd6e2');  // tip
  g.restore();
}
export function spiral(g, x, y, r, k = 1, col = CHOC, w = 22, layers = 1) {
  for (let L = 0; L < layers; L++) {
    const pts = []; const n = 60, kk = clamp(k * layers - L);
    if (kk <= 0) break;
    for (let i = 0; i <= n * kk; i++) { const a = i / n * Math.PI * 6, rr = r * (1 - i / n * 0.85); pts.push([x + Math.cos(a) * rr, y - L * w * 0.8 + Math.sin(a) * rr * 0.35]); }
    if (pts.length > 1) line(g, pts, w, shade(col, L * 0.05));
  }
}
export function foodPrinter(g, cx, by, s = 1, o = {}) {
  const t = o.t || 0, k = o.k ?? clamp(t / 4), col = o.col || CHOC;
  sc(g, cx, by, s);
  box(g, -330, -40, 660, 40, 10, DARK);                         // base
  box(g, -310, -620, 30, 600, 8, '#5a6390'); box(g, 280, -620, 30, 600, 8, '#5a6390');
  box(g, -330, -650, 660, 40, 12, '#3a4166');                  // top rail
  blob(g, 0, -60, 220, 34, '#e9eef5'); blob(g, 0, -66, 200, 26, '#ffffff'); // plate
  if (o.shape) o.shape(g, k); else spiral(g, 0, -80, 150, k, col, 22, o.layers || 2);
  const hx = o.hx ?? Math.sin(t * 2.2) * 120;
  box(g, hx - 70, -640, 140, 70, 12, '#ff8a3d');               // carriage
  syringe(g, hx, -150 - (o.layers || 2) * 16, 1, col, 1 - k * 0.6, k);
  g.restore();
}
export function capsule(g, x, y, s = 1, col = DOUGH, label = '') { sc(g, x, y, s); box(g, -40, -150, 80, 150, 16, '#d6dde8'); box(g, -32, -130, 64, 110, 10, col); box(g, -18, -175, 36, 30, 8, STEEL); if (label) hand(g, label, 0, 50, { size: 34 }); g.restore(); }

// ---- foods ----
export function potato(g, x, y, s = 1) { sc(g, x, y, s); blob(g, 0, 0, 120, 70, '#f5e3a8'); blob(g, -40, -30, 40, 24, '#fff1c4'); blob(g, 30, -40, 18, 12, '#ffd24a'); g.restore(); }
export function carrot(g, x, y, s = 1, rot = -0.4) { sc(g, x, y, s, rot); poly(g, [[-30, -90], [30, -90], [0, 150]], ORG); for (let i = 0; i < 3; i++) line(g, [[-14 + i * 4, -50 + i * 50], [10, -46 + i * 50]], 4, shade(ORG, -0.2)); for (const a of [-0.4, 0, 0.4]) line(g, [[0, -90], [Math.sin(a) * 60, -170]], 10, GRN); g.restore(); }
export function frosting(g, x, y, s = 1, col = PINK) { sc(g, x, y, s); blob(g, 0, 0, 90, 40, col); blob(g, 0, -40, 60, 30, shade(col, 0.1)); blob(g, 0, -72, 30, 22, shade(col, 0.2)); g.restore(); }
export function bowl(g, x, y, s = 1, col = DOUGH) { sc(g, x, y, s); blob(g, 0, -20, 120, 40, col); g.fillStyle = '#8fb8e8'; g.beginPath(); g.ellipse(0, -10, 140, 30, 0, 0, Math.PI); g.fill(); sbox(g, -140, -14, 280, 80, 40, '#8fb8e8'); g.restore(); }
export function blender(g, x, by, s = 1, t = 0, on = 0, col = ORG) {
  sc(g, x, by, s); box(g, -90, -90, 180, 90, 16, DARK); box(g, -80, -380, 160, 290, 24, alpha('#cfe9f5', 0.9));
  const wob = on ? Math.sin(t * 30) * 6 : 0; box(g, -70, -230 + wob, 140, 130, 20, col); box(g, -95, -400, 190, 30, 10, '#5a6390');
  if (on) for (let i = 0; i < 3; i++) curve(g, [-60 + i * 50, -160], [-40 + i * 50, -200 + wob], [-20 + i * 50, -160], 6, '#ffffff');
  g.restore();
}
export function puddle(g, x, y, s = 1, col = MUSH) { sc(g, x, y, s); blob(g, 0, 0, 220, 50, col); blob(g, -120, 10, 80, 30, col); blob(g, 140, -6, 70, 26, shade(col, 0.06)); g.restore(); }
export function chocBar(g, x, y, s = 1, rot = 0) { sc(g, x, y, s, rot); box(g, -160, -80, 320, 160, 12, CHOC); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) box(g, -150 + i * 78, -70 + j * 76, 68, 66, 8, shade(CHOC, 0.12)); box(g, -170, -20, 340, 100, 8, '#c8434a'); hand(g, 'CHOC', 0, 32, { size: 44, color: '#ffffff' }); g.restore(); }
export function lattice(g, x, y, r, t = 0, col = CHOC) {
  for (let i = 0; i < 7; i++) { const a = t * 0.6 + i * Math.PI / 7; curve(g, [x, y - r], [x + Math.cos(a) * r * 1.35, y], [x, y + r], 12, col); }
  for (let j = -2; j <= 2; j++) { const yy = y + j * r * 0.38, rr = Math.sqrt(Math.max(0, r * r - (yy - y) ** 2)); g.save(); g.strokeStyle = col; g.lineWidth = 11; g.beginPath(); g.ellipse(x, yy, rr, rr * 0.25, 0, 0, Math.PI * 2); g.stroke(); g.restore(); }
  blob(g, x, y + r + 20, r * 0.7, 18, 'rgba(29,34,56,.15)');
}
export function sugarCube(g, x, y, s = 1, k = 1) { sc(g, x, y, s); const h = 200 * k; box(g, -110, -h, 220, h, 14, '#fff6fb'); for (let i = 0; i < 3; i++) for (let j = 0; j < Math.floor(3 * k); j++) blob(g, -70 + i * 70, -40 - j * 64, 22, 22, '#ffc9e3'); g.restore(); }
export function sugarBed(g, x, y, w, t = 0, k = 0) { box(g, x - w / 2, y, w, 140, 10, '#d9dee8'); box(g, x - w / 2 + 14, y + 14, w - 28, 50, 6, '#fffafc'); const hx = x - w / 2 + 60 + ((t * 200) % (w - 120)); box(g, hx - 50, y - 90, 100, 60, 10, '#ff8a3d'); for (let i = 0; i < 4; i++) blob(g, hx - 20 + i * 14, y - 20 + ((t * 300 + i * 20) % 40), 5, 7, BLUE); }

export function pastaDie(g, x, y, s = 1, t = 0) { sc(g, x, y, s); box(g, -200, -120, 120, 240, 20, '#b5864a'); for (let i = 0; i < 3; i++) blob(g, -90, -70 + i * 70, 22, 22, shade('#b5864a', -0.35)); for (let i = 0; i < 3; i++) { const L = 120 + ((t * 120 + i * 40) % 260); box(g, -80, -86 + i * 70, L, 32, 16, DOUGH); } g.restore(); }
export function pastaFlower(g, x, y, s = 1, k = 1, rot = 0) { sc(g, x, y, s, rot); const n = Math.ceil(8 * k); for (let i = 0; i < n; i++) { const a = i / 8 * Math.PI * 2; g.save(); g.rotate(a); blob(g, 0, -80, 34, 70, DOUGH); blob(g, 0, -84, 14, 34, shade(DOUGH, -0.18)); g.restore(); } blob(g, 0, 0, 42, 42, shade(DOUGH, -0.05)); blob(g, 0, 0, 18, 18, shade(DOUGH, -0.25)); g.restore(); }
export function spaghettiBox(g, x, by, s = 1) { sc(g, x, by, s); sbox(g, -70, -320, 140, 320, 10, BLUE); box(g, -50, -240, 100, 80, 8, '#ffffff'); hand(g, 'pasta', 0, -196, { size: 30, color: BLUE }); g.restore(); }

export function pizza(g, x, y, r, k = 1, cook = 0) {
  const k1 = clamp(k * 3), k2 = clamp(k * 3 - 1), k3 = clamp(k * 3 - 2);
  if (k1 > 0) blob(g, x, y, r * k1, r * 0.4 * k1, lerp(0, 1, cook) > 0.5 ? '#e2b26a' : DOUGH);
  if (k2 > 0) blob(g, x, y - 4, r * 0.82 * k2, r * 0.33 * k2, SAUCE);
  if (k3 > 0) { blob(g, x, y - 8, r * 0.7 * k3, r * 0.28 * k3, CHEESE); for (const [dx, dy] of [[-0.3, -0.05], [0.25, 0.08], [0.05, -0.12]]) blob(g, x + dx * r, y + dy * r, r * 0.08 * k3, r * 0.04 * k3, '#c8434a'); }
}
export function astronaut(g, x, by, s = 1, t = 0, o = {}) {
  sc(g, x, by, s); const bob = Math.sin(t * 1.6) * 10;
  box(g, -70, -150 + bob, 60, 150, 24, '#e9eef5'); box(g, 10, -150 + bob, 60, 150, 24, '#e9eef5');
  sbox(g, -110, -400 + bob, 220, 270, 70, '#f4f6fb'); box(g, -60, -330 + bob, 120, 60, 12, BLUE); blob(g, -30, -300 + bob, 10, 10, RED); blob(g, 0, -300 + bob, 10, 10, YEL);
  box(g, -150, -380 + bob, 50, 180, 24, '#e9eef5'); box(g, 100, -380 + bob, 50, 180, 24, '#e9eef5');
  blob(g, 0, -480 + bob, 120, 115, '#f4f6fb'); blob(g, 6, -474 + bob, 88, 76, '#262b40'); blob(g, 30, -500 + bob, 26, 18, alpha('#8fe8ff', 0.7));
  if (o.shrug) { line(g, [[-150, -380 + bob], [-200, -440 + bob]], 30, '#e9eef5'); line(g, [[150, -380 + bob], [200, -440 + bob]], 30, '#e9eef5'); }
  g.restore();
}
export function rocket(g, x, y, s = 1, t = 0) { sc(g, x, y, s, -0.5); poly(g, [[0, -200], [60, -80], [60, 120], [-60, 120], [-60, -80]], '#f4f6fb'); blob(g, 0, -30, 30, 30, BLUE); poly(g, [[-60, 60], [-110, 150], [-60, 120]], RED); poly(g, [[60, 60], [110, 150], [60, 120]], RED); const f = 1 + Math.sin(t * 20) * 0.15; poly(g, [[-40, 120], [40, 120], [0, 120 + 120 * f]], ORG); g.restore(); }
export function powderCan(g, x, by, s = 1, col = YEL, label = '') { sc(g, x, by, s); sbox(g, -70, -200, 140, 200, 18, col); box(g, -80, -220, 160, 34, 10, STEEL); if (label) hand(g, label, 0, -100, { size: 34 }); g.restore(); }
export function porthole(g, x, y, r, inside) { blob(g, x, y, r + 30, r + 30, STEEL); blob(g, x, y, r, r, '#141a33'); g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); for (let i = 0; i < 20; i++) blob(g, x - r + ((i * 97) % (2 * r)), y - r + ((i * 53) % (2 * r)), 3, 3, '#ffffff'); if (inside) inside(g); g.restore(); }

export function steak(g, x, y, s = 1, k = 1, rot = 0) {
  sc(g, x, y, s, rot); g.save(); g.beginPath(); g.ellipse(0, 0, 260, 150, 0.1, 0, Math.PI * 2); g.clip();
  blob(g, 0, 0, 260, 150, MEAT);
  const n = Math.floor(9 * k); for (let i = 0; i < n; i++) curve(g, [-260, -120 + i * 30], [0, -90 + i * 30 + (i % 2 ? 30 : -20)], [260, -110 + i * 30], i % 3 ? 7 : 12, FAT);
  g.restore(); blob(g, 210, -40, 40, 90, FAT); g.restore();
}
export function stripes(g, x, y, w, rows, k = 1) { for (let r = 0; r < rows; r++) { const kk = clamp(k * rows - r); if (kk <= 0) break; line(g, [[x - w / 2, y - r * 26], [x - w / 2 + w * kk, y - r * 26]], 22, r % 3 === 2 ? FAT : MEAT); } }
export function salmon(g, x, y, s = 1, rot = 0) { sc(g, x, y, s, rot); blob(g, 0, 0, 240, 110, SALMON); g.save(); g.beginPath(); g.ellipse(0, 0, 226, 98, 0, 0, Math.PI * 2); g.clip(); for (let i = -4; i <= 4; i++) curve(g, [i * 50 - 20, -100], [i * 50 + 20, 0], [i * 50 - 20, 100], 6, '#ffe1d4'); g.restore(); g.restore(); }
export function fridge(g, x, by, s = 1, items) { sc(g, x, by, s); sbox(g, -300, -600, 600, 600, 20, '#dfe7f0'); box(g, -270, -570, 540, 540, 10, alpha('#cfe9f5', 0.8)); for (let r = 0; r < 3; r++) line(g, [[-270, -400 + r * 160], [270, -400 + r * 160]], 6, STEEL); if (items) items(g); g.restore(); }
export function pack(g, x, y, s = 1, inner) { sc(g, x, y, s); box(g, -150, -70, 300, 140, 16, '#ffffff'); box(g, -136, -56, 272, 112, 10, alpha('#cfe9f5', 0.6)); g.save(); g.translate(0, 0); g.scale(0.5, 0.5); if (inner) inner(g); g.restore(); g.restore(); }
export function cow(g, x, by, s = 1, t = 0, dir = 1) {
  sc(g, x, by, s); g.scale(dir, 1); const step = Math.sin(t * 8) * 14;
  for (const [lx, ph] of [[-110, 1], [-60, -1], [70, 1], [120, -1]]) box(g, lx - 14 + step * ph * 0.3, -150, 28, 150, 10, '#ffffff');
  sbox(g, -170, -320, 340, 190, 80, '#ffffff'); blob(g, -60, -260, 50, 40, '#262b40'); blob(g, 80, -230, 40, 30, '#262b40');
  blob(g, 210, -310, 70, 60, '#ffffff'); blob(g, 250, -290, 36, 28, PINK); blob(g, 200, -330, 8, 8, INK); line(g, [[180, -360], [160, -400]], 10, '#d8c9a8');
  g.restore();
}
export function petri(g, x, y, r, t = 0, glow = 1) { blob(g, x, y, r, r * 0.4, alpha('#cfe9f5', 0.8)); blob(g, x, y, r * 0.85, r * 0.32, alpha('#ffb8c8', 0.7)); for (let i = 0; i < 9; i++) blob(g, x + Math.cos(i * 0.7 + t) * r * 0.5, y + Math.sin(i * 1.3) * r * 0.18, 10, 10, '#ff8fa8'); if (glow) soft(g, x, y, r, '#ff9fb6', 0.3 * glow); }
export function cell(g, x, y, r = 20, t = 0) { blob(g, x, y, r, r, '#ffb8c8'); blob(g, x + 3, y - 2, r * 0.4, r * 0.4, '#d9668a'); soft(g, x, y, r * 2.5, '#ff9fb6', 0.25 + 0.1 * Math.sin(t * 4 + x)); }

export function plate(g, x, y, r = 300) { blob(g, x, y + 10, r, r * 0.42, 'rgba(29,34,56,.12)'); blob(g, x, y, r, r * 0.4, '#ffffff'); blob(g, x, y, r * 0.75, r * 0.3, '#f3f6fa'); }
export function scoop(g, x, y, s = 1, col = MUSH) { sc(g, x, y, s); blob(g, 0, 0, 80, 36, col); blob(g, 0, -24, 60, 30, shade(col, 0.06)); g.restore(); }
export function broccoli(g, x, y, s = 1, col = '#5aa64a') { sc(g, x, y, s); box(g, -20, -40, 40, 80, 10, shade(col, 0.25)); for (const [dx, dy, r] of [[-40, -60, 40], [0, -84, 46], [40, -60, 40], [-14, -40, 32], [22, -44, 32]]) blob(g, dx, dy, r, r, col); g.restore(); }
export function carrotCoins(g, x, y, s = 1) { sc(g, x, y, s); for (let i = 0; i < 4; i++) { blob(g, i * 46 - 70, (i % 2) * 14, 30, 20, ORG); blob(g, i * 46 - 70, (i % 2) * 14 - 2, 12, 8, shade(ORG, 0.25)); } g.restore(); }
export function meatSlice(g, x, y, s = 1) { sc(g, x, y, s); blob(g, 0, 0, 110, 50, '#a8613f'); blob(g, -20, -10, 80, 30, '#bf7550'); g.restore(); }
export function moldTray(g, x, y, s = 1, fillK = 1) { sc(g, x, y, s); box(g, -220, -80, 440, 160, 26, '#7cc4d8'); for (let i = 0; i < 3; i++) { blob(g, -140 + i * 140, 0, 54, 44, shade('#7cc4d8', -0.2)); if (fillK > 0) g.save(), g.globalAlpha *= fillK, broccoli(g, -140 + i * 140, 40, 0.7), g.restore(); } g.restore(); }
export const ELDER = { skin: '#e8b892', hair: '#e2e2e2', shirt: '#9b7fd1', pants: '#3c4a6e', shoe: '#1f2338' };

export function laser(g, x0, y0, x1, y1, col = LASERB, t = 0, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; line(g, [[x0, y0], [x1, y1]], 14, alpha(col, 0.35)); line(g, [[x0, y0], [x1, y1]], 5, col); soft(g, x1, y1, 80 + Math.sin(t * 30) * 10, col, 0.7); g.restore(); }
export function laserHead(g, x, y, s = 1) { sc(g, x, y, s); box(g, -70, -90, 140, 90, 14, '#3a4166'); box(g, -24, 0, 48, 34, 8, STEEL); blob(g, 0, 40, 14, 10, '#8fe8ff'); g.restore(); }
export function chicken(g, x, y, w = 300, h = 60, brown = 0, shrink = 0) { const ww = w * (1 - shrink * 0.5), hh = h * (1 - shrink * 0.3); box(g, x - ww / 2, y - hh, ww, hh, 18, lerpCol('#f6d2c0', '#e2a868', brown)); box(g, x - ww / 2, y - hh, ww, hh * 0.3, 12, lerpCol('#f6d2c0', '#b87a3c', brown)); }
function lerpCol(a, b, k) { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); }
export function taster(g, x, by, s = 1, t = 0, dir = 1) { sc(g, x, by, s); g.scale(dir, 1); box(g, -70, -240, 140, 240, 50, '#5a6390'); blob(g, 0, -320, 80, 80, '#f1c09a'); box(g, -90, -350, 180, 34, 16, '#262b40'); line(g, [[-50, -340], [50, -340]], 14, '#262b40'); curve(g, [-30, -280], [0, -262], [30, -280], 6, '#7a2a35'); g.restore(); }
export function phone(g, x, y, s = 1, t = 0, inner) { sc(g, x, y, s); box(g, -90, -170, 180, 340, 24, '#262b40'); box(g, -76, -150, 152, 290, 14, '#e9f7ff'); if (inner) inner(g, t); g.restore(); }
export function fileIcon(g, x, y, s = 1, label = 'recipe') { sc(g, x, y, s); poly(g, [[-60, -80], [30, -80], [60, -50], [60, 80], [-60, 80]], '#ffffff'); poly(g, [[30, -80], [30, -50], [60, -50]], '#cfd6e2'); for (let i = 0; i < 3; i++) line(g, [[-36, -20 + i * 30], [36, -20 + i * 30]], 6, SLATE); hand(g, label, 0, 120, { size: 34 }); g.restore(); }

export function toaster(g, x, by, s = 1, t = 0) { sc(g, x, by, s); sbox(g, -150, -200, 300, 200, 50, '#c9d1de'); box(g, -100, -210, 70, 30, 8, '#3a4166'); box(g, 30, -210, 70, 30, 8, '#3a4166'); box(g, 150, -120, 30, 20, 6, DARK); g.restore(); }
export function sandwich(g, x, y, s = 1, k = 1) { sc(g, x, y, s); const L = [['#f1d39a', 30], ['#5cc46a', 14], ['#c8434a', 16], ['#ffd56a', 12], ['#f1d39a', 30]]; let yy = 0; L.forEach(([c, h], i) => { if (i / L.length < k) { box(g, -150, yy - h, 300, h, 12, c); yy -= h - 2; } }); g.restore(); }
export function cracker(g, x, y, s = 1, k = 1) { sc(g, x, y, s); const n = Math.floor(6 * k); for (let i = 0; i < n; i++) line(g, [[-110, -60 + i * 24], [110, -60 + i * 24]], 20, '#e6b964'); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) if (k >= 1) blob(g, -60 + i * 60, -36 + j * 50, 7, 7, '#b5864a'); g.restore(); }
export function cake(g, x, by, s = 1, k = 1) { sc(g, x, by, s); sbox(g, -200, -180, 400, 180, 30, '#ffe1ec'); box(g, -210, -200, 420, 40, 20, '#ffffff'); if (k > 0) hand(g, 'Happy B'.slice(0, Math.ceil(7 * k)), 0, -90, { size: 54, color: '#d9668a' }); g.restore(); }
export function tempCurve(g, x, y, w, h, k = 1) { box(g, x, y, w, h, 14, '#ffffff'); const pts = []; for (let i = 0; i <= 40 * k; i++) { const u = i / 40; pts.push([x + 20 + u * (w - 40), y + h - 30 - Math.sin(u * Math.PI) * (h - 80)]); } if (pts.length > 1) line(g, pts, 6, RED); }
