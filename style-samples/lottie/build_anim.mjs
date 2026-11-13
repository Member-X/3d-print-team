// Builds anim.js (window.ANIM = Lottie JSON) for the Lottie-icon style sample.
// All icons are drawn here by hand: thermometer, flame, cup (melts), dishwasher, crosses, bottle, check.
import fs from 'fs';
const FR = 30, OP = 624, W = 1920, H = 1080;

const hex = (h, a = 1) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255, a];
const st = (k) => ({ a: 0, k });
const EI = { x: [0.25], y: [1] }, EO = { x: [0.45], y: [0] };
const kf = (pairs) => ({ a: 1, k: pairs.map(([t, v], i) => (i < pairs.length - 1 ? { t, s: [].concat(v), i: EI, o: EO } : { t, s: [].concat(v) })) });
const kfShape = (pairs) => ({ a: 1, k: pairs.map(([t, v], i) => (i < pairs.length - 1 ? { t, s: [v], i: EI, o: EO } : { t, s: [v] })) });

const NAVY = '#22304F', RED = '#FF6B5B', BLUE = '#4D9DFF', ORANGE = '#FF8A3D', YEL = '#FFD25A', GREEN = '#34C77B';

// ---------- shape helpers
const tr = (o = {}) => ({ ty: 'tr', p: o.p || st([0, 0]), a: st([0, 0]), s: o.s || st([100, 100]), r: o.r || st(0), o: o.o || st(100), sk: st(0), sa: st(0) });
const gr = (it, t) => ({ ty: 'gr', it: [...it, tr(t)] });
const rc = (x, y, w, h, r = 0, anim = {}) => ({ ty: 'rc', d: 1, p: anim.p || st([x, y]), s: anim.s || st([w, h]), r: st(r) });
const el = (x, y, w, h) => ({ ty: 'el', d: 1, p: st([x, y]), s: st([w, h]) });
const fl = (c, o = 100) => ({ ty: 'fl', c: typeof c === 'string' ? st(hex(c)) : c, o: st(o), r: 1 });
const sk = (c, w, extra = {}) => ({ ty: 'st', c: st(hex(c)), o: st(100), w: st(w), lc: 2, lj: 2, ml: 4, ...extra });
const tm = (s, e) => ({ ty: 'tm', s: typeof s === 'number' ? st(s) : s, e: typeof e === 'number' ? st(e) : e, o: st(0), m: 1 });
const path = (v, c = true, smooth = 0) => {
  const n = v.length, I = [], O = [];
  for (let i = 0; i < n; i++) {
    if (!smooth || (!c && (i === 0 || i === n - 1))) { I.push([0, 0]); O.push([0, 0]); continue; }
    const p = v[(i - 1 + n) % n], q = v[(i + 1) % n], d = [(q[0] - p[0]) * smooth, (q[1] - p[1]) * smooth];
    I.push([-d[0], -d[1]]); O.push(d);
  }
  return { c, v, i: I, o: O };
};
const sh = (v, c = true, smooth = 0) => ({ ty: 'sh', ks: st(path(v, c, smooth)) });

let IND = 1;
const layer = (nm, shapes, { p = [W / 2, H / 2], s, r, o, ip = 0, op = OP } = {}) => ({
  ddd: 0, ind: IND++, ty: 4, nm, sr: 1, ip, op, st: 0, bm: 0, ao: 0,
  ks: { o: o || st(100), r: r || st(0), p: st([...p, 0]), a: st([0, 0, 0]), s: s || st([100, 100, 100]) },
  shapes,
});
// pop in with overshoot, optional shrink out
const pop = (tin, tout) => {
  const k = [[tin, [0, 0, 100]], [tin + 8, [112, 112, 100]], [tin + 13, [100, 100, 100]]];
  if (tout) k.push([tout, [100, 100, 100]], [tout + 8, [0, 0, 100]]);
  return kf(k);
};

const L = [];

