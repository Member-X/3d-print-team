// Vertical Short (1080x1920): "Which Filament Should You Use?"
// Layout: header/tags at the top, art in the middle (y 450–1230), captions at y 1330, bottom kept clear for app buttons.
import { E, layer, ease, prog, clamp, lerp, shade, alpha, mix } from '/engine/core.js';
import { registerShot, INK, cam, wt, bg, blob, flat, box, sbox, line, curve, soft, pill, hand, CAST, drone } from '/engine/sketch-kit.js';
import { FIL, ORDER, spool, printer, thermo, sun, heatWaves, mount, bracketL, drop, check, cross, arrow, gear, nozzle, bubble } from '../props.js';
import { dragon } from '../icons.js';

const pw = (info, w, fb, t, d = 0.3) => ease.out(prog(t, wt(info, w, fb) - 0.1, wt(info, w, fb) + d));
const NYD = shade(FIL.NYLON.col, -0.12);
const colOf = (k) => (k === 'NYLON' ? NYD : FIL[k].col);
const nameOf = (k) => (k === 'CF' ? 'CARBON FIBER' : FIL[k].name);

function paper(g) {
  bg(g, '#f3ead8'); g.strokeStyle = 'rgba(79,155,216,.13)'; g.lineWidth = 2;
  for (let y = 60; y < E.H; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(E.W, y); g.stroke(); }
  g.strokeStyle = 'rgba(255,90,78,.25)'; g.beginPath(); g.moveTo(90, 0); g.lineTo(90, E.H); g.stroke();
}
// small filament badge at the top of each content shot
function badge(g, k, t) { spool(g, 190, 230, 70, colOf(k), { rot: t, shadow: false }); hand(g, nameOf(k), 290, 236, { size: k === 'CF' ? 80 : 110, align: 'left', shadow: alpha(colOf(k), 0.7) }); }
// filament title card
function card(g, t, k, n, sub) {
  paper(g);
  const p = ease.outBack(prog(t, 0, 0.35));
  g.save(); g.translate(540, 720); g.scale(p, p); spool(g, 0, 0, 260, colOf(k), { rot: t * 1.5 }); g.restore();
  blob(g, 860, 380, 64, 64, '#ffd23f'); hand(g, String(n), 860, 386, { size: 90, alpha: p });
  hand(g, nameOf(k), 540, 1100, { size: k === 'CF' ? 120 : 200, shadow: alpha(colOf(k), 0.8), alpha: ease.out(prog(t, 0.1, 0.4)) });
  if (sub) pill(g, sub, 540, 1230, ease.out(prog(t, 0.35, 0.7)), { size: 46, bg: '#fff8ec' });
}
function desk(g, t) { bg(g, '#b9d3e8'); box(g, -E.W, 1250, E.W * 3, E.H, 0, '#c9a77a'); sbox(g, 60, 1100, 960, 40, 10, '#c98b4f', 0.15); box(g, 110, 1140, 30, 110, 6, '#8a5a34'); box(g, 940, 1140, 30, 110, 6, '#8a5a34'); ORDER.slice(0, 5).forEach((k, i) => spool(g, 260 + i * 140, 340, 50, FIL[k].col, { shadow: false })); box(g, 180, 400, 720, 20, 6, '#9a7a50'); }
const PY = 1100; // printer base on the desk

