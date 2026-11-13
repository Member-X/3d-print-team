// 03 — #4 under-extrusion (u01–u12), re-hook (r01), #3 layer shift (l01–l13)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, CAST } from '/engine/sketch-kit.js';
import { spool, printer, gear, drop, check, cross, arrow, bubble } from '../props.js';
import { PART, PETG, RED, YEL, CREAM, SLATE, pw, pb, popAt, rnd, block, gappyTower, shiftTower, chip, nest, failIcon, chapterCard, bigHead, bed, motor, speedo, sticky, screwdriver } from '../fails.js';
import { S, SB, PCX, DESK } from '../lib.js';

// ---------- #4 UNDER-EXTRUSION ----------
S('u01', 'paper', (g, t) => chapterCard(g, t, 'under'), [1, 1.04, 0, -10]);

S('u02', 'paper', (g, t, info) => {
  const up = clamp(0.15 + t / (info.dur - 1.2) * 0.85), th = wt(info, 'halfway', 2.0), k = ease.out(prog(t, th, th + 2.5));
  const BY = 940, H = 640; gappyTower(g, 960, BY, 300, H, PART, 0.45, k, up);
  bigHead(g, 960 + Math.sin(t * 5) * 110, BY - H * up - 8, 0.8);
  check(g, 1200, BY - 120, 1, popAt(t, 0.6) * (1 - k * 0.6));
  pill(g, 'GREAT START', 1360, BY - 120, ease.out(prog(t, 0.6, 0.9)), { size: 36, bg: '#9be09a' });
  pill(g, 'THIN WALLS', 640, 480, pw(info, 'thin', 3.0, t), { size: 36, bg: '#ff8a7e' });
  pill(g, 'GAPS', 1290, 420, pw(info, 'gaps', 4.4, t), { size: 36, bg: '#ff8a7e' });
  pill(g, 'HOLES', 640, 340, pw(info, 'holes', 6.4, t), { size: 36, bg: '#ff8a7e' });
}, [1.0, 1.04, 0, 0, 0, -20]);

S('u03', 'paper', (g, t, info) => {
  printer(g, 520, 900, 0.75, { t, headX: Math.sin(t * 3) * 0.5 });
  const a = pw(info, 'thinks', 0.4, t);
  if (a > 0) { bubble(g, 700, 260, 440, 260, a, [-1, 1]); g.save(); g.globalAlpha *= a; line(g, [[560, 260], [840, 260]], 46, PART); g.restore(); }
  pill(g, 'WHAT IT THINKS', 700, 100, a, { size: 36 });
  const b = pw(info, 'less', 2.6, t); if (b > 0) { g.save(); g.globalAlpha *= b; box(g, 1180, 300, 560, 360, 26, CREAM); line(g, [[1260, 480], [1660, 480]], 8, PART); for (let i = 0; i < 6; i++) flat(g, 1300 + i * 70, 480, 6, 4, '#f3ead8'); g.restore(); pill(g, 'WHAT COMES OUT', 1460, 730, b, { size: 36, bg: '#ff8a7e' }); }
});

S('u04', 'workshop', (g, t, info) => {
  printer(g, PCX, DESK, 0.78, { t, headX: 0 });
  const k = ease.inOut(prog(t, 0.2, 1.8)), x = lerp(420, 860, k);
  toon(g, { x, y: GY(), t, pose: k > 0.02 && k < 0.98 ? 'walk' : 'stand', look: 0.8, expr: 'flat', hands: k >= 0.98 ? { front: [90, -560] } : undefined });
  pill(g, 'THE SPOOL', 970, 110, pw(info, 'spool', 1.6, t), { size: 40 });
}, [1.05, 1.12, -40, -60, -40, -60]);

