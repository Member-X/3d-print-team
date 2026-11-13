// props.js — filament-video props in the sketchbook style.
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, bg, blob, flat, box, sbox, line, curve, soft, pill, hand, wheel } from '/engine/sketch-kit.js';

export const FIL = {
  PLA: { col: '#5cc46a', name: 'PLA' }, PETG: { col: '#4f9bd8', name: 'PETG' }, ABS: { col: '#ff8a3d', name: 'ABS' }, ASA: { col: '#ffd23f', name: 'ASA' },
  TPU: { col: '#a66bd8', name: 'TPU' }, NYLON: { col: '#e8dcc0', name: 'NYLON' }, CF: { col: '#4a5068', name: 'CARBON FIBER' },
};
export const ORDER = ['PLA', 'PETG', 'ABS', 'ASA', 'TPU', 'NYLON', 'CF'];

// spool seen from the side. r = flange radius
export function spool(g, x, y, r, col, o = {}) {
  const rot = o.rot || 0;
  g.save(); g.translate(x, y);
  if (o.shadow !== false) flat(g, 0, r * 1.02, r * 0.85, r * 0.12, 'rgba(15,20,45,.16)');
  g.rotate(rot);
  blob(g, 0, 0, r, r, '#3a4166');
  blob(g, 0, 0, r * 0.86, r * 0.86, col);
  for (let i = 0; i < 3; i++) { g.strokeStyle = alpha(shade(col, -0.25), 0.6); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r * (0.5 + i * 0.12), 0.3 + i, 2.2 + i); g.stroke(); }
  blob(g, 0, 0, r * 0.36, r * 0.36, '#d8dbe6');
  for (let k = 0; k < 3; k++) { const a = k * 2.094; flat(g, Math.cos(a) * r * 0.22, Math.sin(a) * r * 0.22, r * 0.07, r * 0.07, '#3a4166'); }
  flat(g, 0, 0, r * 0.1, r * 0.1, '#3a4166');
  g.restore();
  if (o.label) pill(g, o.label, x, y + r + (o.labelGap ?? 60), o.labelA ?? 1, { size: o.labelSize || 34, bg: o.labelBg || '#fff8ec' });
}

// 3D printer: box frame. cx = centre, by = bottom, s = scale. o.t, o.headX (-1..1), o.part(g, bedX, bedY, s), o.shake, o.slow
export function printer(g, cx, by, s = 1, o = {}) {
  const t = o.t || 0, sh = o.shake ? Math.sin(t * 30) * 6 * o.shake : 0;
  g.save(); g.translate(cx + sh, by); g.scale(s, s);
  flat(g, 0, 6, 250, 18, 'rgba(15,20,45,.16)');
  sbox(g, -230, -470, 460, 470, 30, '#4a5068', 0.12);
  box(g, -200, -440, 400, 380, 16, '#dfe9f2');               // window/inside
  flat(g, 120, -360, 50, 90, 'rgba(255,255,255,.35)', 0.4);
  box(g, -170, -120, 340, 26, 8, '#3a4166');                  // bed
  if (o.part) o.part(g, 0, -120, 1);
  const hx = (o.headX ?? Math.sin(t * (o.slow ? 1.2 : 5))) * 130;
  line(g, [[-190, -330], [190, -330]], 12, '#8a93ab');       // gantry
  box(g, hx - 40, -360, 80, 70, 12, '#262b40'); box(g, hx - 12, -292, 24, 22, 4, '#c9a24a'); // head + nozzle
  if (o.filament) curve(g, [hx, -360], [hx + 60, -470], [230, -480], 6, o.filament);
  box(g, -200, -50, 120, 34, 10, '#262b40'); blob(g, -170, -33, 8, 8, '#5fe8c8');
  g.restore();
  return { headX: cx + hx * s, headY: by - 292 * s };
}

export function thermo(g, x, y, h, fill, col = '#ff5a4e', labels = []) {
  // fill 0..1 ; labels [[k(0..1), 'text']]
  box(g, x - 34, y - h, 68, h, 34, '#fff8ec');
  blob(g, x, y + 30, 58, 58, col);
  box(g, x - 16, y - (h - 30) * fill - 10, 32, (h - 30) * fill + 40, 16, col);
  for (let i = 0; i <= 10; i++) line(g, [[x + 34, y - 20 - i * (h - 50) / 10], [x + (i % 5 ? 52 : 66), y - 20 - i * (h - 50) / 10]], 3, INK);
  for (const [k, str, a = 1] of labels) hand(g, str, x + 90, y - 20 - k * (h - 50), { size: 54, align: 'left', alpha: a });
}

