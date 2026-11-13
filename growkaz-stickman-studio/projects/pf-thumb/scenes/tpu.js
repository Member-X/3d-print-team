// tpu.js — props for "How to Print and Release Flexible TPU Without Ruining Your Plate"
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { spool } from './props.js';
import { popAt, sc, poly, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE, PURP } from './plates.js';

export const TPUC = '#a66bd8', TPU2 = '#7cc4f0', TPU3 = '#ff8aa8', SNAP = '#2f6fdf';
// flexible phone case lying on the plate; peel 0..1 rolls it up from the left corner; stretch adds a pull
export function tpuCase(g, x, by, w = 360, h = 70, col = TPUC, peel = 0, o = {}) {
  const L = w * peel;
  g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 3;
  g.beginPath(); g.moveTo(x - w / 2 + L, by); g.lineTo(x + w / 2, by); g.lineTo(x + w / 2, by - h); g.lineTo(x - w / 2 + L, by - h); g.closePath(); g.fill(); g.stroke();
  if (peel > 0) { const r = Math.max(20, L * 0.35); g.beginPath(); g.moveTo(x - w / 2 + L, by); g.quadraticCurveTo(x - w / 2 + L - r, by - h - r * 1.6, x - w / 2 + L - L * 0.7, by - h - r * 2.2); g.lineTo(x - w / 2 + L - L * 0.7 + 30, by - h - r * 2.2 - 40); g.quadraticCurveTo(x - w / 2 + L - r * 0.4, by - h - r * 1.2, x - w / 2 + L, by - h); g.closePath(); g.fill(); g.stroke(); }
  box(g, x - w / 2 + L + 30, by - h + 18, 60, 30, 14, shade(col, -0.25));
  if (o.stretch) for (let i = 0; i < 4; i++) line(g, [[x - w / 2 + L + 10, by - 6 - i * 14], [x - w / 2 + L - 30 - o.stretch * 40, by - 30 - i * 18]], 3, shade(col, -0.2));
}
export function hardScale(g, x0, x1, y, t, marks, hi = -1) {
  line(g, [[x0, y], [x1, y]], 14, '#8a93ab');
  marks.forEach(([v, label, col, sub], i) => { const a = popAt(t, 0.2 + i * 0.25); if (a <= 0) return; const x = lerp(x0, x1, i / (marks.length - 1)); blob(g, x, y, 34, 34, col); hand(g, v, x, y + 8, { size: 34, color: CREAM, alpha: a }); if (label) hand(g, label, x, y + 90, { size: 32, alpha: a }); if (sub) hand(g, sub, x, y + 130, { size: 26, color: SLATE, alpha: a }); if (i === hi) { g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 52, 0, 7); g.stroke(); } });
}
export function ams(g, x, y, s = 1, slots = [TPUC, GRN, BLUE, ORG], label = 'A-M-S') { sc(g, x, y, s); sbox(g, -260, -150, 520, 230, 24, '#e8ecf4', 0.12); box(g, -260, -150, 520, 50, 20, SLATE); hand(g, label, 0, -122, { size: 34, color: CREAM }); slots.forEach((c, i) => spool(g, -195 + i * 130, 0, 52, c, { shadow: false })); g.restore(); }
export function extHolder(g, x, by, s = 1, col = TPUC) { sc(g, x, by, s); box(g, -12, -220, 24, 220, 8, '#8a93ab'); box(g, -80, -12, 160, 24, 10, '#5a6390'); g.restore(); spool(g, x, by - 220 * s, 90 * s, col, { shadow: false }); }
export function tube(g, x0, y0, x1, y1, buckle = 0, col = TPUC) { line(g, [[x0, y0], [x1, y1]], 26, alpha('#e8ecf4', 0.9)); const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; g.strokeStyle = col; g.lineWidth = 9; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx + buckle * 70, my - buckle * 50, x1, y1); g.stroke(); if (buckle > 0.5) { curve(g, [mx, my], [mx + 90, my - 120], [mx + 40, my - 30], 9, col); } }
export function extruder(g, x, y, s = 1, label = '') { sc(g, x, y, s); sbox(g, -70, -90, 140, 120, 16, '#4a5068', 0.14); blob(g, -20, -30, 22, 22, '#c3cad8'); blob(g, 22, -30, 22, 22, '#c3cad8'); g.restore(); if (label) pill(g, label, x, y + 80 * s, 1, { size: 32, bg: CREAM }); }
export function dryer(g, x, y, s = 1, label = '') { sc(g, x, y, s); sbox(g, -170, -140, 340, 260, 30, '#e8ecf4', 0.12); blob(g, 0, 0, 100, 100, '#c3cad8'); spool(g, 0, 0, 80, TPUC, { shadow: false }); box(g, -120, 120, 240, 50, 12, SLATE); hand(g, label, 0, 152, { size: 30, color: CREAM }); g.restore(); }
export function spray(g, x, y, s = 1, label = 'IPA') { sc(g, x, y, s); sbox(g, -55, -200, 110, 200, 22, '#bfe3ff', 0.12); box(g, -26, -260, 52, 60, 8, '#4a5068'); box(g, 20, -250, 70, 22, 8, '#4a5068'); hand(g, label, 0, -90, { size: 30, color: SLATE }); g.restore(); }
export function mist(g, x, y, t, a = 1) { for (let i = 0; i < 10; i++) { const p = (t * 1.5 + i / 10) % 1; g.save(); g.globalAlpha *= a * (1 - p); blob(g, x + p * 160, y + Math.sin(i * 7) * 40 * p, 6, 6, '#9fd0f0'); g.restore(); } }
export function freezer(g, x, y, s = 1) { sc(g, x, y, s); sbox(g, -150, -220, 300, 440, 20, '#e8f2fb', 0.12); line(g, [[-150, -60], [150, -60]], 6, INK); box(g, 110, -180, 16, 90, 8, '#8a93ab'); box(g, 110, -20, 16, 120, 8, '#8a93ab'); for (let i = 0; i < 3; i++) { line(g, [[-60 + i * 40, -150], [-60 + i * 40, -110]], 4, '#9fd0f0'); } g.restore(); }
export function feeder(g, x, y, s = 1) { sc(g, x, y, s); sbox(g, -100, -60, 200, 120, 18, '#c3cad8', 0.12); hand(g, 'AUTO', 0, 8, { size: 40, color: SLATE }); g.restore(); }
export function snapPrinter(g, cx, by, s = 1, t = 0) { sc(g, cx, by, s); flat(g, 0, 6, 250, 18, 'rgba(15,20,45,.16)'); sbox(g, -230, -470, 460, 470, 30, '#e9edf4', 0.1); box(g, -200, -440, 400, 380, 16, '#2a2f40'); box(g, -170, -120, 340, 26, 8, '#8a93ab'); for (let i = 0; i < 4; i++) box(g, -150 + i * 80, -380, 50, 40, 8, [TPUC, GRN, BLUE, ORG][i]); const hx = Math.sin(t * 1.5) * 120; box(g, hx - 40, -300, 80, 60, 12, SNAP); box(g, -230, -40, 460, 40, 10, SNAP); g.restore(); }
export function stopSign(g, x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); sc(g, x, y, s); const p = []; for (let i = 0; i < 8; i++) { const an = Math.PI / 8 + i * Math.PI / 4; p.push([Math.cos(an) * 120, Math.sin(an) * 120]); } poly(g, p, RED); hand(g, 'STOP', 0, 10, { size: 70, color: CREAM }); g.restore(); g.restore(); }
export function chips(g, x, y, k = 1) { for (let i = 0; i < 6; i++) { const p = k; g.save(); g.translate(x + Math.sin(i * 3) * 60 * p, y - 80 * p - i * 10); g.rotate(i); poly(g, [[-14, -8], [12, -12], [16, 8], [-10, 12]], '#d8eef8'); g.restore(); } }
