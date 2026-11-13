// wash.js — props + sets for "The Washing Machine That Uses No Water" (sketchbook style).
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, bg, blob, flat, box, sbox, line, curve, soft, pill, hand, wt } from '/engine/sketch-kit.js';
import { paper } from './sets.js';
import { rnd } from './fails.js';

export const BLUE = '#4f9bd8', AQUA = '#9fe3f2', STEEL = '#8a93ab', DARK = '#3a4166', RED = '#ff5a4e', YEL = '#ffd23f', CREAM = '#fff8ec', SLATE = '#5a6390', GRN = '#5cc46a', ORG = '#ff8a3d', PURP = '#a66bd8', TAN = '#c9a24a';
export const pw = (info, word, fb, t, d = 0.3) => { const w = wt(info, word, fb); return ease.out(prog(t, w - 0.1, w - 0.1 + d)); };
const ob = (p) => p <= 0 ? 0 : ease.outBack(p);
export const pb = (info, word, fb, t, d = 0.35) => { const w = wt(info, word, fb); return ob(prog(t, w - 0.1, w - 0.1 + d)); };
export const popAt = (t, t0, d = 0.35) => ob(prog(t, t0, t0 + d));
export { rnd };
const sc = (g, x, y, s, rot = 0) => { g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s, s); };
const poly = (g, pts, col, w = 3) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = w; g.stroke(); };

// ---------- sets ----------
export const WX = 1290; // washer spot in the laundry room
export function laundry(g, t) {
  const gy = GY(); bg(g, '#cfe3ef');
  box(g, -E.W, gy, E.W * 3, E.H, 0, '#e8dcc0');
  for (let i = -6; i < 20; i++) line(g, [[i * 140, gy], [i * 140 - 80, E.H + 200]], 3, 'rgba(138,122,80,.35)');
  box(g, -E.W, gy - 26, E.W * 3, 26, 0, '#f4ead4');
  // window
  box(g, 220, 150, 380, 300, 16, CREAM); box(g, 240, 170, 340, 260, 8, '#9fd0f0'); line(g, [[410, 170], [410, 430]], 10, CREAM); flat(g, 500, 230, 26, 26, YEL);
  // shelf with detergent bottles
  box(g, 820, 250, 520, 20, 6, '#9a7a50');
  [[880, BLUE], [960, ORG], [1040, GRN], [1250, PURP]].forEach(([x, c]) => { sbox(g, x - 30, 160, 60, 90, 14, c, 0.12); box(g, x - 14, 140, 28, 24, 6, shade(c, -0.2)); });
  box(g, 1120, 196, 80, 54, 10, '#f4f6fb');
  // pipes on the wall
  line(g, [[1600, 0], [1600, 600], [1560, 640]], 18, '#c9cdd8'); line(g, [[1650, 0], [1650, 600], [1610, 640]], 18, '#c9cdd8');
  blob(g, 1600, 560, 16, 16, BLUE); blob(g, 1650, 560, 16, 16, RED);
  // basket
  basket(g, 560, gy + 10, 1);
}
export function plant(g, t) {
  const gy = GY(); bg(g, '#c9cfdc');
  for (let i = 0; i < 9; i++) box(g, i * 260 - 80, 0, 250, gy, 0, i % 2 ? '#c2c9d8' : '#cbd1de');
  line(g, [[-E.W, 150], [E.W * 2, 150]], 22, '#9aa3b8'); line(g, [[-E.W, 210], [E.W * 2, 210]], 14, '#b0b8c9');
  for (const x of [160, 1760]) line(g, [[x, 150], [x, gy]], 22, '#9aa3b8');
  box(g, -E.W, gy, E.W * 3, E.H, 0, '#a8adb9');
  for (let i = -10; i < 40; i++) poly(g, [[i * 80, gy], [i * 80 + 40, gy], [i * 80 + 20, gy + 26], [i * 80 - 20, gy + 26]], i % 2 ? YEL : '#262b40', 0);
  box(g, 260, 280, 300, 180, 14, '#e8ecf4'); for (let i = 0; i < 3; i++) line(g, [[290, 330 + i * 44], [520 - i * 50, 330 + i * 44]], 8, '#9aa3b8');
}
export function sky(g, t) { bg(g, '#9fd0f0'); for (const [x, y, w] of [[300, 220, 160], [1500, 160, 200], [1000, 320, 120]]) puff(g, x + Math.sin(t * 0.3 + x) * 10, y, w, '#fff8ec'); }
export function puff(g, x, y, w, col = CREAM) { blob(g, x - w * 0.45, y + w * 0.08, w * 0.45, w * 0.32, col); blob(g, x + w * 0.4, y + w * 0.1, w * 0.42, w * 0.3, col); blob(g, x, y - w * 0.08, w * 0.55, w * 0.42, col); }

