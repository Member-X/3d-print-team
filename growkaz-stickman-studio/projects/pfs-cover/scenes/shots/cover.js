// Vertical cover for the "7 Print Fails" Short (1080x1920)
import { INK, registerShot, bg, blob, box, curve, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { printer } from '../props.js';
import { PART, nest } from '../fails.js';
registerShot('cover', { draw(g) {
  bg(g, '#7cc4ec');
  g.save(); g.translate(540, 1150); g.fillStyle = '#a6dcf6';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2400, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  const p = printer(g, 540, 1520, 1.2, { t: 0, headX: 0.3, part: (g) => nest(g, 0, -190, 170, PART, 1, 0) });
  nest(g, 540, 900, 260, PART, 0.9, 1.3);
  curve(g, [p.headX, p.headY], [p.headX + 90, p.headY + 60], [580, 980], 6, PART);
  box(g, 700, 1600, 420, 400, 190, CAST.you.shirt); head(g, 900, 1430, 170, CAST.you, { look: -0.5, surprise: 1, t: 0.5 });
  const T = (s, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, 540 + dx, y + dy, { size, color: INK }); hand(g, s, 540, y, { size, color: col }); };
  T('WHY DID IT', 230, 170, '#fff8ec'); T('FAIL?', 440, 230, '#ff5a4e');
  pill(g, '7 PRINT FAILS', 540, 620, 1, { size: 52, bg: '#1d2238', fg: '#fff8ec' });
} });
