// Vertical Short (1080x1920): "Supports Ruining Your Prints? Check the Gap"
import { E, layer, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { registerShot, INK, cam, blob, flat, box, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { paper } from '../sets.js';
import { popAt, inAt, popDraw, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE, PURP } from '../plates.js';
import { figurine } from '../infill.js';
import { PARTC, SUPC, PETGC, bed, normSup, treeSup, gapXS } from '../supports.js';

const S = (id, fn, c = [1, 1.05, 0, 0, 0, -10]) => registerShot(id, { draw(g, t, info) { layer(g, cam(t, info.dur, ...c), 1, (g) => { paper(g); fn(g, t, info); }); } });
const title = (g, str, t, col = INK, size = 110, y = 300) => hand(g, str, 540, y, { size, color: col, shadow: col === INK ? null : INK, alpha: ease.out(prog(t, 0, 0.3)) });
const scar = (g, x, y, w) => { for (let i = 0; i < 9; i++) line(g, [[x + i * w / 9, y], [x + i * w / 9 + 10, y + 22 + (i % 3) * 10]], 6, shade(PURP, -0.4)); };

S('s01', (g, t) => { const w = 2.2; if (t < w) { box(g, 140, 600, 800, 160, 24, PURP); scar(g, 160, 760, 760); lot(g, 'cross', 540, 480, 180, t - 0.4); title(g, 'UGLY UNDERSIDE?', t, RED, 100, 300); } else { hand(g, 'CHECK THE GAP', 540, 300, { size: 110, color: YEL, shadow: INK, alpha: popAt(t, w) }); gapXS(g, 500, 760, 760, 50, { ruler: true }); } });
S('s02', (g, t) => { title(g, 'THE TOP GAP', t, YEL, 110, 300); gapXS(g, 500, 760, 760, 50, { ruler: true }); pill(g, 'PART', 160, 660, popAt(t, 0.4), { size: 40, bg: '#b6ecb0' }); pill(g, 'SUPPORT', 540, 1090, popAt(t, 0.8), { size: 40, bg: CREAM }); });
S('s03', (g, t) => { title(g, 'TOO SMALL', t, RED, 120, 300); gapXS(g, 500, 760, 760, lerp(40, 4, inAt(t, 0.2, 0.6)), { fuse: inAt(t, 0.8, 0.4) }); pill(g, 'WELDED', 540, 1180, popAt(t, 0.9), { size: 60, bg: '#ffb8a8' }); });
S('s04', (g, t) => { title(g, 'TOO BIG', t, RED, 120, 300); gapXS(g, 500, 700, 760, lerp(30, 90, inAt(t, 0.2, 0.6)), { sag: inAt(t, 0.6, 0.6) * 28 }); pill(g, 'SAGGY', 540, 1180, popAt(t, 0.9), { size: 60, bg: '#ffb8a8' }); });
S('s05', (g, t) => { title(g, '½ TO 1 LAYER', t, GRN, 120, 300); gapXS(g, 500, 760, 760, 26, { ruler: true }); lot(g, 'check', 540, 1150, 160, t - 0.6); pill(g, 'THEN NUDGE IT', 540, 520, popAt(t, 1.8), { size: 50, bg: YEL }); });
S('s06', (g, t) => { title(g, 'TREE FOR SHAPES', t, GRN, 90, 230); figurine(g, 380, 700, 1.1); g.save(); g.translate(380, 700); g.scale(1.1, 1.1); box(g, 60, -190, 200, 40, 20, PURP); g.restore(); bed(g, 540, 700, 820); treeSup(g, 560, 700, [[480, 539], [620, 539]], 1); lot(g, 'check', 880, 460, 110, t - 0.6);
  hand(g, 'NORMAL FOR FLATS', 540, 860, { size: 84, color: BLUE, shadow: INK, alpha: popAt(t, 2.0) }); if (t > 2.0) { box(g, 200, 960, 680, 40, 6, PARTC); box(g, 200, 1000, 40, 200, 6, PARTC); normSup(g, 240, 880, 1000, 1200, { gap: 6 }); bed(g, 540, 1200, 820); lot(g, 'check', 920, 940, 110, t - 2.4); } });
S('s07', (g, t) => { title(g, 'TWO FILAMENTS?', t, PETGC, 100, 280); const k = inAt(t, 4.0, 1.0); g.save(); g.translate(0, -k * 100); box(g, 160, 560, 760, 140, 8, PARTC); g.restore(); box(g, 160, 700, 760, 34, 4, PETGC); normSup(g, 160, 920, 734, 1150, { gap: 0 }); pill(g, 'P-L-A PART', 540, 470, popAt(t, 1.6), { size: 44, bg: '#b6ecb0' }); pill(g, 'P-E-T-G INTERFACE', 540, 800, popAt(t, 2.6), { size: 44, bg: alpha(PETGC, 0.5) }); if (t > 4.6) lot(g, 'check', 900, 480, 120, t - 4.6); });
S('s08', (g, t) => { hand(g, 'FULL VIDEO', 540, 400, { size: 140, color: YEL, shadow: INK, alpha: popAt(t, 0.1) }); hand(g, 'ON MY CHANNEL', 540, 560, { size: 110, color: BLUE, shadow: INK, alpha: popAt(t, 0.3) }); pill(g, 'LIKE', 380, 860, popAt(t, 1.9), { size: 60, bg: YEL }); pill(g, 'SHARE', 700, 860, popAt(t, 2.2), { size: 60, bg: CREAM }); lot(g, 'heart', 540, 1080, 160, t - 2.0); });