S('u05', 'paper', (g, t, info) => {
  const tt = wt(info, 'tangled', 0.8), tk = ease.out(prog(t, tt, tt + 0.5)), jerk = tk > 0 ? Math.sin(t * 18) * 0.06 : 0;
  spool(g, 520, 520, 220, PART, { rot: tk > 0 ? jerk : t * 0.8 });
  if (tk > 0) { g.save(); g.globalAlpha *= tk; for (let i = 0; i < 12; i++) { g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(470 + rnd(i) * 120, 380 + rnd(i + 5) * 90, 30 + rnd(i + 9) * 30, 18, rnd(i) * 3, 0, 5.5); g.stroke(); g.strokeStyle = shade(PART, -0.1); g.lineWidth = 4; g.stroke(); } g.restore(); }
  // strand to the extruder, taut and straight once snagged
  const sag = tk > 0 ? 0 : 60; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.moveTo(520, 300); g.quadraticCurveTo(960, 300 + sag, 1360, 460); g.stroke(); g.strokeStyle = PART; g.lineWidth = 7; g.stroke();
  sbox(g, 1300, 420, 240, 200, 20, '#4a5068'); gear(g, 1390, 520, 54, '#8a93ab', tk > 0 ? Math.sin(t * 20) * 0.2 : t * 3, 10);
  if (tk > 0) for (let i = 0; i < 3; i++) { const p = (t * 1.4 + i / 3) % 1; flat(g, 1560 + p * 40, 440 - p * 50 + i * 20, 8 * (1 - p), 8 * (1 - p), RED); }
  pill(g, 'SNAGGED', 960, 200, tk, { size: 42, bg: '#ff8a7e' });
  pill(g, "CAN'T PULL IT THROUGH", 1420, 700, pw(info, 'pull', 3.0, t), { size: 34, bg: YEL });
  const hk = pw(info, 'halfway', 5.2, t); if (hk > 0) { g.save(); g.globalAlpha *= hk; gappyTower(g, 960, 960, 150, 260, PART, 0.5, 1); g.restore(); }
});

function ear(g, x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); blob(g, 0, 0, 90, 130, CAST.you.skin); curve(g, [-20, -60], [40, -50], [20, 20], 14, shade(CAST.you.skin, -0.25)); curve(g, [20, 20], [0, 60], [-30, 50], 14, shade(CAST.you.skin, -0.25)); g.restore(); }
S('u06', 'paper', (g, t, info) => {
  const tc = wt(info, 'clicking', 1.4);
  ear(g, 360, 520, 1.1); pill(g, 'LISTEN', 360, 780, pw(info, 'listen', 0.2, t), { size: 40 });
  if (t > tc) for (let i = 0; i < 4; i++) { const p = ((t - tc) * 1.6 + i / 4) % 1; hand(g, 'click', 520 + p * 260, 440 + (i % 2) * 120 - p * 40, { size: 46, color: RED, alpha: 1 - p }); }
  // extruder gears pinching the filament; gear spins, filament doesn't move
  const sl = t > wt(info, 'slipping', 3.4) - 0.2;
  line(g, [[1300, 100], [1300, 980]], 30, PART);
  gear(g, 1180, 520, 100, '#8a93ab', sl ? t * 6 : t * 2, 12); gear(g, 1420, 520, 100, '#8a93ab', sl ? -t * 6 : -t * 2, 12);
  if (sl) for (let i = 0; i < 8; i++) { const p = (t * 1.2 + i / 8) % 1; flat(g, 1300 + (rnd(i) - 0.5) * 80, 520 + p * 220, 5, 5, alpha(PART, 1 - p)); }
  pill(g, 'GEAR SLIPPING', 1300, 760, pw(info, 'slipping', 3.4, t), { size: 40, bg: YEL });
  pill(g, 'BLOCKED FURTHER DOWN', 1300, 860, pw(info, 'blocked', 5.6, t), { size: 36, bg: '#ff8a7e' });
});

