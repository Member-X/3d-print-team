// YouTube thumbnail for "Which 3D Printing Filaments Are Actually Food Safe?"
import { E, shade, alpha } from '/engine/core.js';
import { registerShot, INK, bg, blob, flat, box, line, curve, soft, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { spool, nozzle } from '../props.js';
import { cutter, starCookie, YEL, RED, BLUE, CREAM, BRASS, PETG, GRN } from '../food.js';

registerShot('thumb', { draw(g, t) {
  bg(g, '#ffb36b');
  g.save(); g.translate(1330, 540); g.fillStyle = '#ffc98f';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  soft(g, 1300, 520, 520, '#ffffff', 0.35);
  // spool behind, giant cookie cutter on top, cookie, brass nozzle with warning
  spool(g, 1560, 300, 170, GRN, { rot: 0.4, shadow: false });
  starCookie(g, 980, 840, 1.1, 0.3);
  cutter(g, 1260, 520, 2.1, PETG, -0.12);
  nozzle(g, 920, 470, 1.5, BRASS);
  blob(g, 830, 250, 62, 62, RED); hand(g, '?', 830, 278, { size: 110, color: CREAM });
  // shocked viewer bottom-right
  box(g, 1520, 870, 400, 400, 200, CAST.you.shirt);
  head(g, 1720, 760, 140, CAST.you, { look: -0.6, surprise: 1, t: 0.5 });
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T('SAFE TO', 70, 300, 210, '#fff8ec');
  T('EAT?', 80, 590, 300, '#ffd23f');
  pill(g, 'WHICH FILAMENTS ARE FOOD SAFE', 430, 830, 1, { size: 42, bg: '#1d2238', fg: '#fff8ec' });
} });