registerShot('k01', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.05), 1, (g) => {
    paper(g);
    ORDER.forEach((k, i) => { const k2 = ease.outBack(prog(t, i * 0.12, 0.4 + i * 0.12)); const y = lerp(-300, 1180 - i * 95, k2); spool(g, 540 + Math.sin(i * 1.7) * 60, y, 110, FIL[k].col, { rot: i + t, shadow: i === 0 }); });
    hand(g, 'WHICH', 540, 220, { size: 170, color: '#ff8a3d', shadow: INK, alpha: ease.out(prog(t, 0.6, 0.9)) });
    hand(g, 'FILAMENT?', 540, 380, { size: 170, color: '#4f9bd8', shadow: INK, alpha: ease.out(prog(t, 0.8, 1.1)) });
  });
} });
registerShot('k02', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.06), 1, (g) => {
    paper(g); sun(g, 820, 320, 90, t);
    const d = ease.inOut(prog(t, 0.1, 1.2)); mount(g, 540, 1150, 1.6, FIL.PLA.col, d); heatWaves(g, 540, 820, 400, t, 0.8);
    cross(g, 540, 850, 260, prog(t, wt(info, 'ruin', 1.3), wt(info, 'ruin', 1.3) + 0.4));
    pill(g, 'RUINED PRINT', 540, 1230, pw(info, 'ruin', 1.3, t), { size: 50, bg: '#ff8a7e' });
  });
} });
registerShot('k03', { draw(g, t, info) {
  paper(g);
  ORDER.forEach((k, i) => { const r = i < 4 ? 0 : 1, c = i < 4 ? i : i - 4, n = r ? 3 : 4, x = 540 + (c - (n - 1) / 2) * 230, y = 560 + r * 420, k2 = ease.outBack(prog(t, i * 0.12, 0.35 + i * 0.12)); g.save(); g.translate(x, y); g.scale(k2, k2); spool(g, 0, 0, 95, FIL[k].col, { rot: t * 2 + i, label: k === 'CF' ? 'CF' : FIL[k].name, labelGap: 140, labelSize: 34 }); g.restore(); });
  pill(g, '7 FILAMENTS, FAST', 540, 300, ease.out(prog(t, 0.2, 0.5)), { size: 56, bg: '#ffd23f' });
} });

// PLA
registerShot('k04', { draw(g, t, info) { card(g, t, 'PLA', 1, 'THE EASY ONE'); } });
registerShot('k05', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.04), 1, (g) => {
    paper(g); badge(g, 'PLA', t);
    const tF = wt(info, 'Fahrenheit', 1.8), tC = wt(info, 'sixty', 3.0), fill = lerp(0.15, 0.6, ease.inOut(prog(t, 0.3, tF + 0.3)));
    thermo(g, 300, 1220, 760, fill, '#ff5a4e', [[0.6, '140°F', ease.out(prog(t, tF - 0.1, tF + 0.3))], [0.5, '60°C', ease.out(prog(t, tC - 0.1, tC + 0.3))]]);
    const s2 = ease.inOut(prog(t, tF, tF + 1.6)); g.save(); g.translate(780, 1180); g.scale(1 + s2 * 0.25, 1 - s2 * 0.35); sbox(g, -130, -260, 260, 260, 30 + s2 * 80, FIL.PLA.col); g.restore();
    pill(g, 'GOES SOFT', 780, 820 + s2 * 90, ease.out(prog(t, tF + 0.3, tF + 0.6)), { size: 44, bg: '#9fe0a8' });
  });
} });
function carV(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); flat(g, 0, 10, 380, 24, 'rgba(15,20,45,.2)'); sbox(g, -380, -200, 760, 160, 50, col, 0.12); g.fillStyle = shade(col, 0.05); g.beginPath(); g.moveTo(-220, -195); g.lineTo(-140, -330); g.lineTo(180, -330); g.lineTo(270, -195); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.fillStyle = '#cfe8f6'; g.beginPath(); g.moveTo(-190, -205); g.lineTo(-130, -310); g.lineTo(10, -310); g.lineTo(10, -205); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(40, -205); g.lineTo(40, -310); g.lineTo(165, -310); g.lineTo(235, -205); g.closePath(); g.fill(); g.stroke(); for (const wx of [-230, 230]) { blob(g, wx, -40, 64, 64, '#262b40'); blob(g, wx, -40, 28, 28, '#8a93ab'); } g.restore(); }
registerShot('k06', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.06), 1, (g) => {
    bg(g, '#9fd0f0'); sun(g, 800, 330, 100, t); soft(g, 800, 330, 420, '#ffd23f', 0.3);
    box(g, -E.W, 1200, E.W * 3, E.H, 0, '#8a8f9e'); line(g, [[-E.W, 1300], [E.W * 2, 1300]], 10, '#fff8ec');
    carV(g, 540, 1200, 1.2, '#4f9bd8'); heatWaves(g, 540, 760, 520, t, 0.9);
    pill(g, 'HOT CAR = WRECKED', 540, 560, pw(info, 'wreck', 1.2, t), { size: 50, bg: '#ff8a7e' });
  });
} });

