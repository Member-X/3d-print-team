// supports.js — props for "Tree vs Normal Supports: How to Get Clean Undersides"
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { popAt, sc, poly, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE, PURP } from './plates.js';

export const PARTC = '#5cc46a', SUPC = '#c9cfdc', IFC = '#9fb3d8', PETGC = '#4f9bd8', PVAC = '#f4f1e8', BED = '#3d3f4f';

// build plate strip (side view) with top at y
export function bed(g, cx, y, w) { box(g, cx - w / 2, y, w, 40, 10, BED); for (let i = 0; i < w / 30; i++) flat(g, cx - w / 2 + 15 + i * 30, y + 14, 3, 2, '#5a5d70'); }
// side view of a "post with a shelf" part: post from by up h, shelf sticking out to the right at the top
export function shelfPart(g, x, by, s = 1, col = PARTC, o = {}) { sc(g, x, by, s); box(g, 0, -300, 80, 300, 6, col); box(g, 0, -300, 360, 60, 6, col); if (o.rough) { for (let i = 0; i < 12; i++) line(g, [[90 + i * 22, -240], [100 + i * 22, -226 + (i % 2) * 8]], 3, shade(col, -0.35)); } g.restore(); }
// normal support block between x0..x1, from y top to y bottom. o.gap (px), o.iface (0..n), o.icol, o.k reveal
export function normSup(g, x0, x1, ytop, ybot, o = {}) { const k = o.k ?? 1; if (k <= 0) return; const gap = o.gap ?? 8, h = (ybot - ytop - gap) * k, y0 = ybot - h;
  g.save(); g.globalAlpha *= o.a ?? 1; for (let x = x0 + 10; x < x1; x += o.sp || 22) line(g, [[x, ybot], [x, y0]], 5, o.col || SUPC);
  const n = o.iface || 0; if (n && k >= 1) for (let i = 0; i < n; i++) box(g, x0, ytop + gap + i * 10, x1 - x0, 9, 2, o.icol || IFC); g.restore(); }
// tree support: trunk from (bx,by) to tips; k grows
export function treeSup(g, bx, by, tips, k = 1, col = SUPC) { if (k <= 0) return; const ty = lerp(by, Math.min(...tips.map((t) => t[1])) + 120, 0.55), mx = tips.reduce((a, t) => a + t[0], 0) / tips.length;
  g.save(); g.lineCap = 'round'; g.strokeStyle = col; g.lineWidth = 26; g.beginPath(); g.moveTo(bx, by); g.lineTo(lerp(bx, mx, 0.5), lerp(by, ty, clamp(k * 1.6))); g.stroke();
  if (k > 0.6) { const kk = clamp((k - 0.6) / 0.4); g.lineWidth = 12; for (const [tx, tyy] of tips) { g.beginPath(); g.moveTo(lerp(bx, mx, 0.5), ty); g.quadraticCurveTo(lerp(lerp(bx, mx, 0.5), tx, 0.3), lerp(ty, tyy, 0.4), lerp(lerp(bx, mx, 0.5), tx, kk), lerp(ty, tyy + 8, kk)); g.stroke(); } }
  g.restore(); }
// overhang diagram: stepping layers at angle a (degrees from vertical); droop curls the outer lines
export function ohang(g, x, by, ang, n = 8, droop = 0, col = PARTC) { const step = Math.tan(ang * Math.PI / 180) * 26; for (let i = 0; i < n; i++) { const dx = i * step, dd = droop * Math.max(0, i - 3) * 6; box(g, x + dx, by - (i + 1) * 26 + dd, 200, 24, 10, i % 2 ? shade(col, -0.08) : col); } }
export function bridgeLine(g, x0, x1, y, sag = 0, col = PARTC) { box(g, x0 - 80, y, 80, 260, 6, col); box(g, x1, y, 80, 260, 6, col); g.save(); g.strokeStyle = col; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y + 11); g.quadraticCurveTo((x0 + x1) / 2, y + 11 + sag * 2, x1, y + 11); g.stroke(); g.restore(); }
// gap cross-section (zoomed): part bottom layers on top, support top below. gap in px. o.iface sheet; o.fuse; o.sag
export function gapXS(g, cx, cy, w, gap, o = {}) { const x0 = cx - w / 2; const sag = o.sag || 0;
  for (let i = 0; i < 3; i++) { g.fillStyle = i % 2 ? shade(PARTC, -0.08) : PARTC; g.beginPath(); const yb = cy - i * 40; for (let s = 0; s <= 30; s++) { const u = s / 30; g.lineTo(x0 + u * w, yb - 40 + (i === 0 ? sag * Math.abs(Math.sin(u * Math.PI * 6)) : 0)); } for (let s = 30; s >= 0; s--) { const u = s / 30; g.lineTo(x0 + u * w, yb + (i === 0 ? sag * Math.abs(Math.sin(u * Math.PI * 6)) : 0)); } g.closePath(); g.fill(); g.strokeStyle = alpha(INK, 0.5); g.lineWidth = 2; g.stroke(); }
  const sy = cy + gap; if (o.iface) box(g, x0, sy, w, 34, 4, o.icol || IFC); else for (let i = 0; i < 7; i++) box(g, x0 + 20 + i * (w - 40) / 6 - 18, sy, 36, 34, 8, SUPC);
  for (let i = 0; i < 7; i++) box(g, x0 + 20 + i * (w - 40) / 6 - 14, sy + 34, 28, 160, 4, SUPC);
  if (o.fuse) { g.save(); g.globalAlpha *= clamp(o.fuse); box(g, x0, cy - 4, w, gap + 8, 0, alpha(RED, 0.45)); g.restore(); }
  if (o.ruler && gap > 6) { line(g, [[x0 + w + 40, cy], [x0 + w + 40, sy]], 4, RED); line(g, [[x0 + w + 26, cy], [x0 + w + 54, cy]], 4, RED); line(g, [[x0 + w + 26, sy], [x0 + w + 54, sy]], 4, RED); } }