// ---------- thermometer (center 400,600)
const tY = (f) => 250 - ((f - 60) / 160) * 550; // local y of temperature f
const temps = [[0, 75], [60, 75], [180, 140], [351, 140], [430, 175]];
const BOT = 290;
const mercP = kf(temps.map(([t, f]) => [t, [0, (BOT + tY(f)) / 2]]));
const mercS = kf(temps.map(([t, f]) => [t, [46, BOT - tY(f)]]));
const mercC = kf([[351, hex(RED)], [372, hex(BLUE)]]);
const ticks = [100, 140, 180, 212].map((f) => gr([sh([[58, tY(f)], [92, tY(f)]], false), sk(NAVY, 8)]));
L.push(layer('thermometer', [
  ...ticks,
  gr([rc(0, 0, 46, 10, 23, { p: mercP, s: mercS }), { ty: 'fl', c: mercC, o: st(100), r: 1 }]),
  gr([el(0, 300, 118, 118), { ty: 'fl', c: mercC, o: st(100), r: 1 }]),
  gr([rc(-22, -60, 12, 380, 6), fl('#E8EEF8')]),
  gr([rc(0, -30, 104, 610, 52), fl('#FFFFFF')]),
  gr([el(0, 300, 170, 170), fl('#FFFFFF')]),
  gr([rc(0, -30, 104, 610, 52), sk(NAVY, 22)]),
  gr([el(0, 300, 170, 170), sk(NAVY, 22)]),
], { p: [400, 600], s: pop(45) }));

// ---------- flame next to the title
const flameKeys = []; for (let t = 0; t <= OP; t += 9) flameKeys.push([t, (t / 9) % 2 ? [94, 106, 100] : [104, 96, 100]]);
const flamePts = [[0, -80], [30, -32], [46, 14], [32, 54], [0, 68], [-32, 54], [-46, 14], [-30, -32]];
L.push(layer('flame-wiggle', [
  gr([sh(flamePts.map(([x, y]) => [x * 0.55, y * 0.55 + 22]), true, 0.2), fl(YEL)]),
  gr([sh(flamePts, true, 0.2), fl(ORANGE)]),
], { p: [1440, 118], s: kf(flameKeys) }));

// ---------- cup (192 pop, 212-234 melt, 258 out)
const cupN = [[-80, -90], [-40, -90], [40, -90], [80, -90], [64, 68], [40, 90], [-40, 90], [-64, 68]];
const cupM = [[-98, -15], [-40, 2], [40, -22], [100, -4], [92, 66], [46, 96], [-46, 96], [-94, 70]];
const hdlN = [[76, -52], [128, -36], [128, 26], [66, 42]], hdlM = [[96, 4], [138, 26], [132, 78], [88, 74]];
const steam = [-34, 0, 34].map((x, i) => {
  const e = [], s = []; for (let t = 192 + i * 6; t < 258; t += 24) { e.push([t, 0], [t + 14, 100]); s.push([t + 6, 0], [t + 20, 100]); }
  return gr([sh([[x, -112], [x + 12, -140], [x - 10, -168], [x + 4, -196]], false, 0.25), sk('#9FB0CC', 10), tm(kf(s), kf(e))]);
});
L.push(layer('cup', [
  gr(steam, { o: kf([[212, 100], [222, 0]]) }),
  gr([el(0, -90, 160, 26), fl('#7A4A2A')], { o: kf([[212, 100], [220, 0]]) }),
  gr([{ ty: 'sh', ks: kfShape([[212, path(hdlN, false, 0.3)], [234, path(hdlM, false, 0.3)]]) }, sk(NAVY, 14)]),
  gr([{ ty: 'sh', ks: kfShape([[212, path(cupN, true, 0)], [234, path(cupM, true, 0.22)]]) }, sk(NAVY, 10), fl('#FF9C8F')]),
], { p: [1050, 830], s: pop(192, 258) }));

