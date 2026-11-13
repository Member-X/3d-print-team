// shots/02_jobs_7_to_4.js — #7 delivery (s012–s017), #6 frying (s018–s022), #5 recycling (s023–s027), #4 farming (s028–s032).
import { E, V, S, registerShot, mood, layer, blurLayer, veil, backdrop, ease, prog, key, clamp, lerp, rng, seg, circle, ring, rr, poly, glow, alpha, shade, mix, text, FONTS, linGrad } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, walkPose, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { campus, walkSignal, kitchen, recycle, field, ground } from '../sets/places.js';
import { deliveryBot, robotArm, reach, conveyor, trash, fryer, basket, tractor, laserBot, noIcon, EYE, paint } from '../robots.js';
import { YOU, WORKER, FARMER } from '../cast.js';
import { push, rimOf, wt, tag, chapter } from '../kit.js';

// ---------------- #7 DELIVERY ----------------
registerShot('s012', { draw(g, t, info) { chapter(g, t, info, 7, 'DELIVERY', (g, t, cam) => campus(g, t, cam)); } });

registerShot('s013', { kind: '3d',
  init(T) {
    const M = mood('golden'), st = T.stage({ mood: 'golden', fov: 38, fog: [18, 60], keyPos: [-10, 8, 6], keyIntensity: 2.6, ambient: 1.2 });
    st.add(T.ground(120, 120, M.grass));
    const path = T.box(3.2, 0.04, 80, M.floor, 0, 0.02, 0); st.add(path);
    const brick = mix('#8a4a3a', M.wall, 0.3);
    for (const [x, z, w, h] of [[-9, -6, 8, 7], [-9, 8, 7, 9], [9, -4, 9, 8], [9, 10, 7, 6], [-10, 22, 9, 8], [10, 24, 8, 10]]) { const b = T.building(w, h, 6, { color: brick, win: M.practical, lit: 0.5, seed: Math.abs(x * z) }); b.position.set(x, b.position.y, z); b.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; st.add(b); }
    for (const [x, z] of [[-3.5, -2], [3.6, 4], [-3.4, 9], [3.5, 15], [-3.6, 20]]) st.add(T.tree3D(x, z, 0.9, mix(M.grass, '#000', 0.45)));
    const bots = []; for (let i = 0; i < 3; i++) { const g0 = new T.THREE.Group(); g0.add(T.box(0.7, 0.42, 0.5, mix('#e8e2d6', M.wall, 0.25), 0, 0.36, 0)); for (const wx of [-0.25, 0, 0.25]) for (const wz of [-0.26, 0.26]) { const w = T.cyl(0.1, 0.1, 0.06, '#1a1622', wx, 0.1, wz, 12); w.rotation.x = Math.PI / 2; g0.add(w); } g0.add(T.cyl(0.008, 0.008, 1.0, '#222', -0.25, 1.05, 0)); g0.add(T.box(0.2, 0.12, 0.01, '#e8833a', -0.15, 1.5, 0)); g0.add(T.sphere(0.04, T.basic(EYE), 0.36, 0.42, 0)); st.add(g0); bots.push(g0); }
    const kids = []; for (const [x, z, of] of [[-1.0, 3, YOU], [1.1, 7, WORKER]]) { const f = T.figure3D(of, { rim: M.rim, pose: POSES.stand }); f.position.set(x, 0, z); f.rotation.y = -Math.PI / 2; st.add(f); kids.push(f); }
    return { stage: st, bots, kids };
  },
  draw(s, t, info, T) {
    s.bots.forEach((b, i) => { b.position.set(i % 2 ? 0.7 : -0.7, 0, -6 + i * 7 + t * 1.1); b.rotation.y = -Math.PI / 2; });
    s.kids.forEach((k, i) => { k.position.z = 3 + i * 4 - t * 0.9; k.setPose(walkPose(t * 6 + i)); k.rotation.y = Math.PI / 2; });
    T.dolly(s.stage.camera, t, [[0, { pos: [2.6, 3.4, -13], look: [0, 1.0, 6] }], [info.dur, { pos: [1.6, 2.6, -8.5], look: [0, 0.8, 6] }]]);
  } });

