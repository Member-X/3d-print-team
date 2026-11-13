// engine/blueprint-kit.js — BLUEPRINT style kit (use with config "style": "blueprint").
// Technical-drawing look: white/cyan line work on a blue grid, faint glass fills, hatched shading,
// outlined tubes for thick lines, stencil labels, plus dim() dimension lines and callout() notes for parts.
// Same API as flat-kit.js / sketch-kit.js / paper-kit.js, so a shot file switches look by changing its import.
import { E, ease, prog, clamp, lerp, rr, alpha, shade, text, FONTS, wordTime } from './core.js';
export { registerShot } from './core.js';

export const BP = '#0f3d7a';          // paper blue
export const LINE = '#eaf5ff';        // main line colour
export const CYAN = '#8fd3ff';        // secondary lines / accents
export const INK = LINE;              // shot code that draws "ink" gets line colour
export const GY = () => E.H * 0.86;
export const cam = (t, dur, z0 = 1, z1 = 1.06, x0 = 0, x1 = -25, y0 = 0, y1 = 0) => { const k = ease.inOut(clamp(t / dur)); return { z: lerp(z0, z1, k), x: lerp(x0, x1, k), y: lerp(y0, y1, k) }; };
export const wt = (info, word, fb = 0.3) => { const w = wordTime(word, info.shot.start - 0.05); return w == null || w > info.shot.end ? fb : w - info.shot.start; };

const isRGBA = (c) => typeof c === 'string' && c.startsWith('rgba');
const lum = (c) => { if (!c || !c.startsWith('#')) return 1; const h = c.replace('#', ''); if (h.length < 6) return 1; const n = parseInt(h.slice(0, 6), 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255; };
const GLASS = 'rgba(143,211,255,.10)';
// strong accent colours (yellow, red, green...) stay as a tint so highlights still read; everything else becomes line work
const sat = (c) => { if (!c || !c.startsWith('#') || c.length < 7) return 0; const n = parseInt(c.slice(1, 7), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx ? (mx - mn) / mx : 0; };
const strokeFor = (c) => (sat(c) > 0.55 && lum(c) > 0.45 ? alpha(c, 0.95) : LINE);
const fillFor = (c) => (sat(c) > 0.55 && lum(c) > 0.45 ? alpha(c, 0.16) : GLASS);
const LW = 2.6;

// ---- primitives ----
export function bg(g) {
  g.fillStyle = BP; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
  g.save(); g.lineWidth = 1;
  for (const [step, a] of [[40, 0.07], [200, 0.18]]) {
    g.strokeStyle = `rgba(234,245,255,${a})`; g.beginPath();
    for (let x = -E.W; x <= E.W * 2; x += step) { g.moveTo(x, -E.H); g.lineTo(x, E.H * 2); }
    for (let y = -E.H; y <= E.H * 2; y += step) { g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); }
    g.stroke();
  }
  g.restore();
}
export function flat(g, x, y, rx, ry, col, rot = 0) { g.fillStyle = lum(col) < 0.25 ? LINE : fillFor(col); g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, Math.PI * 2); g.fill(); }
export function blob(g, x, y, rx, ry, col, rot = 0) {
  if (isRGBA(col)) return;                                  // floor shadows / soft tints: blueprints have none
  g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, Math.PI * 2);
  const dark = lum(col) < 0.22;
  if (rx < 9 || (dark && Math.max(rx, ry) < 16)) { g.fillStyle = dark ? LINE : strokeFor(col); g.fill(); return; }   // pupils, tiny dots
  g.fillStyle = dark ? 'rgba(234,245,255,.16)' : fillFor(col); g.fill(); g.strokeStyle = strokeFor(col); g.lineWidth = LW; g.stroke();
}
export function box(g, x, y, w, h, r, col) {
  if (isRGBA(col)) return;
  if (w > E.W * 1.5) { g.strokeStyle = LINE; g.lineWidth = LW + 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.stroke(); hatch(g, x, y, w, Math.min(h, 60), 0.12); return; }  // ground
  rr(g, x, y, w, h, r); g.fillStyle = fillFor(col); g.fill(); g.strokeStyle = strokeFor(col); g.lineWidth = LW; g.stroke();
}
function hatch(g, x, y, w, h, a = 0.35, gap = 14) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = `rgba(234,245,255,${a})`; g.lineWidth = 1.4; g.beginPath();
  for (let i = -h; i < w + h; i += gap) { g.moveTo(x + i, y + h); g.lineTo(x + i + h, y); }
  g.stroke(); g.restore();
}
// box with hatched shading on the right side
export function sbox(g, x, y, w, h, r, col, k = 0.16, part = 0.28) {
  box(g, x, y, w, h, r, col);
  if (isRGBA(col) || w < 24 || h < 24) return;
  g.save(); rr(g, x, y, w, h, r); g.clip(); hatch(g, x + w * (1 - part), y, w * part, h); g.restore();
}
// thick lines become outlined tubes (like a drawn pipe/limb); thin ones are plain line work
export function line(g, pts, w, col) {
  if (isRGBA(col)) return;
  g.lineCap = 'round'; g.lineJoin = 'round'; const path = () => { g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) g.lineTo(...pts[i]); };
  if (w >= 9) { path(); g.strokeStyle = strokeFor(col); g.lineWidth = w; g.stroke(); path(); g.strokeStyle = BP; g.lineWidth = w - LW * 2; g.stroke(); path(); g.strokeStyle = fillFor(col); g.stroke(); return; }
  path(); g.strokeStyle = strokeFor(col); g.lineWidth = Math.max(2, w * 0.6); g.stroke();
}
export function curve(g, a, c, b, w, col) {
  if (isRGBA(col)) return;
  g.lineCap = 'round'; const path = () => { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...c, ...b); };
  if (w >= 9) { path(); g.strokeStyle = strokeFor(col); g.lineWidth = w; g.stroke(); path(); g.strokeStyle = BP; g.lineWidth = w - LW * 2; g.stroke(); return; }
  path(); g.strokeStyle = strokeFor(col); g.lineWidth = Math.max(2, w * 0.6); g.stroke();
}
export function soft(g, x, y, r, col, a = 0.5) { g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, alpha(CYAN, a * 0.35)); gr.addColorStop(1, alpha(CYAN, 0)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.restore(); }

