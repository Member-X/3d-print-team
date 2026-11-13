// Vertical Short (1080x1920): "Is Your 3D Print Food Safe?"
// Layout: header at the top, art in the middle (y 450–1230), captions at y 1330, bottom clear for app buttons.
import { E, layer, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { registerShot, INK, cam, wt, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { spool, nozzle, thermo, check, cross, arrow } from '../props.js';
import { sponge, bubbles } from '../fails.js';
import { paper } from '../sets.js';
import { BLUE, STEEL, RED, YEL, CREAM, SLATE, GRN, ORG, BRASS, SS, PLA, PETG, PP, pw, pb, popAt, inAt, popDraw, cutter, starCookie, dough, pcup, dishwasher, tub, stamp, bar } from '../food.js';

const PUREC = '#bfe6c4';
const S = (id, fn, c = [1, 1.05, 0, 0, 0, -10]) => registerShot(id, { draw(g, t, info) { layer(g, cam(t, info.dur, ...c), 1, (g) => { paper(g); fn(g, t, info); }); } });
const title = (g, str, t, col = INK, size = 110, y = 300) => hand(g, str, 540, y, { size, color: col, shadow: col === INK ? null : INK, alpha: ease.out(prog(t, 0, 0.3)) });
const pureSpool = (g, x, y, r, t = 0) => { spool(g, x, y, r, PUREC, { rot: t * 0.5 }); box(g, x - r * 0.62, y - r * 0.2, r * 1.24, r * 0.4, 12, GRN); hand(g, 'PLA PURE', x, y + r * 0.08, { size: r * 0.24, color: CREAM }); };

S('s01', (g, t) => {
  dough(g, 540, 1080, 820, 260);
  const k = Math.abs(Math.sin(Math.min(t, 1.2) * 1.3)); g.save(); g.translate(540, 880 - 100 * (1 - k)); g.scale(1, 0.5); cutter(g, 0, 0, 1.2, PETG); g.restore();
  hand(g, 'SAFE TO', 540, 280, { size: 150, color: BLUE, shadow: INK, alpha: ease.out(prog(t, 0.05, 0.3)) });
  hand(g, 'EAT?', 540, 470, { size: 190, color: YEL, shadow: INK, alpha: ease.out(prog(t, 0.25, 0.5)) });
});

S('s02', (g, t) => {
  title(g, 'THE FILAMENT IS', t, INK, 90, 300); title(g, 'ONLY PART OF IT', t, BLUE, 90, 410);
  spool(g, 540, 820, 230, PLA, { rot: t * 0.5 });
  pill(g, '+ NOZZLE · SURFACE · HEAT', 540, 1180, popAt(t, 0.6), { size: 44, bg: YEL });
});

S('s03', (g, t, info) => {
  spool(g, 540, 820, 230, PETG, { rot: t * 0.4 });
  g.save(); g.translate(540, 520); g.rotate(-0.08); box(g, -300, -70, 600, 140, 14, YEL); g.restore(); hand(g, 'FDA APPROVED', 540, 530, { size: 76 });
  const x = pw(info, 'approved', 1.0, t, 0.5); if (x > 0) line(g, [[260, 560], [lerp(260, 820, x), lerp(560, 480, x)]], 14, RED);
  title(g, 'NOPE', t, RED, 130, 300);
});

S('s04', (g, t, info) => {
  title(g, 'RAW PLASTIC ONLY', t, INK, 96);
  spool(g, 300, 760, 150, PETG); check(g, 300, 980, 1.5, popAt(t, 0.3));
  const p = pw(info, 'print', 2.6, t); popDraw(g, 790, 760, p, (g) => cutter(g, 0, 0, 0.9, PETG)); if (p > 0) hand(g, '?', 790, 1060, { size: 150, color: BLUE, shadow: INK });
});

S('s05', (g, t, info) => {
  title(g, 'PLA', t, PLA, 140);
  const k = ease.inOut(prog(t, 0.2, 2.6)); thermo(g, 260, 1150, 620, lerp(0.2, 0.62, k), RED, [[0.62, '140°F / 60°C', clamp(k * 2 - 1)]]);
  const d = pw(info, 'dishwasher', 4.2, t); if (d > 0) { dishwasher(g, 790, 1200, 0.75, {}); cross(g, 790, 1020, 150, d); }
  else pcup(g, 790, 1150, 1.3, PLA, { droop: ease.inOut(prog(t, 2.0, 3.6)) });
});

S('s06', (g, t) => {
  title(g, 'PETG', t, PETG, 140);
  spool(g, 540, 760, 220, PETG, { rot: t * 0.5 });
  pill(g, 'MORE HEAT: ~175°F / 80°C', 540, 1150, popAt(t, 0.3), { size: 50, bg: '#c9dcf5' });
});

S('s07', (g, t, info) => {
  title(g, 'PP', t, SLATE, 150);
  dishwasher(g, 540, 1080, 1.0, { open: 1, glow: 0.5, t, inside: (g, t) => { g.save(); g.translate(0, -160 + Math.sin(t * 4) * 6); tub(g, 0, 0, 0.9, PP); g.restore(); } });
  check(g, 860, 520, 1.6, popAt(t, 0.6));
  pill(g, 'HARD TO PRINT', 540, 1200, pw(info, 'hard', 2.2, t), { size: 56, bg: '#ffb8a8' });
});

S('s08', (g, t, info) => {
  title(g, 'BRASS NOZZLE', t, BRASS, 110);
  nozzle(g, 540, 1000, 3.2, BRASS);
  pill(g, 'A LITTLE LEAD', 540, 1180, pw(info, 'lead', 1.6, t), { size: 56, bg: '#ffb8a8' });
});

S('s09', (g, t, info) => {
  title(g, 'FOR FOOD:', t, INK, 110);
  const k = ease.inOut(prog(t, 0.2, 1.2)); g.save(); g.translate(lerp(540, 300, k), lerp(900, 1000, k)); g.rotate(-0.4 * k); nozzle(g, 0, 0, 2.0, BRASS); g.restore(); if (k > 0.8) cross(g, 300, 880, 90, inAt(t, 1.0));
  const s = pw(info, 'stainless', 1.4, t); if (s > 0) { g.save(); g.translate(720, lerp(500, 980, ease.out(s))); nozzle(g, 0, 0, 2.6, SS); g.restore(); pill(g, 'STAINLESS STEEL', 720, 1200, s, { size: 50, bg: '#e8ecf4' }); }
});

S('s10', (g, t, info) => {
  title(g, 'BAMBU PLA PURE', t, GRN, 100);
  pureSpool(g, 540, 760, 230, t);
  for (let i = 0; i < 5; i++) check(g, 300 + i * 120, 1080, 1.1, popAt(t, 0.8 + i * 0.2));
  pill(g, 'EU FOOD RULES', 540, 1200, pw(info, 'rules', 2.8, t), { size: 50, bg: YEL });
});

S('s11', (g, t, info) => {
  pureSpool(g, 300, 760, 160, t); check(g, 300, 980, 1.5, popAt(t, 0.3));
  const p = pw(info, 'print', 2.6, t); popDraw(g, 790, 760, p, (g) => cutter(g, 0, 0, 0.9, PUREC)); if (p > 0) hand(g, '?', 790, 1060, { size: 150, color: BLUE, shadow: INK });
  title(g, 'FILAMENT ONLY', t, INK, 100);
  pill(g, 'NOT YOUR PRINT', 540, 1200, p, { size: 50, bg: YEL });
});

S('s12', (g, t, info) => {
  title(g, 'WARM SOAPY WATER', t, BLUE, 92);
  sponge(g, 300, 640, 1.4, 0.1); bubbles(g, 300, 640, t, 1);
  box(g, 560, 1130, 420, 6, 2, INK);
  const d = ease.inOut(prog(t, wt(info, 'ninety', 4.2) - 0.6, wt(info, 'ninety', 4.2) + 0.4));
  bar(g, 660, 1130, 130, lerp(540, 56, d), RED, ''); bar(g, 880, 1130, 130, 56, GRN, '', d);
  if (d > 0.4) pill(g, '~90% FEWER GERMS', 540, 1215, inAt(t, wt(info, 'ninety', 4.2)), { size: 50, bg: YEL });
});

S('s13', (g, t, info) => {
  title(g, 'SHORT, DRY CONTACT', t, INK, 88);
  const holes = []; for (let i = 0; i < 3; i++) if (t > 0.9 + i * 0.8) holes.push([-240 + i * 240, 0]);
  dough(g, 540, 1000, 860, 280, holes);
  const ph = ((t - 0.3) % 0.8) / 0.8, press = t > 0.3 && t < 2.7 ? Math.sin(ph * Math.PI) : 0, idx = Math.min(2, Math.floor(Math.max(0, t - 0.3) / 0.8));
  g.save(); g.translate(300 + idx * 240, 880 - 100 * (1 - press)); g.scale(1, 0.5); cutter(g, 0, 0, 0.7, PUREC); g.restore();
  starCookie(g, 840, 640, 0.6 * popAt(t, 2.4) + 0.01);
});

S('s14', (g, t) => {
  hand(g, 'FULL VIDEO', 540, 560, { size: 140, color: YEL, shadow: INK, alpha: popAt(t, 0.1) });
  hand(g, 'ON MY CHANNEL', 540, 720, { size: 110, color: BLUE, shadow: INK, alpha: popAt(t, 0.3) });
  cutter(g, 540, 1000, 1.0, PETG, Math.sin(t) * 0.1);
});
