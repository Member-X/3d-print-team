// 01 — hook, setup, PLA (s001–s017)
import { E, layer, blurLayer, ease, prog, clamp, lerp, shade, alpha, text, FONTS } from '/engine/core.js';
import { registerShot, INK, GY, cam, wt, bg, blob, flat, box, sbox, line, curve, soft, pill, hand, toon, head, CAST } from '/engine/sketch-kit.js';
import { FIL, ORDER, spool, printer, thermo, sun, heatWaves, mount, drop, check, cross, arrow, bubble } from '../props.js';
import { workshop, carInside, street, car, paper, stage, chapter, DESK, DASH } from '../sets.js';
import { dragon, vase, helmet, proto, usesGrid } from '../icons.js';

const PLA = FIL.PLA.col;
const PCX = 1310; // printer centre on the desk

registerShot('s001', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.08, 1.14, 60, 90, -30, -40);
  layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    printer(g, PCX, DESK, 0.78, { t, headX: 0.6, part: (g, x, y) => mount(g, x, y, 0.9, PLA) });
    check(g, PCX + 150, DESK - 380, 1, ease.outBack(prog(t, 0.45, 0.8)));
    toon(g, { x: 720, y: GY(), t, look: 0.7, expr: 'smile', hands: { front: [120, -330] } });
  });
} });

registerShot('s002', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, 0, 20);
  layer(g, c, 0.9, carInside);
  layer(g, c, 1, (g) => {
    const k = ease.inOut(prog(t, 0, 0.9)), my = lerp(1150, DASH + 18, k);
    mount(g, 960, my, 1.1, PLA);
    const hk = prog(t, 1.0, 1.7), hx = 1040 + hk * 500, hy = my - 60 + hk * 500;
    if (hk < 1) { curve(g, [hx, hy], [hx + 160, hy + 150], [hx + 300, hy + 520], 60, CAST.you.shirt); blob(g, hx, hy, 34, 34, CAST.you.skin); }
    pill(g, 'SUMMER AFTERNOON', 960, 180, ease.out(prog(t, 1.4, 1.8)), { size: 40 });
  });
} });

registerShot('s003', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.25, 1.35, 0, 10, 140, 160);
  layer(g, c, 0.9, carInside);
  layer(g, c, 1, (g) => {
    const d = ease.inOut(prog(t, 0.2, 1.5));
    heatWaves(g, 960, DASH - 40, 400, t, 0.8);
    mount(g, 960, DASH + 18, 1.1, PLA, d);
    const bk = ease.outBack(prog(t, wt(info, 'banana', 1.2), wt(info, 'banana', 1.2) + 0.35));
    if (bk > 0) { g.save(); g.translate(1260, 420); g.scale(bk, bk); g.rotate(0.4); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(0, 0, 90, 0.2, 2.6); g.arc(-10, -30, 80, 2.5, 0.3, true); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(); g.restore(); }
    thermo(g, 640, 640, 360, lerp(0.35, 0.9, ease.inOut(prog(t, 0, 1.8))), '#ff5a4e');
  });
} });

registerShot('s004', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.05, 1.1, 20, 40);
  layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    printer(g, PCX, DESK, 0.78, { t, headX: 0 });
    check(g, PCX, DESK - 420, 1.1, ease.outBack(prog(t, wt(info, 'printer', 0.3), wt(info, 'printer', 0.3) + 0.3)));
    // the file: a sheet of paper on the pegboard side
    const fk = ease.outBack(prog(t, wt(info, 'file', 1.1) - 0.3, wt(info, 'file', 1.1)));
    g.save(); g.translate(330, 520); g.scale(fk, fk); g.rotate(-0.06); box(g, -90, -120, 180, 240, 10, '#fff8ec');
    for (let i = 0; i < 5; i++) line(g, [[-60, -70 + i * 34], [50 - (i % 2) * 30, -70 + i * 34]], 5, '#8a93ab'); hand(g, '.STL', 0, 92, { size: 40, color: '#4f9bd8' }); g.restore();
    check(g, 410, 380, 1.1, ease.outBack(prog(t, wt(info, 'file', 1.1), wt(info, 'file', 1.1) + 0.3)));
    toon(g, { x: 760, y: GY(), t, look: 0.2, expr: 'flat', hands: { front: [50, -450] } });
    for (let i = 0; i < 3; i++) { const a = prog(t, 0.3 + i * 0.25, 1.6 + i * 0.25); if (a > 0 && a < 1) hand(g, '?', 820 + i * 50, 380 - a * 80, { size: 70, alpha: 1 - a }); }
  });
} });

