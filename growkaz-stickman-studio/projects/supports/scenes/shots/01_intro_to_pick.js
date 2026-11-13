// 01 — hook/setup (a), why overhangs need help (b), normal vs tree (c), when to pick which (d)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { arrow, bubble, printer } from '../props.js';
import { pw } from '../food.js';
import { S } from '../lib.js';
import { chCard, popAt, inAt, popDraw, sc, poly, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE, PURP } from '../plates.js';
import { figurine } from '../infill.js';
import { PARTC, SUPC, IFC, bed, shelfPart, normSup, treeSup, ohang, bridgeLine, gapXS, cutters, pliers, ruleCard } from '../supports.js';

const C8 = (g, t, n, title, icon) => chCard(g, t, n, title, icon, 8);
const Q = (g, x, y, s = 1, a = 1) => { if (a > 0) hand(g, '?', x, y, { size: 220 * s, color: YEL, shadow: INK, alpha: clamp(a) }); };
// figure with an outstretched arm (overhang) on the bed
function armFig(g, x, by, s = 1, col = PURP) { figurine(g, x, by, s, col); g.save(); g.translate(x, by); g.scale(s, s); box(g, 60, -190, 220, 44, 22, col); g.restore(); }
const scar = (g, x, y, w, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; for (let i = 0; i < 9; i++) line(g, [[x + i * w / 9, y], [x + i * w / 9 + 10, y + 18 + (i % 3) * 8]], 5, shade(PURP, -0.4)); g.restore(); };
const slicerPill = (g, name, val, x, y, a) => { if (a <= 0) return; hand(g, name, x, y - 70, { size: 46, alpha: a }); pill(g, val, x, y, a, { size: 42, bg: '#ffffff' }); };

// ---------- HOOK / SETUP ----------
S('a01', 'paper', (g, t) => { bed(g, 960, 820, 1200); const k = inAt(t, 1.0, 0.8); g.save(); g.translate(0, -k * 120); armFig(g, 860, 820, 1.4); g.restore(); normSup(g, 960, 1260, 820 - 190 * 1.4 + 62 - k * 120 + 62, 820, { gap: 0 }); scar(g, 960, 820 - 1.4 * 146 - k * 120, 300, k); if (t > 1.2) lot(g, 'cross', 1500, 300, 160, t - 1.2); }, [1, 1.05, 0, 0]);
S('a02', 'paper', (g, t) => { box(g, 360, 380, 1200, 140, 20, PURP); scar(g, 380, 520, 1160, 1); ['TORN STRINGS', 'ROUGH PATCHES', 'STUBS'].forEach((l, i) => pill(g, l, 560 + i * 420, 760, popAt(t, 0.3 + i * 0.6), { size: 44, bg: '#ffb8a8' })); });
S('a03', 'paper', (g, t) => { box(g, 360, 380, 1200, 140, 20, PURP); soft(g, 960, 450, 400, '#ffffff', 0.4 * popAt(t, 0.2)); pill(g, 'ALMOST CLEAN', 960, 760, popAt(t, 0.4), { size: 56, bg: '#b6ecb0' }); lot(g, 'check', 1600, 300, 150, t - 0.5); });
S('a04', 'paper', (g, t, info) => { pill(g, 'A COUPLE OF SETTINGS', 640, 460, pw(info, 'settings', 1.2, t), { size: 50, bg: YEL }); hand(g, '+', 960, 470, { size: 100, alpha: pw(info, 'kind', 2.4, t) }); pill(g, 'WHICH SUPPORT', 1280, 460, pw(info, 'kind', 2.4, t), { size: 50, bg: CREAM }); });
S('a05', 'paper', (g, t, info) => { [['OVERHANGS', 'overhangs'], ['NORMAL', 'normal'], ['TREE', 'tree'], ['WHICH ONE?', 'each']].forEach(([l, w], i) => pill(g, l, 400 + i * 380, 540, pw(info, w, 1 + i * 1.2, t), { size: 46, bg: i === 2 ? '#b6ecb0' : CREAM })); lot(g, 'bulb', 960, 260, 140, t - 0.4); });
S('a06', 'paper', (g, t) => { gapXS(g, 960, 460, 900, 40, { ruler: true }); pill(g, 'GAP + INTERFACE', 960, 860, popAt(t, 0.5), { size: 54, bg: YEL }); });
S('a07', 'workshop', (g, t) => { printer(g, 1250, 900, 0.9, { t }); toon(g, { x: 600, y: GY(), t, look: 0.9, expr: 'smile', hands: { front: [70, -360] } }); pill(g, 'TEST PRINT + FEWER SUPPORTS', 1250, 180, popAt(t, 0.4), { size: 44, bg: CREAM }); }, [1, 1.05, 0, -15]);
S('a08', 'paper', (g, t) => { Q(g, 960, 520, 1, popAt(t, 0.2)); });
S('a09', 'paper', (g, t, info) => { const k = (Math.sin(t * 2) + 1) / 2; g.save(); g.translate(560, 560); g.rotate(-k * 0.3); box(g, -200, -20, 400, 40, 10, SUPC); g.restore(); box(g, 360, 470, 400, 60, 10, PARTC); pill(g, 'PEELS LIKE A STICKER', 560, 760, popAt(t, 0.4), { size: 42, bg: '#b6ecb0' }); box(g, 1160, 470, 400, 60, 10, PARTC); box(g, 1160, 530, 400, 40, 4, alpha(RED, 0.6)); box(g, 1160, 570, 400, 40, 10, SUPC); pill(g, 'WELDS ON', 1360, 760, pw(info, 'weld', 2.4, t), { size: 42, bg: '#ffb8a8' }); Q(g, 960, 540, 0.6, popAt(t, 2.8)); });

