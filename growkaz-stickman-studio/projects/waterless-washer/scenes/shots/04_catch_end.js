// 04 — chapter 6 the catch, chapter 7 try this, payoff, outro (h01–k03)
import { E, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { INK, GY, wt, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, head, CAST } from '/engine/sketch-kit.js';
import { check, cross, arrow, sun } from '../props.js';
import { bulb, bell, magnifier } from '../fails.js';
import { S, SB } from '../lib.js';
import { BLUE, AQUA, STEEL, DARK, RED, YEL, CREAM, SLATE, GRN, ORG, PURP, TAN, pw, pb, popAt, rnd, WX, shirt, jacket, washer, co2Machine, gauge, tank, jug, drop, noWater, molecule, gasCloud, warn, germ, sparkle, puff, bead, beads, coin, priceTag, starLabel, house, door, clipboard, anchor, chCard, flame, basket } from '../wash.js';

const airSwirl = (g, x, y, w, t, a = 1, col = '#9fd0f0') => { g.save(); g.globalAlpha *= a; for (let k = 0; k < 3; k++) { g.strokeStyle = col; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 20; i++) { const p = i / 20; g.lineTo(x - w / 2 + p * w, y + (k - 1) * 60 + Math.sin(p * 7 + t * 4 + k) * 20); } g.stroke(); } g.restore(); };
const MX = 1000;

S('h01', 'paper', (g, t) => chCard(g, t, 6, 'THE CATCH', (g, t) => { gauge(g, 0, 0, 220, 0.82 + Math.sin(t * 9) * 0.02, '950'); soft(g, 0, 0, 300, RED, 0.2); }), [1, 1.04, 0, -10]);

S('h02', 'plant', (g, t, info) => {
  co2Machine(g, MX, GY(), 1.1, { t, liquid: 0.4, psi: 950 });
  const T = [['THICK STEEL', 'steel', 3.0, 420, 380], ['STRONG SEALS', 'seals', 4.2, 1000, 180], ['SAFETY SYSTEMS', 'safety', 5.2, 1580, 300]];
  T.forEach(([l, w, fb, x, y]) => pill(g, l, x, y, pw(info, w, fb, t), { size: 40, bg: YEL }));
  pill(g, 'BUILT LIKE A PRESSURE TANK', MX, 120, pw(info, 'pressure', 1.6, t), { size: 36, bg: CREAM });
}, [1, 1.06, 0, -20]);

S('h03', 'paper', (g, t, info) => {
  box(g, 560, 820, 700, 40, 10, STEEL); box(g, 870, 860, 80, 80, 6, DARK);
  co2Machine(g, 910, 820, 0.6, { t, liquid: 0.3 });
  const sag = ease.outBack(prog(t, 0.2, 0.6)); line(g, [[560, 840 + sag * 14], [1260, 840 + sag * 14]], 6, INK);
  pill(g, 'HEAVY', 600, 260, popAt(t, 0.2), { size: 50, bg: '#c9d4f0' });
  if (pw(info, 'expensive', 0.9, t) > 0) priceTag(g, 1450, 420, '$$$$', 1.3 * pw(info, 'expensive', 0.9, t));
}, [1, 1.06, 0, 0]);

S('h04', 'paper', (g, t, info) => {
  clipboard(g, 760, 560, 1.1, [], [], t, 'NIOSH');
  pill(g, 'U.S. WORKPLACE SAFETY AGENCY', 1360, 420, pw(info, 'workplace', 1.6, t), { size: 36, bg: '#c9d4f0' });
  pill(g, 'THE DOWNSIDES', 1360, 640, pw(info, 'downsides', 3.4, t), { size: 44, bg: '#ffb8a8' });
}, [1, 1.05, 0, -10]);