// ---------- clothes ----------
export function shirt(g, x, y, s = 1, col = RED, rot = 0, o = {}) {
  sc(g, x, y, s, rot);
  poly(g, [[-30, -50], [-72, -28], [-56, 4], [-38, -6], [-38, 52], [38, 52], [38, -6], [56, 4], [72, -28], [30, -50], [0, -38]], col);
  if (o.stain) blob(g, 8, 18, 22 * o.stain, 16 * o.stain, '#7a5a3a');
  g.restore();
}
export function jacket(g, x, y, s = 1, col = BLUE, o = {}) {
  sc(g, x, y, s, o.rot || 0);
  poly(g, [[-34, -70], [-80, -52], [-100, 60], [-74, 66], [-60, -10], [-56, 80], [56, 80], [60, -10], [74, 66], [100, 60], [80, -52], [34, -70], [0, -56]], col);
  if (o.hood !== false) poly(g, [[-34, -70], [-26, -104], [0, -114], [26, -104], [34, -70], [0, -56]], shade(col, -0.12));
  line(g, [[0, -56], [0, 80]], 4, shade(col, -0.35));
  if (o.stripes) { for (const yy of [20, 60]) box(g, -56, yy, 112, 12, 3, YEL); box(g, -98, 40, 24, 10, 3, YEL); box(g, 74, 40, 24, 10, 3, YEL); }
  if (o.soot) for (let i = 0; i < 18; i++) flat(g, -60 + rnd(i) * 120, -40 + rnd(i + 30) * 110, 6 + rnd(i + 9) * 8, 5 + rnd(i + 4) * 6, alpha('#262b40', 0.6 * o.soot));
  if (o.tag) { line(g, [[40, -30], [70, -10]], 3, INK); box(g, 60, -14, 60, 34, 6, CREAM); hand(g, o.tag, 90, 4, { size: 20 }); }
  g.restore();
}
export function suit(g, x, y, s = 1) {
  sc(g, x, y, s);
  curve(g, [-30, -110], [0, -150], [30, -110], 6, STEEL); line(g, [[0, -150], [0, -170]], 6, STEEL); curve(g, [0, -170], [16, -186], [8, -196], 5, STEEL);
  poly(g, [[-90, -110], [90, -110], [100, 120], [-100, 120]], '#4a5068');
  poly(g, [[-26, -110], [26, -110], [0, -30]], CREAM); poly(g, [[-6, -96], [6, -96], [10, -40], [0, -30], [-10, -40]], RED, 2);
  line(g, [[-26, -110], [-40, 0]], 4, INK); line(g, [[26, -110], [40, 0]], 4, INK);
  for (const yy of [10, 50]) flat(g, 0, yy, 6, 6, INK);
  g.restore();
}
export function tumble(g, t, r = 70, cols = [RED, BLUE, YEL, GRN], spd = 2, s = 0.55) { cols.forEach((c, i) => { const a = t * spd + i * Math.PI * 2 / cols.length; shirt(g, Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.45 + r * 0.2, s, c, a * 0.7); }); }
export function basket(g, x, by, s = 1) { sc(g, x, by, s); shirt(g, -40, -120, 0.7, BLUE, -0.4); shirt(g, 40, -126, 0.7, RED, 0.5); poly(g, [[-120, -110], [120, -110], [96, 0], [-96, 0]], '#e9c08a'); for (let i = -2; i <= 2; i++) line(g, [[i * 40, -96], [i * 34, -14]], 4, '#b88a50'); g.restore(); }

