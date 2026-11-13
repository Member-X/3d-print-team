// 04 — chapter 6 dishwasher, 7 coatings & resin, 8 checklist, payoff, outro (i01–m03)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, head } from '/engine/sketch-kit.js';
import { spool, printer, nozzle, thermo, check, cross, arrow, bubble } from '../props.js';
import { magnifier, sticky, mug, steam, sponge, bubbles, trash, bell, stopwatch } from '../fails.js';
import { S } from '../lib.js';
import { BLUE, STEEL, DARK, RED, YEL, CREAM, SLATE, GRN, ORG, PURP, BRASS, SS, NAT, PINK, PLA, PETG, PP, KC, pw, pb, popAt, inAt, rnd, popDraw, cutter, starCookie, dough, pcup, scoop, dishwasher, kettle, tub, stamp, sheet, grooves, epoxyCan, brush, resinPrinter, slider, calendar, clock, chCard, spoolL, germ, warn, sparkle, priceTag, clipboard, sink } from '../food.js';

const PUREC = '#bfe6c4';
const DX = 1250; // dishwasher spot in the kitchen

// ---------- chapter 6 ----------
S('i01', 'paper', (g, t) => chCard(g, t, 6, 'HEAT AND THE\nDISHWASHER', (g, t) => dishwasher(g, 0, 220, 0.9, { glow: 0.8, t })), [1, 1.04, 0, -10]);

S('i02', 'kitchen', (g, t, info) => {
  dishwasher(g, DX, KC + 300, 1.0, { open: 1, glow: 0.6, t });
  const k = ease.inOut(prog(t, 0.8, 4.0)); thermo(g, 520, 760, 520, lerp(0.15, 0.55, k), ORG, [[0.42, '120°F / 50°C', clamp(k * 3)], [0.55, '150°F / 65°C', clamp(k * 2 - 1)]]);
}, [1, 1.05, 0, -15]);

S('i03', 'paper', (g, t, info) => {
  const k = ease.inOut(prog(t, 0.2, 2.6)); thermo(g, 640, 840, 640, lerp(0.55, 0.85, k), RED, [[0.85, 'SANITIZE 170°F / 77°C', clamp(k * 2 - 1)]]);
  dishwasher(g, 1400, 880, 0.9, { glow: 1, t, label: 'SANITIZE' });
}, [1, 1.05, 0, -10]);

S('i04', 'paper', (g, t, info) => {
  thermo(g, 560, 860, 660, 0.85, RED, [[0.4, '120°F', 1], [0.64, '150°F', 1], [0.85, '170°F', 1]]);
  const p = pw(info, 'pla', 1.2, t); if (p > 0) { line(g, [[480, 860 - 20 - 0.56 * 610], [lerp(480, 1500, p), 860 - 20 - 0.56 * 610]], 8, PLA); pill(g, 'PLA SOFTENS ~140°F / 60°C', 1300, 860 - 0.56 * 610 - 90, p, { size: 44, bg: '#c9ecc9' }); }
  pill(g, 'DISHWASHER RANGE', 1300, 760, popAt(t, 0.3), { size: 44, bg: '#ffd8b8' });
}, [1, 1.04, 0, -10]);

S('i05', 'kitchen', (g, t, info) => {
  const goIn = ease.inOut(prog(t, 0.2, 1.4)), out = ease.inOut(prog(t, 2.6, 3.6));
  dishwasher(g, DX, KC + 300, 1.0, { open: 1, glow: lerp(0.3, 1, clamp((t - 1.4) / 1.2)) * (1 - out * 0.5), t });
  const warp = clamp((t - 1.6) / 1.0);
  const x = lerp(560, DX, goIn) + lerp(0, -620, out), y = lerp(KC - 120, KC + 120, goIn) + lerp(0, -260, out);
  scoop(g, x, y, 1.1, PLA, warp, warp * 0.3);
  if (out > 0.6) pill(g, 'BENT LIKE A CHIP', 680, 300, inAt(t, 3.4), { size: 54, bg: '#ffb8a8' });
}, [1, 1.05, 0, -15]);

