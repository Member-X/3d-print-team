// 02 — #6 elephant foot (e01–e11), #5 stringing (s01–s14)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, wt, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { spool, thermo, drop, check, cross, arrow } from '../props.js';
import { PART, PETG, RED, YEL, CREAM, SLATE, pw, pb, popAt, rnd, block, footBlock, stringTowers, chapterCard, slicer, eleFoot, spider, caliper, boxPart, bigHead, bed, dryer, heatGun, stopwatch, steam, bubbles } from '../fails.js';
import { S } from '../lib.js';

// ---------- #6 ELEPHANT FOOT ----------
S('e01', 'paper', (g, t) => chapterCard(g, t, 'foot'), [1, 1.04, 0, -10]);

S('e02', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.3, 1.8)), pk = pw(info, 'puddle', 4.4, t, 0.6);
  if (pk > 0) flat(g, 760, 862, 300 * pk + 40, 26 * pk + 4, alpha(PART, 0.55));
  g.save(); g.translate(760, 860); g.scale(2, 2); footBlock(g, 0, 0, 260, 210, PART, k); g.restore();
  pill(g, 'BULGE', 760, 960, pw(info, 'bulge', 1.0, t), { size: 40, bg: YEL });
  const st = prog(t, 0.1, 0.5); eleFoot(g, 1500, lerp(-200, 900, ease.in(st)), 0.85);
}, [1.0, 1.05, 0, -20]);

S('e03', 'paper', (g, t, info) => {
  boxPart(g, 640, 820, 380, 300, PART);
  const lk = ease.inOut(prog(t, 0.3, 1.2)); g.save(); g.translate(lerp(1500, 1300, lk), 0); box(g, -214, 420, 428, 300, 16, shade(PART, 0.08)); box(g, -214, 420, 428, 40, 12, shade(PART, -0.08)); g.restore();
  const a = pw(info, 'snap', 1.8, t); if (a > 0) { arrow(g, 1080, 470, 840, 470, a, INK, 8); pill(g, 'SNAP FIT', 960, 260, a, { size: 42 }); }
  pill(g, 'BOX', 640, 900, popAt(t, 0.3), { size: 36, bg: CREAM }); pill(g, 'LID', 1300, 800, popAt(t, 0.8), { size: 36, bg: CREAM });
});

S('e04', 'paper', (g, t, info) => {
  const tb = wt(info, 'bottom', 1.7), tw = wt(info, "won't", 4.2);
  const X = 960, BY = 860, W = 380, H = 300;
  footBlock(g, X, BY, W, H, PART, 1); box(g, X - W / 2 + 14, BY - H + 4, W - 28, 14, 6, shade(PART, -0.25));
  // caliper on the top part
  const ca = 1 - ease.out(prog(t, tb - 0.3, tb)); if (ca > 0) { g.save(); g.globalAlpha *= ca; caliper(g, X - W / 2 - 10, BY - H + 120, 1, 0.98); g.restore(); check(g, X + W / 2 + 90, BY - H + 120, 1, popAt(t, 0.6) * ca); }
  // zoom marker on the bottom edge
  const zk = ease.out(prog(t, tb, tb + 0.4)); if (zk > 0) { g.save(); g.globalAlpha *= zk; g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.arc(X + W / 2 + 10, BY - 16, 60, 0, 7); g.stroke(); g.restore(); pill(g, 'A FRACTION OF A MM TOO WIDE', X, 980, zk, { size: 34, bg: '#ff8a7e' }); }
  // sleeve lid slides down and jams on the flare
  const lk = ease.out(prog(t, tw - 1.0, tw - 0.1)), ly = lerp(-100, BY - 60 - 330, lk) + (lk >= 1 ? Math.sin((t - tw) * 40) * 4 * Math.exp(-(t - tw) * 6) : 0);
  if (lk > 0) { box(g, X - W / 2 - 14, ly, W + 28, 330, 14, alpha(shade(PART, 0.12), 0.92)); box(g, X - W / 2 - 14, ly, W + 28, 40, 12, shade(PART, -0.08)); }
  cross(g, X + 330, BY - 420, 80, prog(t, tw, tw + 0.4));
}, [1.0, 1.05, 0, 0, 0, -10]);

S('e05', 'paper', (g, t) => {
  const a = popAt(t, 0.2), b = popAt(t, 0.8);
  if (a > 0) { g.save(); g.translate(620, 520); g.scale(a, a); bigHead(g, 0, 60, 0.9); bed(g, -200, 200, 70); g.restore(); pill(g, 'CAUSE 1', 620, 800, a, { size: 42 }); }
  if (b > 0) { g.save(); g.translate(1300, 520); g.scale(b, b); bed(g, -220, 220, 40, '#3a4166', 1); g.restore(); pill(g, 'CAUSE 2', 1300, 800, b, { size: 42, bg: '#ff8a7e' }); }
});