// PETG
registerShot('k07', { draw(g, t, info) {
  card(g, t, 'PETG', 2, 'TOUGHER');
  const tw = wt(info, 'water', 1.8); for (let i = 0; i < 5; i++) { const d = clamp((t - tw - i * 0.12) / 0.8); if (d > 0 && d < 1) drop(g, 340 + i * 100, 380 + d * 200 - Math.sin(d * Math.PI) * 60, 1.4); }
  pill(g, "WATER? DOESN'T CARE", 540, 1230, pw(info, 'water', 1.8, t), { size: 46, bg: '#9fd0f0' });
} });
registerShot('k08', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.05), 1, (g) => {
    paper(g); badge(g, 'PETG', t);
    sbox(g, 160, 1150, 760, 60, 14, '#3a4166'); box(g, 260, 700, 120, 450, 12, FIL.PETG.col); box(g, 700, 700, 120, 450, 12, FIL.PETG.col);
    for (let i = 0; i < 9; i++) { const y = 740 + i * 44, sag = 30 + i * 6; g.strokeStyle = alpha(FIL.PETG.col, 0.95); g.lineWidth = 3; g.beginPath(); g.moveTo(380, y); g.quadraticCurveTo(540, y + sag, 700, y + 6); g.stroke(); }
    const ck = ease.outBack(prog(t, wt(info, 'cheese', 1.0) - 0.1, wt(info, 'cheese', 1.0) + 0.3));
    if (ck > 0) { g.save(); g.translate(540, 560); g.scale(ck * 1.4, ck * 1.4); g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(-90, 40); g.lineTo(90, 40); g.lineTo(90, -30); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); flat(g, 40, 10, 12, 9, '#e8b830'); g.restore(); }
    pill(g, 'STRINGS LIKE CHEESE', 540, 1240, ck, { size: 46, bg: '#ffd23f' });
  });
} });

// ABS
registerShot('k09', { draw(g, t, info) { card(g, t, 'ABS', 3, 'HANDLES REAL HEAT'); const k = ease.outBack(prog(t, 0.5, 0.9)); if (k > 0) { g.save(); g.translate(230, 400); g.scale(k, k); sun(g, 0, 0, 60, t); g.restore(); check(g, 300, 470, 1.0, k); } } });
registerShot('k10', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.06), 1, (g) => {
    paper(g); badge(g, 'ABS', t);
    const curl = ease.inOut(prog(t, wt(info, 'corners', 0.6) - 0.2, wt(info, 'corners', 0.6) + 0.7));
    sbox(g, 90, 960, 900, 60, 14, '#3a4166', 0.1);
    const L = 190, R = 890, Y = 960, up = 150 * curl;
    g.fillStyle = FIL.ABS.col; g.beginPath(); g.moveTo(L, Y - up); g.quadraticCurveTo(L + 100, Y, L + 200, Y); g.lineTo(R - 200, Y); g.quadraticCurveTo(R - 100, Y, R, Y - up); g.lineTo(R - 10, Y - up - 70); g.quadraticCurveTo(R - 110, Y - 70, R - 200, Y - 70); g.lineTo(L + 200, Y - 70); g.quadraticCurveTo(L + 110, Y - 70, L + 10, Y - up - 70); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    pill(g, 'CORNERS CURL UP', 540, 640, pw(info, 'curl', 1.0, t), { size: 50, bg: '#ff8a7e' });
  });
} });
registerShot('k11', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.05), 1, (g) => {
    desk(g, t);
    const te = wt(info, 'enclosure', 2.4), enc = ease.out(prog(t, te - 0.3, te + 0.2));
    printer(g, 540, PY, 1.0, { t, part: (g, x, y) => sbox(g, x - 100, y - 90, 200, 90, 8, FIL.ABS.col) });
    for (let i = 0; i < 6; i++) { const a = (t * 0.5 + i * 0.17) % 1; flat(g, 470 + i * 30 + Math.sin(a * 6 + i) * 40, PY - 480 - a * 300, 30 + a * 34, 26 + a * 26, alpha('#8a93ab', 0.55 * (1 - a))); }
    if (enc > 0) { const ey = lerp(-500, PY - 540, enc); g.save(); g.strokeStyle = INK; g.lineWidth = 5; g.setLineDash([18, 12]); g.strokeRect(540 - 290, ey, 580, 540); g.restore(); box(g, 480, ey - 30, 120, 34, 10, '#4a5068'); }
    pill(g, 'FUMES', 540, 300, pw(info, 'fumes', 0.4, t), { size: 50, bg: '#d8dbe6' });
    pill(g, 'USE AN ENCLOSURE', 540, 1230, ease.out(prog(t, te, te + 0.3)), { size: 46, bg: '#ffd23f' });
  });
} });