S('i06', 'paper', (g, t, info) => {
  pcup(g, 700, 820, 1.4, PETG); pill(g, 'PETG: MORE ROOM', 700, 300, popAt(t, 0.2), { size: 48, bg: '#c9dcf5' });
  const h = pw(info, 'sanitize', 1.8, t); if (h > 0) { dishwasher(g, 1360, 880, 0.85, { glow: h, t, label: 'SANITIZE' }); pill(g, 'STILL TOO HOT?', 1360, 330, pw(info, 'much', 3.4, t), { size: 48, bg: YEL }); }
}, [1, 1.05, 0, 0]);

S('i07', 'paper', (g, t, info) => {
  dishwasher(g, 960, 900, 1.3, { open: 1, glow: 0.5, t, inside: (g, t) => { g.save(); g.translate(0, -160 + Math.sin(t * 4) * 6); g.rotate(Math.sin(t * 3) * 0.08); tub(g, 0, 0, 0.9, PP); g.restore(); } });
  pill(g, 'PP HANDLES IT', 960, 180, pw(info, 'handles', 1.4, t), { size: 56, bg: '#b6ecb0' }); check(g, 1260, 180, 1.4, pw(info, 'handles', 1.6, t));
  pill(g, 'WHY FOOD TUBS ARE PP', 960, 990, pw(info, 'tubs', 3.4, t), { size: 40, bg: CREAM });
}, [1, 1.04, 0, -10]);

S('i08', 'kitchen', (g, t) => {
  sink(g, 1100, t, 1);
  toon(g, { x: 820, y: GY(), t, look: 0.8, expr: 'smile', hands: { front: [260, -260 + Math.sin(t * 8) * 10], back: [200, -250] } });
  scoop(g, 1080 + Math.sin(t * 8) * 10, KC - 60, 0.6, PLA); bubbles(g, 1080, KC - 60, t, 0.9);
  pill(g, 'HAND WASH, WARM WATER', 1100, 200, popAt(t, 0.3), { size: 50, bg: '#b6ecb0' });
}, [1.02, 1.08, 0, -10]);

S('i09', 'paper', (g, t) => {
  flat(g, 640, 600, 220, 60, '#ffffff'); blob(g, 640, 580, 200, 70, '#ffb070'); steam(g, 640, 470, t, 1);
  mug(g, 1300, 680, 2.4); steam(g, 1280, 450, t + 1, 1);
  pill(g, 'HOT FOOD & DRINKS', 960, 900, popAt(t, 0.2), { size: 56, bg: YEL });
}, [1, 1.05, 0, 0]);

S('i10', 'paper', (g, t, info) => {
  const pour = ease.inOut(prog(t, 0.4, 1.4)), sag = ease.inOut(prog(t, 2.0, 4.0));
  kettle(g, 760, 360, 1.3, -0.5 * pour, t); if (pour > 0.7) { g.strokeStyle = alpha('#9fd0f0', 0.9); g.lineWidth = 14; g.beginPath(); g.moveTo(940, 360); g.quadraticCurveTo(1000, 400, 1010, 560); g.stroke(); steam(g, 1010, 560, t, 1); }
  pcup(g, 1020, 900, 1.5, PLA, { droop: sag, liquid: pour > 0.7 ? 1 : 0, liqCol: '#9fd0f0' });
  const b = pw(info, 'twelve', 2.2, t); if (b > 0) pill(g, '212°F / 100°C', 1500, 360, b, { size: 56, bg: '#ffb8a8' });
  const s = pw(info, 'soft', 6.0, t); if (s > 0) pill(g, 'PLA SOFTENS ~140°F / 60°C', 1500, 500, s, { size: 40, bg: '#c9ecc9' });
}, [1, 1.04, 0, -10]);

S('i11', 'paper', (g, t, info) => {
  g.save(); g.translate(960, 560); g.scale(2.2, 2.2); pcup(g, 0, 160, 1, PLA, { liquid: 1, liqCol: '#8a5a34' }); g.restore();
  for (let i = 0; i < 6; i++) { const p = (t * 0.5 + i / 6) % 1; blob(g, lerp(800, 960, p), 520 + i * 40 - p * 30, 9, 9, alpha(RED, 1 - p)); }
  pill(g, 'MORE LIKELY TO MOVE INTO YOUR DRINK', 960, 180, pw(info, 'move', 2.0, t), { size: 44, bg: YEL });
}, [1, 1.05, 0, 0]);

// ---------- chapter 7 ----------
S('j01', 'paper', (g, t) => chCard(g, t, 7, 'COATINGS, AND\nWHAT ABOUT RESIN?', (g, t) => { epoxyCan(g, -60, 200, 1.1); brush(g, 160, 60, 1, 0.5); }), [1, 1.04, 0, -10]);

