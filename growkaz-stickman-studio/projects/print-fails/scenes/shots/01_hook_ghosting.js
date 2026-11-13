// 01 — hook, setup, #7 ghosting (h01–g11)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, head, CAST } from '/engine/sketch-kit.js';
import { spool, printer, gear, check, cross, arrow } from '../props.js';
import { wrench } from '../icons.js';
import { PART, RED, YEL, CREAM, SLATE, PETG, pw, pb, popAt, rnd, nest, rippleWall, stringTowers, chip, failIcon, FAILS, chapterCard, magnifier, slicer, screwdriver, mug, sponge, sticky, catBox, boxPart, lid, steam } from '../fails.js';
import { S, SB, PCX, DESK, eye } from '../lib.js';

const PS = 0.78;
const wx = (lx) => PCX + lx * PS, wy = (ly) => DESK + ly * PS; // printer local -> world

S('h01', 'night', (g, t) => {
  const k = ease.inOut(prog(t, 0.2, 0.8));
  printer(g, PCX, DESK, PS, { t, headX: 0 });
  if (t > 0.8) soft(g, wx(-170), wy(-33), 60, '#5fe8c8', 0.8);
  toon(g, { x: 1010, y: GY(), t, look: 0.6, expr: 'smile', hands: { front: [lerp(40, 168, k), lerp(-150, -335, k)] } });
  pill(g, 'BEDTIME', 520, 200, ease.out(prog(t, 0.1, 0.4)), { size: 40, bg: '#c9d4f0' });
}, [1.05, 1.1, 60, 80, -20, -30]);

S('h02', 'workshop', (g, t) => {
  printer(g, PCX, DESK, PS, { t, headX: Math.sin(t * 5) });
  const k = ease.out(prog(t, 0, 1.4)), x = lerp(250, 640, k);
  toon(g, { x, y: GY(), t, pose: k < 0.98 ? 'walk' : 'stand', look: 0.7, expr: 'smile', hands: { front: [60, -250] } });
  mug(g, x + 60, GY() - 250, 0.9); steam(g, x + 60, GY() - 350, t, 0.8);
  pill(g, 'NEXT MORNING', 960, 150, ease.out(prog(t, 0.1, 0.4)), { size: 40 });
}, [1.0, 1.04, 0, 20]);

S('h03', 'workshop', (g, t, info) => {
  const grow = lerp(0.55, 0.85, prog(t, 0, info.dur));
  const p = printer(g, PCX, DESK, PS, { t, headX: Math.sin(t * 4.2) * 0.8, part: (g) => nest(g, 0, -175, 130, PART, grow, t) });
  // live strand from the nozzle down into the nest
  curve(g, [p.headX, p.headY], [p.headX + Math.sin(t * 9) * 40, p.headY + 40], [PCX + Math.sin(t * 3) * 40, DESK - 110], 4, PART);
  pill(g, 'NO PART', PCX, 175, pw(info, 'tangle', 0.6, t), { size: 40, bg: '#ff8a7e' });
  const md = prog(t, 2.0, 2.6);
  if (md < 1) mug(g, 900, lerp(470, 920, ease.in(md)), 0.9, md * 2.2);
  else { mug(g, 880, 930, 0.9, 1.7); for (let i = 0; i < 6; i++) flat(g, 820 + i * 34, 940 + (i % 2) * 8, 16, 7, '#8a5a34'); }
}, [1.55, 1.62, 330, 340, -90, -95], 1);

SB('h04', 'workshop', (g, t, info) => {
  const cx = 760, cy = 520, R = 280;
  sbox(g, cx - 360, cy + R * 0.85, 720, 500, 200, CAST.you.shirt, 0.1);
  head(g, cx, cy, R, CAST.you, { look: 0.3, expr: 'flat', t });
  const a = pb(info, 'woken', 1.6, t); g.save(); g.translate(1420, 520); g.scale(a, a); nest(g, 0, 0, 170, PART, 0.8, t); g.restore();
  pill(g, 'AT LEAST ONCE', 1420, 820, pw(info, 'once', 2.8, t), { size: 42 });
});

