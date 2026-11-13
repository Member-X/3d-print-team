// shots/03_jobs_3_to_1.js — #3 warehouses (s033–s036), #2 surgery (s037–s043), #1 reading scans (s044–s050).
import { E, V, S, registerShot, mood, layer, blurLayer, veil, backdrop, ease, prog, key, clamp, lerp, rng, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, FONTS, linGrad } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { warehouse, orRoom, reading, ground } from '../sets/places.js';
import { floorBot, shelf, robotArm, reach, scanImage, EYE, paint } from '../robots.js';
import { WORKER, DOC } from '../cast.js';
import { push, rimOf, wt, tag, chapter } from '../kit.js';

// ---------------- #3 WAREHOUSES ----------------
registerShot('s033', { draw(g, t, info) { chapter(g, t, info, 3, 'WAREHOUSES', (g, t, cam) => warehouse(g, t, cam)); } });

registerShot('s034', { kind: '3d',
  init(T) {
    const M = mood('interiorCool'), st = T.stage({ mood: 'interiorCool', fov: 40, fog: [14, 55], keyPos: [4, 14, 6], keyIntensity: 2.2, ambient: 1.3 });
    st.add(T.ground(120, 120, M.floor, T.tiles(M.floor, 12, [20, 20])));
    const box = ['#b5835a', '#8a6a4a', '#c99a6a', '#6f8aa8'], pods = [];
    for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { if (j % 3 === 0) continue; const g0 = new T.THREE.Group(); g0.add(T.box(1.1, 2.2, 1.1, mix(M.wall, '#000', 0.2), 0, 1.3, 0)); for (let k = 0; k < 4; k++) g0.add(T.box(1.12, 0.32, 1.12, mix(box[(i * 7 + j * 3 + k) & 3], M.wall, 0.35), 0, 0.5 + k * 0.5, 0)); g0.position.set(i * 1.8, 0, j * 1.8); st.add(g0); pods.push(g0); }
    const bots = []; for (let k = 0; k < 14; k++) { const b = T.box(0.8, 0.25, 0.8, '#e8833a', 0, 0.13, 0); b.add(T.sphere(0.05, T.basic(EYE), 0.42, 0.05, 0)); st.add(b); bots.push(b); }
    for (let i = -3; i <= 3; i++) { const sk = T.windowPane(3, 1.4, { glowColor: M.practical, cols: 3, rows: 1, power: 0.9 }); sk.rotation.x = Math.PI / 2; sk.position.set(i * 6, 9, 0); st.add(sk); const sh = T.shaft(2.6, 9, M.key, 0.05); sh.position.set(i * 6, 4.5, 0); st.add(sh); }
    return { stage: st, bots };
  },
  draw(s, t, info, T) {
    s.bots.forEach((b, k) => { const lane = (k % 7 - 3) * 5.4, dir = k % 2 ? 1 : -1, p = ((t * 1.6 + k * 2.7) % 22) - 11; if (k < 7) b.position.set(p * dir, 0, lane); else b.position.set(lane, 0, p * dir); });
    T.dolly(s.stage.camera, t, [[0, { pos: [-9, 11, 14], look: [0, 0, 0] }], [info.dur, { pos: [-3, 8, 10], look: [1, 0, -1] }]]);
  },
  overlay(g, t, info) {
    const tm = wt(info, 'million', 2.4), v = Math.round(1000000 * ease.out(prog(t, 0.4, tm + 0.3)));
    UI.readout(g, { label: 'ROBOTS', value: v.toLocaleString('en-US') + (t > tm + 0.3 ? '+' : ''), x: E.W / 2, y: E.H * 0.16, align: 'center', size: 84, a: ease.out(prog(t, 0.2, 0.6)) });
    const ta = wt(info, 'Amazon', 0.2); tag(g, 'AMAZON SAYS', E.W / 2, E.H * 0.82, ease.out(prog(t, ta, ta + 0.3)), { color: S().ui.cream });
  } });