export function sun(g, x, y, r, t = 0) {
  g.save(); g.translate(x, y); g.rotate(t * 0.3);
  for (let i = 0; i < 10; i++) { const a = i * 0.628; line(g, [[Math.cos(a) * r * 1.25, Math.sin(a) * r * 1.25], [Math.cos(a) * r * 1.6, Math.sin(a) * r * 1.6]], 10, '#ffb020'); }
  g.restore(); blob(g, x, y, r, r, '#ffd23f');
}
export function heatWaves(g, x, y, w, t, a = 1) { g.save(); g.globalAlpha *= a; for (let i = 0; i < 3; i++) { const xx = x - w / 2 + (i + 0.5) * w / 3, off = (t * 40) % 40; g.strokeStyle = alpha('#ff8a3d', 0.6); g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k < 6; k++) { const yy = y - k * 24 - off; g.lineTo(xx + Math.sin(k * 1.4 + t * 6) * 12, yy); } g.stroke(); } g.restore(); }

// phone mount (a simple bracket with a cradle); droop 0..1 bends it down
export function mount(g, x, y, s, col, droop = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  box(g, -70, -30, 140, 30, 10, shade(col, -0.1));                  // base
  const d = droop;
  g.save(); g.translate(0, -30); g.rotate(d * 1.0);
  box(g, -14, -150, 28, 150, 12, col);                              // arm
  g.translate(0, -150); g.rotate(d * 0.7);
  box(g, -80, -26, 160, 30, 12, col); box(g, -80, -80, 24, 70, 10, col); box(g, 56, -80, 24, 70, 10, col);
  g.restore(); g.restore();
}
export function bracketL(g, x, y, s, col, bend = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  box(g, -20, -220, 40, 220, 10, col);
  g.save(); g.translate(0, -200); g.rotate(bend * 0.25); box(g, 0, -10, 200, 40, 10, col); g.restore();
  for (const yy of [-160, -60]) flat(g, 0, yy, 9, 9, '#3a4166');
  g.restore();
}
export function nozzle(g, x, y, s, col = '#c9a24a', wear = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  sbox(g, -60, -160, 120, 90, 10, col, 0.15);
  const tip = 1 - wear * 0.7;
  g.fillStyle = col; g.beginPath(); g.moveTo(-50, -70); g.lineTo(50, -70); g.lineTo(14 + wear * 20, -70 + 80 * tip); g.lineTo(-14 - wear * 20, -70 + 80 * tip); g.closePath(); g.fill();
  g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  blob(g, 0, -70 + 80 * tip + 2, 10 + wear * 14, 6, '#262b40');
  g.restore();
}
export function gear(g, x, y, r, col, rot = 0, teeth = 10) {
  g.save(); g.translate(x, y); g.rotate(rot);
  for (let i = 0; i < teeth; i++) { g.save(); g.rotate(i * Math.PI * 2 / teeth); box(g, -r * 0.14, -r * 1.18, r * 0.28, r * 0.36, 6, col); g.restore(); }
  blob(g, 0, 0, r, r, col); blob(g, 0, 0, r * 0.3, r * 0.3, '#f7f0e1');
  g.restore();
}
export function drop(g, x, y, s = 1, col = '#4f9bd8') { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.moveTo(0, -22); g.quadraticCurveTo(16, 0, 12, 8); g.arc(0, 8, 12, 0, Math.PI); g.quadraticCurveTo(-16, 0, 0, -22); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); flat(g, -4, 6, 3, 4, 'rgba(255,255,255,.8)'); g.restore(); }
export function check(g, x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; blob(g, x, y, 34 * s, 34 * s, '#5cc46a'); line(g, [[x - 14 * s, y], [x - 3 * s, y + 12 * s], [x + 16 * s, y - 12 * s]], 7 * s, '#fff'); g.restore(); }
export function cross(g, x, y, r, a = 1, col = '#ff5a4e') { if (a <= 0) return; const k1 = clamp(a * 2), k2 = clamp(a * 2 - 1); line(g, [[x - r, y - r], [x - r + 2 * r * k1, y - r + 2 * r * k1]], 22, col); if (k2 > 0) line(g, [[x + r, y - r], [x + r - 2 * r * k2, y - r + 2 * r * k2]], 22, col); }
export function arrow(g, x0, y0, x1, y1, k = 1, col = INK, w = 8) {
  if (k <= 0) return;
  const x = lerp(x0, x1, k), y = lerp(y0, y1, k); curve(g, [x0, y0], [(x0 + x) / 2, Math.min(y0, y) - 60], [x, y], w, col);
  if (k > 0.9) { const a = Math.atan2(y - y0, x - x0); line(g, [[x - Math.cos(a - 0.5) * 34, y - Math.sin(a - 0.5) * 34], [x, y], [x - Math.cos(a + 0.5) * 34, y - Math.sin(a + 0.5) * 34]], w, col); }
}
export function bubble(g, x, y, w, h, a = 1, tail = [-1, 1]) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); const s = 0.7 + 0.3 * ease.outBack(clamp(a)); g.translate(x, y); g.scale(s, s);
  blob(g, tail[0] * w * 0.35, h * 0.62, 20, 20, '#fff8ec'); blob(g, tail[0] * w * 0.46, h * 0.82, 11, 11, '#fff8ec');
  box(g, -w / 2, -h / 2, w, h, h * 0.45, '#fff8ec'); g.restore();
}