S('h05', 'paper', (g, t, info) => {
  chip(g, 960, 700, 800, 70, PART, 90);
  const mx = lerp(700, 1150, ease.inOut(prog(t, 0, 2.0)));
  magnifier(g, mx, 560, 190, (g) => { g.save(); g.translate(mx, 560); g.scale(1.8, 1.8); g.translate(-mx, -655); chip(g, 960, 700, 800, 70, PART, 90); g.restore(); });
  pill(g, 'NOT RANDOM', 960, 200, pw(info, 'random', 1.6, t), { size: 46 });
});

S('h06', 'paper', (g, t, info) => {
  stringTowers(g, 640, 820, 330, 380, PART, 1, t);
  const tags = [[520, 380, 0.5], [640, 600, 0.9], [790, 460, 1.3]];
  tags.forEach(([x, y, t0], i) => { const a = popAt(t, t0); if (a > 0) { line(g, [[x, y + 30], [640 + (i - 1) * 60, y + 120]], 4, INK); pill(g, 'CLUE', x, y, a, { size: 34, bg: YEL }); } });
  const ak = ease.inOut(prog(t, wt(info, 'change', 3.0) - 0.8, wt(info, 'change', 3.0)));
  if (ak > 0) arrow(g, 980, 560, 1340, 560, ak, INK, 10);
  const wk = pb(info, 'change', 3.0, t); if (wk > 0) { g.save(); g.translate(1520, 640); g.scale(wk, wk); wrench(g, 0, 0, 1.4, '#8a93ab'); g.restore(); pill(g, 'FIX', 1520, 760, wk, { size: 46, bg: '#9be09a' }); }
});

S('h07', 'stage', (g, t) => {
  box(g, 80, 820, 1760, 24, 6, '#9a7a50');
  FAILS.forEach((f, i) => {
    const x = 230 + i * 243, a = popAt(t, 0.2 + i * 0.25);
    if (a <= 0) return;
    g.save(); g.translate(x, 812); g.scale(a, a); failIcon(g, f.key, 0, 0, 0.78, t); g.restore();
    pill(g, '?', x, 470, a, { size: 46, bg: CREAM });
    hand(g, '#' + f.n, x, 900, { size: 54, alpha: clamp(a) });
  });
}, [1.0, 1.05, 0, 0, 0, -10]);

S('h08', 'paper', (g, t, info) => {
  const P = [['WHAT IT LOOKS LIKE', 'looks', 380, 1.2], ["WHAT'S GOING ON", 'inside', 960, 2.4], ['HOW TO FIX IT', 'fix', 1540, 3.6]];
  P.forEach(([label, w, x, fb], i) => {
    const a = pb(info, w, fb, t); if (a <= 0) return;
    g.save(); g.translate(x, 520); g.scale(a, a); g.rotate((i - 1) * 0.03);
    box(g, -250, -260, 500, 520, 26, CREAM);
    if (i === 0) eye(g, 0, -20, 1.6); else if (i === 1) { gear(g, -50, -20, 80, '#8a93ab', t, 10); gear(g, 80, 60, 50, '#ffb020', -t * 1.6, 8); } else wrench(g, 0, 90, 1.3, '#8a93ab');
    g.restore(); pill(g, label, x, 860, a, { size: 36, bg: YEL });
  });
});

S('h09', 'paper', (g, t, info) => {
  const t1 = wt(info, 'setting', 1.4), t2 = wt(info, 'clean', 3.0);
  slicer(g, 160, 260, 680, [{ label: 'ONE SETTING', v0: 0.3, v1: 0.7, t0: t1 - 0.4, t1: t1 + 0.5 }], t, ease.out(prog(t, 0, 0.3)));
  pill(g, 'ONE SETTING', 500, 760, pw(info, 'setting', 1.4, t), { size: 42 });
  const a = ease.out(prog(t, t2 - 1.0, t2 - 0.6)); if (a > 0) {
    g.save(); g.globalAlpha *= a; box(g, 1060, 560, 700, 40, 10, '#3a4166');
    const sx = 1200 + Math.sin(t * 7) * 200; sponge(g, sx, 520, 1.1, Math.sin(t * 7) * 0.1);
    for (let i = 0; i < 4; i++) { const p = (t * 1.3 + i / 4) % 1; flat(g, 1120 + i * 160, 520 - p * 80, 8 * (1 - p), 8 * (1 - p), '#8fd0f0'); }
    g.restore(); pill(g, '2-MINUTE CLEAN', 1410, 760, pw(info, 'clean', 3.0, t), { size: 42, bg: '#9be09a' });
  }
});

