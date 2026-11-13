// 03 — ch6 tiny 0.2 (g), ch7 brass/steel (h), ch8 swapping (i), ch9 which nozzle (j), ch10 payoff (k), outro (l)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { spool, printer, gear, check, cross, arrow, bubble, bracketL, thermo } from '../props.js';
import { magnifier, caliper, stringTowers } from '../fails.js';
import { pw, pb, stamp, cutter, specks, glitter, toyBlock } from '../food.js';
import { toolCase, vase, planter, proto } from '../icons.js';
import { S } from '../lib.js';
import { BRASS, HSTEEL, SSTEEL, RED, YEL, GRN, BLUE, ORG, CREAM, SLATE, PURP, DARK, SIZES, popAt, inAt, popDraw, sc, poly, nz, hotend, lineXS, wallXS, hook, bag, mini, blurText, screen, bin, chCard, nozzleRow, zipBag, slicerCard, seesaw, sandpaper, grit, noodle } from '../noz.js';

const PX = 600;
const ringJ = (g, x, y, r) => { g.strokeStyle = '#d9b24a'; g.lineWidth = 18; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); blob(g, x, y - r, 22, 22, '#9fe3f2'); };
const row = (g, y, label, col, a, items) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); pill(g, label, 300, y, 1, { size: 56, bg: col }); items(g); g.restore(); };

// ---------- CH6 THE TINY POINT TWO ----------
S('g01', 'paper', (g, t) => chCard(g, t, 6, 'THE TINY\nPOINT TWO', (g) => { nz(g, -90, -20, 0.9, 0.2, SSTEEL); mini(g, 130, 160, 0.55, 0); }), [1, 1.04, 0, -10]);

S('g02', 'paper', (g, t) => {
  box(g, 700, 620, 520, 260, 130, '#f1c09a'); flat(g, 1040, 640, 130, 90, '#f7d4b8');
  popDraw(g, 1020, 650, popAt(t, 0.3), (g) => mini(g, 0, 0, 0.45, 0)); pill(g, 'THUMBNAIL-SIZED', 960, 900, popAt(t, 0.7), { size: 50, bg: YEL });
}, [1, 1.06, 0, 0]);

S('g03', 'paper', (g, t) => { nz(g, 480, 460, 1.1, 0.4, BRASS, { label: '0.4' }); mini(g, 1180, 900, 1.6, 0.9 * inAt(t, 0.3, 1.2)); }, [1, 1.05, 0, 0]);

S('g04', 'paper', (g, t, info) => {
  nz(g, 480, 460, 1.1, 0.2, SSTEEL, { label: '0.2' }); mini(g, 1180, 900, 1.6, 0);
  magnifier(g, 1240, 560, 170 * pw(info, 'buckles', 2.6, t) + 1, (g) => mini(g, 1180, 900, 1.6, 0)); lot(g, 'star', 1560, 260, 160, t - wt(info, 'letters', 4.5));
}, [1, 1.05, 0, 0]);

