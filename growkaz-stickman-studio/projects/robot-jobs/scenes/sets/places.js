// sets/places.js — every location in the video. Each set(g, t, cam, o) draws sky → walls → floor and returns { GY, CX, M }.
// Characters go on depth 1 after the call. Walls/floors extend far past the frame so camera moves never show edges.
import { E, V, mood, layer, backdrop, rr, seg, circle, ring, poly, linGrad, glow, alpha, shade, mix, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import { scanImage } from '../robots.js';

export const ground = () => E.H * V(0.8, 0.68);
const floor = (g, M, GY, lines = true, a = 0.22) => { g.fillStyle = linGrad(g, 0, GY, 0, GY + 500, [shade(M.floor, -0.05), shade(M.dark, -0.3)]); g.fillRect(-E.W, GY, E.W * 3, E.H * 2); if (lines) FX.floorLines(g, GY, GY + 700, `rgba(0,0,0,${a})`, 0.08); };
const wallFill = (g, M, top, GY, k = -0.3) => { g.fillStyle = linGrad(g, 0, top, 0, GY, [shade(M.wall, k - 0.25), shade(M.wall, k)]); g.fillRect(-E.W, top, E.W * 3, GY - top + 2); };

// night living room; the phone in YOU's hand is the key light (drawn by the shot)
export function living(g, t, cam, o = {}) {
  const M = mood('night'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.5, (g) => {
    wallFill(g, M, -E.H, GY, -0.35);
    const wx = CX - V(560, 360), wy = GY - V(640, 1000), ww = V(620, 520), wh = V(420, 520);
    FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 3, frame: shade(M.wall, -0.7), bar: 10 }, (g, x, y, w, h) => {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, M.sky); g.fillRect(x, y, w, h); FX.stars(g, t, { area: [x, y, w, h * 0.6], count: 40 });
      FX.moon(g, x + w * 0.75, y + h * 0.25, 26); FX.skyline(g, { x, y: y + h, w, maxH: h * 0.55, color: shade(M.wall, -0.5), windowColor: alpha(M.practical, 0.8), lit: 0.3, seed: 12 });
    });
    FX.godRays(g, wx + ww * 0.75, wy + 40, { count: 5, angle: 2.2, spread: 0.5, len: 1300, color: M.key, a: 0.05, t });
    g.fillStyle = shade(M.wall, -0.6); g.fillRect(CX + V(320, 200), GY - V(520, 700), 220, 14);
    for (let i = 0; i < 4; i++) { rr(g, CX + V(330, 210) + i * 50, GY - V(570, 750), 36, 50, 4); g.fillStyle = shade(M.wall, -0.45 + i * 0.05); g.fill(); }
  });
  layer(g, cam, 0.85, (g) => {
    floor(g, M, GY);
    const cx = CX - V(80, 0); rr(g, cx - 330, GY - 210, 660, 120, 40); g.fillStyle = shade('#3a3460', -0.2); g.fill();
    rr(g, cx - 360, GY - 150, 720, 110, 30); g.fillStyle = shade('#3a3460', -0.1); g.fill(); g.fillStyle = shade('#3a3460', -0.5); g.fillRect(cx - 330, GY - 40, 20, 40); g.fillRect(cx + 310, GY - 40, 20, 40);
    rr(g, cx + 430, GY - 150, 200, 20, 6); g.fillStyle = shade(M.wall, -0.65); g.fill(); g.fillRect(cx + 450, GY - 130, 14, 130); g.fillRect(cx + 596, GY - 130, 14, 130);
  });
  return { GY, CX, M };
}