S('h05', 'paper', (g, t, info) => {
  const items = ['SAFETY HAZARDS', 'COSTS A LOT', 'DIRT SETTLES BACK', 'PROTEIN STAINS'];
  const tt = [wt(info, 'hazards', 0.8), wt(info, 'cost', 1.8), wt(info, 'settle', 3.2), wt(info, 'protein', 5.0)];
  clipboard(g, 760, 540, 1.15, items, tt, t, 'NIOSH');
  const b = pw(info, 'blood', 6.2, t); if (b > 0) { shirt(g, 1450, 520, 2.0, CREAM, 0, { stain: 0 }); blob(g, 1440, 540, 40 * b, 30 * b, '#b03040'); pill(g, 'BLOOD · SWEAT', 1450, 760, b, { size: 40, bg: '#ffb8a8' }); }
}, [1, 1.04, 0, -10]);

S('h06', 'paper', (g, t, info) => {
  blob(g, 520, 560, 220, 220, BLUE); flat(g, 470, 500, 90, 60, GRN); flat(g, 580, 640, 70, 40, GRN);
  g.strokeStyle = alpha(ORG, 0.6); g.lineWidth = 30; g.beginPath(); g.arc(520, 560, 280, 0, 7); g.stroke();
  pill(g, 'GREENHOUSE GAS', 520, 920, pw(info, 'greenhouse', 1.4, t), { size: 40, bg: '#ffe0b0' });
  const k = ease.inOut(prog(t, wt(info, 'recapture', 3.2) - 0.2, wt(info, 'recapture', 3.2) + 1.6));
  co2Machine(g, 1150, 900, 0.45, { t, liquid: 0.3 }); tank(g, 1600, 900, 300, STEEL, 'CO2', 0.9);
  for (let i = 0; i < 6; i++) { const p = clamp(k * 1.6 - i * 0.1); molecule(g, lerp(1150, 1600, p), lerp(560, 700, p) - Math.sin(p * Math.PI) * 120, 0.35, 'co2', t); }
  pill(g, 'MOST OF IT CAUGHT', 1380, 380, pw(info, 'most', 3.6, t), { size: 40, bg: '#b6ecb0' });
}, [1, 1.04, 0, -10]);

S('h07', 'paper', (g, t, info) => {
  shirt(g, 760, 600, 3.0, CREAM, 0, { stain: 1 }); airSwirl(g, 760, 300, 500, t);
  const a = pw(info, 'freshens', 1.8, t), b = pw(info, 'scrub', 2.8, t);
  if (a > 0) { check(g, 1250, 420, 1.4, a); hand(g, 'FRESHENS', 1330, 430, { size: 70, align: 'left' }); }
  if (b > 0) { cross(g, 1250, 660, 46, clamp(b)); hand(g, 'SCRUBS', 1330, 670, { size: 70, align: 'left' }); }
}, [1, 1.05, 0, -10]);

S('h08', 'paper', (g, t, info) => {
  beads(g, 420, 460, 30, 150, 110, t, 0.6, 2, 16); drop(g, 420, 700, 1.2);
  pill(g, 'STILL NEEDS SOME WATER', 420, 860, pw(info, 'water', 1.0, t), { size: 34, bg: AQUA });
  const c = pw(info, 'collect', 2.6, t); if (c > 0) { sbox(g, 820, 520, 300, 220, 26, '#dfe5ef', 0.1); beads(g, 970, 660, 16, 110, 50, 0, 0, 5, 12); pill(g, 'COLLECTOR', 970, 820, c, { size: 36 }); }
  const k = pw(info, 'critics', 4.0, t); if (k > 0) { toon(g, { x: 1480, y: GY(), t, look: -0.5, dir: -1, expr: 'flat', hands: { front: [80, -320] } }); pill(g, 'ALL THAT PLASTIC... WORTH IT?', 1380, 220, k, { size: 36, bg: '#ffb8a8' }); }
}, [1, 1.04, 0, -10]);

S('h09', 'laundry', (g, t, info) => {
  washer(g, WX, GY(), 1.25, { t, water: 0.25 });
  for (let i = 0; i < 3; i++) sparkle(g, WX - 220 + i * 220, 360 - (i % 2) * 60, 0.9, popAt(t, 0.4 + i * 0.2));
  pill(g, 'KEPT GETTING BETTER', 820, 400, popAt(t, 0.6), { size: 40, bg: '#b6ecb0' });
}, [1, 1.06, 0, -30]);