S('g05', 'paper', (g, t) => { lot(g, 'clock', 960, 480, 380, t - 0.1); pill(g, 'THE PRICE: TIME', 960, 820, popAt(t, 0.3), { size: 66, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);

S('g06', 'paper', (g, t, info) => {
  lineXS(g, 600, 560, 0.45 * PX * 0.8, 0.2 * PX * 0.8, GRN, { dims: ['0.4', ''] });
  lineXS(g, 1200, 560, 0.22 * PX * 0.8, 0.1 * PX * 0.8, PURP, { a: popAt(t, 0.8), dims: ['0.2', ''] });
  pill(g, '≈ 1/4 THE FILAMENT PER LINE', 960, 260, pw(info, 'quarter', 3.8, t), { size: 50, bg: YEL });
  pill(g, 'SEVERAL TIMES LONGER', 960, 880, pw(info, 'longer', 7.4, t), { size: 50, bg: '#ffb8a8' });
}, [1, 1.05, 0, 0]);

S('g07', 'paper', (g, t, info) => {
  popDraw(g, 440, 760, pw(info, 'miniatures', 1.7, t), (g) => mini(g, 0, 0, 0.8, 0));
  popDraw(g, 800, 560, pw(info, 'jewelry', 2.4, t), (g) => ringJ(g, 0, 0, 90));
  popDraw(g, 1160, 560, pw(info, 'text', 3.1, t), (g) => hand(g, 'tiny text', 0, 0, { size: 44 }));
  popDraw(g, 1520, 560, pw(info, 'gears', 4.0, t), (g) => gear(g, 0, 0, 90, PURP, t, 12));
}, [1, 1.05, 0, 0]);

S('g08', 'paper', (g, t) => { nz(g, 960, 600, 1.8, 0.2, SSTEEL, { label: '0.2' }); pill(g, 'PICKIER', 960, 220, popAt(t, 0.2), { size: 70, bg: YEL }); }, [1, 1.06, 0, 0]);

S('g09', 'paper', (g, t, info) => {
  nz(g, 760, 620, 2.4, 0.2, SSTEEL); const k = ease.inOut(prog(t, 0.4, 1.8)); blob(g, 760, lerp(300, 610, k), 14, 12, '#6b4a2a');
  lot(g, 'warn', 1260, 380, 200, t - 2.0); pill(g, 'A SPECK CAN BLOCK IT', 1300, 700, popAt(t, 2.0), { size: 50, bg: '#ffb8a8' });
}, [1, 1.05, 0, 0]);

S('g10', 'paper', (g, t, info) => {
  spool(g, 520, 520, 200, DARK, { rot: t * 0.5, label: 'FIBER', labelSize: 44 }); specks(g, 520, 520, t, 1, '#c3cad8');
  spool(g, 1060, 520, 200, PURP, { rot: t * 0.5, label: 'GLITTER', labelSize: 44 }); glitter(g, 1060, 520, 220, t);
  lot(g, 'cross', 1540, 520, 300, t - wt(info, 'jam', 2.2)); hand(g, '0.2', 1540, 760, { size: 70 });
}, [1, 1.05, 0, 0]);

S('g11', 'paper', (g, t, info) => {
  screen(g, 960, 460, 1100, 420, [{ t: 'BAMBU LAB · 0.2 mm NOZZLE', col: '#c3cad8' }, { t: 'CARBON / GLASS FIBER: NEVER', col: '#ff8a80' }, { t: 'FLEXIBLE TPU: NOT RECOMMENDED', col: YEL }], '#262b40', popAt(t, 0.2));
  lot(g, 'cross', 1560, 820, 200, t - wt(info, 'never', 1.4));
}, [1, 1.05, 0, 0]);

S('g12', 'paper', (g, t) => {
  toolCase(g, 960, 860, 2.0, ORG); popDraw(g, 960, 520, popAt(t, 0.4), (g) => nz(g, 0, 0, 0.9, 0.2, SSTEEL, { label: '0.2' }));
  pill(g, 'SPECIAL TOOL, SPECIAL PRINTS', 960, 180, popAt(t, 0.8), { size: 50, bg: YEL }); lot(g, 'star', 1300, 420, 150, t - 1.0);
}, [1, 1.05, 0, 0]);

// ---------- CH7 BRASS, STEEL & GRITTY FILAMENTS ----------
S('h01', 'paper', (g, t) => chCard(g, t, 7, 'BRASS, STEEL &\nGRITTY FILAMENTS', (g) => { nz(g, -160, 40, 0.65, 0.4, BRASS); nz(g, 0, 40, 0.65, 0.4, HSTEEL); nz(g, 160, 40, 0.65, 0.4, SSTEEL); }), [1, 1.04, 0, -10]);

S('h02', 'paper', (g, t) => { nz(g, 960, 640, 2.2, 0.4, BRASS); pill(g, 'BRASS', 960, 780, popAt(t, 0.2), { size: 60, bg: YEL }); }, [1, 1.05, 0, 0]);

S('h03', 'paper', (g, t, info) => {
  nz(g, 760, 620, 2.0, 0.4, BRASS); soft(g, 760, 560, 260, RED, 0.25 + 0.1 * Math.sin(t * 4));
  pill(g, 'GREAT AT MOVING HEAT', 1340, 420, pw(info, 'heat', 1.0, t), { size: 50, bg: '#b6ecb0' }); pill(g, 'BUT SOFT', 1340, 620, pw(info, 'soft', 1.8, t), { size: 56, bg: '#ffb8a8' });
}, [1, 1.05, 0, 0]);

S('h04', 'paper', (g, t, info) => {
  spool(g, 440, 520, 180, DARK, { rot: t * 0.4, label: 'CARBON FIBER', labelSize: 38, labelA: pw(info, 'carbon', 1.2, t) });
  spool(g, 960, 520, 180, '#e8ecf4', { rot: t * 0.4, label: 'GLASS FIBER', labelSize: 38, labelA: pw(info, 'glass', 2.1, t) });
  spool(g, 1480, 520, 180, '#b8f5a0', { rot: t * 0.4, label: 'GLOW', labelSize: 38, labelA: pw(info, 'glowing', 3.1, t) }); soft(g, 1480, 520, 240, '#b8f5a0', 0.45 * pw(info, 'glowing', 3.1, t));
}, [1, 1.05, 0, 0]);

S('h05', 'paper', (g, t, info) => {
  const w = ease.inOut(prog(t, 1.4, 5.2)); nz(g, 640, 700, 2.4, 0.4, BRASS, { wear: w }); grit(g, 640, 180, 640, 700, t, 14);
  sandpaper(g, 1120, 380, 420, 220, t); pill(g, 'LIKE SANDPAPER', 1330, 680, pw(info, 'sandpaper', 1.4, t), { size: 50, bg: YEL }); pill(g, 'HOLE WEARS WIDER', 1330, 820, pw(info, 'wider', 4.4, t), { size: 46, bg: '#ffb8a8' });
}, [1, 1.05, 0, 0]);

S('h06', 'paper', (g, t, info) => {
  noodle(g, 260, 760, 380, 40, GRN, 1); for (let i = 0; i < 6; i++) blob(g, 300 + i * 80, 380 + (i % 2 ? 12 : -10), 30, 26 + (i % 3) * 8, GRN); hand(g, 'UNEVEN LINES', 510, 470, { size: 40, alpha: pw(info, 'uneven', 1.4, t) });
  caliper(g, 820, 400, 0.9, 0.6); hand(g, 'OFF SIZE', 1000, 480, { size: 40, alpha: pw(info, 'size', 2.8, t) });
  nz(g, 1560, 600, 1.4, 0.4, BRASS, { wear: 1, shine: 1 }); hand(g, 'ROUNDED, SHINY TIP', 1560, 720, { size: 40, alpha: pw(info, 'rounded', 4.4, t) });
  lot(g, 'warn', 960, 820, 170, t - 0.4);
}, [1, 1.05, 0, 0]);

S('h07', 'paper', (g, t) => { popDraw(g, 960, 640, popAt(t, 0.1), (g) => nz(g, 0, 0, 2.2, 0.4, HSTEEL)); pill(g, 'HARDENED STEEL', 960, 790, popAt(t, 0.4), { size: 60, bg: '#c3cad8' }); lot(g, 'check', 1300, 330, 180, t - 0.7); }, [1, 1.05, 0, 0]);

S('h08', 'paper', (g, t, info) => {
  pill(g, 'BAMBU LAB SAYS', 960, 160, popAt(t, 0.1), { size: 50, bg: CREAM });
  [['CF', DARK], ['GF', '#e8ecf4'], ['GLOW', '#b8f5a0']].forEach(([l, c], i) => spool(g, 440 + i * 280, 520, 110, c, { rot: t * 0.4, label: l, labelSize: 34 }));
  arrow(g, 1240, 480, 1460, 520, popAt(t, 1.2), INK, 6); nz(g, 1600, 600, 1.2, 0.4, HSTEEL, { label: 'HARDENED', lbg: '#c3cad8', la: popAt(t, 1.4) });
}, [1, 1.05, 0, 0]);

S('h09', 'paper', (g, t, info) => {
  hand(g, 'A1', 480, 220, { size: 90, alpha: popAt(t, 0.1) }); nz(g, 480, 620, 1.3, 0.4, SSTEEL, { label: 'STOCK: STAINLESS', lbg: CREAM });
  const k = pw(info, 'swap', 2.6, t); arrow(g, 700, 520, 1100, 520, k, RED, 8);
  popDraw(g, 1400, 860, k, (g) => hotend(g, 0, 0, 0.9, 0.4, HSTEEL)); pill(g, 'HARDENED STEEL HOT END', 1400, 960, k, { size: 42, bg: '#c3cad8' });
}, [1, 1.05, 0, 0]);

S('h10', 'paper', (g, t, info) => {
  hand(g, 'ON THE A1', 960, 170, { size: 60, alpha: popAt(t, 0.1) });
  spool(g, 640, 520, 170, GRN, { rot: t * 0.4, label: 'BAMBU PLA-CF', labelSize: 36 }); lot(g, 'check', 640, 300, 140, t - wt(info, 'PLA', 1.6));
  spool(g, 1280, 520, 170, BLUE, { rot: t * 0.4, label: 'BAMBU PETG-CF', labelSize: 36 }); lot(g, 'check', 1280, 300, 140, t - wt(info, 'PETG', 2.4));
}, [1, 1.05, 0, 0]);

S('h11', 'workshop', (g, t) => { printer(g, 1200, 620, 0.95, { t }); hand(g, 'P2S', 1200, 120, { size: 80, alpha: popAt(t, 0.1) }); pill(g, 'COMES WITH HARDENED STEEL', 760, 220, popAt(t, 0.4), { size: 44, bg: '#c3cad8' }); lot(g, 'check', 1560, 160, 150, t - 0.8); }, [1, 1.05, 0, -15]);

S('h12', 'paper', (g, t, info) => { spool(g, 640, 520, 200, DARK, { rot: t * 0.5, label: 'FIBER-FILLED', labelSize: 40 }); hand(g, '+', 960, 520, { size: 140 }); popDraw(g, 1300, 600, pw(info, 'six', 2.6, t), (g) => nz(g, 0, 0, 1.4, 0.6, HSTEEL, { label: '0.6' })); }, [1, 1.05, 0, 0]);

S('h13', 'paper', (g, t, info) => {
  nz(g, 560, 640, 2.0, 0.4, HSTEEL); for (let i = 0; i < 4; i++) { const p = (t * 0.9 + i / 4) % 1; line(g, [[560 + (i - 1.5) * 10, lerp(160, 620, p) - 30], [560 + (i - 1.5) * 10 + 22, lerp(160, 620, p)]], 6, '#262b40'); }
  hand(g, '0.4 · JAMS', 560, 800, { size: 44, alpha: popAt(t, 0.6) });
  nz(g, 1360, 640, 2.0, 0.6, HSTEEL); for (let i = 0; i < 4; i++) { const p = (t * 0.9 + i / 4) % 1; line(g, [[1360 + (i - 1.5) * 10, lerp(160, 760, p) - 30], [1360 + (i - 1.5) * 10 + 22, lerp(160, 760, p)]], 6, '#262b40'); }
  hand(g, '0.6 · ROOM TO PASS', 1360, 800, { size: 44, alpha: pw(info, 'room', 2.8, t) }); lot(g, 'check', 1600, 400, 150, t - wt(info, 'room', 2.8));
}, [1, 1.05, 0, 0]);

S('h14', 'paper', (g, t, info) => {
  nz(g, 520, 640, 1.6, 0.4, HSTEEL); const k = ease.inOut(prog(t, 2.0, 4.0));
  thermo(g, 1180, 820, 520, lerp(0.45, 0.62, k), RED, [[0.62, '+10–20°F / +5–10°C', inAt(t, wt(info, 'Fahrenheit', 5.6))]]);
  pill(g, 'STEEL MOVES HEAT A BIT WORSE', 960, 160, popAt(t, 0.3), { size: 46, bg: CREAM });
}, [1, 1.05, 0, 0]);

S('h15', 'kitchen', (g, t, info) => {
  g.save(); g.translate(720, 560); g.scale(1, 0.5); cutter(g, 0, 0, 1.0, BLUE); g.restore();
  nz(g, 1300, 640, 1.0, 0.4, BRASS); pill(g, 'BRASS: A LITTLE LEAD', 1300, 760, pw(info, 'lead', 2.8, t), { size: 44, bg: '#ffb8a8' });
  pill(g, 'FOOD PRINTS: STAINLESS', 960, 180, pw(info, 'stainless', 5.2, t), { size: 50, bg: '#b6ecb0' });
}, [1, 1.05, 0, -10]);

S('h16', 'paper', (g, t, info) => {
  nz(g, 600, 560, 1.6, 0.4, SSTEEL, { label: 'STAINLESS', lbg: '#b6ecb0' }); lot(g, 'check', 600, 200, 170, t - wt(info, 'stainless', 1.4));
  nz(g, 1320, 560, 1.6, 0.4, HSTEEL, { label: 'HARDENED', lbg: '#c3cad8' }); lot(g, 'cross', 1320, 400, 300, t - wt(info, 'hardened', 0.6));
}, [1, 1.05, 0, 0]);

// ---------- CH8 SWAPPING WITHOUT THE HEADACHE ----------
S('i01', 'paper', (g, t) => chCard(g, t, 8, 'SWAPPING WITHOUT\nTHE HEADACHE', (g) => { hotend(g, 0, 200, 0.6, 0.4, BRASS); }), [1, 1.04, 0, -10]);
S('i02', 'paper', (g, t) => { hotend(g, 960, 860, 1.0, 0.4, BRASS); pill(g, 'MUCH EASIER NOW', 960, 160, popAt(t, 0.3), { size: 56, bg: YEL }); lot(g, 'star', 1300, 330, 160, t - 0.6); }, [1, 1.05, 0, 0]);
S('i03', 'workshop', (g, t, info) => {
  const k = ease.inOut(prog(t, 1.2, 2.8)); toon(g, { x: 620, y: GY(), t, look: 0.9, expr: 'smile', hands: { front: [lerp(300, 200, k), lerp(-420, -360, k)] } });
  hotend(g, lerp(1000, 900, k), lerp(620, 680, k), 0.55, 0.4, HSTEEL); pill(g, 'A1: SWAP BY HAND, NO TOOLS', 1300, 200, pw(info, 'hand', 3.0, t), { size: 44, bg: YEL });
}, [1, 1.05, 0, -15]);
S('i04', 'paper', (g, t) => { pill(g, '1', 640, 520, popAt(t, 0.3), { size: 140, bg: YEL }); pill(g, '2', 1280, 520, popAt(t, 0.6), { size: 140, bg: YEL }); hand(g, 'AFTER THE SWAP', 960, 820, { size: 60, alpha: popAt(t, 0.9) }); }, [1, 1.05, 0, 0]);
S('i05', 'paper', (g, t) => {
  const k = ease.inOut(prog(t, 1.0, 1.6)); screen(g, 960, 470, 760, 260, [{ t: 'NOZZLE DIAMETER', col: '#c3cad8' }, { t: k > 0.5 ? '0.6 mm ▾' : '0.4 mm ▾', size: 100, col: YEL }]);
  pill(g, 'SLICER + PRINTER', 960, 820, popAt(t, 0.4), { size: 52, bg: CREAM });
}, [1, 1.05, 0, 0]);
S('i06', 'paper', (g, t, info) => {
  screen(g, 520, 400, 520, 200, [{ t: 'SLICER THINKS', col: '#c3cad8' }, { t: '0.4', size: 90, col: YEL }]); nz(g, 1100, 480, 1.1, 0.6, BRASS, { label: 'ACTUAL: 0.6' });
  stringTowers(g, 1500, 860, 160, 260, GRN, 1, t); pill(g, 'WRONG AMOUNT OF FILAMENT', 960, 940, pw(info, 'wrong', 3.6, t), { size: 46, bg: '#ffb8a8' }); lot(g, 'cross', 1500, 640, 220, t - wt(info, 'messy', 6.0));
}, [1, 1.05, 0, 0]);
S('i07', 'paper', (g, t) => { screen(g, 960, 480, 900, 300, [{ t: '⚠ NOZZLE MISMATCH', col: YEL, size: 70 }, { t: 'please re-slice', col: '#c3cad8' }], '#262b40', popAt(t, 0.2)); lot(g, 'warn', 1500, 300, 180, t - 0.5); }, [1, 1.05, 0, 0]);
S('i08', 'paper', (g, t) => { pill(g, '2', 600, 520, 1, { size: 140, bg: YEL }); pill(g, 'A PROFILE FOR THAT NOZZLE', 1160, 520, popAt(t, 0.3), { size: 54, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('i09', 'paper', (g, t, info) => {
  ['0.2', '0.4', '0.6', '0.8'].forEach((m, i) => { const a = popAt(t, 0.3 + i * 0.2); slicerCard(g, 360 + i * 400, 460, 340, m + ' PROFILE', 'READY', '', SIZES[m], a); });
  pill(g, 'SPEEDS + RETRACTION ALREADY SET', 960, 820, pw(info, 'speeds', 3.6, t), { size: 46, bg: '#b6ecb0' });
}, [1, 1.05, 0, 0]);
S('i10', 'paper', (g, t) => { zipBag(g, 700, 540, 1.1, '0.4', popAt(t, 0.2)); zipBag(g, 1220, 540, 1.1, '0.6', popAt(t, 0.5)); popDraw(g, 700, 520, popAt(t, 0.2), (g) => nz(g, 0, 0, 0.55, 0.4, BRASS)); popDraw(g, 1220, 520, popAt(t, 0.5), (g) => nz(g, 0, 0, 0.55, 0.6, BRASS)); }, [1, 1.05, 0, 0]);
S('i11', 'paper', (g, t, info) => { nz(g, 760, 600, 1.6, 0.4, BRASS); nz(g, 1160, 600, 1.6, 0.6, BRASS); hand(g, '?', 960, 360, { size: 200, color: YEL, shadow: INK, alpha: popAt(t, 0.5) }); pill(g, 'LOOK ALMOST ALIKE', 960, 860, pw(info, 'alike', 3.6, t), { size: 50, bg: YEL }); }, [1, 1.05, 0, 0]);

// ---------- CH9 WHICH NOZZLE FOR WHICH PRINT ----------
S('j01', 'paper', (g, t) => chCard(g, t, 9, 'WHICH NOZZLE\nFOR WHICH PRINT', (g) => { ['0.2', '0.4', '0.6', '0.8'].forEach((m, i) => nz(g, -240 + i * 160, 80, 0.5, +m, BRASS, { label: m, lsize: 30 })); }), [1, 1.04, 0, -10]);
S('j02', 'paper', (g, t, info) => row(g, 540, '0.2', PURP, 1, (g) => { popDraw(g, 640, 700, pw(info, 'miniatures', 1.0, t), (g) => mini(g, 0, 0, 0.7, 0)); popDraw(g, 960, 540, pw(info, 'jewelry', 1.7, t), (g) => ringJ(g, 0, 0, 80)); popDraw(g, 1280, 540, pw(info, 'text', 2.4, t), (g) => hand(g, 'tiny text', 0, 0, { size: 44 })); popDraw(g, 1600, 540, pw(info, 'gears', 3.2, t), (g) => gear(g, 0, 0, 80, PURP, t, 12)); }), [1, 1.05, 0, 0]);
S('j03', 'paper', (g, t, info) => row(g, 540, '0.4', GRN, 1, (g) => { popDraw(g, 720, 680, pw(info, 'toys', 2.0, t), (g) => toyBlock(g, 0, 0, 1.0, RED)); popDraw(g, 1100, 680, pw(info, 'gadgets', 2.6, t), (g) => proto(g, 0, 0, 1.1, BLUE)); popDraw(g, 1480, 560, pw(info, 'download', 3.6, t), (g) => { box(g, -90, -90, 180, 180, 24, '#e8ecf4'); line(g, [[0, -50], [0, 40]], 14, BLUE); line(g, [[-36, 4], [0, 40], [36, 4]], 14, BLUE); }); }), [1, 1.05, 0, 0]);
S('j04', 'paper', (g, t, info) => row(g, 540, '0.6', BLUE, 1, (g) => { popDraw(g, 620, 560, pw(info, 'brackets', 1.9, t), (g) => bracketL(g, 0, 0, 0.7, BLUE, 0)); popDraw(g, 900, 700, pw(info, 'bins', 2.5, t), (g) => bin(g, 0, 0, 0.7, ORG)); popDraw(g, 1200, 700, pw(info, 'tool', 3.8, t), (g) => toolCase(g, 0, 0, 0.9, GRN)); popDraw(g, 1550, 540, pw(info, 'fiber', 5.6, t), (g) => spool(g, 0, 0, 110, DARK, { rot: t * 0.4 })); }), [1, 1.05, 0, 0]);
S('j05', 'paper', (g, t, info) => row(g, 540, '0.8', ORG, 1, (g) => { popDraw(g, 720, 760, pw(info, 'planters', 2.4, t), (g) => planter(g, 0, 0, 1.3, GRN)); popDraw(g, 1100, 760, pw(info, 'storage', 3.2, t), (g) => bin(g, 0, 0, 0.9, BLUE)); popDraw(g, 1480, 760, pw(info, 'vases', 4.0, t), (g) => vase(g, 0, 0, 1.2, PURP)); }), [1, 1.05, 0, 0]);
S('j06', 'paper', (g, t, info) => {
  g.strokeStyle = GRN; g.lineWidth = 14; g.beginPath(); g.moveTo(520, 300); g.quadraticCurveTo(380, 560, 470, 800); g.lineTo(670, 800); g.quadraticCurveTo(760, 560, 620, 300); g.stroke(); hand(g, '0.4 wall', 570, 880, { size: 44 });
  g.strokeStyle = ORG; g.lineWidth = 30; g.beginPath(); g.moveTo(1300, 300); g.quadraticCurveTo(1160, 560, 1250, 800); g.lineTo(1450, 800); g.quadraticCurveTo(1540, 560, 1400, 300); g.stroke(); hand(g, '0.8 wall ≈ 2×', 1350, 880, { size: 44, alpha: pw(info, 'twice', 3.0, t) });
  pill(g, 'VASE MODE', 960, 170, popAt(t, 0.2), { size: 54, bg: YEL }); lot(g, 'check', 1600, 400, 170, t - wt(info, 'sturdier', 5.2));
}, [1, 1.05, 0, 0]);
S('j07', 'paper', (g, t) => { popDraw(g, 960, 600, popAt(t, 0.1), (g) => nz(g, 0, 0, 2.0, 0.6, BRASS, { label: '0.6' })); pill(g, 'ONLY BUY ONE EXTRA?', 960, 170, popAt(t, 0.3), { size: 54, bg: CREAM }); lot(g, 'star', 1280, 330, 200, t - 0.9); }, [1, 1.05, 0, 0]);
S('j08', 'paper', (g, t) => {
  box(g, 260, 200, 1400, 680, 24, '#fff8ec'); hand(g, 'NOZZLE CHEAT SHEET', 960, 260, { size: 60 });
  [['0.2', 'minis · jewelry · tiny text'], ['0.4', 'everyday prints'], ['0.6', 'strong parts · fiber filaments'], ['0.8', 'planters · boxes · vases']].forEach(([m, d], i) => { const a = popAt(t, 0.2 + i * 0.3); if (a <= 0) return; pill(g, m, 420, 380 + i * 130, a, { size: 50, bg: SIZES[m] }); hand(g, d, 560, 386 + i * 130, { size: 50, align: 'left', alpha: a }); });
}, [1, 1.05, 0, 0]);

// ---------- CH10 WHY EVERYONE SHIPS A POINT FOUR ----------
S('k01', 'paper', (g, t) => chCard(g, t, 10, 'WHY EVERYONE SHIPS\nA POINT FOUR', (g) => { nz(g, 0, 60, 1.0, 0.4, BRASS, { label: '0.4' }); hand(g, '?', 140, -160, { size: 160, color: YEL, shadow: INK }); }), [1, 1.04, 0, -10]);
S('k02', 'paper', (g, t, info) => {
  ['0.6', '0.8'].forEach((m, i) => nz(g, 1200 + i * 320, 480, 0.9, +m, BRASS, { label: m })); pill(g, 'FASTER · OFTEN STRONGER', 1360, 760, popAt(t, 0.5), { size: 44, bg: CREAM });
  nz(g, 560, 480, 1.1, 0.4, BRASS, { label: '0.4' }); hand(g, '?', 560, 220, { size: 180, color: YEL, shadow: INK, alpha: pw(info, 'four', 3.8, t) });
}, [1, 1.05, 0, 0]);
S('k03', 'paper', (g, t) => { const tilt = Math.sin(t * 2) * 0.05 * (1 - inAt(t, 0.8, 1.0)); seesaw(g, 960, 640, tilt, 'SPEED', 'DETAIL', (g) => nz(g, 0, -40, 0.6, 0.4, BRASS)); pill(g, 'RIGHT IN THE MIDDLE', 960, 920, popAt(t, 0.9), { size: 54, bg: YEL }); }, [1, 1.05, 0, 0]);
S('k04', 'paper', (g, t, info) => {
  [['FINE ENOUGH', 'detail', 0.9], ['FAST ENOUGH', 'fast', 2.6], ['HANDLES MOST FILAMENTS', 'handles', 4.0]].forEach(([l, w, fb], i) => { const k = pw(info, w, fb, t); pill(g, l, 900, 330 + i * 200, k, { size: 54, bg: CREAM }); lot(g, 'check', 1400 + (i === 2 ? 140 : 0), 330 + i * 200, 140, t - wt(info, w, fb)); });
  nz(g, 380, 640, 1.1, 0.4, BRASS, { label: '0.4' });
}, [1, 1.05, 0, 0]);
S('k05', 'paper', (g, t, info) => { nz(g, 960, 560, 1.6, 0.4, BRASS, { label: '0.4' }); pill(g, 'RARELY THE BEST', 960, 170, pw(info, 'rarely', 0.4, t), { size: 54, bg: '#ffb8a8' }); pill(g, 'ALMOST NEVER WRONG', 960, 900, pw(info, 'never', 2.2, t), { size: 54, bg: '#b6ecb0' }); }, [1, 1.05, 0, 0]);
S('k06', 'workshop', (g, t, info) => {
  toon(g, { x: 520, y: GY(), t, look: 0.8, expr: 'smile', hands: { front: [140, -320] } }); toolCase(g, 1200, 600, 1.8, ORG);
  ['0.2', '0.4', '0.6'].forEach((m, i) => popDraw(g, 1060 + i * 140, 300, pw(info, 'others', 3.6, t) || (m === '0.4' ? 1 : 0), (g) => nz(g, 0, 0, 0.5, +m, BRASS, { label: m, lsize: 30 })));
  lot(g, 'heart', 1600, 200, 150, t - wt(info, 'worth', 4.4));
}, [1, 1.05, 0, -15]);

// ---------- OUTRO ----------
S('l01', 'paper', (g, t, info) => {
  const k = pw(info, 'nozzle', 3.6, t); slicerCard(g, 760, 520, 600, 'SLICER', k > 0.5 ? '?h ??m' : '14h 00m', '', BLUE, popAt(t, 0.2));
  popDraw(g, 1380, 600, k, (g) => nz(g, 0, 0, 1.2, 0.6, BRASS, { label: '0.6' })); lot(g, 'clock', 1380, 260, 160, t - wt(info, 'nozzle', 3.6));
}, [1, 1.05, 0, 0]);
S('l02', 'paper', (g, t) => { nz(g, 640, 560, 1.4, 0.8, BRASS, { label: '0.8' }); bubble(g, 1240, 480, 560, 300, popAt(t, 0.3)); if (popAt(t, 0.3) > 0) hand(g, 'what would you print?', 1240, 490, { size: 48 }); }, [1, 1.05, 0, 0]);
S('l03', 'workshop', (g, t) => {
  toon(g, { x: 640, y: GY(), t, look: 0.7, expr: 'smile', hands: { front: [110, -440 + Math.sin(t * 8) * 20] } });
  const k = popAt(t, 0.4); if (k > 0) { g.save(); g.translate(1260, 420); g.scale(k, k); box(g, -260, -70, 520, 140, 70, RED); hand(g, 'SUBSCRIBE', 0, 8, { size: 70, color: '#ffffff' }); g.restore(); }
  lot(g, 'heart', 1560, 260, 170, t - 1.0);
}, [1, 1.05, 0, -15]);
