// 02 — PETG, ABS, ASA, TPU (s018–s038)
import { E, layer, blurLayer, ease, prog, clamp, lerp, shade, alpha, mix } from '/engine/core.js';
import { registerShot, INK, GY, cam, wt, bg, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, CAST } from '/engine/sketch-kit.js';
import { FIL, spool, printer, thermo, sun, mount, bracketL, drop, check, cross, arrow, gear } from '../props.js';
import { workshop, street, car, garden, paper, stage, chapter, DESK } from '../sets.js';
import { planter, tub, carSeat, toolCase, circuitBox, mailbox, hoseHook, phoneCase, gasket, bumper, tire } from '../icons.js';

const PETG = FIL.PETG.col, ABS = FIL.ABS.col, ASA = FIL.ASA.col, TPU = FIL.TPU.col, PCX = 1310;
const pw = (info, w, fb, t, d = 0.3) => ease.out(prog(t, wt(info, w, fb) - 0.1, wt(info, w, fb) + d));

// ---------- PETG ----------
registerShot('s018', { draw(g, t, info) { chapter(g, t, info, 2, 'PETG', (g, t, a) => {
  const k = ease.outBack(prog(t, wt(info, 'water', 1.6) - 0.2, wt(info, 'water', 1.6) + 0.2)); if (k <= 0) return;
  g.save(); g.translate(1640, 860); g.scale(k, k); box(g, -55, -300, 110, 300, 30, alpha('#9fd0f0', 0.9)); box(g, -30, -350, 60, 60, 12, '#4f9bd8'); box(g, -55, -200, 110, 70, 6, '#4f9bd8'); g.restore();
}); } });

registerShot('s019', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, 0, 20);
  layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const tb = wt(info, 'bends', 1.0), bend = Math.sin(clamp((t - tb) / 1.6) * Math.PI) * (t > tb ? 1 : 0);
    box(g, 520, 240, 30, 640, 8, '#9a7a50');                    // wall post
    bracketL(g, 560, 700, 1.3, PETG, bend);
    const wx = 560 + 230 * 1.3, wy = 700 - 200 * 1.3 + 40 + bend * 70;
    line(g, [[wx - 20, wy - 30], [wx - 20, wy + 60]], 4, INK); sbox(g, wx - 80, wy + 60, 120, 110, 12, '#4a5068'); hand(g, '5kg', wx - 20, wy + 115, { size: 44, color: '#fff8ec' });
    pill(g, 'BENDS, DOESN\'T SNAP', 640, 180, pw(info, 'breaks', 1.8, t), { size: 38, bg: '#9fd0f0' });
    const tw = wt(info, 'water', 2.8); for (let i = 0; i < 4; i++) { const d = clamp((t - tw - i * 0.18) / 0.9); if (d > 0 && d < 1) drop(g, 1260 + i * 70, 300 + d * 360, 1.3); }
    if (t > tw) { sbox(g, 1180, 680, 360, 60, 14, PETG); pill(g, 'WATER? FINE', 1360, 800, pw(info, 'water', 2.8, t), { size: 38, bg: '#9fd0f0' }); }
    pill(g, 'MORE HEAT THAN PLA', 1360, 920, pw(info, 'heat', 4.2, t), { size: 38, bg: '#ffd23f' });
  });
} });

registerShot('s020', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.55, 1.6, 330, 340, -150, -150);
  layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    printer(g, PCX, DESK, 0.78, { t, headX: 0.1, part: (g, x, y) => {
      box(g, x - 120, y - 170, 50, 170, 8, PETG); box(g, x + 70, y - 170, 50, 170, 8, PETG);
      for (let i = 0; i < 6; i++) { const yy = y - 150 + i * 24, sag = 16 + i * 4; g.strokeStyle = alpha(PETG, 0.9); g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - 70, yy); g.quadraticCurveTo(x, yy + sag, x + 70, yy + 4); g.stroke(); }
    } });
    const ck = ease.outBack(prog(t, wt(info, 'cheese', 1.0) - 0.1, wt(info, 'cheese', 1.0) + 0.3));
    if (ck > 0) { g.save(); g.translate(1000, 360); g.scale(ck, ck); g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(-90, 40); g.lineTo(90, 40); g.lineTo(90, -30); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); flat(g, 40, 10, 12, 9, '#e8b830'); flat(g, 70, -8, 8, 6, '#e8b830'); g.restore(); }
    pill(g, 'STRINGING', 1000, 470, ck, { size: 36, bg: '#ffd23f' });
  });
} });