S('j02', 'paper', (g, t, info) => {
  popDraw(g, 720, 800, popAt(t, 0.1), (g) => epoxyCan(g, 0, 0, 1.8));
  pill(g, 'SOME ARE FOOD SAFE', 1360, 420, pw(info, 'safe', 1.6, t), { size: 50, bg: '#b6ecb0' });
  pill(g, 'ONCE FULLY CURED', 1360, 560, pw(info, 'cured', 2.8, t), { size: 50, bg: YEL });
}, [1, 1.05, 0, -10]);

S('j03', 'paper', (g, t, info) => {
  grooves(g, 420, 360, 1080, 420, PLA, 5);
  const k = ease.inOut(prog(t, 0.4, 3.0)), x = lerp(420, 1500, k);
  g.save(); g.beginPath(); g.rect(420, 340, x - 420, 460); g.clip(); g.fillStyle = alpha('#fff3c0', 0.75); g.fillRect(420, 340, 1080, 460); flat(g, 700, 420, 200, 20, 'rgba(255,255,255,.8)'); flat(g, 1200, 430, 140, 16, 'rgba(255,255,255,.8)'); g.restore();
  brush(g, x, 320, 1.2, 0.4);
  pill(g, 'SMOOTH, GLASSY SURFACE', 960, 920, pw(info, 'glassy', 4.4, t), { size: 50, bg: YEL });
}, [1, 1.04, 0, -10]);

S('j04', 'paper', (g, t) => {
  hand(g, 'CURED', 960, 560, { size: 260, color: YEL, shadow: INK, alpha: popAt(t, 0.1) });
  pill(g, 'THE KEY WORD', 960, 220, popAt(t, 0.3), { size: 54, bg: CREAM });
}, [1, 1.06, 0, 0]);

S('j05', 'paper', (g, t, info) => {
  calendar(g, 700, 520, 1.2, clamp(t / 3.5));
  const w = pw(info, 'hasn\'t', 2.4, t); warn(g, 1360, 460, 1.6, w); if (w > 0) pill(g, 'NOT FULLY HARD = NOT SAFE', 1360, 720, w, { size: 44, bg: '#ffb8a8' });
}, [1, 1.04, 0, -10]);

S('j06', 'paper', (g, t, info) => {
  g.save(); g.translate(800, 560); g.scale(1.7, 1.7); pcup(g, 0, 160, 1, PLA); g.restore(); g.fillStyle = alpha('#fff3c0', 0.6); g.fillRect(660, 260, 260, 480);
  const c = pw(info, 'chip', 1.6, t); if (c > 0) { blob(g, 760, 480, 46 * c, 30 * c, PLA); line(g, [[720, 470], [800, 490]], 4, INK); }
  magnifier(g, 1340, 480, 180 * popAt(t, 0.6) + 0.1, (g) => { blob(g, 1340, 480, 90, 60, PLA); });
  pill(g, 'KEEP AN EYE ON IT', 1340, 820, pw(info, 'eye', 3.0, t), { size: 46, bg: YEL });
}, [1, 1.04, 0, 0]);

S('j07', 'paper', (g, t, info) => {
  resinPrinter(g, 760, 900, 1.2, t, 1);
  pill(g, 'RESIN PRINTERS', 1380, 340, popAt(t, 0.2), { size: 56, bg: '#e6d2f5' });
  pill(g, 'LIQUID RESIN + LIGHT', 1380, 480, pw(info, 'light', 4.0, t), { size: 46, bg: CREAM });
}, [1, 1.05, 0, -10]);

S('j08', 'paper', (g, t) => {
  popDraw(g, 960, 560, popAt(t, 0.1) * 1.6, (g) => { g.save(); g.scale(1, 1); cutter(g, 0, 0, 1, alpha(PURP, 0.95)); g.restore(); });
  sparkle(g, 1180, 360, 1.4, popAt(t, 0.4)); sparkle(g, 760, 700, 1, popAt(t, 0.6));
  pill(g, 'SUPER SMOOTH... IDEAL?', 960, 900, popAt(t, 0.3), { size: 54, bg: YEL });
}, [1, 1.06, 0, 0]);