function cutNozzle(g, x, y, s, clog = 0, gunk = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  sbox(g, -160, -380, 320, 200, 16, '#c9a24a', 0.15);
  g.fillStyle = '#c9a24a'; g.beginPath(); g.moveTo(-140, -180); g.lineTo(140, -180); g.lineTo(30, 0); g.lineTo(-30, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  box(g, -40, -380, 80, 300, 10, '#f3ead8'); g.fillStyle = '#f3ead8'; g.beginPath(); g.moveTo(-40, -90); g.lineTo(40, -90); g.lineTo(10, 0); g.lineTo(-10, 0); g.closePath(); g.fill();
  box(g, -30, -400, 60, 240, 10, PART);
  if (clog > 0) { blob(g, -4, -110, 34 * clog, 30 * clog, '#4a3a2a'); flat(g, 18, -70, 14 * clog, 12 * clog, '#4a3a2a'); }
  g.restore();
}
S('u07', 'paper', (g, t) => { cutNozzle(g, 960, 860, 1.6, ease.outBack(prog(t, 0.2, 0.6))); pill(g, 'PARTIAL CLOG', 960, 960, popAt(t, 0.3), { size: 44, bg: '#ff8a7e' }); }, [1.0, 1.08, 0, 0, 0, 20]);

S('u08', 'paper', (g, t, info) => {
  pill(g, 'COLD PULL', 960, 110, pw(info, 'cold', 0.4, t), { size: 46 });
  const steps = [['HEAT', 'heat', 2.0, '#ff8a7e'], ['PUSH', 'push', 2.9, YEL], ['COOL', 'cool', 3.8, '#9fc8ef'], ['PULL', 'pull', 4.7, '#9be09a']];
  steps.forEach(([lab, w, fb, col], i) => {
    const a = pb(info, w, fb, t); if (a <= 0) return; const x = 300 + i * 440;
    g.save(); g.translate(x, 560); g.scale(a, a); box(g, -190, -300, 380, 520, 24, CREAM);
    g.save(); g.scale(0.5, 0.5); cutNozzle(g, 0, 300, 1, 0.8); g.restore();
    if (i === 0) soft(g, 0, 50, 140, RED, 0.5);
    if (i === 1) { line(g, [[0, -280], [0, -200]], 8, INK); line(g, [[-16, -222], [0, -200], [16, -222]], 8, INK); }
    if (i === 2) for (const dx of [-110, 110]) for (let k = 0; k < 3; k++) { const an = k * 1.047; line(g, [[dx - Math.cos(an) * 30, -Math.sin(an) * 30], [dx + Math.cos(an) * 30, Math.sin(an) * 30]], 6, PETG); }
    if (i === 3) { const up = ease.out(prog(t, wt(info, 'gunk', 5.6) - 0.6, wt(info, 'gunk', 5.6))) * 120; line(g, [[0, -280], [0, -200]], 8, INK); line(g, [[-16, -258], [0, -280], [16, -258]], 8, INK); g.save(); g.translate(0, -up); box(g, -14, -60, 28, 160, 8, PART); blob(g, 0, 104, 18, 14, '#4a3a2a'); g.restore(); }
    g.restore(); pill(g, (i + 1) + '. ' + lab, x, 860, a, { size: 38, bg: col });
  });
  pill(g, 'GUNK COMES OUT', 960, 980, pw(info, 'gunk', 5.6, t), { size: 36, bg: YEL });
});

S('u09', 'paper', (g, t, info) => {
  const ts = wt(info, 'swap', 2.2), k = ease.inOut(prog(t, ts - 0.4, ts + 0.5));
  g.save(); g.translate(lerp(960, 300, k), lerp(0, 200, k)); g.rotate(-k * 1.2); g.globalAlpha *= 1 - k * 0.5; cutNozzle(g, 0, 760, 1.1, 1); g.restore();
  if (k > 0) { g.save(); g.translate(lerp(1800, 960, k), 0); cutNozzle(g, 0, 760, 1.1, 0); g.restore(); soft(g, lerp(1800, 960, k), 560, 200, YEL, 0.3 * k); }
  pill(g, 'NOZZLES ARE CHEAP', 960, 900, pw(info, 'cheap', 1.2, t), { size: 44, bg: '#9be09a' });
});

function hotend(g, x, y, s, rate, inflow, t) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const off = (t * 120 * inflow) % 60; for (let i = 0; i < 5; i++) { const yy = -360 + ((i * 60 + off) % 300); flat(g, 0, yy, 22, 8, shade(PART, -0.25)); }
  box(g, -22, -380, 44, 300, 10, PART); sbox(g, -120, -120, 240, 140, 18, '#c9a24a', 0.15); soft(g, 0, -50, 160, RED, 0.3);
  line(g, [[0, 30], [0, 30 + 120]], 8 + rate * 22, PART); g.restore();
}
S('u10', 'paper', (g, t, info) => {
  speedo(g, 520, 640, 240, lerp(0.2, 0.55, ease.inOut(prog(t, 0.2, 1.4))));
  pill(g, 'SPEED', 520, 760, pw(info, 'speed', 0.6, t), { size: 42 });
  hotend(g, 1380, 620, 1.3, 1, 1, t);
  pill(g, 'ONLY SO MUCH PER SECOND', 1380, 900, pw(info, 'second', 3.4, t), { size: 36, bg: YEL });
});

