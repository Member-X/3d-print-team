// infill.js — props for "Walls vs Infill: Where Strength Really Comes From"
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { popAt, sc, poly, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE, PURP } from './plates.js';

export const WALL = '#ff8a3d', INF = '#4f9bd8', SKIN = '#5cc46a', BARC = '#e9edf4', HOT = '#ff5a4e', COLD = '#7fb4ff', WATER = '#7cc4f0';

// ---- infill pattern inside a rect (clipped). type: grid | gyroid | cubic | lightning | lines
export function patt(g, x, y, w, h, type = 'grid', dens = 0.15, o = {}) {
  const k = o.k ?? 1, col = o.col || INF, lw = o.lw || 6, t = o.t || 0; if (k <= 0) return;
  const sp = o.sp || clamp(16 / dens, 22, 150);
  g.save(); g.beginPath(); g.rect(x, y, w, h * k); g.clip();
  g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round';
  const fam = (ang, off = 0) => { const c = Math.cos(ang), s = Math.sin(ang), R = Math.hypot(w, h); const cx = x + w / 2, cy = y + h / 2;
    for (let d = -R; d <= R; d += sp) { const dd = d + off; g.beginPath(); g.moveTo(cx + c * -R - s * dd, cy + s * -R + c * dd); g.lineTo(cx + c * R - s * dd, cy + s * R + c * dd); g.stroke(); } };
  if (type === 'grid') { fam(Math.PI / 4); fam(-Math.PI / 4); }
  else if (type === 'lines') fam(Math.PI / 4);
  else if (type === 'cubic') { fam(0, sp * 0.3); fam(Math.PI / 3); fam(-Math.PI / 3, sp * 0.6); }
  else if (type === 'gyroid') { const A = sp * 0.32, P = sp * 1.6; for (let r = 0, yy = y - sp; yy < y + h + sp; yy += sp / 2, r++) { g.beginPath(); for (let xx = x - 10; xx <= x + w + 10; xx += 8) { const v = yy + A * Math.sin((xx - x) / P * Math.PI * 2 + (r % 2) * Math.PI + t * 0.4); xx === x - 10 ? g.moveTo(xx, v) : g.lineTo(xx, v); } g.stroke(); } }
  else if (type === 'lightning') { const br = (x0, y0, ang, len, d) => { if (d > 4 || len < 18) return; const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); br(x1, y1, ang - 0.5, len * 0.68, d + 1); br(x1, y1, ang + 0.5, len * 0.68, d + 1); };
    g.lineWidth = lw * 0.8; for (let i = 0; i < 3; i++) br(x + w * (0.2 + i * 0.3), y + h, -Math.PI / 2, h * 0.32, 0); }
  g.restore();
}
// ---- top view of one layer: n wall loops around an infill pattern
export function xsec(g, cx, cy, w, h, n = 2, dens = 0.15, type = 'grid', o = {}) {
  const lw = o.lw || 18, r = o.r ?? 28, x = cx - w / 2, y = cy - h / 2;
  box(g, x, y, w, h, r, o.bg || '#f7f3ea');
  const inset = n * lw; patt(g, x + inset, y + inset, w - 2 * inset, h - 2 * inset, type, dens, { k: o.ik ?? 1, col: o.icol || INF, lw: o.ilw || 6, t: o.t, sp: o.sp });
  if (o.solid) { g.save(); g.globalAlpha *= o.solid; box(g, x + inset, y + inset, w - 2 * inset, h - 2 * inset, 6, o.scol || SKIN); g.restore(); }
  const k = o.wk ?? 1;
  for (let i = 0; i < n; i++) { const d = i * lw + lw / 2, rw = w - 2 * d, rh = h - 2 * d, per = 2 * (rw + rh);
    g.save(); g.strokeStyle = o.glow ? shade(o.wcol || WALL, 0.15) : (o.wcol || WALL); g.lineWidth = lw - 3; if (k < 1) g.setLineDash([per * k, per * 2]);
    g.beginPath(); g.roundRect(x + d, y + d, rw, rh, Math.max(4, r - d)); g.stroke(); g.restore(); }
  if (o.glow) { g.save(); g.globalAlpha *= 0.35 * o.glow; g.strokeStyle = YEL; g.lineWidth = n * lw + 18; g.beginPath(); g.roundRect(x + n * lw / 2, y + n * lw / 2, w - n * lw, h - n * lw, r); g.stroke(); g.restore(); }
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.roundRect(x, y, w, h, r); g.stroke();
}
// ---- side view of a bar made of layer strips. o.bend bows it, o.heat overlays a bending-stress map, o.skin = skin layers each side
export function sideBar(g, cx, cy, w, h, o = {}) {
  const n = o.layers || 8, bend = o.bend || 0, skin = o.skin ?? 2, x0 = cx - w / 2;
  const dy = (u) => -bend * Math.sin(Math.PI * u);
  for (let i = 0; i < n; i++) { const y0 = cy - h / 2 + i * h / n, y1 = y0 + h / n; const isSkin = i < skin || i >= n - skin;
    let col = isSkin ? (o.scol || SKIN) : (o.mcol || alpha(INF, 0.55));
    if (o.heat) { const m = Math.abs((i + 0.5) / n - 0.5) * 2; col = m > 0.55 ? shade(HOT, -(1 - m) * 0.2) : m > 0.25 ? '#ffb38a' : COLD; }
    g.fillStyle = col; g.beginPath(); for (let s = 0; s <= 24; s++) { const u = s / 24; g.lineTo(x0 + u * w, y0 + dy(u)); } for (let s = 24; s >= 0; s--) { const u = s / 24; g.lineTo(x0 + u * w, y1 + dy(u)); } g.closePath(); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); for (let s = 0; s <= 24; s++) { const u = s / 24; g.lineTo(x0 + u * w, cy - h / 2 + dy(u)); } for (let s = 24; s >= 0; s--) { const u = s / 24; g.lineTo(x0 + u * w, cy + h / 2 + dy(u)); } g.closePath(); g.stroke();
}
// stretch / squeeze arrows on a bent ruler
export function stretchArrows(g, cx, y, w, a = 1, inward = false) { if (a <= 0) return; g.save(); g.globalAlpha *= a; const col = inward ? BLUE : RED;
  for (const s of [-1, 1]) { const xa = cx + s * w * 0.18, xb = cx + s * w * 0.42; const [p, q] = inward ? [xb, xa] : [xa, xb]; line(g, [[p, y], [q, y]], 8, col); poly(g, [[q, y - 16], [q + s * (inward ? -1 : 1) * 26, y], [q, y + 16]], col, 0); } g.restore(); }