function beads(g, x0, n, y, rx, ry, col) { for (let i = 0; i < n; i++) blob(g, x0 + i * rx * 1.9, y - ry, rx, ry, col); }
S('e06', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.2, info.dur - 0.4)), n = Math.floor(k * 9);
  bed(g, 300, 1620, 660); beads(g, 420, n, 660, 66, 14, PART);
  const hx = 420 + k * 9 * 66 * 1.9; bigHead(g, hx, 632, 1.1);
  const a = pw(info, 'close', 1.8, t); if (a > 0) { line(g, [[hx + 130, 632], [hx + 130, 660]], 4, RED); pill(g, 'TOO CLOSE', hx + 260, 560, a, { size: 36, bg: '#ff8a7e' }); }
  pill(g, 'SQUISHED FLAT', 960, 880, pw(info, 'squished', 3.0, t), { size: 42, bg: YEL });
}, [1.0, 1.08, 0, 40, 0, 0]);

S('e07', 'paper', (g, t, info) => {
  const hot = ease.out(prog(t, 0.2, 0.8)), k = ease.inOut(prog(t, wt(info, 'presses', 3.6) - 0.8, wt(info, 'presses', 3.6) + 0.8));
  bed(g, 420, 1500, 760, '#3a4166', hot);
  g.save(); g.translate(960, 760); g.scale(1.8, 1.8); footBlock(g, 0, 0, 260, 220, PART, k); g.restore();
  for (const dx of [-140, 0, 140]) { const yy = 250 + Math.sin(t * 4 + dx) * 8; line(g, [[960 + dx, yy - 70], [960 + dx, yy]], 8, INK); line(g, [[960 + dx - 18, yy - 18], [960 + dx, yy], [960 + dx + 18, yy - 18]], 8, INK); }
  pill(g, 'HOT BED', 960, 900, pw(info, 'hot', 0.8, t), { size: 40, bg: '#ff8a7e' });
  pill(g, 'STILL SOFT', 1560, 640, pw(info, 'soft', 2.4, t), { size: 38, bg: YEL });
});

S('e08', 'paper', (g, t, info) => {
  const tr = wt(info, 'raise', 0.5), lift = ease.inOut(prog(t, tr, tr + 0.8));
  bed(g, 300, 1620, 660); const ry = lerp(14, 22, lift), rx = lerp(66, 50, lift);
  const n = 9; for (let i = 0; i < n; i++) blob(g, 440 + i * 2 * 66, 660 - ry, rx, ry, PART);
  bigHead(g, 960, 632 - lift * 24, 1.1);
  if (lift > 0.1) { line(g, [[1130, 620], [1130, 520]], 8, PETG); line(g, [[1110, 545], [1130, 520], [1150, 545]], 8, PETG); }
  pill(g, 'A TINY BIT HIGHER', 1380, 520, pw(info, 'tiny', 1.2, t), { size: 36, bg: CREAM });
  pill(g, 'Z OFFSET', 960, 880, pb(info, 'offset', 4.0, t), { size: 50, bg: YEL });
}, [1.05, 1.1, 0, 0, 0, -10]);

S('e09', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, wt(info, 'drop', 0.6), wt(info, 'drop', 0.6) + 1.0));
  thermo(g, 520, 760, 460, lerp(0.72, 0.6, k), RED);
  bed(g, 900, 1600, 640, '#3a4166', lerp(1, 0.5, k)); g.save(); g.translate(1250, 640); g.scale(1.4, 1.4); footBlock(g, 0, 0, 220, 160, PART, 0.5); g.restore();
  pill(g, 'A FEW DEGREES', 1250, 860, pw(info, 'degrees', 1.8, t), { size: 40 });
});

S('e10', 'paper', (g, t, info) => {
  const ts = wt(info, 'setting', 1.4), tsh = wt(info, 'shrinks', 2.8);
  slicer(g, 120, 300, 860, [{ label: 'ELEPHANT FOOT COMP.', v0: 0, v1: 1, t0: ts, t1: ts + 0.3, toggle: true }], t);
  const k = 1 - ease.inOut(prog(t, tsh, tsh + 1.2));
  g.save(); g.translate(1430, 800); g.scale(1.6, 1.6); footBlock(g, 0, 0, 240, 220, PART, k); g.restore();
  if (k < 1) { g.save(); g.globalAlpha *= (1 - k); g.setLineDash([10, 8]); g.strokeStyle = RED; g.lineWidth = 4; g.strokeRect(1430 - 192 - 42, 800 - 58, 384 + 84, 58); g.setLineDash([]); g.restore(); }
  pill(g, 'TRIMS THE BOTTOM LAYER', 1430, 920, pw(info, 'bottom', 3.6, t), { size: 36, bg: YEL });
});