// ASA
registerShot('k12', { draw(g, t, info) { card(g, t, 'ASA', 4, 'OUTDOOR ABS'); const k = ease.outBack(prog(t, wt(info, 'outdoor', 1.0) - 0.2, wt(info, 'outdoor', 1.0) + 0.2)); if (k > 0) { g.save(); g.translate(230, 400); g.scale(k, k); sun(g, 0, 0, 60, t); g.restore(); } } });
registerShot('k13', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.05), 1, (g) => {
    bg(g, '#9fd0f0'); sun(g, 820, 300, 90, t); soft(g, 820, 300, 380, '#ffd23f', 0.25);
    box(g, -E.W, 1150, E.W * 3, E.H, 0, '#7cc36d');
    const age = ease.inOut(prog(t, 0.1, 1.6)); sbox(g, 110, 760, 380, 390, 30, mix(FIL.ABS.col, '#e8dcc8', age * 0.75));
    if (age > 0.6) { line(g, [[170, 820], [240, 900], [300, 860]], 4, INK); line(g, [[380, 1040], [430, 980], [450, 930]], 4, INK); }
    sbox(g, 590, 760, 380, 390, 30, FIL.ASA.col); check(g, 780, 700, 1.3, ease.outBack(prog(t, 1.0, 1.3)));
    pill(g, 'ABS FADES', 300, 680, ease.out(prog(t, 1.0, 1.3)), { size: 40, bg: '#ff8a7e' });
    pill(g, 'BUT ASA STILL WARPS', 540, 1240, pw(info, 'warps', 1.9, t), { size: 46, bg: '#ff8a7e' });
  });
} });

