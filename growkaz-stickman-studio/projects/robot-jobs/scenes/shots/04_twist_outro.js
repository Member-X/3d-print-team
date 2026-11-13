// shots/04_twist_outro.js — the twist (s051–s057) and the outro (s058–s062).
import { E, V, S, registerShot, mood, layer, blurLayer, veil, backdrop, ease, prog, key, clamp, lerp, rng, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, FONTS, linGrad } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { bedroom, office, ground } from '../sets/places.js';
import { robotArm, reach, humanoid, deliveryBot, floorBot, mug, EYE } from '../robots.js';
import { YOU, WORKER, FARMER, DOC, KID, CAST } from '../cast.js';
import { push, rimOf, wt, tag } from '../kit.js';
import { towel } from './01_hook.js';

registerShot('s051', { draw(g, t, info) {
  const M = mood('void'); backdrop(g, M.sky); FX.dust(g, t, { count: 50, color: '#cfe0ff', a: 0.3 });
  glow(g, E.W / 2, E.H / 2, E.W * 0.4, S().ui.gold, 0.08 + 0.04 * Math.sin(t * 3));
  UI.bigLine(g, t, { str: "SO HERE'S THE TWIST", dur: info.dur + 0.3, y: E.H / 2, size: 110 });
} });

function knight(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); poly(g, [[-30, 40], [30, 40], [24, 10], [18, -20], [26, -36], [6, -60], [-14, -56], [-34, -30], [-28, -18], [-10, -26], [-20, 10]], col); circle(g, 4, -40, 4, '#05070a'); rr(g, -38, 40, 76, 14, 5); g.fillStyle = col; g.fill(); g.restore(); }
registerShot('s052', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), gold = S().ui.gold, cream = S().ui.cream;
  const T3 = ['math', 'chess', 'patterns'].map((w, i) => wt(info, w, 1.4 + i * 0.9));
  text(g, 'THINGS WE THINK ARE HARD', E.W / 2, E.H * 0.16, { size: 52, color: cream, font: FONTS.ui, weight: 900, spacing: 4, alpha: ease.out(prog(t, 0.1, 0.5)) });
  const xs = [E.W * 0.22, E.W * 0.5, E.W * 0.78], y = E.H * 0.5, labels = ['MATH', 'CHESS', 'PATTERNS'];
  xs.forEach((x, i) => { const k = ease.outBack(prog(t, T3[i], T3[i] + 0.35)); if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); ring(g, 0, 0, 130, 5, gold); glow(g, 0, 0, 200, gold, 0.18);
    if (i === 0) { text(g, '∫ x² dx', 0, -10, { size: 64, color: gold, font: FONTS.serif, weight: 900, italic: true }); text(g, '= x³/3', 0, 54, { size: 40, color: alpha(gold, 0.8), font: FONTS.serif, weight: 900, italic: true }); }
    if (i === 1) knight(g, 0, -6, 1.3, gold);
    if (i === 2) { const r = rng(3); for (let k2 = 0; k2 < 26; k2++) circle(g, (r() - 0.5) * 160, (r() - 0.5) * 160, 5, alpha(gold, 0.4 + r() * 0.6)); ring(g, 20, -10, 32, 4, EYE); }
    g.restore(); text(g, labels[i], x, y + 190, { size: 40, color: gold, font: FONTS.ui, weight: 900, spacing: 4, alpha: clamp(k) }); });
} });

registerShot('s053', { draw(g, t, info) {
  const M = mood('void'); backdrop(g, M.sky); const cam = push(t, info.dur, 1, 1.06);
  const te = wt(info, 'easy', 1.0), mv = ease.inOut(prog(t, 0.2, 1.1));
  layer(g, cam, 1, (g) => {
    const bx = E.W / 2 - 360, by = E.H * 0.2, sq = 90;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? shade(M.wall, 0.25) : shade(M.wall, 0.6); g.fillRect(bx + i * sq, by + j * sq, sq, sq); }
    const p0 = [bx + 1.5 * sq, by + 6.5 * sq], p1 = [bx + 2.5 * sq, by + 4.5 * sq], px = lerp(p0[0], p1[0], mv), py = lerp(p0[1], p1[1], mv) - Math.sin(mv * Math.PI) * 60;
    knight(g, bx + 5.5 * sq, by + 1.5 * sq, 0.8, '#1a1622'); knight(g, bx + 4.5 * sq, by + 0.5 * sq, 0.8, '#1a1622'); knight(g, px, py, 0.8, '#eaf6ff');
    const ax = bx + 5 * sq, ay = 140, sc = 2.4, a = reach((px - ax) / sc, (py - 95 * sc - ay) / sc, 150, 130, true, Math.PI / 2); robotArm(g, ax, ay, sc, a, t, M, { hang: true, tool: 'claw', open: 0.1 });
    if (t > 1.1) FX.rings(g, p1[0], p1[1], t - 1.1, { count: 2, r0: 20, r1: 140, color: S().ui.gold, a: 0.6 * (1 - prog(t, 1.1, 2.2)) });
  });
  tag(g, 'EASY FOR MACHINES', E.W * 0.22, E.H * 0.5, ease.out(prog(t, te, te + 0.3)));
} });

