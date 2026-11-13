// Vertical Short (1080x1920): "Smooth or Textured Build Plate?"
// Layout: header at the top, art in the middle (y 450–1230), captions at y 1330, pills at y <= 1215.
import { E, layer, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { registerShot, INK, cam, wt, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { pw, sink } from '../food.js';
import { paper } from '../sets.js';
import { plate, part, glueStick, fingerprint, brimTop, popAt, inAt, popDraw, poly, YEL, RED, GRN, BLUE, ORG, CREAM, PURP, SMOOTH, PART, PETGC, TPUC } from '../plates.js';

const S = (id, fn, c = [1, 1.05, 0, 0, 0, -10]) => registerShot(id, { draw(g, t, info) { layer(g, cam(t, info.dur, ...c), 1, (g) => { paper(g); fn(g, t, info); }); } });
const title = (g, str, t, col = INK, size = 110, y = 300) => hand(g, str, 540, y, { size, color: col, shadow: col === INK ? null : INK, alpha: ease.out(prog(t, 0, 0.3)) });
const flake = (g, x, y, k) => { if (k > 0) { g.save(); g.translate(x, y - 160 * k); g.rotate(k * 0.8); poly(g, [[-40, -10], [30, -20], [44, 14], [-24, 22]], SMOOTH); g.restore(); } };

S('s01', (g, t) => {
  hand(g, "WON'T", 540, 280, { size: 170, color: CREAM, shadow: INK, alpha: popAt(t, 0.05) > 0 ? 1 : 0 });
  hand(g, 'STICK?', 540, 450, { size: 170, color: YEL, shadow: INK, alpha: ease.out(prog(t, 0.25, 0.5)) });
  plate(g, 540, 1080, 820, 180, 'textured'); part(g, 540, 990, 480, 260, ORG, ease.inOut(prog(t, 0.4, 1.8)) * 1.3);
  lot(g, 'warn', 860, 700, 180, t - 1.2);
});
S('s02', (g, t) => { title(g, 'IT STARTS WITH', t, INK, 90, 300); title(g, 'THE BUILD PLATE', t, ORG, 100, 420); popDraw(g, 540, 900, popAt(t, 0.2), (g) => plate(g, 0, 0, 840, 260, 'smooth')); });
S('s03', (g, t, info) => {
  title(g, 'SMOOTH P-E-I', t, SMOOTH, 110, 300);
  plate(g, 540, 1000, 840, 200, 'smooth'); part(g, 540, 920, 420, 240, PART);
  pill(g, 'SHINY BOTTOM · GRIPS PLA', 540, 1215, pw(info, 'grips', 2.0, t), { size: 46, bg: YEL }); lot(g, 'check', 860, 600, 170, t - wt(info, 'grips', 2.0));
});
S('s04', (g, t, info) => {
  title(g, 'PETG + TPU?', t, BLUE, 110, 300);
  const k = pw(info, 'tear', 2.0, t), gl = ease.inOut(prog(t, wt(info, 'glue', 3.6) - 0.2, wt(info, 'glue', 3.6) + 1.2));
  plate(g, 540, 1000, 840, 200, 'smooth', { glue: gl }); if (gl <= 0) { part(g, 600, 920 - k * 40, 360, 220, PETGC); flake(g, 600, 920, k); } else glueStick(g, lerp(200, 880, gl), 860, 0.9, 0.6);
  lot(g, 'cross', 860, 620, 240, t - wt(info, 'tear', 2.0)); pill(g, 'GLUE = RELEASE LAYER', 540, 1215, pw(info, 'release', 5.0, t), { size: 50, bg: '#bfe3ff' });
});
S('s05', (g, t, info) => {
  title(g, 'TEXTURED P-E-I', t, '#8a8da0', 100, 300); hand(g, 'A1 · P2S stock', 540, 420, { size: 60, alpha: pw(info, 'A1', 1.6, t) });
  const k = ease.out(prog(t, 3.6, 4.6)); plate(g, 540, 1000, 840, 200, 'textured'); part(g, 540, 920 - k * 160, 420, 240, PART);
  pill(g, 'GRAINY BOTTOM · EASY RELEASE', 540, 1215, pw(info, 'grainy', 3.4, t), { size: 44, bg: YEL }); lot(g, 'check', 880, 640, 170, t - 4.6);
});
S('s06', (g, t) => { title(g, 'TINY PART?', t, INK, 110, 300); brimTop(g, 540, 900, 220, 160, Math.min(4, Math.floor(t * 3)), 0, ORG); pill(g, 'ADD A BRIM', 540, 1215, popAt(t, 0.6), { size: 56, bg: YEL }); });
S('s07', (g, t) => { title(g, 'THE FREE FIX', t, GRN, 120, 300); lot(g, 'coin', 540, 880, 360, t - 0.2); });
S('s08', (g, t, info) => {
  const sw = pw(info, 'edges', 3.2, t);
  if (sw <= 0) { sink(g, 540, t, 1); g.save(); g.translate(540, 820); g.rotate(-0.25); plate(g, 0, 0, 560, 170, 'textured'); g.restore(); title(g, 'SOAP + WARM WATER', t, BLUE, 90, 300); lot(g, 'drop', 860, 520, 160, t - 0.8); }
  else { plate(g, 540, 900, 840, 300, 'textured'); fingerprint(g, 540, 880, 1.8, 1 - inAt(t, wt(info, 'oil', 5.0) + 0.6, 0.6)); for (const x of [110, 970]) blob(g, x, 900, 50, 80, '#f1c09a'); title(g, 'HOLD THE EDGES', t, INK, 100, 300); pill(g, 'FINGER OIL = PRINTS LET GO', 540, 1215, pw(info, 'oil', 5.0, t), { size: 44, bg: '#ffb8a8' }); }
});
S('s09', (g, t) => {
  hand(g, 'FULL VIDEO', 540, 560, { size: 140, color: YEL, shadow: INK, alpha: popAt(t, 0.1) > 0 ? 1 : 0 });
  hand(g, 'ON MY CHANNEL', 540, 720, { size: 110, color: BLUE, shadow: INK, alpha: popAt(t, 0.3) > 0 ? 1 : 0 });
  plate(g, 540, 1080, 700, 180, 'textured'); lot(g, 'heart', 840, 900, 180, t - 0.6);
});