// TPU
registerShot('k14', { draw(g, t, info) {
  paper(g); hand(g, 'TPU', 540, 1100, { size: 200, shadow: alpha(FIL.TPU.col, 0.8), alpha: ease.out(prog(t, 0.1, 0.4)) }); blob(g, 860, 380, 64, 64, '#ffd23f'); hand(g, '5', 860, 386, { size: 90 });
  const sq = Math.max(0, Math.sin(t * 5)) * ease.out(prog(t, 0.3, 0.6)), w = 380 * (1 + sq * 0.35), h = 320 * (1 - sq * 0.4);
  sbox(g, 540 - w / 2, 900 - h, w, h, 70, FIL.TPU.col);
  pill(g, 'RUBBER YOU CAN PRINT', 540, 1230, pw(info, 'rubber', 0.6, t), { size: 46, bg: '#d4b8f0' });
} });
registerShot('k15', { draw(g, t, info) {
  const tb = wt(info, 'buckle', 1.8);
  if (t < tb - 0.9) {
    desk(g, t); printer(g, 540, PY, 1.0, { t, slow: true, filament: FIL.TPU.col, part: (g, x, y) => sbox(g, x - 90, y - 50, 180, 50, 14, FIL.TPU.col) });
    const sx = 400 + t * 40, sy = PY - 470; blob(g, sx, sy - 10, 80, 26, '#c9a24a'); blob(g, sx - 10, sy - 56, 50, 50, '#d49a5a'); line(g, [[sx + 60, sy - 20], [sx + 80, sy - 80]], 5, INK); line(g, [[sx + 70, sy - 20], [sx + 104, sy - 70]], 5, INK);
    pill(g, 'GO SLOW', 540, 300, ease.out(prog(t, 0, 0.25)), { size: 56, bg: '#d4b8f0' });
    return;
  }
  paper(g); badge(g, 'TPU', t);
  const buck = ease.inOut(prog(t, tb - 0.1, tb + 0.5));
  gear(g, 440, 540, 60, '#8a93ab', t * 3); gear(g, 640, 540, 60, '#8a93ab', -t * 3);
  g.strokeStyle = alpha('#4a5068', 0.5); g.lineWidth = 64; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, 640); g.lineTo(540, 1080); g.stroke();
  sbox(g, 470, 1080, 140, 100, 12, '#c9a24a'); g.fillStyle = '#c9a24a'; g.beginPath(); g.moveTo(500, 1180); g.lineTo(580, 1180); g.lineTo(552, 1236); g.lineTo(528, 1236); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.strokeStyle = FIL.TPU.col; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, 420);
  for (let y = 420; y <= 1080; y += 10) { const m = y > 700 && y < 1000 ? Math.sin((y - 700) / 300 * Math.PI) : 0; g.lineTo(540 + Math.sin(y / 30) * 24 * buck * m, y); } g.stroke();
  pill(g, 'STRAND BUCKLES', 820, 860, ease.out(prog(t, tb, tb + 0.3)), { size: 40, bg: '#ff8a7e' });
} });

// Nylon
registerShot('k17', { draw(g, t, info) {
  card(g, t, 'NYLON', 6, 'CRAZY TOUGH');
  const tw = wt(info, 'water', 1.8);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + 0.3, k = clamp((t - tw + 0.4 - (i % 4) * 0.2) / 1.2); if (k <= 0 || k >= 1) continue; const r = lerp(480, 240, ease.in(k)); drop(g, 540 + Math.cos(a) * r, 720 + Math.sin(a) * r, 1.3); }
  if (t > tw) pill(g, 'PULLS WATER FROM THE AIR', 540, 1230, ease.out(prog(t, tw, tw + 0.3)), { size: 44, bg: '#9fd0f0' });
} });
registerShot('k18', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.05), 1, (g) => {
    desk(g, t);
    const k = ease.inOut(prog(t, 0, 0.6));
    sbox(g, 290, PY - 380, 500, 380, 50, '#d8dbe6'); box(g, 340, PY - 340, 400, 260, 30, '#9fd0f0');
    spool(g, 540, lerp(PY - 760, PY - 210, k), 110, NYD, { shadow: false, rot: t });
    box(g, 290, PY - 380, 500, 70, 34, '#d8dbe6'); box(g, 440, PY - 70, 200, 50, 12, '#262b40'); hand(g, 'DRYING', 540, PY - 44, { size: 36, color: '#5fe8c8' });
    pill(g, 'DRY IT FIRST', 540, 300, ease.out(prog(t, 0.2, 0.5)), { size: 56, bg: '#ffd23f' });
  });
} });