// ---------- machines ----------
// home front-loader. x centre, by bottom. o: t, water 0..1, inside(g,t), spin, col, glow, label
export function washer(g, x, by, s = 1, o = {}) {
  const t = o.t || 0; sc(g, x, by, s);
  flat(g, 0, 6, 190, 16, 'rgba(15,20,45,.16)');
  sbox(g, -170, -400, 340, 400, 26, o.col || '#f4f6fb', 0.1);
  box(g, -170, -400, 340, 74, 26, '#dfe5ef'); flat(g, -80, -363, 54, 14, o.screen || '#8fe8ff'); blob(g, 110, -363, 22, 22, '#c9cdd8'); line(g, [[110, -363], [110 + Math.cos(o.dial ?? -1.2) * 16, -363 + Math.sin(o.dial ?? -1.2) * 16]], 5, INK);
  blob(g, 0, -170, 126, 126, '#c9cdd8');
  g.save(); g.beginPath(); g.arc(0, -170, 100, 0, 7); g.clip(); g.fillStyle = '#e4edf5'; g.fillRect(-100, -270, 200, 200);
  if (o.inside) { g.save(); g.translate(0, -170); o.inside(g, t); g.restore(); } else if (o.inside !== null) { g.save(); g.translate(0, -170); tumble(g, t, 100, undefined, o.spin ?? 2.2); g.restore(); }
  if (o.water) { const wl = -70 - 200 * o.water; g.fillStyle = alpha(BLUE, 0.5); g.beginPath(); g.moveTo(-110, wl); for (let i = 0; i <= 10; i++) g.lineTo(-110 + i * 22, wl + Math.sin(t * 6 + i) * 6); g.lineTo(110, -60); g.lineTo(-110, -60); g.closePath(); g.fill(); }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(0, -170, 100, 0, 7); g.stroke();
  flat(g, -42, -218, 20, 40, 'rgba(255,255,255,.5)', 0.6);
  if (o.label) pill(g, o.label, 0, -440, o.labelA ?? 1, { size: 30, bg: o.labelBg || YEL });
  g.restore();
}
export function gauge(g, x, y, r, k, label, o = {}) {
  blob(g, x, y, r * 1.12, r * 1.12, o.rim || DARK); blob(g, x, y, r, r, CREAM);
  const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
  g.strokeStyle = alpha(RED, 0.8); g.lineWidth = r * 0.1; g.beginPath(); g.arc(x, y, r * 0.8, lerp(a0, a1, 0.75), a1); g.stroke();
  for (let i = 0; i <= 10; i++) { const a = lerp(a0, a1, i / 10); line(g, [[x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72], [x + Math.cos(a) * r * (i % 5 ? 0.86 : 0.92), y + Math.sin(a) * r * (i % 5 ? 0.86 : 0.92)]], Math.max(2, r * 0.035), INK); }
  const a = lerp(a0, a1, clamp(k)); line(g, [[x, y], [x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78]], Math.max(4, r * 0.07), RED); blob(g, x, y, r * 0.1, r * 0.1, INK);
  if (label) hand(g, label, x, y + r * 0.48, { size: r * 0.32 });
}
// industrial liquid-CO2 cleaner. o: t, liquid 0..1, fog 0..1, inside(g,t), psi, door 0..1 (closed=1)
export function co2Machine(g, x, by, s = 1, o = {}) {
  const t = o.t || 0; sc(g, x, by, s);
  flat(g, 0, 8, 340, 22, 'rgba(15,20,45,.18)');
  box(g, -300, -70, 600, 70, 10, DARK); for (const lx of [-240, 200]) box(g, lx, -40, 40, 40, 6, '#262b40');
  line(g, [[-330, -170], [-430, -170], [-430, -20]], 28, DARK); line(g, [[330, -380], [400, -380], [400, -20]], 22, '#5a6390');
  sbox(g, -330, -470, 660, 400, 190, o.col || STEEL, 0.14);
  for (const bx of [-300, 300]) line(g, [[bx, -440], [bx, -100]], 10, shade(STEEL, -0.2));
  blob(g, 0, -270, 168, 168, shade(STEEL, -0.18));
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; blob(g, Math.cos(a) * 150, -270 + Math.sin(a) * 150, 10, 10, DARK); }
  g.save(); g.beginPath(); g.arc(0, -270, 128, 0, 7); g.clip(); g.fillStyle = '#d6e2ee'; g.fillRect(-130, -400, 260, 260);
  if (o.inside !== null) { g.save(); g.translate(0, -270); (o.inside || ((g, t) => tumble(g, t, 120, [BLUE, ORG, YEL, RED], 0.9, 0.6)))(g, t); g.restore(); }
  if (o.liquid) { const wl = -142 - 256 * o.liquid; g.fillStyle = alpha(AQUA, 0.6); g.beginPath(); g.moveTo(-140, wl); for (let i = 0; i <= 14; i++) g.lineTo(-140 + i * 20, wl + Math.sin(t * 3 + i * 0.8) * 4); g.lineTo(140, -130); g.lineTo(-140, -130); g.closePath(); g.fill(); for (let i = 0; i < 8; i++) { const by2 = -150 - ((t * 60 + rnd(i) * 200) % (256 * o.liquid)); flat(g, -100 + rnd(i + 3) * 200, by2, 5, 5, 'rgba(255,255,255,.7)'); } }
  if (o.fog) for (let i = 0; i < 7; i++) flat(g, -90 + rnd(i) * 180 + Math.sin(t + i) * 20, -270 + (rnd(i + 5) - 0.5) * 200, 60, 40, `rgba(255,255,255,${0.45 * o.fog})`);
  g.restore();
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(0, -270, 128, 0, 7); g.stroke(); flat(g, -60, -330, 22, 46, 'rgba(255,255,255,.45)', 0.6);
  if (o.psi != null) { box(g, 220, -540, 26, 90, 6, DARK); gauge(g, 233, -570, 66, o.psi / 1200, Math.round(o.psi) + ''); }
  box(g, -250, -150, 120, 50, 8, YEL); hand(g, 'CO2', -190, -124, { size: 34 });
  g.restore();
}
export function tank(g, x, by, h, col = STEEL, label = 'CO2', s = 1) { sc(g, x, by, s); sbox(g, -60, -h, 120, h, 56, col, 0.14); box(g, -20, -h - 40, 40, 44, 8, DARK); line(g, [[-30, -h - 40], [30, -h - 40]], 10, DARK); if (label) { box(g, -48, -h * 0.6, 96, 54, 8, YEL); hand(g, label, 0, -h * 0.6 + 28, { size: 32 }); } g.restore(); }