// warehouse: tall shelf rows fading into haze, skylights, cool light
export function warehouse(g, t, cam, o = {}) {
  const M = mood('interiorCool'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.2, (g) => {
    backdrop(g, [shade(M.dark, -0.4), M.dark]);
    for (let i = -3; i < 6; i++) { const x = CX - 200 + i * 420; poly(g, [[x, 0], [x + 240, 0], [x + 220, 40], [x + 20, 40]], alpha(M.practical, 0.55)); glow(g, x + 120, 20, 240, M.practical, 0.2); FX.godRays(g, x + 120, 40, { count: 3, angle: Math.PI / 2, spread: 0.25, len: 1100, color: M.key, a: 0.05, t }); }
  });
  layer(g, cam, 0.45, (g) => {
    const r = rng(4); for (let row = 0; row < 2; row++) { const y = GY - 40 - row * 10, h = 460 - row * 80, c = mix(M.wall, M.fog, 0.35 + row * 0.2);
      for (let x = -E.W; x < E.W * 2; x += 150) { g.fillStyle = shade(c, -0.15); g.fillRect(x, y - h, 130, h); for (let k = 0; k < 5; k++) { g.fillStyle = shade(c, -0.3); g.fillRect(x, y - h + k * (h / 5), 130, 6); for (let b = 0; b < 3; b++) if (r() < 0.8) { g.fillStyle = mix('#b5835a', c, 0.55); g.fillRect(x + 8 + b * 40, y - h + k * (h / 5) + (h / 5) - 34, 32, 28); } } } }
    FX.fog(g, GY - 300, 340, M.fog, 0.3);
  });
  layer(g, cam, 0.9, (g) => { floor(g, M, GY, false); g.strokeStyle = alpha('#7fe3ff', 0.08); g.lineWidth = 2; for (let x = -E.W; x < E.W * 2; x += 120) { g.beginPath(); g.moveTo(x, GY); g.lineTo(CX + (x - CX) * 2.2, E.H * 1.6); g.stroke(); } for (let y = GY + 20, k = 0; y < E.H * 1.5; y += 30 + k * 12, k++) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); }
    FX.pool(g, CX, GY + 60, 700, 90, M.key, 0.12); });
  return { GY, CX, M };
}

// campus at golden hour: brick buildings, trees, sidewalk, road with crosswalk
export function campus(g, t, cam, o = {}) {
  const M = mood(o.mood || 'golden'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.12, (g) => { backdrop(g, M.sky); FX.sun(g, CX - V(500, 200), GY - V(520, 900), 60, '#fff3dc', M.key, 5); FX.clouds(g, { y: GY - V(800, 1400), color: '#ffe7c7', a: 0.15, seed: 2 }); });
  layer(g, cam, 0.45, (g) => {
    const brick = mix('#8a4a3a', M.wall, 0.45);
    for (const [x, w, h, s] of [[-900, 700, 520, 1], [-150, 560, 640, 2], [460, 760, 500, 3], [1260, 640, 600, 4], [1950, 700, 540, 5]]) {
      FX.facade(g, { x: x, y: GY - 60, w, h, color: shade(brick, -0.25), win: M.practical, dark: shade(brick, -0.55), cols: Math.round(w / 110), rows: 4, lit: 0.45, seed: s });
      poly(g, [[x - 20, GY - 60 - h], [x + w / 2, GY - 60 - h - 90], [x + w + 20, GY - 60 - h]], shade(brick, -0.45)); }
    for (const x of [-400, 380, 1150, 1880]) FX.tree(g, x, GY - 40, 1.5, shade(M.grass, -0.55));
  });
  layer(g, cam, 0.9, (g) => {
    g.fillStyle = shade(M.grass, -0.5); g.fillRect(-E.W, GY - 60, E.W * 3, 60);
    g.fillStyle = linGrad(g, 0, GY - 10, 0, GY + 120, [shade(M.floor, 0.15), shade(M.floor, -0.1)]); g.fillRect(-E.W, GY - 10, E.W * 3, 130);
    for (let x = -E.W; x < E.W * 2; x += 90) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, GY - 10, 3, 130); }
    g.fillStyle = linGrad(g, 0, GY + 120, 0, E.H * 1.5, [shade(M.road, -0.1), shade(M.road, -0.5)]); g.fillRect(-E.W, GY + 120, E.W * 3, E.H);
    if (o.crosswalk) for (let k = 0; k < 7; k++) { g.fillStyle = alpha('#f0e8dc', 0.55); poly(g, [[o.crosswalk + k * 70, GY + 125], [o.crosswalk + k * 70 + 44, GY + 125], [o.crosswalk + k * 95 + 60, E.H + 40], [o.crosswalk + k * 95, E.H + 40]], alpha('#f0e8dc', 0.5)); }
    FX.pool(g, CX - 300, GY + 40, 600, 60, M.key, 0.18);
  });
  return { GY, CX, M };
}
export function walkSignal(g, x, GY, walk, M) { seg(g, [[x, GY], [x, GY - 330]], 10, shade(M.wall, -0.7)); rr(g, x - 34, GY - 420, 68, 100, 10); g.fillStyle = shade(M.wall, -0.8); g.fill();
  if (walk) { circle(g, x, GY - 340, 14, '#f2f2e8'); glow(g, x, GY - 340, 70, '#ffffff', 0.5); seg(g, [[x - 5, GY - 362], [x + 3, GY - 345], [x - 6, GY - 328]], 5, '#f2f2e8'); }
  else { circle(g, x, GY - 395, 16, '#ff5a3a'); glow(g, x, GY - 395, 90, '#ff5a3a', 0.6); } }