S('h10', 'stage', (g, t, info) => {
  const a = pw(info, 'twenty', 4.0, t);
  jug(g, 700, GY(), 2.2, BLUE, '14'); pill(g, 'ENERGY STAR', 700, 420, popAt(t, 0.3), { size: 36, bg: GRN });
  if (a > 0) { g.save(); g.translate(1250, GY()); g.scale(a, a); jug(g, 0, 0, 2.7, '#3f86c6', '20'); g.restore(); pill(g, 'STANDARD', 1250, 340, a, { size: 36 }); }
}, [1, 1.05, 0, -10]);

S('h11', 'paper', (g, t) => {
  const a = popAt(t, 0.05); g.save(); g.translate(960, 540); g.scale(a, a); hand(g, '14', -300, 60, { size: 300, color: BLUE }); hand(g, '≠', 0, 60, { size: 260, color: RED }); hand(g, '0', 300, 60, { size: 300, color: GRN }); g.restore();
}, [1, 1.08, 0, 0]);

S('h12', 'laundry', (g, t, info) => {
  const ok = pw(info, 'muddy', 4.4, t);
  washer(g, WX, GY(), 1.15, { t, water: 0.3, inside: (g, t) => { shirt(g, Math.cos(t * 2) * 40, 40, 0.6, GRN, t, { stain: 1 - ok }); g.save(); g.translate(-Math.cos(t * 2) * 40, 30); g.rotate(t); box(g, -40, -30, 80, 60, 8, '#f4ead4'); if (ok < 1) flat(g, 0, 0, 26 * (1 - ok), 18 * (1 - ok), '#7a5a3a'); g.restore(); } });
  coin(g, 760, 400, 60, pw(info, 'cheap', 0.6, t)); pill(g, 'CHEAP', 760, 510, pw(info, 'cheap', 0.6, t), { size: 40 });
  pill(g, 'YOUR PLUMBING', 760, 640, pw(info, 'plumbing', 2.0, t), { size: 40, bg: AQUA });
  pill(g, 'GRASS + MUD: CLEAN', 760, 770, pw(info, 'grass', 3.6, t), { size: 40, bg: '#b6ecb0' });
  if (ok > 0) sparkle(g, WX + 200, 420, 1, ok);
}, [1, 1.05, 0, -20]);

// chapter 7
S('i01', 'paper', (g, t, info) => {
  chCard(g, t, 7, 'TRY THIS\nAT HOME', (g, t) => house(g, 0, 220, 0.9));
}, [1, 1.04, 0, -10]);

S('i02', 'paper', (g, t) => {
  const a = popAt(t, 0.2);
  toon(g, { x: 760, y: GY(), t, look: 0.6, expr: 'smile', hands: { front: [100, -500] } });
  bulb(g, 880, 360, 1.4, a);
  pill(g, 'BORROW THE IDEAS', 1400, 460, popAt(t, 0.4), { size: 48, bg: YEL });
}, [1, 1.05, 0, -10]);

SB('i03', 'laundry', (g, t, info) => {
  const cx = 760, cy = 540, k = ease.inOut(pw(info, 'cold', 0.6, t, 0.8));
  blob(g, cx, cy, 260, 260, '#c9cdd8'); blob(g, cx, cy, 220, 220, '#f4f6fb');
  [['HOT', -2.4, RED], ['WARM', -1.57, ORG], ['COLD', -0.7, BLUE]].forEach(([l, a, c]) => hand(g, l, cx + Math.cos(a) * 330, cy + Math.sin(a) * 330, { size: 50, color: c }));
  const ang = lerp(-2.4, -0.7, k); line(g, [[cx, cy], [cx + Math.cos(ang) * 180, cy + Math.sin(ang) * 180]], 22, INK); blob(g, cx, cy, 40, 40, DARK);
  const e = pw(info, 'energy', 2.4, t); if (e > 0) { flame(g, 1450, 560, 1.4 * e, t); cross(g, 1450, 500, 140, ease.inOut(prog(t, wt(info, 'heating', 3.8), wt(info, 'heating', 3.8) + 0.5))); pill(g, 'MOST ENERGY = HEATING WATER', 1450, 820, e, { size: 36 }); }
});