S('e11', 'paper', (g, t, info) => {
  const bk = ease.inOut(prog(t, wt(info, 'bevel', 2.4) - 0.2, wt(info, 'bevel', 2.4) + 0.8));
  g.save(); g.translate(960, 820); g.scale(2.2, 2.2); footBlock(g, 0, 0, 260, 200, PART, 0.6, bk); g.restore();
  pill(g, 'SMALL BEVEL', 960, 940, pw(info, 'bevel', 2.4, t), { size: 42 });
  check(g, 1340, 420, 1.4, pb(info, 'completely', 3.8, t));
}, [1.0, 1.12, 0, 0, 0, 40]);

// ---------- #5 STRINGING ----------
S('s01', 'paper', (g, t) => chapterCard(g, t, 'string'), [1, 1.04, 0, -10]);

S('s02', 'paper', (g, t, info) => {
  stringTowers(g, 960, 880, 640, 460, PART, ease.out(prog(t, 0.2, 1.6)), t);
  const sd = wt(info, 'spider', 2.6), sk = ease.out(prog(t, sd - 0.2, sd + 0.6)); if (sk > 0) spider(g, 1000, lerp(-40, 560, sk) + Math.sin(t * 3) * 10, 1.2, t);
  pill(g, 'THIN HAIRS', 960, 180, pw(info, 'hairs', 0.6, t), { size: 42 });
}, [1.0, 1.06, 0, 0, 0, -10]);

S('s03', 'paper', (g, t, info) => {
  stringTowers(g, 960, 900, 700, 360, PART, 0, t);
  const th = wt(info, 'hops', 2.0), k = ease.inOut(prog(t, th - 0.4, th + 1.0));
  const x0 = 610, x1 = 1310, top = 900 - 360 - 10, hx = lerp(x0, x1, k), hy = top - Math.sin(k * Math.PI) * 60;
  g.setLineDash([18, 16]); g.strokeStyle = alpha(INK, 0.6); g.lineWidth = 5; g.beginPath(); g.moveTo(x0, top); g.quadraticCurveTo(960, top - 120, x1, top); g.stroke(); g.setLineDash([]);
  bigHead(g, hx, hy, 0.8);
  pill(g, 'TRAVEL MOVE', 960, 180, pw(info, 'travel', 0.8, t), { size: 42 });
  pill(g, 'NOT PRINTING', 960, 960, pw(info, 'without', 3.2, t), { size: 36, bg: CREAM });
});

S('s04', 'paper', (g, t, info) => {
  stringTowers(g, 960, 900, 700, 360, PART, 0, t);
  const k = ease.inOut(prog(t, 0.6, info.dur - 0.4)), x0 = 665, x1 = 1255, top = 540, hx = lerp(x0, x1, k), hy = top - 20;
  // ooze bead at tip then the trailing string
  const oz = pw(info, 'oozing', 0.6, t, 0.5); blob(g, hx, hy + 8 + oz * 14, 10 + oz * 8, 12 + oz * 12, PART);
  if (k > 0) { g.strokeStyle = PART; g.lineWidth = 4; g.beginPath(); g.moveTo(x0 - 50, top + 30); g.quadraticCurveTo((x0 + hx) / 2, top + 60 + k * 30, hx, hy + 14); g.stroke(); }
  bigHead(g, hx, hy, 0.8);
  pill(g, 'OOZE', hx + 150, 420, pw(info, 'oozing', 0.6, t), { size: 40, bg: YEL });
  pill(g, 'DRAGGED INTO A STRING', 960, 960, pw(info, 'drags', 2.6, t), { size: 38 });
});

S('s05', 'paper', (g, t, info) => {
  spool(g, 620, 500, 220, PETG, { rot: t * 0.8 });
  pill(g, 'PETG', 620, 830, popAt(t, 0.1), { size: 48, bg: '#9fc8ef' });
  g.save(); g.translate(1350, 760); g.scale(0.9, 0.9); stringTowers(g, 0, 0, 480, 400, PETG, 1, t); g.restore();
  pill(g, 'FAMOUS FOR IT', 1350, 880, pw(info, 'famous', 0.6, t), { size: 40, bg: YEL });
});

