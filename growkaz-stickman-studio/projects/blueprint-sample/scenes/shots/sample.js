// blueprint-style sample: the first 24 seconds of "7 Jobs Robots Already Do".
import { E, layer, blurLayer, ease, prog, clamp, lerp, text, FONTS, shade, alpha } from '/engine/core.js';
import { registerShot, INK, GY, cam, wt, bg, blob, box, sbox, line, curve, soft, pill, toon, head, CAST, deliveryBot, vacuum, drone, robotArm, cardboard, wheel } from '/engine/blueprint-kit.js';

// ---------- sets ----------
function livingRoom(g, t) {
  const gy = GY(); bg(g, '#2e3a6b');
  box(g, -E.W, gy, E.W * 3, E.H, 0, '#222a52');
  // window with moon + stars
  box(g, 170, 150, 360, 300, 22, '#1a2148'); blob(g, 420, 240, 46, 46, '#ffe9b0'); g.fillStyle = '#1a2148'; g.beginPath(); g.arc(440, 228, 40, 0, 7); g.fill();
  for (const [sx, sy] of [[230, 210], [300, 330], [360, 190], [470, 380], [250, 400]]) blob(g, sx, sy, 4, 4, '#ffe9b0');
  line(g, [[350, 150], [350, 450]], 14, '#3a477e'); line(g, [[170, 300], [530, 300]], 14, '#3a477e');
  box(g, 150, 440, 400, 22, 8, '#3a477e');
  // frame on wall
  box(g, 1060, 190, 220, 170, 12, '#3a477e'); g.save(); g.beginPath(); g.rect(1080, 210, 180, 130); g.clip(); box(g, 1080, 210, 180, 130, 0, '#ff9e6b'); blob(g, 1150, 330, 120, 50, '#5fb873'); blob(g, 1230, 250, 22, 22, '#ffe9b0'); g.restore();
  // lamp
  line(g, [[1560, gy], [1560, gy - 420]], 10, '#151a38'); box(g, 1500, gy - 10, 120, 18, 9, '#151a38');
  g.fillStyle = '#ffcf6e'; g.beginPath(); g.moveTo(1480, gy - 420); g.lineTo(1640, gy - 420); g.lineTo(1610, gy - 520); g.lineTo(1510, gy - 520); g.fill();
  soft(g, 1560, gy - 440, 380, '#ffcf6e', 0.18);
  blob(g, 960, gy + 70, 640, 60, '#2c3566'); // rug
}
function couchBack(g) { const gy = GY(); sbox(g, 600, gy - 380, 720, 250, 70, '#3fa7a0', 0.1); sbox(g, 580, gy - 190, 760, 150, 44, '#4fbab2', 0.1); }
function couchFront(g) {
  const gy = GY();
  sbox(g, 540, gy - 300, 120, 270, 56, '#3a9a93', 0.12); sbox(g, 1260, gy - 300, 120, 270, 56, '#3a9a93', 0.12);
  for (const lx of [600, 1300]) box(g, lx, gy - 44, 26, 44, 6, '#151a38');
}
function warehouse(g, t) {
  const gy = GY(); bg(g, '#f6d28b');
  for (let i = 0; i < 6; i++) box(g, -200 + i * 420, 70, 260, 90, 14, '#fbe6b8');
  box(g, -E.W, gy, E.W * 3, E.H, 0, '#e3a85e'); line(g, [[-E.W, gy + 70], [E.W * 2, gy + 70]], 10, '#ffd23f');
  for (const sx of [180, 1150]) shelf(g, sx, gy);
}
function shelf(g, sx, gy) {
  const w = 620, col = '#34527a';
  box(g, sx, gy - 620, 28, 620, 6, col); box(g, sx + w - 28, gy - 620, 28, 620, 6, col);
  for (let r = 0; r < 4; r++) { const y = gy - 140 - r * 160; box(g, sx, y, w, 22, 6, shade(col, 0.08));
    for (let b = 0; b < 4; b++) { if (sx > 1000 && r === 1 && b === 1) continue; const bw = 90 + ((b * 37 + r * 11) % 40), bh = 70 + ((b * 23 + r * 17) % 50); cardboard(g, sx + 50 + b * 140, y - bh, bw, bh); } }
}
function field(g, t) {
  const gy = GY(); bg(g, '#ffb48a');
  box(g, -E.W, 300, E.W * 3, 400, 0, '#ffc79e'); blob(g, 1400, 520, 150, 150, '#fff0c2');
  blob(g, 300, 640, 900, 200, '#8fcf7a'); blob(g, 1500, 660, 900, 180, '#7cc36d');
  box(g, -E.W, 640, E.W * 3, E.H, 0, '#6bb366');
  for (let r = 0; r < 5; r++) { const y = 690 + r * 85; box(g, -E.W, y, E.W * 3, 26, 13, '#8a6a48'); }
}
function crop(g, x, y, s = 1) { line(g, [[x, y], [x, y - 40 * s]], 6 * s, '#3f8a4a'); blob(g, x - 18 * s, y - 40 * s, 22 * s, 10 * s, '#4fa85a', -0.5); blob(g, x + 18 * s, y - 44 * s, 22 * s, 10 * s, '#4fa85a', 0.5); }
function weed(g, x, y, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); for (let i = -2; i <= 2; i++) line(g, [[0, 0], [i * 16, -44 - Math.abs(i) * -6]], 7, '#b8a23a'); blob(g, 0, -50, 12, 12, '#d9c84a'); g.restore(); }
function readingRoom(g, t) {
  const gy = GY(); bg(g, '#1f3446');
  box(g, -E.W, gy, E.W * 3, E.H, 0, '#16263a');
  box(g, 120, 180, 220, 300, 14, '#2a4a60'); for (let i = 0; i < 4; i++) box(g, 140, 200 + i * 70, 180, 50, 8, '#365c74');
  sbox(g, 300, gy - 260, 1000, 40, 12, '#2c4a5e'); box(g, 360, gy - 220, 30, 220, 8, '#22394c'); box(g, 1210, gy - 220, 30, 220, 8, '#22394c');
}
function monitor(g, t, info, x, y, w, h) {
  box(g, x + w / 2 - 20, y + h, 40, 70, 8, '#11202c'); box(g, x + w / 2 - 90, y + h + 60, 180, 20, 10, '#11202c');
  box(g, x - 18, y - 18, w + 36, h + 36, 22, '#11202c'); box(g, x, y, w, h, 10, '#0b1218');
  // abstract scan: soft grey shape
  g.save(); rr2(g, x, y, w, h); g.clip();
  const cx = x + w * 0.5, cy = y + h * 0.55;
  const gr = g.createRadialGradient(cx - w * 0.1, cy, 10, cx, cy, w * 0.42); gr.addColorStop(0, '#9aa3ad'); gr.addColorStop(0.7, '#4c5560'); gr.addColorStop(1, '#0b1218');
  g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, w * 0.36, h * 0.42, 0, 0, Math.PI * 2); g.fill();
  for (const [ox, oy, r] of [[-0.12, -0.1, 0.05], [0.08, 0.06, 0.04], [-0.02, 0.15, 0.035]]) blob(g, cx + ox * w, cy + oy * h, r * w, r * w * 0.8, 'rgba(210,220,230,.35)');
  // AI sweep then lock-on
  const lock = wt(info, 'mammogram', 1.4), sw = prog(t, 0.25, lock + 0.2);
  if (sw < 1) { const sy = y + h * sw; box(g, x, sy - 6, w, 12, 6, 'rgba(255,210,63,.75)'); soft(g, cx, sy, w * 0.4, '#ffd23f', 0.15); }
  const lk = ease.outBack(prog(t, lock + 0.2, lock + 0.55)), tx = cx + 0.08 * w, ty = cy + 0.06 * h;
  if (lk > 0) { g.strokeStyle = '#ffd23f'; g.lineWidth = 6; const s = 70 * (2 - lk); g.strokeRect(tx - s, ty - s, s * 2, s * 2); }
  g.restore();
  return { tx, ty, lk };
}
function rr2(g, x, y, w, h) { g.beginPath(); g.rect(x, y, w, h); }
function paper(g) { bg(g, '#f3ead8'); g.fillStyle = 'rgba(29,34,56,.07)'; for (let x = 0; x < E.W; x += 60) for (let y = 0; y < E.H; y += 60) { g.beginPath(); g.arc(x + 30, y + 30, 3, 0, Math.PI * 2); g.fill(); } }
function tinRobot(g, x, y, s, t, walking) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const st = walking ? Math.sin(t * 8) : 0, bob = walking ? -Math.abs(st) * 14 : 0;
  blob(g, 0, 0, 140, 18, 'rgba(15,20,45,.18)');
  for (const [k, a] of [[-1, st], [1, -st]]) { line(g, [[k * 45, -180 + bob], [k * 45 + a * 30, -30]], 46, '#7e8798'); box(g, k * 45 + a * 30 - 44, -40, 88, 40, 10, '#5d6578'); }
  sbox(g, -110, -420 + bob, 220, 250, 24, '#9aa4b2', 0.14);
  box(g, -60, -360 + bob, 120, 80, 12, '#5d6578'); for (let i = 0; i < 3; i++) blob(g, -30 + i * 30, -320 + bob, 10, 10, ['#ff5a4e', '#ffd23f', '#5fe8c8'][i]);
  for (const k of [-1, 1]) { line(g, [[k * 120, -390 + bob], [k * 170, -260 + bob + st * k * 20]], 34, '#7e8798'); blob(g, k * 175, -250 + bob + st * k * 20, 30, 30, '#5d6578'); }
  sbox(g, -85, -580 + bob, 170, 150, 20, '#b4bdc9', 0.14);
  blob(g, -38, -515 + bob, 24, 24, '#ffd23f'); blob(g, 38, -515 + bob, 24, 24, '#ffd23f'); box(g, -40, -470 + bob, 80, 16, 6, '#5d6578');
  line(g, [[0, -580 + bob], [0, -650 + bob]], 8, '#5d6578'); blob(g, 0, -660 + bob, 16, 16, '#ff5a4e');
  g.restore();
}

