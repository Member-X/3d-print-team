// 04 — #2 warping (w01–w11), #1 spaghetti (p01–p10), payoff (y01–y07), outro (o01–o03)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, CAST } from '/engine/sketch-kit.js';
import { spool, printer, thermo, drop, check, cross, arrow, bubble } from '../props.js';
import { PART, PART2, PETG, RED, YEL, CREAM, SLATE, pw, pb, popAt, rnd, block, chip, nest, failIcon, FAILS, chapterCard, magnifier, bigHead, bed, sponge, bubbles, acUnit, enclosure, stopwatch, camIcon, trash, bulb, catBox, bell, dryer, sticky } from '../fails.js';
import { S, PCX, DESK } from '../lib.js';

// ---------- #2 WARPING ----------
S('w01', 'paper', (g, t) => chapterCard(g, t, 'warp'), [1, 1.04, 0, -10]);

function potatoChip(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#f2c14e'; g.beginPath(); g.moveTo(-120, -10); g.quadraticCurveTo(-60, -80, 0, -30); g.quadraticCurveTo(60, 20, 120, -50); g.quadraticCurveTo(80, 60, 0, 40); g.quadraticCurveTo(-80, 40, -120, -10); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); for (let i = 0; i < 5; i++) flat(g, -60 + i * 30, 0 + (i % 2) * 10, 5, 5, '#c98a2a'); g.restore(); }
S('w02', 'paper', (g, t, info) => {
  const lift = ease.inOut(prog(t, wt(info, 'lift', 0.6) - 0.2, wt(info, 'lift', 0.6) + 1.6)) * 110;
  bed(g, 300, 1620, 760); chip(g, 960, 758, 1000, 60, PART, lift);
  pill(g, 'CORNERS LIFT', 960, 220, pw(info, 'lift', 0.6, t), { size: 42, bg: '#ff8a7e' });
  const pk = pb(info, 'potato', 4.6, t); if (pk > 0) potatoChip(g, 1560, 400, pk * 1.1);
}, [1.0, 1.06, 0, 0, 0, 10]);

S('w03', 'paper', (g, t, info) => {
  bed(g, 420, 1500, 860);
  const tl = wt(info, 'Each', 1.6), n = 1 + Math.floor(clamp((t - tl) / 0.6) * 5), adds = pw(info, 'adds', 3.8, t);
  for (let i = 0; i < Math.min(n, 6); i++) { const y = 856 - i * 64; box(g, 600 + i * 4, y - 60, 720 - i * 8, 58, 8, mix2(i)); }
  for (let i = 0; i < Math.min(n, 6); i++) { const y = 826 - i * 64, L = 50 + adds * i * 16; line(g, [[560 - L, y], [560, y]], 7, PETG); line(g, [[540, y - 14], [560, y], [540, y + 14]], 7, PETG); line(g, [[1360 + L, y], [1360, y]], 7, PETG); line(g, [[1380, y - 14], [1360, y], [1380, y + 14]], 7, PETG); }
  pill(g, 'SHRINKS AS IT COOLS', 960, 160, pw(info, 'shrinks', 0.4, t), { size: 42, bg: '#9fc8ef' });
  pill(g, 'IT ADDS UP', 960, 260, adds, { size: 40, bg: YEL });
});
function mix2(i) { return shade(PART, -0.02 * i); }

S('w04', 'paper', (g, t, info) => {
  const tg = wt(info, 'give', 2.4), lift = ease.out(prog(t, tg - 0.2, tg + 1.0)) * 90;
  bed(g, 200, 1720, 780); chip(g, 960, 778, 1300, 50, PART, lift);
  for (const [x, d] of [[330, 1], [1590, -1]]) { const L = 130; line(g, [[x + d * L, 640], [x, 640]], 12, RED); line(g, [[x + d * 26, 618], [x, 640], [x + d * 26, 662]], 12, RED); }
  line(g, [[960 - 60, 640], [960 - 10, 640]], 6, PETG); line(g, [[960 + 60, 640], [960 + 10, 640]], 6, PETG);
  pill(g, 'BIG FLAT PARTS', 960, 200, pw(info, 'flat', 0.5, t), { size: 42 });
  pill(g, 'CORNERS GIVE FIRST', 960, 920, pw(info, 'corners', tg - 0.4, t), { size: 42, bg: '#ff8a7e' });
});

S('w05', 'paper', (g, t, info) => {
  pill(g, 'MATERIAL MATTERS', 960, 140, pw(info, 'material', 0.2, t), { size: 44 });
  const a = pw(info, 'PLA', 1.4, t); if (a > 0) { g.save(); g.globalAlpha *= a; bed(g, 460, 1460, 700); chip(g, 960, 698, 800, 50, PART, ease.out(prog(t, 1.6, 2.6)) * 16); g.restore(); pill(g, 'PLA: A LITTLE', 960, 560, a, { size: 42, bg: '#9be09a' }); }
  pill(g, 'BIG PARTS', 760, 860, pw(info, 'big', 3.6, t), { size: 38, bg: CREAM }); pill(g, 'DIRTY BED', 1160, 860, pw(info, 'dirty', 4.6, t), { size: 38, bg: CREAM });
});

S('w06', 'paper', (g, t, info) => {
  const C = [['ABS', PART2, 'ABS', 0.3, 480], ['ASA', YEL, 'ASA', 0.8, 960], ['NYLON', '#e8dcc0', 'Nylon', 3.6, 1440]];
  C.forEach(([lab, col, w, fb, x]) => { const a = pw(info, w, fb, t); if (a <= 0) return; g.save(); g.globalAlpha *= a; bed(g, x - 220, x + 220, 640); chip(g, x, 638, 380, 40, col, ease.out(prog(t, wt(info, w, fb), wt(info, w, fb) + 1.0)) * 80); g.restore(); pill(g, lab, x, 760, a, { size: 42, bg: col }); });
  pill(g, 'THE CLASSIC WARPERS', 720, 220, pw(info, 'classic', 2.2, t), { size: 40, bg: '#ff8a7e' });
});

S('w07', 'paper', (g, t, info) => {
  const to = wt(info, 'oil', 1.6), tw = wt(info, 'wash', 4.2), ct = ease.inOut(prog(t, tw, tw + 1.6));
  box(g, 360, 380, 1200, 560, 30, '#3a4166'); box(g, 390, 410, 1140, 500, 20, '#5a6390');
  pill(g, 'CLEAN BED', 960, 140, pw(info, 'clean', 0.3, t), { size: 44, bg: '#9be09a' });
  const fa = pw(info, 'oil', to, t) * (1 - ct); if (fa > 0) { g.save(); g.globalAlpha *= fa; for (let i = 0; i < 6; i++) { g.strokeStyle = alpha('#c9b48a', 0.8); g.lineWidth = 5; g.beginPath(); g.ellipse(900, 640, 30 + i * 16, 44 + i * 18, 0.2, 0, 7); g.stroke(); } g.restore(); pill(g, 'FINGER OILS', 900, 330, fa, { size: 38, bg: '#ff8a7e' }); }
  if (t > tw - 0.3) { sponge(g, 900 + Math.sin(t * 8) * 160, 620, 1.2, Math.sin(t * 8) * 0.1); bubbles(g, 900, 600, t, 1 - ct * 0.5); }
  pill(g, 'DISH SOAP + WATER', 960, 1000, pw(info, 'soap', 5.0, t), { size: 40, bg: '#9fc8ef' });
  const nt = pw(info, 'touch', 7.2, t); if (nt > 0) { blob(g, 1560, 330, 50, 60, CAST.you.skin); cross(g, 1560, 330, 70, nt); }
});

S('w08', 'paper', (g, t, info) => {
  thermo(g, 520, 820, 520, lerp(0.3, 0.55, ease.inOut(prog(t, 0.3, 1.5))), RED);
  bed(g, 900, 1640, 760, '#3a4166', 0.6); block(g, 1270, 760, 360, 60, PART);
  pill(g, 'RIGHT TEMPERATURE', 1270, 160, pw(info, 'temperature', 2.0, t), { size: 40 });
  const a = pb(info, 'fahrenheit', 4.8, t); if (a > 0) { g.save(); g.translate(1270, 420); g.scale(a, a); box(g, -260, -90, 520, 180, 34, CREAM); hand(g, '140°F / 60°C', 0, 6, { size: 74 }); g.restore(); pill(g, 'FOR PLA', 1270, 560, a, { size: 36, bg: '#9be09a' }); }
});

S('w09', 'paper', (g, t, info) => {
  const tb = wt(info, 'brim', 0.6), bk = ease.out(prog(t, tb, tb + 1.0)), tp = wt(info, 'peels', 6.4), pk = ease.inOut(prog(t, tp - 0.3, tp + 0.8));
  bed(g, 300, 1620, 820);
  if (bk > 0) { g.save(); g.globalAlpha *= 1 - pk; g.translate(0, -pk * 140); box(g, lerp(960, 700, bk), 796, lerp(0, 520, bk), 22, 8, shade(PART, 0.25)); g.restore(); }
  if (bk > 0) { g.save(); g.globalAlpha *= 1 - pk; g.translate(0, -pk * 140); box(g, 960, 796, lerp(0, 260, bk), 22, 8, shade(PART, 0.25)); g.restore(); }
  block(g, 960, 816, 380, 260, PART);
  pill(g, 'BRIM', 960, 180, pw(info, 'brim', tb, t), { size: 46 });
  pill(g, 'MORE TO HOLD ON TO', 960, 920, pw(info, 'hold', 4.6, t), { size: 38, bg: YEL });
  pill(g, 'PEELS OFF AFTER', 1460, 600, pw(info, 'peels', tp, t), { size: 36, bg: '#9be09a' });
});

S('w10', 'workshop', (g, t, info) => {
  const tc = wt(info, 'curl', 4.6), lift = ease.out(prog(t, tc - 0.6, tc + 0.6)) * 50;
  printer(g, PCX, DESK, 0.78, { t, headX: Math.sin(t * 3) * 0.6, part: (g) => chip(g, 0, -122, 240, 26, PART, lift) });
  const on = pw(info, 'conditioner', 2.0, t); acUnit(g, 680, 260, 0.9, t, on);
  pill(g, 'DRAFTS', 680, 110, pw(info, 'drafts', 0.6, t), { size: 42, bg: '#9fc8ef' });
  pill(g, 'STARTS A CURL', PCX, 860, pw(info, 'curl', tc, t), { size: 38, bg: '#ff8a7e' });
}, [1.05, 1.1, 40, 60, -30, -40]);

S('w11', 'workshop', (g, t, info) => {
  const te = wt(info, 'enclosure', 1.2), k = prog(t, te - 0.2, te + 0.6), warm = pw(info, 'warm', 3.0, t, 0.8);
  printer(g, PCX, DESK, 0.78, { t, headX: Math.sin(t * 3) * 0.6, part: (g) => chip(g, 0, -122, 240, 26, PART2, 0) });
  enclosure(g, PCX, DESK + 4, 0.86, k, warm);
  pill(g, 'ENCLOSURE', PCX, 110, pw(info, 'enclosure', te, t), { size: 42 });
  pill(g, 'SLOW, EVEN COOLING', PCX, 900, pw(info, 'slowly', 4.4, t), { size: 38, bg: YEL });
}, [1.15, 1.22, 200, 210, -40, -50]);

// ---------- #1 SPAGHETTI ----------
S('p01', 'paper', (g, t) => chapterCard(g, t, 'spag', 'the bird\'s nest'), [1, 1.04, 0, -10]);

S('p02', 'paper', (g, t, info) => {
  const tt = wt(info, 'tips', 2.6), k = ease.in(prog(t, tt - 0.5, tt + 0.1));
  bed(g, 300, 1620, 860);
  g.save(); g.translate(1050, 860); g.rotate(k * 1.5708); block(g, -90, 0, 180, 420, PART); g.restore();
  bigHead(g, 870 + Math.sin(t * 4) * 60, 860 - 420 - 10, 0.85);
  const a = pw(info, 'idea', 4.0, t); if (a > 0) { bubble(g, 1400, 300, 300, 200, a, [-1, 1]); hand(g, '?', 1400, 300, { size: 130, alpha: a, color: RED }); }
  pill(g, 'COMES LOOSE', 600, 200, pw(info, 'loose', 1.4, t), { size: 40, bg: '#ff8a7e' });
});

S('p03', 'paper', (g, t, info) => {
  const k = clamp(0.15 + t / info.dur * 0.85); bed(g, 300, 1620, 900);
  nest(g, 960, 760, 300 * Math.sqrt(k), PART, k, t);
  const hx = 960 + Math.sin(t * 3.3) * 260, hy = 360; bigHead(g, hx, hy, 0.9);
  curve(g, [hx, hy], [hx + Math.sin(t * 9) * 80, hy + 160], [960 + Math.sin(t * 2) * 200, 680], 5, PART);
  pill(g, 'THIN AIR', 960, 120, pw(info, 'thin', 1.6, t), { size: 42 });
  pill(g, 'LAYER AFTER LAYER', 1500, 560, pw(info, 'layer', 2.6, t), { size: 36, bg: CREAM });
});

S('p04', 'paper', (g, t, info) => {
  const k = ease.out(prog(t, 0.6, 2.6));
  bigHead(g, 960, 640, 1.6);
  if (k > 0) { g.save(); g.globalAlpha *= 0.95; nest(g, 960, 560, 260 * k, PART, 0.6 * k + 0.2, t); g.restore(); }
  pill(g, 'BIG CLEANUP', 960, 940, pw(info, 'cleanup', 3.2, t), { size: 46, bg: '#ff8a7e' });
});

S('p05', 'paper', (g, t, info) => {
  pill(g, 'GRIP', 960, 110, pw(info, 'grip', 1.2, t), { size: 46 });
  const P = [['WEAK FIRST LAYER', 'first', 2.2], ['A LITTLE WARP', 'warped', 3.4], ['KNOCKED LOOSE', 'knocked', 5.0]];
  P.forEach(([lab, w, fb], i) => {
    const a = pb(info, w, fb, t); if (a <= 0) return; const x = 380 + i * 580, tt = t - wt(info, w, fb);
    g.save(); g.translate(x, 560); g.scale(a, a); box(g, -250, -260, 500, 460, 26, CREAM); bed(g, -200, 200, 100);
    if (i === 0) { block(g, 0, 90, 220, 140, PART); g.setLineDash([10, 8]); g.strokeStyle = RED; g.lineWidth = 4; g.beginPath(); g.moveTo(-110, 96); g.lineTo(110, 96); g.stroke(); g.setLineDash([]); }
    if (i === 1) chip(g, 0, 98, 260, 40, PART, 30);
    if (i === 2) { g.save(); g.translate(tt > 0.4 ? 40 : 0, 0); g.rotate(tt > 0.4 ? 0.3 : 0); chip(g, 0, 98, 260, 40, PART, 30); g.restore(); bigHead(g, -150 + clamp(tt / 0.4) * 60, 40, 0.5); }
    g.restore(); pill(g, (i + 1) + '. ' + lab, x, 860, a, { size: 36, bg: i === 2 ? '#ff8a7e' : YEL });
  });
});

S('p06', 'paper', (g, t, info) => {
  const tb = wt(info, 'brim', 4.8), bk = ease.out(prog(t, tb - 0.1, tb + 0.6)), wob = (1 - bk) * Math.sin(t * 5) * 0.08;
  bed(g, 400, 1520, 880);
  if (bk > 0) box(g, 960 - 160 * bk, 866, 320 * bk, 14, 6, shade(PART, 0.1));
  g.save(); g.translate(960, 880); g.rotate(wob); block(g, 0, 0, 70, 560, PART); g.restore();
  pill(g, 'TINY FOOTPRINT', 1340, 820, pw(info, 'footprint', 2.0, t), { size: 38, bg: '#ff8a7e' });
  pill(g, 'LOTS OF LEVERAGE', 1340, 360, pw(info, 'leverage', 3.6, t), { size: 38, bg: YEL });
  pill(g, 'BRIM HELPS', 560, 600, pw(info, 'brim', tb, t), { size: 38, bg: '#9be09a' });
});

function overhang(g, x, by, col, noodles = 0, t = 0) {
  block(g, x, by, 180, 380, col);
  if (noodles < 0.05) block(g, x + 250, by - 300, 320, 80, col, { r: 6 });
  else { block(g, x + 150, by - 300, 120, 80 * (1 - noodles) + 20, col); g.save(); g.globalAlpha *= noodles; for (let i = 0; i < 9; i++) { const xx = x + 220 + i * 34; g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(xx, by - 330); for (let k = 0; k < 6; k++) g.lineTo(xx + Math.sin(k * 1.7 + i) * 18, by - 330 + k * 40 * noodles + Math.sin(t * 2 + i) * 4); g.stroke(); g.strokeStyle = col; g.lineWidth = 5; g.stroke(); } g.restore(); }
}
S('p07', 'paper', (g, t, info) => {
  const tn = wt(info, 'noodles', 8.6), nk = ease.inOut(prog(t, tn - 1.2, tn + 0.3));
  bed(g, 300, 1620, 860); overhang(g, 760, 860, PART, nk, t);
  pill(g, 'OVERHANG', 1060, 300, pw(info, 'overhang', 1.0, t), { size: 42 });
  const ea = pw(info, 'empty', 4.4, t); if (ea > 0) { g.save(); g.globalAlpha *= ea; g.setLineDash([12, 10]); g.strokeStyle = RED; g.lineWidth = 4; g.strokeRect(900, 640, 320, 210); g.setLineDash([]); g.restore(); pill(g, 'NOTHING UNDER IT', 1060, 760, ea, { size: 36, bg: '#ff8a7e' }); }
  pill(g, 'NOODLES', 1420, 540, pw(info, 'noodles', tn, t), { size: 42, bg: '#ff8a7e' });
});

S('p08', 'paper', (g, t, info) => {
  const ts = wt(info, 'support', 3.4), sk = ease.out(prog(t, ts - 0.4, ts + 0.8));
  bed(g, 300, 1620, 860); overhang(g, 760, 860, PART, 0, t);
  // 45 degree guide
  g.setLineDash([14, 10]); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(850, 860); g.lineTo(850, 380); g.moveTo(850, 860); g.lineTo(850 + 420, 860 - 420); g.stroke(); g.setLineDash([]);
  g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.arc(850, 860, 160, -Math.PI / 2, -Math.PI / 4); g.stroke();
  hand(g, '45°', 930, 640, { size: 60, color: RED, alpha: pw(info, 'forty', 2.0, t) });
  for (let i = 0; i < 8; i++) { const x = 900 + i * 38, h = (860 - 520) * sk; line(g, [[x, 860], [x, 860 - h]], 4, shade(PART, 0.15)); }
  pill(g, 'SUPPORTS', 1080, 960, pw(info, 'support', ts, t), { size: 42, bg: '#9be09a' });
});

S('p09', 'workshop', (g, t, info) => {
  printer(g, PCX, DESK, 0.78, { t, headX: Math.sin(t * 4) * 0.8, part: (g) => box(g, -150, -128, 300 * clamp(t / 4), 8, 3, PART) });
  toon(g, { x: 900, y: GY(), t, look: 0.9, expr: 'smile', hands: { front: [80, -300] } });
  const sk = pw(info, 'minute', 2.6, t); if (sk > 0) { stopwatch(g, 500, 300, 100, clamp((t - wt(info, 'minute', 2.6)) / 3)); pill(g, '1 MINUTE', 500, 450, sk, { size: 40 }); }
  pill(g, 'WATCH THE FIRST LAYER', PCX, 150, pw(info, 'watch', 0.2, t), { size: 40, bg: YEL });
}, [1.05, 1.1, 60, 80, -20, -30]);

S('p10', 'paper', (g, t, info) => {
  const tpz = wt(info, 'pauses', 2.6), tt = wt(info, 'turn', 4.8), ts = wt(info, 'saves', 6.4);
  printer(g, 700, 920, 0.95, { t, headX: t < tpz ? Math.sin(t * 5) : Math.sin(tpz * 5), part: (g) => nest(g, 0, -170, 90, PART, 0.35, 0) });
  camIcon(g, 700, 380, 0.8, Math.sin(t * 6) > 0 ? 1 : 0); line(g, [[700, 430], [700, 470]], 8, '#3a4166');
  const pa = pb(info, 'pauses', tpz, t); if (pa > 0) { g.save(); g.translate(700, 170); g.scale(pa, pa); box(g, -170, -55, 340, 110, 26, RED); hand(g, 'PAUSED', 0, 5, { size: 60, color: CREAM }); g.restore(); }
  const ta = pb(info, 'turn', tt, t); if (ta > 0) { g.save(); g.translate(1400, 360); g.scale(ta, ta); box(g, -110, -50, 220, 100, 50, PART); blob(g, 60, 0, 38, 38, CREAM); g.restore(); pill(g, 'TURN IT ON', 1400, 470, ta, { size: 38 }); }
  const sa = pw(info, 'saves', ts, t); if (sa > 0) { spool(g, 1400, 720, 110, PART, { rot: t }); check(g, 1530, 630, 1, sa); pill(g, 'SAVES FILAMENT', 1400, 900, sa, { size: 38, bg: '#9be09a' }); }
});

// ---------- PAYOFF ----------
// icon positions: row (top), box A (bed & first layer), box B (wet filament), aside (ghost)
const ROWX = (i) => 260 + i * 233, ROWY = 400;
const BOXA = [600, 900], BOXB = [1320, 900];
function payoff(g, t, info, moved, now = {}) {
  catBox(g, BOXA[0], BOXA[1], 460, 240, 'BED & FIRST LAYER', '#c9a77a', 1);
  catBox(g, BOXB[0], BOXB[1], 460, 240, 'WET FILAMENT', '#9fc8ef', 1);
  FAILS.forEach((f, i) => {
    const dest = moved[f.key] || now[f.key]?.[0]; let k = moved[f.key] ? 1 : 0;
    if (now[f.key]) { const [d, w, fb] = now[f.key]; k = ease.inOut(prog(t, wt(info, w, fb) - 0.2, wt(info, w, fb) + 0.6)); }
    const slot = { spag: -1, warp: 0, foot: 1, shift: 0.5, string: -0.5, under: 0.5 }[f.key] || 0;
    let x = ROWX(i), y = ROWY, s = 0.55;
    if (dest === 'A' || dest === 'B') { const B = dest === 'A' ? BOXA : BOXB; const tx = B[0] + slot * 120, ty = B[1] - 150 - (f.key === 'shift' ? 70 : 0); x = lerp(x, tx, k); y = lerp(y, ty, k) - Math.sin(k * Math.PI) * 120; s = lerp(0.55, 0.42, k); }
    if (dest === 'X') { x = lerp(x, 1720, k); y = lerp(y, 640, k); s = lerp(0.55, 0.7, k); }
    const shake = dest === 'X' && k > 0.5 ? Math.sin(t * 30) * 5 : 0;
    g.save(); g.translate(x + shake, y); g.scale(s, s); failIcon(g, f.key, 0, 0, 1, t); g.restore();
  });
}
S('y01', 'stage', (g, t, info) => {
  FAILS.forEach((f, i) => { const a = popAt(t, 0.2 + i * 0.2); if (a <= 0) return; g.save(); g.translate(ROWX(i), 640); g.scale(a * 0.62, a * 0.62); failIcon(g, f.key, 0, 0, 1, t); g.restore(); hand(g, '#' + f.n, ROWX(i), 720, { size: 48, alpha: clamp(a) }); });
  pill(g, 'THE PATTERN', 960, 220, pw(info, 'pattern', 3.0, t), { size: 46, bg: YEL });
});
S('y02', 'stage', (g, t, info) => payoff(g, t, info, {}, { spag: ['A', 'Spaghetti', 0.2], warp: ['A', 'warping', 1.0], foot: ['A', 'elephant', 1.8] }));
S('y03', 'stage', (g, t, info) => { payoff(g, t, info, { spag: 'A', warp: 'A', foot: 'A' }, { shift: ['A', 'bed', 3.6] }); const a = pw(info, 'curled', 1.6, t); if (a > 0) { g.save(); g.globalAlpha *= a; g.translate(ROWX(4) + 90, 230); g.scale(0.4, 0.4); chip(g, 0, 0, 300, 40, PART, 60); g.restore(); pill(g, 'CURLED CORNER', ROWX(4) + 90, 160, a, { size: 32, bg: '#ff8a7e' }); } });
S('y04', 'stage', (g, t, info) => payoff(g, t, info, { spag: 'A', warp: 'A', foot: 'A', shift: 'A' }, { string: ['B', 'Stringing', 0.2], under: ['B', 'under', 1.0] }));
S('y05', 'stage', (g, t, info) => { payoff(g, t, info, { spag: 'A', warp: 'A', foot: 'A', shift: 'A', string: 'B', under: 'B' }, { ghost: ['X', 'ghosting', 0.6] }); pill(g, 'THE ODD ONE OUT', 1680, 400, pw(info, 'odd', 1.4, t), { size: 36, bg: CREAM }); pill(g, 'JUST SHAKING', 1680, 760, pw(info, 'shaking', 3.0, t), { size: 34, bg: YEL }); });

S('y06', 'paper', (g, t, info) => {
  pill(g, 'TWO HABITS', 960, 130, popAt(t, 0.2), { size: 46, bg: YEL }); pill(g, '(KIND OF BORING)', 960, 220, pw(info, 'boring', 2.2, t), { size: 34, bg: CREAM });
  const a = pb(info, 'clean', 3.2, t); if (a > 0) { g.save(); g.translate(600, 560); g.scale(a, a); box(g, -300, -250, 600, 480, 30, CREAM); bed(g, -220, 220, 40); sponge(g, Math.sin(t * 7) * 100, 0, 1, 0); g.restore(); pill(g, 'CLEAN BED', 600, 880, a, { size: 42, bg: '#9be09a' }); }
  const b = pb(info, 'layer', 4.4, t); if (b > 0) { g.save(); g.translate(1320, 560); g.scale(b, b); box(g, -300, -250, 600, 480, 30, CREAM); bed(g, -220, 220, 80); for (let i = 0; i < 6; i++) blob(g, -180 + i * 72, 62, 36, 18, PART); g.restore(); pill(g, 'GOOD FIRST LAYER', 1320, 880, b, { size: 42, bg: '#9be09a' }); }
});

S('y07', 'paper', (g, t, info) => {
  const a = pb(info, 'sealed', 1.2, t); if (a > 0) { g.save(); g.translate(640, 820); g.scale(a, a); box(g, -300, -420, 600, 420, 30, alpha('#cfe8f6', 0.6)); spool(g, -60, -210, 150, PART, { shadow: false }); sbox(g, 120, -160, 120, 140, 14, '#f4f6fb', 0.1); hand(g, 'DRY', 180, -86, { size: 34 }); box(g, -316, -440, 632, 40, 14, '#4f9bd8'); g.restore(); pill(g, 'SEALED BOX + DESICCANT', 640, 920, a, { size: 36, bg: '#9fc8ef' }); }
  const b = pw(info, 'dryer', 3.4, t); if (b > 0) { g.save(); g.globalAlpha *= b; dryer(g, 1380, 820, 1.2, '', 1, t); spool(g, 1380, 600, 120, PART, { shadow: false, rot: t * 0.5 }); g.restore(); pill(g, 'OR A DRYER', 1380, 920, b, { size: 36 }); }
  pill(g, 'KEEP IT DRY', 960, 130, pw(info, 'dry', 0.6, t), { size: 44, bg: YEL });
});

// ---------- OUTRO ----------
S('o01', 'workshop', (g, t, info) => {
  const ts = wt(info, "don't", 0.9), stop = t > ts + 0.6;
  trash(g, 1360, GY(), 1.1);
  const k = ease.inOut(prog(t, 0, ts + 0.6)), x = lerp(700, 1000, k);
  toon(g, { x, y: GY(), t, look: 0.8, expr: stop ? 'o' : 'flat', surprise: stop ? 0.5 : 0, hands: { front: [190, -380] } });
  g.save(); g.translate(x + 200, GY() - 400); g.scale(0.45, 0.45); nest(g, 0, 0, 120, PART, 0.6, 0); g.restore();
  pill(g, 'WAIT!', x + 40, 160, ease.outBack(prog(t, ts + 0.6, ts + 0.9)), { size: 52, bg: YEL });
}, [1.0, 1.05, 0, 20, 0, -10]);

S('o02', 'workshop', (g, t, info) => {
  toon(g, { x: 760, y: GY(), t, look: 0.8, expr: t > wt(info, 'telling', 1.5) ? 'smile' : 'flat', hands: { front: [210, -380] } });
  g.save(); g.translate(1000, 540); g.scale(0.6, 0.6); nest(g, 0, 0, 120, PART, 0.6, 0); g.restore();
  magnifier(g, 1060, 470, 110, (g) => { g.save(); g.translate(1060, 470); g.scale(1.4, 1.4); g.translate(-1060, -470); g.translate(1000, 540); g.scale(0.6, 0.6); nest(g, 0, 0, 120, PART, 0.6, 0); g.restore(); });
  bulb(g, 760, 150, 0.9, pb(info, 'telling', 1.5, t));
  pill(g, 'READ THE CLUES', 1320, 820, pw(info, 'exactly', 2.4, t), { size: 40, bg: YEL });
}, [1.05, 1.1, 0, 30, -20, -20]);

S('o03', 'stage', (g, t, info) => {
  FAILS.forEach((f, i) => { const a = popAt(t, 0.1 + i * 0.1); if (a <= 0) return; const x = 280 + i * 227, y = 380 + Math.abs(i - 3) * 40; g.save(); g.translate(x, y); g.scale(a * 0.45, a * 0.45); failIcon(g, f.key, 0, 0, 1, t); g.restore(); });
  const ca = pw(info, 'comments', 2.4, t); if (ca > 0) { bubble(g, 760, 660, 560, 200, ca, [-1, 1]); hand(g, 'WHICH ONE GETS YOU?', 760, 664, { size: 44, alpha: ca }); }
  const ba = pb(info, 'subscribe', 3.4, t); if (ba > 0) { bell(g, 1400, 680, ba * 1.1, Math.sin(t * 14) * 0.25 * ba); pill(g, 'SUBSCRIBE', 1400, 880, ba, { size: 44, bg: RED, fg: CREAM }); }
});
