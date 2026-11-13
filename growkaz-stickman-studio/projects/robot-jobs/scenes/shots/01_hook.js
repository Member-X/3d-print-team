// shots/01_hook.js — cold open (s001–s006) and setup (s007–s011).
import { E, V, S, registerShot, mood, layer, blurLayer, veil, backdrop, ease, prog, key, clamp, lerp, rng, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, FONTS, linGrad } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { living, warehouse, field, reading, bedroom, office, ground } from '../sets/places.js';
import { deliveryBot, floorBot, shelf, robotArm, reach, laserBot, humanoid, tinCan, tractor, EYE, paint } from '../robots.js';
import { YOU } from '../cast.js';
import { push, rimOf, wt, tag } from '../kit.js';

const SITPHONE = { ...POSES.sit, eF: [22, -112], hF: [30, -140] };
export function towel(g, x, y, w, h, t, wob = 1, color = '#f29ac0') {   // soft cloth quad that wobbles
  const k = (i) => Math.sin(t * 6 + i) * 10 * wob;
  g.fillStyle = color; g.beginPath(); g.moveTo(x, y + k(1)); g.quadraticCurveTo(x + w / 2, y - 14 + k(2), x + w, y + k(3)); g.lineTo(x + w + k(4), y + h); g.quadraticCurveTo(x + w / 2, y + h + 16 + k(5), x + k(6), y + h); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 3; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(x + (w * i) / 4, y + 4); g.lineTo(x + (w * i) / 4 + k(i), y + h - 4); g.stroke(); }
}

// s001 — "Right now, while you watch this," YOU on the couch, phone glow
registerShot('s001', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.08, 1.16, -40, -80, -60, -70);
  const { GY, CX, M } = living(g, t, cam);
  layer(g, cam, 1, (g) => {
    const x = CX - V(80, 0), s = V(1.9, 2);
    drawFigure(g, { x, y: GY, s, facing: 1, outfit: YOU, pose: breathe(SITPHONE, t), expr: 'neutral', look: [0.3, 0.4], prop: 'phone', rim: rimOf(M, [-0.8, -0.5]), shadow: false, blink: (t % 3.2) > 3.1 });
    const hx = x + 30 * s, hy = GY - 140 * s; glow(g, hx, hy, 160, '#9fd8ff', 0.55); FX.lightCone(g, hx, hy, { angle: -2.3, spread: 0.9, len: 260, color: '#bfe4ff', a: 0.2 });
  });
  FX.dust(g, t, { count: 30, color: '#cfe0ff', a: 0.25 });
} });

// s002 — "a robot somewhere is picking your next package off a shelf."
registerShot('s002', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.0, 1.08, 40, -20);
  const { GY, CX, M } = warehouse(g, t, cam);
  layer(g, cam, 0.75, (g) => { const bx = lerp(CX + 900, CX - 700, t / 8); shelf(g, bx, GY - 30, 0.8, M, { seed: 5 }); floorBot(g, bx, GY - 30, 0.8, t, M, { lift: 1 }); });
  layer(g, cam, 1, (g) => {
    const sx = CX + V(250, 150); shelf(g, sx, GY, 1.3, M, { seed: 2 });
    const reachK = key(t, [[0, 0], [1.2, 1], [1.8, 1], [3.0, 0.2]]), grab = t > 1.4;
    const target = [sx - 60 * 1.3 - 90, GY - 230 * 1.3 + 40], base = [CX - V(260, 200), GY];
    const pt = [lerp(base[0] + 80, target[0], reachK), lerp(GY - 380, target[1], reachK)];
    const ang = reach((pt[0] - base[0]) / 1.4, (pt[1] - (GY - 50 * 1.4)) / 1.4, 150, 130, true, 0);
    const tip = robotArm(g, base[0], base[1], 1.4, ang, t, M, { tool: 'claw', open: grab ? 0.1 : 0.6 });
    if (grab) { rr(g, tip[0] - 10, tip[1] - 26, 64, 50, 4); g.fillStyle = mix('#c99a6a', M.wall, 0.2); g.fill(); g.fillStyle = alpha('#fff', 0.6); g.fillRect(tip[0] + 2, tip[1] - 14, 30, 8); }
  });
  FX.dust(g, t, { count: 40, color: '#cfe0ff', a: 0.3 });
} });