S('h10', 'stage', (g, t) => {
  toon(g, { x: 960, y: GY(), t, look: 0.1, expr: 'o', surprise: 0.4, hands: { back: [-90, -470 + Math.sin(t * 6) * 30], front: [100, -470 - Math.sin(t * 6) * 30] } });
  for (let i = 0; i < 7; i++) { const a = t * 2.2 + i * 0.9, x = 960 + Math.cos(a) * 520, y = 300 + Math.sin(a) * 130; g.save(); g.translate(x, y); g.scale(0.55, 0.55); sticky(g, '#' + (7 - i), 0, 0, Math.sin(a) * 0.2, i % 2 ? YEL : '#ffb3c7', 90, popAt(t, i * 0.12)); g.restore(); }
}, [1.0, 1.06, 0, 0, 0, -20]);

S('h11', 'stage', (g, t, info) => {
  const groups = { spag: 0, warp: 0, foot: 0, shift: 0, string: 1, under: 1 };
  const bx = [720, 1260]; const t1 = wt(info, 'two', 3.0);
  catBox(g, bx[0], 900, 360, 220, '?', '#c9a77a', ease.out(prog(t, 0.2, 0.6)));
  catBox(g, bx[1], 900, 360, 220, '?', '#c9a77a', ease.out(prog(t, 0.3, 0.7)));
  FAILS.forEach((f, i) => {
    const x0 = 230 + i * 243, y0 = 380, gi = groups[f.key];
    const k = gi == null ? 0 : ease.inOut(prog(t, 0.8 + i * 0.3, 1.8 + i * 0.3));
    const x = gi == null ? lerp(x0, 1700, ease.inOut(prog(t, 2.6, 3.4))) : lerp(x0, bx[gi] + ((i % 3) - 1) * 70, k), y = gi == null ? lerp(y0, 640, ease.inOut(prog(t, 2.6, 3.4))) : lerp(y0, 780, k) - Math.sin(k * Math.PI) * 140;
    const s = lerp(0.6, 0.38, k); g.save(); g.translate(x + (gi == null ? Math.sin(t * 30) * 3 : 0), y); g.scale(s, s); failIcon(g, f.key, 0, 0, 1, t); g.restore();
  });
  pill(g, '2 CAUSES', 990, 560, pw(info, 'causes', t1, t), { size: 42, bg: YEL });
  pill(g, '2 HABITS', 990, 470, pw(info, 'habits', t1 + 1.5, t), { size: 42, bg: '#9be09a' });
});

// ---------- #7 GHOSTING ----------
S('g01', 'paper', (g, t) => chapterCard(g, t, 'ghost', 'also called ringing'), [1, 1.04, 0, -10]);

S('g02', 'paper', (g, t, info) => {
  rippleWall(g, 330, 250, 1260, 560, PART, ease.out(prog(t, wt(info, 'ripples', 3.4) - 0.6, wt(info, 'ripples', 3.4) + 0.6)));
  pill(g, 'SHARP CORNER', 1460, 200, pw(info, 'corner', 1.6, t), { size: 36, bg: CREAM });
  pill(g, 'LIKE AN ECHO', 1100, 900, pw(info, 'echo', 5.0, t), { size: 42 });
}, [1.0, 1.1, 0, 60, 0, 0]);

S('g03', 'paper', (g, t, info) => {
  const t2 = wt(info, 'really', 2.3);
  spool(g, 560, 500, 210, '#c7c7d1', { rot: t * 0.6 });
  pill(g, 'MYTH: THE FILAMENT', 560, 830, ease.out(prog(t, 0.2, 0.5)), { size: 40, bg: '#ff8a7e' });
  cross(g, 560, 500, 190, prog(t, t2 - 0.1, t2 + 0.4));
  const a = ease.out(prog(t, t2, t2 + 0.4)); if (a > 0) { g.save(); g.globalAlpha *= a; printer(g, 1400, 880, 0.9, { t, shake: 1.4, headX: Math.sin(t * 8) }); g.restore(); pill(g, 'THE PRINTER SHAKES', 1400, 960, a, { size: 40, bg: YEL }); }
});

