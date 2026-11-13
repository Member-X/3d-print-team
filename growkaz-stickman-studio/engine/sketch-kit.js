// engine/sketch-kit.js — SKETCHBOOK style kit (use with config "style": "sketch").
// Hand-drawn look via rough.js: wobbly pencil outlines, paper-tinted fills, hatched shading, 8 fps line "boil".
// Use THIS file's registerShot (it sets the boil clock), plus toon()/head() characters, robots, props, pill()/hand() text.
// Primitives: bg, blob, flat (no outline), box, sbox (hatched side), line, curve, soft (glow), pill, hand.
import { E, ease, prog, clamp, lerp, rr, alpha, shade, text, FONTS, wordTime } from './core.js';

export const INK = '#1d2238';
export const GY = () => E.H * 0.86;
export const cam = (t, dur, z0 = 1, z1 = 1.06, x0 = 0, x1 = -25, y0 = 0, y1 = 0) => { const k = ease.inOut(clamp(t / dur)); return { z: lerp(z0, z1, k), x: lerp(x0, x1, k), y: lerp(y0, y1, k) }; };
export const wt = (info, word, fb = 0.3) => { const w = wordTime(word, info.shot.start - 0.05); return w == null || w > info.shot.end ? fb : w - info.shot.start; };

// ---- sketch renderer (rough.js): pencil outlines, pale fills, hatched shading, 8 fps line "boil" ----
import rough from '/node_modules/roughjs/bundled/rough.esm.js';
import { registerShot as _reg, mix } from './core.js';
export const PAPER = '#f7f0e1';
let BOIL = 0;
export function registerShot(id, def) { _reg(id, { ...def, draw(g, t, info) { BOIL = Math.floor((info.shot.start + t) * 8); def.draw(g, t, info); } }); }
const rcs = new WeakMap();
const RC = (g) => { let r = rcs.get(g.canvas); if (!r) { r = rough.canvas(g.canvas); rcs.set(g.canvas, r); } return r; };
const seedOf = (...v) => { let h = 2166136261 ^ (BOIL * 7919); for (const x of v) { h = Math.imul(h ^ Math.round(x / 30), 16777619); } return (h >>> 0) % 2147483647 + 1; };
const isRGBA = (c) => typeof c === 'string' && c.startsWith('rgba');
const lum = (c) => { const h = c.replace('#', ''); if (h.length < 6) return 1; const n = parseInt(h.slice(0, 6), 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255; };
const pale = (c) => (isRGBA(c) || !c.startsWith('#') || lum(c) < 0.22 ? c : mix(c, PAPER, 0.38));
// plain fill, no pencil outline (inner details like hair and shading)
export function flat(g, x, y, rx, ry, col, rot = 0) { g.fillStyle = pale(col); g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, Math.PI * 2); g.fill(); }
const OPT = (seed, o = {}) => ({ seed, roughness: 1.3, bowing: 1.2, stroke: INK, strokeWidth: 2.6, ...o });
function rrPath(x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); return `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`; }