S('s06', 'paper', (g, t, info) => {
  thermo(g, 470, 800, 500, 0.86, RED);
  pill(g, 'TEMPERATURE', 470, 180, pw(info, 'temperature', 0.5, t), { size: 40 });
  bigHead(g, 1200, 470, 1.2);
  const rk = pw(info, 'runnier', 2.0, t);
  for (let i = 0; i < 3; i++) { const p = (t * 0.7 + i / 3) % 1; const yy = 480 + p * 330; blob(g, 1200, yy, 16 + rk * 8, 22 + rk * 18 * p, PART); }
  pill(g, 'HOTTER = RUNNIER', 1200, 900, rk, { size: 40, bg: YEL });
});

S('s07', 'paper', (g, t, info) => {
  const tl = wt(info, 'lowering', 0.4), k = ease.inOut(prog(t, tl, tl + 1.2));
  thermo(g, 560, 800, 500, lerp(0.86, 0.76, k), RED);
  if (k > 0.1) { line(g, [[700, 330], [700, 420]], 9, PETG); line(g, [[678, 395], [700, 420], [722, 395]], 9, PETG); }
  const a = pb(info, 'fahrenheit', 2.0, t); if (a > 0) { g.save(); g.translate(1260, 480); g.scale(a, a); box(g, -330, -110, 660, 220, 40, CREAM); hand(g, '−10°F / −5°C', 0, 6, { size: 92 }); g.restore(); }
  pill(g, 'ABOUT', 1260, 300, a, { size: 36, bg: YEL });
});

const LV = ['446°F / 230°C', '437°F / 225°C', '428°F / 220°C', '419°F / 215°C', '410°F / 210°C'];
S('s08', 'paper', (g, t, info) => {
  const tt = wt(info, 'steps', 3.0), BY = 960, LH = 150;
  pill(g, 'TEMPERATURE TOWER', 960, 120, pw(info, 'tower', 0.9, t), { size: 44 });
  for (let i = 0; i < 5; i++) {
    const a = ease.out(prog(t, tt - 0.8 + i * 0.4, tt - 0.4 + i * 0.4)); if (a <= 0) continue;
    const y = BY - i * LH; g.save(); g.globalAlpha *= a;
    block(g, 820, y, 240, LH - 8, PART); block(g, 1160, y, 70, LH - 8, PART);
    const n = [6, 4, 2, 0, 0][i]; for (let s = 0; s < n; s++) { const yy = y - 20 - (s * 17) % (LH - 40); g.strokeStyle = alpha(PART, 0.9); g.lineWidth = 2.4; g.beginPath(); g.moveTo(940, yy); g.quadraticCurveTo(1030, yy + 26 + s * 3, 1125, yy - 4); g.stroke(); }
    g.restore(); hand(g, LV[i], 640, y - LH / 2 + 6, { size: 38, align: 'right', alpha: a });
  }
  const ck = pb(info, 'cleanest', 6.6, t); check(g, 1300, BY - 3 * LH - LH / 2, 1.1, ck);
  pill(g, 'CLEANEST', 1450, BY - 3 * LH - LH / 2, ck, { size: 36, bg: '#9be09a' });
}, [1.0, 1.04, 0, 0, 0, 10]);

S('s09', 'paper', (g, t, info) => {
  const tp = wt(info, 'pulls', 1.9), k = Math.sin(clamp((t - tp) / 1.6) * Math.PI);
  const hx = 960, tipY = 640; line(g, [[hx, 60], [hx, tipY - 250 - k * 0]], 16, PART);
  g.save(); g.translate(0, -k * 50); line(g, [[hx, 200], [hx, tipY - 120]], 16, PART); g.restore();
  bigHead(g, hx, tipY, 1.4);
  if (k > 0.1) { g.save(); g.globalAlpha *= k; line(g, [[1180, 420], [1180, 260]], 10, PETG); line(g, [[1155, 290], [1180, 260], [1205, 290]], 10, PETG); g.restore(); }
  pill(g, 'RETRACTION', 960, 860, pw(info, 'retraction', 0.4, t), { size: 46 });
  pill(g, 'PULLS BACK', 1350, 330, pw(info, 'pulls', 1.9, t), { size: 38, bg: '#9fc8ef' });
  pill(g, 'LESS LEAKS OUT', 960, 960, pw(info, 'leaks', 5.4, t), { size: 36, bg: YEL });
});