S('i04', 'garden', (g, t, info) => {
  line(g, [[300, 300], [300, 900]], 18, '#8a5a34'); line(g, [[1620, 300], [1620, 900]], 18, '#8a5a34');
  curve(g, [300, 320], [960, 400], [1620, 320], 5, INK);
  jacket(g, 960, 520, 1.8, ORG, { rot: Math.sin(t * 2) * 0.08 });
  for (let i = 0; i < 3; i++) { const p = (t * 0.4 + i / 3) % 1; curve(g, [200 + p * 1500, 420 + i * 80], [260 + p * 1500, 400 + i * 80], [320 + p * 1500, 420 + i * 80], 6, alpha('#ffffff', 0.9 * (1 - p))); }
  sun(g, 1700, 140, 60, t);
  pill(g, 'FRESH AIR · A FEW HOURS', 960, 860, pw(info, 'fresh', 2.0, t), { size: 40 });
}, [1, 1.06, 0, -20]);

S('i05', 'garden', (g, t, info) => {
  line(g, [[300, 300], [300, 900]], 18, '#8a5a34'); line(g, [[1620, 300], [1620, 900]], 18, '#8a5a34');
  curve(g, [300, 320], [960, 400], [1620, 320], 5, INK);
  jacket(g, 760, 520, 1.6, ORG, { rot: Math.sin(t * 2) * 0.08 }); sparkle(g, 900, 380, 0.8, popAt(t, 0.3));
  pill(g, 'HOMEMADE AIR WASH', 1300, 560, popAt(t, 0.3), { size: 46, bg: YEL });
  const o = pw(info, 'ozone', 2.0, t); if (o > 0) { molecule(g, 1300, 760, 0.8, 'o3'); cross(g, 1300, 760, 80, clamp(o)); }
}, [1, 1.05, 0, -10]);

S('i06', 'paper', (g, t, info) => {
  washer(g, 620, 960, 1.3, { t, inside: null });
  const m = ease.inOut(prog(t, wt(info, 'water', 3.4) - 0.3, wt(info, 'water', 3.4) + 0.8));
  starLabel(g, 1300, 520, 1.6, '7 GAL');
  magnifier(g, lerp(1700, 1320, m), lerp(800, 600, m), 110, null);
  pill(g, 'LOOK FOR THE WATER RATING', 1300, 960, pw(info, 'rating', 3.8, t), { size: 36 });
  pill(g, 'SOME USE ABOUT 7 GALLONS', 1300, 140, pw(info, 'seven', 6.0, t), { size: 36, bg: '#b6ecb0' });
}, [1, 1.05, 0, -10]);

S('i07', 'paper', (g, t, info) => {
  const tag = pw(info, 'cleaned', 6.0, t);
  jacket(g, 820, 560, 2.6, GRN, { tag: tag > 0 ? 'CO2' : null });
  pill(g, 'SECONDHAND', 820, 180, pw(info, 'used', 0.8, t), { size: 44 }); pill(g, 'RESALE PROGRAMS', 1480, 400, pw(info, 'resale', 3.6, t), { size: 40, bg: '#c9d4f0' });
  if (tag > 0) { pill(g, 'MAYBE CLEANED IN LIQUID CO2', 1300, 760, tag, { size: 36, bg: AQUA }); sparkle(g, 1050, 420, 0.8, tag); }
}, [1, 1.05, 0, -10]);

// payoff
S('j01', 'paper', (g, t) => {
  const a = popAt(t, 0.1); hand(g, '?', 960, 600, { size: 420 * a, color: BLUE, shadow: alpha(INK, 0.2) });
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(960, 520, 360, -0.6, -0.6 - Math.PI * 1.4 * clamp(t / 1.2), true); g.stroke();
}, [1, 1.06, 0, 0]);

S('j02', 'laundry', (g, t) => {
  g.save(); g.setLineDash([22, 16]); g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(WX - 210, GY() - 500, 420, 500); g.setLineDash([]); g.restore();
  hand(g, '?', WX, GY() - 240, { size: 260, color: SLATE, alpha: popAt(t, 0.2) });
}, [1, 1.1, 0, -60, 0, -10]);