// ---------- CH1 WHY OVERHANGS NEED HELP ----------
S('b01', 'paper', (g, t) => C8(g, t, 1, 'WHY OVERHANGS\nNEED HELP', (g) => ohang(g, -120, 120, 60, 8, 0.5 + 0.5 * Math.sin(t * 2))), [1, 1.04, 0, -10]);
S('b02', 'paper', (g, t, info) => { bed(g, 960, 860, 1000); ohang(g, 620, 860, 70, 10, 0); pill(g, 'OVERHANG', 1300, 360, pw(info, 'overhang', 3.6, t), { size: 52, bg: YEL }); hand(g, 'thin air', 1420, 640, { size: 50, color: SLATE, alpha: pw(info, 'air', 5.6, t) }); });
S('b03', 'paper', (g, t) => { bed(g, 960, 860, 1000); ohang(g, 760, 860, 20, 10, 0); lot(g, 'check', 1400, 400, 140, t - 0.3); });
S('b04', 'paper', (g, t, info) => { bed(g, 960, 860, 1100); ohang(g, 700, 860, 45, 10, 0); g.save(); g.strokeStyle = RED; g.lineWidth = 5; g.setLineDash([16, 10]); g.beginPath(); g.moveTo(700, 860); g.lineTo(700, 400); g.moveTo(700, 860); g.lineTo(700 + 460, 400); g.stroke(); g.restore(); hand(g, '45°', 820, 560, { size: 70, color: RED, alpha: pw(info, 'forty', 3.0, t) }); lot(g, 'check', 1500, 300, 150, t - wt(info, 'forty', 3.0)); });
S('b05', 'paper', (g, t) => { for (let i = 0; i < 4; i++) box(g, 640 + i * 110, 700 - i * 100, 220, 90, 40, i % 2 ? shade(PARTC, -0.08) : PARTC); line(g, [[860, 600], [860, 500]], 4, RED); pill(g, 'RESTS HALF ON THE LINE BELOW', 960, 900, popAt(t, 0.4), { size: 44, bg: CREAM }); });
S('b06', 'paper', (g, t) => { bed(g, 960, 860, 1100); ohang(g, 640, 860, 70, 10, inAt(t, 0.3, 1.5)); lot(g, 'warn', 1500, 320, 150, t - 1.2); pill(g, 'DROOP + CURL', 1500, 560, popAt(t, 1.0), { size: 46, bg: '#ffb8a8' }); });
S('b07', 'paper', (g, t) => { pill(g, 'YOUR SLICER: ~40–50°', 960, 420, popAt(t, 0.3), { size: 52, bg: CREAM }); pill(g, '45° = CLASSIC START', 960, 620, popAt(t, 1.6), { size: 56, bg: YEL }); });
S('b08', 'paper', (g, t, info) => { const s = (1 - inAt(t, 2.0, 2.0)) * 30; bridgeLine(g, 640, 1280, 560, s); pill(g, 'BRIDGE', 960, 300, popAt(t, 0.2), { size: 56, bg: YEL }); hand(g, 'anchored both ends', 960, 900, { size: 46, alpha: pw(info, 'anchored', 4.2, t) }); if (t > wt(info, 'fan', 6.0)) lot(g, 'check', 1500, 300, 140, t - wt(info, 'fan', 6.0)); });
S('b09', 'paper', (g, t) => { bridgeLine(g, 360, 1500, 560, 30 + 20 * Math.sin(t * 2)); lot(g, 'cross', 960, 380, 160, t - 0.6); pill(g, 'NEEDS SUPPORT', 960, 920, popAt(t, 2.4), { size: 54, bg: YEL }); });

