// YouTube thumbnail for "7 Print Fails" (rendered as a still, scaled to 1280x720)
import { E, shade, alpha } from '/engine/core.js';
import { registerShot, INK, bg, blob, flat, box, line, curve, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { printer } from '../props.js';
import { PART, nest } from '../fails.js';

registerShot('thumb', { draw(g, t) {
  bg(g, '#7cc4ec');
  g.save(); g.translate(1420, 560); g.fillStyle = '#a6dcf6';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  // printer with spaghetti erupting out of it
  const p = printer(g, 1300, 1060, 1.05, { t: 0, headX: 0.3, part: (g) => nest(g, 0, -190, 170, PART, 1, 0) });
  nest(g, 1300, 470, 230, PART, 0.9, 1.3);
  curve(g, [p.headX, p.headY], [p.headX + 90, p.headY + 60], [1340, 560], 6, PART);
  // shocked maker peeking from the right
  box(g, 1500, 860, 440, 400, 200, CAST.you.shirt);
  head(g, 1700, 640, 190, CAST.you, { look: -0.5, surprise: 1, t: 0.5 });
  // title
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T('WHY IT', 80, 300, 260, '#fff8ec');
  T('FAILED?', 80, 560, 260, '#ff5a4e');
  pill(g, '7 PRINT FAILS FIXED', 440, 790, 1, { size: 44, bg: '#1d2238', fg: '#fff8ec' });
} });