// pill label: an outlined stencil tag in capitals
export function pill(g, str, x, y, a = 1, o = {}) {
  if (a <= 0) return; const size = o.size || 40, s0 = String(str).toUpperCase();
  g.save(); g.globalAlpha *= clamp(a); g.font = `900 ${size}px "${FONTS.ui}"`; const w = g.measureText(s0).width + size * 1.2 + 3 * s0.length;
  const s = 0.6 + 0.4 * ease.outBack(clamp(a)); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(15,61,122,.85)'; g.fillRect(-w / 2, -size * 0.75, w, size * 1.5);
  g.strokeStyle = o.bg && sat(o.bg) > 0.55 ? o.bg : LINE; g.lineWidth = 3; g.strokeRect(-w / 2, -size * 0.75, w, size * 1.5);
  g.lineWidth = 1.5; g.strokeRect(-w / 2 + 6, -size * 0.75 + 6, w - 12, size * 1.5 - 12);
  text(g, s0, 0, 3, { size, color: LINE, font: FONTS.ui, weight: 900, spacing: 4 });
  g.restore();
}
export function hand(g, str, x, y, o = {}) { const size = o.size || 60; text(g, String(str).toUpperCase(), x, y, { size, color: o.color && o.color !== '#1d2238' ? o.color : LINE, font: FONTS.ui, weight: 900, align: o.align, alpha: o.alpha ?? 1, spacing: o.spacing ?? 3 }); }