const station = (g, x, GY, M) => { rr(g, x - 120, GY - 130, 240, 20, 6); g.fillStyle = shade(M.wall, -0.5); g.fill(); g.fillRect(x - 110, GY - 110, 14, 110); g.fillRect(x + 96, GY - 110, 14, 110); };
function packer(g, t, x, GY, M, fast) {
  const k = fast ? (t * 3) % 1 : 0; const pose = fast ? posesAt(k, [[0, POSES.holdFront], [0.5, POSES.reach]], 0.25) : POSES.holdFront;
  drawFigure(g, { x, y: GY, s: 1.5, facing: -1, outfit: WORKER, pose: breathe(pose, t), expr: 'happy', rim: rimOf(M, [-0.3, -1]) });
}
registerShot('s035', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.0, 1.06, -40, 40);
  const { GY, CX, M } = warehouse(g, t, cam);
  const tl = wt(info, 'lift', 0.5), tc = wt(info, 'carry', 1.6), lift = ease.inOut(prog(t, tl, tl + 0.6)), go = ease.inOut(prog(t, tc, info.dur));
  layer(g, cam, 1, (g) => {
    station(g, CX + 560, GY, M); packer(g, t, CX + 720, GY, M, false);
    const sx = lerp(CX - 320, CX + 300, go), bx = t < tl ? lerp(CX - 800, sx, ease.out(prog(t, 0, tl))) : sx;
    shelf(g, sx, GY - 30 * lift - 0.0, 1.2, M, { seed: 3 }); floorBot(g, bx, GY, 1.2, t, M, { lift });
  });
  tag(g, 'LIFTS THE WHOLE SHELF', E.W * 0.3, E.H * 0.16, ease.out(prog(t, tl + 0.2, tl + 0.5)));
  FX.dust(g, t, { count: 40, color: '#cfe0ff', a: 0.3 });
} });
registerShot('s036', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.35, 1.42, 280, 300, 120, 130);
  const { GY, CX, M } = warehouse(g, t, cam);
  layer(g, cam, 1, (g) => { shelf(g, CX + 230, GY - 30, 1.2, M, { seed: 3 }); floorBot(g, CX + 230, GY, 1.2, t, M, { lift: 1 }); station(g, CX + 560, GY, M); packer(g, t, CX + 720, GY, M, true);
    const n = Math.floor(t * 3); for (let i = 0; i < Math.min(n, 6); i++) { rr(g, CX + 480 + (i % 3) * 56, GY - 180 - Math.floor(i / 3) * 46, 50, 42, 4); g.fillStyle = mix('#c99a6a', M.wall, 0.25); g.fill(); } });
  const tw = wt(info, 'walk', 0.5), tp = wt(info, 'pack', 1.6);
  tag(g, 'WALK LESS', E.W * 0.28, E.H * 0.2, ease.out(prog(t, tw, tw + 0.3)), { color: S().ui.cream }); tag(g, 'PACK MORE', E.W * 0.28, E.H * 0.33, ease.out(prog(t, tp, tp + 0.3)));
} });

// ---------------- #2 SURGERY ----------------
registerShot('s037', { draw(g, t, info) { chapter(g, t, info, 2, 'SURGERY', (g, t, cam) => orRoom(g, t, cam)); } });
function drape(g, CX, GY, M) { g.fillStyle = mix('#5fa8c8', M.wall, 0.4); g.beginPath(); g.moveTo(CX - 270, GY - 200); g.quadraticCurveTo(CX - 120, GY - 290, CX + 40, GY - 250); g.quadraticCurveTo(CX + 170, GY - 220, CX + 270, GY - 200); g.closePath(); g.fill(); }
function surgArm(g, t, CX, GY, M, s = 1.2, wig = 1) { const tx = CX - 20 + Math.sin(t * 2) * 30 * wig, ty = GY - 270 + Math.abs(Math.sin(t * 4)) * 14 * wig, bx = CX + 470, by = GY - 520;
  const a = reach((tx - bx) / s, (ty - 60 - by) / s, 150, 130, false, Math.PI * 0.6); return robotArm(g, bx, by, s, a, t, M, { hang: true, tool: 'needle' }); }
