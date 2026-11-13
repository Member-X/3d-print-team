// 03 — why isn't it in your kitchen (i), the verdict (j), outro (k)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { arrow, bubble, printer, nozzle } from '../props.js';
import { pw, popAt, inAt, sc, poly, YEL, RED, GRN, CREAM, SLATE, ORG, BLUE, PINK, BRASS, clock, priceTag, germ, cutter, sheet } from '../food.js';
import { stopwatch } from '../fails.js';
import { S } from '../lib.js';
import { chCard } from '../plates.js';
import { hotend } from '../noz.js';
import { CHOC, DOUGH, MUSH, syringe, spiral, foodPrinter, capsule, potato, blender, chocBar, lattice, steak, plate, broccoli, carrotCoins, meatSlice, astronaut, powderCan, toaster, sandwich, cracker, ELDER } from '../fprint.js';

const C9 = (g, t, n, title, icon) => chCard(g, t, n, title, icon, 9);
const Q = (g, x, y, s = 1, a = 1) => { if (a > 0) hand(g, '?', x, y, { size: 220 * s, color: YEL, shadow: INK, alpha: clamp(a) }); };
const pan = (g, x, y, s = 1) => { sc(g, x, y, s); blob(g, 0, 0, 160, 50, '#3a4166'); blob(g, 0, -8, 130, 36, '#5a6390'); box(g, 150, -14, 220, 28, 12, '#262b40'); g.restore(); };
const knife = (g, x, y, s = 1, rot = 0.3) => { sc(g, x, y, s, rot); box(g, -20, 60, 40, 140, 12, '#3a4166'); poly(g, [[-24, 60], [24, 60], [24, -200], [-10, -170]], '#e2e7ee'); g.restore(); };
const fullPlate = (g, x, y, s = 1) => { plate(g, x, y, 260 * s); broccoli(g, x - 110 * s, y - 10 * s, 0.9 * s); carrotCoins(g, x + 10 * s, y + 20 * s, 0.8 * s); meatSlice(g, x + 120 * s, y - 6 * s, 0.8 * s); };
const videoCard = (g, x, y, s = 1, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); sc(g, x, y, s); sbox(g, -360, -210, 720, 420, 24, '#ffffff'); box(g, -330, -180, 660, 300, 14, '#f3ead8'); cutter(g, -170, -30, 1.1, BLUE); hand(g, 'FOOD SAFE?', 120, -70, { size: 64, color: RED }); hand(g, 'which filaments', 120, 10, { size: 40 }); blob(g, 0, 160, 34, 34, RED); poly(g, [[-10, 144], [-10, 176], [16, 160]], '#ffffff'); g.restore(); g.restore(); };
const part = (g, x, y, w, h, col, rot = 0) => { sc(g, x, y, 1, rot); sbox(g, -w / 2, -h / 2, w, h, 12, col); g.restore(); };