// dimension line between two points with arrow heads and a label; k (0..1) draws it on
export function dim(g, x1, y1, x2, y2, label, k = 1, o = {}) {
  if (k <= 0) return; const off = o.off ?? 40, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L * off, ny = dx / L * off;
  const ax = x1 + nx, ay = y1 + ny, bx = x1 + nx + dx * k, by = y1 + ny + dy * k;
  g.save(); g.strokeStyle = CYAN; g.fillStyle = CYAN; g.lineWidth = 2; g.setLineDash([]);
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(ax + nx * 0.25, ay + ny * 0.25); g.moveTo(x2, y2); g.lineTo(x2 + nx * 1.25, y2 + ny * 1.25); g.stroke();
  g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke();
  const head = (px, py, ux, uy) => { g.beginPath(); g.moveTo(px, py); g.lineTo(px - ux * 16 - uy * 7, py - uy * 16 + ux * 7); g.lineTo(px - ux * 16 + uy * 7, py - uy * 16 - ux * 7); g.closePath(); g.fill(); };
  head(ax, ay, -dx / L, -dy / L); if (k >= 1) head(bx, by, dx / L, dy / L);
  if (label && k >= 1) { const mx = (ax + bx) / 2 + nx * 0.5, my = (ay + by) / 2 + ny * 0.5; text(g, label, mx, my, { size: o.size || 30, color: LINE, font: FONTS.ui, weight: 900, spacing: 2 }); }
  g.restore();
}
// callout: leader line from a point to a boxed note
export function callout(g, px, py, tx, ty, label, a = 1, o = {}) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.strokeStyle = CYAN; g.lineWidth = 2; g.setLineDash([10, 7]);
  g.beginPath(); g.moveTo(px, py); g.lineTo(tx, ty); g.stroke(); g.setLineDash([]);
  g.fillStyle = CYAN; g.beginPath(); g.arc(px, py, 7, 0, Math.PI * 2); g.fill(); g.restore();
  pill(g, label, tx, ty, a, { size: o.size || 30 });
}

// ---------------- characters ----------------
export const CAST = {
  you: { skin: '#f1c09a', hair: '#3b2a25', shirt: '#e5484d', pants: '#2f3e66', shoe: '#1f2338', hood: true },
  doc: { skin: '#b97c55', hair: '#221814', shirt: '#f4f6fb', pants: '#3c4a6e', shoe: '#1f2338', coat: true, under: '#4f9bd8' },
};
const blinkAt = (t, seed = 0) => { const p = (t + seed) % 3.3; return p < 0.12 ? 0.15 : 1; };

// head at x,y radius r. o.look -1..1 (where the face points), o.expr: smile|o|flat|talk, o.surprise 0..1
export function head(g, x, y, r, c, o = {}) {
  const lx = o.look ?? 0.5, sur = o.surprise || 0, t = o.t || 0;
  // ear (behind face direction)
  blob(g, x - lx * r * 0.78, y + r * 0.08, r * 0.17, r * 0.22, shade(c.skin, -0.08));
  blob(g, x, y, r, r, c.skin);
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip();
  blob(g, x + r * 0.55, y + r * 0.2, r * 0.6, r * 1.2, shade(c.skin, -0.06)); // soft side shade
  blob(g, x - lx * r * 0.25, y - r * 0.7, r * 1.15, r * 0.62, c.hair);                 // hair cap
  blob(g, x + lx * r * 0.45, y - r * 0.62, r * 0.55, r * 0.34, c.hair, -0.35 * lx);     // fringe
  g.restore();
  blob(g, x - lx * r * 0.2, y - r * 0.92, r * 0.62, r * 0.2, c.hair);                    // top volume
  const ex = x + lx * r * 0.38, ey = y - r * 0.02, gap = r * 0.3 * (1 - Math.abs(lx) * 0.25);
  const es = 1 + sur * 0.45, bl = sur > 0.3 ? 1 : blinkAt(t, x * 0.001);
  for (const k of [-1, 1]) {
    const exx = ex + k * gap;
    blob(g, exx, ey, r * 0.1 * es, r * 0.135 * es * bl, INK);
    if (bl > 0.5) blob(g, exx + r * 0.03, ey - r * 0.045 * es, r * 0.035 * es, r * 0.035 * es, '#fff');
    curve(g, [exx - r * 0.12, ey - r * (0.25 + sur * 0.12)], [exx, ey - r * (0.32 + sur * 0.16)], [exx + r * 0.12, ey - r * (0.25 + sur * 0.12)], r * 0.045, shade(c.hair, 0.1));
  }
  blob(g, ex + lx * r * 0.3, ey + r * 0.2, r * 0.09, r * 0.07, shade(c.skin, -0.14));     // nose
  blob(g, ex - gap - r * 0.05, ey + r * 0.3, r * 0.13, r * 0.08, 'rgba(255,110,110,.3)');  // cheeks
  blob(g, ex + gap + r * 0.05, ey + r * 0.3, r * 0.13, r * 0.08, 'rgba(255,110,110,.3)');
  const mx = ex + lx * r * 0.12, my = y + r * 0.48, ex2 = o.expr || 'smile';
  if (ex2 === 'o' || sur > 0.3) { blob(g, mx, my, r * 0.11 * (0.6 + sur * 0.6), r * 0.15 * (0.6 + sur * 0.6), '#7a2a35'); }
  else if (ex2 === 'flat') line(g, [[mx - r * 0.13, my], [mx + r * 0.13, my]], r * 0.05, '#7a2a35');
  else if (ex2 === 'talk') { const k = 0.4 + 0.6 * Math.abs(Math.sin(t * 11)); blob(g, mx, my, r * 0.13, r * 0.09 * k, '#7a2a35'); }
  else curve(g, [mx - r * 0.17, my - r * 0.03], [mx, my + r * 0.12], [mx + r * 0.17, my - r * 0.03], r * 0.055, '#7a2a35');
}

