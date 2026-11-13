// Vertical Short (1080x1920): "7 Print Fails in 50 Seconds"
// Layout: header at the top, art in the middle (y 450–1230), captions at y 1330, bottom clear for app buttons.
import { E, layer, ease, prog, clamp, lerp, shade, alpha } from '/engine/core.js';
import { registerShot, INK, cam, wt, blob, flat, box, sbox, line, curve, soft, pill, hand } from '/engine/sketch-kit.js';
import { spool, printer, thermo, check, cross, arrow, gear } from '../props.js';
import { paper } from '../sets.js';
import { PART, RED, YEL, CREAM, PETG, pw, pb, popAt, rnd, block, footBlock, gappyTower, shiftTower, chip, rippleWall, stringTowers, nest, failIcon, FAILS, FK, magnifier, bigHead, bed, eleFoot, dryer, motor, sponge, bubbles, stopwatch, catBox, screwdriver } from '../fails.js';

const S = (id, fn, c = [1, 1.05, 0, 0, 0, -10]) => registerShot(id, { draw(g, t, info) { layer(g, cam(t, info.dur, ...c), 1, (g) => { paper(g); fn(g, t, info); }); } });
function header(g, key, t) {
  const f = FK[key], a = ease.out(prog(t, 0, 0.3)); g.save(); g.globalAlpha *= a;
  blob(g, 150, 250, 70, 70, YEL); hand(g, '#' + f.n, 150, 256, { size: 80 });
  hand(g, f.name, 250, 256, { size: f.name.length > 13 ? 84 : f.name.length > 10 ? 98 : 120, align: 'left', shadow: alpha(PART, 0.8) });
  g.restore();
}
// big fail title shot
function failShot(id, key, extra) { S(id, (g, t, info) => { header(g, key, t); const p = ease.outBack(prog(t, 0.05, 0.45)); g.save(); g.translate(540, 1150); g.scale(p * 2.7, p * 2.7); failIcon(g, key, 0, 0, 1, t); g.restore(); if (extra) extra(g, t, info); }); }

S('k01', (g, t, info) => {
  printer(g, 540, 1220, 1.1, { t, headX: Math.sin(t * 4), part: (g) => nest(g, 0, -190, 150, PART, lerp(0.6, 0.9, t / 2.4), t) });
  const m = ease.out(prog(t, 0.6, 1.4)); if (m > 0) magnifier(g, lerp(900, 640, m), 960, 130);
  hand(g, 'WHY DID IT', 540, 240, { size: 140, color: '#4f9bd8', shadow: INK, alpha: ease.out(prog(t, 0.1, 0.4)) });
  hand(g, 'FAIL?', 540, 400, { size: 170, color: RED, shadow: INK, alpha: ease.out(prog(t, 0.3, 0.6)) });
});

S('k02', (g, t) => {
  pill(g, '7 FAILS, FAST', 540, 280, popAt(t, 0.1), { size: 60, bg: YEL });
  FAILS.forEach((f, i) => { const r = i < 4 ? 0 : 1, c = r ? i - 4 : i, n = r ? 3 : 4, x = 540 + (c - (n - 1) / 2) * 245, y = 800 + r * 400, a = popAt(t, 0.2 + i * 0.15); if (a <= 0) return; g.save(); g.translate(x, y); g.scale(a * 0.8, a * 0.8); failIcon(g, f.key, 0, 0, 1, t); g.restore(); hand(g, '#' + f.n, x, y + 70, { size: 50, alpha: clamp(a) }); });
});

