// Vertical Short (1080x1920): "Alcohol vs Soap on Your Build Plate"
// Layout: header at the top, art in the middle (y 450–1230), captions at y 1330, pills at y <= 1215.
import { E, layer, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { registerShot, INK, cam, wt, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { pw, sink } from '../food.js';
import { paper } from '../sets.js';
import { plate, part, popAt, inAt, popDraw, YEL, RED, GRN, BLUE, ORG, CREAM, PURP, PART } from '../plates.js';
import { texXS, bottle, cloth, steelWool, OIL, SOAPC, IPAC } from '../clean.js';

const S = (id, fn, c = [1, 1.05, 0, 0, 0, -10]) => registerShot(id, { draw(g, t, info) { layer(g, cam(t, info.dur, ...c), 1, (g) => { paper(g); fn(g, t, info); }); } });
const title = (g, str, t, col = INK, size = 110, y = 300) => hand(g, str, 540, y, { size, color: col, shadow: col === INK ? null : INK, alpha: ease.out(prog(t, 0, 0.3)) });

S('s01', (g, t) => {
  hand(g, 'LOOKS', 540, 280, { size: 170, color: CREAM, shadow: INK, alpha: popAt(t, 0.05) > 0 ? 1 : 0 });
  hand(g, 'CLEAN?', 540, 450, { size: 170, color: YEL, shadow: INK, alpha: ease.out(prog(t, 0.25, 0.5)) });
  plate(g, 540, 1060, 840, 200, 'textured'); part(g, 540, 960, 440, 220, PART, ease.inOut(prog(t, 0.8, 2.4)) * 1.2);
  for (const [x, y] of [[260, 1000], [820, 1020]]) { line(g, [[x - 22, y], [x + 22, y]], 7, '#ffffff'); line(g, [[x, y - 22], [x, y + 22]], 7, '#ffffff'); }
  lot(g, 'warn', 860, 700, 170, t - 1.6);
});
S('s02', (g, t) => { title(g, 'OIL HIDES IN', t, INK, 100, 300); title(g, 'THE BUMPS', t, OIL, 110, 430); texXS(g, 140, 940, 960, inAt(t, 0.4, 1.4)); });
S('s03', (g, t, info) => { title(g, 'ALCOHOL WIPE', t, BLUE, 110, 300); const k = (Math.sin(t * 2.5) + 1) / 2; texXS(g, 140, 940, 960, 1); cloth(g, lerp(240, 840, k), 840, 0.7, -0.2); for (let i = 0; i < 5; i++) blob(g, 200 + i * 160 + k * 50, 920, 18, 8, OIL); pill(g, 'CAN SPREAD OIL AROUND', 540, 1215, pw(info, 'spread', 2.4, t), { size: 46, bg: YEL }); });
S('s04', (g, t, info) => { title(g, "BAMBU'S DEFAULT", t, INK, 100, 300); bottle(g, 300, 1100, 'IPA', IPAC, 1.0); bottle(g, 780, 1100, 'SOAP', SOAPC, 1.2); lot(g, 'check', 780, 680, 200, t - wt(info, 'soap', 2.6)); pill(g, 'WARM WATER + DISH SOAP', 540, 1215, pw(info, 'warm', 1.6, t), { size: 46, bg: '#b6ecb0' }); });
S('s05', (g, t, info) => {
  title(g, 'TO THE SINK', t, BLUE, 120, 300); sink(g, 540, t, 1); g.save(); g.translate(540, 820); g.rotate(-0.25); plate(g, 0, 0, 560, 170, 'textured'); g.restore();
  const k = (Math.sin(t * 5) + 1) / 2; if (pw(info, 'sponge', 3.6, t) > 0) { g.save(); g.translate(lerp(400, 680, k), 780); box(g, -60, -30, 120, 60, 14, YEL); box(g, -60, 10, 120, 20, 8, GRN); g.restore(); }
  pill(g, 'WARM, NOT HOT · PLAIN DISH SOAP', 540, 1215, pw(info, 'plain', 2.6, t), { size: 40, bg: CREAM });
});
S('s06', (g, t, info) => { title(g, 'RINSE + DRY', t, INK, 120, 300); g.save(); g.translate(540, 860); g.rotate(-1.3); plate(g, 0, 0, 560, 60, 'textured'); g.restore(); lot(g, 'drop', 820, 700, 170, t - 0.4); pill(g, 'DRY IT RIGHT AWAY', 540, 1215, pw(info, 'dry', 1.2, t), { size: 50, bg: YEL }); });
S('s07', (g, t, info) => { title(g, 'NOT ON TEXTURED', t, RED, 100, 300); bottle(g, 320, 1080, 'ACETONE', '#ff8a80', 1.0); steelWool(g, 760, 900, 1.1); lot(g, 'cross', 540, 860, 420, t - 0.6); pill(g, 'CAN RUIN IT FOR GOOD', 540, 1215, pw(info, 'ruin', 3.4, t), { size: 50, bg: '#ffb8a8' }); });
S('s08', (g, t) => {
  hand(g, 'FULL VIDEO', 540, 560, { size: 140, color: YEL, shadow: INK, alpha: popAt(t, 0.1) > 0 ? 1 : 0 });
  hand(g, 'ON MY CHANNEL', 540, 720, { size: 110, color: BLUE, shadow: INK, alpha: popAt(t, 0.3) > 0 ? 1 : 0 });
  bottle(g, 540, 1180, 'SOAP', SOAPC, 1.0); lot(g, 'heart', 820, 920, 180, t - 0.6);
});