registerShot('s021', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, 0, 10);
  layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const tt = wt(info, 'tear', 2.7), pull = ease.inOut(prog(t, tt - 0.9, tt + 0.4)), tore = t > tt;
    sbox(g, 260, 640, 1400, 90, 20, '#3a4166', 0.1); box(g, 280, 630, 1360, 26, 10, '#c9a24a'); // bed + textured surface
    hand(g, 'print bed', 460, 790, { size: 46, color: '#5a6390' });
    const lift = tore ? 60 + (t - tt) * 30 : pull * 20, rot = tore ? -0.12 : -pull * 0.05;
    g.save(); g.translate(960, 630 - lift); g.rotate(rot);
    if (tore) { g.fillStyle = '#c9a24a'; g.beginPath(); g.moveTo(-170, 0); g.lineTo(170, 0); g.lineTo(160, 22); g.lineTo(90, 14); g.lineTo(20, 26); g.lineTo(-60, 12); g.lineTo(-160, 24); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }
    sbox(g, -170, -180, 340, 180, 20, PETG); g.restore();
    if (tore) { g.fillStyle = '#5a6390'; g.beginPath(); g.moveTo(790, 630); g.lineTo(1130, 630); g.lineTo(1120, 650); g.lineTo(1050, 644); g.lineTo(980, 656); g.lineTo(900, 642); g.lineTo(800, 652); g.closePath(); g.fill(); }
    // two hands prying
    for (const s of [-1, 1]) { const hx = 960 + s * 190, hy = 520 - lift; curve(g, [hx + s * 300, hy + 500], [hx + s * 160, hy + 260], [hx, hy], 56, CAST.you.shirt); blob(g, hx, hy, 34, 34, CAST.you.skin); }
    pill(g, 'STICKS TOO WELL', 960, 180, pw(info, 'sticks', 0.6, t), { size: 42, bg: '#ff8a7e' });
    if (tore) pill(g, 'RIPPED THE SURFACE', 960, 280, ease.out(prog(t, tt, tt + 0.3)), { size: 38, bg: '#ff8a7e' });
  });
} });

function usesRow(g, t, info, items, col, y = 560) {
  const n = items.length, gap = Math.min(420, 1560 / n);
  items.forEach(([label, fn, word], i) => {
    const x = E.W / 2 + (i - (n - 1) / 2) * gap, t0 = wt(info, word, 0.3 + i * 0.6) - 0.1, k = ease.outBack(prog(t, t0, t0 + 0.4));
    if (k <= 0) return;
    g.save(); g.translate(x, y); g.scale(k, k); g.rotate(Math.sin(i * 2.1) * 0.03); box(g, -gap * 0.42, -360, gap * 0.84, 380, 24, '#fff8ec'); fn(g, 0, -40, 1, col, t - t0); g.restore();
    pill(g, label, x, y + 80, k, { size: 36, bg: '#ffd23f' });
  });
}
registerShot('s022', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.04); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => usesRow(g, t, info, [
    ['BRACKETS', (g, x, y, s, col) => bracketL(g, x - 90, y, 0.95, col), 'brackets'],
    ['PLANTERS', planter, 'planters'],
    ['CONTAINERS', tub, 'containers'],
    ['KNOCKED AROUND', (g, x, y, s, col, lt) => { const b = Math.max(0, lt - 0.6), hop = Math.abs(Math.sin(b * 6)) * Math.exp(-b * 2) * 90; g.save(); g.translate(x, y - hop); g.rotate(Math.sin(b * 6) * Math.exp(-b * 2) * 0.4); tub(g, 0, 0, 0.8, col); g.restore(); }, 'knocked'],
  ], PETG));
} });