// #7 ghosting
S('k03', (g, t, info) => { header(g, 'ghost', t); rippleWall(g, 150, 600, 780, 560, PART, ease.out(prog(t, 0.6, 1.8))); pill(g, 'RIPPLES AFTER A CORNER', 540, 1222, pw(info, 'ripples', 0.4, t), { size: 40 }); });
S('k04', (g, t, info) => {
  header(g, 'ghost', t); const tb = wt(info, 'tighten', 2.8);
  printer(g, 540, 1000, 0.85, { t, shake: t < tb - 0.2 ? 1.6 : 0, headX: Math.sin(t * 8) });
  pill(g, 'PRINTER SHAKING', 540, 480, pw(info, 'shaking', 0.6, t), { size: 42, bg: '#ff8a7e' });
  pill(g, 'SLOW THE OUTER WALLS', 540, 1080, pw(info, 'slow', 1.6, t), { size: 40, bg: YEL });
  const a = pw(info, 'tighten', tb, t); if (a > 0) { g.save(); g.globalAlpha *= a; for (const px of [200, 880]) blob(g, px, 1180, 44, 44, '#8a93ab'); line(g, [[200, 1140], [880, 1140]], 14, '#3a4166'); line(g, [[200, 1220], [880, 1220]], 14, '#3a4166'); screwdriver(g, 880, 1180, -2.4 + Math.sin(t * 9) * 0.25, 0.6); g.restore(); }
});

// #6 elephant foot
S('k05', (g, t, info) => { header(g, 'foot', t); const k = ease.inOut(prog(t, 0.2, 1.4)); g.save(); g.translate(540, 1200); g.scale(2.4, 2.4); footBlock(g, 0, 0, 240, 200, PART, k); g.restore(); eleFoot(g, 920, lerp(-100, 1210, ease.in(prog(t, 0.4, 0.9))), 0.75); pill(g, 'BOTTOM BULGES OUT', 540, 1222, pw(info, 'bulges', 0.9, t), { size: 40, bg: '#ff8a7e' }); });
S('k06', (g, t, info) => {
  header(g, 'foot', t); const lift = ease.inOut(prog(t, wt(info, 'raise', 0.3), wt(info, 'raise', 0.3) + 0.8));
  bed(g, 120, 960, 1000); const ry = lerp(14, 22, lift), rx = lerp(60, 46, lift); for (let i = 0; i < 7; i++) blob(g, 200 + i * 116, 1000 - ry, rx, ry, PART);
  bigHead(g, 540, 972 - lift * 26, 1.3);
  if (lift > 0.1) { line(g, [[780, 900], [780, 790]], 9, PETG); line(g, [[758, 815], [780, 790], [802, 815]], 9, PETG); }
  pill(g, 'Z OFFSET', 540, 1180, pb(info, 'offset', 1.0, t), { size: 60, bg: YEL });
  pill(g, 'A TINY BIT HIGHER', 540, 480, pw(info, 'tiny', 1.6, t), { size: 40, bg: CREAM });
});

// #5 stringing
S('k07', (g, t, info) => { header(g, 'string', t); stringTowers(g, 540, 1200, 560, 560, PART, ease.out(prog(t, 0.2, 1.2)), t); pill(g, 'THIN HAIRS', 540, 520, pw(info, 'hairs', 0.3, t), { size: 44 }); });
S('k08', (g, t, info) => {
  header(g, 'string', t); const td = wt(info, 'dry', 2.4), sp = ease.inOut(prog(t, td - 0.2, td + 0.6));
  thermo(g, 280, 1150, 560, lerp(0.85, 0.72, ease.inOut(prog(t, 0.2, 1.2))), RED);
  pill(g, 'A LITTLE COOLER', 280, 1260, pw(info, 'lower', 0.2, t), { size: 36, bg: '#9fc8ef' });
  const a = pw(info, 'dry', td, t, 0.4); if (a > 0) { g.save(); g.globalAlpha *= a; dryer(g, 760, 1150, 0.9, '', 1, t); g.restore(); spool(g, 760, lerp(420, 980, sp), 100, PART, { shadow: false, rot: t }); pill(g, 'DRY IT', 760, 1260, a, { size: 40, bg: '#9be09a' }); }
});