// ---------- shots ----------
registerShot('s001', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.08, 1.2, -20, 30, -20, -60), gy = GY();
  layer(g, c, 0.7, livingRoom);
  layer(g, c, 1, (g) => { couchBack(g); toon(g, { x: 860, y: gy - 60, seatLift: 60, pose: 'sit', t, look: 0.7, phone: true, expr: 'flat', hands: { front: [96, -300], back: [70, -270] } }); couchFront(g); });
} });

registerShot('s002', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.02, 1.08, -20, 30), gy = GY();
  layer(g, c, 0.8, warehouse);
  layer(g, c, 1, (g) => {
    const rx = lerp(-300, 900, ease.out(prog(t, 0, 1.4)));
    // target box sits on the right shelf, row 2
    const shelfBox = [1150 + 50 + 140 + 55, gy - 140 - 160 - 88];
    const reach = ease.inOut(prog(t, 1.3, 2.3)), lift = ease.inOut(prog(t, 2.5, 3.5));
    const base = [rx + 40, gy - 190], rest = [rx + 120, gy - 300], tote = [rx + 20, gy - 230];
    let tgt = [lerp(rest[0], shelfBox[0], reach), lerp(rest[1], shelfBox[1], reach)];
    if (lift > 0) tgt = [lerp(shelfBox[0], tote[0] + 60, lift), lerp(shelfBox[1], tote[1] - 120, lift) - Math.sin(lift * Math.PI) * 120];
    // robot base + tote
    blob(g, rx, gy, 170, 16, 'rgba(15,20,45,.18)');
    sbox(g, rx - 150, gy - 160, 300, 120, 30, '#ff7a3d'); box(g, rx - 140, gy - 250, 140, 90, 14, '#4f9bd8');
    wheel(g, rx - 95, gy - 30, 30, t * 10); wheel(g, rx + 95, gy - 30, 30, t * 10);
    box(g, rx + 10, gy - 120, 80, 22, 11, '#262b40'); blob(g, rx + 32, gy - 109, 6, 6, '#5fe8c8'); blob(g, rx + 66, gy - 109, 6, 6, '#5fe8c8');
    const tip = robotArm(g, base[0], base[1], tgt[0], tgt[1], 1, { flip: true });
    if (reach >= 1) cardboard(g, tip[0] - 55, tip[1] + 8, 110, 80); else cardboard(g, shelfBox[0] - 55, shelfBox[1] + 8, 110, 80);
    blob(g, tip[0], tip[1] + 4, 22, 12, '#262b40');
    pill(g, 'YOUR PACKAGE', tip[0], tip[1] - 90, ease.out(prog(t, 2.6, 3.0)) * clamp((info.dur - t) / 0.3), { size: 34 });
  });
} });