S('j03', 'paper', (g, t, info) => {
  co2Machine(g, 860, 980, 0.95, { t, liquid: 0.4, psi: 950 * ease.out(prog(t, 1.4, 3.0)) });
  pill(g, 'BEST ONE WE HAVE', 1580, 300, pw(info, 'best', 0.5, t), { size: 40, bg: '#b6ecb0' });
}, [1, 1.05, 0, -15]);

S('j04', 'paper', (g, t, info) => {
  const a = pb(info, 'navy', 0.6, t), b = pb(info, 'warehouse', 1.6, t);
  if (a > 0) { g.save(); g.translate(560, 520); g.scale(a, a); anchor(g, 0, 0, 1.2); g.restore(); check(g, 760, 360, 1.3, a); hand(g, 'NAVY', 560, 820, { size: 64 }); }
  if (b > 0) { g.save(); g.translate(1340, 640); g.scale(b, b); sbox(g, -260, -200, 520, 200, 10, '#c9cdd8', 0.1); poly3(g); for (let i = 0; i < 4; i++) jacket(g, -180 + i * 120, -60, 0.5, [ORG, BLUE, RED, GRN][i], { hood: false }); g.restore(); check(g, 1600, 360, 1.3, b); hand(g, 'RESALE WAREHOUSE', 1340, 820, { size: 56 }); }
}, [1, 1.05, 0, -10]);
function poly3(g) { g.fillStyle = '#9aa3b8'; g.beginPath(); g.moveTo(-290, -200); g.lineTo(0, -320); g.lineTo(290, -200); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }

S('j05', 'laundry', (g, t, info) => {
  door(g, 700, GY(), 240, 440);
  const push = Math.sin(t * 6) * 6 * clamp(t - 0.4);
  co2Machine(g, 1300 + push, GY(), 0.85, { t, liquid: 0.3 });
  pill(g, 'TOO BIG', 700, 360, pw(info, 'heavy', 1.0, t), { size: 44, bg: '#ffb8a8' });
  if (pw(info, 'costly', 1.8, t) > 0) priceTag(g, 1650, 300, '$$$$', pw(info, 'costly', 1.8, t));
  pill(g, 'FOR NOW', 1300, 1000, pw(info, 'now', 2.6, t), { size: 36 });
}, [1, 1.05, 0, -20]);

S('j06', 'stage', (g, t, info) => {
  const a = pb(info, 'air', 0.3, t), b = pb(info, 'beads', 2.6, t);
  if (a > 0) { g.save(); g.translate(560, 560); g.scale(a, a); airSwirl(g, 0, -160, 360, t); shirt(g, 0, 80, 1.6, CREAM); g.restore(); check(g, 360, 780, 1.0, a); hand(g, 'FRESHEN', 470, 790, { size: 44, align: 'left' }); cross(g, 380, 880, 30, clamp(pw(info, 'wash', 1.4, t))); hand(g, 'WASH', 470, 890, { size: 44, align: 'left' }); }
  if (b > 0) { g.save(); g.translate(1360, 560); g.scale(b, b); beads(g, 0, -60, 26, 160, 100, t, 0.6, 7, 16); drop(g, 0, 160, 1.0); g.restore(); pill(g, 'STILL A LITTLE WATER', 1360, 860, b, { size: 36, bg: AQUA }); }
}, [1, 1.04, 0, -10]);

S('j07', 'laundry', (g, t, info) => {
  washer(g, WX, GY(), 1.15, { t, water: 0.35 });
  const a = popAt(t, 0.4); g.save(); g.translate(860, 640); g.scale(a, a); drop(g, 0, 40, 2.2); g.fillStyle = YEL; g.beginPath(); g.moveTo(-60, -60); g.lineTo(-60, -110); g.lineTo(-30, -80); g.lineTo(0, -120); g.lineTo(30, -80); g.lineTo(60, -110); g.lineTo(60, -60); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.restore();
  pill(g, 'BEST ALL-AROUND CLEANER', 860, 400, pw(info, 'best', 2.0, t), { size: 40, bg: YEL });
}, [1, 1.05, 0, -20]);