S('u11', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.1, 1.0));
  speedo(g, 520, 640, 240, lerp(0.55, 0.97, k)); if (k > 0.8) soft(g, 520, 560, 220, RED, 0.25);
  hotend(g, 1380, 620, 1.3, lerp(1, 0.15, k), lerp(1, 3, k), t);
  pill(g, 'FALLS BEHIND', 1380, 900, pw(info, 'behind', 1.6, t), { size: 42, bg: '#ff8a7e' });
  pill(g, 'EVEN WITH A PERFECT NOZZLE', 960, 160, pw(info, 'perfect', 2.6, t), { size: 34, bg: CREAM });
});

S('u12', 'paper', (g, t, info) => {
  spool(g, 640, 520, 220, PART, { rot: t * 0.4 });
  for (let i = 0; i < 6; i++) drop(g, 500 + i * 60, 300 + Math.sin(t * 3 + i) * 12 + (i % 2) * 30, 1.2, '#4f9bd8');
  pill(g, 'WET FILAMENT', 640, 850, pw(info, 'wet', 0.3, t), { size: 42, bg: '#9fc8ef' });
  const a = pb(info, 'mind', 2.6, t); if (a > 0) { g.save(); g.translate(1400, 500); g.scale(a * 1.4, a * 1.4); sticky(g, 'REMEMBER!', 0, 0, 0.06, YEL, 56); g.restore(); pill(g, 'COMES BACK AT THE END', 1400, 820, pw(info, 'end', 4.4, t), { size: 36 }); }
});

// ---------- RE-HOOK ----------
S('r01', 'stage', (g, t, info) => {
  const t3 = wt(info, 'last', 1.3), flip = ease.inOut(prog(t, t3 - 0.3, t3 + 0.2));
  box(g, 560, 160, 800, 420, 30, '#3a4166'); box(g, 600, 200, 720, 340, 20, '#262b40');
  const num = flip < 0.5 ? '4 DOWN' : '3 LEFT'; const sy = Math.abs(Math.cos(flip * Math.PI));
  g.save(); g.translate(960, 370); g.scale(1, Math.max(0.05, sy)); hand(g, num, 0, 0, { size: 150, color: YEL }); g.restore();
  ['shift', 'warp', 'spag'].forEach((k, i) => { const a = popAt(t, t3 + 0.4 + i * 0.3); if (a <= 0) return; g.save(); g.translate(660 + i * 300, 900); g.scale(a * 0.8, a * 0.8); failIcon(g, k, 0, 0, 1, t); g.restore(); });
  const nk = ease.out(prog(t, wt(info, 'everybody', 5.0) - 1.0, wt(info, 'everybody', 5.0))); if (nk > 0) nest(g, lerp(2150, 1780, nk), 620, 160, PART, 0.8, t);
  pill(g, 'WRECK A WHOLE PRINT', 960, 680, pw(info, 'wreck', 2.6, t), { size: 40, bg: '#ff8a7e' });
});

// ---------- #3 LAYER SHIFT ----------
S('l01', 'paper', (g, t) => chapterCard(g, t, 'shift'), [1, 1.04, 0, -10]);