// ---------- ABS ----------
function brick(g, x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); sbox(g, -150, -120, 300, 120, 10, col); for (let i = 0; i < 4; i++) { box(g, -130 + i * 70, -150, 50, 34, 8, shade(col, 0.05)); } g.restore(); }
registerShot('s023', { draw(g, t, info) { chapter(g, t, info, 3, 'ABS', (g, t, a) => { const k = ease.outBack(prog(t, wt(info, 'LEGO', 1.6) - 0.2, wt(info, 'LEGO', 1.6) + 0.2)); if (k > 0) { g.save(); g.translate(1600, 900); g.scale(k, k); brick(g, 0, 0, 0.9, '#ff5a4e'); g.restore(); } }); } });

registerShot('s024', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, 0, 20); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const t1 = wt(info, 'twelve', 3.0), tC = wt(info, 'degrees', 4.4), fill = lerp(0.15, 0.85, ease.inOut(prog(t, 0.3, t1 + 0.4)));
    thermo(g, 560, 900, 680, fill, '#ff5a4e', [[0.6, '140°F', 0.35], [0.85, '212°F', ease.out(prog(t, t1 - 0.1, t1 + 0.3))], [0.77, '100°C', ease.out(prog(t, tC - 0.2, tC + 0.2))]]);
    hand(g, 'PLA gave up here', 650 + 220, 900 - 20 - 0.6 * 630 + 50, { size: 34, align: 'left', color: '#5a6390', alpha: ease.out(prog(t, t1 + 0.4, t1 + 0.8)) });
    g.save(); g.translate(1350, 820); sbox(g, -150, -300, 300, 300, 30, ABS); g.restore(); check(g, 1350, 420, 1.3, ease.outBack(prog(t, t1 + 0.3, t1 + 0.7)));
    pill(g, 'TOUGH', 1350, 900, pw(info, 'tough', 0.3, t), { size: 40, bg: '#ffb07a' });
  });
} });

registerShot('s025', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.45, 1.5, 300, 310, -140, -150);
  layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    printer(g, PCX, DESK, 0.78, { t, headX: -0.8, part: (g, x, y) => sbox(g, x - 120, y - 70, 240, 70, 8, ABS) });
    for (let i = 0; i < 4; i++) { const a = (t * 0.8 + i * 0.25) % 1; g.save(); g.globalAlpha *= Math.sin(a * Math.PI); curve(g, [1100 + i * 80, 560 - a * 120], [1150 + i * 80, 520 - a * 120], [1120 + i * 80, 480 - a * 120], 5, '#4f9bd8'); g.restore(); }
    pill(g, 'COOLING…', 1310, 300, ease.out(prog(t, 0.2, 0.5)), { size: 40, bg: '#9fd0f0' });
  });
} });

registerShot('s026', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.06); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const curl = ease.inOut(prog(t, wt(info, 'corners', 0.6) - 0.2, wt(info, 'corners', 0.6) + 0.8));
    sbox(g, 260, 700, 1400, 70, 18, '#3a4166', 0.1);
    const L = 460, R = 1460, Y = 700, up = 120 * curl;
    g.fillStyle = ABS; g.beginPath(); g.moveTo(L, Y - up); g.quadraticCurveTo(L + 120, Y, L + 260, Y); g.lineTo(R - 260, Y); g.quadraticCurveTo(R - 120, Y, R, Y - up); g.lineTo(R - 10, Y - up - 70); g.quadraticCurveTo(R - 140, Y - 70, R - 260, Y - 70); g.lineTo(L + 260, Y - 70); g.quadraticCurveTo(L + 140, Y - 70, L + 10, Y - up - 70); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    if (curl > 0.3) { arrow(g, L + 20, Y - 40, L - 20, Y - up - 140, 1, '#ff5a4e', 7); arrow(g, R - 20, Y - 40, R + 20, Y - up - 140, 1, '#ff5a4e', 7); }
    pill(g, 'SHRINKS & WARPS', 960, 250, pw(info, 'shrinks', 0.2, t), { size: 44, bg: '#ff8a7e' });
  });
} });