// ---------- CH8 SO WHY ISN'T IT IN YOUR KITCHEN? ----------
S('i01', 'paper', (g, t) => C9(g, t, 8, "SO WHY ISN'T IT\nIN YOUR KITCHEN?", (g) => toaster(g, 0, 120, 0.9)), [1, 1.04, 0, -10]);
S('i02', 'paper', (g, t) => { stopwatch(g, 960, 520, 220, (t * 0.4) % 1); pill(g, 'PROBLEM 1: SPEED', 960, 900, popAt(t, 0.3), { size: 54, bg: '#ffb8a8' }); });
S('i03', 'paper', (g, t, info) => { foodPrinter(g, 760, 980, 1.05, { t, k: clamp(t / (info.dur * 4)), col: DOUGH }); clock(g, 1480, 460, 170, t * 0.6); pill(g, 'MINUTES… OR MORE', 1480, 760, pw(info, 'minutes', 3.4, t), { size: 46, bg: CREAM }); });
S('i04', 'kitchen', (g, t, info) => { toon(g, { x: 520, y: GY(), t, look: 0.6, expr: 'smile', hands: { front: [120, -260] } }); sandwich(g, 820, 640, 1, clamp(t / 2.5)); foodPrinter(g, 1420, GY() - 10, 0.65, { t, shape: (g) => cracker(g, 0, -40, 0.8, clamp(t / (info.dur * 6))) }); if (t > 2.6) lot(g, 'check', 820, 420, 110, t - 2.6); }, [1, 1.05, 0, -15]);
S('i05', 'paper', (g, t) => { pill(g, 'PROBLEM 2: PREP', 960, 520, popAt(t, 0.3), { size: 60, bg: '#ffb8a8' }); });
S('i06', 'paper', (g, t, info) => { blender(g, 560, 920, 1.3, t, 1, '#e0b07a'); [['#f1d39a', 1100], ['#ff9fb6', 1300], ['#b9c4a0', 1500]].forEach(([c, x], i) => { const k = pw(info, 'filling', 3.2 + i * 0.5, t); capsule(g, x, 760, 1.6, c); if (k > 0) lot(g, 'check', x, 420, 80, t - wt(info, 'filling', 3.2) - i * 0.5); }); pill(g, 'EVERYTHING AS A PASTE', 1300, 220, pw(info, 'paste', 2.0, t), { size: 44, bg: CREAM }); });
S('i07', 'paper', (g, t) => { clock(g, 960, 520, 240, t * 2.4); lot(g, 'clock', 1440, 300, 120, t - 0.4); hand(g, 'there goes your time', 960, 900, { size: 56, color: SLATE, alpha: popAt(t, 0.8) }); });
S('i08', 'paper', (g, t) => { pill(g, 'PROBLEM 3: CLEANING', 960, 520, popAt(t, 0.3), { size: 60, bg: '#ffb8a8' }); });
S('i09', 'paper', (g, t, info) => { const k = pw(info, 'apart', 3.6, t, 0.8); part(g, 760 - k * 220, 560, 70, 300, '#eef3f8', -k * 0.3); part(g, 760, 560 - k * 140, 30, 220, '#c9d1de'); part(g, 760 + k * 220, 600, 80, 80, '#cfd6e2', k * 0.4); for (let i = 0; i < 5; i++) germ(g, 1280 + (i % 3) * 140, 420 + Math.floor(i / 3) * 160, 0.9, t + i, '#7cd36d', popAt(t, 0.4 + i * 0.2)); pill(g, 'WASH EVERY PART', 960, 920, pw(info, 'washed', 5.0, t), { size: 46, bg: CREAM }); });
S('i10', 'paper', (g, t) => { hotend(g, 760, 520, 1.8); blob(g, 760, 760, 34, 28, '#8a93ab'); toon(g, { x: 1380, y: 1000, s: 0.9, t, look: -0.7, expr: 'flat', hands: { front: [-40, -380] } }); pill(g, 'FIDDLY', 1380, 240, popAt(t, 0.6), { size: 54, bg: '#ffb8a8' }); }, [1, 1.05, 0, -15]);
S('i11', 'paper', (g, t) => { hotend(g, 960, 480, 1.8); potato(g, 960, 760, 0.6 + 0.05 * Math.sin(t * 3)); lot(g, 'warn', 1400, 320, 150, t - 0.8); hand(g, "yesterday's mashed potato", 960, 980, { size: 52, alpha: popAt(t, 0.4) }); });
S('i12', 'paper', (g, t, info) => { printer(g, 760, 920, 0.9, { t }); chocBar(g, 1380, 560, 1); lot(g, 'cross', 1380, 560, 220, t - wt(info, 'filament', 2.4)); hand(g, 'not through your filament printer', 960, 160, { size: 54, alpha: popAt(t, 0.4) }); });
S('i13', 'paper', (g, t, info) => { hotend(g, 640, 520, 1.6); pill(g, 'NOT BUILT TO COME APART + WASH', 1320, 380, popAt(t, 0.3), { size: 40, bg: CREAM }); nozzle(g, 1320, 640, 1.3, BRASS); pill(g, 'BRASS: Pb ~3%', 1320, 840, pw(info, 'lead', 3.8, t), { size: 50, bg: YEL }); });
S('i14', 'paper', (g, t, info) => { cutter(g, 760, 560, 2.4, BLUE); pill(g, 'A DIFFERENT QUESTION', 1340, 560, pw(info, 'different', 2.4, t), { size: 52, bg: YEL }); hand(g, 'printing things that touch food', 960, 180, { size: 52, alpha: popAt(t, 0.3) }); });
S('i15', 'paper', (g, t, info) => { videoCard(g, 760, 520, 1.1, popAt(t, 0.3)); arrow(g, 1220, 520, 1440, 860, pw(info, 'description', 4.6, t)); pill(g, 'LINK IN THE DESCRIPTION', 1460, 940, pw(info, 'description', 4.6, t), { size: 44, bg: YEL }); });
S('i16', 'paper', (g, t, info) => { foodPrinter(g, 640, 900, 0.8, { t }); priceTag(g, 640, 240, '$$$$', 1.2); blender(g, 1380, 900, 1, t, 0); priceTag(g, 1380, 360, '$', 0.9); pill(g, 'BAKERIES + RESTAURANTS', 960, 1000, pw(info, 'bakeries', 4.0, t), { size: 44, bg: CREAM }); });

