// 03 — Nylon, carbon fiber, payoff, outro (s039–s060)
import { E, layer, blurLayer, ease, prog, clamp, lerp, shade, alpha, mix } from '/engine/core.js';
import { registerShot, INK, GY, cam, wt, bg, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, CAST, drone } from '/engine/sketch-kit.js';
import { FIL, ORDER, spool, printer, sun, mount, bracketL, drop, check, cross, arrow, gear, nozzle, bubble } from '../props.js';
import { workshop, carInside, paper, stage, chapter, DESK, DASH } from '../sets.js';
import { hinge, clip, wrench, jig, dragon } from '../icons.js';

const NY = FIL.NYLON.col, CF = FIL.CF.col, PCX = 1310;
const pw = (info, w, fb, t, d = 0.3) => ease.out(prog(t, wt(info, w, fb) - 0.1, wt(info, w, fb) + d));
function usesRow(g, t, info, items, col, y = 560) {
  const n = items.length, gap = Math.min(420, 1560 / n);
  items.forEach(([label, fn, word], i) => {
    const x = E.W / 2 + (i - (n - 1) / 2) * gap, t0 = wt(info, word, 0.3 + i * 0.6) - 0.1, k = ease.outBack(prog(t, t0, t0 + 0.4));
    if (k <= 0) return;
    g.save(); g.translate(x, y); g.scale(k, k); g.rotate(Math.sin(i * 2.1) * 0.03); box(g, -gap * 0.42, -360, gap * 0.84, 380, 24, '#fff8ec'); fn(g, 0, -40, 1, col, t - t0); g.restore();
    pill(g, label, x, y + 80, k, { size: 36, bg: '#ffd23f' });
  });
}
const NYD = shade(NY, -0.12); // nylon drawn a touch darker so it reads on paper

// ---------- Nylon ----------
registerShot('s039', { draw(g, t, info) { chapter(g, t, info, 6, 'NYLON', (g, t, a) => { const k = ease.outBack(prog(t, 0.6, 1.0)); if (k > 0) { g.save(); g.translate(1640, 860); g.scale(k, k); gear(g, 0, 0, 70, '#8a93ab', t * 2); g.restore(); } }); } });

registerShot('s040', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.06); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    gear(g, 760, 560, 170, NYD, t * 1.4, 12); gear(g, 760 + 170 * 2.12, 560, 170, shade(NY, -0.22), -t * 1.4 + 0.26, 12);
    pill(g, 'TOUGH', 520, 220, pw(info, 'tough', 0.3, t), { size: 40, bg: '#ffd23f' });
    pill(g, 'SLIPPERY', 960, 180, pw(info, 'slippery', 0.9, t), { size: 40, bg: '#9fd0f0' });
    pill(g, 'STANDS UP TO WEAR', 1400, 220, pw(info, 'wear', 2.0, t), { size: 40, bg: '#9fe0a8' });
  });
} });

registerShot('s041', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.06); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const tw = wt(info, 'water', 1.8), sw = 1 + 0.06 * ease.inOut(prog(t, tw, tw + 1.4));
    g.save(); g.translate(960, 560); g.scale(sw, sw); spool(g, 0, 0, 210, NYD, { rot: t * 0.3 }); g.restore();
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + 0.3, k = clamp((t - tw + 0.6 - (i % 4) * 0.25) / 1.3); if (k <= 0 || k >= 1) continue; const r = lerp(600, 230, ease.in(k)); drop(g, 960 + Math.cos(a) * r * 1.3, 560 + Math.sin(a) * r * 0.75, 1.1); }
    pill(g, 'A STRANGE WEAK SPOT', 960, 150, pw(info, 'strange', 0.8, t), { size: 40, bg: '#ff8a7e' });
    pill(g, 'PULLS WATER OUT OF THE AIR', 960, 960, ease.out(prog(t, tw, tw + 0.3)), { size: 40, bg: '#9fd0f0' });
  });
} });