function books(g, x, y, off) { const cols = ['#e5484d', '#4f9bd8', '#ffd23f', '#5cc46a', '#a66bd8', '#ff8a3d']; cols.forEach((c, i) => { const o = i >= 3 ? off : 0; sbox(g, x - 170 + o + (i % 2) * 12, y - (i + 1) * 62, 340, 56, 8, c, 0.1); }); }
S('l02', 'paper', (g, t, info) => {
  const ts = wt(info, 'suddenly', 1.0), off = ease.outBack(prog(t, ts, ts + 0.25)) * 70;
  const up = clamp(0.35 + t / 2.5 * 0.65); const H = 560 * up;
  if (up < 0.5 || off === 0) block(g, 660, 940, 260, H, PART); else shiftTower(g, 660, 940, 260, H, PART, off, 0.5 * 560 / H);
  bigHead(g, 660 + off + Math.sin(t * 5) * 90, 940 - H - 8, 0.75);
  const bk = pw(info, 'books', 2.6, t); if (bk > 0) { g.save(); g.globalAlpha *= bk; books(g, 1400, 940, ease.outBack(prog(t, wt(info, 'bumped', 3.4), wt(info, 'bumped', 3.4) + 0.3)) * 90); g.restore(); }
  pill(g, 'SIDEWAYS!', 660, 160, pw(info, 'sideways', 1.6, t), { size: 42, bg: '#ff8a7e' });
});

S('l03', 'paper', (g, t, info) => {
  const tw = wt(info, 'wrong', 3.9);
  shiftTower(g, 860, 940, 300, 600, PART, 90, 0.5, ease.out(prog(t, tw, tw + 0.4)));
  check(g, 1150, 820, 1.1, pb(info, 'below', 0.6, t)); check(g, 1240, 520, 1.1, pb(info, 'above', 2.0, t));
  pill(g, 'FINE', 1300, 820, pw(info, 'below', 0.6, t), { size: 36, bg: '#9be09a' }); pill(g, 'FINE', 1390, 520, pw(info, 'above', 2.0, t), { size: 36, bg: '#9be09a' });
  const a = pw(info, 'wrong', tw, t); if (a > 0) { arrow(g, 560, 300, 760, 420, a, RED, 9); pill(g, 'WRONG PLACE', 520, 240, a, { size: 40, bg: '#ff8a7e' }); }
});

S('l04', 'paper', (g, t) => {
  const j = prog(t, 0.2, 0.9); motor(g, 960, 560, 1.4, j > 0 && j < 1 ? 1 - j : 0);
  const a = popAt(t, 0.25); if (a > 0) { g.save(); g.translate(1340, 340); g.scale(a, a); g.rotate(0.1); box(g, -150, -60, 300, 120, 30, RED); hand(g, 'SKIP!', 0, 4, { size: 70, color: CREAM }); g.restore(); }
});

S('l05', 'paper', (g, t, info) => {
  const tl = wt(info, 'lost', 4.4); motor(g, 480, 600, 1.0, 0);
  const n = 1200 + Math.floor(t * 23); box(g, 860, 360, 820, 220, 30, '#262b40'); hand(g, 'STEP ' + n.toLocaleString('en-US'), 1270, 474, { size: 96, color: '#5fe8c8' });
  pill(g, 'COUNTING STEPS', 1270, 280, pw(info, 'counting', 1.4, t), { size: 40 });
  const fk = prog(t, tl - 0.4, tl + 0.8); if (fk > 0) { g.save(); g.translate(1270, lerp(640, 1000, ease.in(fk))); g.rotate(fk * 3); box(g, -40, -30, 80, 60, 10, YEL); hand(g, '1', 0, 4, { size: 40 }); g.restore(); }
  pill(g, 'NOBODY NOTICES', 1270, 700, pw(info, "can't", 3.2, t), { size: 36, bg: '#ff8a7e' });
});

S('l06', 'paper', (g, t, info) => {
  printer(g, 760, 940, 1.0, { t, headX: Math.sin(t * 4) * 0.5 + 0.35, part: (g) => shiftTower(g, 0, -120, 130, 200, PART, 50, 0.5, 1) });
  for (let i = 0; i < 3; i++) { const p = (t * 0.6 + i / 3) % 1; hand(g, i % 2 ? '♪' : '♫', 1060 + p * 160, 380 - p * 220, { size: 70, alpha: 1 - p }); }
  pill(g, 'TOTALLY CONFIDENT', 1440, 520, pw(info, 'confident', 1.4, t), { size: 40, bg: YEL });
});