// fast-food kitchen: warm tile wall, glowing menu board, heat lamps, steel counter
export function kitchen(g, t, cam, o = {}) {
  const M = mood('interiorWarm'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.5, (g) => {
    wallFill(g, M, -E.H, GY, -0.3);
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2; for (let y = GY - 700; y < GY; y += 46) { g.beginPath(); g.moveTo(-E.W, y); g.lineTo(E.W * 2, y); g.stroke(); } for (let x = -E.W; x < E.W * 2; x += 46) { g.beginPath(); g.moveTo(x, GY - 700); g.lineTo(x, GY); g.stroke(); }
    FX.screen(g, { x: CX - V(700, 400), y: GY - V(720, 1100), w: V(520, 420), h: 150, bg: shade(M.wall, -0.7), glowC: M.practical, a: 0.25 }, (g, x, y, w, h) => { for (let i = 0; i < 4; i++) { g.fillStyle = alpha(M.practical, 0.8); g.fillRect(x + 20 + i * (w - 40) / 4, y + 30, (w - 80) / 4, 50); g.fillStyle = alpha('#fff3dc', 0.5); g.fillRect(x + 20 + i * (w - 40) / 4, y + 98, (w - 80) / 4 - 30, 10); } });
    for (const x of [-300, 300]) { const lx = CX + x; seg(g, [[lx, -100], [lx, GY - 520]], 3, shade(M.wall, -0.7)); poly(g, [[lx - 60, GY - 470], [lx + 60, GY - 470], [lx + 34, GY - 520], [lx - 34, GY - 520]], shade(M.wall, -0.6)); glow(g, lx, GY - 460, 160, '#ff9a4a', 0.4); FX.lightCone(g, lx, GY - 470, { spread: 0.8, len: 520, color: '#ffb070', a: 0.14 }); }
    g.fillStyle = shade(M.wall, -0.7); g.fillRect(-E.W, GY - 640, E.W * 3, 16);   // the arm's ceiling rail
  });
  layer(g, cam, 0.9, (g) => { floor(g, M, GY); FX.counter(g, { x: -E.W, y: GY, w: E.W * 3, h: 60, color: mix('#8a8e98', M.wall, 0.55), top: mix('#c8ccd4', M.wall, 0.4), doors: 30 }); FX.pool(g, CX, GY + 40, 600, 70, M.key, 0.2); });
  return { GY, CX, M };
}

