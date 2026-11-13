// 01 — hook/setup (a), ch1 what a plate does (b), ch2 smooth PEI (c), ch3 textured PEI (d), ch4 sticking too well (e)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { printer, thermo, check, cross, arrow, bubble } from '../props.js';
import { magnifier, enclosure } from '../fails.js';
import { pw } from '../food.js';
const dayCard = (g, x, y, label, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); box(g, x - 170, y - 170, 340, 340, 18, '#ffffff'); box(g, x - 170, y - 170, 340, 80, 18, RED); hand(g, label, x, y - 126, { size: 44, color: CREAM }); g.restore(); };
import { S } from '../lib.js';
import { nz, BRASS } from '../noz.js';
import { plate, part, sheetSide, magnetBase, glueStick, fingerprint, scraper, brimTop, tug, shrinkArrows, draft, chCard, popAt, inAt, popDraw, sc, poly, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE, PURP, SMOOTH, TEXT, GLASS, COOL, PART, PETGC, TPUC } from '../plates.js';

const Q = (g, x, y, s = 1, a = 1) => { if (a > 0) hand(g, '?', x, y, { size: 220 * s, color: YEL, shadow: INK, alpha: clamp(a) }); };
const flake = (g, x, y, k) => { if (k > 0) { g.save(); g.translate(x, y - 140 * k); g.rotate(k * 0.8); poly(g, [[-40, -10], [30, -20], [44, 14], [-24, 22]], SMOOTH); g.restore(); } };

// ---------- HOOK / SETUP ----------
S('a01', 'workshop', (g, t) => { printer(g, 1250, 620, 0.95, { t, part: (g, bx, by) => part(g, bx, by, 160, 70 + t * 6, PART, 0) }); toon(g, { x: 560, y: GY(), t, look: 0.8, expr: 'smile' }); lot(g, 'clock', 820, 260, 160, t - 0.6); }, [1, 1.06, 0, -20]);
S('a02', 'paper', (g, t, info) => {
  plate(g, 960, 760, 1100, 180, 'textured'); const k = pw(info, 'lifted', 1.0, t), s = pw(info, 'skidding', 3.4, t, 0.8);
  part(g, 960 + s * 700, 700, 340, 220, PART, k * (1 - s), { oneSide: true }); nz(g, lerp(560, 760, clamp(t / 2)), 420, 0.9, 0.4, BRASS);
  lot(g, 'cross', 1500, 360, 240, t - wt(info, 'skidding', 3.4));
}, [1, 1.05, 0, 0]);
S('a03', 'paper', (g, t) => { hand(g, 'OR...', 960, 520, { size: 180, color: YEL, shadow: INK, alpha: popAt(t, 0.1) > 0 ? 1 : 0 }); }, [1, 1.05, 0, 0]);
S('a04', 'workshop', (g, t, info) => {
  const k = pw(info, 'chunk', 4.0, t); box(g, 1000, 560, 600, 50, 12, SMOOTH); part(g, 1300, 560 - k * 40, 260, 160, PETGC); flake(g, 1300, 560, k);
  const tugg = Math.sin(t * 8) * 0.5 + 0.5; toon(g, { x: 700, y: GY(), t, look: 0.9, expr: 'o', surprise: 0.4, hands: { front: [lerp(380, 400, tugg), -380], back: [lerp(360, 380, tugg), -360] } });
  lot(g, 'warn', 1560, 300, 170, t - wt(info, 'chunk', 4.0));
}, [1, 1.05, 0, -15]);
S('a05', 'paper', (g, t) => { plate(g, 960, 560, 1100, 300, 'smooth', { label: 'THE BUILD PLATE', la: popAt(t, 0.6) }); }, [1, 1.06, 0, 0]);
S('a06', 'workshop', (g, t) => { printer(g, 1250, 620, 0.95, { t }); toon(g, { x: 560, y: GY(), t, look: 0.8, expr: 'flat' }); pill(g, 'NOBODY THINKS ABOUT IT', 760, 200, popAt(t, 0.5), { size: 46, bg: CREAM }); }, [1, 1.05, 0, -15]);
S('a07', 'paper', (g, t, info) => {
  plate(g, 960, 640, 900, 160, 'smooth');
  pill(g, 'GRIP', 520, 360, pw(info, 'grips', 1.8, t), { size: 60, bg: GRN }); pill(g, 'BOTTOM FINISH', 960, 360, pw(info, 'bottom', 3.6, t), { size: 60, bg: YEL }); pill(g, 'LET GO', 1400, 360, pw(info, 'go', 5.6, t), { size: 60, bg: '#ffb8a8' });
}, [1, 1.05, 0, 0]);
S('a08', 'paper', (g, t, info) => {
  [['smooth', 'SMOOTH', 'smooth', 2.6], ['textured', 'TEXTURED', 'textured', 3.4], ['glass', 'GLASS', 'glass', 5.6], ['cool', 'SPECIAL', 'special', 6.6]].forEach(([ty, l, w, fb], i) => { const k = pw(info, w, fb, t); popDraw(g, 330 + i * 420, 540, k, (g) => plate(g, 0, 0, 360, 220, ty, { label: l })); });
  lot(g, 'drop', 960, 860, 140, t - wt(info, 'glue', 4.6));
}, [1, 1.05, 0, 0]);
S('a09', 'kitchen', (g, t) => { plate(g, 960, 520, 700, 200, 'textured'); pill(g, 'ONE CLEANING HABIT', 960, 300, popAt(t, 0.4), { size: 54, bg: YEL }); lot(g, 'star', 1340, 260, 160, t - 0.8); }, [1, 1.05, 0, -10]);
S('a10', 'workshop', (g, t) => { toon(g, { x: 760, y: GY(), t, look: 0.9, expr: 'flat', hands: { front: [60, -360] } }); bubble(g, 1180, 330, 360, 220, popAt(t, 0.3)); Q(g, 1180, 400, 0.6, popAt(t, 0.5)); }, [1, 1.06, 0, -20]);
S('a11', 'paper', (g, t, info) => {
  dayCard(g, 560, 520, 'MONDAY'); check(g, 560, 560, 2.0, popAt(t, 0.4));
  const k = pw(info, 'loose', 3.0, t); dayCard(g, 1360, 520, 'TUESDAY', k); cross(g, 1360, 560, 80, k);
}, [1, 1.05, 0, 0]);
S('a12', 'paper', (g, t) => { Q(g, 960, 560, 1.2, popAt(t, 0.1)); pill(g, 'ANSWER AT THE END', 960, 860, popAt(t, 0.4), { size: 56, bg: YEL }); }, [1, 1.05, 0, 0]);

