// lib.js — shared shot helper + sets for the print-fails video.
import { E, layer, blurLayer, ease, prog, clamp, lerp, alpha } from '/engine/core.js';
import { registerShot, cam, blob, flat, box, line, soft, toon } from '/engine/sketch-kit.js';
import { workshop, paper, stage, DESK } from './sets.js';
import { moon } from './fails.js';

export const PCX = 1310; // printer centre on the workshop desk
export function night(g, t) {
  workshop(g, t);
  box(g, 1460, 140, 300, 220, 8, '#2b3358'); moon(g, 1540, 220, 46); for (const [x, y] of [[1650, 180], [1700, 290], [1500, 320]]) flat(g, x, y, 4, 4, '#fff3c4');
  g.fillStyle = 'rgba(30,36,80,.38)'; g.fillRect(-E.W, -E.H, E.W * 3, E.H * 3);
}
const SETS = { workshop: (g, t) => workshop(g, t), night, paper: (g) => paper(g), stage: (g) => stage(g) };
// S(id, set, draw(g,t,info), [z0,z1,x0,x1,y0,y1])
export function S(id, set, fn, c = [1, 1.06, 0, -25, 0, 0], bgDepth = 0.7) {
  registerShot(id, { draw(g, t, info) { const cm = cam(t, info.dur, ...c); layer(g, cm, bgDepth, (g) => SETS[set](g, t, info)); layer(g, cm, 1, (g) => fn(g, t, info)); if (set === 'night') { /* overlay already applied in set */ } } });
}
// close-up: blurred set behind a foreground drawing
export function SB(id, set, fn, c = [1, 1.05, 0, -15]) {
  registerShot(id, { draw(g, t, info) { blurLayer(g, 9, (g) => layer(g, { z: 1.25, x: -120, y: -60 }, 1, (g) => SETS[set](g, t, info))); layer(g, cam(t, info.dur, ...c), 1, (g) => fn(g, t, info)); } });
}
export function eye(g, x, y, s = 1) { blob(g, x, y, 90 * s, 54 * s, '#fff8ec'); blob(g, x, y, 34 * s, 34 * s, '#4f9bd8'); flat(g, x, y, 15 * s, 15 * s, '#1d2238'); flat(g, x + 10 * s, y - 10 * s, 6 * s, 6 * s, '#fff'); }
export { DESK };