export function bg(g, col) { g.fillStyle = pale(col); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3); }
export function blob(g, x, y, rx, ry, col, rot = 0) {
  rx = Math.max(0, rx); ry = Math.max(0, ry);
  if (isRGBA(col) || rx < 14 || ry < 9) { g.fillStyle = isRGBA(col) ? col : col; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); g.fill(); return; }
  g.save(); g.translate(x, y); g.rotate(rot);
  RC(g).ellipse(0, 0, rx * 2, ry * 2, OPT(seedOf(x, y, rx, ry), { fill: pale(col), fillStyle: 'solid' }));
  g.restore();
}
export function box(g, x, y, w, h, r, col) {
  if (isRGBA(col) || w < 18 || h < 12) { rr(g, x, y, w, h, r); g.fillStyle = isRGBA(col) ? col : pale(col); g.fill(); return; }
  if (w > E.W * 1.5) { g.fillStyle = pale(col); g.fillRect(x, y, w, h); RC(g).line(x, y, x + w, y, OPT(seedOf(y, h))); return; }
  RC(g).path(rrPath(x, y, w, h, r), OPT(seedOf(x, y, w, h), { fill: pale(col), fillStyle: 'solid' }));
}
// box with hatched pencil shading on the right side
export function sbox(g, x, y, w, h, r, col, k = 0.16, part = 0.28) {
  box(g, x, y, w, h, r, col);
  if (w < 30 || h < 30) return;
  g.save(); rr(g, x, y, w, h, r); g.clip();
  RC(g).rectangle(x + w * (1 - part), y - 4, w * part + 8, h + 8, { seed: seedOf(x, w, 7), roughness: 1.6, stroke: 'none', fill: alpha(INK, 0.55), fillStyle: 'hachure', hachureAngle: -41, hachureGap: 11, fillWeight: 1.6 });
  g.restore();
}
export function line(g, pts, w, col) {
  g.lineCap = 'round'; g.lineJoin = 'round';
  if (w >= 9) { const j = (seedOf(pts[0][0], pts[0][1]) % 5) - 2; g.strokeStyle = INK; g.lineWidth = w + 6; g.beginPath(); g.moveTo(pts[0][0] + j, pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0] + j, pts[i][1] - j); g.stroke(); }
  if (w < 9) { RC(g).linearPath(pts, OPT(seedOf(pts[0][0], pts[0][1], pts.length), { stroke: col, strokeWidth: Math.max(2, w) })); return; }
  g.strokeStyle = pale(col); g.lineWidth = w; g.beginPath(); g.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) g.lineTo(...pts[i]); g.stroke();
}
export function curve(g, a, c, b, w, col) {
  g.lineCap = 'round';
  if (w >= 9) { g.strokeStyle = INK; g.lineWidth = w + 6; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...c, ...b); g.stroke(); g.strokeStyle = pale(col); }
  else g.strokeStyle = col;
  g.lineWidth = w; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(...c, ...b); g.stroke();
}
export function soft(g, x, y, r, col, a = 0.5) { g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, alpha(col, a)); gr.addColorStop(1, alpha(col, 0)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.restore(); }

// pill label: dark text on a bright pill, pops in with alpha a
export function pill(g, str, x, y, a = 1, o = {}) {
  if (a <= 0) return; const size = (o.size || 40) * 1.15, col = o.bg || '#ffd23f', fg = o.fg || INK;
  g.save(); g.globalAlpha *= clamp(a); g.font = `400 ${size}px "${FONTS.hand}"`; const w = g.measureText(str).width + size * 1.4 + 2 * str.length;
  const s = 0.6 + 0.4 * ease.outBack(clamp(a)); g.translate(x, y); g.scale(s, s);
  box(g, -w / 2 + 6, -size * 0.8 + 8, w, size * 1.6, size * 0.8, 'rgba(20,24,50,.22)');
  box(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8, col);
  text(g, str, 0, 3, { size, color: fg, font: FONTS.hand, weight: 400, spacing: 1 });
  g.restore();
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
  flat(g, x - lx * r * 0.2, y - r * 0.92, r * 0.62, r * 0.2, c.hair);                    // top volume
  blob(g, x, y, r, r, c.skin);
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip();
  flat(g, x + r * 0.55, y + r * 0.2, r * 0.6, r * 1.2, shade(c.skin, -0.06)); // soft side shade
  flat(g, x - lx * r * 0.25, y - r * 0.7, r * 1.15, r * 0.62, c.hair);                 // hair cap
  flat(g, x + lx * r * 0.45, y - r * 0.62, r * 0.55, r * 0.34, c.hair, -0.35 * lx);     // fringe
  g.restore();
  RC(g).ellipse(x, y, r * 2, r * 2, OPT(seedOf(x, y, r, 3), { strokeWidth: 2.4 }));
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

// handwritten text (Patrick Hand), optional ink shadow offset
export function hand(g, str, x, y, o = {}) { const size = o.size || 60; if (o.shadow) text(g, str, x + size * 0.05, y + size * 0.07, { size, color: o.shadow, font: FONTS.hand, weight: 400, align: o.align, alpha: o.alpha ?? 1 }); text(g, str, x, y, { size, color: o.color || INK, font: FONTS.hand, weight: 400, align: o.align, alpha: o.alpha ?? 1, spacing: o.spacing || 0 }); }
