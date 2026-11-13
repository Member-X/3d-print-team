// YouTube thumbnail for "Can You 3D Print Food? We Already Do"
import { registerShot, INK, bg, blob, box, soft, line, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { RED, CREAM, YEL } from '../food.js';
import { foodPrinter, steak, lattice, salmon } from '../fprint.js';

registerShot('thumb', { draw(g, t) {
  bg(g, '#ff9a5c');
  g.save(); g.translate(1250, 560); g.fillStyle = '#ffb27e';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  soft(g, 1250, 560, 600, '#ffffff', 0.4);
  // printer printing a marbled steak
  foodPrinter(g, 1250, 1010, 1.25, { t: 0.4, hx: 0, k: 0.75, shape: () => {} });
  steak(g, 1250, 900, 0.95, 1, -0.05);
  lattice(g, 1720, 360, 120, 0.6);
  // surprised viewer
  box(g, 1610, 920, 360, 400, 180, CAST.you.shirt);
  head(g, 1790, 820, 120, CAST.you, { look: -0.7, surprise: 1, t: 0.5 });
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T('PRINTED', 50, 300, 200, '#fff8ec');
  T('STEAK?', 50, 520, 230, YEL);
  pill(g, 'WE ALREADY DO', 330, 760, 1, { size: 56, bg: '#1d2238', fg: '#fff8ec' });
  blob(g, 600, 900, 0, 0, RED);
} });