registerShot('s003', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.06, 0, 40), gy = GY();
  layer(g, c, 0.6, field);
  layer(g, c, 1, (g) => {
    const rowY = 690 + 2 * 85 + 10, zap = wt(info, 'laser', 1.6);
    for (let i = 0; i < 9; i++) crop(g, 80 + i * 230, rowY, 1.2);
    const wx = 80 + 4 * 230 + 115, wk = 1 - ease.in(prog(t, zap + 0.1, zap + 0.5));
    weed(g, wx, rowY, wk * 1.2);
    const rx = lerp(560, 1060, ease.inOut(prog(t, 0, zap))) + (t > zap ? (t - zap) * 60 : 0);
    // weeder body
    blob(g, rx, rowY + 20, 230, 18, 'rgba(15,20,45,.2)');
    for (const k of [-1, 1]) { line(g, [[rx + k * 160, rowY - 230], [rx + k * 170, rowY - 30]], 26, '#3a4166'); wheel(g, rx + k * 170, rowY - 20, 44, t * 6); }
    sbox(g, rx - 220, rowY - 330, 440, 130, 26, '#f4f6fb'); box(g, rx - 200, rowY - 370, 400, 40, 12, '#2f6f8a');
    for (let i = 0; i < 5; i++) line(g, [[rx - 180 + i * 80, rowY - 368], [rx - 180 + i * 80, rowY - 332]], 4, '#5aa8c4');
    box(g, rx - 70, rowY - 220, 140, 40, 12, '#3a4166');
    const on = t > zap && t < zap + 0.55;
    if (on) { line(g, [[wx, rowY - 200], [wx, rowY - 30]], 14, '#ff3b5c'); line(g, [[wx, rowY - 200], [wx, rowY - 30]], 5, '#fff'); soft(g, wx, rowY - 30, 160, '#ff3b5c', 0.6); }
    const pf = prog(t, zap + 0.35, zap + 1.4); if (pf > 0 && pf < 1) for (let i = 0; i < 3; i++) blob(g, wx + (i - 1) * 26, rowY - 40 - pf * 120 - i * 18, 26 * (1 - pf * 0.5), 26 * (1 - pf * 0.5), alpha('#b9b3c8', 0.7 * (1 - pf)));
    pill(g, 'LASER WEEDER', rx, rowY - 450, ease.out(prog(t, 0.4, 0.8)), { size: 34, bg: '#fff8ec' });
  });
} });

