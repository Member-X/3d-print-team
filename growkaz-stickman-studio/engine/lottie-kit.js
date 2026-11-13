// engine/lottie-kit.js — draw an animated Lottie icon into a sketch shot.
//   lot(g, name, x, y, size, t, { out, alpha })
//   t = seconds since the icon should appear (negative = not yet). The icon pops in, then idles in a loop.
//   out = optional local time (same clock as t) when it shrinks away.
// Icons: check, cross, flame, warn, star, up, down, drop, heart, bulb, clock, coin  (see lottie-icons.js)
import { ICONS } from './lottie-icons.js';

const cache = {};
const inst = (name) => {
  if (cache[name]) return cache[name];
  const def = ICONS[name]; if (!def) throw new Error('unknown Lottie icon: ' + name);
  if (!window.lottie) throw new Error('lottie player not loaded (player.html)');
  const c = document.createElement('canvas'); c.width = c.height = 400; const ctx = c.getContext('2d');
  const anim = window.lottie.loadAnimation({ renderer: 'canvas', loop: false, autoplay: false, animationData: JSON.parse(JSON.stringify(def.data)), rendererSettings: { context: ctx, clearCanvas: true } });
  return (cache[name] = { c, ctx, anim, def });
};
export const LOTTIE_ICONS = Object.keys(ICONS);

export function lot(g, name, x, y, size, t, o = {}) {
  if (t < 0) return;
  const I = inst(name), { IN, LP } = I.def;
  let f = t * 30; if (f > IN) f = IN + ((f - IN) % LP);
  let k = 1; if (o.out != null) { const p = Math.min(1, Math.max(0, (t - o.out) / 0.25)); k = 1 - p * p; }
  if (k <= 0.01) return;
  I.ctx.clearRect(0, 0, 400, 400);
  I.anim.goToAndStop(f, true);
  const s = size * k;
  g.save(); if (o.alpha != null) g.globalAlpha *= o.alpha; if (o.rot) { g.translate(x, y); g.rotate(o.rot); g.translate(-x, -y); }
  g.drawImage(I.c, x - s / 2, y - s / 2, s, s); g.restore();
}