// s003 — "Another is pulling weeds with a laser."
registerShot('s003', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.04, 1.1, -30, 30);
  const { GY, CX, M } = field(g, t, cam, { mood: 'dusk' });
  layer(g, cam, 1, (g) => {
    const x = lerp(CX - 500, CX + 120, ease.inOut(t / info.dur)), zp = (t * 1.3) % 1, zap = zp < 0.35 ? Math.sin(zp / 0.35 * Math.PI) : 0;
    for (let i = 0; i < 6; i++) { const wx = CX - 300 + i * 160, burnt = x + 140 > wx; FX.sparkle; poly(g, [[wx - 14, GY + 30], [wx, GY - 10], [wx + 14, GY + 30]], burnt ? shade('#3a2a20', -0.2) : mix('#7ab04a', M.wall, 0.2)); }
    laserBot(g, x, GY + 34, 1.1, t, M, { zap, zx: 120 });
    if (zap > 0.2) FX.sparkle(g, x + 120 * 1.1, GY + 30, 40 * zap, '#ffb0f0', zap);
  });
  FX.dust(g, t, { count: 40, color: '#ffd9b0', a: 0.35 });
} });

// s004 — "And another is reading a mammogram."
registerShot('s004', { draw(g, t, info) {
  const GY = ground(), cam = { z: lerp(1.3, 1.75, ease.inOut(t / info.dur)), x: 0, y: (GY - 365 - E.H / 2) };
  reading(g, t, cam);
  layer(g, cam, 0.8, (g) => {
    const x0 = E.W / 2 - 140, y0 = GY - 470, w = 280, h = 210, sweep = prog(t, 0.3, 2.2);
    g.save(); g.globalCompositeOperation = 'lighter'; const sy = y0 + h * sweep; g.fillStyle = linGrad(g, 0, sy - 30, 0, sy, ['rgba(127,227,255,0)', 'rgba(127,227,255,.45)']); g.fillRect(x0, sy - 30, w, 30); g.restore();
    if (t > 2.2) { const a = ease.out(prog(t, 2.2, 2.6)); g.strokeStyle = alpha(EYE, a); g.lineWidth = 3; g.strokeRect(x0 + 70, y0 + 80, 60, 50); text(g, 'AI', x0 + 100, y0 + 66, { size: 20, color: EYE, font: FONTS.ui, weight: 900, alpha: a }); }
  });
  FX.dust(g, t, { count: 25, color: '#cfe0ff', a: 0.2 });
} });

// s005 — "This isn't the future." giant face, phone glow from below
registerShot('s005', { draw(g, t, info) {
  blurLayer(g, 14, (g) => living(g, t, { z: 1.6, x: -160, y: -200 })); veil(g, '#05060c', 0.4);
  const r = V(300, 330) * (1 + 0.04 * t), cx = E.W / 2 + V(80, 0), cy = E.H * V(0.6, 0.55);
  glow(g, cx, cy + r * 1.2, r * 1.6, '#9fd8ff', 0.35);
  bigFace(g, cx, cy, r, { outfit: YOU, expr: t < 0.5 ? 'surprised' : 'awe', look: [0, 0.35], rimColor: '#bfe4ff', rimSide: 1, blink: (t % 2.4) > 2.3 });
} });