function arm(g, sh, hand, col, skin, bend = 1) {
  const mx = (sh[0] + hand[0]) / 2, my = (sh[1] + hand[1]) / 2, dx = hand[0] - sh[0], dy = hand[1] - sh[1], L = Math.hypot(dx, dy) || 1;
  const c = [mx - (dy / L) * 30 * bend, my + (dx / L) * 30 * bend];
  curve(g, sh, c, hand, 30, col); blob(g, hand[0], hand[1], 17, 17, skin);
}

// full body. o: x,y (feet), s, dir (1 faces right), pose stand|sit|walk, t, look, expr, hands {back:[x,y], front:[x,y]} (local, facing right), phone
export function toon(g, o) {
  const c = { ...CAST[o.who || 'you'], ...(o.c || {}) }, s = o.s || 1, d = o.dir || 1, t = o.t || 0, pose = o.pose || 'stand';
  g.save(); g.translate(o.x, o.y); g.scale(s * d, s);
  if (pose !== 'sit') blob(g, 0, 0, 100, 15, 'rgba(15,20,45,.18)');
  const bob = pose === 'walk' ? -Math.abs(Math.sin(t * 9)) * 9 : Math.sin(t * 2.2) * 2;
  const hipY = -150 + bob, pc = c.pants, pcd = shade(pc, -0.2);
  // legs
  if (pose === 'sit') {
    for (const [k, col] of [[-1, pcd], [1, pc]]) { const hx = k * 16 - 6; const fy = -18 + (o.seatLift || 0); line(g, [[hx, hipY], [hx + 100, hipY + 4], [hx + 106, fy]], 38, col); blob(g, hx + 124, fy + 6, 32, 14, c.shoe); }
  } else {
    const sw = pose === 'walk' ? Math.sin(t * 9) * 0.42 : 0;
    for (const [k, a, col] of [[-1, -sw, pcd], [1, sw, pc]]) { const hx = k * 20, fx = hx + Math.sin(a) * 136, fy = hipY + Math.cos(a) * 136; line(g, [[hx, hipY], [fx, fy]], 38, col); blob(g, fx + 14, fy + 4, 32, 14, c.shoe); }
  }
  const top = hipY - 185, shY = top + 40, hands = o.hands || {};
  const back = hands.back || [-34 + Math.sin(t * 2) * 3, hipY - 10], front = hands.front || [40, hipY - 8];
  arm(g, [-10, shY], back, shade(c.shirt, -0.18), shade(c.skin, -0.08), -1);
  // torso
  if (c.hood) blob(g, -18, top + 12, 52, 26, shade(c.shirt, -0.14));
  sbox(g, -64, top, 128, 200, 58, c.shirt, 0.12, 0.3);
  if (c.hood) { box(g, -30, hipY - 72, 70, 40, 16, shade(c.shirt, -0.1)); line(g, [[6, top + 22], [8, top + 70]], 6, '#fff3e8'); line(g, [[24, top + 22], [27, top + 64]], 6, '#fff3e8'); }
  if (c.coat) { g.fillStyle = c.under; g.beginPath(); g.moveTo(-6, top + 4); g.lineTo(46, top + 4); g.lineTo(22, top + 90); g.closePath(); g.fill(); line(g, [[22, top + 90], [22, hipY + 40]], 4, shade(c.shirt, -0.15)); box(g, 30, hipY - 60, 26, 30, 8, shade(c.shirt, -0.12)); }
  // head
  head(g, 8, top - 62, 76, c, { look: o.look ?? 0.55, expr: o.expr, surprise: o.surprise, t });
  // front arm + props
  arm(g, [22, shY], front, shade(c.shirt, -0.05), c.skin, 1);
  if (o.phone) {
    const [px, py] = front; g.save(); g.translate(px + 6, py - 26); g.rotate(-0.35);
    box(g, -18, -32, 36, 64, 8, '#22283c'); box(g, -14, -27, 28, 52, 5, '#8fe8ff'); g.restore();
    soft(g, px + 6, py - 26, 120, '#8fe8ff', 0.35);
  }
  g.restore();
}

