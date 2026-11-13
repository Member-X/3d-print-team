// food.js — props + sets for "Which 3D Printing Filaments Are Actually Food Safe?" (sketchbook style).
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, bg, blob, flat, box, sbox, line, curve, soft, pill, hand, wt } from '/engine/sketch-kit.js';
import { paper } from './sets.js';
import { spool, check, cross } from './props.js';
import { rnd } from './fails.js';

export const BLUE = '#4f9bd8', AQUA = '#9fe3f2', STEEL = '#8a93ab', DARK = '#3a4166', RED = '#ff5a4e', YEL = '#ffd23f', CREAM = '#fff8ec', SLATE = '#5a6390', GRN = '#5cc46a', ORG = '#ff8a3d', PURP = '#a66bd8', BRASS = '#c9a24a', SS = '#c9d1de', NAT = '#efe6cf', PINK = '#ff9fb6';
export const PLA = GRN, PETG = BLUE, PP = '#f4f1e8';
const ob = (p) => p <= 0 ? 0 : ease.outBack(p);
export const pw = (info, word, fb, t, d = 0.3) => { const w = wt(info, word, fb); return ease.out(prog(t, w - 0.1, w - 0.1 + d)); };
export const pb = (info, word, fb, t, d = 0.35) => { const w = wt(info, word, fb); return ob(prog(t, w - 0.1, w - 0.1 + d)); };
export const popAt = (t, t0, d = 0.35) => ob(prog(t, t0, t0 + d));
export const inAt = (t, t0, d = 0.3) => ease.out(prog(t, t0, t0 + d));
export { rnd };
export const sc = (g, x, y, s, rot = 0) => { g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s, s); };
export const poly = (g, pts, col, w = 3) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); if (w) { g.strokeStyle = INK; g.lineWidth = w; g.stroke(); } };
// draw fn scaled from centre by k (pop-in)
export const popDraw = (g, x, y, k, fn) => { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); fn(g); g.restore(); };

// ---------- set: kitchen (counter top at KC) ----------
export const KC = 700;
export function kitchen(g, t) {
  const gy = GY(); bg(g, '#f6e6cf');
  // backsplash tiles
  box(g, -E.W, 430, E.W * 3, KC - 430, 0, '#e9f2f6');
  for (let x = -40; x < E.W + 80; x += 90) line(g, [[x, 430], [x, KC]], 2, 'rgba(90,99,144,.18)');
  for (let y = 475; y < KC; y += 45) line(g, [[-E.W, y], [E.W * 2, y]], 2, 'rgba(90,99,144,.18)');
  // upper cabinets
  for (let i = 0; i < 3; i++) { sbox(g, 80 + i * 300, 60, 280, 300, 14, '#9fc7a8', 0.1); blob(g, 330 + i * 300 - (i % 2 ? 220 : 0), 320, 9, 9, BRASS); }
  // window
  box(g, 1080, 90, 520, 300, 16, CREAM); box(g, 1100, 110, 480, 260, 8, '#9fd0f0'); line(g, [[1340, 110], [1340, 370]], 10, CREAM);
  flat(g, 1480, 170, 26, 26, YEL); flat(g, 1200, 330, 90, 30, '#8fcf7a');
  // shelf + jars
  box(g, 1660, 250, 280, 16, 6, '#9a7a50');
  [[1700, ORG], [1780, RED], [1860, YEL]].forEach(([x, c]) => { sbox(g, x - 28, 170, 56, 80, 12, alpha(c, 0.85), 0.1); box(g, x - 30, 160, 60, 18, 6, shade(c, -0.25)); });
  // counter
  sbox(g, -E.W, KC, E.W * 3, 34, 4, '#e3d3b4', 0.1);
  box(g, -E.W, KC + 34, E.W * 3, gy - KC + 400, 0, '#9fc7a8');
  for (let i = 0; i < 7; i++) { box(g, 20 + i * 290, KC + 70, 260, 260, 14, '#aed2b5'); blob(g, 150 + i * 290, KC + 110, 30, 7, BRASS); }
  box(g, -E.W, gy + 60, E.W * 3, 400, 0, '#d9c3a0');
}
// a sink in the counter (centre x)
export function sink(g, x, t, on = 1) {
  box(g, x - 200, KC - 6, 400, 30, 10, '#c9d1de'); box(g, x - 170, KC, 340, 18, 6, '#8a93ab');
  line(g, [[x + 120, KC - 6], [x + 120, KC - 170], [x + 40, KC - 170], [x + 40, KC - 140]], 16, '#a8b1c4');
  if (on > 0) { g.save(); g.globalAlpha *= on; g.strokeStyle = alpha('#9fd0f0', 0.9); g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + 40, KC - 130); g.lineTo(x + 40 + Math.sin(t * 20) * 2, KC - 10); g.stroke(); g.restore(); }
}