S('j09', 'paper', (g, t, info) => {
  resinPrinter(g, 560, 900, 1.0, t, 0.8);
  sheet(g, 1280, 520, 0.95, 'FORMLABS SAYS:', ['No resin is', 'food safe', 'by default.'], popAt(t, 0.3), 0.03);
  pill(g, 'A BIG RESIN PRINTER COMPANY', 1280, 960, pw(info, 'biggest', 1.4, t), { size: 36, bg: CREAM });
}, [1, 1.04, 0, -10]);

S('j10', 'paper', (g, t, info) => {
  warn(g, 520, 440, 1.8, popAt(t, 0.1)); pill(g, 'UNCURED = TOXIC', 520, 720, popAt(t, 0.3), { size: 50, bg: '#ffb8a8' });
  const c = pw(info, 'leftover', 3.4, t); magnifier(g, 1320, 480, 210, (g) => { blob(g, 1320, 480, 200, 160, alpha(PURP, 0.7)); if (c > 0) for (let i = 0; i < 6; i++) blob(g, 1240 + rnd(i) * 160, 420 + rnd(i + 5) * 120, 18 * c, 18 * c, '#ff8a3d'); });
  pill(g, 'LEFTOVER RESIN INSIDE', 1320, 860, c, { size: 44, bg: YEL });
}, [1, 1.04, 0, 0]);

S('j11', 'paper', (g, t, info) => {
  resinPrinter(g, 560, 860, 0.8, t, 0.4); cross(g, 560, 560, 160, popAt(t, 0.3, 0.5));
  spool(g, 1340, 520, 190, PETG, { rot: t * 0.5 }); check(g, 1340, 780, 1.6, pw(info, 'better', 2.0, t));
  pill(g, 'FOR KITCHEN PRINTS: FILAMENT', 960, 170, pw(info, 'filament', 1.6, t), { size: 50, bg: '#b6ecb0' });
}, [1, 1.05, 0, 0]);

// ---------- chapter 8 ----------
const LIST = ['FOOD-CONTACT PAPERWORK', 'NATURAL COLOR (IF NEEDED)', 'STAINLESS STEEL NOZZLE', 'PURGE OLD FILAMENT', 'HAND WASH, WARM & SOAPY', 'SEAL IT FOR LIQUIDS'];
const list = (g, t, info, done, cues) => {
  box(g, 150, 110, 1020, 860, 24, '#c98b4f'); box(g, 180, 140, 960, 800, 14, CREAM); box(g, 560, 86, 200, 54, 12, STEEL);
  hand(g, 'CHECKLIST', 660, 220, { size: 64 });
  LIST.forEach((s, i) => {
    const t0 = i < done ? -1 : (cues[i] !== undefined ? wt(info, cues[i][0], cues[i][1]) : 999), a = clamp((t - t0) / 0.3), y = 330 + i * 106;
    box(g, 230, y - 32, 64, 64, 10, '#ffffff'); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(230, y - 32, 64, 64);
    if (a > 0) line(g, [[240, y], [258, y + 20], [290, y - 24]], 10 * a, RED);
    hand(g, s, 330, y + 6, { size: 52, align: 'left', alpha: t0 > 900 ? 0.45 : 0.45 + 0.55 * a });
  });
};

S('k01', 'paper', (g, t) => chCard(g, t, 8, 'A SIMPLE\nCHECKLIST', (g, t) => clipboard(g, 0, 0, 0.7, ['', '', ''], [0.4, 0.8, 1.2], t, '')), [1, 1.04, 0, -10]);

S('k02', 'paper', (g, t, info) => {
  stopwatch(g, 620, 520, 170, clamp(t / 3)); pill(g, 'HOW LONG?', 620, 820, pw(info, 'long', 1.0, t), { size: 56, bg: YEL });
  const f = pw(info, 'kind', 2.4, t); if (f > 0) { popDraw(g, 1320, 520, f, (g) => { starCookie(g, -70, 0, 0.6); mug(g, 80, 80, 1.4); }); pill(g, 'WHAT FOOD?', 1320, 820, f, { size: 56, bg: YEL }); }
}, [1, 1.05, 0, 0]);