registerShot('s014', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.18, 1.24, -120, -60, 190, 200);
  const { GY, CX, M } = campus(g, t, cam);
  layer(g, cam, 1, (g) => {
    const tw = wt(info, 'six', 0.8), tl = wt(info, 'lunch', 3.4), lid = ease.out(prog(t, tl - 0.3, tl + 0.4));
    const x = lerp(CX - 520, CX + 260, t / info.dur); deliveryBot(g, x, GY + 70, 1.6, t, M, { moving: true, roll: t * 7, lid, bag: lid > 0 });
    for (const [x0, of, ph] of [[CX + 520, WORKER, 0], [CX + 760, YOU, 1.4]]) drawFigure(g, { x: x0 - t * 90, y: GY + 40, s: 1.15, facing: -1, outfit: of, pose: walkPose(t * 5.6 + ph), expr: 'happy', rim: rimOf(M, [-0.8, -0.4]) });
    UI.callout(g, t, { at: [x + 0, GY + 52], to: [x - 220, GY - 160], str: '6 WHEELS', start: tw });
    tag(g, 'LUNCH INSIDE', x, GY - 330, lid);
  });
  FX.dust(g, t, { count: 40, color: '#ffe2bd', a: 0.35 });
} });

registerShot('s015', { draw(g, t, info) {
  UI.blueprint(g); const c = UI.bpStroke(), gold = S().ui.gold, cam = push(t, info.dur, 1, 1.07);
  const tm = wt(info, 'millions', 2.2), n = Math.floor(lerp(3, 60, ease.inOut(prog(t, 0.4, tm + 0.6))));
  layer(g, cam, 1, (g) => {
    const r = rng(3); g.strokeStyle = alpha(c, 0.35); g.lineWidth = 2; for (let i = 0; i < 9; i++) { rr(g, 200 + (i % 3) * 540, 140 + Math.floor(i / 3) * 280, 420, 180, 14); g.stroke(); }
    for (let i = 0; i < n; i++) { const a = [200 + r() * 1520, 120 + r() * 840], b = [200 + r() * 1520, 120 + r() * 840], m = [a[0], b[1]], fresh = i > n - 4;
      g.setLineDash([8, 10]); seg(g, [a, m, b], fresh ? 3 : 2, alpha(fresh ? gold : c, fresh ? 0.9 : 0.4)); g.setLineDash([]); circle(g, b[0], b[1], 5, fresh ? gold : alpha(c, 0.6)); }
  });
  tag(g, 'STARSHIP', E.W * 0.22, E.H * 0.1, ease.out(prog(t, wt(info, 'Starship', 0.8), wt(info, 'Starship', 0.8) + 0.3)), { color: S().ui.cream });
  UI.bigLine(g, t - tm, { str: 'MILLIONS OF TRIPS', dur: info.dur - tm, y: E.H * 0.5, size: 96 });
} });

registerShot('s016', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.45, 1.52, 80, 60, 210, 215);
  const { GY, CX, M } = campus(g, t, cam);
  layer(g, cam, 1, (g) => deliveryBot(g, CX + 40, GY + 70, 2.2, t, M, { moving: true, roll: t * 4 }));
  veil(g, '#05060c', 0.2);
  const td = wt(info, 'driver', 0.3), tj = wt(info, 'tip', 1.4);
  noIcon(g, E.W * 0.3, E.H * 0.3, 110, ease.out(prog(t, td, td + 0.3)), (g, r) => { ring(g, 0, 0, r * 0.5, r * 0.12, S().ui.cream); seg(g, [[-r * 0.5, 0], [r * 0.5, 0]], r * 0.1, S().ui.cream); seg(g, [[0, 0], [0, r * 0.5]], r * 0.1, S().ui.cream); });
  noIcon(g, E.W * 0.7, E.H * 0.3, 110, ease.out(prog(t, tj, tj + 0.3)), (g, r) => { rr(g, -r * 0.35, -r * 0.4, r * 0.7, r * 0.8, r * 0.12); g.strokeStyle = S().ui.cream; g.lineWidth = r * 0.09; g.stroke(); text(g, '$', 0, r * 0.05, { size: r * 0.6, color: S().ui.gold, font: FONTS.ui, weight: 900 }); });
  tag(g, 'NO DRIVER', E.W * 0.3, E.H * 0.3 + 160, ease.out(prog(t, td + 0.2, td + 0.5)), { color: S().ui.cream });
  tag(g, 'NO TIP JAR', E.W * 0.7, E.H * 0.3 + 160, ease.out(prog(t, tj + 0.2, tj + 0.5)), { color: S().ui.cream });
} });

