// Vertical Short (1080x1920): "The Washer That Uses No Water"
// Layout: header at the top, art in the middle (y 450–1230), captions at y 1330, bottom clear for app buttons.
import { E, layer, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { registerShot, INK, cam, wt, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { check, cross, arrow } from '../props.js';
import { helmet } from '../icons.js';
import { paper } from '../sets.js';
import { BLUE, AQUA, STEEL, DARK, RED, YEL, CREAM, SLATE, GRN, ORG, PURP, TAN, pw, pb, popAt, rnd, shirt, jacket, washer, co2Machine, gauge, jug, drop, noWater, molecule, can, anchor, coin, priceTag, sparkle, beads, gasCloud, tumble } from '../wash.js';

const S = (id, fn, c = [1, 1.05, 0, 0, 0, -10]) => registerShot(id, { draw(g, t, info) { layer(g, cam(t, info.dur, ...c), 1, (g) => { paper(g); fn(g, t, info); }); } });
const title = (g, str, t, col = INK, size = 110, y = 300) => hand(g, str, 540, y, { size, color: col, shadow: col === INK ? null : INK, alpha: ease.out(prog(t, 0, 0.3)) });
const swirl = (g, x, y, w, t, a = 1, col = '#6fb8ff') => { g.save(); g.globalAlpha *= a; for (let k = 0; k < 3; k++) { g.strokeStyle = col; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 20; i++) { const p = i / 20; g.lineTo(x - w / 2 + p * w, y + (k - 1) * 60 + Math.sin(p * 7 + t * 4 + k) * 20); } g.stroke(); } g.restore(); };

S('s01', (g, t) => {
  co2Machine(g, 540, 1200, 0.78, { t, inside: (g, t) => tumble(g, t, 120, [BLUE, ORG, YEL, RED], 1.2, 0.6) });
  noWater(g, 860, 620, 0.9, popAt(t, 0.6));
  hand(g, 'NO', 540, 260, { size: 170, color: BLUE, shadow: INK, alpha: ease.out(prog(t, 0.05, 0.3)) });
  pill(g, 'IT WASHES WITH CO2', 540, 1420, 1, { size: 64, bg: '#1d2238', fg: CREAM });
  hand(g, 'WATER?!', 540, 440, { size: 170, color: YEL, shadow: INK, alpha: ease.out(prog(t, 0.25, 0.5)) });
});

S('s02', (g, t, info) => {
  const m = popAt(t, 0.1); g.save(); g.translate(540, 600); g.scale(m * 1.8, m * 1.8); molecule(g, 0, 0, 1, 'co2', Math.sin(t) * 0.1); g.restore();
  title(g, 'CARBON DIOXIDE', t, BLUE, 96);
  const f = pb(info, 'soda', 2.4, t); if (f > 0) { g.save(); g.translate(540, 1210); g.scale(f, f); can(g, 0, 0, 1.9, t); g.restore(); }
});

S('s03', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.3, 4.2)), psi = 950 * k;
  title(g, 'SQUEEZE IT', t, INK, 110);
  gauge(g, 540, 820, 300, psi / 1200, Math.round(psi) + ' PSI');
  if (psi > 900) soft(g, 540, 820, 380, RED, 0.22);
  const l = pw(info, 'liquid', 4.2, t); if (l > 0) pill(g, 'GAS → LIQUID', 540, 1200, l, { size: 50, bg: AQUA });
});

S('s04', (g, t, info) => {
  const a = popAt(t, 0.1); g.save(); g.translate(300, 1000); g.scale(a, a); blob(g, 0, 0, 150, 150, '#262b40'); blob(g, 0, 0, 70, 70, '#8a93ab'); gauge(g, 0, -260, 80, 35 / 1200, '35'); g.restore();
  hand(g, 'CAR TIRE', 300, 1220, { size: 50, alpha: a });
  gauge(g, 790, 880, 190, 950 / 1200, '950'); hand(g, 'CO2 WASHER', 790, 1220, { size: 50 });
  const x = pb(info, 'twenty', 0.6, t); if (x > 0) { g.save(); g.translate(540, 360); g.scale(x, x); hand(g, '27x', 0, 0, { size: 200, color: RED, shadow: INK }); g.restore(); }
});

S('s05', (g, t) => {
  title(g, 'LIQUID CO2 WASH', t, BLUE, 100);
  g.save(); g.translate(540, 820); g.scale(1.3, 1.3); g.translate(0, 270); co2Machine(g, 0, 0, 1, { t, liquid: lerp(0.2, 0.7, ease.inOut(prog(t, 0, 1.4))) }); g.restore();
});

S('s06', (g, t, info) => {
  const ev = ease.inOut(prog(t, 0.2, 2.0)), lift = ease.inOut(pw(info, 'dry', 3.4, t, 0.8));
  co2Machine(g, 540, 1180, 0.78, { t, liquid: 0.6 * (1 - ev), fog: Math.sin(ev * Math.PI), inside: (g) => { if (lift < 0.5) { shirt(g, -30, 40, 0.55, BLUE, 0.4); shirt(g, 40, 30, 0.55, RED, -0.3); } } });
  title(g, 'PRESSURE DROPS', t, INK, 100);
  if (lift > 0) { shirt(g, 540, lerp(980, 620, lift), 2.0 * lift + 0.01, BLUE); sparkle(g, 760, 520, 1, lift); sparkle(g, 330, 700, 0.8, lift); pill(g, 'DRY', 540, 450, lift, { size: 64, bg: YEL }); }
});