registerShot('s027', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.1, 1.15, 120, 160, -60, -70);
  layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    const te = wt(info, 'enclosure', 2.4), tv = wt(info, 'ventilation', 3.4), enc = ease.out(prog(t, te - 0.3, te + 0.2));
    printer(g, PCX, DESK, 0.78, { t, part: (g, x, y) => sbox(g, x - 100, y - 90, 200, 90, 8, ABS) });
    for (let i = 0; i < 5; i++) { const a = (t * 0.5 + i * 0.2) % 1, x = PCX - 60 + i * 30 + Math.sin(a * 6 + i) * 30, y = DESK - 380 - a * 260; const vent = t > tv ? clamp((t - tv) * 1.2) : 0; flat(g, lerp(x, 1600, vent * a), lerp(y, 260, vent * a), 26 + a * 30, 22 + a * 24, alpha('#8a93ab', 0.5 * (1 - a))); }
    if (enc > 0) { const ey = lerp(-400, DESK - 420, enc); g.save(); g.globalAlpha *= 0.9; g.strokeStyle = INK; g.lineWidth = 4; g.setLineDash([16, 10]); g.strokeRect(PCX - 230, ey, 460, 420 + (DESK - 420 - ey) * 0); g.restore(); box(g, PCX - 60, ey - 26, 120, 30, 10, '#4a5068'); }
    pill(g, 'FUMES', PCX - 260, 260, pw(info, 'fumes', 0.4, t), { size: 40, bg: '#d8dbe6' });
    pill(g, 'ENCLOSURE', PCX, 180, ease.out(prog(t, te, te + 0.3)), { size: 38, bg: '#ffd23f' });
    if (t > tv) { arrow(g, PCX + 240, 300, 1580, 260, ease.inOut(prog(t, tv, tv + 0.6)), '#4f9bd8', 8); pill(g, 'VENTILATION', 1600, 420, ease.out(prog(t, tv, tv + 0.3)), { size: 36, bg: '#9fd0f0' }); }
  });
} });

registerShot('s028', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.04); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => usesRow(g, t, info, [['CAR INTERIOR', carSeat, 'car'], ['TOOL HOUSINGS', toolCase, 'tool'], ['ELECTRONICS CASES', circuitBox, 'electronics']], ABS));
} });

// ---------- ASA ----------
registerShot('s029', { draw(g, t, info) { chapter(g, t, info, 4, 'ASA', (g, t, a) => { const k = ease.outBack(prog(t, wt(info, 'outdoors', 1.9) - 0.3, wt(info, 'outdoors', 1.9))); if (k > 0) { g.save(); g.translate(1650, 860); g.scale(k, k); sun(g, 0, 0, 80, t); g.restore(); } }); } });

registerShot('s030', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    spool(g, 600, 480, 180, ABS, { label: 'ABS', labelGap: 70 }); spool(g, 1320, 480, 180, ASA, { label: 'ASA', labelGap: 70 });
    hand(g, '=', 960, 480, { size: 200, alpha: ease.out(prog(t, 0.2, 0.5)) });
    const k = ease.out(prog(t, wt(info, 'warps', 0.3), wt(info, 'warps', 0.3) + 0.3));
    pill(g, 'WARPS', 820, 860, k, { size: 36, bg: '#ff8a7e' }); pill(g, 'SMELLS', 1100, 860, pw(info, 'smells', 0.8, t), { size: 36, bg: '#d8dbe6' });
  });
} });

registerShot('s031', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, 0, 20); layer(g, c, 0.7, garden);
  layer(g, c, 1, (g) => {
    const tf = wt(info, 'fade', 2.4), age = ease.inOut(prog(t, 0.4, tf + 0.4)), gy = 900;
    for (let i = 0; i < 5; i++) { const a = ((t * 0.7 + i * 0.2) % 1); line(g, [[1650 - 100 * i * 0.2 - 400 * a, 190 + 500 * a], [1620 - 400 * a - 100 * i * 0.2, 230 + 500 * a]], 6, alpha('#ffb020', 0.6 * (1 - a))); }
    const abs = mix(ABS, '#e8dcc8', age * 0.75);
    sbox(g, 420, gy - 320, 380, 320, 30, abs);
    if (age > 0.6) { const k = (age - 0.6) / 0.4; line(g, [[480, gy - 260], [540, gy - 200 * k - 40], [600, gy - 230 * k]], 4, INK); line(g, [[700, gy - 120], [740, gy - 180 * k], [760, gy - 220 * k]], 4, INK); }
    sbox(g, 1120, gy - 320, 380, 320, 30, ASA);
    pill(g, 'ABS', 610, gy + 60, 1, { size: 40, bg: '#ffb07a' }); pill(g, 'ASA', 1310, gy + 60, 1, { size: 40, bg: '#ffd23f' });
    pill(g, 'FADES & CRACKS', 610, 440, ease.out(prog(t, tf, tf + 0.3)), { size: 34, bg: '#ff8a7e' });
    check(g, 1310, 460, 1.3, ease.outBack(prog(t, tf + 0.2, tf + 0.5)));
  });
} });