// recycling plant: steel beams, tall windows (day or night), piles of bales
export function recycle(g, t, cam, o = {}) {
  const M = mood('interiorCool'), GY = ground(), CX = E.W / 2, night = o.night ?? 0;
  layer(g, cam, 0.4, (g) => {
    wallFill(g, M, -E.H, GY, -0.35);
    for (let i = -2; i < 6; i++) { const wx = CX - 900 + i * 420; FX.windowFrame(g, { x: wx, y: GY - 760, w: 260, h: 360, cols: 2, rows: 3, frame: shade(M.wall, -0.7), bar: 8 }, (g, x, y, w, h) => {
      const day = mood('day').sky, nt = mood('night').sky; g.fillStyle = linGrad(g, 0, y, 0, y + h, day.map((c, k) => mix(c, nt[Math.min(k, nt.length - 1)], night))); g.fillRect(x, y, w, h); if (night > 0.5) FX.stars(g, t, { area: [x, y, w, h], count: 12 }); });
      glow(g, wx + 130, GY - 580, 260, night > 0.5 ? M.key : '#fff3dc', 0.12 * (1 - night * 0.6)); }
    for (let x = -E.W; x < E.W * 2; x += 420) { g.fillStyle = shade(M.wall, -0.65); g.fillRect(x, -E.H, 26, E.H + GY); }
    g.fillStyle = shade(M.wall, -0.65); g.fillRect(-E.W, GY - 820, E.W * 3, 30);
    for (const [x, c] of [[-500, '#6f8aa8'], [-300, '#b5835a'], [1900, '#8a9a6a'], [2150, '#6f8aa8']]) { rr(g, x, GY - 170, 180, 170, 8); g.fillStyle = mix(c, M.wall, 0.5); g.fill(); }
  });
  layer(g, cam, 0.9, (g) => { floor(g, M, GY); FX.pool(g, CX, GY + 50, 800, 80, M.key, 0.12); });
  return { GY, CX, M };
}

// field: crop rows receding to the horizon; golden or dusk
export function field(g, t, cam, o = {}) {
  const M = mood(o.mood || 'golden'), GY = ground(), CX = E.W / 2, HY = GY - V(260, 500);
  layer(g, cam, 0.12, (g) => { backdrop(g, M.sky); FX.sun(g, CX + V(420, 200), HY - 60, 70, '#fff3dc', M.key, 5); FX.godRays(g, CX + V(420, 200), HY - 60, { count: 9, angle: Math.PI / 2, spread: 2.4, len: 1500, a: 0.05, t }); FX.clouds(g, { y: HY - 500, color: '#ffe7c7', a: 0.14, seed: 6 }); });
  layer(g, cam, 0.3, (g) => { FX.hills(g, { y: HY + 10, amp: 90, color: shade(M.grass, -0.45), seed: 3 }); FX.tree(g, CX - 700, HY + 20, 0.9, shade(M.grass, -0.7)); FX.tree(g, CX + 900, HY + 16, 0.7, shade(M.grass, -0.7)); });
  layer(g, cam, 0.8, (g) => {
    g.fillStyle = linGrad(g, 0, HY, 0, E.H * 1.4, [shade(M.grass, -0.25), shade('#4a3424', -0.3)]); g.fillRect(-E.W, HY, E.W * 3, E.H * 2);
    for (let k = 0; k < 16; k++) { const y = HY + 10 + (k * k) * 3.6; if (y > E.H * 1.5) break; const sc = 0.2 + (y - HY) / 500; for (let x = -E.W + (k % 2) * 30 * sc; x < E.W * 2; x += 60 * sc) { circle(g, x, y, 9 * sc, shade(M.grass, -0.05 + 0.08 * Math.sin(x))); circle(g, x - 6 * sc, y - 6 * sc, 5 * sc, shade(M.grass, 0.15)); } }
    FX.fog(g, HY - 30, 120, M.fog, 0.3);
  });
  return { GY, CX, M, HY };
}