// s006 — "It's already happening." TITLE CARD
registerShot('s006', { draw(g, t, info) {
  const M = mood('dusk'), cam = { z: 1.06 - 0.05 * ease.inOut(t / info.dur), y: -12 * t };
  layer(g, cam, 0.2, (g) => { backdrop(g, M.sky); FX.sun(g, E.W / 2, E.H * 0.66, 100, '#fff3dc', M.key, 5); FX.godRays(g, E.W / 2, E.H * 0.66, { count: 14, angle: -Math.PI / 2, spread: Math.PI * 1.6, len: 1800, a: 0.06, t }); });
  layer(g, cam, 0.5, (g) => FX.skyline(g, { x: -200, y: E.H * 0.76, w: E.W + 400, maxH: 320, color: shade(M.wall, -0.4), windowColor: alpha(M.practical, 0.8), seed: 31 }));
  layer(g, cam, 0.85, (g) => { g.fillStyle = shade(M.dark, -0.2); g.fillRect(-E.W, E.H * 0.76, E.W * 3, E.H); const P = { ...M }; deliveryBot(g, E.W * 0.18 + t * 40, E.H * 0.76, 0.7, t, M, { moving: true, roll: t * 6 }); robotArm(g, E.W * 0.84, E.H * 0.76, 0.8, [-1.9, 0.9 + Math.sin(t) * 0.2, 0.6], t, M, { tool: 'claw' }); });
  FX.dust(g, t, { count: 30, color: '#ffd9b0', a: 0.4 });
  UI.titleCard(g, t, { lines: ['7 JOBS ROBOTS ALREADY DO', 'BETTER THAN YOU THINK'], dur: info.dur + 0.2, y: E.H * 0.38 });
} });

// s007 — "We picture robots as clunky metal people,"
registerShot('s007', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), cam = push(t, info.dur, 1, 1.05);
  layer(g, cam, 1, (g) => { const x = lerp(E.W * 0.2, E.W * 0.5, ease.out(prog(t, 0, 1.6))), stomp = Math.abs(Math.sin(t * 5)) * 8; tinCan(g, x, E.H * 0.86 - stomp, 1.25, t, c); if (t > 0.2) FX.rings(g, x, E.H * 0.86, t, { count: 2, r0: 20, r1: 160, color: c, a: 0.25 }); });
  tag(g, 'THE ROBOT WE PICTURE', E.W * 0.75, E.H * 0.3, ease.out(prog(t, 0.4, 0.8)));
} });

// s008 — "but the real ones look nothing like that."
registerShot('s008', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), M = mood('void'), ui = S().ui;
  const out = ease.inOut(prog(t, 0.1, 0.9));
  g.save(); g.globalAlpha = 1 - out * 0.75; tinCan(g, lerp(E.W * 0.5, E.W * 0.12, out), E.H * 0.86, lerp(1.25, 0.7, out), 0, c); g.restore();
  if (t > 0.1) { const a = ease.out(prog(t, 0.1, 0.4)), x = lerp(E.W * 0.5, E.W * 0.12, out), y = E.H * lerp(0.6, 0.72, out), r = lerp(260, 150, out); seg(g, [[x - r, y - r], [x + r, y + r]], 14, alpha(ui.accent, a)); seg(g, [[x + r, y - r], [x - r, y + r]], 14, alpha(ui.accent, a)); }
  const GY = E.H * 0.82, items = [
    (g, k) => deliveryBot(g, E.W * 0.34, GY, 0.9 * k, t, M, { roll: t * 4 }),
    (g, k) => floorBot(g, E.W * 0.5, GY, 1.0 * k, t, M),
    (g, k) => robotArm(g, E.W * 0.66, GY, 0.85 * k, [-1.6, 0.8, 0.7], t, M, { tool: 'suction' }),
    (g, k) => tractor(g, E.W * 0.86, GY, 0.55 * k, t, M, { boom: false }),
  ];
  items.forEach((fn, i) => { const k = ease.outBack(prog(t, 0.9 + i * 0.35, 1.3 + i * 0.35)); if (k > 0.01) fn(g, k); });
  tag(g, 'THE REAL ONES', E.W * 0.6, E.H * 0.25, ease.out(prog(t, 1.0, 1.4)));
} });

