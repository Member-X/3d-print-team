// Vertical cover (1080x1920) for the Short "Can You 3D Print Food?" — matches the earlier Short covers.
import { registerShot, INK, blob, box, soft, pill, hand } from '/engine/sketch-kit.js';
import { paper } from '../sets.js';
import { CREAM, YEL, BLUE } from '../food.js';
import { plate, salmon } from '../fprint.js';

registerShot('thumb', { draw(g, t) {
  paper(g);
  hand(g, 'THIS CAME OUT', 540, 280, { size: 120, color: CREAM, shadow: INK });
  hand(g, 'OF A', 540, 430, { size: 120, color: CREAM, shadow: INK });
  hand(g, '3D PRINTER', 540, 590, { size: 150, color: YEL, shadow: INK });
  soft(g, 540, 960, 420, '#ffd56a', 0.35);
  plate(g, 540, 1000, 440);
  salmon(g, 540, 960, 1.5, -0.05);
  pill(g, 'CAN YOU 3D PRINT FOOD?', 540, 1420, 1, { size: 50, bg: '#1d2238', fg: CREAM });
} });