registerShot('s042', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.45, 1.5, 300, 310, -140, -150); layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    const tp = wt(info, 'pop', 1.0), th = wt(info, 'hiss', 1.5), tk = wt(info, 'weak', 2.6), snap = ease.out(prog(t, tk, tk + 0.3));
    const p = printer(g, PCX, DESK, 0.78, { t, headX: 0.2, part: (g, x, y) => { g.save(); g.translate(x - 50 - snap * 20, y); g.rotate(-snap * 0.15); sbox(g, -70, -60, 120, 60, 8, NYD); g.restore(); g.save(); g.translate(x + 50 + snap * 20, y); g.rotate(snap * 0.15); sbox(g, -50, -60, 120, 60, 8, NYD); g.restore(); } });
    if (t > tp && t < tp + 0.5) { const k = (t - tp) / 0.5; for (let i = 0; i < 6; i++) { const a = i * 1.05; line(g, [[p.headX + Math.cos(a) * 30 * (1 + k), p.headY + 40 + Math.sin(a) * 30 * (1 + k)], [p.headX + Math.cos(a) * 60 * (1 + k), p.headY + 40 + Math.sin(a) * 60 * (1 + k)]], 5, '#ff8a3d'); } }
    hand(g, 'POP!', p.headX - 160, p.headY - 40, { size: 60, color: '#ff5a4e', alpha: ease.out(prog(t, tp, tp + 0.2)) });
    if (t > th) for (let i = 0; i < 4; i++) { const a = ((t - th) * 0.9 + i * 0.25) % 1; flat(g, p.headX + 30 + Math.sin(a * 5 + i) * 20, p.headY - a * 140, 18 + a * 20, 14 + a * 16, alpha('#ffffff', 0.85 * (1 - a))); }
    hand(g, 'hiss…', p.headX + 170, p.headY - 70, { size: 52, color: '#5a6390', alpha: ease.out(prog(t, th, th + 0.3)) });
    pill(g, 'COMES OUT WEAK', PCX, 250, ease.out(prog(t, tk, tk + 0.3)), { size: 38, bg: '#ff8a7e' });
  });
} });

registerShot('s043', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.1, 1.15, 120, 130, -60, -60); layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    const k = ease.inOut(prog(t, 0, 0.6));
    sbox(g, 1060, DESK - 300, 400, 300, 40, '#d8dbe6'); box(g, 1100, DESK - 270, 320, 200, 24, '#9fd0f0');
    spool(g, 1260, lerp(DESK - 520, DESK - 170, k), 80, NYD, { shadow: false, rot: t });
    box(g, 1060, DESK - 300, 400, 60, 30, '#d8dbe6');   // lid in front
    box(g, 1180, DESK - 60, 160, 40, 10, '#262b40'); hand(g, 'DRYING', 1260, DESK - 40, { size: 30, color: '#5fe8c8' });
    for (let i = 0; i < 3; i++) { const a = ((t * 0.8 + i * 0.33) % 1); curve(g, [1160 + i * 100, DESK - 320 - a * 90], [1190 + i * 100, DESK - 350 - a * 90], [1160 + i * 100, DESK - 380 - a * 90], 5, alpha('#ff8a3d', 1 - a)); }
    pill(g, 'DRY IT FIRST', 1260, 230, ease.out(prog(t, 0.2, 0.5)), { size: 42, bg: '#ffd23f' });
  });
} });

registerShot('s044', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.04); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => usesRow(g, t, info, [
    ['GEARS', (g, x, y, s, col, lt) => gear(g, x, y - 120, 90, col, lt * 1.5), 'gears'], ['HINGES', hinge, 'hinges'], ['CLIPS', clip, 'clips'], ['TOOLS', wrench, 'tools'],
  ], NYD));
} });

// ---------- Carbon fiber ----------
registerShot('s045', { draw(g, t, info) { chapter(g, t, info, 7, 'CF'); } });