registerShot('s032', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, -20, 30); layer(g, c, 0.7, garden);
  layer(g, c, 1, (g) => {
    const p = (w, fb) => ease.outBack(prog(t, wt(info, w, fb) - 0.1, wt(info, w, fb) + 0.3));
    let k = p('garden', 1.0); if (k > 0) { g.save(); g.translate(330, 600); g.scale(k, k); hoseHook(g, 0, 260, 1, ASA); g.restore(); pill(g, 'GARDEN FIXTURES', 330, 960, k, { size: 34, bg: '#ffd23f' }); }
    k = p('mailbox', 2.0); if (k > 0) { g.save(); g.translate(850, 860); g.scale(k, k); mailbox(g, 0, 0, 1.2, ASA); g.restore(); pill(g, 'MAILBOX PARTS', 850, 960, k, { size: 34, bg: '#ffd23f' }); }
    k = p('car', 3.0); if (k > 0) { g.save(); g.translate(1500, 880); g.scale(k * 0.85, k * 0.85); car(g, 0, 0, 1, '#ff5a4e'); box(g, -380, -120, 760, 22, 8, ASA); g.restore(); pill(g, 'CAR TRIM', 1500, 960, k, { size: 34, bg: '#ffd23f' }); }
  });
} });

// ---------- TPU ----------
registerShot('s033', { draw(g, t, info) { chapter(g, t, info, 5, 'TPU'); } });

registerShot('s034', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const ts = wt(info, 'squish', 0.4), tr = wt(info, 'stretch', 1.2), tb = wt(info, 'springs', 2.0);
    const sq = ease.inOut(prog(t, ts - 0.1, ts + 0.3)) * (1 - ease.inOut(prog(t, tr - 0.2, tr))), st = ease.inOut(prog(t, tr - 0.1, tr + 0.3)) * (1 - ease.outBack(prog(t, tb - 0.1, tb + 0.4)));
    const sx = 1 + sq * 0.3 + st * 0.7, sy = 1 - sq * 0.45 - st * 0.25, cx = 960, by = 800, w = 360 * sx, h = 300 * sy;
    sbox(g, cx - w / 2, by - h, w, h, 60, TPU);
    for (const s of [-1, 1]) { const hx = cx + s * (w / 2 + 30), hy = by - h / 2 - (sq > 0.1 ? h * 0.6 * sq * 0 : 0); const top = sq > 0.05; const px = top ? cx + s * 90 : hx, py = top ? by - h - 34 : hy; curve(g, [px + s * 300, py - 300], [px + s * 160, py - 120], [px, py], 56, CAST.you.shirt); blob(g, px, py, 38, 38, CAST.you.skin); }
    pill(g, 'SQUISH', 600, 240, ease.out(prog(t, ts, ts + 0.3)), { size: 40, bg: '#d4b8f0' }); pill(g, 'STRETCH', 960, 180, ease.out(prog(t, tr, tr + 0.3)), { size: 40, bg: '#d4b8f0' }); pill(g, 'SPRINGS BACK', 1320, 240, ease.out(prog(t, tb, tb + 0.3)), { size: 40, bg: '#9fe0a8' });
  });
} });

registerShot('s035', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.3, 1.34, 250, 260, -110, -110); layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    const p = printer(g, PCX, DESK, 0.78, { t, slow: true, filament: TPU, part: (g, x, y) => sbox(g, x - 90, y - 50, 180, 50, 14, TPU) });
    // snail riding on top
    const sx = PCX - 120 + t * 30, sy = DESK - 470 * 0.78;
    blob(g, sx, sy - 10, 70, 22, '#c9a24a'); blob(g, sx - 10, sy - 50, 44, 44, '#d49a5a'); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(sx - 10, sy - 50, 22, 0, 5); g.stroke(); line(g, [[sx + 50, sy - 20], [sx + 70, sy - 70]], 4, INK); line(g, [[sx + 60, sy - 20], [sx + 90, sy - 60]], 4, INK);
    pill(g, 'PRINT IT SLOWLY', PCX, 260, pw(info, 'slowly', 0.6, t), { size: 40, bg: '#d4b8f0' });
  });
} });

