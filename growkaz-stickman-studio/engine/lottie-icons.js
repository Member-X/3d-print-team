// engine/lottie-icons.js — hand-built Lottie icons (no downloaded files). Each icon is a 400x400 comp at 30 fps,
// centred on (200,200): frames 0..IN are the pop-in, IN..IN+LP is a seamless idle loop.
const hex = (h, a = 1) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255, a];
const st = (k) => ({ a: 0, k });
const EI = { x: [0.3], y: [1] }, EO = { x: [0.45], y: [0] };
const kf = (pairs) => ({ a: 1, k: pairs.map(([t, v], i) => (i < pairs.length - 1 ? { t, s: [].concat(v), i: EI, o: EO } : { t, s: [].concat(v) })) });
const tr = (o = {}) => ({ ty: 'tr', p: o.p || st([0, 0]), a: st([0, 0]), s: o.s || st([100, 100]), r: o.r || st(0), o: o.o || st(100), sk: st(0), sa: st(0) });
const gr = (it, t) => ({ ty: 'gr', it: [...it, tr(t)] });
const rc = (x, y, w, h, r = 0) => ({ ty: 'rc', d: 1, p: st([x, y]), s: st([w, h]), r: st(r) });
const el = (x, y, w, h) => ({ ty: 'el', d: 1, p: st([x, y]), s: st([w, h]) });
const fl = (c, o = 100) => ({ ty: 'fl', c: st(hex(c)), o: st(o), r: 1 });
const sk = (c, w) => ({ ty: 'st', c: st(hex(c)), o: st(100), w: st(w), lc: 2, lj: 2, ml: 4 });
const tm = (e) => ({ ty: 'tm', s: st(0), e, o: st(0), m: 1 });
const sh = (v, c = true, smooth = 0) => {
  const n = v.length, I = [], O = [];
  for (let i = 0; i < n; i++) {
    if (!smooth || (!c && (i === 0 || i === n - 1))) { I.push([0, 0]); O.push([0, 0]); continue; }
    const p = v[(i - 1 + n) % n], q = v[(i + 1) % n], d = [(q[0] - p[0]) * smooth, (q[1] - p[1]) * smooth];
    I.push([-d[0], -d[1]]); O.push(d);
  }
  return { ty: 'sh', ks: st({ c, v, i: I, o: O }) };
};
// a cyclic keyframe list over the idle loop: vals[0], vals[1], ... back to vals[0]
const loopK = (IN, LP, vals) => kf([...vals.map((v, i) => [IN + (i * LP) / vals.length, v]), [IN + LP, vals[0]]]);
const POP = (IN) => kf([[0, [0, 0, 100]], [Math.round(IN * 0.6), [116, 116, 100]], [IN, [100, 100, 100]]]);

const NAVY = '#22304F', SH = '#000000';
const comp = (nm, IN, LP, shapes, popIt = true) => ({
  IN, LP,
  data: { v: '5.12.2', fr: 30, ip: 0, op: IN + LP + 1, w: 400, h: 400, nm, ddd: 0, assets: [],
    layers: [{ ddd: 0, ind: 1, ty: 4, nm, sr: 1, ip: 0, op: IN + LP + 1, st: 0, bm: 0, ao: 0,
      ks: { o: st(100), r: st(0), p: st([200, 200, 0]), a: st([0, 0, 0]), s: popIt ? POP(IN) : st([100, 100, 100]) }, shapes }] },
});
const shadow = (w = 220) => gr([el(0, 165, w, 26), fl(SH, 12)]);

const star = (ro, ri) => [...Array(10)].map((_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? ri : ro; return [Math.cos(a) * r, Math.sin(a) * r]; });
const drop = [[0, -150], [38, -80], [78, 10], [70, 80], [0, 125], [-70, 80], [-78, 10], [-38, -80]];
const flame = [[0, -150], [52, -60], [84, 25], [58, 98], [0, 125], [-58, 98], [-84, 25], [-52, -60]];
const arrowUp = [[0, -140], [120, -10], [48, -10], [48, 125], [-48, 125], [-48, -10], [-120, -10]];
const heart = [[0, -55], [60, -125], [140, -75], [118, 20], [0, 125], [-118, 20], [-140, -75], [-60, -125]];