function strand(g, x0, x1, y, w, fibers = 0, t = 0) {
  box(g, x0, y - w / 2, x1 - x0, w, w / 2, CF);
  if (fibers > 0) for (let i = 0; i < 40 * fibers; i++) { const fx = x0 + 30 + ((i * 97) % 1000) / 1000 * (x1 - x0 - 60), fy = y - w * 0.3 + ((i * 61) % 100) / 100 * w * 0.6, a = ((i * 37) % 10) / 10 - 0.5; line(g, [[fx - 18 * Math.cos(a), fy - 18 * Math.sin(a)], [fx + 18 * Math.cos(a), fy + 18 * Math.sin(a)]], 4, '#11141f'); }
}
registerShot('s046', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.06); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    strand(g, 150, 1770, 560, 70);
    const mx = lerp(600, 1100, ease.inOut(prog(t, 0.2, 2.4))), mr = 230;
    g.save(); g.beginPath(); g.arc(mx, 560, mr, 0, 7); g.clip(); g.fillStyle = '#f7f0e1'; g.fillRect(mx - mr, 560 - mr, mr * 2, mr * 2); strand(g, mx - mr - 50, mx + mr + 50, 560, 260, 1); g.restore();
    blob(g, mx, 560, mr, mr, 'rgba(255,255,255,0)'); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.arc(mx, 560, mr, 0, 7); g.stroke();
    line(g, [[mx + mr * 0.72, 560 + mr * 0.72], [mx + mr * 1.25, 560 + mr * 1.25]], 34, '#8a5a34');
    pill(g, 'TINY CHOPPED FIBERS', 960, 150, pw(info, 'chopped', 1.4, t), { size: 42, bg: '#d8dbe6' });
  });
} });

registerShot('s047', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    box(g, 300, 260, 30, 560, 8, '#9a7a50'); bracketL(g, 340, 720, 1.4, CF, 0);
    const wx = 340 + 230 * 1.4; line(g, [[wx - 20, 470], [wx - 20, 540]], 4, INK); sbox(g, wx - 80, 540, 120, 110, 12, '#4a5068'); hand(g, '5kg', wx - 20, 595, { size: 44, color: '#fff8ec' });
    pill(g, 'STIFF', 540, 180, pw(info, 'stiff', 0.5, t), { size: 42, bg: '#d8dbe6' });
    // feather = light
    const fk = ease.outBack(prog(t, wt(info, 'light', 0.9) - 0.1, wt(info, 'light', 0.9) + 0.3));
    if (fk > 0) { g.save(); g.translate(1150, 480 + Math.sin(t * 2) * 20); g.scale(fk, fk); g.rotate(0.5 + Math.sin(t * 1.5) * 0.1); line(g, [[0, -170], [0, 170]], 6, INK); for (let i = -6; i <= 6; i++) { curve(g, [0, i * 24], [-50, i * 24 - 30], [-100 + Math.abs(i) * 8, i * 24 - 10], 10, '#9fb8d8'); curve(g, [0, i * 24], [50, i * 24 - 30], [100 - Math.abs(i) * 8, i * 24 - 10], 10, '#9fb8d8'); } g.restore(); pill(g, 'LIGHT', 1150, 760, fk, { size: 42, bg: '#fff8ec' }); }
    const mk = pw(info, 'matte', 2.2, t); if (mk > 0) { g.save(); g.globalAlpha *= mk; sbox(g, 1450, 420, 280, 280, 24, CF, 0.05); for (let i = 0; i < 60; i++) flat(g, 1470 + ((i * 53) % 240), 440 + ((i * 29) % 240), 2, 2, 'rgba(255,255,255,.25)'); g.restore(); pill(g, 'MATTE FINISH', 1590, 760, mk, { size: 38, bg: '#d8dbe6' }); }
  });
} });

registerShot('s048', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.05, 1.12); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const k = ease.inOut(prog(t, 0.1, 0.8));
    sbox(g, 560, 340, 800, 400, 30, mix(CF, '#c9a24a', k));
    for (let i = 0; i < 160; i++) { const x = 590 + ((i * 89) % 740), y = 370 + ((i * 47) % 340); if (k > 0.2) flat(g, x, y, 4 + (i % 3) * 2, 4 + (i % 3) * 2, alpha('#5a4020', k)); else line(g, [[x - 14, y], [x + 14, y + 4]], 4, '#11141f'); }
    pill(g, 'ABRASIVE (LIKE SANDPAPER)', 960, 880, pw(info, 'abrasive', 0.5, t), { size: 42, bg: '#ff8a7e' });
  });
} });