// #4 under-extrusion
S('k09', (g, t, info) => { header(g, 'under', t); gappyTower(g, 540, 1220, 340, 700, PART, 0.4, ease.out(prog(t, 0.3, 1.3))); pill(g, 'THIN, GAPPY WALLS', 540, 470, pw(info, 'gappy', 0.4, t), { size: 42, bg: '#ff8a7e' }); });
function cutNozzle(g, x, y, s, clog) { g.save(); g.translate(x, y); g.scale(s, s); sbox(g, -160, -380, 320, 200, 16, '#c9a24a', 0.15); g.fillStyle = '#c9a24a'; g.beginPath(); g.moveTo(-140, -180); g.lineTo(140, -180); g.lineTo(30, 0); g.lineTo(-30, 0); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 4; g.stroke(); box(g, -40, -380, 80, 300, 10, '#f3ead8'); box(g, -30, -400, 60, 240, 10, PART); if (clog > 0) blob(g, -4, -110, 34 * clog, 30 * clog, '#4a3a2a'); g.restore(); }
S('k10', (g, t, info) => {
  header(g, 'under', t); const tc = wt(info, 'clogged', 1.9), sw = ease.inOut(prog(t, tc - 0.3, tc + 0.3));
  if (sw < 1) { g.save(); g.globalAlpha *= 1 - sw; spool(g, 540, 820, 230, PART, { rot: Math.sin(t * 18) * 0.06 }); for (let i = 0; i < 10; i++) { g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.ellipse(490 + rnd(i) * 110, 680 + rnd(i + 5) * 80, 30 + rnd(i + 9) * 26, 16, rnd(i) * 3, 0, 5.5); g.stroke(); } g.restore(); pill(g, 'TANGLED SPOOL', 540, 1180, (1 - sw) * pw(info, 'tangled', 0.6, t), { size: 42, bg: '#ff8a7e' }); }
  if (sw > 0) { g.save(); g.globalAlpha *= sw; cutNozzle(g, 540, 1130, 1.5, ease.outBack(prog(t, tc, tc + 0.4))); g.restore(); pill(g, 'PARTIAL CLOG', 540, 1222, sw, { size: 42, bg: '#ff8a7e' }); }
});

// #3 layer shift
S('k11', (g, t, info) => { header(g, 'shift', t); const ts = wt(info, 'steps', 0.9), off = ease.outBack(prog(t, ts, ts + 0.25)) * 110; if (off === 0) block(g, 540, 1220, 360, 720, PART); else shiftTower(g, 480, 1220, 360, 720, PART, off, 0.5); pill(g, 'STEPS SIDEWAYS', 540, 470, pw(info, 'sideways', 1.4, t), { size: 44, bg: '#ff8a7e' }); });
S('k12', (g, t, info) => {
  header(g, 'shift', t); const tb = wt(info, 'belts', 1.5), sw = ease.inOut(prog(t, tb - 0.3, tb));
  if (sw < 1) { g.save(); g.globalAlpha *= 1 - sw; const j = prog(t, 0.1, 0.7); motor(g, 540, 820, 1.4, j > 0 && j < 1 ? 1 - j : 0); g.restore(); const a = popAt(t, 0.2) * (1 - sw); if (a > 0) { g.save(); g.translate(540, 1160); g.scale(a, a); box(g, -150, -60, 300, 120, 30, RED); hand(g, 'SKIP!', 0, 4, { size: 70, color: CREAM }); g.restore(); } }
  if (sw > 0) { g.save(); g.globalAlpha *= sw; const vib = Math.sin(t * 60) * 18 * Math.exp(-Math.max(0, t - tb) * 2.5); for (const px of [160, 920]) blob(g, px, 860, 44, 44, '#8a93ab'); g.strokeStyle = '#3a4166'; g.lineWidth = 14; g.beginPath(); g.moveTo(160, 860); g.quadraticCurveTo(540, 860 + vib, 920, 860); g.stroke(); hand(g, 'TWANG!', 540, 720, { size: 80, color: PETG }); g.restore(); pill(g, 'CHECK THE BELTS', 540, 1080, sw, { size: 44, bg: YEL }); pill(g, 'SLOW DOWN', 540, 1200, pw(info, 'slow', 2.4, t), { size: 40, bg: CREAM }); }
});