S('k03', 'kitchen', (g, t, info) => {
  dough(g, 960, KC - 30, 700, 150, [[-200, 0]]);
  const press = Math.abs(Math.sin(Math.min(t, 2.4) * 1.3)); g.save(); g.translate(1040, KC - 120 - 120 * (1 - press)); g.scale(1, 0.45); cutter(g, 0, 0, 0.7, PUREC); g.restore();
  stopwatch(g, 1560, 340, 100, clamp(t / 6));
  pill(g, 'DRY · A FEW SECONDS', 600, 220, pw(info, 'seconds', 2.0, t), { size: 50, bg: '#b6ecb0' });
}, [1, 1.05, 0, -10]);

S('k04', 'paper', (g, t) => { slider(g, 960, 520, 1200, lerp(0.5, 0.1, ease.inOut(prog(t, 0, 0.9)))); pill(g, 'LOW RISK', 960, 300, popAt(t, 0.3), { size: 66, bg: '#b6ecb0' }); }, [1, 1.05, 0, 0]);

S('k05', 'kitchen', (g, t) => {
  pcup(g, 900, KC, 1.2, PLA, { liquid: 1 }); steam(g, 900, 400, t, 1);
  clock(g, 1450, 300, 110, clamp(t / 3) * 0.25);
  pill(g, 'HOT COFFEE, ALL MORNING', 900, 180, popAt(t, 0.3), { size: 50, bg: '#ffb8a8' });
}, [1, 1.05, 0, -10]);

S('k06', 'paper', (g, t, info) => {
  const W = [['wet', 0.2, 'WET'], ['oily', 0.6, 'OILY'], ['acidic', 1.0, 'ACIDIC'], ['hot', 1.6, 'HOT'], ['long', 2.6, 'LONG CONTACT']];
  let k = 0.1; W.forEach(([w, fb, l], i) => { const a = pw(info, w, fb, t); k += 0.17 * a; pill(g, l, 340 + i * 310, 300, a, { size: 44, bg: '#ffb8a8' }); });
  slider(g, 960, 600, 1200, k);
}, [1, 1.04, 0, 0]);

S('k07', 'paper', (g, t, info) => { list(g, t, info, 0, [['paperwork', 1.6]]); const p = pw(info, 'pure', 2.6, t); if (p > 0) { spool(g, 1500, 320, 110, PUREC, { label: 'PLA PURE', labelSize: 34 }); spool(g, 1500, 700, 110, PETG, { label: 'CERTIFIED PETG', labelSize: 30 }); } }, [1, 1.03, 0, -10]);
S('k08', 'paper', (g, t, info) => { list(g, t, info, 1, [, ['natural', 2.4], ['stainless', 4.8], ['purge', 6.4]]); spool(g, 1500, 330, 110, NAT); if (pw(info, 'stainless', 4.8, t) > 0) nozzle(g, 1500, 800, 1.6, SS); }, [1, 1.03, 0, -10]);
S('k09', 'paper', (g, t, info) => { list(g, t, info, 4, [, , , , ['hand', 0.6], ['seal', 2.6]]); sponge(g, 1500, 360, 1.3); if (pw(info, 'seal', 2.6, t) > 0) epoxyCan(g, 1500, 860, 1.0); }, [1, 1.03, 0, -10]);

S('k10', 'paper', (g, t) => {
  popDraw(g, 960, 520, popAt(t, 0.1) * 1.4, (g) => cutter(g, 0, 0, 1, PUREC));
  pill(g, 'SEMI-DISPOSABLE', 960, 860, popAt(t, 0.3), { size: 66, bg: YEL });
}, [1, 1.05, 0, 0]);

S('k11', 'paper', (g, t, info) => {
  const s = pw(info, 'scratched', 0.8, t); cutter(g, 560, 520, 1.1, alpha(PUREC, 1), 0, { scratch: s });
  const f = pw(info, 'fresh', 3.0, t); if (f > 0) { arrow(g, 760, 520, 1060, 520, f); printer(g, 1400, 900, 0.9, { t, slow: true, part: (g, bx, by) => { g.save(); g.translate(bx, by - 14); g.scale(0.85, 0.32); cutter(g, 0, 0, 1, PUREC); g.restore(); } }); }
}, [1, 1.04, 0, 0]);

S('k12', 'workshop', (g, t) => {
  printer(g, 1300, 620, 0.95, { t });
  toon(g, { x: 620, y: GY(), t, look: 0.8, expr: 'smile', hands: { front: [140, -380], back: [-120, -360] } });
}, [1, 1.05, 0, -20]);