registerShot('s049', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const th = wt(info, 'hardened', 3.2), wear = ease.inOut(prog(t, 0.2, th - 0.4)), swap = ease.inOut(prog(t, th - 0.4, th + 0.2));
    const NX = 720 - swap * 120, NY0 = 700;
    g.save(); g.globalAlpha *= 1 - swap * 0.65; box(g, NX - 25, NY0 - 470, 50, 200, 20, CF); nozzle(g, NX, NY0, 1.8, '#c9a24a', wear); g.restore();
    for (let i = 0; i < 4; i++) { const a = ((t * 1.3 + i * 0.25) % 1); flat(g, NX + (i - 1.5) * 30, NY0 + 30 + a * 120, 5, 5, alpha('#c9a24a', 1 - a)); }
    pill(g, 'BRASS NOZZLE', 720 - swap * 120, 880, ease.out(prog(t, 0.2, 0.5)), { size: 38, bg: '#ffd27a' });
    if (wear > 0.3) cross(g, 720 - swap * 120, 520 + 80, 110, prog(t, th - 1.0, th - 0.4));
    if (swap > 0) { g.save(); g.translate(lerp(1700, 1260, swap), 0); box(g, -25, 700 - 470, 50, 200, 20, CF); nozzle(g, 0, 700, 1.8, '#8a93ab', 0); g.restore(); pill(g, 'HARDENED NOZZLE', lerp(1700, 1260, swap), 880, swap, { size: 38, bg: '#d8dbe6' }); check(g, lerp(1700, 1260, swap) + 150, 420, 1.2, ease.outBack(prog(t, th + 0.1, th + 0.4))); }
  });
} });

registerShot('s050', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.04); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => usesRow(g, t, info, [
    ['DRONE FRAMES', (g, x, y, s, col, lt) => drone(g, x, y - 140, 1.1, lt), 'drone'], ['JIGS', jig, 'jigs'], ['STIFF BRACKETS', (g, x, y, s, col) => bracketL(g, x - 90, y, 0.95, col), 'brackets'],
  ], CF));
} });