registerShot('s004', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.08, 0, 30, 0, -20), gy = GY();
  layer(g, c, 0.7, readingRoom);
  layer(g, c, 1, (g) => {
    const m = monitor(g, t, info, 460, 160, 640, 460);
    toon(g, { who: 'doc', x: 1450, y: gy + 20, dir: -1, t, look: 0.5, expr: m.lk > 0.5 ? 'o' : 'flat', hands: m.lk > 0.3 ? { front: [130, -340] } : undefined });
    pill(g, 'AI CHECK', m.tx, m.ty - 120, m.lk, { size: 32 });
  });
} });

registerShot('s005', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, 0, 0);
  blurLayer(g, 10, (g) => layer(g, { z: 1.3, x: 60, y: -80 }, 1, livingRoom));
  layer(g, c, 1, (g) => {
    const p = ease.outBack(prog(t, 0, 0.3)), sur = ease.out(prog(t, 0.1, 0.35)), R = 300 * (0.92 + 0.08 * p), cx = E.W / 2, cy = 520;
    sbox(g, cx - 380, cy + R * 0.85, 760, 500, 200, CAST.you.shirt, 0.1); blob(g, cx, cy + R * 0.9, 200, 70, shade(CAST.you.shirt, -0.15));
    head(g, cx, cy, R, CAST.you, { look: 0, surprise: sur, t });
    soft(g, cx, cy + R * 1.1, 420, '#8fe8ff', 0.25);
    if (sur > 0.5) { const d = prog(t, 0.4, 1.4); blob(g, cx + R * 0.85, cy - R * 0.5 + d * 40, 18, 26, alpha('#8fe8ff', 0.9 * (1 - d * 0.5))); }
  });
} });