export function ruler(g, cx, cy, w, bend = 0) { sideBar(g, cx, cy, w, 60, { layers: 1, skin: 0, mcol: '#ffd86b', bend }); for (let i = 1; i < 20; i++) { const u = i / 20, x = cx - w / 2 + u * w, yy = cy - 30 - bend * Math.sin(Math.PI * u); line(g, [[x, yy], [x, yy + (i % 5 ? 14 : 26)]], 3, INK); } }
// I-beam cross-section
export function ibeam(g, cx, cy, s = 1, o = {}) { sc(g, cx, cy, s); const fl = o.hi ? YEL : '#9aa3b8', web = o.web || '#9aa3b8';
  box(g, -150, -170, 300, 60, 8, fl); box(g, -150, 110, 300, 60, 8, fl); box(g, -22, -110, 44, 220, 4, web); g.restore(); }
// round cross-section (rod or tube)
export function rodEnd(g, x, y, r, hole = 0, col = '#9aa3b8') { blob(g, x, y, r, r, col); if (hole > 0) { blob(g, x, y, r * hole, r * hole, '#f3ead8'); } }
export function bucket(g, x, by, s = 1, fill = 0, o = {}) { sc(g, x, by, s);
  if (fill > 0) { g.save(); g.beginPath(); g.moveTo(-110, -260); g.lineTo(110, -260); g.lineTo(90, 0); g.lineTo(-90, 0); g.closePath(); g.clip(); box(g, -120, -260 * fill, 240, 260 * fill, 0, alpha(WATER, 0.9)); g.restore(); }
  g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(-110, -260); g.lineTo(-90, 0); g.lineTo(90, 0); g.lineTo(110, -260); g.stroke();
  for (const yy of [-200, -100]) line(g, [[-104 + (yy + 260) * 0.077, yy], [104 - (yy + 260) * 0.077, yy]], 3, alpha(INK, 0.3));
  curve(g, [-110, -260], [0, -380], [110, -260], 6, INK); if (o.label) hand(g, o.label, 0, -120, { size: 44, color: SLATE }); g.restore(); }