S('k13', 'paper', (g, t) => {
  const k = ease.out(prog(t, 0.1, 1.0)); cutter(g, lerp(500, 900, k), 520, 1.1, PUREC);
  priceTag(g, 1360, 420, '$0.05', 1.4 * popAt(t, 0.8) + 0.01);
  pill(g, 'A FEW CENTS OF FILAMENT', 960, 880, popAt(t, 1.0), { size: 50, bg: '#b6ecb0' });
}, [1, 1.05, 0, 0]);

// ---------- payoff ----------
S('l01', 'paper', (g, t) => {
  hand(g, 'BACK TO THE', 960, 400, { size: 110, alpha: inAt(t, 0.1) }); hand(g, 'BIG QUESTION', 960, 560, { size: 140, color: YEL, shadow: INK, alpha: popAt(t, 0.3) });
}, [1, 1.06, 0, 0]);

S('l02', 'kitchen', (g, t) => {
  popDraw(g, 960, KC + 4, popAt(t, 0.1) * 1.5, (g) => pcup(g, 0, 0, 1, PETG, { liquid: 1 }));
  pill(g, 'AN EVERYDAY CUP?', 960, 160, popAt(t, 0.3), { size: 60, bg: YEL });
}, [1, 1.08, 0, 0]);

S('l03', 'paper', (g, t) => {
  box(g, 460, 480, 1000, 80, 40, '#e8ecf4'); box(g, 460, 480, 1000 * lerp(0, 0.85, ease.out(prog(t, 0.1, 1.0))), 80, 40, GRN); g.strokeStyle = INK; g.lineWidth = 4; g.strokeRect(460, 480, 1000, 80);
  pill(g, 'YOU CAN GET CLOSE', 960, 340, popAt(t, 0.2), { size: 66, bg: '#b6ecb0' });
}, [1, 1.05, 0, 0]);

S('l04', 'paper', (g, t, info) => {
  const W = [['petg', 0.6, 'PETG OR PP + PAPERWORK'], ['stainless', 3.4, 'STAINLESS NOZZLE'], ['epoxy', 5.4, 'CURED FOOD-SAFE EPOXY'], ['hot', 7.0, 'NO HOT DRINKS'], ['hand', 8.6, 'WASH BY HAND']];
  let lv = 0; W.forEach(([w, fb, l], i) => { const a = pw(info, w, fb, t); lv += a; pill(g, l, 1360, 260 + i * 140, a, { size: 42, bg: i === 3 ? '#ffb8a8' : '#b6ecb0' }); });
  g.save(); g.beginPath(); g.rect(300, 880 - 600 * clamp(lv / 4), 600, 700); g.clip(); g.translate(600, 600); g.scale(2.4, 2.4); pcup(g, 0, 120, 1, PETG); g.restore();
  if (pw(info, 'epoxy', 5.4, t) > 0) { g.fillStyle = alpha('#fff3c0', 0.45 * pw(info, 'epoxy', 5.4, t)); g.fillRect(400, 340, 380, 560); }
}, [1, 1.03, 0, -10]);

S('l05', 'paper', (g, t, info) => {
  pcup(g, 600, 820, 1.5, PETG);
  const m = pw(info, 'mug', 2.0, t); popDraw(g, 1300, 820, m, (g) => mug(g, 0, 0, 3)); if (m > 0) priceTag(g, 1500, 420, '$2', 1.1 * m);
  pill(g, 'CHEAPER · EASIER TO TRUST', 960, 180, pw(info, 'cheaper', 2.8, t), { size: 50, bg: YEL });
}, [1, 1.04, 0, 0]);

S('l06', 'paper', (g, t) => {
  stopwatch(g, 960, 520, 200, clamp(t / 2.4) * 0.15);
  pill(g, 'SHORT CONTACT = WHERE PRINTING SHINES', 960, 880, popAt(t, 0.3), { size: 48, bg: '#b6ecb0' });
}, [1, 1.05, 0, 0]);