registerShot('s005', { draw(g, t, info) {
  blurLayer(g, 9, (g) => layer(g, { z: 1.25, x: -120, y: -60 }, 1, workshop));
  layer(g, cam(t, info.dur, 1, 1.05), 1, (g) => {
    const cx = 760, cy = 520, R = 280;
    sbox(g, cx - 360, cy + R * 0.85, 720, 500, 200, CAST.you.shirt, 0.1);
    head(g, cx, cy, R, CAST.you, { look: 0.25, expr: 'flat', t });
    const d = prog(t, 0.2, 1.4); drop(g, cx + R * 0.8, cy - R * 0.45 + d * 50, 1.6, '#8fe8ff');
    const sk = ease.outBack(prog(t, 0.3, 0.7));
    g.save(); g.translate(1420, 560); g.scale(sk, sk); spool(g, 0, 0, 170, '#c7c7d1', { rot: Math.sin(t * 2) * 0.2 }); g.restore();
    hand(g, '?', 1420, 300, { size: 180 * sk, color: '#ff5a4e' });
    pill(g, 'WRONG PLASTIC', 1420, 820, ease.out(prog(t, wt(info, 'plastic', 1.2) - 0.1, wt(info, 'plastic', 1.2) + 0.3)), { size: 40, bg: '#ff8a7e' });
  });
} });

registerShot('s006', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.06, -20, 20);
  layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    spool(g, 420, 560, 180, PLA, { rot: t * 1.2 });
    const p = printer(g, 1330, 900, 1.0, { t, headX: Math.sin(t * 3) * 0.7 });
    // strand from spool to printer, with moving dashes
    g.save(); g.setLineDash([24, 18]); g.lineDashOffset = -t * 90; curve(g, [420, 400], [900, 140], [p.headX, p.headY - 70], 9, PLA); g.restore();
    pill(g, 'EVERY FILAMENT GIVES SOMETHING UP', 960, 140, ease.out(prog(t, wt(info, 'gives', 3.2) - 0.1, wt(info, 'gives', 3.2) + 0.3)), { size: 40 });
  });
} });

function scale(g, t, left, right, tilt) {
  const cx = E.W / 2, by = 900, a = tilt * ease.outBack(prog(t, 0.2, 0.9)) * 0.22;
  box(g, cx - 120, by - 30, 240, 30, 10, '#4a5068'); box(g, cx - 16, by - 470, 32, 450, 10, '#4a5068');
  g.save(); g.translate(cx, by - 470); g.rotate(a);
  line(g, [[-430, 0], [430, 0]], 18, '#4a5068'); blob(g, 0, 0, 26, 26, '#ffd23f');
  for (const [sx, item] of [[-1, left], [1, right]]) {
    g.save(); g.translate(sx * 400, 0); g.rotate(-a);
    line(g, [[-90, 160], [0, 0], [90, 160]], 4, INK); g.fillStyle = '#8a93ab'; g.beginPath(); g.ellipse(0, 170, 150, 30, 0, 0, Math.PI); g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
    item(g, 0, 160);
    g.restore();
  }
  g.restore();
}
registerShot('s007', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.0, 1.05), 0.6, paper);
  layer(g, cam(t, info.dur, 1.0, 1.05), 1, (g) => scale(g, t,
    (g, x, y) => { box(g, x - 90, y - 120, 180, 120, 14, '#4a5068'); hand(g, 'STRONG', x, y - 60, { size: 46, color: '#fff8ec' }); },
    (g, x, y) => { pill(g, 'FUSSY', x, y - 50, ease.out(prog(t, wt(info, 'fussy', 0.8), wt(info, 'fussy', 0.8) + 0.3)), { size: 44, bg: '#ff8a7e' }); }, -1));
} });
registerShot('s008', { draw(g, t, info) {
  layer(g, cam(t, info.dur, 1.05, 1.0), 0.6, paper);
  layer(g, cam(t, info.dur, 1.05, 1.0), 1, (g) => scale(g, t,
    (g, x, y) => { pill(g, 'EASY', x, y - 50, 1, { size: 50, bg: '#9fe0a8' }); },
    (g, x, y) => { const m = ease.inOut(prog(t, 0.8, 1.8)); sun(g, x, y - 150, 50, t); g.fillStyle = '#5cc46a'; g.beginPath(); g.ellipse(x, y - 20 + m * 10, 70 + m * 30, 30 - m * 16, 0, 0, Math.PI * 2); g.fill(); pill(g, 'HEAT', x, y + 80, 1, { size: 44, bg: '#ff8a7e' }); }, 1));
} });

