// 02 — bed (f), jams (g), Snapmaker (h), getting it off (i), already stuck (j), checklist (k), payoff (m), outro (l)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon } from '/engine/sketch-kit.js';
import { lot } from '/engine/lottie-kit.js';
import { spool, printer, thermo, check, cross, arrow, bubble } from '../props.js';
import { enclosure } from '../fails.js';
import { pw, sink } from '../food.js';
import { S } from '../lib.js';
import { nz, BRASS } from '../noz.js';
import { plate, part, glueStick, scraper, tug, chCard, popAt, inAt, popDraw, sc, poly, YEL, RED, GRN, BLUE, ORG, CREAM, SLATE, PURP, SMOOTH, TEXT, PART } from '../plates.js';
import { bottle, flashlight, worn, SOAPC, IPAC } from '../clean.js';
import { tpuCase, ams, extHolder, tube, extruder, dryer, spray, mist, freezer, feeder, snapPrinter, stopSign, TPUC, TPU2, TPU3, SNAP } from '../tpu.js';

const C11 = (g, t, n, title, icon) => chCard(g, t, n, title, icon, 11);
const Q = (g, x, y, s = 1, a = 1) => { if (a > 0) hand(g, '?', x, y, { size: 220 * s, color: YEL, shadow: INK, alpha: clamp(a) }); };
const tear = (g, x, y, k = 1) => { if (k <= 0) return; g.save(); g.globalAlpha *= clamp(k); g.fillStyle = '#c9cdd8'; g.beginPath(); g.ellipse(x, y, 90, 26, 0, 0, 7); g.fill(); g.restore(); };
const peelScene = (g, t, p, o = {}) => { plate(g, 960, 720, 1000, 160, o.type || 'textured'); tpuCase(g, 1000, 680, 460, 80, TPUC, p, o); };