S('g04', 'paper', (g, t, info) => {
  // head zips back and forth with sudden stops; frame rings after each stop
  const per = 1.3, ph = (t % per) / per, dirn = Math.floor(t / per) % 2 ? -1 : 1;
  const hx = dirn * lerp(-1, 1, ease.inOut(clamp(ph * 2.4)));
  const since = clamp(ph * 2.4 - 1) * per / 2.4 * 2.4, shake = Math.exp(-since * 4) * (ph > 0.42 ? 1 : 0);
  printer(g, 620, 930, 1.1, { t, headX: hx, shake: shake * 2.2 });
  const wk = ease.out(prog(t, wt(info, 'wall', 5.0) - 0.4, wt(info, 'wall', 5.0) + 0.6));
  if (wk > 0) { g.save(); g.globalAlpha *= wk; rippleWall(g, 1230, 330, 520, 420, PART, wk, 'L'); g.restore(); arrow(g, 1010, 430, 1220, 470, wk, INK, 8); }
  pill(g, 'FAST TURN', 620, 140, pw(info, 'direction', 1.6, t), { size: 40, bg: CREAM });
  pill(g, 'FRAME WOBBLES', 620, 220, pw(info, 'wobbles', 3.0, t), { size: 40, bg: YEL });
});

S('g05', 'workshop', (g, t, info) => {
  printer(g, PCX, DESK, PS, { t, headX: 0 });
  const a = popAt(t, 0.25); g.save(); g.translate(wx(200), wy(-470)); g.scale(a, a); g.rotate(Math.sin(t * 3) * 0.15); wrench(g, 0, 100, 1.1, '#8a93ab'); g.restore();
  pill(g, 'ALL ABOUT THE MACHINE', PCX, 150, pw(info, 'machine', 0.9, t), { size: 42 });
}, [1.3, 1.38, 260, 270, -60, -70], 1);

S('g06', 'paper', (g, t, info) => {
  const t1 = wt(info, 'slow', 0.2), t2 = wt(info, 'acceleration', 2.4);
  slicer(g, 360, 170, 1200, [{ label: 'OUTER WALL SPEED', v0: 0.85, v1: 0.45, t0: t1, t1: t1 + 0.8, arrow: true }, { label: 'ACCELERATION', v0: 0.85, v1: 0.4, t0: t2, t1: t2 + 0.8, arrow: true, col: '#ff8a3d' }], t);
  pill(g, 'HOW HARD IT SPEEDS UP AND STOPS', 960, 850, pw(info, 'speeds', 4.2, t), { size: 38 });
});

S('g07', 'paper', (g, t, info) => {
  const tk = ease.inOut(prog(t, 0.2, 1.2)), sag = lerp(70, 0, tk);
  for (const px of [380, 1540]) { blob(g, px, 520, 80, 80, '#8a93ab'); blob(g, px, 520, 22, 22, '#3a4166'); }
  g.strokeStyle = INK; g.lineWidth = 20; g.beginPath(); g.moveTo(380, 440); g.quadraticCurveTo(960, 440 + sag, 1540, 440); g.moveTo(380, 600); g.quadraticCurveTo(960, 600 + sag, 1540, 600); g.stroke();
  g.strokeStyle = '#3a4166'; g.lineWidth = 13; g.stroke();
  screwdriver(g, 1540, 520, -2.4 + Math.sin(t * 9) * 0.25, 1);
  pill(g, 'BELTS', 960, 230, pw(info, 'belts', 0.6, t), { size: 42 }); pill(g, 'SCREWS', 960, 830, pw(info, 'screws', 1.2, t), { size: 42, bg: CREAM });
});

S('g08', 'stage', (g, t, info) => {
  const ts = wt(info, 'solid', 1.6), m = ease.inOut(prog(t, ts - 0.2, ts + 0.8)), gy = GY() + 10;
  // wobbly table
  const wob = (1 - m) * Math.sin(t * 22) * 0.04;
  g.save(); g.translate(520, gy); g.rotate(wob); box(g, -240, -330, 480, 30, 8, '#c98b4f'); line(g, [[-200, -300], [-230, 0]], 10, '#8a5a34'); line(g, [[200, -300], [240, 0]], 10, '#8a5a34'); g.restore();
  pill(g, 'WOBBLY', 520, 940, ease.out(prog(t, 0.2, 0.5)), { size: 36, bg: '#ff8a7e' });
  // heavy bench
  sbox(g, 1120, gy - 340, 640, 80, 12, '#9a6a3a', 0.15); sbox(g, 1150, gy - 260, 80, 260, 8, '#7a4a24'); sbox(g, 1650, gy - 260, 80, 260, 8, '#7a4a24');
  pill(g, 'SOLID', 1440, 940, pw(info, 'solid', 1.6, t), { size: 36, bg: '#9be09a' });
  const px = lerp(520, 1440, m), py = lerp(gy - 330, gy - 340, m) - Math.sin(m * Math.PI) * 160;
  printer(g, px, py, 0.5, { t, shake: (1 - m) * 1.6, headX: Math.sin(t * 6) });
}, [1.0, 1.04, 0, 20, 0, -10]);