// ---------- kitchen things ----------
const starPts = (R, r, n = 5) => { const p = []; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r : R; p.push([Math.cos(a) * rr, Math.sin(a) * rr]); } return p; };
// star cookie cutter seen from above (x,y centre)
export function cutter(g, x, y, s = 1, col = PETG, rot = 0, o = {}) {
  sc(g, x, y, s, rot); const pts = starPts(110, 50);
  g.lineJoin = 'round';
  g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath();
  g.strokeStyle = INK; g.lineWidth = 30; g.stroke(); g.strokeStyle = col; g.lineWidth = 22; g.stroke();
  g.strokeStyle = alpha('#ffffff', 0.35); g.lineWidth = 5; g.stroke();
  if (o.scratch) { g.strokeStyle = alpha(INK, 0.7 * o.scratch); g.lineWidth = 3; for (let i = 0; i < 5; i++) { const a = rnd(i + 4) * 6.28, r = 70 + rnd(i) * 30; g.beginPath(); g.moveTo(Math.cos(a) * r, Math.sin(a) * r); g.lineTo(Math.cos(a) * r + 18, Math.sin(a) * r - 10); g.stroke(); } }
  g.restore();
}
export function starCookie(g, x, y, s = 1, rot = 0) { sc(g, x, y, s, rot); poly(g, starPts(100, 46), '#e8b46a', 4); poly(g, starPts(70, 32), '#f2c98a', 0); for (let i = 0; i < 5; i++) flat(g, (rnd(i) - 0.5) * 70, (rnd(i + 3) - 0.5) * 70, 6, 6, '#c98b4f'); g.restore(); }
// dough slab on a tray (top-down-ish), holes = [[dx,dy]] star holes
export function dough(g, x, y, w = 620, h = 260, holes = []) {
  box(g, x - w / 2 - 30, y - h / 2 - 24, w + 60, h + 48, 20, '#a8b1c4');
  blob(g, x, y, w / 2, h / 2, '#f4dcae');
  for (const [dx, dy] of holes) { sc(g, x + dx, y + dy, 0.55); poly(g, starPts(100, 46), '#d9bd8a', 3); g.restore(); }
}
// printed cup (by = bottom), droop 0..1 sags the rim, o.liquid colour fill 0..1
export function pcup(g, x, by, s = 1, col = PLA, o = {}) {
  const d = (o.droop || 0); sc(g, x, by, s);
  const L = -90, R = 90, top = -230;
  g.fillStyle = col; g.beginPath(); g.moveTo(L + 10, 0); g.lineTo(L - 6 - d * 30, top + d * 60); g.quadraticCurveTo(0, top + d * 120, R + 6 + d * 10, top + d * 20); g.lineTo(R - 10, 0); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  g.strokeStyle = alpha(shade(col, -0.35), 0.55); g.lineWidth = 2; for (let yy = -16; yy > top + 10; yy -= 16) { const k = yy / top; g.beginPath(); g.moveTo(L + 10 - 16 * k - d * 30 * k * k, yy + d * 60 * k * k); g.quadraticCurveTo(0, yy + d * 110 * k * k, R - 10 + 16 * k + d * 10 * k * k, yy + d * 20 * k * k); g.stroke(); }
  if (o.liquid) { g.fillStyle = alpha(o.liqCol || '#8a5a34', 0.9); g.beginPath(); g.ellipse(0, top + 16 + d * 70, 86 + d * 10, 18, 0, 0, 7); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(R - 4, -112, 56, -1.25, 1.25); g.stroke(); g.strokeStyle = col; g.lineWidth = 6; g.stroke();
  g.restore();
}
// measuring scoop, warp 0..1
export function scoop(g, x, y, s = 1, col = PLA, warp = 0, rot = 0) {
  sc(g, x, y, s, rot);
  g.fillStyle = col; g.beginPath(); g.moveTo(-90, -60); g.quadraticCurveTo(-100, 70, 0, 70); g.quadraticCurveTo(100, 70, 90, -60 + warp * 40); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  flat(g, 0, -56 + warp * 20, 88, 16, shade(col, -0.2));
  g.save(); g.translate(86, -50 + warp * 30); g.rotate(warp * 0.7); box(g, 0, -16, 220, 32, 14, col); g.restore();
  g.restore();
}
export function dishwasher(g, x, by, s = 1, o = {}) {
  const open = o.open || 0, glow = o.glow || 0, t = o.t || 0; sc(g, x, by, s);
  sbox(g, -220, -440, 440, 440, 18, '#dfe5ef', 0.1); box(g, -220, -440, 440, 70, 18, '#c9d1de');
  for (let i = 0; i < 4; i++) blob(g, -150 + i * 50, -405, 12, 12, i === 0 ? GRN : STEEL);
  if (o.label) hand(g, o.label, 110, -402, { size: 28, color: RED });
  if (open > 0) {
    box(g, -200, -360, 400, 350, 10, '#5a6390'); soft(g, 0, -190, 240, ORG, 0.35 * glow);
    for (const yy of [-300, -150]) { line(g, [[-180, yy], [180, yy]], 6, '#c9d1de'); for (let i = 0; i < 9; i++) line(g, [[-160 + i * 40, yy], [-160 + i * 40, yy - 40]], 4, '#c9d1de'); }
    if (o.inside) o.inside(g, t);
    const dh = 350 * open; g.save(); g.translate(0, 0); box(g, -220, -10, 440, Math.min(80, dh * 0.25), 10, '#c9d1de'); g.restore();
  } else box(g, -180, -340, 360, 30, 12, '#a8b1c4');
  if (glow > 0 && !open) { soft(g, 0, -220, 260, ORG, 0.3 * glow); }
  for (let i = 0; i < 3 && glow > 0; i++) { const p = (t * 0.6 + i / 3) % 1; g.save(); g.globalAlpha *= glow * (1 - p); g.strokeStyle = '#ffffff'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k < 5; k++) g.lineTo(-60 + i * 60 + Math.sin(k + t * 4 + i) * 10, -450 - p * 90 - k * 16); g.stroke(); g.restore(); }
  g.restore();
}
export function kettle(g, x, y, s = 1, rot = 0, t = 0, pour = 0) {
  sc(g, x, y, s, rot);
  sbox(g, -110, -150, 220, 150, 70, '#e8ecf4', 0.12); box(g, -40, -176, 80, 30, 12, DARK);
  g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.arc(0, -150, 100, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); g.strokeStyle = DARK; g.lineWidth = 10; g.stroke();
  poly(g, [[100, -80], [190, -150], [200, -130], [110, -40]], '#e8ecf4');
  g.restore();
}
export function waterBottle(g, x, by, s = 1) { sc(g, x, by, s); g.fillStyle = alpha('#9fd0f0', 0.85); g.beginPath(); g.moveTo(-50, 0); g.lineTo(-50, -170); g.quadraticCurveTo(-50, -220, -20, -240); g.lineTo(20, -240); g.quadraticCurveTo(50, -220, 50, -170); g.lineTo(50, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3.5; g.stroke(); box(g, -24, -272, 48, 34, 8, BLUE); box(g, -50, -140, 100, 50, 4, CREAM); hand(g, 'PET', 0, -112, { size: 28, color: BLUE }); g.restore(); }
export function yogurt(g, x, by, s = 1) { sc(g, x, by, s); poly(g, [[-70, -150], [70, -150], [52, 0], [-52, 0]], '#fff8ec'); box(g, -78, -164, 156, 22, 8, PINK); hand(g, '5', 0, -70, { size: 54, color: SLATE }); g.restore(); }
export function tub(g, x, by, s = 1, col = '#e8ecf4') { sc(g, x, by, s); poly(g, [[-120, -120], [120, -120], [104, 0], [-104, 0]], alpha(col, 0.95)); box(g, -132, -142, 264, 28, 10, BLUE); g.restore(); }
// rubber stamp mark
export function stamp(g, str, x, y, a = 1, col = RED, rot = -0.12, size = 54) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); const s = lerp(1.6, 1, ease.out(clamp(a))); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.font = `400 ${size}px "Patrick Hand"`; const w = Math.max(160, str.length * size * 0.52 + 60), h = size * 1.6;
  g.strokeStyle = col; g.lineWidth = 7; g.strokeRect(-w / 2, -h / 2, w, h); g.lineWidth = 3; g.strokeRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20);
  hand(g, str, 0, size * 0.12, { size, color: col }); g.restore();
}
// paper sheet with title + text lines (x,y centre)
export function sheet(g, x, y, s = 1, title = '', lines = [], a = 1, rot = 0) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); sc(g, x, y, s, rot);
  flat(g, 10, 330, 230, 18, 'rgba(15,20,45,.12)'); box(g, -230, -310, 460, 620, 10, '#ffffff');
  poly(g, [[150, -310], [230, -230], [150, -230]], '#e8ecf4', 3);
  if (title) hand(g, title, -190, -230, { size: 50, align: 'left', color: SLATE });
  for (let i = 0; i < 8; i++) { const yy = -150 + i * 52; if (lines[i]) hand(g, lines[i], -190, yy + 8, { size: 34, align: 'left' }); else line(g, [[-190, yy], [lerp(60, 180, rnd(i + 11)), yy]], 6, '#d4d9e4'); }
  g.restore(); g.restore();
}
export function corn(g, x, by, s = 1) { sc(g, x, by, s); line(g, [[0, 0], [0, -120]], 12, '#6bb366'); blob(g, 0, -190, 46, 90, YEL); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) flat(g, -16 + j * 32, -250 + i * 34, 10, 9, '#ffb020'); poly(g, [[-10, -120], [-80, -200], [-50, -110]], '#7cc36d'); poly(g, [[10, -120], [80, -210], [50, -110]], '#7cc36d'); g.restore(); }
export function cane(g, x, by, s = 1) { sc(g, x, by, s); for (const dx of [-30, 0, 30]) { line(g, [[dx, 0], [dx * 1.4, -300]], 18, '#8fcf7a'); for (let k = 1; k < 5; k++) line(g, [[dx * (1 + 0.4 * k / 5) - 12, -k * 60], [dx * (1 + 0.4 * k / 5) + 12, -k * 60]], 5, '#5a9a50'); } poly(g, [[0, -280], [-90, -360], [-20, -300]], '#7cc36d'); g.restore(); }
export function toyBlock(g, x, by, s = 1, col = RED) { sc(g, x, by, s); sbox(g, -90, -130, 180, 130, 12, col, 0.12); for (const dx of [-45, 45]) box(g, dx - 26, -160, 52, 34, 10, shade(col, 0.05)); g.restore(); }
export function babyBowl(g, x, by, s = 1) { sc(g, x, by, s); g.fillStyle = PINK; g.beginPath(); g.moveTo(-130, -90); g.quadraticCurveTo(-120, 0, 0, 0); g.quadraticCurveTo(120, 0, 130, -90); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); flat(g, 0, -90, 128, 20, shade(PINK, -0.15)); line(g, [[60, -110], [150, -190]], 12, YEL); blob(g, 50, -100, 24, 14, YEL); g.restore(); }
export function wrapper(g, x, by, s = 1) { sc(g, x, by, s); poly(g, [[-120, -150], [120, -150], [120, 0], [-120, 0]], '#dfe8f5'); poly(g, [[-120, -150], [-150, -175], [-150, 25], [-120, 0]], '#c9d4f0'); poly(g, [[120, -150], [150, -175], [150, 25], [120, 0]], '#c9d4f0'); hand(g, 'WAX', 0, -66, { size: 44, color: SLATE }); g.restore(); }
export function bleach(g, x, by, s = 1) { sc(g, x, by, s); sbox(g, -70, -230, 140, 230, 30, '#f4f6fb', 0.1); box(g, -26, -270, 52, 44, 10, BLUE); g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(60, -170, 30, -1.6, 1.6); g.stroke(); box(g, -60, -150, 120, 60, 6, BLUE); hand(g, 'BLEACH', 0, -112, { size: 30, color: CREAM }); g.restore(); }
export function epoxyCan(g, x, by, s = 1) { sc(g, x, by, s); sbox(g, -110, -220, 220, 220, 16, '#e8ecf4', 0.12); flat(g, 0, -220, 110, 22, '#c9d1de'); box(g, -110, -160, 220, 90, 4, YEL); hand(g, 'EPOXY', 0, -108, { size: 46 }); hand(g, 'FOOD-SAFE ONCE CURED', 0, -40, { size: 22, color: SLATE }); g.restore(); }
export function brush(g, x, y, s = 1, rot = 0, col = '#ffe7a0') { sc(g, x, y, s, rot); box(g, -14, -260, 28, 180, 10, '#c98b4f'); box(g, -36, -90, 72, 40, 6, STEEL); poly(g, [[-36, -52], [36, -52], [30, 30], [-30, 30]], col); g.restore(); }
export function resinPrinter(g, x, by, s = 1, t = 0, glow = 1) {
  sc(g, x, by, s); flat(g, 0, 6, 220, 18, 'rgba(15,20,45,.16)');
  sbox(g, -190, -120, 380, 120, 14, DARK, 0.12); g.fillStyle = alpha('#ff8a3d', 0.55); g.fillRect(-170, -560, 340, 440); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(-170, -560, 340, 440);
  soft(g, 0, -180, 220, PURP, 0.45 * glow * (0.8 + 0.2 * Math.sin(t * 6)));
  line(g, [[120, -540], [120, -150]], 12, STEEL); box(g, -110, -330 + Math.sin(t) * 20, 230, 30, 6, STEEL);
  box(g, -130, -150, 260, 30, 6, alpha(PURP, 0.8)); g.restore();
}
// magnified layer grooves block (x0,y0 top-left)
export function grooves(g, x0, y0, w, h, col = PLA, n = 6) {
  box(g, x0, y0, w, h, 18, col); const step = h / n;
  for (let i = 0; i < n; i++) { const yy = y0 + i * step; g.fillStyle = shade(col, 0.12); g.beginPath(); g.ellipse(x0 + w / 2, yy + step / 2, w / 2 - 4, step / 2 - 2, 0, 0, 7); g.fill(); g.strokeStyle = shade(col, -0.35); g.lineWidth = 3; g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(x0, y0, w, h);
}
// forum post card
export function post(g, x, y, w, user, str, a = 1, rot = 0, icon) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); sc(g, x, y, 0.7 + 0.3 * ob(clamp(a)), rot);
  flat(g, 8, 130, w / 2, 16, 'rgba(15,20,45,.12)'); box(g, -w / 2, -120, w, 240, 20, '#ffffff');
  blob(g, -w / 2 + 60, -60, 32, 32, '#c9d4f0'); hand(g, user, -w / 2 + 110, -56, { size: 36, align: 'left', color: SLATE });
  hand(g, str, -w / 2 + 40, 40, { size: 54, align: 'left' }); if (icon) icon(g, w / 2 - 70, 30);
  g.restore(); g.restore();
}
// risk slider: k 0 (low) .. 1 (high)
export function slider(g, x, y, w, k, a = 1) {
  if (a <= 0) return; g.save(); g.globalAlpha *= a;
  const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, GRN); gr.addColorStop(0.5, YEL); gr.addColorStop(1, RED);
  g.fillStyle = gr; g.beginPath(); g.roundRect(x - w / 2, y - 22, w, 44, 22); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  const kx = x - w / 2 + w * clamp(k); blob(g, kx, y, 40, 40, CREAM); line(g, [[kx, y - 18], [kx, y + 18]], 5, INK);
  hand(g, 'LOW RISK', x - w / 2, y + 90, { size: 44, align: 'left', color: shade(GRN, -0.3) }); hand(g, 'HIGH RISK', x + w / 2, y + 90, { size: 44, align: 'right', color: RED });
  g.restore();
}
export function calendar(g, x, y, s, k) { sc(g, x, y, s); box(g, -200, -200, 400, 400, 18, '#ffffff'); box(g, -200, -200, 400, 90, 18, RED); hand(g, 'CURE TIME', 0, -150, { size: 44, color: CREAM }); for (let i = 0; i < 7; i++) { const cx = -150 + (i % 4) * 100, cy = -40 + Math.floor(i / 4) * 120; hand(g, String(i + 1), cx, cy, { size: 48, color: SLATE }); if (k * 7 > i + 0.5) cross(g, cx, cy - 6, 30, clamp(k * 7 - i - 0.5), RED); } g.restore(); }
export function clock(g, x, y, r, k = 0) { blob(g, x, y, r, r, CREAM); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(g, [[x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78], [x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9]], 4, INK); } const a1 = -Math.PI / 2 + k * Math.PI * 2, a2 = -Math.PI / 2 + k * Math.PI * 24; line(g, [[x, y], [x + Math.cos(a1) * r * 0.5, y + Math.sin(a1) * r * 0.5]], 9, INK); line(g, [[x, y], [x + Math.cos(a2) * r * 0.75, y + Math.sin(a2) * r * 0.75]], 5, INK); blob(g, x, y, 8, 8, INK); }
// ring: two corners for a "versus"
export function ring(g, cx, cy, w, h) { for (let k = 0; k < 3; k++) line(g, [[cx - w / 2, cy - h / 2 + k * 70], [cx + w / 2, cy - h / 2 + k * 70]], 8, k === 1 ? RED : CREAM); for (const xx of [cx - w / 2, cx + w / 2]) box(g, xx - 16, cy - h / 2 - 40, 32, h + 40, 8, DARK); box(g, cx - w / 2 - 60, cy + h / 2, w + 120, 30, 8, '#c9d1de'); }
export function glue(g, x, by, s = 1) { sc(g, x, by, s); sbox(g, -45, -200, 90, 200, 20, PURP, 0.12); box(g, -45, -250, 90, 60, 16, CREAM); hand(g, 'GLUE', 0, -110, { size: 30, color: CREAM }); g.restore(); }
export function factory(g, x, by, s = 1) { sc(g, x, by, s); poly(g, [[-220, 0], [-220, -160], [-120, -230], [-120, -160], [-20, -230], [-20, -160], [80, -230], [80, -160], [220, -160], [220, 0]], '#c9d4f0'); box(g, 120, -330, 50, 170, 6, SLATE); for (let i = 0; i < 3; i++) box(g, -180 + i * 110, -110, 70, 60, 6, '#9fd0f0'); g.restore(); }
export function book(g, x, y, s = 1, title = 'TITLE 21') { sc(g, x, y, s); sbox(g, -170, -230, 340, 460, 16, '#3a4c8a', 0.1); box(g, -170, -230, 40, 460, 10, '#2c3a6e'); box(g, -110, -150, 240, 110, 10, CREAM); hand(g, title, 10, -88, { size: 46 }); hand(g, 'U.S. FEDERAL LAW', 10, 40, { size: 30, color: CREAM }); g.restore(); }
export function megaphone(g, x, y, s = 1, rot = 0) { sc(g, x, y, s, rot); poly(g, [[-40, -40], [120, -110], [120, 110], [-40, 40]], RED); box(g, -100, -46, 70, 92, 14, CREAM); box(g, -70, 30, 30, 80, 8, DARK); g.restore(); }
export function lab(g, x, by, s = 1, col = '#8fe8c8') { sc(g, x, by, s); g.fillStyle = alpha(col, 0.9); g.beginPath(); g.moveTo(-30, -220); g.lineTo(-30, -130); g.lineTo(-110, 0); g.lineTo(110, 0); g.lineTo(30, -130); g.lineTo(30, -220); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); box(g, -44, -240, 88, 24, 8, '#e8ecf4'); for (let i = 0; i < 3; i++) blob(g, -40 + i * 40, -50 - i * 20, 10, 10, CREAM); g.restore(); }
export function bar(g, x, by, w, h, col, label, a = 1) { if (a <= 0) return; box(g, x - w / 2, by - h, w, h, 10, col); if (label) hand(g, label, x, by + 54, { size: 40, alpha: a }); }

