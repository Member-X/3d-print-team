// YouTube thumbnail for "0.2 vs 0.4 vs 0.6 vs 0.8: Which Nozzle Should You Use?"
import { E, shade, alpha } from '/engine/core.js';
import { registerShot, INK, bg, blob, flat, box, line, curve, soft, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { nz, BRASS, SIZES, YEL, RED, CREAM } from '../noz.js';

registerShot('thumb', { draw(g, t) {
  bg(g, '#5aa7e6');
  g.save(); g.translate(1340, 560); g.fillStyle = '#74b8ee';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  soft(g, 1300, 520, 560, '#ffffff', 0.35);
  // four nozzles growing left to right, hole sizes to scale
  [['0.2', 880, 440, 0.8], ['0.4', 1075, 460, 0.95], ['0.6', 1295, 480, 1.1], ['0.8', 1545, 500, 1.25]].forEach(([m, x, y, s]) => {
    nz(g, x, y, s, +m, BRASS); pill(g, m, x, y + 80 * s, 1, { size: 50 + s * 14, bg: SIZES[m] });
  });
  blob(g, 1075, 170, 58, 58, RED); hand(g, '?', 1075, 198, { size: 110, color: CREAM });
  // shocked viewer bottom-left of the nozzles
  box(g, 1600, 900, 380, 400, 190, CAST.you.shirt);
  head(g, 1790, 800, 125, CAST.you, { look: -0.6, surprise: 1, t: 0.5 });
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T('WRONG', 60, 300, 220, '#fff8ec');
  T('NOZZLE?', 60, 560, 210, '#ffd23f');
  pill(g, '0.2 vs 0.4 vs 0.6 vs 0.8', 400, 820, 1, { size: 46, bg: '#1d2238', fg: '#fff8ec' });
} });