// ---------- CH2 NORMAL VS TREE ----------
S('c01', 'paper', (g, t) => C8(g, t, 2, 'NORMAL VS TREE', (g) => { box(g, -160, -120, 320, 50, 8, PARTC); normSup(g, -160, 160, -70, 120, { gap: 0 }); }), [1, 1.04, 0, -10]);
S('c02', 'paper', (g, t) => { bed(g, 960, 860, 1200); shelfPart(g, 560, 860, 1.6); normSup(g, 690, 1136, 860 - 300 * 1.6 + 96, 860, { k: inAt(t, 0.4, 2.4) }); pill(g, 'STRAIGHT DOWN', 1400, 300, popAt(t, 1.6), { size: 48, bg: CREAM }); });
S('c03', 'paper', (g, t) => { box(g, 400, 300, 160, 560, 10, '#e8d2b0'); box(g, 400, 300, 900, 60, 10, '#c98b4f'); for (let x = 600; x < 1300; x += 70) { line(g, [[x, 360], [x, 860]], 10, '#8a93ab'); } for (let y = 440; y < 860; y += 100) line(g, [[580, y], [1300, y]], 6, '#8a93ab'); pill(g, 'SCAFFOLDING', 960, 960, popAt(t, 0.3), { size: 52, bg: YEL }); });
S('c04', 'paper', (g, t) => { bed(g, 960, 860, 1100); treeSup(g, 960, 860, [[760, 420], [960, 380], [1160, 420]], inAt(t, 0.1, 1.4)); });
S('c05', 'paper', (g, t) => { bed(g, 960, 880, 1200); armFig(g, 760, 880, 1.6); const tips = [[1020, 880 - 146 * 1.6], [1140, 880 - 146 * 1.6], [1210, 880 - 146 * 1.6]]; treeSup(g, 1150, 880, tips, inAt(t, 0.6, 3.0)); pill(g, 'TIPS TOUCH ONLY WHERE NEEDED', 960, 160, popAt(t, 3.0), { size: 44, bg: CREAM }); });
S('c06', 'paper', (g, t, info) => { box(g, 520, 820 - 420, 260, 420, 10, SUPC); hand(g, 'NORMAL', 650, 900, { size: 44 }); const k = inAt(t, 1.4, 0.8); box(g, 1140, 820 - 250 * k, 260, 250 * k, 10, '#b6ecb0'); hand(g, 'TREE', 1270, 900, { size: 44 }); hand(g, 'filament used', 960, 240, { size: 46, color: SLATE }); lot(g, 'check', 1270, 400, 130, t - 2.2); });
S('c07', 'paper', (g, t) => { lot(g, 'bulb', 960, 380, 220, t - 0.1); pill(g, 'DIFFERENT NAMES', 960, 700, popAt(t, 0.3), { size: 56, bg: YEL }); });
S('c08', 'paper', (g, t) => { slicerPill(g, 'BAMBU STUDIO + ORCA SLICER', 'normal / tree · auto / manual', 960, 520, popAt(t, 0.3)); });
S('c09', 'paper', (g, t, info) => { slicerPill(g, 'PRUSA SLICER', 'organic (tree)', 640, 520, popAt(t, 0.3)); slicerPill(g, '', 'snug · grid (normal)', 1280, 520, pw(info, 'snug', 3.0, t)); });
S('c10', 'paper', (g, t) => { slicerPill(g, 'CURA', 'tree support', 960, 460, popAt(t, 0.2)); pill(g, 'SAME JOB', 960, 760, popAt(t, 1.6), { size: 52, bg: YEL }); });
S('c11', 'paper', (g, t, info) => { ['CREALITY PRINT', 'ELEGOO SLICER', 'ANYCUBIC SLICER NEXT'].forEach((l, i) => pill(g, l, 480 + i * 480, 360, popAt(t, 0.3 + i * 0.6), { size: 40, bg: CREAM })); arrow(g, 960, 460, 960, 600, pw(info, 'built', 4.0, t), INK, 8); pill(g, 'BUILT ON ORCA SLICER', 960, 700, pw(info, 'built', 4.0, t), { size: 54, bg: YEL }); hand(g, 'same setting names', 960, 860, { size: 46, color: SLATE, alpha: pw(info, 'names', 6.4, t) }); });