// ---------- payoff ----------
function lineup(g, t, o = {}) {
  ORDER.forEach((k, i) => { const x = 260 + i * 233; spool(g, x, GY() - 95, 95, FIL[k].col, { rot: o.rot ? t * 0.5 + i : 0, label: k === 'CF' ? 'CF' : FIL[k].name, labelGap: 140, labelSize: 30, labelA: o.labels ?? 1 }); if (o.each) o.each(g, x, i, k); });
}
function trophy(g, x, y, s, col = '#ffd23f') { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.moveTo(-90, -160); g.lineTo(90, -160); g.quadraticCurveTo(90, -40, 0, -30); g.quadraticCurveTo(-90, -40, -90, -160); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); box(g, -16, -32, 32, 50, 6, col); box(g, -60, 18, 120, 30, 8, shade(col, -0.15)); g.restore(); }
registerShot('s051', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.04); layer(g, c, 0.6, stage);
  layer(g, c, 1, (g) => { lineup(g, t); const k = ease.outBack(prog(t, 0.1, 0.5)); trophy(g, 960, 420 + Math.sin(t * 3) * 14, 1.2 * k); hand(g, '?', 1110, 270, { size: 170 * k, color: '#ff5a4e' }); });
} });
registerShot('s052', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, -20, 30); layer(g, c, 0.6, stage);
  layer(g, c, 1, (g) => {
    lineup(g, t, { labels: 1 });
    const x = lerp(260, 1460, ease.inOut(prog(t, 0.2, info.dur - 0.3)));
    toon(g, { x: x - 60, y: GY() + 70, s: 0.85, pose: 'walk', t, look: 0.3, expr: 'flat', hands: { front: [130, -330] } });
    const mx = x - 60 + 130 * 0.85, my = GY() + 70 - 330 * 0.85; line(g, [[mx, my], [mx + 40, my - 40]], 14, '#8a5a34'); blob(g, mx + 80, my - 80, 56, 56, 'rgba(190,225,250,.55)'); g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.arc(mx + 80, my - 80, 56, 0, 7); g.stroke();
    pill(g, 'THE STRONGEST?', 960, 160, pw(info, 'strongest', 1.8, t), { size: 46, bg: '#ffd23f' });
  });
} });
registerShot('s053', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.2, 1.28, 0, 10, 120, 130); layer(g, c, 0.9, carInside);
  layer(g, c, 1, (g) => {
    const d = ease.inOut(prog(t, wt(info, 'fail', 1.6) - 0.3, wt(info, 'fail', 1.6) + 1.0));
    mount(g, 960, DASH + 18, 1.1, '#4a5068', d * 0.8);
    pill(g, 'STRONG…', 700, 330, pw(info, 'strong', 0.4, t), { size: 40, bg: '#d8dbe6' });
    pill(g, '…BUT THE WRONG PLASTIC', 1180, 420, pw(info, 'wrong', 2.6, t), { size: 40, bg: '#ff8a7e' });
  });
} });
registerShot('s054', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.05, 1.1, 60, 90, -30, -40); layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    const tc = wt(info, "can't", 2.4), sh = t > tc - 0.2 ? Math.max(0, 1 - (t - tc) * 0.6) : 0;
    printer(g, PCX, DESK, 0.78, { t, headX: 0, shake: sh });
    const sk = ease.outBack(prog(t, wt(info, 'toughest', 0.3) - 0.1, wt(info, 'toughest', 0.3) + 0.3));
    g.save(); g.translate(1000, DESK - 110); g.scale(sk, sk); spool(g, 0, 0, 110, '#262b40', { rot: t * 0.5 }); g.restore();
    pill(g, 'TOUGHEST', 1000, DESK - 280, sk, { size: 36, bg: '#d8dbe6' });
    cross(g, PCX, DESK - 200, 150, prog(t, tc, tc + 0.4));
    pill(g, "YOUR PRINTER CAN'T PRINT IT", PCX, 200, ease.out(prog(t, tc, tc + 0.3)), { size: 38, bg: '#ff8a7e' });
    toon(g, { x: 560, y: GY(), t, look: 0.7, expr: t > tc ? 'o' : 'flat', surprise: t > tc ? 0.6 : 0 });
  });
} });
const WEAK = { PLA: 'HEAT', PETG: 'STRINGS', ABS: 'WARPS', ASA: 'FUMES', TPU: 'SLOW', NYLON: 'WATER', CF: 'NOZZLE WEAR' };
registerShot('s055', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.04, 0, 0, 0, -20); layer(g, c, 0.6, stage);
  layer(g, c, 1, (g) => {
    const tw = wt(info, 'weak', 1.6), tm = wt(info, 'matter', 4.6);
    lineup(g, t, { labels: 1, each: (g, x, i, k) => {
      const a = ease.out(prog(t, tw + i * 0.15, tw + 0.3 + i * 0.15));
      if (k === 'PLA' && t > tm) soft(g, x, GY() - 95, 220, '#ffd23f', 0.5 * ease.out(prog(t, tm, tm + 0.4)));
      pill(g, WEAK[k], x, GY() - 290 - (i % 2) * 70, a, { size: 26, bg: k === 'PLA' && t > tm ? '#9fe0a8' : '#ff8a7e' });
    } });
    const pk = ease.outBack(prog(t, tm - 0.6, tm - 0.2));
    if (pk > 0) { g.save(); g.translate(960, 400); g.scale(pk, pk); box(g, -230, -200, 460, 260, 30, '#fff8ec'); dragon(g, -60, 30, 0.8, FIL.PLA.col); hand(g, 'shelf figurine', 110, -60, { size: 40 }); hand(g, '(never hot)', 110, 0, { size: 36, color: '#5a6390' }); g.restore(); }
    if (t > tm) { arrow(g, 760, 520, 280, GY() - 260, ease.inOut(prog(t, tm, tm + 0.6)), '#5cc46a', 9); check(g, 260 + 80, GY() - 190, 1.0, ease.outBack(prog(t, tm + 0.5, tm + 0.8))); }
  });
} });