registerShot('s038', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.0, 1.07, 30, -10);
  const { GY, CX, M } = orRoom(g, t, cam);
  layer(g, cam, 1, (g) => { drape(g, CX, GY, M); g.fillStyle = shade(M.wall, -0.7); g.fillRect(CX + 420, -E.H, 100, GY - 520 + E.H); surgArm(g, t, CX, GY, M); });
  const ty = wt(info, '2022', 0.3), ts = wt(info, 'STAR', 1.6);
  UI.readout(g, { label: 'YEAR', value: '2022', x: V(140, 90), y: E.H * 0.16, a: ease.out(prog(t, ty, ty + 0.3)) });
  tag(g, 'STAR', E.W * 0.75, E.H * 0.2, ease.out(prog(t, ts, ts + 0.3)));
  FX.dust(g, t, { count: 30, color: '#e8f4ff', a: 0.25 });
} });
function tissue(g, x0, x1, y, h, t, M) { g.fillStyle = linGrad(g, 0, y - h, 0, y + h, [mix('#f2a0a8', M.wall, 0.15), mix('#c86a78', M.wall, 0.2)]); rr(g, x0, y - h, x1 - x0, h * 2, h); g.fill(); g.fillStyle = alpha('#ffffff', 0.25); rr(g, x0 + 20, y - h + 10, x1 - x0 - 40, 10, 5); g.fill(); seg(g, [[(x0 + x1) / 2 - 2, y - h + 6], [(x0 + x1) / 2 + 2, y + h - 6]], 4, alpha('#8a3a48', 0.6)); }
function stitches(g, x0, n, gap, y, h, jitter = 0, col = '#eaf6ff') { const r = rng(4); for (let i = 0; i < n; i++) { const x = x0 + i * gap + (jitter ? (r() - 0.5) * jitter : 0), dy = jitter ? (r() - 0.5) * jitter * 0.4 : 0; seg(g, [[x - 10, y - h * 0.5 + dy], [x + 10, y + h * 0.5 - dy]], 5, col); } }
registerShot('s039', { draw(g, t, info) {
  blurLayer(g, 14, (g) => orRoom(g, t, { z: 1.8, y: -120 })); veil(g, '#05080e', 0.4);
  const M = mood('interiorCool'), y = E.H * 0.6, n = Math.min(8, Math.floor(t / info.dur * 10)), x0 = E.W * 0.28;
  layer(g, { z: 1 + 0.04 * t }, 1, (g) => {
    tissue(g, E.W * 0.12, E.W * 0.88, y, 70, t, M); stitches(g, x0, n, 120, y, 120);
    const nx = x0 + n * 120, ph = (t * 2.5) % 1; g.strokeStyle = '#eaf6ff'; g.lineWidth = 4; g.beginPath(); g.arc(nx, y, 60, Math.PI + ph * Math.PI, Math.PI + ph * Math.PI + 1.2); g.stroke();
    robotArm(g, nx + 360, y - 520, 1.3, reach(-260 / 1.3, 300 / 1.3, 150, 130, false, Math.PI * 0.75), t, M, { hang: true, tool: 'needle', base: false });
  });
  const tp = wt(info, 'pig', 1.6); UI.callout(g, t, { at: [E.W * 0.2, y + 40], to: [E.W * 0.12, y + 240], str: 'PIG TISSUE', start: tp });
} });
registerShot('s040', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), gold = S().ui.gold, cam = push(t, info.dur, 1, 1.05);
  const tc = wt(info, 'camera', 0.6), tp = wt(info, 'plan', 1.4);
  layer(g, cam, 1, (g) => {
    const cx = E.W * 0.2, cy = E.H * 0.32; g.strokeStyle = c; g.lineWidth = 5; g.strokeRect(cx - 70, cy - 45, 140, 90); ring(g, cx + 10, cy, 28, 5, c); g.strokeRect(cx - 50, cy - 62, 40, 17);
    if (t > tc) { const a = ease.out(prog(t, tc, tc + 0.4)); g.save(); g.globalCompositeOperation = 'lighter'; poly(g, [[cx + 40, cy + 20], [E.W * 0.45, E.H * 0.62], [E.W * 0.9, E.H * 0.62]], alpha(c, 0.12 * a)); g.restore(); }
    g.strokeStyle = c; g.lineWidth = 4; rr(g, E.W * 0.38, E.H * 0.6, E.W * 0.52, 110, 55); g.stroke();
    for (let i = 0; i < 8; i++) { const x = E.W * 0.43 + i * 112, y = E.H * 0.6 + 55, on = t > tp + i * 0.18; if (!on) continue; circle(g, x, y, 8, gold); glow(g, x, y, 30, gold, 0.4); if (i) { g.setLineDash([6, 8]); seg(g, [[x - 112, y], [x, y]], 2, alpha(gold, 0.7)); g.setLineDash([]); } }
  });
  tag(g, 'PLANS ITS OWN MOVES', E.W * 0.62, E.H * 0.24, ease.out(prog(t, tp, tp + 0.3)));
} });
registerShot('s041', { draw(g, t, info) {
  const M = mood('interiorCool'), cam = { z: 1.0 + 0.03 * t, r: -0.02 + 0.008 * t };
  blurLayer(g, 12, (g) => orRoom(g, 0, { z: 1.7, y: -160 })); veil(g, '#05080e', 0.35);
  layer(g, cam, 1, (g) => { FX.drops(g, t, { count: 50, color: '#d8e4ff', rMax: 9, drift: 3 }); robotArm(g, E.W * 0.78, -60, 2.0, [2.1, 0.5, 0.4], 0, M, { hang: true, tool: 'needle' }); FX.rings(g, E.W * 0.47, E.H * 0.62, t, { count: 3, r0: 80, r1: 420, speed: 0.35, color: '#e8f0ff', a: 0.3 }); });
  g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(80,120,255,.35)'; g.fillRect(0, 0, E.W, E.H); g.restore();
  UI.badge(g, { str: 'FIRST', a: ease.out(prog(t, 0.3, 0.8)), size: 56 });
  const tk = wt(info, 'keyhole', 2.0), to = wt(info, 'own', 3.6);
  tag(g, 'KEYHOLE SURGERY', E.W * 0.28, E.H * 0.75, ease.out(prog(t, tk, tk + 0.3)), { color: S().ui.cream }); tag(g, 'ON ITS OWN', E.W * 0.28, E.H * 0.87, ease.out(prog(t, to, to + 0.3)));
} });
registerShot('s042', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.25, 1.3, -260, -240, 60, 70);
  const { GY, CX, M } = orRoom(g, t, cam);
  layer(g, cam, 1, (g) => drawFigure(g, { x: CX - 420, y: GY, s: 1.7, facing: 1, outfit: DOC, pose: breathe(POSES.holdFront, t), prop: 'paper', expr: 'thinking', rim: rimOf(M, [0.7, -0.7]), blink: (t % 3.4) > 3.3 }));
  const te = wt(info, 'experiment', 0.6), tr = wt(info, 'routine', 2.4);
  tag(g, 'EXPERIMENT', E.W * 0.62, E.H * 0.3, ease.out(prog(t, te, te + 0.3)));
  tag(g, 'NOT HOSPITAL ROUTINE', E.W * 0.62, E.H * 0.44, ease.out(prog(t, tr, tr + 0.3)), { color: S().ui.accent });
} });
registerShot('s043', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), gold = S().ui.gold, cream = S().ui.cream, M = mood('void');
  const te = wt(info, 'even', 1.8);
  for (const [row, label, jit, col] of [[0, 'ROBOT', 0, gold], [1, 'MANY HUMAN SURGEONS', 46, cream]]) {
    const y = E.H * (0.36 + row * 0.3), n = Math.min(9, Math.floor(prog(t, 0.2 + row * 0.4, 2.2 + row * 0.4) * 9));
    text(g, label, E.W * 0.1, y - 110, { size: 36, color: col, font: FONTS.ui, weight: 900, align: 'left', spacing: 3 });
    g.strokeStyle = alpha(c, 0.8); g.lineWidth = 4; rr(g, E.W * 0.1, y - 50, E.W * 0.8, 100, 50); g.stroke(); stitches(g, E.W * 0.17, n, 150, y, 80, jit, col);
  }
  if (t > te) { tag(g, 'MORE EVEN', E.W * 0.78, E.H * 0.12, ease.out(prog(t, te, te + 0.3))); }
} });