registerShot('s054', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.15, 1.22, -120, -100, 80, 80);
  const { GY, CX, M } = bedroom(g, t, cam);
  const tf = wt(info, 'folding', 1.6), fold = ease.inOut(prog(t, tf, tf + 1.2));
  layer(g, cam, 1, (g) => {
    const x = CX - 280; drawFigure(g, { x, y: GY, s: 1.7, facing: 1, outfit: KID, pose: breathe(POSES.holdFront, t), expr: t > tf + 1.2 ? 'joy' : 'happy', look: [0.5, 0.5], rim: rimOf(M, [-0.8, -0.4]) });
    const tw = lerp(220, 110, fold), th = lerp(150, 60, fold); towel(g, x + 60, GY - 150 - th / 2 + 10, tw, th, t, 0.3 * (1 - fold), mix('#f29ac0', M.wall, 0.15));
  });
  const tt = wt(info, 'toddler', 0.5); tag(g, 'A TODDLER CAN DO IT', E.W * 0.68, E.H * 0.18, ease.out(prog(t, tt, tt + 0.3)), { color: S().ui.cream });
} });
registerShot('s055', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.05, 1.1, 0, 30);
  const { GY, CX, M } = bedroom(g, t, cam, { toysX: E.W / 2 - 40 });
  const trip = 0.9, x = lerp(CX - 600, CX - 120, prog(t, 0, trip)) + (t > trip ? ease.out(prog(t, trip, trip + 0.6)) * 120 : 0), rot = t > trip ? ease.in(prog(t, trip, trip + 0.6)) * 1.2 : 0;
  layer(g, cam, 1, (g) => humanoid(g, x, GY + 20, 1.2, t, M, { walk: t < trip, rot, arm: t > trip ? 0.9 : 0.2 }));
  if (t > trip) { FX.rings(g, E.W / 2 - 20, GY, t - trip, { count: 2, r0: 20, r1: 120, color: '#ffffff', a: 0.5 * (1 - prog(t, trip, trip + 0.8)) }); }
  tag(g, 'A MESSY ROOM', E.W * 0.7, E.H * 0.16, ease.out(prog(t, 0.1, 0.4)), { color: S().ui.cream });
} });
registerShot('s056', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.25, 1.3, 40, 60, 120, 120);
  const { GY, CX, M } = bedroom(g, t, cam, { toysX: E.W / 2 - 200 });
  layer(g, cam, 1, (g) => {
    humanoid(g, CX + 40, GY + 30, 1.2, t, M, { rot: -1.45, arm: 0.6 + Math.sin(t * 5) * 0.2, dizzy: true }); towel(g, CX - 90, GY - 90, 200, 80, t, 1.2, mix('#f29ac0', M.wall, 0.15));
    drawFigure(g, { x: CX + 480, y: GY, s: 1.5, facing: -1, outfit: KID, pose: breathe(POSES.handsOnHead, t), expr: 'joy', rim: rimOf(M, [-0.8, -0.4]) });
    for (let i = 0; i < 3; i++) { const a = t * 3 + i * 2.09; circle(g, CX - 140 + Math.cos(a) * 40, GY - 140 + Math.sin(a) * 12, 6, S().ui.gold); }
  });
  const th = wt(info, 'hard', 1.4); tag(g, 'STILL INCREDIBLY HARD', E.W * 0.4, E.H * 0.14, ease.out(prog(t, th, th + 0.3)), { color: S().ui.accent });
} });
registerShot('s057', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), gold = S().ui.gold, cream = S().ui.cream, acc = S().ui.accent;
  const tm = wt(info, "Moravec's", 2.0);
  text(g, "MORAVEC'S PARADOX", E.W / 2, E.H * 0.14, { size: 92, color: gold, glow: 30, glowColor: alpha(gold, 0.7), spacing: 3, alpha: ease.out(prog(t, tm, tm + 0.4)) });
  const a = ease.out(prog(t, 0.2, 0.7)), b = ease.out(prog(t, 1.0, 1.5)), sw = ease.inOut(prog(t, 2.0, 3.0));
  const L = E.W * 0.27, R = E.W * 0.73;
  text(g, 'FOR HUMANS', L, E.H * 0.32, { size: 36, color: cream, font: FONTS.ui, weight: 900, spacing: 4, alpha: a }); text(g, 'FOR ROBOTS', R, E.H * 0.32, { size: 36, color: cream, font: FONTS.ui, weight: 900, spacing: 4, alpha: a });
  const rows = [['MATH · CHESS', 'HARD', 'EASY'], ['TOWELS · WALKING', 'EASY', 'HARD']];
  rows.forEach(([item, h, r], i) => { const y = E.H * (0.5 + i * 0.22); text(g, item, E.W / 2, y - 60, { size: 34, color: alpha(cream, 0.8), font: FONTS.ui, weight: 900, spacing: 2, alpha: b });
    tag(g, h, L, y + 10, b, { color: h === 'HARD' ? acc : gold, size: 44 }); tag(g, r, R, y + 10, b * sw, { color: r === 'HARD' ? acc : gold, size: 44 });
    if (sw > 0) { g.setLineDash([10, 10]); seg(g, [[L + 120, y + 10], [lerp(L + 120, R - 120, sw), y + 10]], 3, alpha(c, 0.7)); g.setLineDash([]); } });
} });

