// YouTube thumbnail for "Smooth vs Textured PEI: Which Build Plate Should You Use?"
import { registerShot, INK, bg, blob, box, soft, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { plate, part, RED, CREAM, ORG } from '../plates.js';

registerShot('thumb', { draw(g, t) {
  bg(g, '#7ccf8a');
  g.save(); g.translate(1340, 560); g.fillStyle = '#93d99f';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  soft(g, 1280, 520, 560, '#ffffff', 0.35);
  // smooth plate behind, textured plate in front with a warping part
  g.save(); g.translate(1420, 330); g.rotate(-0.08); plate(g, 0, 0, 640, 190, 'smooth'); g.restore();
  plate(g, 1200, 640, 820, 230, 'textured');
  part(g, 1200, 535, 520, 230, ORG, 1.4);
  blob(g, 900, 300, 62, 62, RED); hand(g, '?', 900, 328, { size: 110, color: CREAM });
  // shocked viewer
  box(g, 1600, 900, 380, 400, 190, CAST.you.shirt);
  head(g, 1790, 800, 125, CAST.you, { look: -0.6, surprise: 1, t: 0.5 });
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T("WON'T", 60, 300, 230, '#fff8ec');
  T('STICK?', 60, 560, 230, '#ffd23f');
  pill(g, 'SMOOTH vs TEXTURED PEI', 400, 820, 1, { size: 46, bg: '#1d2238', fg: '#fff8ec' });
} });