S('s10', 'paper', (g, t) => {
  slicer(g, 400, 240, 1120, [{ label: 'RETRACTION DISTANCE', v0: 0.35, v1: 0.5, t0: 0.3, t1: 1.0, arrow: true }, { label: 'RETRACTION SPEED', v0: 0.4, v1: 0.55, t0: 0.6, t1: 1.3, arrow: true, col: '#ff8a3d' }], t);
  pill(g, 'A BIT MORE', 960, 860, popAt(t, 0.5), { size: 42 });
});

S('s11', 'paper', (g, t, info) => {
  spool(g, 760, 520, 230, PART, { rot: t * 0.4 });
  const tw = wt(info, 'water', 4.6), dk = prog(t, tw - 1.8, info.dur);
  for (let i = 0; i < 12; i++) { const a = i * 0.52, p = (dk * 1.6 + rnd(i)) % 1, r = lerp(520, 200, p); if (dk <= 0) continue; drop(g, 760 + Math.cos(a) * r, 520 + Math.sin(a) * r * 0.8, 1.3, '#4f9bd8'); }
  pill(g, 'SOAKED UP WATER', 760, 880, pw(info, 'water', tw, t), { size: 40, bg: '#9fc8ef' });
  const wk = pw(info, 'worse', 0.8, t); if (wk > 0) { g.save(); g.globalAlpha *= wk; g.translate(1480, 760); g.scale(0.7, 0.7); stringTowers(g, 0, 0, 420, 380, PART, 1, t); g.restore(); pill(g, 'WORSE', 1480, 860, wk, { size: 36, bg: '#ff8a7e' }); }
});

S('s12', 'paper', (g, t, info) => {
  bigHead(g, 960, 560, 1.6);
  for (const [w, fb, x, y] of [['pops', 1.0, 700, 520], ['nozzle', 1.6, 1240, 500], ['water', 2.4, 820, 700]]) { const a = pb(info, w, fb, t); if (a > 0) { g.save(); g.translate(x, y); g.scale(a, a); for (let i = 0; i < 8; i++) { const an = i * 0.785; line(g, [[Math.cos(an) * 40, Math.sin(an) * 40], [Math.cos(an) * 70, Math.sin(an) * 70]], 7, YEL); } hand(g, 'POP!', 0, 4, { size: 48, color: RED }); g.restore(); } }
  steam(g, 960, 560, t, pw(info, 'boiling', 2.4, t), '#9fc8ef'); bubbles(g, 960, 600, t, pw(info, 'boiling', 2.4, t));
  pill(g, 'WATER BOILING', 960, 900, pw(info, 'boiling', 2.4, t), { size: 42, bg: '#9fc8ef' });
});

S('s13', 'paper', (g, t, info) => {
  const tf = wt(info, 'fahrenheit', 3.6), ti = ease.inOut(prog(t, 0.4, 1.4));
  dryer(g, 820, 860, 1.4, '120°F / 50°C', pw(info, 'fahrenheit', tf, t), t);
  spool(g, 820, lerp(-200, 620, ti), 150, PART, { rot: t * 0.5, shadow: false });
  pill(g, 'DRY IT', 820, 140, pw(info, 'drying', 0.3, t), { size: 44, bg: '#9be09a' });
  const a = pb(info, 'fahrenheit', tf, t); if (a > 0) { g.save(); g.translate(1460, 420); g.scale(a, a); box(g, -250, -80, 500, 160, 30, CREAM); hand(g, '120°F / 50°C', 0, 6, { size: 66 }); g.restore(); }
  const hk = pw(info, 'hours', 6.0, t); if (hk > 0) { stopwatch(g, 1460, 720, 110, (t - wt(info, 'hours', 6.0)) * 0.6); pill(g, 'A FEW HOURS', 1460, 900, hk, { size: 38 }); }
});

S('s14', 'paper', (g, t, info) => {
  const tg = wt(info, 'heat', 1.6), k = ease.inOut(prog(t, tg, tg + 2.0));
  g.save(); g.translate(960, 900); stringTowers(g, 0, 0, 640, 440, PART, 1 - k, t); g.restore();
  const gx = lerp(560, 1360, k), gy = 330 + Math.sin(t * 5) * 10;
  if (t > tg - 0.4) { soft(g, gx + 30, gy + 150, 140, '#ff8a3d', 0.4); heatGun(g, gx - 200, gy - 40, 0.9, 0.5); }
  pill(g, 'HEAT GUN', 960, 140, pw(info, 'heat', tg, t), { size: 42 });
  check(g, 1500, 520, 1.2, pb(info, 'away', 4.0, t));
});