// ---------- chapter card (n of 8) ----------
export function chCard(g, t, n, title, icon) {
  paper(g); const pop = ob(prog(t, 0, 0.4));
  g.save(); g.translate(520, 600); g.scale(pop, pop); g.rotate(Math.sin(t * 1.5) * 0.02); icon(g, t); g.restore();
  const a = ease.out(prog(t, 0.15, 0.5)); g.save(); g.globalAlpha *= a;
  blob(g, 1000, 270, 74, 74, YEL); hand(g, String(n), 1000, 276, { size: 96 });
  const lines = title.split('\n'), sz = Math.max(...lines.map(l => l.length)) > 14 ? 100 : 120;
  lines.forEach((l, i) => hand(g, l, 920, 470 + i * (sz + 10) - (lines.length - 1) * 40, { size: sz, align: 'left', shadow: alpha(GRN, 0.6) }));
  hand(g, `chapter ${n} of 8`, 924, 470 + lines.length * (sz + 10) - (lines.length - 1) * 40, { size: 50, align: 'left', color: SLATE });
  g.restore();
}
// a natural / labelled spool helper
export function spoolL(g, x, y, r, col, label, o = {}) { spool(g, x, y, r, col, { label, labelSize: o.size || 36, labelGap: o.gap ?? r * 0.4 + 40, labelBg: o.bg, rot: o.rot, labelA: o.la ?? 1 }); }
// glitter dots over an area
export function glitter(g, x, y, r, t, a = 1) { for (let i = 0; i < 14; i++) { const p = (t * 0.8 + rnd(i)) % 1; g.save(); g.globalAlpha *= a * Math.sin(p * Math.PI); const xx = x + (rnd(i + 2) - 0.5) * r * 2, yy = y + (rnd(i + 5) - 0.5) * r * 2; poly(g, [[xx, yy - 14], [xx + 4, yy - 4], [xx + 14, yy], [xx + 4, yy + 4], [xx, yy + 14], [xx - 4, yy + 4], [xx - 14, yy], [xx - 4, yy - 4]], '#fff3a0', 0); g.restore(); } }
// little specks falling (metal)
export function specks(g, x, y, t, a = 1, col = BRASS) { for (let i = 0; i < 8; i++) { const p = (t * 0.7 + rnd(i)) % 1; g.save(); g.globalAlpha *= a * (1 - p * 0.6); blob(g, x + (rnd(i + 9) - 0.5) * 60, y + p * 160, 6, 6, col); g.restore(); } }