S('g09', 'paper', (g, t, info) => {
  const t1 = wt(info, 'shake', 3.2), t2 = wt(info, 'measure', 4.4), t3 = wt(info, 'adjust', 6.0), t4 = wt(info, 'cancel', 7.0);
  printer(g, 470, 900, 0.72, { t, shake: t > t1 - 0.2 && t < t2 + 1.2 ? 1.6 : 0, headX: Math.sin(t * 5) * 0.6 });
  pill(g, 'VIBRATION CHECK', 470, 180, pw(info, 'vibration', 1.0, t), { size: 40 });
  box(g, 900, 260, 900, 520, 22, CREAM); line(g, [[940, 520], [1760, 520]], 4, '#8a93ab');
  const k1 = prog(t, t2 - 0.2, t2 + 1.2), k2 = prog(t, t3 - 0.2, t3 + 1.0), k3 = ease.inOut(prog(t, t4 - 0.2, t4 + 0.8));
  const W = (sign, k, col, amp) => { if (k <= 0) return; g.strokeStyle = col; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); for (let x = 0; x <= 800 * k; x += 8) g.lineTo(950 + x, 520 + sign * amp * Math.sin(x * 0.045) * Math.exp(-x / 700)); g.stroke(); };
  W(1, k1, RED, 150 * (1 - k3)); W(-1, k2, PETG, 150 * (1 - k3));
  if (k3 > 0.95) { line(g, [[950, 520], [1750, 520]], 9, PART); check(g, 1700, 330, 1.2, popAt(t, t4 + 0.8)); }
  pill(g, 'MEASURE', 1120, 230, pw(info, 'measure', t2, t), { size: 34, bg: '#ff8a7e' }); pill(g, 'CANCEL OUT', 1560, 230, pw(info, 'adjust', t3, t), { size: 34, bg: '#9fc8ef' });
});

S('g10', 'workshop', (g, t, info) => {
  const m = ease.inOut(prog(t, 0, 1.2)), px = lerp(1180, PCX + 120, m);
  printer(g, px, DESK, PS, { t, headX: 0 });
  toon(g, { x: px - 360, y: GY(), t, pose: m < 0.98 && m > 0.02 ? 'walk' : 'stand', look: 0.7, expr: 'smile', hands: { front: [150, -330] } });
  const a = pb(info, 'again', 1.6, t); if (a > 0) { g.save(); g.translate(px, 200); g.scale(a, a); box(g, -230, -50, 460, 100, 50, PART); hand(g, 'RUN THE CHECK AGAIN', 0, 4, { size: 40, color: CREAM }); g.restore(); soft(g, px, 200, 300, PART, 0.3 * a); }
}, [1.05, 1.1, 120, 160, -20, -30]);

S('g11', 'paper', (g, t, info) => {
  const t2 = wt(info, 'next', 2.0);
  const sp = ease.inOut(prog(t, t2 - 0.3, t2 + 0.5)), lx = lerp(960, 560, sp);
  rippleWall(g, lx - 320, 300, 640, 360, PART, 1); eye(g, lx, 220, 0.9);
  pill(g, 'MOSTLY LOOKS', lx, 760, pw(info, 'looks', 1.0, t), { size: 42, bg: CREAM });
  const a = ease.out(prog(t, t2, t2 + 0.5)); if (a > 0) {
    g.save(); g.globalAlpha *= a; boxPart(g, 1380, 760, 300, 220, PART); lid(g, 1380, 420 + Math.sin(t * 3) * 10, 300, PART); g.restore();
    hand(g, '?', 1640, 430, { size: 140 * a, color: RED });
  }
});
