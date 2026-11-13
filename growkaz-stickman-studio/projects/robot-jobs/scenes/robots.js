// robots.js — drawn robots and machines for this video. x, y = ground contact point; s = scale; M = mood.
// Robots share one look: pale grey bodies (from the mood), dark joints, ONE cyan eye light, a rim edge toward the key light.
import { E, S, rr, seg, circle, ring, poly, linGrad, glow, alpha, shade, mix, clamp, lerp, rng } from '/engine/core.js';

export const EYE = '#7fe3ff';
export const paint = (M) => ({ body: mix(S().ui.cream, M.wall, 0.5), body2: mix(S().ui.cream, M.wall, 0.7), dark: shade(M.wall, -0.55), joint: shade(M.wall, -0.35), rim: M.rim, eye: EYE, orange: mix('#e8833a', M.wall, 0.15) });

function rimRect(g, x, y, w, h, r, fill, rimC, dir = [0, -1]) {
  rr(g, x + dir[0] * 4, y + dir[1] * 4, w, h, r); g.fillStyle = alpha(rimC, 0.9); g.fill();
  rr(g, x, y, w, h, r); g.fillStyle = fill; g.fill();
}
function eyeLight(g, x, y, r, t = 0, c = EYE) { glow(g, x, y, r * 5, c, 0.45 + 0.1 * Math.sin(t * 3)); circle(g, x, y, r, c); circle(g, x - r * 0.3, y - r * 0.3, r * 0.35, '#ffffff'); }
function wheel(g, x, y, r, rot, P) { circle(g, x, y, r, P.dark); ring(g, x, y, r * 0.62, r * 0.18, P.joint); for (let k = 0; k < 3; k++) { const a = rot + k * 2.09; seg(g, [[x, y], [x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55]], r * 0.14, P.joint); } }

// six-wheeled sidewalk delivery robot (3 wheels visible), flag on a whip antenna, lid can open
export function deliveryBot(g, x, y, s, t, M, o = {}) {
  const P = paint(M), roll = o.roll ?? 0, lid = o.lid ?? 0, bob = Math.sin(t * 9) * 1.2 * (o.moving ? 1 : 0);
  g.save(); g.translate(x, y + bob); g.scale(s * (o.facing ?? 1), s);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 2, 90, 10, 0, 0, 7); g.fill();
  for (const wx of [-56, 0, 56]) wheel(g, wx, -18, 18, roll, P);
  rimRect(g, -80, -112, 160, 84, 18, linGrad(g, 0, -112, 0, -28, [P.body2, P.body]), P.rim);
  g.fillStyle = P.dark; g.fillRect(-80, -40, 160, 8);
  g.save(); g.translate(-78, -112); g.rotate(-lid * 1.1); rr(g, 0, -10, 156, 14, 7); g.fillStyle = P.body2; g.fill(); g.restore();
  rr(g, 52, -92, 24, 14, 7); g.fillStyle = P.dark; g.fill(); eyeLight(g, 64, -85, 5, t);
  seg(g, [[-60, -114], [-70 + Math.sin(t * 4) * 3, -230]], 2.5, P.dark);
  poly(g, [[-70 + Math.sin(t * 4) * 3, -230], [-30 + Math.sin(t * 4 + 0.5) * 4, -220], [-70 + Math.sin(t * 4) * 3, -208]], o.flag || '#e8833a');
  if (o.bag) { rr(g, -30, -150 + 40 * (1 - lid), 60, 46, 8); g.fillStyle = '#c9a27a'; g.fill(); seg(g, [[-14, -150 + 40 * (1 - lid)], [-14, -164 + 40 * (1 - lid)], [14, -164 + 40 * (1 - lid)], [14, -150 + 40 * (1 - lid)]], 4, '#8a6a4a'); }
  g.restore();
}

