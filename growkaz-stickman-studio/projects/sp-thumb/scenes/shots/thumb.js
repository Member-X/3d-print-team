// YouTube thumbnail for "Tree vs Normal Supports: How to Get Clean Undersides"
import { registerShot, INK, bg, blob, box, soft, line, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { RED, GRN, CREAM, PURP } from '../plates.js';
import { figurine } from '../infill.js';
import { bed, treeSup, normSup } from '../supports.js';
import { check } from '../props.js';

registerShot('thumb', { draw(g, t) {
  bg(g, '#6a4fc4');
  g.save(); g.translate(1380, 560); g.fillStyle = '#7a60d2';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  soft(g, 1380, 560, 560, '#ffffff', 0.3);
  // figure on tree supports
  bed(g, 1380, 900, 900);
  figurine(g, 1180, 900, 2.0, '#ffd23f');
  g.save(); g.translate(1180, 900); g.scale(2, 2); box(g, 60, -190, 220, 44, 22, '#ffd23f'); g.restore();
  treeSup(g, 1560, 900, [[1340, 608], [1500, 608], [1690, 608]], 1, '#ffffff');
  check(g, 1780, 300, 2.6, 1);
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T('NO MORE', 50, 240, 190, '#fff8ec');
  T('SCARS', 50, 450, 230, '#ffd23f');
  pill(g, 'TREE vs NORMAL SUPPORTS', 400, 590, 1, { size: 42, bg: '#1d2238', fg: '#fff8ec' });
  box(g, 20, 900, 300, 330, 150, CAST.you.shirt);
  head(g, 170, 820, 110, CAST.you, { look: 0.6, surprise: 1, t: 0.5 });
} });