registerShot('s017', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.0, 1.06, 0, 30);
  const { GY, CX, M } = campus(g, t, cam, { crosswalk: E.W / 2 - 150 });
  const tw = wt(info, 'waits', 1.8), go = tw + 1.6, k = ease.inOut(prog(t, go, info.dur + 0.6));
  layer(g, cam, 1, (g) => {
    walkSignal(g, CX - 260, GY + 60, t > go, M);
    const rx = lerp(CX - 700, CX - 330, ease.out(prog(t, 0, tw))) + k * 520;
    deliveryBot(g, rx, GY + 110, 1.1, t, M, { moving: t < tw || t > go, roll: (t < tw ? t : tw) * 6 + Math.max(0, t - go) * 6 });
    const yx = CX - 430 + k * 520, walking = t > go;
    drawFigure(g, { x: yx, y: GY + 95, s: 1.2, facing: 1, outfit: YOU, pose: walking ? walkPose(t * 5.6) : breathe(posesAt(t, [[0, POSES.relaxed], [tw + 0.3, POSES.relaxed], [tw + 0.6, POSES.stand]]), t), expr: t > tw + 0.4 && t < go ? 'smile' : 'neutral', look: t > tw + 0.4 && t < go ? [0.6, 0.6] : [0.5, 0], rim: rimOf(M, [-0.8, -0.4]) });
    drawFigure(g, { x: CX - 600 + k * 520, y: GY + 95, s: 1.2, facing: 1, outfit: WORKER, pose: walking ? walkPose(t * 5.6 + 1.3) : breathe(POSES.phone, t, 1, 4), prop: walking ? null : 'phone', expr: 'neutral', rim: rimOf(M, [-0.8, -0.4]) });
  });
  FX.lensStreak(g, E.W * 0.3, E.H * 0.25, E.W, '#ffe0b0', 0.15);
  FX.dust(g, t, { count: 40, color: '#ffe2bd', a: 0.35 });
} });

