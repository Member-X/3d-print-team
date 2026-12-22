// node test.mjs : every part must be watertight, consistently wound and positive volume.
import * as G from './geometry.js';

const img = { w: 64, h: 64, data: Float32Array.from({ length: 4096 }, (_, i) => ((i % 64) ^ (i >> 6)) / 63 % 1) };
const images = { front: img, back: img };
let failed = 0;
function check(label, m) {
  const edges = new Map(), n = m.positions.length / 3;
  for (let i = 0; i < m.indices.length; i += 3) for (let k = 0; k < 3; k++) {
    const key = m.indices[i + k] * n + m.indices[i + (k + 1) % 3];
    edges.set(key, (edges.get(key) || 0) + 1);
  }
  let open = 0, multi = 0;
  for (const [key, c] of edges) {
    if (c > 1) multi++;
    if (!edges.has((key % n) * n + Math.floor(key / n))) open++;
  }
  const vol = G.signedVolume(m.positions, m.indices) / 1000;
  const size = G.bounds(m).size.map(v => v.toFixed(1)).join(' x ');
  const ok = !open && !multi && vol > 0;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label.padEnd(20)} ${size.padEnd(24)} ${vol.toFixed(1)} cm3  open ${open} multi ${multi}`);
}
const cases = {
  default: {},
  small: { height: 90, topDia: 90, bottomDia: 60, light: 'tealight', lightDia: 38, lightHeight: 40, handles: 'square' },
  big: { height: 200, topDia: 160, bottomDia: 90, lightDia: 68, lightHeight: 25, backPhoto: true, mapping: 'wrap', coverage: 80 },
  nohandles: { handles: 'none', lightDia: 68, bottomDia: 50 },
  flared: { bulge: -4, lip: 10 },
  loop: { handles: 'loop' },
  long: { handles: 'classic' },
  angled: { handles: 'square' },
  tall: { height: 200, topDia: 120, bulge: 2, handles: 'scroll' },
  wrap1: { layout: 'wrap' },
  wrap3gap: { layout: 'wrap', wrapGap: 6, wrapTurn: 37, handles: 'loop' },
  wrap8plain: { layout: 'wrap', handles: 'none', maxT: 4 },
  cylinder: { shape: 'cylinder' },
  cylWide: { shape: 'cylinder', cylDia: 180, cylHeight: 210, backPhoto: true },
  football: { shape: 'football' },
  fbFront: { shape: 'football', laces: 'front', fbDia: 150, fbLength: 230 },
  fbPuck: { shape: 'football', laces: 'back', lightDia: 68, lightHeight: 25, backPhoto: true, borderT: 3.2 },
  fbSmall: { shape: 'football', laces: 'none', fbDia: 90, fbLength: 130, light: 'tealight', lightDia: 38, lightHeight: 40 },
  flat: { shape: 'flat' },
  flatWide: { shape: 'flat', flatW: 240, flatH: 200, lightDia: 68, lightHeight: 25 },
  flatNarrow: { shape: 'flat', flatW: 60, flatH: 70 },
  curved: { shape: 'curved' },
  curvedWide: { shape: 'curved', curveR: 110, curveSpan: 180, curveH: 200 },
  curvedTight: { shape: 'curved', curveR: 40, curveSpan: 60, curveH: 80 },
  flat40: { shape: 'flat', lightAngle: 40 },
  flat90: { shape: 'flat', lightAngle: 90 },
  curved40: { shape: 'curved', lightAngle: 40, lightDia: 68 },
  heart: { shape: 'heart' },
  heartBack: { shape: 'heart', backPhoto: true, maxT: 4 },
  heartSmall: { shape: 'heart', heartW: 130, heartD: 45, light: 'tealight', lightDia: 38, lightHeight: 40 },
  heartBig: { shape: 'heart', heartW: 230, heartD: 100, lightDia: 68, lightHeight: 25 },
  bbShirt: { shape: 'bbshirt' },
  bbShirtTrim: { shape: 'bbshirt', trim: true, backPhoto: true },
  bbShirtSmall: { shape: 'bbshirt', shirtW: 130, shirtH: 130, shirtD: 70, trim: true },
  fbShirt: { shape: 'fbshirt' },
  fbShirtTrim: { shape: 'fbshirt', trim: true, backPhoto: true },
  fbShirtBig: { shape: 'fbshirt', shirtW: 240, shirtH: 230, shirtD: 130, trim: true },
  fbShirtSmall: { shape: 'fbshirt', shirtW: 130, shirtH: 130, shirtD: 70, trim: true },
  bbJersey: { shape: 'bbjersey' },
  bbJerseyBig: { shape: 'bbjersey', jerseyW: 240, jerseyH: 230 },
  fbJersey: { shape: 'fbjersey' },
  fbJerseySmall: { shape: 'fbjersey', jerseyW: 100, jerseyH: 110 },
};
for (const [name, over] of Object.entries(cases)) {
  const p = { ...G.DEFAULTS, ...over };
  const count = { wrap1: 1, wrap3gap: 3, wrap8plain: 8 }[name];
  const use = count ? { wrap: Array(count).fill(img) } : images;
  const built = G.buildAll(p, use, 0.8);
  for (const part of built) check(`${name}/${part.key}`, part.print);
  if (count) {
    // how much of the way round carries picture half way up, and is the wall plain under the sockets
    const cup = built[0].print, d = G.dims(p), mid = d.spigot + d.H / 2;
    let photo = 0, all = 0, socket = 0;
    for (let i = 0; i < cup.tags.length; i++) {
      const t = cup.tags[i];
      if (t < 0) continue;
      const x = cup.positions[i * 3], y = cup.positions[i * 3 + 1], z = cup.positions[i * 3 + 2];
      if (Math.abs(z - mid) < 1) { all++; if (Math.abs(t - p.borderT) > 0.02) photo++; }
      if (d.sideH && Math.abs(y) < 4 && z > d.sockZ[0] && z < d.sockZ[1] && Math.abs(t - p.borderT) > 0.02) socket++;
    }
    const good = photo / all > 0.75 && !socket;
    if (!good) failed++;
    console.log(`${good ? 'ok  ' : 'FAIL'} ${name}: ${(100 * photo / all).toFixed(0)}% of the circle has picture, ${socket} raised points under sockets`);
  }
  if (!['trophy', 'cylinder'].includes(p.shape)) continue;
  const d = G.dims(p), { pts, clear } = G.handlePath(p);
  let turn = 0;
  for (let i = 1; i + 1 < pts.length; i++) {
    const a = Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]);
    const b = Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]);
    turn = Math.max(turn, Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))) * 180 / Math.PI);
  }
  console.log(`     height ${d.total.toFixed(0)} mm, overhang ${d.overhang.toFixed(0)} deg, handle clear ${clear}, sharpest handle turn ${turn.toFixed(0)} deg`);
}
check('test strip', G.buildTestStrip(0.8, 3.2));
process.exit(failed ? 1 : 0);