// low orange floor robot (warehouse drive unit); lift = 0..1 raises the top plate
export function floorBot(g, x, y, s, t, M, o = {}) {
  const P = paint(M), lift = o.lift ?? 0;
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 2, 84, 9, 0, 0, 7); g.fill();
  rimRect(g, -76, -40, 152, 36, 12, linGrad(g, 0, -40, 0, -4, [P.orange, shade(P.orange, -0.35)]), P.rim);
  rr(g, -50, -48 - lift * 14, 100, 10, 4); g.fillStyle = P.dark; g.fill();
  if (lift > 0) { g.fillStyle = P.joint; g.fillRect(-8, -40 - lift * 14, 16, lift * 14); }
  eyeLight(g, 60, -24, 4, t);
  g.restore();
  return y - (48 + lift * 14) * s;   // top of the lift plate
}
// warehouse shelf pod (bins of boxes); bottom at y
export function shelf(g, x, y, s, M, o = {}) {
  const P = paint(M), w = 170, h = o.h || 300, cols = ['#b5835a', '#8a6a4a', '#c99a6a', '#6f8aa8', '#a8755a'];
  g.save(); g.translate(x, y); g.scale(s, s);
  for (const lx of [-w / 2, w / 2 - 10]) { g.fillStyle = P.joint; g.fillRect(lx, -h, 10, h - 40); }
  const r = rng(o.seed || 1);
  for (let k = 0; k < 4; k++) { const sy = -h + k * (h - 40) / 4; g.fillStyle = P.dark; g.fillRect(-w / 2, sy, w, 8); for (let b = 0; b < 3; b++) { const bh = 30 + r() * 20, bw = 38 + r() * 10; rr(g, -w / 2 + 8 + b * 54, sy + (h - 40) / 4 - bh, bw, bh, 3); g.fillStyle = mix(cols[Math.floor(r() * cols.length)], M.wall, 0.35); g.fill(); } }
  g.fillStyle = P.dark; g.fillRect(-w / 2, -48, w, 8);
  g.restore();
}

// articulated arm on a base. a = [shoulder, elbow, wrist] angles (radians, 0 = pointing right, -PI/2 = up)
// tool: 'claw' | 'suction' | 'needle' | 'basket' | 'none'. Returns the tool tip [x, y].
export function robotArm(g, bx, by, s, a, t, M, o = {}) {
  const P = paint(M), L = o.len || [150, 130, 50], W = [34, 28, 20];
  g.save(); g.translate(bx, by); g.scale(s, s);
  if (o.base !== false) { if (o.hang) { rr(g, -50, -20, 100, 30, 10); g.fillStyle = P.dark; g.fill(); } else { rr(g, -55, -26, 110, 26, 8); g.fillStyle = P.dark; g.fill(); rr(g, -32, -60, 64, 40, 12); g.fillStyle = P.joint; g.fill(); } }
  let px = 0, py = o.hang ? 0 : -50, ang = 0; const pts = [[px, py]];
  for (let i = 0; i < 3; i++) { ang += a[i]; const nx = px + Math.cos(ang) * L[i], ny = py + Math.sin(ang) * L[i];
    seg(g, [[px + 3, py - 4], [nx + 3, ny - 4]], W[i] + 6, alpha(P.rim, 0.85)); seg(g, [[px, py], [nx, ny]], W[i], i === 1 ? P.body2 : P.body);
    circle(g, px, py, W[i] * 0.62, P.joint); px = nx; py = ny; pts.push([px, py]); }
  circle(g, px, py, 11, P.joint);
  const tool = o.tool || 'claw', c = Math.cos(ang), sn = Math.sin(ang), open = o.open ?? 0.4;
  if (tool === 'claw') for (const sd of [-1, 1]) { const a2 = ang + sd * (0.35 + open * 0.5); seg(g, [[px, py], [px + Math.cos(a2) * 30, py + Math.sin(a2) * 30], [px + Math.cos(ang) * 46 + Math.cos(a2 - sd * 1.2) * 4, py + Math.sin(ang) * 46 + Math.sin(a2 - sd * 1.2) * 4]], 8, P.dark); }
  if (tool === 'suction') { seg(g, [[px, py], [px + c * 30, py + sn * 30]], 12, P.dark); g.save(); g.translate(px + c * 34, py + sn * 34); g.rotate(ang); rr(g, -4, -20, 14, 40, 6); g.fillStyle = P.orange; g.fill(); g.restore(); }
  if (tool === 'needle') { seg(g, [[px, py], [px + c * 26, py + sn * 26]], 10, P.dark); seg(g, [[px + c * 26, py + sn * 26], [px + c * 60, py + sn * 60]], 2.5, '#e8eef8'); eyeLight(g, px - sn * 14, py + c * 14, 4, t); }
  if (tool !== 'needle' && o.eye !== false) eyeLight(g, pts[2][0], pts[2][1], 4.5, t);
  g.restore();
  const tl = tool === 'needle' ? 60 : tool === 'suction' ? 44 : 40;
  return [bx + (px + c * tl) * s, by + (py + sn * tl) * s];
}
// simple 2-link inverse kinematics: angles so the wrist reaches (tx, ty) relative to the shoulder
export function reach(dx, dy, L1 = 150, L2 = 130, elbowUp = true, wrist = Math.PI / 2) {
  const d = clamp(Math.hypot(dx, dy), 10, L1 + L2 - 1), a = Math.atan2(dy, dx);
  const k = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), e = Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
  const a1 = a + (elbowUp ? -k : k), a2 = (elbowUp ? 1 : -1) * (Math.PI - e); return [a1, a2, wrist - a1 - a2];
}