function pulley(g, x, y, r, rot, screwOut = 0) { blob(g, x, y, r, r, '#8a93ab'); for (let i = 0; i < 16; i++) { const a = rot + i * 0.3927; flat(g, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, r * 0.07, r * 0.07, '#5a6390'); } blob(g, x, y, r * 0.35, r * 0.35, '#5a6390'); box(g, x - r * 0.12, y - r - 30 - screwOut, r * 0.24, 40 + r * 0.1, 6, '#3a4166'); }
S('l07', 'paper', (g, t, info) => {
  pill(g, 'USUAL REASONS', 960, 110, popAt(t, 0.2), { size: 44 });
  const sl = t > wt(info, 'belt', 1.6);
  pulley(g, 520, 560, 130, t * 4); pulley(g, 1400, 560, 90, sl ? t * 0.8 : t * 5.8);
  const sag = sl ? 40 : 0; g.strokeStyle = INK; g.lineWidth = 22; g.beginPath(); g.moveTo(520, 430); g.quadraticCurveTo(960, 450 + sag, 1400, 470); g.moveTo(520, 690); g.quadraticCurveTo(960, 690 + sag * 1.6, 1400, 650); g.stroke(); g.strokeStyle = '#3a4166'; g.lineWidth = 15; g.stroke();
  pill(g, '1. LOOSE BELT', 960, 880, pw(info, 'belt', 1.6, t), { size: 42, bg: '#ff8a7e' });
});

S('l08', 'paper', (g, t, info) => {
  const out = ease.inOut(prog(t, 0.6, 2.0)) * 60;
  pulley(g, 960, 640, 240, t * 1.5, out); g.save(); g.translate(960, 640 - 240 - 30 - out); g.rotate(t * 6); line(g, [[-16, 0], [16, 0]], 5, '#8a93ab'); g.restore();
  pill(g, '2. LOOSE PULLEY SCREW', 960, 960, pw(info, 'screw', 0.5, t), { size: 40, bg: '#ff8a7e' });
}, [1.0, 1.1, 0, 0, 0, -40]);

S('l09', 'paper', (g, t, info) => {
  speedo(g, 640, 660, 260, lerp(0.6, 0.97, ease.inOut(prog(t, 0, 0.9))));
  motor(g, 1340, 560, 1.0, Math.sin(t * 30) > 0 ? 0.3 : 0); for (let i = 0; i < 3; i++) drop(g, 1220 + i * 110, 380 + ((t * 120 + i * 40) % 120), 1.2, '#8fd0f0');
  pill(g, '3. TOO FAST FOR THE MOTORS', 960, 960, pw(info, 'faster', 0.6, t), { size: 40, bg: '#ff8a7e' });
});

S('l10', 'paper', (g, t, info) => {
  const tc = wt(info, 'crashed', 0.6), hit = tc + 0.6, k = ease.inOut(prog(t, 0, hit)), after = t > hit;
  bed(g, 300, 1620, 820);
  const bump = after ? ease.out(prog(t, hit, hit + 0.3)) * 40 : 0;
  chip(g, 1160 + bump, 810, 560, 50, PART, pw(info, 'curled', 2.8, t) * 0 + 60);
  bigHead(g, lerp(500, 880, k) - (after ? 30 : 0), 700, 1.0);
  if (after) { const a = popAt(t, hit); g.save(); g.translate(930, 640); g.scale(a, a); for (let i = 0; i < 8; i++) { const an = i * 0.785; line(g, [[Math.cos(an) * 60, Math.sin(an) * 60], [Math.cos(an) * 110, Math.sin(an) * 110]], 9, YEL); } hand(g, 'BONK', 0, 4, { size: 64, color: RED }); g.restore(); }
  pill(g, '4. CRASHED INTO A CURLED CORNER', 960, 960, pw(info, 'curled', 2.8, t), { size: 38, bg: '#ff8a7e' });
});