// ---------- CH1 WHAT A BUILD PLATE HAS TO DO ----------
S('b01', 'paper', (g, t) => chCard(g, t, 1, 'WHAT A BUILD PLATE\nHAS TO DO', (g) => { plate(g, 0, 60, 300, 120, 'textured'); part(g, 0, 40, 120, 100, PART); }), [1, 1.04, 0, -10]);
S('b02', 'paper', (g, t) => { plate(g, 960, 720, 900, 160, 'textured'); part(g, 960, 680, 360, 260, PART); pill(g, 'HOLD ON TIGHT', 960, 300, popAt(t, 0.3), { size: 60, bg: GRN }); lot(g, 'check', 1300, 260, 150, t - 0.6); }, [1, 1.05, 0, 0]);
S('b03', 'paper', (g, t) => { const k = ease.out(prog(t, 0.4, 1.6)); plate(g, 960, 720, 900, 160, 'textured'); part(g, 960, 680 - k * 140, 360, 260, PART); pill(g, 'THEN LET GO', 960, 260, popAt(t, 0.3), { size: 60, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);
S('b04', 'paper', (g, t, info) => { plate(g, 960, 760, 1000, 160, 'textured'); part(g, 960, 720, 520, 260, PART); shrinkArrows(g, 960, 600, 520, pw(info, 'shrinks', 2.8, t), t); pill(g, 'FILAMENT SHRINKS AS IT COOLS', 960, 260, pw(info, 'shrinks', 2.8, t), { size: 50, bg: YEL }); }, [1, 1.05, 0, 0]);
S('b05', 'paper', (g, t) => {
  plate(g, 960, 820, 1000, 140, 'textured'); for (let i = 0; i < 6; i++) { const a = popAt(t, 0.2 + i * 0.3); if (a <= 0) continue; box(g, 700, 780 - i * 60, 520, 56, 20, i % 2 ? shade(PART, -0.08) : PART); }
  for (let i = 1; i < 6; i++) if (t > 0.3 + i * 0.3) { line(g, [[640, 780 - i * 60], [690, 800 - i * 60]], 6, RED); line(g, [[1280, 780 - i * 60], [1230, 800 - i * 60]], 6, RED); }
  pill(g, 'EACH LAYER TUGS', 960, 260, popAt(t, 0.6), { size: 54, bg: CREAM });
}, [1, 1.05, 0, 0]);
S('b06', 'paper', (g, t, info) => { plate(g, 960, 760, 1100, 160, 'textured'); const k = ease.inOut(prog(t, 1.6, 4.0)); part(g, 960, 720, 640, 240, PART, k); pill(g, 'WARPING', 960, 300, pw(info, 'warping', 6.2, t), { size: 80, bg: '#ffb8a8' }); lot(g, 'warn', 1360, 280, 170, t - wt(info, 'warping', 6.2)); }, [1, 1.05, 0, 0]);
S('b07', 'workshop', (g, t, info) => {
  printer(g, 1250, 620, 0.95, { t }); draft(g, 300, 260, t, 1); pill(g, 'COLD DRAFT = WORSE', 600, 180, popAt(t, 0.3), { size: 46, bg: '#c9dcf5' });
  enclosure(g, 1250, 620, 0.95, pw(info, 'enclosures', 4.8, t), 0.3);
}, [1, 1.05, 0, -15]);
S('b08', 'paper', (g, t) => { plate(g, 960, 720, 1000, 160, 'textured'); soft(g, 960, 760, 520, RED, 0.25 + 0.08 * Math.sin(t * 3)); part(g, 960, 680, 520, 240, PART); thermo(g, 1560, 760, 420, 0.6, RED, []); pill(g, 'HEATED BED KEEPS IT WARM', 960, 260, popAt(t, 0.4), { size: 50, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('b09', 'paper', (g, t) => { const k = ease.inOut(prog(t, 0.6, 3.0)); plate(g, 960, 720, 1000, 160, 'textured'); part(g, 960, 680 - k * 20, 520, 240, PART); thermo(g, 1560, 760, 420, lerp(0.6, 0.2, k), RED, []); pill(g, 'COOLS → LETS GO', 960, 260, popAt(t, 1.6), { size: 50, bg: '#b6ecb0' }); }, [1, 1.05, 0, 0]);
S('b10', 'workshop', (g, t, info) => { lot(g, 'clock', 1300, 300, 200, t - 0.2); const k = pw(info, 'yanking', 1.4, t); toon(g, { x: 620, y: GY(), t, look: 0.9, expr: k > 0 ? 'o' : 'smile', surprise: k * 0.4, hands: { front: [340, -380] } }); pill(g, 'WAIT A FEW MINUTES', 1300, 520, popAt(t, 0.3), { size: 46, bg: YEL }); lot(g, 'cross', 1300, 780, 200, t - wt(info, 'snap', 3.0)); }, [1, 1.05, 0, -15]);
S('b11', 'paper', (g, t) => { pill(g, 'BEFORE WE BLAME THE PLATE...', 960, 520, popAt(t, 0.2), { size: 60, bg: CREAM }); lot(g, 'bulb', 960, 300, 170, t - 0.6); }, [1, 1.05, 0, 0]);
S('b12', 'paper', (g, t, info) => {
  plate(g, 560, 760, 640, 120, 'textured'); nz(g, 560, 560, 1.2, 0.4, BRASS); blob(g, 560, 680, 60, 40, PART); line(g, [[440, 720], [440, 600]], 4, RED); hand(g, 'TOO HIGH', 560, 880, { size: 48 });
  plate(g, 1360, 760, 640, 120, 'textured'); nz(g, 1360, 640, 1.2, 0.4, BRASS); box(g, 1240, 686, 240, 24, 12, PART); hand(g, 'PRESSED IN', 1360, 880, { size: 48 });
  lot(g, 'cross', 560, 360, 200, t - wt(info, 'top', 2.6)); lot(g, 'check', 1360, 360, 170, t - wt(info, 'pressed', 3.6));
}, [1, 1.05, 0, 0]);
S('b13', 'workshop', (g, t, info) => { printer(g, 1250, 620, 0.95, { t }); pill(g, 'AUTO FIRST-LAYER SETUP', 700, 200, popAt(t, 0.3), { size: 46, bg: '#b6ecb0' }); pill(g, 'STILL BAD? CHECK FIRST-LAYER HEIGHT', 960, 960, pw(info, 'height', 5.4, t), { size: 44, bg: YEL }); }, [1, 1.05, 0, -15]);
S('b14', 'paper', (g, t) => { tug(g, 960, 560, 0.5 + 0.1 * Math.sin(t * 2), 'PLATE GRIP', 'SHRINK PULL', t); }, [1, 1.05, 0, 0]);

// ---------- CH2 SMOOTH PEI ----------
S('c01', 'paper', (g, t) => chCard(g, t, 2, 'SMOOTH P-E-I:\nTHE GLOSSY BOTTOM', (g) => plate(g, 0, 40, 340, 140, 'smooth')), [1, 1.04, 0, -10]);
S('c02', 'paper', (g, t, info) => { plate(g, 960, 520, 1000, 260, 'smooth'); pill(g, 'SMOOTH FILM', 600, 820, pw(info, 'smooth', 2.6, t), { size: 50, bg: SMOOTH }); pill(g, 'POWDER COAT', 1320, 820, pw(info, 'powder', 3.8, t), { size: 50, bg: '#8a8da0' }); pill(g, 'ON SPRING STEEL', 960, 940, pw(info, 'spring', 5.6, t), { size: 46, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('c03', 'paper', (g, t) => { box(g, 600, 380, 720, 300, 20, PART); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(700, 380); g.lineTo(820, 380); g.lineTo(680, 680); g.lineTo(560, 680); g.fill(); pill(g, 'SHINY, GLASSY BOTTOM', 960, 820, popAt(t, 0.4), { size: 54, bg: YEL }); lot(g, 'star', 1360, 330, 170, t - 0.8); }, [1, 1.05, 0, 0]);
S('c04', 'paper', (g, t, info) => { plate(g, 960, 720, 1000, 160, 'smooth'); part(g, 960, 680, 400, 220, PART); pill(g, 'GRIPS PLA', 960, 280, popAt(t, 0.3), { size: 56, bg: GRN }); lot(g, 'check', 1260, 260, 150, t - 0.6); }, [1, 1.05, 0, 0]);
S('c05', 'paper', (g, t) => { const k = 0.5 + 0.5 * Math.sin(t * 2); sheetSide(g, 960, 600, 900, k * 0.6); part(g, 960, 600 - k * 0.6 * 120 - 10, 260, 140, PART); pill(g, 'THE NICE PART', 960, 860, popAt(t, 0.2), { size: 56, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('c06', 'paper', (g, t, info) => {
  const lift = ease.inOut(prog(t, 0.2, 1.0)), bend = ease.inOut(prog(t, 1.2, 2.2)), pop = ease.out(prog(t, 2.2, 2.8));
  magnetBase(g, 960, 760, 1000); g.save(); g.translate(0, -lift * 140); sheetSide(g, 960, 740, 960, bend * 0.7, SMOOTH); part(g, 960 + pop * 200, 740 - bend * 0.7 * 120 - 10 - pop * 160, 240, 130, PART); g.restore();
  lot(g, 'star', 1400, 300, 160, t - 2.4);
}, [1, 1.05, 0, 0]);
S('c07', 'paper', (g, t, info) => { plate(g, 960, 700, 1000, 160, 'smooth'); scraper(g, 760, 600, 1.0, -0.6); hand(g, 'PLASTIC SCRAPER', 760, 860, { size: 44 }); g.save(); g.translate(1200, 560); g.rotate(-0.5); box(g, -14, -220, 28, 180, 8, '#8a93ab'); poly(g, [[-60, -50], [60, -50], [70, 10], [-70, 10]], '#c3cad8'); g.restore(); hand(g, 'METAL', 1200, 860, { size: 44 }); lot(g, 'check', 760, 340, 150, t - 0.6); lot(g, 'cross', 1200, 420, 240, t - wt(info, 'metal', 3.0)); }, [1, 1.05, 0, 0]);
S('c08', 'paper', (g, t) => { plate(g, 960, 560, 900, 240, 'smooth'); pill(g, 'ONE HABIT TO KNOW', 960, 860, popAt(t, 0.3), { size: 54, bg: '#ffb8a8' }); lot(g, 'warn', 1330, 330, 160, t - 0.6); }, [1, 1.05, 0, 0]);
S('c09', 'paper', (g, t) => { plate(g, 960, 700, 1000, 160, 'smooth'); part(g, 960, 660, 360, 200, PETGC); for (let i = 0; i < 5; i++) blob(g, 820 + i * 70, 650, 14, 10, '#ffd23f'); pill(g, 'SOME GRAB TOO WELL', 960, 280, popAt(t, 0.3), { size: 54, bg: YEL }); }, [1, 1.05, 0, 0]);
S('c10', 'paper', (g, t) => { box(g, 560, 380, 800, 300, 20, PART); for (let i = 0; i < 6; i++) line(g, [[600, 420 + i * 44], [1320, 424 + i * 44 + Math.sin(i * 3) * 8]], 4, shade(PART, -0.25)); magnifier(g, 1100, 520, 170 * popAt(t, 0.3) + 1, null); pill(g, 'SHOWS EVERY FLAW', 960, 820, popAt(t, 0.6), { size: 54, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('c11', 'paper', (g, t, info) => {
  popDraw(g, 480, 560, pw(info, 'sign', 2.4, t), (g) => { box(g, -200, -110, 400, 220, 16, BLUE); hand(g, 'OPEN', 0, 10, { size: 80, color: CREAM }); });
  popDraw(g, 960, 560, pw(info, 'coaster', 3.4, t), (g) => { blob(g, 0, 0, 150, 150, ORG); blob(g, 0, 0, 110, 110, shade(ORG, 0.15)); });
  popDraw(g, 1440, 560, pw(info, 'nameplate', 4.6, t), (g) => { box(g, -230, -70, 460, 140, 16, PURP); hand(g, 'NAME', 0, 6, { size: 64, color: CREAM }); });
}, [1, 1.05, 0, 0]);

// ---------- CH3 TEXTURED PEI ----------
S('d01', 'paper', (g, t) => chCard(g, t, 3, 'TEXTURED P-E-I:\nTHE EASY RELEASE', (g) => plate(g, 0, 40, 340, 140, 'textured')), [1, 1.04, 0, -10]);
S('d02', 'workshop', (g, t, info) => { printer(g, 900, 620, 0.85, { t }); hand(g, 'A1', 900, 130, { size: 70, alpha: pw(info, 'A1', 3.6, t) }); printer(g, 1500, 620, 0.85, { t: t + 1 }); hand(g, 'P2S', 1500, 130, { size: 70, alpha: pw(info, 'P2S', 4.6, t) }); pill(g, 'TEXTURED IN THE BOX', 600, 220, popAt(t, 0.6), { size: 44, bg: YEL }); }, [1, 1.05, 0, -15]);
S('d03', 'paper', (g, t, info) => { g.save(); g.beginPath(); g.roundRect(560, 380, 800, 300, 20); g.clip(); box(g, 560, 380, 800, 300, 20, PART); for (let i = 0; i < 260; i++) flat(g, 560 + Math.abs(Math.sin(i * 12.9)) * 800, 380 + Math.abs(Math.sin(i * 7.3)) * 300, 4, 3, shade(PART, -0.22)); g.restore(); pill(g, 'MATTE, GRAINY BOTTOM', 960, 820, popAt(t, 0.3), { size: 54, bg: YEL }); pill(g, 'HIDES SMALL MISTAKES', 960, 940, pw(info, 'hides', 4.4, t), { size: 46, bg: '#b6ecb0' }); }, [1, 1.05, 0, 0]);
S('d04', 'paper', (g, t, info) => { popDraw(g, 560, 760, pw(info, 'boxes', 3.4, t), (g) => { box(g, -160, -200, 320, 200, 14, TEXT); }); popDraw(g, 960, 760, pw(info, 'trays', 4.0, t), (g) => box(g, -200, -80, 400, 80, 20, ORG)); popDraw(g, 1360, 760, pw(info, 'phone', 4.8, t), (g) => { poly(g, [[-120, 0], [120, 0], [80, -60], [-20, -260], [-60, -250], [-10, -60]], BLUE); }); }, [1, 1.05, 0, 0]);
S('d05', 'paper', (g, t) => { plate(g, 960, 700, 1000, 160, 'textured'); part(g, 960, 660, 360, 200, PART); lot(g, 'heart', 1330, 300, 160, t - 0.6); pill(g, 'MORE FORGIVING', 960, 280, popAt(t, 0.3), { size: 56, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('d06', 'paper', (g, t, info) => { const k = ease.out(prog(t, 1.4, 2.6)); plate(g, 960, 720, 1100, 160, 'textured'); part(g, 720, 680 - k * 120, 260, 160, PART); part(g, 1200, 680 - k * 120, 260, 160, PETGC); pill(g, 'PLA', 720, 300, popAt(t, 0.3), { size: 50, bg: GRN }); pill(g, 'PETG', 1200, 300, popAt(t, 0.5), { size: 50, bg: BLUE }); lot(g, 'check', 960, 260, 150, t - 2.6); }, [1, 1.05, 0, 0]);
S('d07', 'paper', (g, t) => { for (let i = 0; i < 9; i++) { blob(g, 520 + i * 110, 720, 50, 34, TEXT); } box(g, 470, 620, 1000, 40, 6, PART); for (let i = 0; i < 9; i++) line(g, [[520 + i * 110, 660], [520 + i * 110, 690]], 4, RED); pill(g, 'LESS FLAT CONTACT', 960, 300, popAt(t, 0.3), { size: 56, bg: YEL }); }, [1, 1.05, 0, 0]);
S('d08', 'paper', (g, t, info) => { plate(g, 960, 720, 1100, 160, 'textured'); part(g, 600, 680, 420, 220, PART); check(g, 600, 400, 1.5, popAt(t, 0.6)); const w = Math.sin(t * 9) * 0.06 * pw(info, 'tiny', 2.6, t); g.save(); g.translate(1320, 680); g.rotate(w); part(g, 0, 0, 90, 90, ORG); g.restore(); pill(g, 'TINY FOOTPRINT', 1320, 400, pw(info, 'tiny', 2.6, t), { size: 46, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);
S('d09', 'paper', (g, t) => { brimTop(g, 960, 540, 300, 200, Math.min(4, Math.floor(t * 3)), 0, ORG); pill(g, 'BRIM: A FEW EXTRA LOOPS', 960, 860, popAt(t, 0.4), { size: 52, bg: YEL }); lot(g, 'check', 1340, 330, 150, t - 1.6); }, [1, 1.05, 0, 0]);
S('d10', 'paper', (g, t, info) => { brimTop(g, 960, 540, 420, 260, 0, popAt(t, 0.8), ORG); pill(g, 'MOUSE EARS / BRIM EARS', 960, 860, pw(info, 'mouse', 3.6, t), { size: 50, bg: YEL }); pill(g, 'SNAP OFF EASILY', 960, 960, pw(info, 'snap', 7.4, t), { size: 42, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('d11', 'paper', (g, t) => { plate(g, 960, 700, 1000, 160, 'smooth'); part(g, 960, 660, 340, 200, PETGC); pill(g, 'GRAB TOO WELL?', 960, 280, popAt(t, 0.3), { size: 60, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);

// ---------- CH4 WHEN STICKING TOO WELL IS THE PROBLEM ----------
S('e01', 'paper', (g, t) => chCard(g, t, 4, 'WHEN STICKING TOO\nWELL IS THE PROBLEM', (g) => { plate(g, 0, 60, 320, 120, 'smooth'); part(g, 0, 40, 130, 100, PETGC); }), [1, 1.04, 0, -10]);
S('e02', 'workshop', (g, t, info) => {
  const k = pw(info, 'rips', 4.6, t); box(g, 1000, 560, 600, 50, 12, SMOOTH); part(g, 1300, 560 - k * 40, 260, 160, PETGC); flake(g, 1300, 560, k);
  toon(g, { x: 700, y: GY(), t, look: 0.9, expr: k > 0 ? 'o' : 'flat', surprise: k * 0.5, hands: { front: [390, -380], back: [370, -360] } });
  pill(g, 'PETG · TPU ON SMOOTH P-E-I', 1300, 180, popAt(t, 0.3), { size: 44, bg: CREAM });
}, [1, 1.05, 0, -15]);
S('e03', 'paper', (g, t) => { plate(g, 960, 600, 1000, 240, 'smooth'); box(g, 1160, 520, 120, 70, 14, '#8a8060'); magnifier(g, 1220, 550, 130 * popAt(t, 0.3) + 1, null); pill(g, 'DAMAGED FOR GOOD', 960, 860, popAt(t, 0.5), { size: 56, bg: '#ffb8a8' }); lot(g, 'cross', 600, 400, 200, t - 0.8); }, [1, 1.05, 0, 0]);
S('e04', 'paper', (g, t, info) => { plate(g, 960, 760, 1000, 140, 'smooth'); box(g, 520, 670, 880, 30, 10, alpha('#bfe3ff', 0.9)); part(g, 960, 670, 340, 200, PETGC); pill(g, 'RELEASE LAYER', 1560, 680, pw(info, 'release', 1.0, t), { size: 46, bg: '#bfe3ff' }); arrow(g, 1440, 640, 1380, 680, pw(info, 'release', 1.0, t), INK, 6); }, [1, 1.05, 0, 0]);
S('e05', 'paper', (g, t) => { popDraw(g, 960, 700, popAt(t, 0.2), (g) => glueStick(g, 0, 0, 1.6, -0.15)); pill(g, 'PLAIN GLUE STICK', 960, 900, popAt(t, 0.5), { size: 56, bg: YEL }); }, [1, 1.05, 0, 0]);
S('e06', 'paper', (g, t, info) => {
  const sw = ease.inOut(prog(t, 0.2, 1.6)); plate(g, 960, 760, 1000, 160, 'smooth', { glue: sw }); glueStick(g, lerp(520, 1400, sw), 660, 0.8, 0.6);
  const lift = ease.out(prog(t, 3.0, 4.0)); if (t > 1.8) part(g, 960, 700 - lift * 140, 340, 180, PETGC); lot(g, 'check', 1400, 330, 160, t - 4.0);
}, [1, 1.05, 0, 0]);
S('e07', 'paper', (g, t) => { box(g, 520, 360, 880, 260, 20, '#fff8ec'); hand(g, '"use glue for PETG', 960, 450, { size: 56 }); hand(g, 'on smooth sheets"', 960, 540, { size: 56 }); for (let i = 0; i < 3; i++) blob(g, 620 + i * 340, 760, 60, 60, ['#ff8a80', '#9fd0f0', '#b6ecb0'][i]); }, [1, 1.05, 0, 0]);
S('e08', 'paper', (g, t, info) => { const f = ease.inOut(prog(t, 2.6, 3.6)); g.save(); g.translate(960, 560); g.scale(Math.cos(f * Math.PI), 1); plate(g, 0, 0, 800, 260, f < 0.5 ? 'smooth' : 'smooth'); if (f < 0.5) box(g, 140, -60, 120, 70, 14, '#8a8060'); g.restore(); pill(g, 'DOUBLE-SIDED: FLIP IT', 960, 860, pw(info, 'flip', 4.4, t), { size: 52, bg: YEL }); lot(g, 'star', 1380, 340, 150, t - wt(info, 'flip', 4.4)); }, [1, 1.05, 0, 0]);
S('e09', 'paper', (g, t, info) => { const f = ease.inOut(prog(t, 1.4, 2.4)); g.save(); g.translate(960, 560); g.scale(Math.cos(f * Math.PI), 1); plate(g, 0, 0, 800, 260, f < 0.5 ? 'smooth' : 'textured'); g.restore(); pill(g, 'SMOOTH ONE SIDE, TEXTURED THE OTHER', 960, 860, popAt(t, 0.4), { size: 46, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('e10', 'paper', (g, t, info) => { glueStick(g, 960, 700, 1.4, 0); pill(g, 'TOO STICKY', 560, 420, pw(info, 'too', 2.4, t), { size: 50, bg: '#ffb8a8' }); pill(g, 'NOT STICKY ENOUGH', 1360, 420, pw(info, 'enough', 4.6, t), { size: 50, bg: '#b6ecb0' }); lot(g, 'bulb', 960, 260, 160, t - wt(info, 'twist', 1.0)); }, [1, 1.05, 0, 0]);