// ---------- CH9 THE VERDICT ----------
S('j01', 'paper', (g, t) => C9(g, t, 9, 'THE VERDICT', (g) => { toaster(g, -60, 120, 0.8); Q(g, 150, 0, 0.5, 1); }), [1, 1.04, 0, -10]);
S('j02', 'paper', (g, t) => { box(g, 200, 800, 1520, 30, 8, '#c98b4f'); toaster(g, 620, 800, 1.1); g.save(); g.setLineDash([18, 14]); g.strokeStyle = SLATE; g.lineWidth = 5; g.strokeRect(1060, 400, 420, 400); g.restore(); hand(g, 'a problem you don\'t have', 1270, 300, { size: 46, alpha: popAt(t, 0.8) }); });
S('j03', 'paper', (g, t, info) => { knife(g, 520, 560, 1.4); pan(g, 1000, 620, 1.3); lot(g, 'check', 760, 300, 120, t - 0.6); lattice(g, 1560, 520, 130, t); hand(g, 'except treats', 1560, 760, { size: 46, color: SLATE, alpha: pw(info, 'treats', 0.8, t) }); });
S('j04', 'paper', (g, t) => { pill(g, 'SHAPE + CONTROL', 960, 520, popAt(t, 0.3), { size: 80, bg: YEL }); lot(g, 'star', 960, 260, 150, t - 0.6); });
S('j05', 'paper', (g, t, info) => { lattice(g, 620, 520, 180, t); steak(g, 1340, 540, 0.9); lot(g, 'check', 620, 260, 100, t - 0.4); lot(g, 'check', 1340, 260, 100, t - wt(info, 'steak', 2.6)); });
S('j06', 'paper', (g, t) => { fullPlate(g, 960, 600, 1.3); lot(g, 'heart', 1440, 300, 130, t - 0.6); });
S('j07', 'paper', (g, t, info) => { astronaut(g, 760, 1000, 0.9, t); powderCan(g, 1240, 900, 1.2, YEL, 'FLOUR'); powderCan(g, 1460, 900, 1.2, '#ffffff', 'MILK'); hand(g, 'keeps for years', 1350, 520, { size: 50, alpha: pw(info, 'years', 3.6, t) }); });
S('j08', 'paper', (g, t, info) => { fullPlate(g, 700, 640, 1); sheet(g, 1380, 560, 1, 'MY MEAL', ['protein: 30 g', 'vitamin D', 'iron'], popAt(t, 0.6), 0.05); pill(g, 'STILL EARLY', 960, 960, pw(info, 'early', 6.6, t), { size: 46, bg: CREAM }); });
S('j09', 'paper', (g, t, info) => { printer(g, 560, 900, 0.8, { t }); foodPrinter(g, 1360, 900, 0.8, { t, k: clamp(t / info.dur) }); pill(g, 'ONE LAYER AT A TIME', 960, 200, pw(info, 'layer', 3.0, t), { size: 54, bg: YEL }); });

// ---------- OUTRO ----------
S('k01', 'paper', (g, t, info) => { steak(g, 560, 560, 0.9); lattice(g, 1360, 520, 170, t); Q(g, 960, 560, 0.6, popAt(t, 0.4)); bubble(g, 960, 920, 560, 150, pw(info, 'comments', 4.0, t)); hand(g, 'tell me in the comments', 960, 920, { size: 44, alpha: pw(info, 'comments', 4.0, t) }); });
S('k02', 'paper', (g, t) => { lot(g, 'heart', 960, 440, 260, t - 0.2); pill(g, 'LIKE', 960, 780, popAt(t, 0.4), { size: 70, bg: YEL }); });
S('k03', 'paper', (g, t, info) => { pill(g, 'SHARE', 640, 520, pw(info, 'share', 0.3, t), { size: 70, bg: CREAM }); pill(g, 'SUBSCRIBE', 1280, 520, pw(info, 'subscribe', 3.0, t), { size: 70, bg: RED, fg: '#ffffff' }); lot(g, 'star', 1280, 300, 120, t - wt(info, 'subscribe', 3.0)); hand(g, 'Layers Explained', 960, 860, { size: 64, color: SLATE, alpha: popAt(t, 1.0) }); });