const cross = (x, y, t, nm) => L.unshift(layer(nm, [
  gr([sh([[-95, -95], [95, 95]], false), sk('#E5484D', 26), tm(0, kf([[t, 0], [t + 6, 100]]))]),
  gr([sh([[95, -95], [-95, 95]], false), sk('#E5484D', 26), tm(0, kf([[t + 5, 0], [t + 11, 100]]))]),
], { p: [x, y], o: kf([[258, 100], [264, 0]]) }));

// ---------- dishwasher (222 pop)
L.push(layer('dishwasher', [
  gr([rc(0, -55, 84, 12, 6), fl(NAVY)]),
  ...[38, 62, 86].map((x) => gr([el(x, -98, 16, 16), fl('#FFFFFF')])),
  gr([rc(0, -40, 120, 14, 7), fl('#5D6F90')]),
  gr([sh([[-60, 40], [-30, 40]], false), sk('#FFFFFF', 8)]), gr([sh([[-60, 64], [-44, 64]], false), sk('#FFFFFF', 8)]),
  gr([rc(0, 50, 190, 150, 14), fl('#C3D1E6')]),
  gr([rc(0, -98, 230, 48, 0), fl('#7A8CAB')]),
  gr([rc(0, 0, 230, 250, 26), fl('#A9BAD4')]),
], { p: [1450, 830], s: pop(222, 258) }));
cross(1050, 830, 226, 'cross-cup');
cross(1450, 830, 240, 'cross-dw');

// ---------- bottle (280 pop)
const bot = [[-24, -150], [24, -150], [24, -120], [60, -72], [60, 140], [44, 162], [-44, 162], [-60, 140], [-60, -72], [-24, -120]];
L.push(layer('bottle', [
  gr([rc(-36, 34, 12, 150, 6), fl('#FFFFFF', 55)]),
  gr([rc(0, 40, 120, 64, 0), fl('#FFFFFF', 85)]),
  gr([rc(0, -166, 62, 34, 8), fl(NAVY)]),
  gr([sh(bot, true), fl('#8EC5FF')]),
], { p: [1640, 660], s: pop(280), r: kf([[293, 0], [300, -6], [308, 4], [316, 0]]) }));

// ---------- PLA ghost marker (dashed) at the old 140 level
L.push(layer('ghost', [
  gr([sh([[0, 0], [150, 0]], false), sk(RED, 6, { d: [{ n: 'd', nm: 'dash', v: st(16) }, { n: 'g', nm: 'gap', v: st(12) }] }), tm(0, kf([[412, 0], [426, 100]]))]),
], { p: [458, 600 + tY(140)] }));

// ---------- check badge (495 pop)
L.push(layer('check', [
  gr([sh([[-40, 2], [-10, 30], [42, -30]], false), sk('#FFFFFF', 18), tm(0, kf([[503, 0], [512, 100]]))]),
  gr([el(0, 0, 150, 150), fl(GREEN)]),
], { p: [760, 905], s: pop(495) }));

// ---------- background: slow drifting blobs
L.push(layer('blobs', [
  gr([el(0, 0, 900, 900), fl('#FFE7C7')], { p: kf([[0, [1500, 200]], [OP, [1420, 260]]]) }),
  gr([el(0, 0, 700, 700), fl('#FFEFD9')], { p: kf([[0, [250, 950]], [OP, [330, 900]]]) }),
], { p: [0, 0] }));

const anim = { v: '5.12.2', fr: FR, ip: 0, op: OP, w: W, h: H, nm: 'food-safe-heat', ddd: 0, assets: [], layers: L };
fs.writeFileSync(new URL('./anim.js', import.meta.url), 'window.ANIM = ' + JSON.stringify(anim) + ';\nwindow.TY = ' + JSON.stringify(Object.fromEntries([100, 140, 175, 180, 212].map((f) => [f, 600 + tY(f)]))) + ';\n');
console.log('layers', L.length);
