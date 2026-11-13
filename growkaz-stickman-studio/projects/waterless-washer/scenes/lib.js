// lib.js — shared shot helpers for the waterless-washer video.
import { E, layer, blurLayer } from '/engine/core.js';
import { registerShot, cam } from '/engine/sketch-kit.js';
import { paper, stage, garden } from './sets.js';
import { laundry, plant, sky } from './wash.js';
const SETS = { laundry, plant, sky, garden: (g, t) => garden(g, t), paper: (g) => paper(g), stage: (g) => stage(g) };
// S(id, set, draw(g,t,info), [z0,z1,x0,x1,y0,y1])
export function S(id, set, fn, c = [1, 1.06, 0, -25, 0, 0], bgDepth = 0.7) {
  registerShot(id, { draw(g, t, info) { const cm = cam(t, info.dur, ...c); layer(g, cm, bgDepth, (g) => SETS[set](g, t, info)); layer(g, cm, 1, (g) => fn(g, t, info)); } });
}
export function SB(id, set, fn, c = [1, 1.05, 0, -15]) {
  registerShot(id, { draw(g, t, info) { blurLayer(g, 9, (g) => layer(g, { z: 1.25, x: -120, y: -60 }, 1, (g) => SETS[set](g, t, info))); layer(g, cam(t, info.dur, ...c), 1, (g) => fn(g, t, info)); } });
}