registerShot('s009', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, 0, 30);
  layer(g, c, 0.6, stage);
  layer(g, c, 1, (g) => {
    ORDER.forEach((k, i) => {
      const x0 = -300 - i * 240, x1 = 260 + i * 233, p = ease.out(prog(t, i * 0.12, 1.0 + i * 0.12)), x = lerp(x0, x1, p);
      spool(g, x, GY() - 95, 95, FIL[k].col, { rot: (x - x0) / 95, label: FIL[k].name === 'CARBON FIBER' ? 'CF' : FIL[k].name, labelGap: 140, labelA: ease.out(prog(t, 1.0 + i * 0.35, 1.3 + i * 0.35)), labelSize: 32 });
    });
    const gk = ease.out(prog(t, wt(info, 'good', 2.4) - 0.1, wt(info, 'good', 2.4) + 0.3)), bk = ease.out(prog(t, wt(info, 'bad', 4.0) - 0.2, wt(info, 'bad', 4.0) + 0.2));
    pill(g, 'GOOD AT', 760, 200, gk, { size: 44, bg: '#9fe0a8' }); pill(g, 'BAD AT', 1160, 200, bk, { size: 44, bg: '#ff8a7e' });
  });
} });

registerShot('s010', { draw(g, t, info) {
  paper(g);
  const cx = E.W / 2, cy = 470, a = ease.outBack(prog(t, 0, 0.5));
  ORDER.forEach((k, i) => { const ang = i / 7 * Math.PI * 2 + t * 0.35, r = 520; spool(g, cx + Math.cos(ang) * r * 1.3, cy + 60 + Math.sin(ang) * r * 0.62, 70, FIL[k].col, { rot: t * 2 + i, shadow: false }); });
  g.save(); g.translate(cx, cy); g.scale(a, a); g.rotate(-0.03);
  hand(g, 'WHICH', 0, -90, { size: 190, color: '#ff8a3d', shadow: INK });
  hand(g, 'FILAMENT?', 0, 100, { size: 210, color: '#4f9bd8', shadow: INK });
  g.restore();
  pill(g, '+ THE MISTAKE PEOPLE MAKE', cx, 860, ease.out(prog(t, wt(info, 'mistake', 1.6) - 0.1, wt(info, 'mistake', 1.6) + 0.3)), { size: 40, bg: '#ff8a7e' });
} });

// ---------- PLA ----------
registerShot('s011', { draw(g, t, info) { chapter(g, t, info, 1, 'PLA'); } });

registerShot('s012', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, -10, 10);
  layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const gy = 860;
    // corn stalk
    line(g, [[380, gy], [380, gy - 420]], 14, '#5cc46a'); for (const [y, s] of [[gy - 160, -1], [gy - 260, 1], [gy - 340, -1]]) curve(g, [380, y], [380 + s * 90, y - 40], [380 + s * 170, y + 20], 12, '#4fa85a');
    blob(g, 430, gy - 300, 34, 80, '#ffd23f', 0.3); for (let i = 0; i < 4; i++) flat(g, 426, gy - 350 + i * 28, 20, 6, '#e8b830', 0.3);
    hand(g, 'corn', 380, gy + 60, { size: 54 });
    // sugarcane
    for (const dx of [0, 40]) { line(g, [[620 + dx, gy], [620 + dx, gy - 380]], 18, '#9fbf5a'); for (let k = 1; k < 5; k++) line(g, [[608 + dx, gy - k * 80], [632 + dx, gy - k * 80]], 5, '#6b8a3a'); }
    hand(g, 'sugarcane', 640, gy + 60, { size: 54 });
    const ak = ease.inOut(prog(t, 0.3, 1.0)); arrow(g, 760, 520, 1150, 520, ak, INK, 9);
    const sk = ease.outBack(prog(t, 0.9, 1.4)); g.save(); g.translate(1450, 540); g.scale(sk, sk); spool(g, 0, 0, 200, PLA, { rot: t }); g.restore();
    pill(g, 'MADE FROM PLANTS', 1450, 830, sk, { size: 40, bg: '#9fe0a8' });
  });
} });