// s009 — "They're quiet and specialized, and they're spreading fast."
const LAND = (u, v) => { const blobs = [[0.2, 0.32, 0.13, 0.16], [0.27, 0.66, 0.07, 0.17], [0.5, 0.3, 0.08, 0.1], [0.53, 0.58, 0.08, 0.2], [0.72, 0.35, 0.16, 0.16], [0.83, 0.72, 0.06, 0.07]]; return blobs.some(([x, y, rx, ry]) => ((u - x) / rx) ** 2 + ((v - y) / ry) ** 2 < 1); };
registerShot('s009', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), gold = S().ui.gold, cam = push(t, info.dur, 1, 1.06, 0, 20);
  const tq = wt(info, 'quiet', 0.3), ts = wt(info, 'specialized', 1.2), tf = wt(info, 'spreading', 2.6), grow = ease.inOut(prog(t, tf - 0.4, info.dur));
  layer(g, cam, 1, (g) => {
    const x0 = E.W * 0.08, y0 = E.H * 0.12, w = E.W * 0.84, h = E.H * 0.72, r = rng(9);
    for (let i = 0; i < 64; i++) for (let j = 0; j < 30; j++) { const u = i / 64, v = j / 30; if (!LAND(u, v)) continue; const x = x0 + u * w, y = y0 + v * h, on = r() < 0.05 + 0.6 * grow;
      circle(g, x, y, on ? 4.5 : 2.5, on ? gold : alpha(c, 0.35)); if (on && r() < 0.3) glow(g, x, y, 22, gold, 0.4); }
  });
  tag(g, 'QUIET', E.W * 0.3, E.H * 0.88, ease.out(prog(t, tq, tq + 0.3)), { color: S().ui.cream });
  tag(g, 'SPECIALIZED', E.W * 0.5, E.H * 0.88, ease.out(prog(t, ts, ts + 0.3)), { color: S().ui.cream });
  tag(g, 'SPREADING FAST', E.W * 0.73, E.H * 0.88, ease.out(prog(t, tf, tf + 0.3)));
} });

// s010 — "So let's count down seven jobs machines already do every single day."
registerShot('s010', { draw(g, t, info) {
  const M = mood('void'); backdrop(g, M.sky); const ui = S().ui, ts = wt(info, 'seven', 1.0);
  FX.dust(g, t, { count: 40, color: '#cfe0ff', a: 0.25 });
  const spin = t < ts, n = spin ? 1 + Math.floor((t * 14) % 7) : 7, pop = spin ? 1 : ease.outBack(prog(t, ts, ts + 0.4));
  g.save(); g.translate(E.W / 2, E.H * 0.42); g.scale(0.8 + 0.2 * pop + 0.01 * t, 0.8 + 0.2 * pop + 0.01 * t);
  glow(g, 0, 0, 380, ui.gold, spin ? 0.2 : 0.35); text(g, String(n), 0, 0, { size: 360, color: spin ? alpha(ui.gold, 0.55) : ui.gold, glow: 40, glowColor: alpha(ui.gold, 0.8) }); g.restore();
  const tj = wt(info, 'jobs', ts + 0.4); text(g, 'JOBS', E.W / 2, E.H * 0.42 + 230, { size: 70, color: ui.cream, glow: 20, glowColor: 'rgba(255,140,60,.6)', spacing: 10, alpha: ease.out(prog(t, tj, tj + 0.3)) });
  for (let i = 0; i < 7; i++) { const on = t > tj + 0.4 + i * 0.25; circle(g, E.W / 2 + (i - 3) * 70, E.H * 0.86, on ? 12 : 8, on ? ui.gold : alpha(ui.cream, 0.25)); if (on) glow(g, E.W / 2 + (i - 3) * 70, E.H * 0.86, 40, ui.gold, 0.4); }
} });

// s011 — "Then the strangest thing of all: the "easy" job they still can't do."
registerShot('s011', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.05, 1.15, 0, -20);
  const { GY, CX, M } = bedroom(g, t, cam);
  layer(g, cam, 1, (g) => { const x = CX - 60; humanoid(g, x, GY, 1.5, t, M, { arm: 0.6 + Math.sin(t * 3) * 0.2 }); towel(g, x + 40, GY - 330, 150, 110, t, 1.6, mix('#f29ac0', M.wall, 0.3)); });
  veil(g, '#05060c', 0.55);
  const te = wt(info, 'easy', 2.6), ui = S().ui;
  text(g, '?', CX + V(380, 220), E.H * 0.42, { size: 320, color: ui.gold, glow: 40, glowColor: alpha(ui.gold, 0.7), alpha: ease.out(prog(t, 0.6, 1.2)) * (0.85 + 0.15 * Math.sin(t * 4)) });
  tag(g, '"EASY"?', CX - V(420, 200), E.H * 0.25, ease.out(prog(t, te, te + 0.3)));
} });
