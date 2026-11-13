// YouTube thumbnail for "How to Print and Release Flexible TPU Without Ruining Your Plate"
import { registerShot, INK, bg, blob, box, soft, line, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { plate, RED, CREAM } from '../plates.js';
import { tpuCase, TPUC } from '../tpu.js';

registerShot('thumb', { draw(g, t) {
  bg(g, '#b98be8');
  g.save(); g.translate(1340, 560); g.fillStyle = '#c7a0ee';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  soft(g, 1200, 520, 560, '#ffffff', 0.35);
  plate(g, 1150, 640, 860, 240, 'smooth');
  // torn patch
  g.fillStyle = '#c9cdd8'; g.beginPath(); g.ellipse(980, 600, 150, 40, 0, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke();
  // stretched TPU case peeling up with stretch lines
  tpuCase(g, 1240, 585, 560, 110, TPUC, 0.45, { stretch: 1.2 });
  for (let i = 0; i < 3; i++) line(g, [[860 + i * 30, 470 - i * 20], [820 + i * 30, 430 - i * 20]], 8, '#ffffff');
  blob(g, 1550, 330, 62, 62, RED); hand(g, '!', 1550, 358, { size: 110, color: CREAM });
  box(g, 1600, 900, 380, 400, 190, CAST.you.shirt);
  head(g, 1790, 800, 125, CAST.you, { look: -0.6, surprise: 1, t: 0.5 });
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T('TPU vs', 50, 290, 210, '#fff8ec');
  T('YOUR', 50, 500, 180, '#ffd23f');
  T('PLATE', 50, 690, 180, '#ffd23f');
  pill(g, 'PRINT IT + PEEL IT SAFELY', 360, 900, 1, { size: 40, bg: '#1d2238', fg: '#fff8ec' });
} });