// ---------- CH3 WHEN TO PICK WHICH ----------
S('d01', 'paper', (g, t) => C8(g, t, 3, 'WHEN TO\nPICK WHICH', (g) => { treeSup(g, -80, 140, [[-160, -60], [0, -80]], 1); box(g, 60, -60, 160, 30, 6, PARTC); normSup(g, 60, 220, -30, 140, { gap: 0 }); }), [1, 1.04, 0, -10]);
S('d02', 'paper', (g, t) => { bed(g, 960, 880, 1200); armFig(g, 760, 880, 1.6); treeSup(g, 1150, 880, [[1020, 646], [1140, 646], [1210, 646]], 1); lot(g, 'check', 1500, 300, 150, t - 0.4); });
S('d03', 'paper', (g, t) => { ['FIGURES', 'ANIMALS', 'ARMS', 'CHINS + NOSES'].forEach((l, i) => pill(g, l, 380 + i * 390, 540, popAt(t, 0.2 + i * 0.5), { size: 46, bg: '#b6ecb0' })); });
S('d04', 'paper', (g, t) => { bed(g, 960, 880, 1200); armFig(g, 760, 880, 1.6); treeSup(g, 1150, 880, [[1020, 646], [1210, 646]], 1); for (const x of [1020, 1210]) blob(g, x, 646, 14, 14, alpha(RED, 0.6)); pill(g, 'SMALL TOUCH SPOTS', 1450, 300, popAt(t, 0.8), { size: 46, bg: CREAM }); });
S('d05', 'paper', (g, t) => { const k = inAt(t, 0.6, 1.4); bed(g, 960, 880, 1200); g.save(); g.translate(1000 + k * 300, 880 - k * 160); g.rotate(k * 0.3); g.translate(-1000, -880); treeSup(g, 1000, 880, [[900, 646], [1060, 646]], 1); g.restore(); lot(g, 'heart', 1500, 300, 140, t - 1.6); pill(g, 'ONE BIG PIECE', 960, 200, popAt(t, 0.8), { size: 50, bg: YEL }); });
S('d06', 'paper', (g, t) => { bed(g, 960, 880, 1200); box(g, 460, 480, 1000, 60, 8, PARTC); box(g, 460, 540, 80, 340, 6, PARTC); normSup(g, 540, 1460, 540, 880, { gap: 8 }); lot(g, 'check', 1600, 300, 150, t - 0.4); });
S('d07', 'paper', (g, t) => { ['SHELF', 'LID', 'FLAT ROOF'].forEach((l, i) => { const a = popAt(t, 0.3 + i * 0.6); if (a <= 0) return; box(g, 300 + i * 480, 500, 360, 40, 6, PARTC); box(g, 300 + i * 480, 540, 40, 160, 6, PARTC); hand(g, l, 480 + i * 480, 780, { size: 46 }); }); });
S('d08', 'paper', (g, t) => { box(g, 460, 480, 1000, 60, 8, PARTC); normSup(g, 460, 1460, 540, 880, { gap: 8 }); for (let x = 500; x < 1460; x += 90) arrow(g, x, 860, x, 600, popAt(t, 0.8), GRN, 5); pill(g, 'EVEN SUPPORT', 960, 960, popAt(t, 1.2), { size: 50, bg: '#b6ecb0' }); });
S('d09', 'paper', (g, t) => { g.fillStyle = PARTC; g.beginPath(); for (let s = 0; s <= 40; s++) { const u = s / 40, x = 460 + u * 1000; g.lineTo(x, 540 + Math.abs(Math.sin(u * Math.PI * 4)) * 22 * inAt(t, 0.6, 1.0)); } g.lineTo(1460, 480); g.lineTo(460, 480); g.closePath(); g.fill(); treeSup(g, 960, 880, [[560, 540], [810, 540], [1110, 540], [1360, 540]], 1); lot(g, 'warn', 1600, 300, 140, t - 1.2); pill(g, 'A LITTLE WAVY', 960, 200, popAt(t, 1.4), { size: 48, bg: '#ffb8a8' }); });
S('d10', 'paper', (g, t, info) => { lot(g, 'clock', 640, 440, 200, t - 0.2); hand(g, 'SLICE: slower', 640, 680, { size: 50 }); lot(g, 'flame', 1280, 440, 200, t - wt(info, 'faster', 2.0)); hand(g, 'PRINT: often faster', 1280, 680, { size: 50, alpha: pw(info, 'faster', 2.0, t) }); });
S('d11', 'paper', (g, t, info) => { ruleCard(g, 960, 480, 'TREES FOR SHAPES', 'NORMAL FOR FLATS', popAt(t, 0.3)); pill(g, 'A RULE OF THUMB', 960, 800, pw(info, 'law', 3.6, t), { size: 48, bg: CREAM }); });
S('d12', 'paper', (g, t, info) => { hand(g, 'BAMBU STUDIO + ORCA SLICER TREE STYLES', 960, 200, { size: 46, alpha: popAt(t, 0.3) }); ['slim', 'strong', 'hybrid', 'organic'].forEach((l, i) => pill(g, l, 420 + i * 360, 360, pw(info, l, 2 + i * 0.8, t), { size: 50, bg: l === 'hybrid' ? YEL : CREAM })); const k = pw(info, 'mixes', 6.0, t); if (k > 0) { g.save(); g.globalAlpha *= k; box(g, 560, 600, 800, 40, 6, PARTC); normSup(g, 960, 1360, 640, 900, { gap: 8 }); treeSup(g, 700, 900, [[620, 640], [760, 640]], 1); g.restore(); } });
S('d13', 'paper', (g, t) => { lot(g, 'star', 960, 400, 240, t - 0.1); pill(g, 'NEXT: THE SETTING THAT MATTERS', 960, 760, popAt(t, 0.3), { size: 50, bg: YEL }); });