S('s07', (g, t) => {
  const a = popAt(t, 0.1); g.save(); g.translate(540, 820); g.scale(a, a); blob(g, 0, 0, 280, 280, '#dfe8f5'); anchor(g, 0, 20, 1.6); g.restore();
  pill(g, 'U.S. NAVY TESTED', 540, 1210, popAt(t, 0.5), { size: 56, bg: YEL });
});

S('s08', (g, t, info) => {
  const a = popAt(t, 0.1); g.save(); g.translate(330, 760); g.scale(a, a); jacket(g, 0, 0, 1.7, TAN, { stripes: true, hood: false, soot: 0.7 }); g.restore();
  g.save(); g.translate(800, 860); g.scale(a, a); helmet(g, 0, 0, 1.0, RED); g.restore();
  pill(g, 'FIREFIGHTER GEAR', 540, 450, a, { size: 46, bg: '#ffb8a8' });
  const r = pw(info, 'outdoor', 3.4, t); if (r > 0) { line(g, [[100, 1000], [980, 1000]], 8, STEEL); [ORG, BLUE, GRN, PURP].forEach((c, i) => jacket(g, 220 + i * 215, 1110, 0.8 * r, c, { hood: false, rot: Math.sin(t * 2 + i) * 0.05 })); pill(g, 'USED JACKETS FOR RESALE', 540, 1222, r, { size: 40, bg: '#b6ecb0' }); }
});

S('s09', (g, t, info) => {
  title(g, 'SANYO AIR WASH', t, BLUE, 96);
  washer(g, 540, 1220, 1.4, { t, spin: 0.8, inside: (g, t) => { for (let i = 0; i < 3; i++) shirt(g, -40 + i * 40, 30 - i * 10, 0.55, [BLUE, RED, YEL][i], t * 0.8 + i); } });
  swirl(g, 540, 560, 700, t, pw(info, 'ozone', 2.0, t));
  for (let i = 0; i < 4; i++) { const p = (t * 0.4 + i / 4) % 1; molecule(g, 220 + p * 640, 540 + Math.sin(p * 8 + i) * 50, 0.35, 'o3', t); }
});

S('s10', (g, t, info) => {
  title(g, 'XEROS: BEADS', t, INK, 104);
  blob(g, 540, 830, 330, 330, '#c9cdd8'); g.save(); g.beginPath(); g.arc(540, 830, 300, 0, 7); g.clip(); g.fillStyle = '#e4edf5'; g.fillRect(200, 500, 700, 700); g.fillStyle = alpha(BLUE, 0.35); g.fillRect(200, 1060, 700, 100);
  shirt(g, 540, 830, 2.0, ORG, Math.sin(t) * 0.2); beads(g, 540, 860, 40, 260, 220, t, 1.2, 0, 16); g.restore();
  g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(540, 830, 300, 0, 7); g.stroke();
  pill(g, 'MOST OF THE WATER → BEADS', 540, 1222, pw(info, 'water', 2.0, t), { size: 40, bg: YEL });
});

S('s11', (g, t) => { const a = popAt(t, 0.05); g.save(); g.translate(540, 900); g.scale(a, a); g.rotate(Math.sin(t * 3) * 0.05); hand(g, '?', 0, 0, { size: 700, color: BLUE, shadow: INK }); g.restore(); title(g, 'SO WHY NOT?', t, INK, 110); });

S('s12', (g, t, info) => {
  co2Machine(g, 540, 1180, 0.78, { t, liquid: 0.3, psi: 950 });
  pill(g, 'HEAVY STEEL', 540, 300, pw(info, 'heavy', 0.8, t), { size: 56, bg: '#c9d4f0' });
  const p = pw(info, 'expensive', 1.6, t); if (p > 0) priceTag(g, 540, 480, '$$$$', 1.2 * p);
});

S('s13', (g, t, info) => {
  washer(g, 380, 1220, 1.1, { t, water: 0.3 });
  const j = pw(info, 'fourteen', 1.6, t); if (j > 0) { g.save(); g.translate(830, 1220); g.scale(j, j); jug(g, 0, 0, 1.6, BLUE, '14'); g.restore(); pill(g, 'GAL / LOAD', 830, 820, j, { size: 40 }); }
  pill(g, 'THE PRACTICAL PICK', 540, 360, pw(info, 'practical', 3.6, t), { size: 56, bg: '#b6ecb0' });
});

S('s14', (g, t) => {
  hand(g, 'FULL VIDEO', 540, 560, { size: 140, color: YEL, shadow: INK, alpha: popAt(t, 0.1) });
  hand(g, 'ON MY CHANNEL', 540, 720, { size: 110, color: BLUE, shadow: INK, alpha: popAt(t, 0.3) });
  co2Machine(g, 540, 1220, 0.5, { t, inside: (g, t) => tumble(g, t, 120, [BLUE, ORG, YEL, RED], 1.2, 0.6) });
});