// Carbon fiber
registerShot('k19', { draw(g, t, info) { card(g, t, 'CF', 7, 'STIFF + LIGHT'); } });
registerShot('k20', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.04), 1, (g) => {
    paper(g); badge(g, 'CF', t);
    const th = wt(info, 'hardened', 2.8), wear = ease.inOut(prog(t, 0.2, th - 0.4)), swap = ease.inOut(prog(t, th - 0.4, th + 0.2));
    const nx = lerp(540, -200, swap);
    box(g, nx - 28, 560, 56, 260, 22, FIL.CF.col); nozzle(g, nx, 1100, 2.0, '#c9a24a', wear);
    for (let i = 0; i < 4; i++) { const a = ((t * 1.3 + i * 0.25) % 1); flat(g, nx + (i - 1.5) * 34, 1140 + a * 120, 6, 6, alpha('#c9a24a', 1 - a)); }
    pill(g, 'CHEWS UP BRASS', 540, 470, ease.out(prog(t, 0.3, 0.6)) * (1 - swap), { size: 50, bg: '#ff8a7e' });
    if (swap > 0) { const hx = lerp(1300, 540, swap); box(g, hx - 28, 560, 56, 260, 22, FIL.CF.col); nozzle(g, hx, 1100, 2.0, '#8a93ab', 0); check(g, hx + 190, 780, 1.4, ease.outBack(prog(t, th + 0.1, th + 0.4))); pill(g, 'USE A HARDENED ONE', 540, 470, swap, { size: 50, bg: '#9fe0a8' }); }
  });
} });

// payoff + end
const WEAK = { PLA: 'HEAT', PETG: 'STRINGS', ABS: 'WARPS', ASA: 'WARPS', TPU: 'SLOW', NYLON: 'WATER', CF: 'NOZZLE' };
registerShot('k21', { draw(g, t, info) {
  paper(g);
  const tm = wt(info, 'matter', 1.6);
  ORDER.forEach((k, i) => { const y = 380 + i * 125, a = ease.out(prog(t, i * 0.1, 0.3 + i * 0.1)); const hi = k === 'PLA' && t > tm;
    if (hi) soft(g, 300, y, 180, '#ffd23f', 0.5 * ease.out(prog(t, tm, tm + 0.4)));
    spool(g, 300, y, 52, colOf(k), { shadow: false, rot: t + i }); hand(g, nameOf(k === 'CF' ? 'CF' : k) === 'CARBON FIBER' ? 'CF' : nameOf(k), 380, y + 4, { size: 54, align: 'left', alpha: a });
    pill(g, WEAK[k], 760, y, a, { size: 32, bg: hi ? '#9fe0a8' : '#ff8a7e' }); });
  const pk = ease.outBack(prog(t, tm - 0.5, tm - 0.1));
  if (pk > 0) { g.save(); g.translate(820, 1230); g.scale(pk, pk); dragon(g, 0, 0, 0.7, FIL.PLA.col); g.restore(); }
  if (t > tm) check(g, 200, 380, 0.9, ease.outBack(prog(t, tm + 0.2, tm + 0.5)));
} });
registerShot('k22', { draw(g, t, info) {
  paper(g);
  ORDER.forEach((k, i) => { const hop = Math.abs(Math.sin(t * 3 + i * 0.6)) * 26; spool(g, 140 + i * 133, 1180 - hop, 58, FIL[k].col, { rot: t + i }); });
  hand(g, 'Full breakdown', 540, 420, { size: 110, color: '#ff8a3d', shadow: INK, alpha: ease.out(prog(t, 0, 0.3)) });
  hand(g, 'on my channel', 540, 560, { size: 110, color: '#4f9bd8', shadow: INK, alpha: ease.out(prog(t, 0.15, 0.45)) });
  const sk = ease.outBack(prog(t, 0.4, 0.8));
  if (sk > 0) { g.save(); g.translate(540, 840); g.scale(sk, sk); g.rotate(Math.sin(t * 8) * 0.12 * Math.exp(-t)); g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(-90, 60); g.quadraticCurveTo(-90, -120, 0, -130); g.quadraticCurveTo(90, -120, 90, 60); g.lineTo(115, 90); g.lineTo(-115, 90); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); blob(g, 0, 110, 26, 26, '#ffd23f'); g.restore(); }
} });