registerShot('s036', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.06, -20, 20); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const tb = wt(info, 'buckles', 1.2), buck = ease.inOut(prog(t, tb - 0.1, tb + 0.5));
    // extruder gears push the strand into a tube that runs to the nozzle
    gear(g, 360, 470, 70, '#8a93ab', t * 3); gear(g, 360, 650, 70, '#8a93ab', -t * 3);
    g.strokeStyle = alpha('#4a5068', 0.5); g.lineWidth = 60; g.lineCap = 'round'; g.beginPath(); g.moveTo(460, 560); g.lineTo(1400, 560); g.stroke(); g.strokeStyle = INK; g.lineWidth = 3;
    nozzleAt(g, 1480, 560);
    // strand: straight until it buckles in the middle
    g.strokeStyle = TPU; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(120, 560);
    for (let x = 120; x <= 1380; x += 10) { const m = x > 700 && x < 1100 ? Math.sin((x - 700) / 400 * Math.PI) : 0, y = 560 + Math.sin(x / 38) * 26 * buck * m; g.lineTo(x, y); } g.stroke();
    pill(g, 'SOFT STRAND BUCKLES', 900, 300, ease.out(prog(t, tb, tb + 0.3)), { size: 42, bg: '#ff8a7e' });
    hand(g, 'feed tube', 900, 680, { size: 44, color: '#5a6390' }); hand(g, 'nozzle', 1480, 760, { size: 44, color: '#5a6390' });
  });
} });
function nozzleAt(g, x, y) { sbox(g, x - 70, y - 80, 140, 120, 12, '#c9a24a'); g.fillStyle = '#c9a24a'; g.beginPath(); g.moveTo(x - 40, y + 40); g.lineTo(x + 40, y + 40); g.lineTo(x + 10, y + 100); g.lineTo(x - 10, y + 100); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); }

registerShot('s037', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, 0, 20); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const push = ease.inOut(prog(t, 0.4, 1.6)), fold = ease.inOut(prog(t, 1.3, 2.2));
    // straw on the right
    g.save(); g.translate(1160, 600); box(g, 0, -26, 600, 52, 20, '#fff8ec'); for (let i = 0; i < 6; i++) line(g, [[40 + i * 100, -24], [90 + i * 100, 24]], 10, '#ff5a4e'); g.restore();
    // noodle from the hand into the straw mouth, folding up
    const hx = 700 + push * 300, mouth = 1160;
    g.strokeStyle = '#f2d680'; g.lineWidth = 22; g.lineCap = 'round'; g.beginPath(); g.moveTo(hx, 600);
    for (let x = hx; x <= mouth; x += 8) { const k = (x - hx) / Math.max(1, mouth - hx), y = 600 + Math.sin(k * Math.PI * 3) * 70 * fold * Math.sin(k * Math.PI); g.lineTo(x, y); } g.stroke();
    toon(g, { x: 470 + push * 300, y: GY() + 40, t, look: 0.6, expr: fold > 0.5 ? 'o' : 'smile', hands: { front: [hx - 470 - push * 300 - 10, 600 - GY() - 40] } });
    pill(g, 'WET NOODLE', 900, 220, ease.out(prog(t, wt(info, 'noodle', 1.4) - 0.1, wt(info, 'noodle', 1.4) + 0.3)), { size: 40, bg: '#f2d680' });
    pill(g, 'STRAW', 1460, 480, ease.out(prog(t, wt(info, 'straw', 2.0) - 0.1, wt(info, 'straw', 2.0) + 0.3)), { size: 36, bg: '#fff8ec' });
  });
} });

registerShot('s038', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.04); layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => usesRow(g, t, info, [
    ['PHONE CASES', phoneCase, 'phone'], ['GASKETS', gasket, 'gaskets'], ['BUMPERS', bumper, 'bumpers'],
    ['TIRES', (g, x, y, s, col, lt) => { const hop = Math.abs(Math.sin(lt * 5)) * 80 * Math.exp(-lt * 0.6); tire(g, x, y - hop, 1, col); }, 'tires'],
  ], TPU));
} });
