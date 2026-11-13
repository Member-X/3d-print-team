// Vertical Short (1080x1920): "Stop Cranking Up Infill. Add Walls."
import { E, layer, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { registerShot, INK, cam, wt, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { arrow } from '../props.js';
import { pw } from '../food.js';
import { paper } from '../sets.js';
import { hook } from '../noz.js';
import { popAt, inAt, popDraw, poly, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE } from '../plates.js';
import { WALL, INF, SKIN, HOT, islider, xsec, sideBar, ibeam, panel, layerStack, bucket } from '../infill.js';

const S = (id, fn, c = [1, 1.05, 0, 0, 0, -10]) => registerShot(id, { draw(g, t, info) { layer(g, cam(t, info.dur, ...c), 1, (g) => { paper(g); fn(g, t, info); }); } });
const title = (g, str, t, col = INK, size = 110, y = 300) => hand(g, str, 540, y, { size, color: col, shadow: col === INK ? null : INK, alpha: ease.out(prog(t, 0, 0.3)) });

S('s01', (g, t, info) => {
  const w = 2.8, k = inAt(t, 0.6, 1.4);
  g.save(); g.translate(300, 640); g.rotate(popAt(t, 0.5) * 0.5); hook(g, 0, 0, 1.2, GRN, 0); g.restore(); lot(g, 'cross', 480, 560, 150, t - 0.5);
  hand(g, `${Math.round(lerp(15, 80, k))}%`, 780, 640, { size: 120, color: RED, shadow: INK }); islider(g, 540, 960, 820, lerp(0.15, 0.8, k), 1);
  hand(g, 'MORE WALLS', 540, 260, { size: 130, color: YEL, shadow: INK, alpha: popAt(t, w - 0.1) });
  if (t > w) { xsec(g, 540, 1190, 520, 160, 4, 0.15, 'grid', { lw: 20, glow: 1 }); lot(g, 'check', 880, 1150, 120, t - w); }
});
S('s02', (g, t, info) => { title(g, 'STRESS LIVES', t, HOT, 110, 240); title(g, 'IN THE SHELL', t, HOT, 110, 370); const b = inAt(t, 0.3, 1.0) * 50; sideBar(g, 540, 680, 900, 260, { layers: 12, heat: 1, bend: b }); popDraw(g, 540, 1060, pw(info, 'beam', 3.6, t), (g) => ibeam(g, 0, 0, 0.9, { hi: true })); });
S('s03', (g, t) => { title(g, 'THAT\'S YOUR WALLS', t, WALL, 96, 300); xsec(g, 540, 780, 760, 560, 3, 0.15, 'grid', { lw: 34, glow: popAt(t, 0.3) }); });
S('s04', (g, t, info) => { title(g, 'PRUSA SAYS', t, INK, 110, 260); box(g, 80, 420, 920, 420, 28, '#fff8ec'); ['"Strength is mostly', 'defined by the number', 'of perimeters,', 'not the infill"'].forEach((l, i) => hand(g, l, 540, 520 + i * 84, { size: 62, alpha: popAt(t, 0.3 + i * 0.3) })); lot(g, 'check', 540, 1040, 170, t - wt(info, 'perimeters', 3.0)); });
S('s05', (g, t, info) => { title(g, 'FOR STRONG PARTS', t, GRN, 96, 280); panel(g, 540, 440, 920, [['Walls', '3–4'], ['Infill', '15–25%']], t, { t0: wt(info, 'three', 2.0) - 0.1, dt: wt(info, 'fifteen', 3.4) - wt(info, 'three', 2.0), title: 'SLICER' }); xsec(g, 540, 1020, 460, 240, 4, 0.2, 'gyroid', { lw: 20, t }); });
S('s06', (g, t, info) => { title(g, 'SNAPPED ON A LAYER?', t, RED, 84, 280); layerStack(g, 540, 980, 640, 10, inAt(t, 0.4, 0.8) * 0.5); popDraw(g, 540, 1120, pw(info, 'turn', 2.0, t), (g) => pill(g, 'TURN THE PART', 0, 0, 1, { size: 60, bg: YEL })); curve(g, [760, 440], [900, 360], [960, 500], 10, ORG); });
S('s07', (g, t) => {
  hand(g, 'FULL VIDEO', 540, 400, { size: 140, color: YEL, shadow: INK, alpha: popAt(t, 0.1) > 0 ? 1 : 0 });
  hand(g, 'ON MY CHANNEL', 540, 560, { size: 110, color: BLUE, shadow: INK, alpha: popAt(t, 0.3) > 0 ? 1 : 0 });
  sideBar(g, 360, 820, 400, 60, { layers: 5, skin: 1 }); sideBar(g, 360, 920, 400, 60, { layers: 5, skin: 1 }); bucket(g, 800, 1140, 0.8, 0.5); lot(g, 'heart', 880, 700, 150, t - 0.6);
});
