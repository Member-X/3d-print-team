// kit.js — small helpers shared by this video's shots.
import { E, V, S, ease, prog, clamp, lerp, blurLayer, veil, text, glow, alpha, FONTS, mood } from '/engine/core.js';

// slow camera move over the shot: push z0→z1, drift x0→x1
export const push = (t, dur, z0 = 1, z1 = 1.07, x0 = 0, x1 = -30, y0 = 0, y1 = 0) => { const k = ease.inOut(t / dur); return { z: lerp(z0, z1, k), x: lerp(x0, x1, k), y: lerp(y0, y1, k) }; };
export const rimOf = (M, dir = [0, -1], w = 4.5) => ({ color: M.rim, dir, w });
// local time (seconds into the shot) when a word is spoken, with a fallback
import { wordTime } from '/engine/core.js';
export const wt = (info, word, fb = 0.3) => { const w = wordTime(word, info.shot.start - 0.05); return w == null || w > info.shot.end ? fb : w - info.shot.start; };

// countdown chapter card: blurred set behind, giant glowing number, job name
export function chapter(g, t, info, n, label, bg) {
  blurLayer(g, 14, (g) => bg(g, t, { z: 1.25 + 0.04 * t, x: -60 * t }));
  veil(g, '#05060c', 0.5);
  const ui = S().ui, pop = ease.outBack(prog(t, 0, 0.45)), out = clamp((info.dur - t) / 0.3);
  const cx = E.W / 2, cy = E.H * V(0.44, 0.42);
  g.save(); g.globalAlpha *= out; g.translate(cx, cy); g.scale(0.5 + 0.5 * pop + 0.02 * t, 0.5 + 0.5 * pop + 0.02 * t);
  glow(g, 0, 0, V(330, 300), ui.gold, 0.35);
  text(g, String(n), 0, -V(40, 60), { size: V(330, 360), color: ui.gold, glow: 40, glowColor: alpha(ui.gold, 0.8), font: FONTS.title, weight: 700 });
  g.restore();
  const la = ease.out(prog(t, 0.35, 0.8)) * out;
  text(g, 'NUMBER ' + ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN'][n - 1], cx, cy + V(170, 200), { size: V(34, 40), color: alpha(ui.cream, 0.75), font: FONTS.ui, weight: 900, spacing: 8, alpha: la });
  text(g, label, cx, cy + V(240, 280), { size: V(84, 88), color: ui.cream, glow: 26, glowColor: 'rgba(255,140,60,.7)', spacing: 4, alpha: la });
}
// a small floating label tag (cream on dark pill)
import { rr } from '/engine/core.js';
export function tag(g, str, x, y, a = 1, o = {}) {
  if (a <= 0) return; const ui = S().ui, size = o.size || V(34, 40);
  g.save(); g.globalAlpha *= a; g.font = `900 ${size}px "${FONTS.ui}"`; const w = g.measureText(str).width + size * 1.2;
  const s = 0.7 + 0.3 * ease.outBack(clamp(a)); g.translate(x, y); g.scale(s, s);
  rr(g, -w / 2, -size * 0.85, w, size * 1.7, size * 0.85); g.fillStyle = 'rgba(8,12,22,.78)'; g.fill(); g.strokeStyle = alpha(o.color || ui.gold, 0.7); g.lineWidth = 2.5; g.stroke();
  text(g, str, 0, 2, { size, color: o.color || ui.gold, font: FONTS.ui, weight: 900, spacing: 2 });
  g.restore();
}