// ---------- outro ----------
registerShot('s056', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.05, 1.12, 0, -40, -20, -40); layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    printer(g, PCX, DESK, 0.78, { t, headX: -0.4 });
    toon(g, { x: 720, y: GY(), t, look: 0.4, expr: 'flat', hands: { front: [100, -330], back: [60, -470] } });
    mount(g, 720 + 100, GY() - 330 + 10, 0.5, FIL.PETG.col);
    const bk = ease.out(prog(t, wt(info, 'live', 2.6) - 0.6, wt(info, 'live', 2.6)));
    bubble(g, 860, 230, 620, 220, bk, [-1, 1]); if (bk > 0) hand(g, 'Where will it live?', 860, 236, { size: 64, alpha: bk });
  });
} });
function hammer(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); box(g, -14, -40, 28, 200, 10, '#c98b4f'); sbox(g, -80, -100, 160, 70, 14, '#8a93ab'); g.restore(); }
registerShot('s057', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.04); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const items = [['SUN', 'sun', (g, lt) => sun(g, 0, -170, 90, lt)], ['WET', 'wet', (g, lt) => { for (let i = 0; i < 6; i++) { const d = ((lt * 1.2 + i / 6) % 1); drop(g, -90 + (i % 3) * 90, -280 + d * 220, 1.4); } }], ['A BEATING', 'beating', (g, lt) => { hammer(g, 0, -160, 1.1, -0.6 + Math.abs(Math.sin(lt * 6)) * 0.8); }]];
    items.forEach(([label, w, fn], i) => { const x = 960 + (i - 1) * 520, t0 = wt(info, w, 0.3 + i * 0.6) - 0.15, k = ease.outBack(prog(t, t0, t0 + 0.35)); if (k <= 0) return; g.save(); g.translate(x, 600); g.scale(k, k); box(g, -220, -400, 440, 440, 30, '#fff8ec'); fn(g, t - t0); g.restore(); pill(g, label, x, 720, k, { size: 44, bg: '#ffd23f' }); });
  });
} });
registerShot('s058', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.04); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const rows = [['SUN', 'ASA', 260], ['WET', 'PETG', 540], ['A BEATING', 'PETG', 820]];
    sun(g, 330, 260, 60, t); drop(g, 330, 540, 2); hammer(g, 330, 840, 0.7, -0.3);
    rows.forEach(([l, k, y], i) => { pill(g, l, 520, y, 1, { size: 36, bg: '#ffd23f' }); arrow(g, 680, y, 1180, k === 'ASA' ? 330 : 690, ease.inOut(prog(t, 0.2 + i * 0.25, 0.7 + i * 0.25)), INK, 7); });
    spool(g, 1380, 330, 120, FIL.ASA.col, { label: 'ASA', labelGap: 50 }); spool(g, 1380, 690, 120, FIL.PETG.col, { label: 'PETG', labelGap: 50 });
  });
} });
registerShot('s059', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.1, 1.18, -80, -100, -40, -60); layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    toon(g, { x: 720, y: GY(), t, look: 0, expr: 'talk', hands: { front: [70, -250] } });
    const k1 = pw(info, 'saved', 0.9, t), k2 = pw(info, 'ruined', 2.0, t);
    bubble(g, 1100, 300, 420, 150, k1, [-1, 1]); if (k1 > 0) hand(g, 'it saved my print!', 1100, 304, { size: 44, alpha: k1, color: '#3f8a4a' });
    bubble(g, 1250, 520, 420, 150, k2, [-1, 1]); if (k2 > 0) hand(g, 'it ruined mine…', 1250, 524, { size: 44, alpha: k2, color: '#c0392b' });
  });
} });
registerShot('s060', { draw(g, t, info) {
  paper(g);
  ORDER.forEach((k, i) => { const x = 260 + i * 233, hop = Math.abs(Math.sin(t * 3 + i * 0.6)) * 30; spool(g, x, 880 - hop, 80, FIL[k].col, { rot: t + i }); });
  const tc = wt(info, 'comments', 0.6), ts = wt(info, 'subscribe', 1.6);
  const ck = ease.outBack(prog(t, tc - 0.1, tc + 0.3)); bubble(g, 640, 360, 560, 220, ck, [-1, 1]); if (ck > 0) hand(g, 'Tell me in the comments', 640, 366, { size: 56, alpha: ck });
  const sk = ease.outBack(prog(t, ts - 0.1, ts + 0.3));
  if (sk > 0) {
    g.save(); g.translate(1360, 380); g.scale(sk, sk); g.rotate(Math.sin(t * 8) * 0.12 * Math.exp(-(t - ts) * 0.8));
    g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(-90, 60); g.quadraticCurveTo(-90, -120, 0, -130); g.quadraticCurveTo(90, -120, 90, 60); g.lineTo(115, 90); g.lineTo(-115, 90); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
    blob(g, 0, 110, 26, 26, '#ffd23f'); blob(g, 0, -140, 14, 14, '#ffd23f'); g.restore();
    pill(g, 'SUBSCRIBE', 1360, 580, sk, { size: 48, bg: '#ff5a4e', fg: '#fff8ec' });
  }
} });
