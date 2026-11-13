// YouTube thumbnail for "Why Alcohol Alone Isn't Cleaning Your Build Plate"
import { registerShot, INK, bg, blob, box, soft, line, pill, hand, head, CAST } from '/engine/sketch-kit.js';
import { plate, RED, GRN, CREAM } from '../plates.js';
import { texXS, bottle, OIL, SOAPC, IPAC } from '../clean.js';

registerShot('thumb', { draw(g, t) {
  bg(g, '#6fb7e8');
  g.save(); g.translate(1340, 560); g.fillStyle = '#86c3ee';
  for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2000, (i / 18) * Math.PI * 2, ((i + 0.5) / 18) * Math.PI * 2); g.closePath(); g.fill(); }
  g.restore();
  soft(g, 1250, 460, 560, '#ffffff', 0.35);
  // shiny "clean" plate with a zoomed bubble showing oil in the texture
  plate(g, 1150, 420, 760, 220, 'textured');
  for (const [x, y] of [[880, 360], [1300, 340], [1420, 450]]) { line(g, [[x - 26, y], [x + 26, y]], 8, '#ffffff'); line(g, [[x, y - 26], [x, y + 26]], 8, '#ffffff'); }
  blob(g, 1150, 700, 230, 130, '#fff8ec'); g.save(); g.beginPath(); g.ellipse(1150, 700, 220, 120, 0, 0, 7); g.clip(); texXS(g, 900, 1400, 740, 1); g.restore();
  g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.ellipse(1150, 700, 230, 130, 0, 0, 7); g.stroke();
  // IPA crossed, soap checked
  bottle(g, 820, 960, 'IPA', IPAC, 0.8, -0.1); line(g, [[740, 700], [900, 900]], 22, RED); line(g, [[900, 700], [740, 900]], 22, RED);
  bottle(g, 1470, 960, 'SOAP', SOAPC, 0.8, 0.1); line(g, [[1430, 760], [1470, 800], [1540, 700]], 22, GRN);
  // shocked viewer
  box(g, 1600, 900, 380, 400, 190, CAST.you.shirt);
  head(g, 1790, 800, 125, CAST.you, { look: -0.6, surprise: 1, t: 0.5 });
  const T = (s, x, y, size, col) => { for (const [dx, dy] of [[12, 14], [-4, -4], [4, -4], [-4, 4], [4, 4]]) hand(g, s, x + dx, y + dy, { size, color: INK, align: 'left' }); hand(g, s, x, y, { size, color: col, align: 'left' }); };
  T('LOOKS', 50, 300, 220, '#fff8ec');
  T('CLEAN?', 50, 540, 220, '#ffd23f');
  pill(g, 'ALCOHOL ALONE ISN\'T ENOUGH', 330, 790, 1, { size: 40, bg: '#1d2238', fg: '#fff8ec' });
} });
