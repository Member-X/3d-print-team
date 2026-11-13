// YouTube thumbnail for "The Washing Machine That Uses No Water"
import { E, shade, alpha } from '/engine/core.js';
import { registerShot, INK, bg, blob, flat, box, line, curve, soft, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { co2Machine, noWater, shirt, tumble, BLUE, ORG, YEL, RED, AQUA } from '../wash.js';

registerShot('thumb', { draw(g, t) {
  bg(g, '#7cc4ec');
  g.save(); g.translate(1350, 560); g.fillStyle = '#a6dcf6';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  soft(g, 1300, 620, 520, '#ffffff', 0.35);
  co2Machine(g, 1230, 1020, 1.25, { t: 0.4, liquid: 0, psi: 950, inside: (g) => tumble(g, 0.6, 140, [BLUE, ORG, YEL, RED], 1, 0.75) });
  noWater(g, 1080, 230, 1.2, 1);
  // shocked viewer peeking bottom-right
  box(g, 1500, 920, 400, 400, 200, CAST.you.shirt);
  head(g, 1700, 740, 150, CAST.you, { look: -0.6, surprise: 1, t: 0.5 });
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T('NO', 80, 300, 300, '#fff8ec');
  T('WATER?!', 70, 580, 270, '#ffd23f');
  pill(g, 'IT WASHES WITH CO2', 420, 820, 1, { size: 46, bg: '#1d2238', fg: '#fff8ec' });
} });