// #2 warping
S('k13', (g, t, info) => { header(g, 'warp', t); bed(g, 80, 1000, 1000); chip(g, 540, 998, 820, 60, PART, ease.inOut(prog(t, 0.2, 1.6)) * 130); pill(g, 'CORNERS PEEL UP', 540, 1180, pw(info, 'peeling', 0.4, t), { size: 44, bg: '#ff8a7e' }); });
S('k14', (g, t, info) => {
  header(g, 'warp', t); const tb = wt(info, 'brim', 1.9), bk = ease.out(prog(t, tb - 0.1, tb + 0.6));
  bed(g, 80, 1000, 1000);
  if (t < tb - 0.2) { sponge(g, 540 + Math.sin(t * 8) * 260, 940, 1.2, Math.sin(t * 8) * 0.1); bubbles(g, 540, 920, t); pill(g, 'DISH SOAP + WATER', 540, 1180, pw(info, 'soap', 0.8, t), { size: 42, bg: '#9fc8ef' }); }
  else { box(g, 540 - 380 * bk, 978, 760 * bk, 22, 8, shade(PART, 0.25)); block(g, 540, 996, 420, 260, PART); pill(g, 'ADD A BRIM', 540, 1180, bk, { size: 46, bg: '#9be09a' }); }
});

// #1 spaghetti
S('k15', (g, t, info) => { header(g, 'spag', t); nest(g, 540, 880, 330 * Math.sqrt(clamp(0.3 + t / 2)), PART, clamp(0.4 + t / 2.5), t); pill(g, "THE BIRD'S NEST", 540, 1220, pw(info, 'nest', 0.6, t), { size: 44 }); });
S('k16', (g, t, info) => {
  header(g, 'spag', t); const tw = wt(info, 'watch', 1.7), sw = ease.inOut(prog(t, tw - 0.3, tw));
  bed(g, 120, 960, 1180);
  if (sw < 1) { g.save(); g.globalAlpha *= 1 - sw; const k = ease.in(prog(t, 0.3, 0.8)); g.save(); g.translate(620, 1180); g.rotate(k * 1.5708); block(g, -80, 0, 160, 480, PART); g.restore(); g.restore(); pill(g, 'CAME LOOSE', 540, 480, (1 - sw) * popAt(t, 0.5), { size: 44, bg: '#ff8a7e' }); }
  if (sw > 0) { g.save(); g.globalAlpha *= sw; for (let i = 0; i < 7; i++) blob(g, 200 + i * 116, 1180 - 16, 56, 16, PART); stopwatch(g, 540, 840, 170, clamp((t - tw) / 1.4)); g.restore(); pill(g, 'WATCH THE FIRST LAYER', 540, 1222, sw, { size: 40, bg: YEL }); }
});

// payoff
S('k17', (g, t, info) => {
  catBox(g, 300, 1150, 400, 240, 'CLEAN BED', '#c9a77a', 1); catBox(g, 780, 1150, 400, 240, 'DRY FILAMENT', '#9fc8ef', 1);
  const A = ['spag', 'warp', 'foot', 'shift'], B = ['string', 'under'];
  [...A, ...B].forEach((k, i) => { const inA = i < 4, k2 = ease.inOut(prog(t, 0.2 + i * 0.25, 0.8 + i * 0.25)), x0 = 140 + i * 160, y0 = 560; const tx = (inA ? 300 : 780) + ((inA ? i : i - 4) - (inA ? 1.5 : 0.5)) * 80, ty = 990; const x = lerp(x0, tx, k2), y = lerp(y0, ty, k2) - Math.sin(k2 * Math.PI) * 120; g.save(); g.translate(x, y); g.scale(0.4, 0.4); failIcon(g, k, 0, 0, 1, t); g.restore(); });
  pill(g, 'MOST FAILS COME FROM', 540, 300, popAt(t, 0.1), { size: 46, bg: YEL });
});
S('k18', (g, t, info) => {
  FAILS.forEach((f, i) => { const a = popAt(t, i * 0.06); if (a <= 0) return; const an = -2.6 + i * 0.35, x = 540 + Math.cos(an) * 380, y = 1000 + Math.sin(an) * 380; g.save(); g.translate(x, y); g.scale(a * 0.42, a * 0.42); failIcon(g, f.key, 0, 0, 1, t); g.restore(); });
  const a = pb(info, 'full', 0.3, t); if (a > 0) { g.save(); g.translate(540, 1080); g.scale(a, a); box(g, -400, -130, 800, 260, 50, RED); hand(g, 'FULL VIDEO', 0, -38, { size: 100, color: CREAM }); hand(g, 'ON MY CHANNEL', 0, 70, { size: 70, color: CREAM }); g.restore(); }
}, [1, 1.04, 0, 0, 0, 0]);