registerShot('s013', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.35, 1.42, 230, 250, -120, -130);
  layer(g, c, 0.8, workshop);
  layer(g, c, 1, (g) => {
    const grow = clamp(t / (info.dur * 0.9));
    printer(g, PCX, DESK, 0.78, { t, filament: PLA, part: (g, x, y) => { g.save(); g.beginPath(); g.rect(x - 200, y - 260 * grow, 400, 260 * grow + 2); g.clip(); dragon(g, x - 10, y, 0.9, PLA); g.restore(); } });
    const tags = [['LOW TEMP', 'low', 0.3], ['BARELY WARPS', 'warps', 1.3], ['CRISP DETAIL', 'crisp', 2.3]];
    tags.forEach(([s, w, fb], i) => pill(g, s, 950, 330 + i * 110, ease.out(prog(t, wt(info, w, fb) - 0.1, wt(info, w, fb) + 0.25)), { size: 34, bg: '#9fe0a8' }));
  });
} });

registerShot('s014', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.08);
  layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    sun(g, 640, 360, 140, t); soft(g, 640, 360, 500, '#ffb020', 0.25);
    spool(g, 1250, 580, 200, PLA, { rot: Math.sin(t * 8) * 0.05 });
    for (let i = 0; i < 3; i++) { const d = (t * 0.9 + i * 0.33) % 1; drop(g, 1050 + i * 190, 360 + d * 160, 1.2, alpha('#8fe8ff', 1)); }
    pill(g, 'WEAK SPOT: HEAT', 960, 900, ease.out(prog(t, 0.2, 0.5)), { size: 44, bg: '#ff8a7e' });
  });
} });

registerShot('s015', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.05, 0, 20);
  layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const tF = wt(info, 'Fahrenheit', 1.6), t60 = wt(info, 'sixty', 2.6), fill = lerp(0.15, 0.6, ease.inOut(prog(t, 0.2, tF + 0.3)));
    thermo(g, 560, 900, 680, fill, '#ff5a4e', [[0.6, '140°F', ease.out(prog(t, tF - 0.1, tF + 0.3))], [0.52, '60°C', ease.out(prog(t, t60 - 0.1, t60 + 0.3))]]);
    if (fill > 0.5) soft(g, 560, 900 - (680 - 30) * 0.6, 220, '#ff5a4e', 0.3);
    // PLA part going soft
    const soft2 = ease.inOut(prog(t, tF + 0.2, tF + 1.6));
    g.save(); g.translate(1300, 820); g.scale(1 + soft2 * 0.25, 1 - soft2 * 0.35);
    sbox(g, -150, -300, 300, 300, 30 + soft2 * 90, PLA); g.restore();
    pill(g, 'PLA SOFTENS', 1300, 400 + soft2 * 100, ease.out(prog(t, tF + 0.4, tF + 0.8)), { size: 40, bg: '#9fe0a8' });
  });
} });

registerShot('s016', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.06, -30, 20);
  layer(g, c, 0.7, street);
  layer(g, c, 1, (g) => {
    car(g, 900, GY() + 10, 1.25, '#4f9bd8');
    heatWaves(g, 900, GY() - 460, 600, t, 0.9);
    pill(g, 'THAT HOT INSIDE', 900, 220, ease.out(prog(t, wt(info, 'hot', 1.3) - 0.1, wt(info, 'hot', 1.3) + 0.3)), { size: 44, bg: '#ff8a7e' });
  });
} });

registerShot('s017', { draw(g, t, info) {
  const c = cam(t, info.dur, 1.0, 1.04);
  layer(g, c, 0.6, paper);
  layer(g, c, 1, (g) => {
    const away = wt(info, 'away', 3.8), fade = 1 - 0.55 * ease.inOut(prog(t, away - 0.4, away));
    g.save(); g.globalAlpha *= fade;
    usesGrid(g, t, info, [['FIGURINES', dragon, 'figurines'], ['PROTOTYPES', proto, 'prototypes'], ['DÉCOR', vase, 'décor'], ['COSPLAY', helmet, 'cosplay']], PLA, wt, { y: 560 });
    g.restore();
    const sk = ease.outBack(prog(t, away - 0.4, away)); if (sk > 0) { g.save(); g.translate(960, 520); g.scale(sk, sk); sun(g, 0, 0, 120, t); g.restore(); cross(g, 960, 520, 170, prog(t, away, away + 0.5)); pill(g, 'KEEP IT AWAY FROM HEAT', 960, 820, sk, { size: 44, bg: '#ff8a7e' }); }
  });
} });