// operating room: teal-navy walls, big overhead lamp, monitors, table
export function orRoom(g, t, cam, o = {}) {
  const M = mood('interiorCool'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.5, (g) => {
    wallFill(g, M, -E.H, GY, -0.45);
    g.fillStyle = shade(M.wall, -0.25); for (let x = -E.W; x < E.W * 2; x += 300) g.fillRect(x, GY - 800, 280, 760);
    FX.screen(g, { x: CX + V(420, 200), y: GY - 520, w: 240, h: 150, glowC: '#5fd39a', a: 0.25 }, (g, x, y, w, h) => { g.strokeStyle = '#5fd39a'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 60; i++) { const ph = (i / 60 + t * 0.5) % 1, beat = ph > 0.45 && ph < 0.5 ? -50 : ph > 0.5 && ph < 0.53 ? 30 : 0; g.lineTo(x + i * w / 60, y + h * 0.55 + beat); } g.stroke(); });
  });
  layer(g, cam, 0.75, (g) => {
    floor(g, M, GY, true, 0.15);
    rr(g, CX - 300, GY - 190, 600, 40, 12); g.fillStyle = mix('#e8eef8', M.wall, 0.55); g.fill(); g.fillStyle = shade(M.wall, -0.6); g.fillRect(CX - 40, GY - 150, 80, 150); rr(g, CX - 120, GY - 16, 240, 16, 6); g.fill();
    rr(g, CX - 280, GY - 200, 560, 14, 7); g.fillStyle = mix('#5fa8c8', M.wall, 0.45); g.fill();
  });
  layer(g, cam, 0.65, (g) => { const lx = CX + (o.lampX || 0); seg(g, [[lx, -200], [lx, GY - 640]], 10, shade(M.wall, -0.7)); g.fillStyle = shade(M.wall, -0.55); g.beginPath(); g.ellipse(lx, GY - 620, 150, 40, 0, 0, 7); g.fill(); g.fillStyle = '#eaf6ff'; g.beginPath(); g.ellipse(lx, GY - 606, 120, 20, 0, 0, 7); g.fill(); glow(g, lx, GY - 600, 260, '#eaf6ff', 0.5); FX.lightCone(g, lx, GY - 600, { spread: 0.9, len: 560, color: '#eaf6ff', a: 0.16 }); });
  layer(g, cam, 0.9, (g) => FX.pool(g, CX, GY - 10, 420, 60, '#eaf6ff', 0.25));
  return { GY, CX, M };
}

// radiology reading room at night: monitors are the key light; snowy window (Sweden)
export function reading(g, t, cam, o = {}) {
  const M = mood('night'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.45, (g) => {
    wallFill(g, M, -E.H, GY, -0.5);
    const wx = CX - V(820, 400), wy = GY - V(700, 1000);
    FX.windowFrame(g, { x: wx, y: wy, w: 380, h: 440, cols: 2, rows: 2, frame: shade(M.wall, -0.75), bar: 9 }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, M.sky); g.fillRect(x, y, w, h); FX.skyline(g, { x, y: y + h, w, maxH: 120, color: shade(M.wall, -0.4), windowColor: alpha(M.practical, 0.8), lit: 0.3, seed: 9 }); g.save(); g.translate(x, y); g.scale(w / E.W, h / E.H); FX.snow(g, t, { count: 90, speed: 80 }); g.restore(); });
  });
  layer(g, cam, 0.8, (g) => {
    floor(g, M, GY, true, 0.15);
    rr(g, CX - 520, GY - 230, 1040, 26, 8); g.fillStyle = shade(M.wall, -0.6); g.fill(); g.fillRect(CX - 480, GY - 210, 20, 210); g.fillRect(CX + 460, GY - 210, 20, 210);
    const mons = o.monitors ?? [[-330, 0], [0, 1], [330, 2]];
    for (const [dx, seed] of mons) FX.screen(g, { x: CX + dx - 140, y: GY - 470, w: 280, h: 210, bg: '#05070a', glowC: '#cfe0ff', a: 0.22 }, (g, x, y, w, h) => scanImage(g, x, y, w, h, t, { seed: 3 + seed }));
    for (const [dx] of mons) { seg(g, [[CX + dx, GY - 252], [CX + dx, GY - 232]], 10, shade(M.wall, -0.7)); }
    FX.pool(g, CX, GY - 200, 600, 50, '#cfe0ff', 0.12); FX.pool(g, CX, GY + 40, 700, 80, '#cfe0ff', 0.1);
  });
  return { GY, CX, M };
}