// ---------------- #6 FRYING ----------------
registerShot('s018', { draw(g, t, info) { chapter(g, t, info, 6, 'FRYING', (g, t, cam) => kitchen(g, t, cam)); } });
// arm on the ceiling rail over the fryers; dip = 0..1 lowers the basket into the oil
function kitchenArm(g, t, GY, CX, M, dip, sx = 1) {
  const railY = GY - 640, bx = CX - 40, oilY = GY - 162 - 60;
  const tipY = lerp(GY - 340, oilY + 10, dip), ang = reach(0, (tipY - railY) / sx, 150, 130, false, 0);
  const tip = robotArm(g, bx, railY + 10, sx, [ang[0] + 0.3, ang[1], -ang[0] - ang[1] - 0.3 + Math.PI / 2], t, M, { hang: true, tool: 'claw', open: 0.1 });
  return tip;
}
registerShot('s019', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.0, 1.08, -20, 20);
  const { GY, CX, M } = kitchen(g, t, cam);
  layer(g, cam, 1, (g) => {
    fryer(g, CX - 40, GY - 60, M, t); fryer(g, CX + 220, GY - 60, M, t + 1);
    const dip = key(t, [[0, 0], [1.4, 0], [2.4, 1]]); const tip = kitchenArm(g, t, GY, CX, M, dip);
    basket(g, tip[0] - 50, tip[1] + 50, 0.9, M);
    drawFigure(g, { x: CX + V(560, 300), y: GY, s: 1.5, facing: -1, outfit: WORKER, pose: breathe(POSES.holdFront, t), expr: 'smile', look: [-0.6, -0.4], rim: rimOf(M, [-0.6, -0.6]) });
    const tf = wt(info, 'Flippy', 2.8); tag(g, 'FLIPPY', tip[0] + 200, GY - 560, ease.out(prog(t, tf, tf + 0.3)));
  });
  FX.dust(g, t, { count: 30, color: '#ffe2bd', a: 0.3 });
} });
registerShot('s020', { draw(g, t, info) {
  const GY = ground(), cam = { z: 2.1 + 0.08 * t / info.dur, x: -40, y: GY - 300 - E.H / 2 };
  const { CX, M } = kitchen(g, t, cam);
  const td = wt(info, 'drops', 0.1), tp = wt(info, 'pulls', 1.6), dip = key(t, [[0, 0.2], [td + 0.4, 1], [tp, 1], [tp + 0.7, 0]]);
  layer(g, cam, 1, (g) => {
    const oil = fryer(g, CX - 40, GY - 60, M, t, { w: 300 }); const by = lerp(oil - 160, oil + 30, dip);
    g.save(); g.beginPath(); g.rect(-E.W, -E.H, E.W * 3, oil + E.H - 4); g.clip(); basket(g, CX - 60, by, 1.1, M, true); g.restore();
    if (dip > 0.9) for (let i = 0; i < 12; i++) { const ph = (t * 2.5 + i * 0.13) % 1; circle(g, CX - 160 + i * 20, oil - ph * 40, 4 + ph * 4, alpha('#fff2c0', 0.8 * (1 - ph))); }
    const ta = prog(t, td, tp); UI.readout(g, { label: 'TIMER', value: (ta * 3).toFixed(1) + ' min', x: CX + 120, y: oil - 260, a: ease.out(prog(t, td, td + 0.3)) });
    if (t > tp + 0.2) tag(g, 'ON TIME', CX - 40, oil - 340, ease.out(prog(t, tp + 0.2, tp + 0.5)));
  });
} });
registerShot('s021', { draw(g, t, info) {
  blurLayer(g, 12, (g) => kitchen(g, t, { z: 1.6, x: 200, y: -200 })); veil(g, '#120a10', 0.35);
  const M = mood('interiorWarm'), r = V(290, 320), cx = E.W * 0.36, cy = E.H * 0.6, flinch = ease.out(prog(t, 0.3, 0.6));
  bigFace(g, cx - flinch * 40, cy, r, { outfit: WORKER, expr: t > 0.35 ? 'scared' : 'neutral', tilt: -0.12 * flinch, rimColor: M.rim, rimSide: 1 });
  for (let i = 0; i < 10; i++) { const ph = prog(t, 0.2, 1.2), a = -0.9 + i * 0.18; circle(g, E.W * 0.62 + Math.cos(a) * 260 * ph, E.H * 0.55 + Math.sin(a) * 200 * ph + 300 * ph * ph, 7 * (1 - ph), alpha('#ffd070', 1 - ph)); }
  robotArm(g, E.W * 0.82, -40, 1.6, [1.9, -0.4, 0.2], t, M, { hang: true, tool: 'claw', open: 0.1 });
} });
registerShot('s022', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.05, 1.1, 10, -10);
  const { GY, CX, M } = kitchen(g, t, cam);
  layer(g, cam, 1, (g) => {
    fryer(g, CX - 40, GY - 60, M, t); const dip = 0.5 + 0.5 * Math.sin(t * 7); const tip = kitchenArm(g, t, GY, CX, M, dip); basket(g, tip[0] - 50, tip[1] + 50, 0.9, M);
    FX.clock(g, CX + 420, GY - 520, 60, t * 4000, { face: mix('#f2efe8', M.wall, 0.2) });
    drawFigure(g, { x: CX + V(620, 300), y: GY, s: 1.5, facing: -1, outfit: WORKER, pose: breathe(POSES.sad, t), expr: 'sleepy', rim: rimOf(M, [-0.6, -0.6]) });
  });
  tag(g, 'NEVER BORED', E.W * 0.3, E.H * 0.18, ease.out(prog(t, 0.2, 0.5)));
} });