// ---------- borrowed from the washer video ----------
export function warn(g, x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); sc(g, x, y, s * (0.6 + 0.4 * ease.outBack(clamp(a)))); poly(g, [[0, -90], [90, 66], [-90, 66]], YEL, 5); box(g, -9, -40, 18, 62, 8, INK); blob(g, 0, 44, 11, 11, INK); g.restore(); g.restore(); }
export function sparkle(g, x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); sc(g, x, y, s * a); poly(g, [[0, -40], [10, -10], [40, 0], [10, 10], [0, 40], [-10, 10], [-40, 0], [-10, -10]], YEL, 2); g.restore(); g.restore(); }
export function priceTag(g, x, y, str, s = 1, rot = -0.15) { sc(g, x, y, s, rot); poly(g, [[-110, -46], [80, -46], [120, 0], [80, 46], [-110, 46]], YEL, 4); blob(g, 82, 0, 10, 10, CREAM); hand(g, str, -20, 8, { size: 54 }); g.restore(); }
export function clipboard(g, x, y, s, items, t0s, t, title) { sc(g, x, y, s); box(g, -260, -300, 520, 620, 20, '#c98b4f'); box(g, -230, -270, 460, 570, 10, CREAM); box(g, -80, -320, 160, 50, 12, STEEL); if (title) hand(g, title, 0, -200, { size: 52 }); items.forEach((str, i) => { const a = clamp((t - t0s[i]) / 0.3); const yy = -100 + i * 100; box(g, -200, yy - 26, 52, 52, 8, '#fff'); g.strokeStyle = INK; g.lineWidth = 3; g.strokeRect(-200, yy - 26, 52, 52); if (a > 0) line(g, [[-192, yy], [-178, yy + 16], [-152, yy - 18]], 8 * a, RED); hand(g, str, -130, yy + 4, { size: 40, align: 'left', alpha: 0.35 + 0.65 * a }); }); g.restore(); }
export function germ(g, x, y, s = 1, t = 0, col = '#7cd36d', pop = 0) {
  if (pop >= 1) return; sc(g, x, y, s * (1 + pop * 0.5)); g.globalAlpha *= 1 - pop; g.rotate(Math.sin(t * 2 + x) * 0.2);
  for (let i = 0; i < 8; i++) { const a = i * 0.785; line(g, [[Math.cos(a) * 40, Math.sin(a) * 40], [Math.cos(a) * 62, Math.sin(a) * 62]], 8, shade(col, -0.2)); blob(g, Math.cos(a) * 64, Math.sin(a) * 64, 9, 9, shade(col, -0.2)); }
  blob(g, 0, 0, 48, 44, col); flat(g, -14, -6, 8, 10, INK); flat(g, 14, -6, 8, 10, INK); curve(g, [-14, 18], [0, 8], [14, 18], 4, INK); g.restore();
}