// kid's bedroom: warm lamp, moonlit window, bed, toys on the floor
export function bedroom(g, t, cam, o = {}) {
  const M = mood('interiorWarm'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.5, (g) => {
    wallFill(g, M, -E.H, GY, -0.4);
    const N = mood('night'); FX.windowFrame(g, { x: CX + V(250, 100), y: GY - V(680, 1000), w: 420, h: 380, cols: 2, rows: 2, frame: shade(M.wall, -0.7), bar: 10 }, (g, x, y, w, h) => { g.fillStyle = linGrad(g, 0, y, 0, y + h, N.sky); g.fillRect(x, y, w, h); FX.stars(g, t, { area: [x, y, w, h], count: 30 }); FX.moon(g, x + w * 0.3, y + h * 0.3, 24); });
    for (let i = 0; i < 9; i++) { const sx = CX - 800 + i * 70, sy = GY - 620 + Math.sin(i) * 20; circle(g, sx, sy, 6, alpha('#fff3dc', 0.6)); glow(g, sx, sy, 30, M.practical, 0.4); }
    seg(g, [[CX - 830, GY - 640], [CX - 230, GY - 620]], 2, alpha('#000', 0.5));
  });
  layer(g, cam, 0.85, (g) => {
    floor(g, M, GY);
    rr(g, -E.W, GY - 4, E.W * 3, 8, 3);
    FX.bed(g, { x: CX + V(380, 150), y: GY, w: 520, color: mix('#7a6ab0', M.wall, 0.4), frame: shade(M.wall, -0.65) });
    seg(g, [[CX - 620, GY], [CX - 620, GY - 300]], 6, shade(M.wall, -0.7)); poly(g, [[CX - 680, GY - 300], [CX - 560, GY - 300], [CX - 590, GY - 380], [CX - 650, GY - 380]], mix('#f2c25a', M.wall, 0.3)); glow(g, CX - 620, GY - 320, 300, M.practical, 0.5); FX.pool(g, CX - 620, GY + 10, 380, 60, M.key, 0.3);
    if (o.toys !== false) { const tx = o.toysX ?? CX - 120; for (const [dx, c, kind] of [[0, '#d64a33', 0], [70, '#3a6ea5', 0], [36, '#f2c21a', 0], [190, '#3fb950', 1], [-120, '#8a5ad6', 1]]) { if (kind) circle(g, tx + dx, GY + 30, 22, mix(c, M.wall, 0.3)); else { rr(g, tx + dx - 22, GY + 8 - (dx === 36 ? 44 : 0), 44, 44, 5); g.fillStyle = mix(c, M.wall, 0.3); g.fill(); } } }
  });
  return { GY, CX, M };
}

// office at dusk: big window, sunset skyline, desk with a small robot arm (drawn by the shot)
export function office(g, t, cam, o = {}) {
  const M = mood('dusk'), GY = ground(), CX = E.W / 2;
  layer(g, cam, 0.2, (g) => { backdrop(g, M.sky); FX.sun(g, CX + V(300, 100), GY - V(330, 600), 70, '#fff3dc', M.key, 5); FX.skyline(g, { x: -E.W, y: GY - V(180, 380), w: E.W * 3, maxH: V(360, 600), color: shade(M.wall, -0.45), windowColor: alpha(M.practical, 0.75), lit: 0.25, seed: 14 }); });
  layer(g, cam, 0.5, (g) => {
    g.fillStyle = shade(M.wall, -0.55); for (let x = -E.W; x < E.W * 2; x += 520) g.fillRect(x, -E.H, 30, E.H * 2); g.fillRect(-E.W, GY - 720, E.W * 3, 24); g.fillRect(-E.W, GY - 120, E.W * 3, 120);
    FX.godRays(g, CX + V(300, 100), GY - V(330, 600), { count: 8, angle: Math.PI * 0.62, spread: 0.9, len: 1500, a: 0.06, t });
  });
  layer(g, cam, 0.9, (g) => { floor(g, M, GY); rr(g, CX - 420, GY - 170, 840, 22, 6); g.fillStyle = shade(M.wall, -0.6); g.fill(); g.fillRect(CX - 400, GY - 150, 18, 150); g.fillRect(CX + 382, GY - 150, 18, 150);
    FX.screen(g, { x: CX - 80, y: GY - 330, w: 220, h: 140, glowC: '#7fd0d6', a: 0.18 }, (g, x, y, w, h) => { for (let i = 0; i < 5; i++) { g.fillStyle = alpha('#7fd0d6', 0.5); g.fillRect(x + 16, y + 16 + i * 24, 80 + (i * 37) % 100, 10); } }); seg(g, [[CX + 30, GY - 182], [CX + 30, GY - 170]], 10, shade(M.wall, -0.7));
    FX.pool(g, CX, GY + 20, 600, 60, M.key, 0.2); });
  return { GY, CX, M };
}
