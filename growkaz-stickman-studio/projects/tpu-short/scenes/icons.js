// icons.js — small doodles for "uses" grids and props.
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, blob, flat, box, sbox, line, curve, pill, hand, wheel, drone } from '/engine/sketch-kit.js';
import { gear, bracketL, sun, cross } from './props.js';

export function dragon(g, x, y, s, col) {
  g.save(); g.translate(x, y); g.scale(s, s);
  blob(g, 0, -70, 80, 60, col);                                   // body
  g.fillStyle = shade(col, -0.1); g.beginPath(); g.moveTo(-20, -110); g.lineTo(-110, -200); g.lineTo(-60, -100); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); // wing
  box(g, 50, -170, 40, 90, 18, col); blob(g, 85, -175, 46, 34, col);  // neck + head
  flat(g, 100, -182, 6, 6, INK); line(g, [[70, -205], [60, -230]], 6, shade(col, -0.2));
  curve(g, [-70, -50], [-140, -20], [-150, -80], 16, col);         // tail
  for (const lx of [-40, 30]) box(g, lx, -24, 26, 24, 8, shade(col, -0.1));
  g.restore();
}
export function vase(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.moveTo(-30, -200); g.quadraticCurveTo(-110, -90, -50, 0); g.lineTo(50, 0); g.quadraticCurveTo(110, -90, 30, -200); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); for (let i = 1; i < 6; i++) { g.strokeStyle = alpha(INK, 0.25); g.lineWidth = 2; g.beginPath(); g.moveTo(-70, -i * 32); g.lineTo(70, -i * 32); g.stroke(); } g.restore(); }
export function helmet(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.arc(0, -90, 100, Math.PI, 0); g.lineTo(100, 0); g.lineTo(-100, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); box(g, -70, -100, 140, 44, 20, '#262b40'); line(g, [[0, -190], [0, -230]], 10, shade(col, -0.2)); g.restore(); }
export function proto(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); sbox(g, -90, -150, 180, 150, 14, col); blob(g, -40, -90, 22, 22, '#f7f0e1'); box(g, 10, -120, 60, 20, 6, '#f7f0e1'); g.restore(); gear(g, x + 70 * s, y - 160 * s, 34 * s, shade(col, -0.15), 0.3, 8); }
export function planter(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.moveTo(-90, -120); g.lineTo(90, -120); g.lineTo(60, 0); g.lineTo(-60, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); for (const [a, l] of [[-0.6, 110], [0, 140], [0.6, 110]]) { curve(g, [0, -120], [Math.sin(a) * 40, -120 - l * 0.6], [Math.sin(a) * l * 0.7, -120 - l], 8, '#3f8a4a'); blob(g, Math.sin(a) * l * 0.7, -120 - l, 26, 14, '#5cc46a', a); } g.restore(); }
export function tub(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); sbox(g, -100, -110, 200, 110, 16, col); box(g, -110, -130, 220, 30, 12, shade(col, -0.12)); g.restore(); }
export function phoneCase(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -70, -240, 140, 240, 30, col); box(g, -50, -220, 100, 200, 18, '#262b40'); flat(g, -26, -196, 12, 12, '#8a93ab'); g.restore(); }
export function gasket(g, x, y, s, col) { g.save(); g.translate(x, y - 90 * s); blob(g, 0, 0, 100 * s, 100 * s, col); flat(g, 0, 0, 60 * s, 60 * s, '#f3ead8'); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 60 * s, 0, 7); g.stroke(); g.restore(); }
export function bumper(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -110, -70, 220, 70, 35, col); for (let i = -2; i <= 2; i++) line(g, [[i * 36, -58], [i * 36, -12]], 5, shade(col, -0.2)); g.restore(); }
export function tire(g, x, y, s, col) { blob(g, x, y - 80 * s, 80 * s, 80 * s, col); blob(g, x, y - 80 * s, 34 * s, 34 * s, '#d8dbe6'); for (let i = 0; i < 8; i++) { const a = i * 0.785; flat(g, x + Math.cos(a) * 66 * s, y - 80 * s + Math.sin(a) * 66 * s, 9 * s, 9 * s, shade(col, -0.25)); } }
export function hinge(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -110, -150, 100, 140, 10, col); box(g, 10, -150, 100, 140, 10, col); box(g, -16, -160, 32, 160, 16, shade(col, -0.15)); for (const [hx, hy] of [[-60, -110], [-60, -50], [60, -110], [60, -50]]) flat(g, hx, hy, 9, 9, '#3a4166'); g.restore(); }
export function clip(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = INK; g.lineWidth = 36; g.lineCap = 'round'; g.beginPath(); g.moveTo(-60, -20); g.lineTo(60, -20); g.lineTo(60, -150); g.lineTo(-40, -150); g.lineTo(-40, -70); g.stroke(); g.strokeStyle = col; g.lineWidth = 28; g.stroke(); g.restore(); }
export function wrench(g, x, y, s, col) { g.save(); g.translate(x, y - 100 * s); g.rotate(-0.7); g.scale(s, s); box(g, -18, -10, 36, 170, 14, col); blob(g, 0, -40, 50, 50, col); flat(g, 0, -62, 22, 30, '#f3ead8'); g.restore(); }
export function carSeat(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -60, -260, 110, 200, 40, col); box(g, -100, -90, 200, 80, 30, shade(col, -0.08)); box(g, -40, -300, 70, 50, 20, col); g.restore(); }
export function toolCase(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); sbox(g, -120, -150, 240, 150, 18, col); box(g, -40, -190, 80, 40, 14, '#3a4166'); box(g, -120, -90, 240, 14, 4, shade(col, -0.2)); g.restore(); }
export function circuitBox(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); sbox(g, -120, -160, 240, 160, 14, col); box(g, -90, -130, 180, 100, 8, '#3f8a4a'); for (let i = 0; i < 4; i++) box(g, -70 + i * 40, -110, 24, 24, 4, '#262b40'); line(g, [[-80, -50], [80, -50]], 4, '#ffd23f'); g.restore(); }
export function mailbox(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -14, -200, 28, 200, 8, '#8a5a34'); g.fillStyle = col; g.beginPath(); g.moveTo(-90, -190); g.lineTo(90, -190); g.lineTo(90, -290); g.arc(0, -290, 90, 0, Math.PI, true); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); box(g, 60, -330, 50, 20, 6, '#ff5a4e'); g.restore(); }
export function hoseHook(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); box(g, -60, -260, 120, 70, 12, col); box(g, -20, -200, 40, 90, 10, col); curve(g, [0, -120], [-120, -40], [0, 20], 18, '#3f8a4a'); curve(g, [0, -120], [120, -40], [0, 20], 18, '#3f8a4a'); g.restore(); }
export function jig(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); sbox(g, -130, -60, 260, 60, 10, col); box(g, -130, -170, 50, 110, 8, col); box(g, 80, -170, 50, 110, 8, col); line(g, [[-60, -110], [60, -110]], 6, INK); g.restore(); }

// uses grid: items [label, drawFn(g,x,y,s,col), cueWord]
export function usesGrid(g, t, info, items, col, wt, o = {}) {
  const n = items.length, gap = o.gap || Math.min(420, 1500 / n), y = o.y || 640;
  items.forEach(([label, fn, word], i) => {
    const x = E.W / 2 + (i - (n - 1) / 2) * gap, t0 = word ? wt(info, word, 0.3 + i * 0.5) - 0.1 : 0.3 + i * 0.5, k = ease.outBack(prog(t, t0, t0 + 0.4));
    if (k <= 0) return;
    g.save(); g.translate(x, y); g.scale(k, k); g.rotate(Math.sin(i * 2.1) * 0.03);
    box(g, -gap * 0.42, -360, gap * 0.84, 380, 24, '#fff8ec'); fn(g, 0, -40, o.s || 1, col);
    g.restore();
    pill(g, label, x, y + 80, k, { size: 36, bg: '#ffd23f' });
  });
}
