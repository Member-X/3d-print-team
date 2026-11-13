// YouTube thumbnail for "Walls vs Infill: Where Strength Really Comes From"
import { registerShot, INK, bg, blob, box, soft, line, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { RED, GRN, CREAM } from '../plates.js';
import { xsec } from '../infill.js';
import { check, cross } from '../props.js';

registerShot('thumb', { draw(g, t) {
  bg(g, '#2f8f9d');
  g.save(); g.translate(1380, 520); g.fillStyle = '#3aa3b0';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  soft(g, 1380, 520, 560, '#ffffff', 0.35);
  // dense infill, 2 walls (loses)
  xsec(g, 1180, 330, 400, 300, 2, 0.8, 'grid', { lw: 22 });
  line(g, [[1070, 220], [1290, 440]], 40, INK); line(g, [[1290, 220], [1070, 440]], 40, INK); line(g, [[1070, 220], [1290, 440]], 28, RED); line(g, [[1290, 220], [1070, 440]], 28, RED);
  hand(g, '80% INFILL', 1180, 540, { size: 54, color: CREAM, shadow: INK });
  // 4 walls, low infill (wins)
  xsec(g, 1580, 720, 460, 340, 4, 0.15, 'grid', { lw: 26, glow: 1 });
  check(g, 1790, 560, 2.4, 1);
  hand(g, '4 WALLS', 1580, 945, { size: 60, color: '#ffd23f', shadow: INK });
  box(g, 20, 830, 300, 330, 150, CAST.you.shirt);
  head(g, 170, 740, 115, CAST.you, { look: 0.6, surprise: 1, t: 0.5 });
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T('WALLS', 50, 250, 230, '#fff8ec');
  T('>', 160, 460, 200, '#ffd23f');
  T('INFILL', 300, 470, 190, '#ffd23f');
  pill(g, 'WHERE STRENGTH COMES FROM', 640, 640, 1, { size: 40, bg: '#1d2238', fg: '#fff8ec' });
} });