// ---------------- OUTRO ----------------
function notes(g, x, y, gone, M) { const cols = ['#f2c21a', '#f29ac0', '#7fe3ff', '#5fd39a', '#f2c21a', '#f29ac0']; cols.forEach((c, i) => { if (i < gone) return; rr(g, x + (i % 3) * 64, y + Math.floor(i / 3) * 64, 54, 54, 4); g.fillStyle = mix(c, M.wall, 0.25); g.fill(); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + (i % 3) * 64 + 10, y + Math.floor(i / 3) * 64 + 16, 30, 4); }); }
function deskArm(g, t, x, GY, M, target, open = 0.3) { const a = reach((target[0] - x) / 0.8, (target[1] - (GY - 170 - 40)) / 0.8, 150, 130, true, 0.2); return robotArm(g, x, GY - 170, 0.8, a, t, M, { tool: 'claw', open }); }
registerShot('s058', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.0, 1.07, 30, -20);
  const { GY, CX, M } = office(g, t, cam);
  const tk = ease.inOut(prog(t, 1.0, 2.2));
  layer(g, cam, 1, (g) => {
    FX.chair(g, CX - 160, GY, 1.6, shade(M.wall, -0.7)); drawFigure(g, { x: CX - 130, y: GY, s: 1.6, facing: 1, outfit: YOU, pose: breathe({ ...POSES.sit, eF: [26, -116], hF: [56, -124] }, t), expr: 'neutral', look: [0.6, -0.2], rim: rimOf(M, [0.6, -0.8]), shadow: false });
    notes(g, CX + 210, GY - 560, t > 2.2 ? 1 : 0, M);
    const tgt = [lerp(CX + 240, CX + 330, tk), lerp(GY - 530, GY - 230, tk)]; const tip = deskArm(g, t, CX + 300, GY, M, t < 1.0 ? [CX + 330, GY - 380] : tgt, t > 1.0 ? 0.1 : 0.5);
    if (t > 1.0) { rr(g, tip[0] - 20, tip[1] - 6, 48, 48, 4); g.fillStyle = mix('#f2c21a', M.wall, 0.25); g.fill(); }
  });
  const to = wt(info, 'overnight', 2.4); tag(g, 'NOT OVERNIGHT', E.W * 0.26, E.H * 0.16, ease.out(prog(t, to, to + 0.3)), { color: S().ui.cream });
} });
registerShot('s059', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), gold = S().ui.gold, cream = S().ui.cream;
  const items = ['DELIVER', 'FRY', 'SORT', 'SPRAY', 'CARRY', 'STITCH', 'SCAN'], tt = wt(info, 'tasks', 1.0);
  text(g, 'TASKS, ONE AT A TIME', E.W / 2, E.H * 0.12, { size: 54, color: cream, font: FONTS.ui, weight: 900, spacing: 4, alpha: ease.out(prog(t, tt, tt + 0.3)) });
  items.forEach((it, i) => { const y = E.H * 0.24 + i * 102, done = t > 0.5 + i * 0.42, k = ease.outBack(prog(t, 0.5 + i * 0.42, 0.8 + i * 0.42));
    rr(g, E.W * 0.36, y - 34, 68, 68, 12); g.strokeStyle = done ? gold : alpha(c, 0.6); g.lineWidth = 5; g.stroke();
    if (done) seg(g, [[E.W * 0.36 + 14, y], [E.W * 0.36 + 30 * k, y + 18 * k], [E.W * 0.36 + 56 * k, y - 22 * k]], 8, gold);
    text(g, it, E.W * 0.36 + 110, y, { size: 46, color: done ? gold : alpha(cream, 0.6), font: FONTS.ui, weight: 900, align: 'left', spacing: 3 }); });
} });
registerShot('s060', { draw(g, t, info) {
  blurLayer(g, 14, (g) => office(g, t, { z: 1.5, x: 200, y: -120 })); veil(g, '#05060c', 0.35);
  const M = mood('dusk'), r = V(300, 330) * (1 + 0.03 * t), tj = wt(info, 'job', 2.6);
  bigFace(g, E.W * 0.42, E.H * 0.62, r, { outfit: YOU, expr: t < tj ? 'thinking' : 'worried', look: [t > 1.2 ? 0.9 : 0.1, -0.1], rimColor: M.rim, rimSide: 1, blink: (t % 2.9) > 2.8 });
  blurLayer(g, 5, (g) => robotArm(g, E.W * 0.95, E.H + 40, 1.8, [-2.2, 0.6 + Math.sin(t) * 0.15, 0.5], t, M, { tool: 'claw' }));
  tag(g, 'WHICH PART IS NEXT?', E.W * 0.74, E.H * 0.18, ease.out(prog(t, tj, tj + 0.3)));
} });
registerShot('s061', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.2, 1.26, 60, 80, 60, 60);
  const { GY, CX, M } = office(g, t, cam);
  const th = wt(info, 'hand', 1.4), give = ease.inOut(prog(t, th - 0.4, th + 0.3)), drop = th + 0.9, fall = Math.max(0, t - drop);
  layer(g, cam, 1, (g) => {
    const hand = [lerp(CX - 120, CX + 90, give), GY - 250];
    drawFigure(g, { x: CX - 260, y: GY, s: 1.5, facing: 1, outfit: YOU, pose: breathe(posesAt(t, [[0, POSES.stand], [th - 0.4, POSES.reach]]), t), expr: t > drop + 0.3 ? 'shocked' : 'smile', rim: rimOf(M, [0.6, -0.8]) });
    const held = t < drop, tip = deskArm(g, t, CX + 330, GY, M, held && t > th ? [CX + 110, GY - 260] : [CX + 140, GY - 360], held && t > th ? 0.1 : 0.7);
    if (t < th) mug(g, hand[0] + 20, hand[1] + 30, 1.5); else if (held) mug(g, tip[0], tip[1] + 30, 1.5, Math.sin(t * 20) * 0.2);
    else { const my = Math.min(GY - 160, tip[1] + 30 + 0.5 * 2600 * fall * fall); if (my < GY - 160) mug(g, tip[0] - fall * 60, my, 1.5, fall * 6); else { for (let i = 0; i < 6; i++) poly(g, [[tip[0] - 60 + i * 26, GY - 172], [tip[0] - 50 + i * 26, GY - 192 + (i % 2) * 8], [tip[0] - 40 + i * 26, GY - 172]], '#e8e2d6'); } }
    if (!held && t < drop + 1) FX.rings(g, tip[0], GY - 175, t - drop, { count: 2, r0: 10, r1: 120, color: '#ffffff', a: 0.5 });
  });
  const tc = wt(info, 'comments', 0.4); UI.bubble(g, E.W * 0.2, E.H * 0.18, { w: 140, h: 76 }); tag(g, 'TELL ME BELOW', E.W * 0.2, E.H * 0.31, ease.out(prog(t, tc, tc + 0.3)), { color: S().ui.cream });
} });
registerShot('s062', { draw(g, t, info) {
  const M = mood('dusk');
  UI.endScreen(g, t, { question: 'What would YOU hand to a robot?', cast: CAST, moodColors: [shade(M.dark, -0.3), M.dark, shade(M.wall, -0.2)], rim: M.rim });
  const k = ease.out(prog(t, 0.9, 1.5)), y0 = E.H - 170;
  g.save(); g.globalAlpha *= k; deliveryBot(g, E.W * 0.12, y0, 0.8, t, M, { roll: t * 3 }); floorBot(g, E.W * 0.88, y0, 0.9, t, M); g.restore();
} });