// ---------- water + gas ----------
export function jug(g, x, by, s = 1, col = BLUE, label) { sc(g, x, by, s); sbox(g, -60, -170, 120, 170, 26, col, 0.12); box(g, -24, -204, 48, 38, 10, shade(col, -0.25)); g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(52, -120, 30, -1.3, 1.3); g.stroke(); flat(g, -28, -110, 10, 36, 'rgba(255,255,255,.45)'); g.restore(); if (label) hand(g, label, x, by - 70 * s, { size: 44 * s, color: CREAM }); }
export function drop(g, x, y, s = 1, col = BLUE) { sc(g, x, y, s); g.fillStyle = col; g.beginPath(); g.moveTo(0, -40); g.quadraticCurveTo(30, 0, 22, 14); g.arc(0, 14, 22, 0, Math.PI); g.quadraticCurveTo(-30, 0, 0, -40); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); flat(g, -8, 10, 6, 9, 'rgba(255,255,255,.8)'); g.restore(); }
export function noWater(g, x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); const k = 0.6 + 0.4 * ease.outBack(clamp(a)); drop(g, x, y, s * k); g.strokeStyle = RED; g.lineWidth = 14 * s; g.beginPath(); g.arc(x, y - 4 * s, 70 * s * k, 0, 7); g.stroke(); line(g, [[x - 50 * s * k, y - 54 * s * k], [x + 50 * s * k, y + 46 * s * k]], 14 * s, RED); g.restore(); }
export function molecule(g, x, y, s = 1, kind = 'co2', rot = 0) {
  sc(g, x, y, s, rot);
  if (kind === 'co2') { line(g, [[-64, -6], [64, -6]], 6, INK); line(g, [[-64, 6], [64, 6]], 6, INK); blob(g, -66, 0, 34, 34, RED); blob(g, 66, 0, 34, 34, RED); blob(g, 0, 0, 38, 38, '#4a5068'); }
  else if (kind === 'o2') { line(g, [[-32, 0], [32, 0]], 10, INK); blob(g, -32, 0, 34, 34, RED); blob(g, 32, 0, 34, 34, RED); }
  else { line(g, [[-52, 22], [0, -22], [52, 22]], 10, INK); blob(g, -52, 22, 32, 32, '#6fb8ff'); blob(g, 0, -22, 32, 32, '#6fb8ff'); blob(g, 52, 22, 32, 32, '#6fb8ff'); }
  g.restore();
}
export function gasCloud(g, x, y, w, t, col = '#dfe6f2', a = 1) { g.save(); g.globalAlpha *= a; for (let i = 0; i < 6; i++) { const ang = i * 1.05 + t * 0.6; blob(g, x + Math.cos(ang) * w * 0.32, y + Math.sin(ang) * w * 0.18, w * 0.3, w * 0.22, col); } blob(g, x, y, w * 0.38, w * 0.26, col); g.restore(); }
export function can(g, x, by, s = 1, t = 0) { sc(g, x, by, s); sbox(g, -50, -180, 100, 180, 14, RED, 0.12); box(g, -46, -186, 92, 16, 6, '#c9cdd8'); box(g, -50, -120, 100, 40, 4, CREAM); hand(g, 'FIZZ', 0, -100, { size: 28, color: RED }); g.restore(); for (let i = 0; i < 9; i++) { const yy = by - 190 * s - ((t * 90 + rnd(i) * 160) % 160) * s; flat(g, x + (rnd(i + 7) - 0.5) * 70 * s + Math.sin(t * 4 + i) * 6, yy, 7 * s, 7 * s, 'rgba(255,255,255,.95)'); g.strokeStyle = alpha(INK, 0.5); g.lineWidth = 2; g.beginPath(); g.arc(x + (rnd(i + 7) - 0.5) * 70 * s + Math.sin(t * 4 + i) * 6, yy, 7 * s, 0, 7); g.stroke(); } }
export function dryIce(g, x, by, s = 1, t = 0, k = 1) { sc(g, x, by, s * k); sbox(g, -90, -150, 180, 150, 14, '#eef6fb', 0.12); poly(g, [[-90, -150], [-50, -190], [130, -190], [90, -150]], '#f8fcff'); poly(g, [[90, -150], [130, -190], [130, -40], [90, 0]], '#d6e6f0'); g.restore(); for (let i = 0; i < 6; i++) { const p = ((t * 0.5 + i / 6) % 1); flat(g, x + (rnd(i) - 0.5) * 200 * s + p * 60, by - 180 * s * k - p * 220, (50 + p * 60) * s, (26 + p * 30) * s, `rgba(255,255,255,${0.7 * (1 - p)})`); } }
export function gasCan(g, x, by, s = 1) { sc(g, x, by, s); poly(g, [[-80, 0], [-80, -170], [-40, -210], [80, -210], [80, 0]], RED); box(g, -50, -200, 60, 22, 10, shade(RED, -0.2)); line(g, [[60, -210], [96, -250]], 14, '#262b40'); line(g, [[-50, -150], [50, -40]], 6, shade(RED, -0.25)); line(g, [[50, -150], [-50, -40]], 6, shade(RED, -0.25)); g.restore(); }
export function flame(g, x, y, s = 1, t = 0) { const f = 1 + Math.sin(t * 14) * 0.08; sc(g, x, y, s); g.scale(1, f); g.fillStyle = ORG; g.beginPath(); g.moveTo(0, -110); g.quadraticCurveTo(60, -40, 40, 0); g.quadraticCurveTo(0, 30, -40, 0); g.quadraticCurveTo(-60, -40, 0, -110); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = YEL; g.beginPath(); g.moveTo(0, -60); g.quadraticCurveTo(26, -20, 18, 0); g.quadraticCurveTo(0, 12, -18, 0); g.quadraticCurveTo(-26, -20, 0, -60); g.fill(); g.restore(); }
export function barrel(g, x, by, s = 1, col = PURP, label = 'PERC') { sc(g, x, by, s); sbox(g, -90, -240, 180, 240, 20, col, 0.14); for (const yy of [-180, -60]) line(g, [[-90, yy], [90, yy]], 6, shade(col, -0.3)); box(g, -64, -150, 128, 64, 8, CREAM); hand(g, label, 0, -116, { size: 40 }); g.restore(); }
export function warn(g, x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); sc(g, x, y, s * (0.6 + 0.4 * ease.outBack(clamp(a)))); poly(g, [[0, -90], [90, 66], [-90, 66]], YEL, 5); box(g, -9, -40, 18, 62, 8, INK); blob(g, 0, 44, 11, 11, INK); g.restore(); g.restore(); }
export function germ(g, x, y, s = 1, t = 0, col = '#7cd36d', pop = 0) {
  if (pop >= 1) return; sc(g, x, y, s * (1 + pop * 0.5)); g.globalAlpha *= 1 - pop; g.rotate(Math.sin(t * 2 + x) * 0.2);
  for (let i = 0; i < 8; i++) { const a = i * 0.785; line(g, [[Math.cos(a) * 40, Math.sin(a) * 40], [Math.cos(a) * 62, Math.sin(a) * 62]], 8, shade(col, -0.2)); blob(g, Math.cos(a) * 64, Math.sin(a) * 64, 9, 9, shade(col, -0.2)); }
  blob(g, 0, 0, 48, 44, col); flat(g, -14, -6, 8, 10, INK); flat(g, 14, -6, 8, 10, INK); curve(g, [-14, 18], [0, 8], [14, 18], 4, INK); g.restore();
}
export function stink(g, x, y, t, a = 1, col = '#7cb342') { if (a <= 0) return; g.save(); g.globalAlpha *= a; for (let i = 0; i < 3; i++) { const xx = x + (i - 1) * 46; g.strokeStyle = alpha(col, 0.8); g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k < 7; k++) g.lineTo(xx + Math.sin(k * 1.3 + t * 5 + i) * 14, y - k * 22 - ((t * 30) % 22)); g.stroke(); } g.restore(); }
export function sparkle(g, x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); sc(g, x, y, s * a); poly(g, [[0, -40], [10, -10], [40, 0], [10, 10], [0, 40], [-10, 10], [-40, 0], [-10, -10]], YEL, 2); g.restore(); g.restore(); }
export function storm(g, x, y, s = 1, t = 0, flash = 0) { puff(g, x, y, 260 * s, '#8a93ab'); if (flash > 0) { g.save(); g.globalAlpha *= flash; poly(g, [[x - 20 * s, y + 60 * s], [x + 30 * s, y + 60 * s], [x, y + 140 * s], [x + 40 * s, y + 140 * s], [x - 30 * s, y + 280 * s], [x - 5 * s, y + 170 * s], [x - 40 * s, y + 170 * s]], YEL); g.restore(); } }
export function bead(g, x, y, r = 12, col = '#f4f6fb') { blob(g, x, y, r, r, col); flat(g, x - r * 0.35, y - r * 0.35, r * 0.3, r * 0.3, '#fff'); }
export function beads(g, cx, cy, n, w, h, t = 0, spd = 0, seed = 0, r = 11) { for (let i = 0; i < n; i++) { const a = rnd(i + seed) * 6.28 + t * spd * (0.6 + rnd(i + 50) * 0.8); bead(g, cx + Math.cos(a) * w * rnd(i + seed + 20), cy + Math.sin(a) * h * rnd(i + seed + 40), r); } }
export function trophy(g, x, y, s = 1) { sc(g, x, y, s); g.fillStyle = YEL; g.beginPath(); g.moveTo(-80, -200); g.lineTo(80, -200); g.quadraticCurveTo(80, -80, 0, -70); g.quadraticCurveTo(-80, -80, -80, -200); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); g.lineWidth = 12; g.strokeStyle = '#e0b020'; for (const k of [-1, 1]) { g.beginPath(); g.arc(k * 84, -160, 30, 0, 7); g.stroke(); } box(g, -14, -72, 28, 40, 4, '#e0b020'); box(g, -60, -34, 120, 34, 8, '#8a5a34'); g.restore(); }
export function filter(g, x, y, s = 1, t = 0, k = 1) { sc(g, x, y, s); line(g, [[-260, 0], [-90, 0]], 40, '#c9cdd8'); line(g, [[90, 0], [260, 0]], 40, '#c9cdd8'); sbox(g, -90, -90, 180, 180, 30, '#dfe5ef', 0.12); g.save(); g.beginPath(); g.rect(-70, -70, 140, 140); g.clip(); g.strokeStyle = alpha(SLATE, 0.5); g.lineWidth = 3; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(i * 20, -80); g.lineTo(i * 20, 80); g.stroke(); g.beginPath(); g.moveTo(-80, i * 20); g.lineTo(80, i * 20); g.stroke(); } for (let i = 0; i < Math.floor(14 * k); i++) fiber(g, -50 + rnd(i) * 100, -50 + rnd(i + 9) * 100, 0.8, [PURP, ORG, BLUE, RED][i % 4], rnd(i + 3) * 6); g.restore(); g.restore(); }
export function fiber(g, x, y, s = 1, col = PURP, rot = 0) { sc(g, x, y, s, rot); g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-26, 0); g.bezierCurveTo(-10, -16, 6, 16, 26, -2); g.stroke(); g.restore(); }
export function fish(g, x, y, s = 1, col = ORG, t = 0) { sc(g, x, y, s); g.rotate(Math.sin(t * 3 + x) * 0.08); poly(g, [[40, 0], [70, -26], [70, 26]], shade(col, -0.1)); blob(g, 0, 0, 52, 30, col); flat(g, -26, -6, 6, 6, INK); g.restore(); }
export function anchor(g, x, y, s = 1, col = '#2f3e66') { sc(g, x, y, s); g.strokeStyle = col; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.arc(0, -120, 26, 0, 7); g.stroke(); line(g, [[0, -94], [0, 90]], 18, col); line(g, [[-60, -50], [60, -50]], 18, col); g.beginPath(); g.arc(0, 20, 80, 0.2, Math.PI - 0.2); g.stroke(); for (const k of [-1, 1]) line(g, [[k * 78, 36], [k * 98, 6]], 16, col); g.restore(); }
export function coin(g, x, y, r = 50, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); blob(g, x, y, r, r, YEL); blob(g, x, y, r * 0.78, r * 0.78, '#ffe07a'); hand(g, '$', x, y + r * 0.1, { size: r * 1.1, color: '#a07a10' }); g.restore(); }
export function priceTag(g, x, y, str, s = 1, rot = -0.15) { sc(g, x, y, s, rot); poly(g, [[-110, -46], [80, -46], [120, 0], [80, 46], [-110, 46]], YEL, 4); blob(g, 82, 0, 10, 10, CREAM); hand(g, str, -20, 8, { size: 54 }); g.restore(); }
export function starLabel(g, x, y, s = 1, str = '14 GAL') { sc(g, x, y, s); box(g, -110, -140, 220, 280, 18, CREAM); box(g, -110, -140, 220, 70, 18, BLUE); poly(g, [[0, -132], [12, -112], [34, -110], [18, -96], [22, -74], [0, -86], [-22, -74], [-18, -96], [-34, -110], [-12, -112]], YEL, 2); hand(g, 'WATER / LOAD', 0, -30, { size: 30, color: SLATE }); hand(g, str, 0, 40, { size: 64 }); line(g, [[-80, 100], [80, 100]], 6, '#c9cdd8'); g.restore(); }
export function house(g, x, by, s = 1, col = '#ffe0b0') { sc(g, x, by, s); sbox(g, -200, -260, 400, 260, 10, col, 0.1); poly(g, [[-240, -250], [0, -430], [240, -250]], RED); box(g, -50, -150, 100, 150, 10, '#8a5a34'); box(g, 90, -200, 80, 70, 8, '#9fd0f0'); box(g, -170, -200, 80, 70, 8, '#9fd0f0'); g.restore(); }
export function hotel(g, x, by, s = 1) { sc(g, x, by, s); sbox(g, -170, -520, 340, 520, 10, '#f4b8a0', 0.1); for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) box(g, -130 + c * 100, -480 + r * 74, 60, 46, 6, '#9fd0f0'); box(g, -50, -90, 100, 90, 8, '#8a5a34'); box(g, -120, -580, 240, 60, 10, SLATE); hand(g, 'HOTEL', 0, -548, { size: 40, color: CREAM }); g.restore(); }
export function clipboard(g, x, y, s, items, t0s, t, title) { sc(g, x, y, s); box(g, -260, -300, 520, 620, 20, '#c98b4f'); box(g, -230, -270, 460, 570, 10, CREAM); box(g, -80, -320, 160, 50, 12, STEEL); if (title) hand(g, title, 0, -200, { size: 52 }); items.forEach((str, i) => { const a = clamp((t - t0s[i]) / 0.3); const yy = -100 + i * 100; box(g, -200, yy - 26, 52, 52, 8, '#fff'); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-200, yy - 26, 52, 52); if (a > 0) line(g, [[-192, yy], [-178, yy + 16], [-152, yy - 18]], 8 * a, RED); hand(g, str, -130, yy + 4, { size: 40, align: 'left', alpha: 0.35 + 0.65 * a }); }); g.restore(); }
export function door(g, x, by, w = 220, h = 420) { box(g, x - w / 2 - 20, by - h - 20, w + 40, h + 20, 8, '#9a7a50'); box(g, x - w / 2, by - h, w, h, 6, '#c98b4f'); blob(g, x + w * 0.35, by - h * 0.48, 12, 12, YEL); }
export function pressureArrows(g, cx, cy, r, k, col = RED) { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r0 = r + 90 - 40 * k, r1 = r + 20; const x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0, x1 = cx + Math.cos(a) * r1, y1 = cy + Math.sin(a) * r1; line(g, [[x0, y0], [x1, y1]], 10, col); line(g, [[x1 + Math.cos(a + 0.6) * 26, y1 + Math.sin(a + 0.6) * 26], [x1, y1], [x1 + Math.cos(a - 0.6) * 26, y1 + Math.sin(a - 0.6) * 26]], 10, col); } }
// piston cylinder: gas -> liquid as k goes 0..1
export function cylinder(g, x, y, w, h, k, t, lbl = true) {
  box(g, x - w / 2 - 14, y - h, 14, h, 4, DARK); box(g, x + w / 2, y - h, 14, h, 4, DARK); box(g, x - w / 2 - 14, y, w + 28, 14, 4, DARK);
  const py = lerp(y - h + 20, y - h * 0.38, ease.inOut(k));
  g.save(); g.beginPath(); g.rect(x - w / 2, py, w, y - py); g.clip(); g.fillStyle = '#eef3f9'; g.fillRect(x - w / 2, py, w, y - py);
  const n = 16; for (let i = 0; i < n; i++) { const fx = x - w / 2 + 30 + rnd(i) * (w - 60), fy = lerp(py + 30 + rnd(i + 5) * (y - py - 60), y - 30 - rnd(i + 5) * h * 0.18, ease.inOut(k)); molecule(g, fx + Math.sin(t * 3 + i) * 10 * (1 - k), fy, 0.32, 'co2', t * (1 - k) + i); }
  if (k > 0.55) { const lk = (k - 0.55) / 0.45; g.fillStyle = alpha(AQUA, 0.55 * lk); g.fillRect(x - w / 2, y - h * 0.24, w, h * 0.24); }
  g.restore();
  box(g, x - w / 2 + 4, py - 30, w - 8, 30, 6, STEEL); box(g, x - 16, py - 260, 32, 230, 6, STEEL); box(g, x - 80, py - 290, 160, 34, 10, DARK);
  if (lbl) pill(g, k > 0.7 ? 'LIQUID' : 'GAS', x, y + 70, 1, { size: 36, bg: k > 0.7 ? AQUA : '#dfe6f2' });
}
// chapter card
export function chCard(g, t, n, title, icon) {
  paper(g); const pop = ease.outBack(prog(t, 0, 0.4));
  g.save(); g.translate(520, 560); g.scale(pop, pop); g.rotate(Math.sin(t * 1.5) * 0.02); icon(g, t); g.restore();
  const a = ease.out(prog(t, 0.15, 0.5)); g.save(); g.globalAlpha *= a;
  blob(g, 1000, 300, 74, 74, YEL); hand(g, String(n), 1000, 306, { size: 96 });
  const lines = title.split('\n'); lines.forEach((l, i) => hand(g, l, 920, 500 + i * 130 - (lines.length - 1) * 50, { size: 120, align: 'left', shadow: alpha(BLUE, 0.6) }));
  hand(g, `chapter ${n} of 7`, 924, 500 + lines.length * 130 - (lines.length - 1) * 50, { size: 50, align: 'left', color: SLATE });
  g.restore();
}