// ---------- CH5 DIAL IN THE BED ----------
S('f01', 'paper', (g, t) => C11(g, t, 5, 'DIAL IN\nTHE BED', (g) => thermo(g, 0, 200, 340, 0.3, BLUE, [])), [1, 1.04, 0, -10]);
S('f02', 'paper', (g, t, info) => { thermo(g, 700, 840, 520, lerp(0.15, 0.3, inAt(t, 0.4, 2.0)), BLUE, []); pill(g, '86–95°F / 30–35°C', 1260, 480, pw(info, 'eighty', 5.6, t), { size: 56, bg: YEL }); pill(g, '+ GLUE', 1260, 600, pw(info, 'glue', 9.6, t), { size: 50, bg: '#bfe3ff' }); hand(g, '95A HF · 90A · 85A', 1260, 360, { size: 44, alpha: popAt(t, 1.6) }); }, [1, 1.05, 0, 0]);
S('f03', 'paper', (g, t) => { thermo(g, 700, 840, 520, 0.4, ORG, []); pill(g, 'PLATE CHART: UP TO 113°F / 45°C', 1220, 520, popAt(t, 0.6), { size: 44, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('f04', 'paper', (g, t) => { plate(g, 960, 720, 1000, 160, 'smooth'); soft(g, 960, 760, 520, RED, 0.3); tpuCase(g, 960, 680, 420, 80); for (let i = 0; i < 6; i++) line(g, [[780 + i * 70, 690], [780 + i * 70, 716]], 6, RED); pill(g, 'HOTTER = STRONGER BOND', 960, 300, popAt(t, 0.4), { size: 52, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);
S('f05', 'paper', (g, t, info) => { plate(g, 560, 760, 640, 120, 'textured'); nz(g, 560, 640, 1.1, 0.4, BRASS); box(g, 380, 682, 360, 18, 9, TPUC); hand(g, 'MASHED', 560, 880, { size: 44 }); plate(g, 1360, 760, 640, 120, 'textured'); nz(g, 1360, 610, 1.1, 0.4, BRASS); box(g, 1180, 670, 360, 30, 15, TPUC); hand(g, 'GENTLE', 1360, 880, { size: 44 }); lot(g, 'cross', 560, 400, 180, t - 1.0); lot(g, 'check', 1360, 400, 150, t - wt(info, 'squish', 4.4)); }, [1, 1.05, 0, 0]);
S('f06', 'paper', (g, t) => { spool(g, 960, 520, 180, TPUC, { rot: t * 0.3 }); pill(g, "START FROM YOUR FILAMENT'S NUMBERS", 960, 840, popAt(t, 0.4), { size: 46, bg: YEL }); }, [1, 1.05, 0, 0]);
S('f07', 'workshop', (g, t, info) => { const k = pw(info, 'open', 7.0, t); printer(g, 1250, 620, 0.95, { t }); enclosure(g, 1250, 620, 0.95, 1 - k * 0.6, 0.5); pill(g, 'ABOVE 113°F / 45°C?', 680, 200, popAt(t, 0.4), { size: 46, bg: YEL }); pill(g, 'OPEN THE DOOR / LIFT THE GLASS', 680, 320, k, { size: 42, bg: CREAM }); }, [1, 1.05, 0, -15]);
S('f08', 'paper', (g, t) => { plate(g, 960, 700, 1000, 160, 'textured'); tpuCase(g, 960, 660, 360, 80); g.strokeStyle = shade(TPUC, 0.2); g.lineWidth = 8; g.strokeRect(760, 570, 400, 110); line(g, [[740, 560], [1180, 700]], 12, RED); pill(g, 'NO BRIM NEEDED (USUALLY)', 960, 300, popAt(t, 0.4), { size: 50, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('f09', 'paper', (g, t) => { lot(g, 'warn', 960, 460, 260, t - 0.3); pill(g, 'THE #1 JAM MISTAKE...', 960, 760, popAt(t, 0.5), { size: 56, bg: YEL }); }, [1, 1.05, 0, 0]);

// ---------- CH6 PRINT IT WITHOUT A JAM ----------
S('g01', 'paper', (g, t) => C11(g, t, 6, 'PRINT IT\nWITHOUT A JAM', (g) => tube(g, -200, -60, 200, 100, 0.6)), [1, 1.04, 0, -10]);
S('g02', 'paper', (g, t) => { const b = ease.inOut(prog(t, 0.4, 1.8)); tube(g, 400, 500, 1500, 500, b); extruder(g, 400, 520, 1.0); pill(g, 'IT BUCKLES', 960, 820, popAt(t, 1.4), { size: 56, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);
S('g03', 'paper', (g, t, info) => { extruder(g, 560, 420, 1.2, 'DIRECT DRIVE'); line(g, [[560, 500], [560, 640]], 9, TPUC); nz(g, 560, 760, 0.8, 0.4, BRASS); lot(g, 'check', 760, 360, 150, t - wt(info, 'direct', 6.0)); extruder(g, 1150, 300, 1.0, 'LONG TUBE'); tube(g, 1150, 360, 1500, 700, 0.5); nz(g, 1500, 820, 0.8, 0.4, BRASS); lot(g, 'cross', 1600, 400, 180, t - wt(info, 'tube', 8.4)); }, [1, 1.05, 0, 0]);
S('g04', 'paper', (g, t) => { spool(g, 960, 520, 180, TPUC, { rot: t * 1.2 }); pill(g, 'H-F: BUILT FASTER', 960, 800, popAt(t, 0.3), { size: 52, bg: YEL }); pill(g, 'STILL START SLOW', 960, 920, popAt(t, 2.6), { size: 46, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('g05', 'paper', (g, t) => { ams(g, 640, 600, 0.9, ['#4a5068', GRN, BLUE, ORG]); extHolder(g, 1400, 820, 1.0, TPUC); lot(g, 'check', 1400, 300, 160, t - 1.2); pill(g, 'TPU: EXTERNAL SPOOL', 960, 960, popAt(t, 0.6), { size: 48, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('g06', 'paper', (g, t) => { ams(g, 960, 560, 1.1, [TPUC, '#c98bf0', '#7a4bb0', GRN]); lot(g, 'cross', 960, 520, 380, t - 0.6); pill(g, '95A · 90A · 85A: NOT FOR A-M-S / A-M-S LITE', 960, 860, popAt(t, 0.8), { size: 40, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);
S('g07', 'paper', (g, t) => { ams(g, 960, 560, 1.1, ['#c98bf0', TPUC, GRN, BLUE], 'A-M-S H-T'); pill(g, '85A / 90A: ONLY WITH BAMBU\'S FEEDING STEPS', 960, 860, popAt(t, 0.6), { size: 40, bg: YEL }); }, [1, 1.05, 0, 0]);
S('g08', 'paper', (g, t) => { nz(g, 960, 640, 2.2, 0.2, '#c3cad8', { label: '0.2' }); lot(g, 'cross', 960, 460, 360, t - 0.4); pill(g, 'CLOG RISK: EXTREMELY HIGH', 960, 920, popAt(t, 1.6), { size: 48, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);
S('g09', 'paper', (g, t) => { const k = Math.sin(t * 6); extruder(g, 960, 420, 1.4); line(g, [[960, 520], [960, 640 + k * 30]], 12, TPUC); pill(g, 'SHORT OR NO RETRACTION', 960, 860, popAt(t, 0.4), { size: 52, bg: YEL }); }, [1, 1.05, 0, 0]);
S('g10', 'paper', (g, t) => { dryer(g, 960, 560, 1.4, 'DRY IT'); lot(g, 'drop', 1300, 300, 150, t - 0.4); }, [1, 1.05, 0, 0]);
S('g11', 'paper', (g, t) => { dryer(g, 760, 560, 1.3, '70°C · 8 h'); pill(g, '158°F / 70°C', 1360, 480, popAt(t, 0.6), { size: 56, bg: YEL }); pill(g, '8 HOURS', 1360, 600, popAt(t, 2.8), { size: 56, bg: CREAM }); hand(g, 'BAMBU', 1360, 360, { size: 46 }); }, [1, 1.05, 0, 0]);
S('g12', 'paper', (g, t) => { plate(g, 960, 760, 1000, 140, 'textured'); for (let i = 0; i < 5; i++) { line(g, [[700 + i * 120, 500], [720 + i * 120, 680]], 3, TPUC); blob(g, 700 + i * 120, 690, 12, 10, TPUC); } pill(g, 'WET = STRINGS + BUBBLES', 960, 300, popAt(t, 0.3), { size: 52, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);

// ---------- CH7 ON A SNAPMAKER PRINTER ----------
S('h01', 'paper', (g, t) => C11(g, t, 7, 'ON A SNAPMAKER\nPRINTER', (g) => snapPrinter(g, 0, 220, 0.6, t)), [1, 1.04, 0, -10]);
S('h02', 'paper', (g, t, info) => { spool(g, 640, 520, 160, TPUC); pill(g, '95A HF', 640, 740, popAt(t, 0.4), { size: 50, bg: YEL }); spool(g, 1280, 520, 160, '#c98bf0'); pill(g, '90A', 1280, 740, pw(info, 'ninety', 3.0, t), { size: 50, bg: YEL }); pill(g, 'SNAPMAKER ORCA PROFILES', 960, 900, pw(info, 'Orca', 6.0, t), { size: 46, bg: '#bfd6ff' }); }, [1, 1.05, 0, 0]);
S('h03', 'paper', (g, t) => { hand(g, 'SOFTER THAN 90A?', 960, 420, { size: 80, alpha: popAt(t, 0.2) }); pill(g, 'OUTSIDE WHAT SNAPMAKER TESTS', 960, 640, popAt(t, 0.8), { size: 50, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);
S('h04', 'paper', (g, t, info) => { feeder(g, 640, 560, 1.4); lot(g, 'cross', 640, 560, 320, t - 2.0); spool(g, 1260, 520, 140, TPUC); line(g, [[1260, 520], [1500, 760]], 9, TPUC); blob(g, 1520, 780, 40, 40, '#f1c09a'); pill(g, 'LOAD BY HAND', 1260, 900, pw(info, 'hand', 2.4, t), { size: 52, bg: YEL }); }, [1, 1.05, 0, 0]);
S('h05', 'paper', (g, t, info) => { nz(g, 640, 600, 1.6, 0.2, '#c3cad8', { label: '0.2' }); lot(g, 'cross', 640, 460, 300, t - 0.6); box(g, 1100, 380, 400, 340, 30, alpha('#cfe9f5', 0.8)); spool(g, 1300, 560, 120, TPUC); pill(g, 'DRY + SEALED', 1300, 800, pw(info, 'sealed', 4.4, t), { size: 50, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('h06', 'paper', (g, t) => { dryer(g, 760, 560, 1.3, '~6 h'); pill(g, '~150–160°F / 65–70°C', 1360, 480, popAt(t, 1.6), { size: 50, bg: YEL }); pill(g, 'ABOUT 6 HOURS', 1360, 600, popAt(t, 1.0), { size: 50, bg: CREAM }); hand(g, 'SNAPMAKER', 1360, 360, { size: 46 }); }, [1, 1.05, 0, 0]);
S('h07', 'paper', (g, t) => { snapPrinter(g, 640, 880, 0.9, t); plate(g, 1360, 560, 560, 200, 'textured', { label: 'P-E-I STEEL PLATES' }); lot(g, 'check', 1360, 340, 150, t - 1.4); }, [1, 1.05, 0, 0]);
S('h08', 'paper', (g, t) => { plate(g, 1060, 720, 900, 160, 'textured'); tpuCase(g, 1100, 680, 420, 80, TPUC, 0.2 + 0.1 * Math.sin(t * 2)); spray(g, 560, 780, 1.1, 'ALCOHOL'); mist(g, 620, 560, t); pill(g, 'SPRAY WHERE PART MEETS PLATE', 1060, 300, popAt(t, 0.6), { size: 46, bg: YEL }); }, [1, 1.05, 0, 0]);

// ---------- CH8 GETTING IT OFF SAFELY ----------
S('i01', 'paper', (g, t) => C11(g, t, 8, 'GETTING IT\nOFF SAFELY', (g) => { plate(g, 0, 60, 320, 120, 'textured'); tpuCase(g, 0, 40, 200, 50, TPUC, 0.3); }), [1, 1.04, 0, -10]);
S('i02', 'paper', (g, t) => { plate(g, 960, 720, 1000, 160, 'textured'); tpuCase(g, 960, 680, 420, 80); lot(g, 'clock', 960, 380, 240, t - 0.2); pill(g, 'WAIT: ROOM TEMPERATURE', 960, 880, popAt(t, 0.8), { size: 52, bg: '#bfe3ff' }); }, [1, 1.05, 0, 0]);
S('i03', 'paper', (g, t) => { const k = ease.out(prog(t, 1.4, 2.6)); plate(g, 960, 720, 1000, 160, 'textured'); g.save(); g.translate(0, -k * 100); tpuCase(g, 960, 680, 420, 80); g.restore(); pill(g, 'TEXTURED: USUALLY LETS GO ITSELF', 960, 300, popAt(t, 0.4), { size: 46, bg: '#b6ecb0' }); }, [1, 1.05, 0, 0]);
S('i04', 'paper', (g, t) => { freezer(g, 960, 580, 1.2); lot(g, 'cross', 960, 540, 380, t - 0.6); pill(g, 'PRUSA: NEVER FREEZE THE SHEET', 960, 900, popAt(t, 1.4), { size: 48, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);
S('i05', 'workshop', (g, t) => { const k = ease.inOut(prog(t, 0.3, 1.8)); printer(g, 1250, 620, 0.95, { t }); g.save(); g.translate(lerp(1250, 700, k), lerp(560, 640, k)); plate(g, 0, 0, 300, 70, 'textured'); g.restore(); }, [1, 1.05, 0, -15]);
S('i06', 'paper', (g, t) => { peelScene(g, t, ease.inOut(prog(t, 0.6, 6.0)) * 0.7); arrow(g, 760, 520, 900, 620, popAt(t, 0.4), GRN, 6); pill(g, 'LOW + SLOW, LIKE A STICKER', 960, 300, popAt(t, 0.6), { size: 50, bg: YEL }); }, [1, 1.05, 0, 0]);
S('i07', 'paper', (g, t) => { peelScene(g, t, 0.35); for (let i = 0; i < 6; i++) arrow(g, 800 + i * 70, 760, 800 + i * 70, 690, popAt(t, 0.3 + i * 0.1), BLUE, 4); pill(g, 'FORCE SPREAD OUT', 960, 300, popAt(t, 0.5), { size: 52, bg: '#b6ecb0' }); }, [1, 1.05, 0, 0]);
S('i08', 'paper', (g, t, info) => { peelScene(g, t, 0.05); scraper(g, lerp(700, 780, (Math.sin(t * 3) + 1) / 2), 640, 0.9, -1.1); lot(g, 'check', 760, 360, 150, t - 1.0); g.save(); g.translate(1500, 560); g.rotate(-0.6); box(g, -14, -200, 28, 160, 8, '#8a93ab'); poly(g, [[-60, -50], [60, -50], [70, 10], [-70, 10]], '#c3cad8'); g.restore(); lot(g, 'cross', 1500, 520, 240, t - wt(info, 'metal', 5.0)); }, [1, 1.05, 0, 0]);
S('i09', 'paper', (g, t) => { peelScene(g, t, 0.3); tear(g, 840, 690, popAt(t, 0.4)); stopSign(g, 1500, 400, 1.0, popAt(t, 1.0)); }, [1, 1.05, 0, 0]);
S('i10', 'paper', (g, t) => { plate(g, 960, 600, 1000, 260, 'textured'); tear(g, 960, 580, 1); pill(g, 'SMALL PROBLEM → TORN PLATE', 960, 880, popAt(t, 0.4), { size: 50, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);

// ---------- CH9 IF IT'S ALREADY STUCK ----------
S('j01', 'paper', (g, t) => C11(g, t, 9, "IF IT'S\nALREADY STUCK", (g) => { plate(g, 0, 60, 320, 120, 'smooth'); tpuCase(g, 0, 40, 200, 50); }), [1, 1.04, 0, -10]);
S('j02', 'paper', (g, t) => { const h = 0.5 + 0.5 * Math.sin(t * 1.2); plate(g, 960, 700, 1000, 160, 'smooth'); soft(g, 960, 740, 520, RED, 0.3 * h); tpuCase(g, 960, 660, 420, 80); thermo(g, 1600, 820, 460, lerp(0.15, 0.4, h), RED, []); pill(g, 'PRUSA: REHEAT, THEN COOL AGAIN', 960, 300, popAt(t, 0.4), { size: 48, bg: YEL }); }, [1, 1.05, 0, 0]);
S('j03', 'paper', (g, t) => { peelScene(g, t, 0.1, { type: 'smooth' }); bottle(g, 560, 680, 'IPA', IPAC, 0.8, 0.9); for (let i = 0; i < 4; i++) { const p = (t * 0.8 + i / 4) % 1; blob(g, 640 + p * 80, 600 + p * 80, 8, 10, '#9fd0f0'); } pill(g, 'ALCOHOL UNDER THE EDGE', 960, 300, popAt(t, 0.4), { size: 50, bg: CREAM }); }, [1, 1.05, 0, 0]);
S('j04', 'kitchen', (g, t) => { sink(g, 960, t, 1); g.save(); g.translate(960, 500); g.rotate(-0.25); plate(g, 0, 0, 520, 160, 'smooth', { glue: 1 }); tpuCase(g, 0, -40, 260, 50); g.restore(); bottle(g, 1420, 640, 'DISH SOAP', SOAPC, 0.8); pill(g, 'WARM TAP SOFTENS THE GLUE', 960, 200, popAt(t, 0.6), { size: 46, bg: CREAM }); }, [1, 1.05, 0, -10]);
S('j05', 'kitchen', (g, t) => { sink(g, 960, t, 0.4); plate(g, 960, 520, 520, 160, 'textured'); lot(g, 'cross', 960, 380, 260, t - 0.6); pill(g, "DON'T SOAK IT", 960, 200, popAt(t, 0.3), { size: 54, bg: '#ffb8a8' }); }, [1, 1.05, 0, -10]);
S('j06', 'paper', (g, t) => { plate(g, 1060, 620, 1000, 300, 'smooth'); flashlight(g, 360, 300, 1.0, 0.35, 1); }, [1, 1.05, 0, 0]);
S('j07', 'paper', (g, t) => { plate(g, 1060, 620, 1000, 300, 'smooth'); flashlight(g, 360, 300, 1.0, 0.35, 1); tear(g, 1000, 600, popAt(t, 0.4)); pill(g, 'MAY NOT STICK THERE ANYMORE', 1060, 900, popAt(t, 1.2), { size: 46, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);
S('j08', 'paper', (g, t) => { const f = ease.inOut(prog(t, 0.4, 1.6)); g.save(); g.translate(960, 560); g.scale(Math.cos(f * Math.PI), 1); plate(g, 0, 0, 800, 260, f < 0.5 ? 'smooth' : 'textured'); if (f < 0.5) tear(g, 0, -10, 1); g.restore(); pill(g, 'DOUBLE-SIDED? FLIP IT', 960, 860, popAt(t, 0.4), { size: 54, bg: YEL }); }, [1, 1.05, 0, 0]);
S('j09', 'paper', (g, t) => { popDraw(g, 960, 520, popAt(t, 0.3), (g) => plate(g, 0, 0, 800, 260, 'textured', { label: 'NEW PLATE' })); lot(g, 'bulb', 1400, 300, 150, t - 0.8); }, [1, 1.05, 0, 0]);

// ---------- CH10 THE TPU CHECKLIST ----------
const LIST = ['KNOW YOUR HARDNESS', 'EXTERNAL SPOOL (UNLESS "FOR A-M-S")', 'TEXTURED + THIN GLUE · GLUE ON SMOOTH/SATIN/GLASS', 'NEVER ON SUPERTACK', 'COOL BED · GENTLE FIRST LAYER', 'SLOW · NO 0.2 NOZZLE · DRY SPOOL', 'COOL DOWN, THEN PEEL LOW + SLOW'];
const listBoard = (g, t, n) => { box(g, 260, 140, 1400, 800, 24, '#fff8ec'); hand(g, 'TPU CHECKLIST', 960, 200, { size: 60 }); LIST.slice(0, n).forEach((l, i) => { const a = popAt(t, 0.2 + i * 0.15); if (a <= 0) return; check(g, 360, 300 + i * 92, 0.9, a); hand(g, l, 420, 306 + i * 92, { size: 40, align: 'left', alpha: a }); }); };
S('k01', 'paper', (g, t) => { listBoard(g, t, 2); }, [1, 1.03, 0, 0]);
S('k02', 'paper', (g, t) => { listBoard(g, t, 4); }, [1, 1.03, 0, 0]);
S('k03', 'paper', (g, t) => { listBoard(g, t, 5); }, [1, 1.03, 0, 0]);
S('k04', 'paper', (g, t) => { listBoard(g, t, 6); }, [1, 1.03, 0, 0]);
S('k05', 'paper', (g, t) => { listBoard(g, t, 7); lot(g, 'star', 1560, 200, 140, t - 0.6); }, [1, 1.03, 0, 0]);

// ---------- CH11 PAYOFF ----------
S('m01', 'paper', (g, t) => C11(g, t, 11, 'WHY TPU IS\nHARD ON PLATES', (g) => Q(g, 0, 60, 0.8, 1)), [1, 1.04, 0, -10]);
S('m02', 'paper', (g, t) => { pill(g, 'GRIPS', 700, 520, popAt(t, 0.2), { size: 80, bg: TPUC, fg: CREAM }); pill(g, 'STRETCHES', 1220, 520, popAt(t, 0.8), { size: 80, bg: TPU2 }); }, [1, 1.05, 0, 0]);
S('m03', 'paper', (g, t) => { for (let i = 0; i < 5; i++) box(g, 660, 760 - i * 70, 600, 64, 30, i % 2 ? shade(TPUC, -0.1) : TPUC); lot(g, 'check', 1380, 400, 150, t - 0.6); pill(g, 'GRIP = TOUGH PARTS', 960, 260, popAt(t, 0.3), { size: 52, bg: '#b6ecb0' }); }, [1, 1.05, 0, 0]);
S('m04', 'paper', (g, t) => { const k = 0.5 + 0.5 * Math.sin(t * 2); const sag = k * 0.6 * 120; sheetSideLocal(g, 960, 640, 900, k * 0.6); g.save(); g.strokeStyle = TPUC; g.lineWidth = 40; g.lineCap = 'round'; g.beginPath(); g.moveTo(830, 640 - sag * 0.25 - 26); g.quadraticCurveTo(960, 640 + sag - 26, 1090, 640 - sag * 0.25 - 26); g.stroke(); g.restore(); pill(g, 'STRETCH = NO POP', 960, 860, popAt(t, 0.3), { size: 52, bg: '#ffb8a8' }); }, [1, 1.05, 0, 0]);
S('m05', 'paper', (g, t) => { tug(g, 960, 560, 0.5 + 0.3 * Math.sin(t * 2), 'PLATE COATING', 'TPU', t); }, [1, 1.05, 0, 0]);
S('m06', 'paper', (g, t) => { tug(g, 960, 460, 0.5, 'PLATE', 'TPU', t); box(g, 860, 540, 200, 40, 10, alpha('#bfe3ff', 0.95)); hand(g, 'GLUE', 960, 566, { size: 32 }); pill(g, 'A LOT FEWER SCARS', 960, 800, popAt(t, 1.6), { size: 56, bg: '#b6ecb0' }); lot(g, 'heart', 1320, 760, 150, t - 2.0); }, [1, 1.05, 0, 0]);

// ---------- OUTRO ----------
S('l01', 'paper', (g, t) => { plate(g, 960, 700, 1000, 160, 'textured', { glue: 1 }); tpuCase(g, 960, 660, 420, 80); lot(g, 'bulb', 1360, 320, 160, t - 0.6); pill(g, 'THINK PLATE FIRST', 960, 300, popAt(t, 0.4), { size: 54, bg: YEL }); }, [1, 1.05, 0, 0]);
S('l02', 'paper', (g, t) => { ['phone case', 'gasket', 'bumper', 'tire'].forEach((l, i) => popDraw(g, 360 + i * 400, 520, popAt(t, 0.2 + i * 0.2), (g) => { tpuCase(g, 0, 40, 260, 60, [TPUC, TPU2, TPU3, '#7a4bb0'][i]); hand(g, l, 0, 120, { size: 40 }); })); bubble(g, 960, 860, 640, 140, popAt(t, 1.2)); if (popAt(t, 1.2) > 0) hand(g, 'coolest TPU print?', 960, 868, { size: 46 }); }, [1, 1.05, 0, 0]);
S('l03', 'workshop', (g, t) => { toon(g, { x: 640, y: GY(), t, look: 0.7, expr: 'smile', hands: { front: [110, -440 + Math.sin(t * 8) * 20] } }); const k = popAt(t, 0.4); if (k > 0) { g.save(); g.translate(1260, 420); g.scale(k, k); box(g, -260, -70, 520, 140, 70, RED); hand(g, 'SUBSCRIBE', 0, 8, { size: 70, color: '#ffffff' }); g.restore(); } lot(g, 'heart', 1560, 260, 170, t - 1.0); }, [1, 1.05, 0, -15]);

import { sheetSide as sheetSideLocal } from '../plates.js';