// ---------------- #1 READING SCANS ----------------
registerShot('s044', { draw(g, t, info) { chapter(g, t, info, 1, 'READING SCANS', (g, t, cam) => reading(g, t, cam)); } });
function docAtDesk(g, t, CX, GY, M, pose = null, expr = 'thinking') { FX.chair(g, CX - 40, GY, 1.6, shade(M.wall, -0.7)); drawFigure(g, { x: CX - 10, y: GY, s: 1.6, facing: 1, outfit: DOC, pose: breathe(pose || { ...POSES.sit, eF: [24, -118], hF: [52, -128] }, t), expr, look: [0.4, -0.3], rim: rimOf({ rim: '#cfe0ff' }, [0.6, -0.8]), shadow: false, blink: (t % 3.6) > 3.5 }); }
registerShot('s045', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.0, 1.06, 20, -20);
  const { GY, CX, M } = reading(g, t, cam);
  layer(g, cam, 1, (g) => docAtDesk(g, t, CX - 120, GY, M));
  const tt = wt(info, 'trial', 0.6), tsw = wt(info, 'Sweden', 1.4);
  tag(g, 'LARGE TRIAL', E.W * 0.74, E.H * 0.16, ease.out(prog(t, tt, tt + 0.3)), { color: S().ui.cream }); tag(g, 'SWEDEN', E.W * 0.74, E.H * 0.29, ease.out(prog(t, tsw, tsw + 0.3)));
  FX.dust(g, t, { count: 25, color: '#cfe0ff', a: 0.2 });
} });
registerShot('s046', { draw(g, t, info) {
  const M = mood('night'); backdrop(g, [shade(M.dark, -0.5), M.dark]);
  const x = E.W * 0.22, y = E.H * 0.1, w = E.W * 0.56, h = E.H * 0.8, z = 1 + 0.04 * t;
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  rr(g, x - 16, y - 16, w + 32, h + 32, 14); g.fillStyle = '#0a0c12'; g.fill(); scanImage(g, x, y, w, h, t, { seed: 4, spot: t > 1.6 ? [0.32, 0.46] : null }); glow(g, E.W / 2, E.H / 2, E.W * 0.4, '#cfe0ff', 0.08);
  const sw = prog(t, 0.2, 1.6), sy = y + h * sw; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = linGrad(g, 0, sy - 60, 0, sy, ['rgba(127,227,255,0)', 'rgba(127,227,255,.4)']); g.fillRect(x, sy - 60, w, 60); g.restore();
  if (t > 1.6) { const a = ease.outBack(prog(t, 1.6, 2.0)), sx = x + w * 0.32, spy = y + h * 0.46; ring(g, sx, spy, 70 * a, 4, EYE); glow(g, sx, spy, 120, EYE, 0.3 * a); text(g, 'CHECK THIS', sx + 90, spy - 70, { size: 30, color: EYE, font: FONTS.ui, weight: 900, align: 'left', alpha: clamp(a) }); }
  g.restore();
  tag(g, 'AI-SUPPORTED SCREENING', E.W / 2, E.H * 0.06 + 20, ease.out(prog(t, 0.1, 0.4)));
} });
registerShot('s047', { draw(g, t, info) {
  const M = mood('night'); blurLayer(g, 14, (g) => reading(g, t, { z: 1.3 })); veil(g, '#05060c', 0.45);
  const t20 = wt(info, '20', 1.6);
  UI.dataCard(g, t, { title: 'SCREENING TRIAL · SWEDEN', subtitle: 'MORE CANCERS FOUND WITH AI HELP', from: 0, to: 20, decimals: 0, unit: '%', start: 0.3, dur: Math.max(0.6, t20 + 0.4 - 0.3), labels: [[1, 'ABOUT +20%']], shape: 1.4, total: info.dur });
} });
registerShot('s048', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), gold = S().ui.gold, cream = S().ui.cream;
  const th = wt(info, 'half', 1.8), x0 = E.W * 0.28, W = E.W * 0.6;
  text(g, 'SCANS TO READ', E.W / 2, E.H * 0.16, { size: 48, color: cream, font: FONTS.ui, weight: 900, spacing: 4 });
  for (const [i, label, v, col] of [[0, 'WITHOUT AI', 1, c], [1, 'WITH AI', 0.56, gold]]) {
    const y = E.H * (0.4 + i * 0.22), p = ease.out(prog(t, 0.3 + i * (th - 0.2), 1.0 + i * (th - 0.2) + 0.4));
    text(g, label, x0 - 40, y, { size: 38, color: col, font: FONTS.ui, weight: 900, align: 'right', spacing: 2 });
    rr(g, x0, y - 34, W, 68, 34); g.fillStyle = alpha(col, 0.1); g.fill(); rr(g, x0, y - 34, Math.max(68, W * v * p), 68, 34); g.fillStyle = col; g.fill();
    for (let k = 0; k < Math.floor(14 * v * p); k++) { rr(g, x0 + 20 + k * (W - 40) / 14, y - 22, (W - 40) / 14 - 10, 44, 6); g.fillStyle = alpha('#05070a', 0.35); g.fill(); }
  }
  tag(g, 'NEARLY HALF THE WORK', E.W * 0.6, E.H * 0.84, ease.out(prog(t, th + 0.2, th + 0.5)));
} });
function aiGhost(g, x, y, s, a, pose, t) { if (a <= 0) return; g.save(); g.globalAlpha *= a; glow(g, x, y - 120 * s, 200 * s, EYE, 0.25); UI.lineFigure(g, { x, y, s, pose, color: EYE, facing: -1 }); g.restore(); FX.sparkle(g, x + 20, y - 230 * s, 14 * a, EYE, a * (0.5 + 0.5 * Math.sin(t * 5))); }
registerShot('s049', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.15, 1.2, -60, -40, 60, 60);
  const { GY, CX, M } = reading(g, t, cam);
  const tr = wt(info, 'replace', 0.8), a = ease.out(prog(t, 0.2, 0.9));
  layer(g, cam, 1, (g) => { docAtDesk(g, t, CX - 160, GY, M, null, 'neutral'); aiGhost(g, CX + 230, GY, 1.5, a, POSES.relaxed, t); });
  tag(g, 'NOT A REPLACEMENT', E.W * 0.5, E.H * 0.12, ease.out(prog(t, tr, tr + 0.3)), { color: S().ui.accent });
} });
registerShot('s050', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.3, 1.36, 0, 10, 60, 50);
  const { GY, CX, M } = reading(g, t, cam, { monitors: [[0, 1]] });
  const tw = wt(info, 'with', 0.6);
  layer(g, cam, 1, (g) => {
    const pt = posesAt(t, [[0, POSES.stand], [0.3, POSES.point]]);
    drawFigure(g, { x: CX - 300, y: GY, s: 1.5, facing: 1, outfit: DOC, pose: breathe(pt, t), expr: t > tw ? 'happy' : 'smile', rim: rimOf({ rim: '#cfe0ff' }, [0.8, -0.6]) });
    aiGhost(g, CX + 300, GY, 1.5, 1, pt, t);
    const spot = [CX - 50, GY - 360]; if (t > tw) { const k = ease.outBack(prog(t, tw, tw + 0.4)); ring(g, spot[0], spot[1], 34 * k, 4, S().ui.gold); glow(g, spot[0], spot[1], 90, S().ui.gold, 0.35 * k); }
  });
  tag(g, 'DOCTOR + AI', E.W / 2, E.H * 0.12, ease.out(prog(t, tw, tw + 0.3)));
} });
