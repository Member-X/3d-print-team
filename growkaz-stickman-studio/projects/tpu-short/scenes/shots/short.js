// Vertical Short (1080x1920): "Don't Let TPU Wreck Your Build Plate"
import { E, layer, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { registerShot, INK, cam, wt, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { thermo } from '../props.js';
import { pw } from '../food.js';
import { paper } from '../sets.js';
import { plate, glueStick, popAt, inAt, popDraw, YEL, RED, GRN, BLUE, ORG, CREAM } from '../plates.js';
import { tpuCase, ams, extHolder, TPUC } from '../tpu.js';

const S = (id, fn, c = [1, 1.05, 0, 0, 0, -10]) => registerShot(id, { draw(g, t, info) { layer(g, cam(t, info.dur, ...c), 1, (g) => { paper(g); fn(g, t, info); }); } });
const title = (g, str, t, col = INK, size = 110, y = 300) => hand(g, str, 540, y, { size, color: col, shadow: col === INK ? null : INK, alpha: ease.out(prog(t, 0, 0.3)) });
const tear = (g, x, y, k) => { if (k <= 0) return; g.save(); g.globalAlpha *= clamp(k); g.fillStyle = '#c9cdd8'; g.beginPath(); g.ellipse(x, y, 110, 30, 0, 0, 7); g.fill(); g.restore(); };

S('s01', (g, t) => {
  hand(g, 'TPU vs', 540, 260, { size: 150, color: CREAM, shadow: INK, alpha: popAt(t, 0.05) > 0 ? 1 : 0 });
  hand(g, 'YOUR PLATE', 540, 420, { size: 140, color: YEL, shadow: INK, alpha: ease.out(prog(t, 0.25, 0.5)) });
  const p = ease.inOut(prog(t, 0.6, 3.2)); plate(g, 540, 1080, 860, 200, 'smooth'); tear(g, 380, 1040, ease.out(prog(t, 2.6, 3.4))); tpuCase(g, 600, 1030, 520, 90, TPUC, p * 0.5, { stretch: p });
  lot(g, 'warn', 880, 720, 170, t - 2.8);
});
S('s02', (g, t, info) => { title(g, 'TEXTURED P-E-I', t, '#6b6e80', 100, 300); plate(g, 540, 760, 820, 180, 'textured'); lot(g, 'check', 880, 600, 160, t - 0.6); plate(g, 540, 1080, 820, 180, 'smooth', { glue: inAt(t, wt(info, 'glue', 2.4), 1.0) }); glueStick(g, 880, 1150, 0.8, 0.3); pill(g, 'GLUE ON SMOOTH OR GLASS', 540, 1215, pw(info, 'glue', 2.4, t), { size: 44, bg: YEL }); });
S('s03', (g, t) => { title(g, 'NEVER ON SUPERTACK', t, RED, 90, 300); plate(g, 540, 900, 820, 260, 'cool', { label: 'COOL PLATE SUPERTACK' }); tpuCase(g, 540, 860, 360, 80); lot(g, 'cross', 540, 820, 420, t - 0.6); });
S('s04', (g, t, info) => { title(g, 'KEEP THE BED COOL', t, BLUE, 96, 300); thermo(g, 540, 1080, 560, lerp(0.1, 0.3, inAt(t, 0.3, 1.4)), BLUE, []); pill(g, '86–95°F / 30–35°C', 540, 1215, pw(info, 'eighty', 1.6, t), { size: 54, bg: YEL }); });
S('s05', (g, t, info) => { title(g, 'NOT THE A-M-S', t, RED, 110, 300); ams(g, 540, 720, 0.9, [TPUC, GRN, BLUE, ORG]); lot(g, 'cross', 540, 700, 360, t - 0.6); extHolder(g, 540, 1180, 0.9, TPUC); lot(g, 'check', 800, 900, 150, t - wt(info, 'external', 1.2)); pill(g, 'UNLESS IT SAYS "FOR A-M-S"', 540, 1215, pw(info, 'unless', 3.0, t), { size: 42, bg: CREAM }); });
S('s06', (g, t) => { title(g, 'COOL, THEN PEEL', t, GRN, 100, 300); lot(g, 'clock', 820, 560, 160, t - 0.2); plate(g, 540, 1040, 820, 180, 'textured'); tpuCase(g, 580, 990, 480, 90, TPUC, ease.inOut(prog(t, 1.4, 4.8)) * 0.6); pill(g, 'LOW + SLOW, LIKE A STICKER', 540, 1215, popAt(t, 2.4), { size: 44, bg: YEL }); });
S('s07', (g, t) => {
  hand(g, 'FULL VIDEO', 540, 560, { size: 140, color: YEL, shadow: INK, alpha: popAt(t, 0.1) > 0 ? 1 : 0 });
  hand(g, 'ON MY CHANNEL', 540, 720, { size: 110, color: BLUE, shadow: INK, alpha: popAt(t, 0.3) > 0 ? 1 : 0 });
  tpuCase(g, 540, 1120, 420, 90); lot(g, 'heart', 820, 920, 180, t - 0.6);
});