export function cutters(g, x, y, s = 1, rot = 0, open = 0.3) { sc(g, x, y, s, rot); for (const d of [-1, 1]) { g.save(); g.rotate(d * open * 0.3); box(g, -14, 0, 28, 160, 14, d < 0 ? RED : shade(RED, -0.2)); poly(g, [[-10, 0], [10, 0], [4 * d, -90]], '#8a93ab'); g.restore(); } blob(g, 0, 0, 12, 12, '#4a5068'); g.restore(); }
export function pliers(g, x, y, s = 1, rot = 0) { sc(g, x, y, s, rot); for (const d of [-1, 1]) { g.save(); g.rotate(d * 0.08); box(g, -12, 0, 24, 170, 12, BLUE); poly(g, [[-8, 0], [8, 0], [2 * d, -130]], '#8a93ab'); g.restore(); } blob(g, 0, 0, 12, 12, '#4a5068'); g.restore(); }
export function deburr(g, x, y, s = 1, rot = 0) { sc(g, x, y, s, rot); box(g, -16, 0, 32, 180, 14, ORG); line(g, [[0, 0], [0, -70]], 6, '#8a93ab'); curve(g, [0, -70], [-10, -100], [18, -96], 6, '#8a93ab'); g.restore(); }
export function fan(g, x, y, r, t = 0) { box(g, x - r - 10, y - r - 10, 2 * r + 20, 2 * r + 20, 18, '#4a5068'); blob(g, x, y, r, r, '#262b40'); for (let i = 0; i < 5; i++) { const a = t * 8 + i * Math.PI * 2 / 5; g.save(); g.translate(x, y); g.rotate(a); blob(g, r * 0.5, 0, r * 0.42, r * 0.16, '#8a93ab'); g.restore(); } blob(g, x, y, r * 0.2, r * 0.2, '#c3cad8'); }
export function airflow(g, x, y, len, t, a = 1) { if (a <= 0) return; for (let i = 0; i < 4; i++) { const p = (t * 1.2 + i / 4) % 1; g.save(); g.globalAlpha *= a * Math.sin(p * Math.PI); line(g, [[x + p * len, y - 40 + i * 26], [x + p * len + 60, y - 40 + i * 26]], 5, '#9fd0f0'); g.restore(); } }
export function dial(g, x, y, r, k, label) { blob(g, x, y, r, r, CREAM); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(x, y, r * 0.8, Math.PI * 0.75, Math.PI * 2.25); g.stroke(); const a = Math.PI * 0.75 + k * Math.PI * 1.5; line(g, [[x, y], [x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.7]], 8, RED); blob(g, x, y, 10, 10, INK); if (label) hand(g, label, x, y + r + 50, { size: 40 }); }
export function brush(g, x, y, s = 1, rot = 0, col = YEL) { sc(g, x, y, s, rot); box(g, -12, -240, 24, 180, 10, '#c98b4f'); box(g, -24, -70, 48, 30, 6, '#8a93ab'); poly(g, [[-24, -40], [24, -40], [10, 20], [-10, 20]], col); g.restore(); }
export function notebook(g, x, y, s, lines) { sc(g, x, y, s); box(g, -220, -160, 440, 320, 14, '#fff8ec'); for (let i = 0; i < 4; i++) line(g, [[-190, -90 + i * 60], [190, -90 + i * 60]], 2, alpha(BLUE, 0.3)); lines.forEach((l, i) => hand(g, l, -190, -100 + i * 60, { size: 40, align: 'left' })); for (let i = 0; i < 5; i++) blob(g, -220, -120 + i * 60, 10, 10, '#4a5068'); g.restore(); }
export function ruleCard(g, x, y, l1, l2, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; box(g, x - 420, y - 110, 840, 220, 24, '#fff8ec'); hand(g, l1, x, y - 30, { size: 60 }); hand(g, l2, x, y + 50, { size: 60 }); g.restore(); }
