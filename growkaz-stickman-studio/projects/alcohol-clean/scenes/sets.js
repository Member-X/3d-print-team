// sets.js — locations for the filaments video (sketchbook style).
import { E, ease, prog, clamp, lerp, shade, alpha, text, FONTS } from '/engine/core.js';
import { INK, GY, bg, blob, flat, box, sbox, line, curve, soft, pill, hand, wheel } from '/engine/sketch-kit.js';
import { spool, sun, FIL, ORDER } from './props.js';

export const DESK = 620;
export function workshop(g, t) {
  const gy = GY(); bg(g, '#b9d3e8');
  box(g, -E.W, gy, E.W * 3, E.H, 0, '#c9a77a');
  // pegboard with tools
  box(g, 120, 140, 520, 300, 14, '#e3c79a');
  for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) flat(g, 160 + i * 56, 180 + j * 56, 4, 4, '#9a7a50');
  line(g, [[220, 200], [220, 330]], 10, '#4a5068'); box(g, 200, 320, 40, 50, 8, '#ff5a4e');
  line(g, [[330, 200], [380, 340]], 8, '#8a93ab'); line(g, [[460, 210], [460, 360]], 12, '#4a5068'); box(g, 440, 190, 40, 30, 6, '#ffd23f');
  // shelf of spools
  box(g, 760, 210, 420, 20, 6, '#9a7a50');
  ORDER.slice(0, 5).forEach((k, i) => spool(g, 810 + i * 80, 170, 36, FIL[k].col, { shadow: false }));
  // window
  box(g, 1440, 120, 340, 260, 16, '#fff8ec'); box(g, 1460, 140, 300, 220, 8, '#9fd0f0'); flat(g, 1700, 200, 30, 30, '#ffd23f');
  line(g, [[1610, 140], [1610, 360]], 10, '#fff8ec');
  // desk
  sbox(g, 900, DESK, 820, 40, 10, '#c98b4f', 0.15); box(g, 940, DESK + 40, 34, gy - DESK - 40, 6, '#8a5a34'); box(g, 1650, DESK + 40, 34, gy - DESK - 40, 6, '#8a5a34');
}
export function carInside(g, t) {
  bg(g, '#9fd0f0');
  sun(g, 1460, 230, 90, t); soft(g, 1460, 230, 420, '#ffd23f', 0.25);
  flat(g, 400, 640, 700, 120, '#8fcf7a'); flat(g, 1400, 660, 800, 110, '#7cc36d');
  // windshield frame
  g.fillStyle = '#3a4166'; g.fillRect(-E.W, -E.H, E.W * 3, 80 + E.H); g.fillRect(-E.W, -E.H, E.W + 120, E.H * 3); g.fillRect(1800, -E.H, E.W * 2, E.H * 3);
  box(g, 60, 70, 1800, 30, 10, '#3a4166');
  // dashboard
  g.fillStyle = '#5a6390'; g.beginPath(); g.moveTo(-200, 760); g.quadraticCurveTo(960, 640, 2100, 760); g.lineTo(2100, 1300); g.lineTo(-200, 1300); g.fill();
  g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(-200, 760); g.quadraticCurveTo(960, 640, 2100, 760); g.stroke();
  box(g, 1380, 820, 260, 70, 20, '#3a4166'); blob(g, 380, 1000, 230, 230, '#262b40'); blob(g, 380, 1000, 170, 170, '#5a6390');
}
export const DASH = 700;
export function street(g, t) {
  const gy = GY(); bg(g, '#9fd0f0');
  sun(g, 1620, 200, 90, t); soft(g, 1620, 200, 380, '#ffd23f', 0.25);
  flat(g, 300, 720, 600, 160, '#8fcf7a'); box(g, -E.W, 760, E.W * 3, 400, 0, '#c9c3b8'); box(g, -E.W, gy, E.W * 3, E.H, 0, '#8a8f9e');
  line(g, [[-E.W, gy + 70], [E.W * 2, gy + 70]], 10, '#fff8ec');
}
export function car(g, x, y, s = 1, col = '#4f9bd8') {
  g.save(); g.translate(x, y); g.scale(s, s);
  flat(g, 0, 10, 380, 24, 'rgba(15,20,45,.2)');
  sbox(g, -380, -200, 760, 160, 50, col, 0.12);
  g.fillStyle = shade(col, 0.05); g.beginPath(); g.moveTo(-220, -195); g.lineTo(-140, -330); g.lineTo(180, -330); g.lineTo(270, -195); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#cfe8f6'; g.beginPath(); g.moveTo(-190, -205); g.lineTo(-130, -310); g.lineTo(10, -310); g.lineTo(10, -205); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(40, -205); g.lineTo(40, -310); g.lineTo(165, -310); g.lineTo(235, -205); g.closePath(); g.fill(); g.stroke();
  wheel(g, -230, -40, 64); wheel(g, 230, -40, 64);
  g.restore();
}
export function garden(g, t) {
  const gy = GY(); bg(g, '#9fd0f0');
  sun(g, 1650, 190, 80, t); soft(g, 1650, 190, 360, '#ffd23f', 0.22);
  for (let i = 0; i < 14; i++) { box(g, i * 150 - 40, 520, 60, 300, 10, '#f4ead4'); }
  box(g, -E.W, 600, E.W * 3, 34, 6, '#e8dcc0');
  box(g, -E.W, 800, E.W * 3, E.H, 0, '#7cc36d'); flat(g, 300, 820, 500, 50, '#6bb366');
}
export function paper(g) {
  bg(g, '#f3ead8'); g.strokeStyle = 'rgba(79,155,216,.13)'; g.lineWidth = 2;
  for (let y = 60; y < E.H; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(E.W, y); g.stroke(); }
  g.strokeStyle = 'rgba(255,90,78,.25)'; g.beginPath(); g.moveTo(150, 0); g.lineTo(150, E.H); g.stroke();
}
export function stage(g) { paper(g); line(g, [[-E.W, GY() + 10], [E.W * 2, GY() + 10]], 6, INK); }

// chapter card: circled number, big spinning spool, handwritten name
export function chapter(g, t, info, n, key, extra) {
  paper(g);
  const f = FIL[key], pop = ease.outBack(prog(t, 0, 0.4)), cx = E.W / 2;
  g.save(); g.translate(560, 540); g.scale(pop, pop); spool(g, 0, 0, 230, f.col, { rot: t * 1.4 }); g.restore();
  const a = ease.out(prog(t, 0.15, 0.5));
  g.save(); g.globalAlpha *= a;
  blob(g, 1000, 330, 70, 70, '#ffd23f'); hand(g, String(n), 1000, 336, { size: 100 });
  hand(g, f.name, 1010, 560, { size: f.name.length > 6 ? 150 : 230, align: 'left', shadow: alpha(f.col, 0.8) });
  hand(g, `filament ${n} of 7`, 1012, 720, { size: 54, align: 'left', color: '#5a6390' });
  g.restore();
  if (extra) extra(g, t, a);
}