export const ICONS = {
  check: comp('check', 14, 60, [
    gr([sh([[-62, 4], [-18, 48], [66, -46]], false), sk('#FFFFFF', 32), tm(kf([[8, 0], [20, 100]]))]),
    gr([el(0, 0, 270, 270), fl('#34C77B')], { s: loopK(14, 60, [[100, 100], [106, 106]]) }),
    gr([el(0, 10, 270, 270), fl('#1F8F55')]), shadow(),
  ]),
  cross: comp('cross', 10, 60, [
    gr([
      gr([sh([[-110, -110], [110, 110]], false), sk('#E5484D', 50), tm(kf([[0, 0], [7, 100]]))]),
      gr([sh([[110, -110], [-110, 110]], false), sk('#E5484D', 50), tm(kf([[5, 0], [12, 100]]))]),
    ], { r: loopK(10, 60, [-4, 4]) }),
  ], false),
  flame: comp('flame', 13, 18, [
    gr([
      gr([sh(flame.map(([x, y]) => [x * 0.55, y * 0.55 + 40]), true, 0.2), fl('#FFD25A')]),
      gr([sh(flame, true, 0.2), fl('#FF8A3D')]),
    ], { s: loopK(13, 18, [[100, 100], [93, 108]]), p: loopK(13, 18, [[0, 0], [0, -4]]) }), shadow(160),
  ]),
  warn: comp('warn', 13, 40, [
    gr([
      gr([el(0, 78, 36, 36), fl(NAVY)]), gr([rc(0, -10, 32, 120, 16), fl(NAVY)]),
      gr([sh([[0, -140], [150, 115], [-150, 115]], true), sk('#FFC531', 36), fl('#FFC531')]),
    ], { r: kf([[13, 0], [17, -8], [21, 7], [25, -4], [29, 0], [53, 0]]) }), shadow(),
  ]),
  star: comp('star', 15, 40, [
    gr([gr([sh(star(150, 64), true), sk('#FFC531', 20), fl('#FFD25A')])],
      { r: kf([[0, -90], [15, 0], [55, 0]]), s: loopK(15, 40, [[100, 100], [108, 108]]) }), shadow(180),
  ]),
  up: comp('up', 13, 36, [
    gr([gr([sh(arrowUp, true), sk('#34C77B', 24), fl('#34C77B')])], { p: loopK(13, 36, [[0, 0], [0, -22]]) }), shadow(160),
  ]),
  down: comp('down', 13, 36, [
    gr([gr([sh(arrowUp.map(([x, y]) => [x, -y]), true), sk('#E5484D', 24), fl('#E5484D')])], { p: loopK(13, 36, [[0, 0], [0, 22]]) }), shadow(160),
  ]),
  drop: comp('drop', 13, 40, [
    gr([
      gr([el(-30, 40, 34, 60), fl('#FFFFFF', 70)]),
      gr([sh(drop, true, 0.2), fl('#4D9DFF')]),
    ], { s: loopK(13, 40, [[100, 100], [108, 92]]) }), shadow(150),
  ]),
  heart: comp('heart', 13, 30, [
    gr([gr([el(-60, -60, 40, 40), fl('#FFFFFF', 60)]), gr([sh(heart, true, 0.18), fl('#FF5A6E')])],
      { s: kf([[13, [100, 100]], [18, [114, 114]], [23, [100, 100]], [27, [108, 108]], [32, [100, 100]], [43, [100, 100]]]) }), shadow(180),
  ]),
  bulb: comp('bulb', 13, 30, [
    gr([...[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI + (i * Math.PI) / 6; return gr([sh([[Math.cos(a) * 150, Math.sin(a) * 150 - 40], [Math.cos(a) * 185, Math.sin(a) * 185 - 40]], false), sk('#FFC531', 18)]); })],
      { o: loopK(13, 30, [100, 25]) }),
    gr([rc(0, 105, 80, 18, 9), fl('#7A8CAB')]), gr([rc(0, 80, 96, 40, 10), fl('#A9BAD4')]),
    gr([el(-38, -70, 34, 50), fl('#FFFFFF', 70)]),
    gr([el(0, -40, 200, 200), fl('#FFD25A')]), shadow(150),
  ]),
  clock: comp('clock', 13, 60, [
    gr([el(0, 0, 26, 26), fl(NAVY)]),
    gr([sh([[0, 0], [0, -95]], false), sk('#E5484D', 14)], { r: kf([[0, 0], [73, 360]]) }),
    gr([sh([[0, 0], [55, 0]], false), sk(NAVY, 18)]),
    gr([el(0, 0, 270, 270), sk(NAVY, 22), fl('#FFFFFF')]), shadow(),
  ]),
  coin: comp('coin', 13, 40, [
    gr([
      gr([rc(-40, -30, 22, 110, 11), fl('#FFFFFF', 55)]),
      gr([el(0, 0, 190, 190), sk('#D9A21B', 16)]),
      gr([el(0, 0, 260, 260), fl('#FFC531')]),
      gr([el(10, 6, 260, 260), fl('#D9A21B')]),
    ], { s: loopK(13, 40, [[100, 100], [12, 100]]) }), shadow(),
  ]),
};