// tractor with a long spray boom; spray = array of boom positions (0..1) currently spraying
export function tractor(g, x, y, s, t, M, o = {}) {
  const P = paint(M), roll = t * 2;
  g.save(); g.translate(x, y); g.scale(s * (o.facing ?? 1), s);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 2, 170, 14, 0, 0, 7); g.fill();
  const red = mix('#3fa34d', M.wall, 0.3);
  rimRect(g, -60, -150, 170, 80, 14, red, P.rim);
  rr(g, -40, -250, 110, 104, 10); g.fillStyle = shade(red, -0.2); g.fill(); rr(g, -26, -238, 82, 70, 6); g.fillStyle = alpha(M.sky?.[1] || '#9fc0e0', 0.6); g.fill();
  seg(g, [[80, -150], [80, -200]], 10, P.dark);
  wheel(g, -40, -60, 60, roll, P); wheel(g, 95, -36, 36, roll * 1.6, P);
  if (o.boom !== false) { const bw = o.boomW || 520; seg(g, [[-60, -120], [-60 - bw, -110]], 9, P.joint); for (let i = 0; i <= 8; i++) { const nx = -60 - (bw * i) / 8; seg(g, [[nx, -110], [nx, -86]], 4, P.dark); eyeLight(g, nx, -118, 3, t + i); } }
  g.restore();
}
// laser weeder: wheeled box frame; zap = 0..1 beam strength at ground point offset zx
export function laserBot(g, x, y, s, t, M, o = {}) {
  const P = paint(M), roll = t * 3, zap = o.zap ?? 0, zx = o.zx ?? 0;
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 2, 200, 14, 0, 0, 7); g.fill();
  rimRect(g, -190, -230, 380, 120, 20, linGrad(g, 0, -230, 0, -110, [P.body2, P.body]), P.rim);
  for (const lx of [-170, 150]) { g.fillStyle = P.dark; g.fillRect(lx, -112, 20, 70); wheel(g, lx + 10, -40, 40, roll, P); }
  for (let i = 0; i < 6; i++) { rr(g, -130 + i * 50, -112, 20, 16, 4); g.fillStyle = P.dark; g.fill(); }
  eyeLight(g, 165, -190, 6, t);
  if (zap > 0) { const ex = zx, top = [-120 + Math.round((zx + 120) / 50) * 50 + 10, -96];
    g.save(); g.globalCompositeOperation = 'lighter'; seg(g, [top, [ex, -4]], 10 * zap, alpha('#ff4ad0', 0.5 * zap)); seg(g, [top, [ex, -4]], 3, alpha('#ffffff', zap)); g.restore();
    glow(g, ex, -4, 90 * zap, '#ff7ae0', 0.9 * zap); circle(g, ex, -4, 8 * zap, '#ffffff'); }
  g.restore();
}
// boxy humanoid helper robot (for the towel / messy room twist). pose: 'stand' | 'reach' | 'fall'
export function humanoid(g, x, y, s, t, M, o = {}) {
  const P = paint(M), rot = o.rot || 0, arm = o.arm ?? 0;
  g.save(); g.translate(x, y); g.scale(s * (o.facing ?? 1), s); g.translate(0, -100); g.rotate(rot); g.translate(0, 100);
  g.fillStyle = 'rgba(0,0,0,.3)'; if (!rot) { g.beginPath(); g.ellipse(0, 2, 50, 7, 0, 0, 7); g.fill(); }
  const legA = o.walk ? Math.sin(t * 8) * 0.25 : 0;
  for (const [sd, ph] of [[-1, 1], [1, -1]]) { const kx = sd * 14 + Math.sin(legA * ph) * 30; seg(g, [[sd * 14, -96], [kx, -46], [sd * 16, 0]], 16, P.joint); rr(g, sd * 16 - 14, -10, 34, 12, 5); g.fillStyle = P.dark; g.fill(); }
  rimRect(g, -40, -200, 80, 110, 14, linGrad(g, 0, -200, 0, -90, [P.body2, P.body]), P.rim);
  const ae = -0.4 - arm * 1.2; for (const sd of [-1, 1]) { const ex = sd * 48 + Math.cos(ae) * 10 * sd, ey = -150 + 40; seg(g, [[sd * 42, -186], [sd * 56, -140 - arm * 30], [sd * 60 + arm * 30 * sd, -100 - arm * 60]], 12, P.joint); circle(g, sd * 60 + arm * 30 * sd, -100 - arm * 60, 9, P.dark); }
  rimRect(g, -34, -262, 68, 56, 14, P.body2, P.rim); rr(g, -26, -252, 52, 34, 8); g.fillStyle = shade(M.wall, -0.7); g.fill();
  const ex = o.dizzy ? Math.sin(t * 6) * 4 : 0; for (const sd of [-1, 1]) { if (o.dizzy) { ring(g, sd * 11 + ex, -236, 5, 2.5, EYE); } else eyeLight(g, sd * 11, -236, 4.5, t); }
  seg(g, [[0, -262], [0, -282]], 3, P.dark); circle(g, 0, -286, 5, EYE);
  g.restore();
}
// 1950s tin-can robot, as blueprint line art (color c)
export function tinCan(g, x, y, s, t, c) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = c; g.lineWidth = 5; g.lineJoin = 'round';
  const st = Math.sin(t * 5) * 0.3;
  for (const [sd, ph] of [[-1, 1], [1, -1]]) { g.save(); g.translate(sd * 30, -150); g.rotate(st * ph); g.strokeRect(-16, 0, 32, 140); g.strokeRect(-24, 140, 48, 14); g.restore(); }
  g.strokeRect(-70, -330, 140, 180); for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-30 + i * 30, -260, 10, 0, 7); g.stroke(); }
  for (const sd of [-1, 1]) { g.save(); g.translate(sd * 78, -310); g.rotate(-st * sd); g.strokeRect(-12, 0, 24, 120); g.beginPath(); g.arc(0, 136, 14, 0.3, Math.PI - 0.3, true); g.stroke(); g.restore(); }
  g.strokeRect(-50, -430, 100, 90); g.beginPath(); g.arc(-20, -395, 12, 0, 7); g.stroke(); g.beginPath(); g.arc(20, -395, 12, 0, 7); g.stroke(); g.strokeRect(-24, -365, 48, 10);
  g.beginPath(); g.moveTo(0, -430); g.lineTo(0, -470); g.stroke(); g.beginPath(); g.arc(0, -478, 8, 0, 7); g.stroke();
  g.restore();
}

