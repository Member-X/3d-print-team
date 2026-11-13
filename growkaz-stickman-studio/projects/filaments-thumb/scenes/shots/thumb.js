// YouTube thumbnail for "7 Filaments, One Printer" (rendered as a still, scaled to 1280x720)
import { E, shade, alpha } from '/engine/core.js';
import { registerShot, INK, bg, blob, flat, box, line, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { FIL, ORDER, spool, mount, sun } from '../props.js';

registerShot('thumb', { draw(g, t) {
  // bright burst background
  bg(g, '#ffcf3f');
  g.save(); g.translate(1450, 520); g.fillStyle = '#ffe27a';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  // fan of spools behind the face
  const fan = ['PLA', 'PETG', 'ABS', 'TPU', 'CF'];
  fan.forEach((k, i) => { const a = -0.9 + i * 0.45; spool(g, 1540 + Math.sin(a) * 400, 570 - Math.cos(a) * 300, 120, FIL[k].col, { rot: i, shadow: false }); });
  // surprised maker
  box(g, 1260, 840, 560, 400, 200, CAST.you.shirt);
  head(g, 1540, 610, 220, CAST.you, { look: -0.25, surprise: 1, t: 0.5 });
  // drooping PLA mount in front
  mount(g, 1080, 1010, 1.15, FIL.PLA.col, 0.9);
  // title text, two lines, heavy ink shadow
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T('WHICH', 90, 300, 260, '#fff8ec');
  T('FILAMENT?', 90, 560, 260, '#ff5a4e');
  pill(g, '7 FILAMENTS COMPARED', 480, 790, 1, { size: 40, bg: '#1d2238', fg: '#fff8ec' });
} });