S('l07', 'kitchen', (g, t, info) => {
  const I = [['cookie', 0.4, (g) => { g.save(); g.scale(1, 0.5); cutter(g, 0, -60, 0.6, PUREC); g.restore(); }, 'COOKIE CUTTERS'], ['stencils', 1.6, (g) => { box(g, -120, -16, 240, 16, 4, PETG); for (let i = 0; i < 3; i++) flat(g, -60 + i * 60, -8, 16, 5, CREAM); }, 'CAKE STENCILS'], ['scoops', 2.6, (g) => scoop(g, 0, -60, 0.8, PLA), 'SCOOPS (DRY FOOD)'], ['clips', 3.8, (g) => { box(g, -80, -50, 160, 50, 14, ORG); box(g, -80, -70, 50, 30, 10, ORG); }, 'CLIPS & HOLDERS']];
  I.forEach(([w, fb, fn, l], i) => { const a = pb(info, w, fb, t), x = 330 + i * 420; popDraw(g, x, KC, a, fn); pill(g, l, x, KC + 120, a, { size: 34, bg: CREAM }); });
}, [1, 1.04, 0, -15]);

S('l08', 'kitchen', (g, t) => {
  dough(g, 1180, KC - 30, 640, 140);
  toon(g, { x: 640, y: GY(), t, look: 0.9, expr: 'smile', hands: { front: [330, -360] } });
  g.save(); g.translate(980, 460); g.scale(1, 0.45); cutter(g, 0, 0, 0.75, PUREC); g.restore();
  bubble(g, 760, 260, 220, 120, popAt(t, 0.3)); if (popAt(t, 0.3) > 0) hand(g, '!', 760, 280, { size: 80 });
}, [1.02, 1.08, 0, -20]);

S('l09', 'kitchen', (g, t, info) => {
  const holes = []; for (let i = 0; i < 4; i++) if (t > 1.2 + i * 1.3) holes.push([-240 + i * 160, 0]);
  dough(g, 1100, KC - 30, 760, 160, holes);
  const ph = ((t - 0.6) % 1.3) / 1.3, press = t > 0.6 && t < 6.4 ? Math.sin(ph * Math.PI) : 0, idx = Math.min(3, Math.floor(Math.max(0, t - 0.6) / 1.3));
  g.save(); g.translate(1100 - 240 + idx * 160, KC - 130 - 120 * (1 - press)); g.scale(1, 0.45); cutter(g, 0, 0, 0.6, PUREC); g.restore();
  pill(g, 'PLA PURE / CERTIFIED PETG', 420, 220, pw(info, 'pure', 0.6, t), { size: 40, bg: '#b6ecb0' });
  pill(g, 'FOOD-ONLY STAINLESS NOZZLE', 420, 330, pw(info, 'stainless', 3.0, t), { size: 40, bg: '#b6ecb0' });
  pill(g, 'GOOD WASH', 420, 440, pw(info, 'wash', 5.4, t), { size: 40, bg: '#b6ecb0' });
  const c = pw(info, 'cookies', 7.0, t); if (c > 0) { starCookie(g, 1500, 360, 0.7 * c); starCookie(g, 1300, 300, 0.6 * c, 0.4); }
}, [1, 1.05, 0, -10]);

// ---------- outro ----------
S('m01', 'kitchen', (g, t) => {
  toon(g, { x: 640, y: GY(), t, look: 0.8, expr: 'smile', hands: { front: [230, -330] } });
  toon(g, { x: 1320, y: GY(), t, who: 'doc', dir: -1, look: 0.8, expr: 'smile', hands: { front: [210, -330] } });
  starCookie(g, 960, 540, 0.5);
  bubble(g, 960, 230, 380, 170, popAt(t, 0.6)); if (popAt(t, 0.6) > 0) { cutter(g, 880, 230, 0.35, PUREC); hand(g, '?', 1040, 250, { size: 90, color: BLUE }); }
}, [1, 1.05, 0, -15]);

S('m02', 'paper', (g, t) => {
  bubble(g, 960, 480, 900, 360, popAt(t, 0.1), [1, 1]); if (popAt(t, 0.1) > 0) { hand(g, 'TELL ME IN', 960, 440, { size: 90 }); hand(g, 'THE COMMENTS', 960, 560, { size: 90, color: BLUE }); }
}, [1, 1.05, 0, 0]);

S('m03', 'paper', (g, t) => {
  bell(g, 960, 470, 2.2 * popAt(t, 0.1) + 0.01, Math.sin(t * 9) * 0.15 * clamp(t - 0.4));
  pill(g, 'SUBSCRIBE', 960, 800, popAt(t, 0.4), { size: 70, bg: RED, fg: CREAM });
  hand(g, 'more science behind the stuff we print', 960, 930, { size: 48, color: SLATE, alpha: inAt(t, 0.8) });
}, [1, 1.04, 0, 0]);