export function table(g, x, y, w) { box(g, x, y, w, 40, 6, '#c98b4f'); box(g, x + 30, y + 40, 30, 300, 4, '#a66f3a'); box(g, x + w - 60, y + 40, 30, 300, 4, '#a66f3a'); }
export function clampC(g, x, y, s = 1) { sc(g, x, y, s); g.strokeStyle = '#4a5068'; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(40, -70); g.lineTo(-40, -70); g.lineTo(-40, 110); g.lineTo(40, 110); g.stroke(); box(g, 30, 50, 22, 70, 4, '#8a93ab'); box(g, 10, 120, 62, 18, 6, RED); g.restore(); }
export function glasses(g, x, y, s = 1) { sc(g, x, y, s); g.strokeStyle = INK; g.lineWidth = 8; for (const d of [-70, 70]) { g.fillStyle = alpha('#bfe3ff', 0.7); g.beginPath(); g.roundRect(d - 55, -38, 110, 76, 26); g.fill(); g.stroke(); } line(g, [[-15, -10], [15, -10]], 8, INK); line(g, [[-125, -20], [-170, -40]], 8, INK); line(g, [[125, -20], [170, -40]], 8, INK); g.restore(); }
export function shards(g, x, y, k, col = GRN) { if (k <= 0) return; for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.45; g.save(); g.translate(x + Math.cos(a) * 140 * k, y + Math.sin(a) * 120 * k + 60 * k * k); g.rotate(i + k * 4); poly(g, [[-12, -8], [14, -6], [8, 10]], col); g.restore(); } }
// L-bracket. mode 'up': one leg on the plate, the other standing (horizontal layer lines, crack at the bend). 'side': lying on its side (every layer a full L)
export function lbr(g, x, by, s = 1, mode = 'up', o = {}) { sc(g, x, by, s); const col = o.col || GRN;
  const L = [[0, 0], [300, 0], [300, -60], [60, -60], [60, -300], [0, -300]];
  const outline = (g) => { poly(g, L, col); g.save(); g.strokeStyle = alpha(INK, 0.35); g.lineWidth = 3; g.beginPath(); g.moveTo(14, -14); g.lineTo(286, -14); g.lineTo(286, -46); g.lineTo(46, -46); g.lineTo(46, -286); g.lineTo(14, -286); g.closePath(); g.stroke(); g.restore(); };
  if (mode === 'side') { for (let i = 0; i < 5; i++) box(g, 0, -12 * (i + 1), 300, 12, 5, i % 2 ? shade(col, -0.08) : col);
    if (o.inset !== false) { g.save(); g.setLineDash([14, 10]); g.strokeStyle = SLATE; g.lineWidth = 4; g.beginPath(); g.roundRect(-20, -420, 340, 320, 18); g.stroke(); g.restore(); g.save(); g.translate(30, -120); g.scale(0.9, 0.9); outline(g); g.restore(); hand(g, 'TOP VIEW: EVERY LAYER = A FULL L', 150, -450, { size: 30, alpha: o.lab ?? 1 }); } }
  else if (mode === 'top') outline(g);
  else { poly(g, L, col); g.save(); g.beginPath(); L.forEach(([a, b], i) => (i ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); g.clip(); for (let yy = -15; yy > -300; yy -= 15) line(g, [[-10, yy], [310, yy]], 2, alpha(INK, 0.35)); g.restore();
    if (o.crack) { g.save(); g.globalAlpha *= clamp(o.crack); line(g, [[0, -62], [20, -58], [36, -66], [60, -60]], 7, RED); g.restore(); } }
  g.restore(); }
// a plain infill-percent slider (0% .. 100%)
export function islider(g, x, y, w, k, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; box(g, x - w / 2, y - 18, w, 36, 18, '#dfe4ee'); box(g, x - w / 2, y - 18, Math.max(36, w * clamp(k)), 36, 18, INF); const kx = x - w / 2 + w * clamp(k); blob(g, kx, y, 36, 36, CREAM); line(g, [[kx, y - 16], [kx, y + 16]], 5, INK); hand(g, '0%', x - w / 2, y + 80, { size: 40, align: 'left', color: SLATE }); hand(g, '100%', x + w / 2, y + 80, { size: 40, align: 'right', color: SLATE }); g.restore(); }
// stack of layers; k pulls the top half off
export function layerStack(g, cx, by, w, n = 8, k = 0, col = GRN) { for (let i = 0; i < n; i++) { const off = i >= n / 2 ? -k * 70 : 0; box(g, cx - w / 2, by - (i + 1) * 34 + off, w, 30, 15, i % 2 ? shade(col, -0.08) : col); } }
// slicer settings panel. rows: [label, value]; hi highlights a row
export function panel(g, x, y, w, rows, t, o = {}) { const h = 90 + rows.length * 78; box(g, x - w / 2, y, w, h, 18, '#e8ecf4'); box(g, x - w / 2, y, w, 64, 18, SLATE); hand(g, o.title || 'STRENGTH', x, y + 38, { size: 38, color: CREAM });
  rows.forEach(([l, v], i) => { const a = popAt(t, (o.t0 ?? 0.2) + i * (o.dt ?? 0.25)); if (a <= 0) return; const yy = y + 110 + i * 78; if (o.hi === i) box(g, x - w / 2 + 12, yy - 36, w - 24, 66, 12, alpha(YEL, 0.7)); hand(g, l, x - w / 2 + 34, yy + 10, { size: 38, align: 'left', alpha: a }); pill(g, v, x + w / 2 - 120, yy, a, { size: 36, bg: '#ffffff' }); }); }
export function screwHole(g, x, y, r, n = 2, k = 0, dens = 0.2) { const R = r + n * 18; g.save(); g.beginPath(); g.arc(x, y, R + 70, 0, 7); g.clip(); patt(g, x - R - 70, y - R - 70, 2 * R + 140, 2 * R + 140, 'grid', dens, { lw: 5 }); g.restore(); blob(g, x, y, R, R, '#f7f3ea');
  for (let i = 0; i < n; i++) { g.strokeStyle = WALL; g.lineWidth = 15; g.beginPath(); g.arc(x, y, r + i * 18 + 9, 0, 7); g.stroke(); } blob(g, x, y, r, r, '#3a4166');
  if (k > 0) { g.save(); g.globalAlpha *= clamp(k * 2); blob(g, x, y, r * 0.8, r * 0.8, '#b8bfcc'); line(g, [[x - r * 0.5, y], [x + r * 0.5, y]], 8, INK); line(g, [[x, y - r * 0.5], [x, y + r * 0.5]], 8, INK); g.restore(); } }
export function vise(g, cx, by, gap, s = 1) { sc(g, cx, by, s); box(g, -360, -40, 720, 40, 8, '#4a5068'); box(g, -gap / 2 - 90, -260, 90, 220, 10, '#5a6390'); box(g, gap / 2, -260, 90, 220, 10, '#5a6390'); box(g, gap / 2 + 90, -170, 200, 30, 8, '#8a93ab'); g.restore(); }
export function weight(g, x, by, s = 1, label = 'KG') { sc(g, x, by, s); poly(g, [[-110, 0], [110, 0], [80, -150], [-80, -150]], '#4a5068'); curve(g, [-40, -150], [0, -210], [40, -150], 14, '#4a5068'); hand(g, label, 0, -60, { size: 54, color: CREAM }); g.restore(); }
export function figurine(g, x, by, s = 1, col = PURP) { sc(g, x, by, s); flat(g, 0, 0, 110, 18, 'rgba(15,20,45,.16)'); blob(g, 0, -90, 90, 90, col); blob(g, 0, -220, 66, 60, col); poly(g, [[-50, -260], [-30, -310], [-12, -268]], col); poly(g, [[50, -260], [30, -310], [12, -268]], col); blob(g, -22, -225, 8, 10, INK); blob(g, 22, -225, 8, 10, INK); g.restore(); }
export function crackZig(g, x, y, w, k = 1, col = RED) { if (k <= 0) return; const pts = []; for (let i = 0; i <= 8; i++) pts.push([x + (i / 8) * w * clamp(k), y + (i % 2 ? -10 : 10)]); line(g, pts, 7, col); }
export function bubbles(g, x, y, w, h, t, a = 1) { if (a <= 0) return; for (let i = 0; i < 10; i++) { const p = (t * 0.5 + i * 0.13) % 1; g.save(); g.globalAlpha *= a * (1 - p * 0.5); g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.beginPath(); g.arc(x + ((i * 97) % w), y + h - p * h, 8 + (i % 3) * 5, 0, 7); g.stroke(); g.restore(); } }
export function feet(g, x, by, s = 1, col = '#4f6bd8') { sc(g, x, by, s); for (const d of [-60, 60]) { box(g, d - 45, -40, 110, 40, 20, col); box(g, d - 30, -140, 50, 110, 16, '#3a4166'); } g.restore(); }
export function plug(g, x, y, s = 1) { sc(g, x, y, s); box(g, -50, -40, 100, 80, 14, '#e8ecf4'); box(g, -24, -80, 12, 44, 3, '#8a93ab'); box(g, 12, -80, 12, 44, 3, '#8a93ab'); curve(g, [0, 40], [60, 140], [200, 110], 12, INK); g.restore(); }
export function tile(g, x, y, s, type, dens, label, a = 1, o = {}) { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); xsec(g, x, y, 300 * s, 300 * s, 1, dens, type, { lw: 14 * s, r: 20 * s, sp: o.sp, t: o.t, ilw: 5 * Math.max(0.8, s) }); if (label) hand(g, label, x, y + 190 * s, { size: 44 * Math.max(0.8, s) }); g.restore(); }
