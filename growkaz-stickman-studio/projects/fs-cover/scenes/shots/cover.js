// Vertical cover frame for the Short
import { E, alpha } from '/engine/core.js';
import { registerShot, INK, bg, box, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { FIL, ORDER, spool, mount } from '../props.js';
registerShot('cover', { draw(g, t) {
  bg(g, '#ffcf3f');
  g.save(); g.translate(540, 1050); g.fillStyle = '#ffe27a';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2400, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  const T = (s, y, size, col) => { for (const [dx, dy] of [[10, 12], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, 540 + dx, y + dy, { size, color: INK }); hand(g, s, 540, y, { size, color: col }); };
  T('EVERY', 230, 170, '#fff8ec'); T("FILAMENT'S", 400, 170, '#fff8ec'); T('WEAK SPOT', 580, 190, '#ff5a4e');
  ORDER.forEach((k, i) => { const a = -1.2 + i * 0.4; spool(g, 540 + Math.sin(a) * 400, 1150 - Math.cos(a) * 300, 90, FIL[k].col, { rot: i, shadow: false }); });
  box(g, 290, 1330, 500, 400, 180, CAST.you.shirt);
  head(g, 540, 1120, 210, CAST.you, { look: 0, surprise: 1, t: 0.5 });
  mount(g, 200, 1560, 1.0, FIL.PLA.col, 0.9);
} });