// ---------------- robots ----------------
export function wheel(g, x, y, r, rot = 0) { blob(g, x, y, r, r, '#262b40'); blob(g, x, y, r * 0.45, r * 0.45, '#8a93ab'); line(g, [[x, y], [x + Math.cos(rot) * r * 0.4, y + Math.sin(rot) * r * 0.4]], r * 0.18, '#262b40'); }
export function deliveryBot(g, x, y, s = 1, t = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  blob(g, 0, 0, 120, 14, 'rgba(15,20,45,.18)');
  line(g, [[60, -150], [70, -260]], 5, '#555d78'); g.fillStyle = '#ff7a3d'; g.beginPath(); g.moveTo(70, -260); g.lineTo(112, -246); g.lineTo(70, -232); g.fill();
  sbox(g, -100, -170, 200, 130, 26, '#f4f6fb'); box(g, -100, -172, 200, 34, 18, '#2f3e66'); box(g, -40, -110, 80, 26, 13, '#262b40'); blob(g, -18, -97, 7, 7, '#5fe8c8'); blob(g, 18, -97, 7, 7, '#5fe8c8');
  for (const wx of [-70, 0, 70]) wheel(g, wx, -26, 24, t * 8);
  g.restore();
}
export function vacuum(g, x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); blob(g, 0, 0, 110, 14, 'rgba(15,20,45,.18)'); blob(g, 0, -22, 105, 28, '#3a4166'); blob(g, 0, -32, 100, 24, '#5a6390'); blob(g, 0, -40, 34, 10, '#262b40'); blob(g, 44, -36, 6, 6, '#5fe8c8'); g.restore(); }
export function drone(g, x, y, s = 1, t = 0) {
  g.save(); g.translate(x, y + Math.sin(t * 3) * 8); g.scale(s, s);
  line(g, [[-90, -10], [90, -10]], 12, '#3a4166');
  for (const k of [-1, 1]) { line(g, [[k * 90, -10], [k * 90, -30]], 8, '#3a4166'); const w = 60 * Math.abs(Math.cos(t * 40 + k)); blob(g, k * 90, -32, w + 8, 7, 'rgba(160,170,200,.7)'); }
  sbox(g, -46, -30, 92, 46, 18, '#ffd23f'); blob(g, 0, 22, 18, 14, '#262b40'); blob(g, 0, 22, 7, 7, '#5fe8c8');
  g.restore();
}
// two-link arm from base (bx,by) reaching target (tx,ty); returns tool tip
export function robotArm(g, bx, by, tx, ty, s = 1, o = {}) {
  const L1 = 170 * s, L2 = 160 * s, dx = tx - bx, dy = ty - by, D = clamp(Math.hypot(dx, dy), 20, L1 + L2 - 1);
  const a = Math.atan2(dy, dx), b = Math.acos(clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1));
  const a1 = a - b * (o.flip ? -1 : 1), ex = bx + Math.cos(a1) * L1, ey = by + Math.sin(a1) * L1;
  const k = D / Math.hypot(dx, dy) || 1, hx = bx + dx * Math.min(1, k), hy = by + dy * Math.min(1, k);
  const col = o.col || '#ff7a3d';
  box(g, bx - 46 * s, by - 10 * s, 92 * s, 40 * s, 14 * s, '#3a4166');
  line(g, [[bx, by], [ex, ey]], 34 * s, col); line(g, [[ex, ey], [hx, hy]], 28 * s, shade(col, -0.12));
  blob(g, bx, by, 26 * s, 26 * s, '#3a4166'); blob(g, ex, ey, 20 * s, 20 * s, '#3a4166'); blob(g, hx, hy, 15 * s, 15 * s, '#3a4166');
  return [hx, hy];
}
export function cardboard(g, x, y, w, h) { sbox(g, x, y, w, h, 6, '#d49a5a', 0.15, 0.3); g.fillStyle = '#e9c08a'; g.fillRect(x + w * 0.42, y, w * 0.16, h * 0.4); }