S('l11', 'workshop', (g, t, info) => {
  const tp = wt(info, 'push', 2.0), k = Math.sin(clamp((t - tp) / 3.6) * Math.PI * 1.5);
  const p = printer(g, PCX, DESK, 0.78, { t, headX: k * 0.9 });
  // power symbol
  const pa = pw(info, 'off', 1.0, t); if (pa > 0) { g.save(); g.globalAlpha *= pa; blob(g, 820, 220, 60, 60, CREAM); g.strokeStyle = RED; g.lineWidth = 9; g.beginPath(); g.arc(820, 226, 30, -1.1, 4.25); g.stroke(); line(g, [[820, 186], [820, 224]], 9, RED); g.restore(); pill(g, 'POWER OFF', 820, 320, pa, { size: 34, bg: '#ff8a7e' }); }
  if (t > tp - 0.3) { curve(g, [p.headX + 300, 900], [p.headX + 220, 500], [p.headX + 40, p.headY - 30], 40, CAST.you.shirt); blob(g, p.headX + 34, p.headY - 30, 26, 26, CAST.you.skin); }
  pill(g, 'SLOWLY, BY HAND', PCX, 150, pw(info, 'slowly', 1.6, t), { size: 40 });
  const gk = pw(info, 'glide', 4.6, t); if (gk > 0) { check(g, PCX + 250, 230, 1, gk); pill(g, 'SMOOTH, NO TIGHT SPOTS', PCX, 920, gk, { size: 36, bg: '#9be09a' }); }
}, [1.3, 1.36, 260, 270, -60, -70], 1);

S('l12', 'paper', (g, t, info) => {
  const tt = wt(info, 'twang', 3.6), tf = wt(info, 'flop', 4.3), vib = t > 0.8 ? Math.sin(t * 60) * 14 * Math.exp(-(t - 0.8) * 2) : 0;
  pill(g, 'PLUCK IT', 960, 110, pw(info, 'pluck', 0.3, t), { size: 42 });
  for (const px of [180, 820]) blob(g, px, 420, 40, 40, '#8a93ab');
  g.strokeStyle = '#3a4166'; g.lineWidth = 14; g.beginPath(); g.moveTo(180, 420); g.quadraticCurveTo(500, 420 + vib, 820, 420); g.stroke();
  hand(g, 'TWANG!', 500, 300, { size: 64, color: PETG, alpha: pw(info, 'twang', tt, t) }); check(g, 500, 560, 1.1, pb(info, 'firm', 2.6, t)); pill(g, 'FIRM', 500, 660, pw(info, 'firm', 2.6, t), { size: 38, bg: '#9be09a' });
  for (const px of [1100, 1740]) blob(g, px, 420, 40, 40, '#8a93ab');
  const fk = pw(info, 'flop', tf, t); g.strokeStyle = '#3a4166'; g.lineWidth = 14; g.beginPath(); g.moveTo(1100, 420); g.quadraticCurveTo(1420, 420 + 40 + fk * 180, 1740, 420); g.stroke();
  hand(g, 'flop', 1420, 720, { size: 60, color: RED, alpha: fk }); cross(g, 1420, 300, 50, prog(t, tf, tf + 0.4));
});

S('l13', 'paper', (g, t, info) => {
  const tc = wt(info, 'Those', 4.0), z = ease.inOut(prog(t, tc - 0.2, tc + 1.0));
  const items = [['TIGHTEN WHAT\'S LOOSE', 'tighten', 0.2], ['SLOW DOWN A NOTCH', 'speed', 1.4], ['WATCH FOR CURLED CORNERS', 'curled', 2.8]];
  g.save(); g.globalAlpha *= 1 - z; box(g, 380, 200, 760, 640, 26, CREAM);
  items.forEach(([s, w, fb], i) => { const y = 330 + i * 190; box(g, 430, y - 40, 80, 80, 12, '#fff'); if (t > wt(info, w, fb)) check(g, 470, y, 0.9, popAt(t, wt(info, w, fb))); hand(g, s, 550, y + 4, { size: 44, align: 'left' }); });
  g.restore();
  const cx = lerp(1460, 960, z), s = lerp(0.8, 2.2, z); g.save(); g.translate(cx, lerp(620, 700, z)); g.scale(s, s); chip(g, 0, 0, 280, 40, PART, 60); g.restore();
  pill(g, 'WHERE #2 STARTS', 960, 900, pw(info, 'starts', tc + 1.6, t), { size: 42, bg: YEL });
});