S('j08', 'stage', (g, t, info) => {
  const C = [['EXPENSIVE', 'expensive', 3.4, (g) => { jacket(g, 0, -40, 1.1, ORG); coin(g, 110, 60, 40); }], ['DELICATE', 'delicate', 4.2, (g) => jacket(g, 0, -40, 1.1, BLUE)], ['DANGEROUS', 'dangerous', 5.0, (g) => jacket(g, 0, -40, 1.1, TAN, { stripes: true, hood: false, soot: 0.6 })]];
  C.forEach(([l, w, fb, fn], i) => { const x = 460 + i * 500, c = popAt(t, 0.3 + i * 0.3), a = pb(info, w, fb, t); if (c <= 0) return; g.save(); g.translate(x, 540); g.scale(c, c); box(g, -200, -240, 400, 440, 24, CREAM); fn(g); g.restore(); pill(g, l, x, 830, a, { size: 40, bg: YEL }); });
  pill(g, 'WHERE IT FOUND ITS PLACE', 960, 160, popAt(t, 0.3), { size: 40, bg: '#c9d4f0' });
}, [1, 1.04, 0, -10]);

S('j09', 'paper', (g, t, info) => {
  line(g, [[300, 200], [300, 860], [1660, 860]], 8, INK); hand(g, 'PRICE', 220, 520, { size: 40 }); hand(g, 'TIME', 1600, 930, { size: 40 });
  const k = ease.inOut(prog(t, 0.6, 4.6)); g.strokeStyle = RED; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 40 * k; i++) { const p = i / 40; g.lineTo(320 + p * 1300, 260 + 520 * (1 - Math.exp(-p * 2.4)) + Math.sin(p * 20) * 8); } g.stroke();
  pill(g, 'WHERE IT\'S WORTH IT', 620, 200, pw(info, 'worth', 2.6, t), { size: 36, bg: YEL });
  pill(g, 'CHEAPER LATER?', 1400, 600, pw(info, 'cheaper', 4.8, t), { size: 40, bg: '#b6ecb0' });
}, [1, 1.04, 0, -10]);

// outro
S('k01', 'laundry', (g, t, info) => {
  co2Machine(g, 1200, GY(), 0.8, { t, liquid: 0.35 });
  const sh = pw(info, 'same', 2.6, t);
  toon(g, { x: 620, y: GY(), t, look: 0.5, expr: 'smile', hands: { front: sh > 0 ? [70, -360] : [150, -260], back: sh > 0 ? [-80, -360] : undefined } });
  priceTag(g, 1500, 300, '= $', 1.0 * pw(info, 'cost', 2.4, t));
  pill(g, 'WOULD YOU?', 620, 260, popAt(t, 0.3), { size: 50, bg: YEL });
}, [1, 1.05, 0, -20]);

S('k02', 'paper', (g, t) => {
  const a = popAt(t, 0.05); g.save(); g.translate(960, 520); g.scale(a, a); box(g, -420, -200, 840, 360, 60, CREAM); g.fillStyle = CREAM; g.beginPath(); g.moveTo(-200, 150); g.lineTo(-280, 290); g.lineTo(-100, 150); g.fill(); hand(g, 'TELL ME IN THE COMMENTS', 0, -10, { size: 60 }); g.restore();
}, [1, 1.05, 0, 0]);

S('k03', 'paper', (g, t, info) => {
  const a = popAt(t, 0.3); g.save(); g.translate(860, 520); g.scale(a, a); box(g, -330, -90, 660, 180, 40, RED); hand(g, 'SUBSCRIBE', 0, 12, { size: 90, color: CREAM }); g.restore();
  const b = popAt(t, 0.9); if (b > 0) { g.save(); g.translate(1360, 510); g.scale(b, b); bell(g, 0, 0, 1.4, Math.sin(t * 10) * 0.2 * clamp(2 - t)); g.restore(); }
  washer(g, 960, 980, 0.6, { t });
  pill(g, 'HOW EVERYDAY STUFF WORKS', 960, 220, pw(info, 'everyday', 2.0, t), { size: 40 });
}, [1, 1.04, 0, -10]);