registerShot('s006', { draw(g, t, info) {
  bg(g, '#1fb5a8'); const cx = E.W / 2, cy = E.H / 2;
  g.save(); g.translate(cx, cy); g.rotate(t * 0.15); g.fillStyle = '#29c4b6';
  for (let i = 0; i < 16; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 1600, (i / 16) * Math.PI * 2, ((i + 0.5) / 16) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  const a = ease.outBack(prog(t, 0, 0.45)), b = ease.outBack(prog(t, 0.3, 0.75)), z = 1 + 0.03 * t;
  g.save(); g.translate(cx, cy - 60); g.scale(a * z, a * z);
  text(g, '7 JOBS ROBOTS', 10, 14, { size: 200, color: '#126e66', font: FONTS.hand, weight: 400 });
  text(g, '7 JOBS ROBOTS', 0, 0, { size: 200, color: '#fff8ec', font: FONTS.hand, weight: 400 });
  g.restore();
  pill(g, 'ALREADY DO', cx, cy + 120, b, { size: 64, bg: '#ffd23f' });
  const ic = ease.outBack(prog(t, 0.6, 1.0));
  if (ic > 0) { deliveryBot(g, 330, 960, 0.8 * ic, t); drone(g, 1600, 300, 0.9 * ic, t); vacuum(g, 1620, 980, 0.9 * ic, t); }
} });

registerShot('s007', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, 0, 10);
  layer(g, c, 0.5, paper);
  layer(g, c, 1, (g) => {
    const k = ease.out(prog(t, 0, 1.6)), x = lerp(1500, E.W / 2, k);
    tinRobot(g, x, 960, 1.05, t, k < 1);
    if (k < 1 && Math.sin(t * 8) > 0.9) blob(g, x - 120, 955, 50, 18, 'rgba(120,110,100,.25)');
    pill(g, 'THE ROBOT WE PICTURE', E.W / 2, 150, ease.out(prog(t, 0.4, 0.8)), { size: 44 });
  });
} });

registerShot('s008', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.05, 1.02, 10, 0);
  layer(g, c, 0.5, paper);
  layer(g, c, 1, (g) => {
    const out = ease.in(prog(t, 0.6, 1.1));
    if (out < 1) {
      g.save(); g.globalAlpha = 1 - out; tinRobot(g, E.W / 2 - out * 300, 960, 1.05 * (1 - out * 0.3), t, false);
      const x1 = ease.out(prog(t, 0.05, 0.3)), x2 = ease.out(prog(t, 0.2, 0.45)), cx = E.W / 2, cy = 640;
      if (x1 > 0) line(g, [[cx - 260, cy - 260], [cx - 260 + 520 * x1, cy - 260 + 520 * x1]], 44, '#ff5a4e');
      if (x2 > 0) line(g, [[cx + 260, cy - 260], [cx + 260 - 520 * x2, cy - 260 + 520 * x2]], 44, '#ff5a4e');
      g.restore();
    }
    const items = [[300, 'ARM'], [720, 'DELIVERY'], [1160, 'VACUUM'], [1600, 'DRONE']];
    items.forEach(([x, label], i) => {
      const p = ease.outBack(prog(t, 1.0 + i * 0.22, 1.4 + i * 0.22)); if (p <= 0) return;
      g.save(); g.translate(x, 820); g.scale(p, p);
      if (i === 0) { robotArm(g, -40, -20, 70 + Math.sin(t * 2) * 20, -280, 1); }
      if (i === 1) deliveryBot(g, 0, 0, 1, t);
      if (i === 2) vacuum(g, 0, 0, 1.1, t);
      if (i === 3) drone(g, 0, -160, 1.1, t);
      g.restore();
      pill(g, label, x, 900, p, { size: 34, bg: '#1d2238', fg: '#fff8ec' });
    });
  });
} });