// trash items for the conveyor: kind 0 bottle, 1 can, 2 cardboard, 3 junk
export function trash(g, kind, x, y, s = 1, rot = 0, M) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  if (kind === 0) { rr(g, -12, -46, 24, 46, 8); g.fillStyle = alpha('#9fd8e8', 0.75); g.fill(); g.fillStyle = '#3a8ac8'; g.fillRect(-7, -56, 14, 12); g.fillStyle = alpha('#ffffff', 0.5); g.fillRect(-7, -40, 4, 30); }
  else if (kind === 1) { rr(g, -13, -34, 26, 34, 4); g.fillStyle = '#c8ccd4'; g.fill(); g.fillStyle = '#d64a33'; g.fillRect(-13, -26, 26, 14); }
  else if (kind === 2) { g.fillStyle = '#b5835a'; g.fillRect(-30, -26, 60, 26); g.fillStyle = '#8a6040'; g.fillRect(-30, -26, 60, 5); }
  else { g.fillStyle = mix('#5a5560', M?.wall || '#333', 0.3); g.beginPath(); g.ellipse(0, -10, 22, 10, 0.3, 0, 7); g.fill(); }
  g.restore();
}
export const trashKind = (i) => [0, 1, 2, 3, 1, 0, 2, 3, 0, 2][i % 10];
// conveyor belt from x0 to x1 at top y; items scroll right at speed; skip(i) hides picked items
export function conveyor(g, x0, x1, y, t, M, o = {}) {
  const P = paint(M), sp = o.speed ?? 180, gap = o.gap ?? 110;
  g.fillStyle = P.dark; g.fillRect(x0, y, x1 - x0, 26); g.fillStyle = shade(M.wall, -0.75); g.fillRect(x0, y + 26, x1 - x0, 40);
  for (let x = x0 + ((t * sp) % 40); x < x1; x += 40) { g.fillStyle = alpha('#000', 0.35); g.fillRect(x, y + 3, 3, 20); }
  for (let lx = x0 + 60; lx < x1; lx += 260) { g.fillStyle = P.joint; g.fillRect(lx, y + 66, 16, 300); }
  const items = [];
  for (let i = -40; i < 80; i++) { const ix = x0 + ((i * gap + t * sp) % (80 * gap)); if (ix < x0 - 40 || ix > x1 + 40) continue; const id = ((i % 80) + 80) % 80; if (o.skip?.(id, ix)) continue; const k = trashKind(id); trash(g, k, ix, y + 2, o.s ?? 1, ((id * 37) % 10 - 5) * 0.04, M); items.push({ id, x: ix, kind: k }); }
  return items;
}
// fryer vat with oil; returns the oil surface y
export function fryer(g, x, y, M, t, o = {}) {
  const P = paint(M), w = o.w || 220;
  rr(g, x - w / 2, y - 180, w, 180, 10); g.fillStyle = mix('#b8bcc6', M.wall, 0.45); g.fill();
  g.fillStyle = shade(M.wall, -0.6); g.fillRect(x - w / 2 + 14, y - 172, w - 28, 26);
  g.fillStyle = linGrad(g, 0, y - 172, 0, y - 150, ['#e8b04a', '#a8701a']); g.fillRect(x - w / 2 + 16, y - 170, w - 32, 18);
  for (let i = 0; i < 8; i++) { const bx = x - w / 2 + 24 + ((i * 53 + t * 40) % (w - 48)), ph = (t * 3 + i * 0.37) % 1; circle(g, bx, y - 162 - ph * 6, 3 + ph * 3, alpha('#fff2c0', 0.7 * (1 - ph))); }
  glow(g, x, y - 160, w * 0.6, '#ffb040', 0.18);
  for (let k = 0; k < 3; k++) { g.fillStyle = P.joint; g.fillRect(x - w / 2 + 20 + k * (w - 40) / 2, y - 100, 30, 8); }
  return y - 162;
}
export function basket(g, x, y, s, M, fries = true) {
  g.save(); g.translate(x, y); g.scale(s, s); const c = mix('#d0d4dc', M.wall, 0.3);
  if (fries) for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#f2c25a' : '#e8a83a'; g.save(); g.translate(-40 + i * 10, -34); g.rotate((i % 3 - 1) * 0.25); g.fillRect(-3, -26, 7, 34); g.restore(); }
  g.strokeStyle = c; g.lineWidth = 3; g.strokeRect(-50, -40, 100, 40); for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(-50 + i * 16.6, -40); g.lineTo(-50 + i * 16.6, 0); g.stroke(); }
  seg(g, [[50, -36], [110, -60]], 7, shade(M.wall, -0.5)); g.restore();
}
// abstract medical scan image (soft grey tissue on black), deterministic
export function scanImage(g, x, y, w, h, t, o = {}) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = '#05070a'; g.fillRect(x, y, w, h);
  g.fillStyle = linGrad(g, x, 0, x + w, 0, ['rgba(220,225,235,.55)', 'rgba(150,160,175,.3)', 'rgba(60,65,75,.05)']);
  g.beginPath(); g.moveTo(x, y + h * 0.05); g.bezierCurveTo(x + w * 0.9, y + h * 0.1, x + w * 0.95, y + h * 0.9, x, y + h * 0.95); g.closePath(); g.fill();
  const r = rng(o.seed || 7); for (let i = 0; i < 40; i++) { const px = x + r() * w * 0.55, py = y + h * 0.15 + r() * h * 0.7, rad = 4 + r() * 18; g.fillStyle = `rgba(235,240,248,${0.05 + r() * 0.12})`; g.beginPath(); g.ellipse(px, py, rad * 1.6, rad, r() * 3, 0, 7); g.fill(); }
  if (o.spot) { const [sx, sy] = o.spot; circle(g, x + sx * w, y + sy * h, 9, 'rgba(255,255,255,.75)'); glow(g, x + sx * w, y + sy * h, 30, '#ffffff', 0.25); }
  g.restore();
}
export function mug(g, x, y, s = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(g, -16, -34, 32, 34, 6); g.fillStyle = '#e8e2d6'; g.fill(); seg(g, [[16, -26], [26, -20], [16, -10]], 5, '#e8e2d6'); g.fillStyle = '#4a2a1a'; g.fillRect(-14, -34, 28, 5); g.restore(); }
// crossed-out icon disc (for "no driver, no tip jar")
export function noIcon(g, x, y, r, a, drawIcon) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(0.6 + 0.4 * a, 0.6 + 0.4 * a); circle(g, 0, 0, r, 'rgba(10,14,24,.78)'); drawIcon(g, r); ring(g, 0, 0, r, r * 0.1, '#ff6f61'); seg(g, [[-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7]], r * 0.1, '#ff6f61'); g.restore(); }