// ---------------- #5 RECYCLING ----------------
registerShot('s023', { draw(g, t, info) { chapter(g, t, info, 5, 'RECYCLING', (g, t, cam) => recycle(g, t, cam)); } });
const beltY = () => ground() - 160;
function sortArm(g, t, bx, M, phase, s = 1.1, speed = 1.6) {   // suction arm darting down and back up
  const k = Math.max(0, Math.sin((t * speed + phase) * Math.PI)) ** 2, tipY = lerp(beltY() - 250, beltY() - 30, k), by = beltY() - 430;
  if (bx === undefined) return; g.fillStyle = shade(M.wall, -0.7); g.fillRect(bx - 70, by - 18, 140, 18);
  const ang = reach(0, (tipY - 100 - by) / s, 150, 130, false, 0);
  return robotArm(g, bx, by, s, [ang[0] + 0.2, ang[1], -ang[0] - ang[1] - 0.2 + Math.PI / 2], t, M, { hang: true, tool: 'suction' });
}
registerShot('s024', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.0, 1.06, -30, 30);
  const { GY, CX, M } = recycle(g, t, cam);
  layer(g, cam, 1, (g) => { conveyor(g, -400, E.W + 400, beltY(), t, M, { speed: 260 }); for (const [x, ph] of [[CX - 420, 0], [CX, 0.4], [CX + 420, 0.8]]) sortArm(g, t, x, M, ph, 1.1, 1.4); });
  FX.dust(g, t, { count: 40, color: '#cfe0ff', a: 0.3 });
} });
registerShot('s025', { draw(g, t, info) {
  const cam = { z: 1.45, x: 0, y: beltY() - E.H / 2 + 60 };
  const { M } = recycle(g, t, cam);
  layer(g, cam, 1, (g) => {
    const items = conveyor(g, -600, E.W + 600, beltY(), t * 0.5, M, { speed: 160, s: 1.6 });
    const names = [[0, 'BOTTLE', 'bottles'], [1, 'CAN', 'cans'], [2, 'CARDBOARD', 'cardboard']];
    for (const [kind, label, w] of names) { const tw = wt(info, w, 0.8 + kind); if (t < tw) continue; const it = items.filter(i => i.kind === kind && i.x > 300 && i.x < E.W - 300)[0]; if (!it) continue; const a = ease.out(prog(t, tw, tw + 0.25)), y = beltY();
      const bw = kind === 2 ? 130 : 70, bh = kind === 2 ? 70 : kind === 0 ? 120 : 80; g.strokeStyle = alpha(EYE, a); g.lineWidth = 3; g.strokeRect(it.x - bw / 2, y - bh - 6, bw, bh); text(g, label, it.x, y - bh - 26, { size: 24, color: EYE, font: FONTS.ui, weight: 900, alpha: a, spacing: 2 }); }
  });
  g.strokeStyle = alpha(EYE, 0.5); g.lineWidth = 3; for (const [x, y, dx, dy] of [[80, 80, 1, 1], [E.W - 80, 80, -1, 1], [80, E.H - 80, 1, -1], [E.W - 80, E.H - 80, -1, -1]]) seg(g, [[x, y + dy * 50], [x, y], [x + dx * 50, y]], 3, alpha(EYE, 0.6));
  circle(g, 120, 120, 8, (t % 1) < 0.5 ? '#ff5a3a' : alpha('#ff5a3a', 0.2)); text(g, 'CAMERA', 140, 121, { size: 22, color: alpha('#fff', 0.7), font: FONTS.ui, weight: 900, align: 'left' });
} });
registerShot('s026', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.15, 1.22, 0, 0, 30, 40);
  const { GY, CX, M } = recycle(g, t, cam);
  layer(g, cam, 1, (g) => { conveyor(g, -400, E.W + 400, beltY(), t, M, { speed: 520 }); for (const [x, ph] of [[CX - 320, 0], [CX + 60, 0.33], [CX + 440, 0.66]]) sortArm(g, t, x, M, ph, 1.1, 3.2); });
  FX.speedLines(g, t, { count: 40, a: 0.18 });
  const td = wt(info, 'dozens', 0.4); UI.readout(g, { label: 'ITEMS', value: 'DOZENS / MIN', x: E.W / 2, y: E.H * 0.9, align: 'center', a: ease.out(prog(t, td, td + 0.3)) });
} });
registerShot('s027', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.0, 1.05, 0, -30);
  const night = 0.5 - 0.5 * Math.cos(t * 2.4);
  const { GY, CX, M } = recycle(g, t, cam, { night });
  layer(g, cam, 1, (g) => { conveyor(g, -400, E.W + 400, beltY(), t, M, { speed: 300 }); sortArm(g, t, CX - 100, M, 0, 1.1, 2); FX.clock(g, CX + 520, GY - 620, 56, t * 20000, { face: mix('#f2efe8', M.wall, 0.2) }); });
  veil(g, '#050818', 0.25 * night);
  const tb = wt(info, 'break', 1.4); tag(g, 'NO BREAKS', E.W * 0.28, E.H * 0.2, ease.out(prog(t, tb, tb + 0.3)));
} });

// ---------------- #4 FARMING ----------------
registerShot('s028', { draw(g, t, info) { chapter(g, t, info, 4, 'FARMING', (g, t, cam) => field(g, t, cam)); } });
registerShot('s029', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.0, 1.06, -20, 20);
  const { GY, CX, M } = field(g, t, cam);
  layer(g, cam, 1, (g) => { tractor(g, lerp(CX + 500, CX + 200, t / info.dur), GY + 30, 1.0, t, M, { facing: 1 }); drawFigure(g, { x: CX - V(640, 300), y: GY + 30, s: 1.3, facing: 1, outfit: FARMER, pose: breathe(POSES.crossArms, t), expr: 'smile', rim: rimOf(M, [0.8, -0.4]) }); });
  const tc = wt(info, 'cameras', 1.2); tag(g, 'CAMERAS', E.W * 0.35, E.H * 0.48, ease.out(prog(t, tc, tc + 0.3)));
  FX.dust(g, t, { count: 40, color: '#ffe2bd', a: 0.35 });
} });
registerShot('s030', { draw(g, t, info) {
  const M = mood('golden'), cam = push(t, info.dur, 1.02, 1.08); const ts = wt(info, 'spray', 1.4);
  layer(g, cam, 1, (g) => {
    g.fillStyle = shade('#4a3424', -0.2); g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
    const r = rng(4), weeds = [];
    for (let row = 0; row < 6; row++) { const y = 150 + row * 150; g.fillStyle = shade('#4a3424', -0.35); g.fillRect(0, y - 26, E.W, 52); for (let x = 60; x < E.W; x += 90) { circle(g, x, y, 22, mix(M.grass, '#ffffff', 0.05)); circle(g, x - 6, y - 6, 12, shade(M.grass, 0.2)); } for (let k = 0; k < 2; k++) weeds.push([120 + r() * (E.W - 240), y + (r() > 0.5 ? 50 : -50)]); }
    const bx = lerp(-200, E.W + 200, t / info.dur);
    for (const [wx, wy] of weeds) { const seen = bx > wx - 100, sprayed = bx > wx && t > ts; for (let k = 0; k < 5; k++) { const a = k * 1.256; seg(g, [[wx, wy], [wx + Math.cos(a) * 18, wy + Math.sin(a) * 18]], 6, sprayed ? shade('#6a5a2a', -0.2) : '#9ac04a'); }
      if (seen) { g.strokeStyle = alpha(EYE, 0.9); g.lineWidth = 3; g.strokeRect(wx - 30, wy - 30, 60, 60); }
      if (sprayed && bx < wx + 140) { const ph = (bx - wx) / 140; circle(g, wx, wy, 34 * ph + 10, alpha('#bfe8ff', 0.5 * (1 - ph))); } }
    g.fillStyle = shade(M.wall, -0.5); g.fillRect(bx - 30, -E.H, 60, E.H * 3); for (let y = 100; y < E.H; y += 75) circle(g, bx, y, 10, EYE);
  });
  tag(g, 'ONLY THE WEED', E.W / 2, E.H * 0.08, ease.out(prog(t, wt(info, 'only', 2), wt(info, 'only', 2) + 0.3)));
} });
registerShot('s031', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.06, 1.12, -40, 20);
  const { GY, CX, M } = field(g, t, cam, { mood: 'dusk' });
  const tz = wt(info, 'zap', 2.8), x = lerp(CX - 420, CX + 180, t / info.dur);
  layer(g, cam, 1, (g) => {
    for (let i = 0; i < 9; i++) { const wx = CX - 600 + i * 150, burnt = x + 100 > wx; poly(g, [[wx - 14, GY + 30], [wx, GY - 10], [wx + 14, GY + 30]], burnt ? shade('#3a2a20', -0.2) : mix('#7ab04a', M.wall, 0.2)); }
    const zp = (t * 1.6) % 1, zap = t > tz - 0.6 && zp < 0.4 ? Math.sin(zp / 0.4 * Math.PI) : 0;
    laserBot(g, x, GY + 34, 1.15, t, M, { zap, zx: 100 }); if (zap > 0.2) FX.sparkle(g, x + 115, GY + 30, 50 * zap, '#ffb0f0', zap);
  });
  const tc = wt(info, 'chemicals', 1.2); noIcon(g, E.W * 0.78, E.H * 0.24, 80, ease.out(prog(t, tc, tc + 0.3)), (g, r) => { rr(g, -r * 0.3, -r * 0.35, r * 0.6, r * 0.75, r * 0.1); g.fillStyle = '#bfe8ff'; g.fill(); g.fillStyle = '#3a8ac8'; g.fillRect(-r * 0.15, -r * 0.55, r * 0.3, r * 0.22); });
  tag(g, 'NO CHEMICALS', E.W * 0.78, E.H * 0.24 + 120, ease.out(prog(t, tc + 0.2, tc + 0.5)), { color: S().ui.cream });
  FX.dust(g, t, { count: 40, color: '#ffd9b0', a: 0.35 });
} });
registerShot('s032', { draw(g, t, info) {
  const cam = push(t, info.dur, 1.25, 1.32, -200, -180, -60, -60);
  const { GY, CX, M } = field(g, t, cam);
  const shrink = ease.inOut(prog(t, 0.2, 1.6));
  layer(g, cam, 1, (g) => {
    const r = rng(5); for (let i = 0; i < 60; i++) { const px = CX - 900 + r() * 1300, py = GY - 300 + r() * 300, rad = lerp(40, 3, shrink) * (0.5 + r()); circle(g, px, py, rad, alpha('#e8f4ff', lerp(0.18, 0.5, shrink))); }
    drawFigure(g, { x: CX - 280, y: GY + 30, s: 1.6, facing: 1, outfit: FARMER, pose: breathe(posesAt(t, [[0, POSES.stand], [0.4, POSES.cheer]]), t), expr: t > 0.4 ? 'joy' : 'smile', rim: rimOf(M, [0.8, -0.4]) });
  });
  const tl = wt(info, 'waste', 1.4); tag(g, 'LESS SPRAY', E.W * 0.62, E.H * 0.25, ease.out(prog(t, 0.1, 0.4))); tag(g, 'LESS WASTE', E.W * 0.62, E.H * 0.38, ease.out(prog(t, tl, tl + 0.3)));
} });
