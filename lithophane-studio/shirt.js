// Rounded (3D) jerseys: a hollow shirt-shaped shell that prints standing on its hem and sits over a
// light in an oval base. Optional color strips print flat and glue on. Pure geometry, no DOM.
import { clamp, sample, sweep, finish, ribbon, merge, CABLE_DEPTH } from './geometry.js';

const DEG = Math.PI / 180;
export const isShirt = p => p.shape === 'bbshirt' || p.shape === 'fbshirt';

const ROUND = 2.6;                    // cross-section: 2 = oval, higher = boxier
const FRONT = 80 * DEG;               // the front photo reaches this far round from the middle
const BACK = 86 * DEG;                // the back photo starts here and runs round the back
const GROOVE = 4;                     // how far the hem drops into the base
const FLOOR = 10;                     // under the light
const TRIM = { w: 5, t: 0.8 };

// superellipse radius at angle phi (0 = front), half width a, half depth b
const radius = (phi, a, b) => (Math.abs(Math.sin(phi) / a) ** ROUND + Math.abs(Math.cos(phi) / b) ** ROUND) ** (-1 / ROUND);
const wrapPi = a => Math.atan2(Math.sin(a), Math.cos(a));

export function shirtDims(p) {
  const H = p.shirtH, half = p.shirtW / 2, football = p.shape === 'fbshirt';
  const c = p.clearance, pocketR = p.lightDia / 2 + 0.4;
  // the back of the hem must clear the light and its cable channel
  const least = pocketR + CABLE_DEPTH + 3 + c;
  const depth = Math.max(p.shirtD / 2, least);
  const armpit = 0.55 * H;
  let body, raw, shoulder;
  if (football) {                     // straight sides and a soft shoulder; the sleeves are separate tubes
    body = Math.max(0.65 * half, least + 4);
    const neck = 0.33 * half, zs = 0.74 * H;
    raw = z => (z <= zs ? body : neck + (body - neck) * (1 - clamp((z - zs) / (H - zs), 0, 1) ** 1.8));
  } else {                            // tank top: narrows in from the armpit to the straps
    body = Math.max(0.8 * half, least + 4);
    const strap = body * 0.64;
    raw = z => (z <= armpit ? body : strap + (body - strap) * (1 - clamp((z - armpit) / (H - armpit), 0, 1)) ** 1.8);
  }
  // rounded off a little so there are no hard creases
  const a = z => (raw(clamp(z - 4, 0, H)) + raw(z) + raw(clamp(z + 4, 0, H))) / 3;
  const tip = football ? Math.max(half, body + 20) : body;
  const b = z => depth * (1 - 0.5 * clamp((z - armpit) / (H - armpit), 0, 1) ** 2);
  const dip = (football ? 0.1 : 0.2) * H;
  const top = phi => {
    const f = Math.cos(phi);
    if (football) return f > 0 ? H - dip * (1 - Math.abs(Math.sin(phi))) : H;     // V neck
    return H - (f > 0 ? dip : 0.07 * H) * f * f;                                   // scoop neck
  };
  let widest = tip, lean = 0;
  for (let i = 0; i <= 100; i++) {
    const z = H * i / 100, q = Math.min(H, z + 1);
    widest = Math.max(widest, a(z));
    if (q > z) lean = Math.max(lean, Math.abs(a(q) - a(z)) / (q - z), Math.abs(b(q) - b(z)) / (q - z));
  }
  const baseTop = FLOOR + p.lightHeight + 1;
  const seat = baseTop - GROOVE;      // height of the hem when assembled
  return { H, half, tip, football, body, depth, armpit, a, b, top, widest, dip, pocketR, baseTop, seat,
    total: seat + H, rMax: Math.max(widest + p.borderT, depth) + 6, overhang: Math.atan(lean) / DEG };
}

// ---------- football sleeves ----------
// Top and bottom edges seen from the front, from the shoulder (inside the body) to the cuff.
// x runs from the body side (0) to the sleeve tip (1) past fixed points; z is a share of the height.
const UPPER = [[0.40, 0.955], [0.68, 0.915], [0.87, 0.80], [0.97, 0.68], [1.0, 0.62]];
const LOWER = [[0.50, 0.72], [0.60, 0.67], [0.66, 0.63], [0.69, 0.59], [0.70, 0.555]];

function spline(pts, u) {             // smooth curve through the points, u from 0 to 1
  const n = pts.length - 1, t = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(t)), f = t - i;
  return [0, 1].map(k => {
    const a = pts[Math.max(0, i - 1)][k], b = pts[i][k], c = pts[i + 1][k], e = pts[Math.min(n, i + 2)][k];
    return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - e + f * (3 * (b - c) + e - a)));
  });
}

// how far out the body wall is at depth y and height z
const wallX = (d, y, z) => d.a(z) * Math.max(0, 1 - Math.abs(y / d.b(z)) ** ROUND) ** (1 / ROUND);

// A point on a sleeve: u along it, th round it (0 = top). inset moves it inwards for the inner skin.
function sleevePoint(d, side, u, th, inset = 0) {
  const at = ([x, z]) => [x * d.tip, z * d.H];
  const U = at(spline(UPPER, u)), L = at(spline(LOWER, u));
  const half = Math.hypot(U[0] - L[0], U[1] - L[1]) / 2, k = Math.max(0, half - inset) / half;
  const mid = (U[1] + L[1]) / 2;
  const deep = d.b(mid) * (0.9 - 0.12 * u) - inset;
  const round = v => Math.sign(v) * Math.abs(v) ** (2 / 2.3);
  const c = round(Math.cos(th)) * k / 2, y = -round(Math.sin(th)) * deep;
  const z = mid + (U[1] - L[1]) * c;
  // anything that would end up inside the jersey is pressed flat against its wall
  const x = Math.max((U[0] + L[0]) / 2 + (U[0] - L[0]) * c, wallX(d, y, z) - 0.8 + 0.3 * u - 0.05 * inset);
  return [side * x, y, z];
}

function sleeve(p, d, side, res) {
  const along = Math.max(16, Math.ceil(0.55 * d.H / res)), round = Math.max(40, Math.ceil(4 * d.depth / res));
  const pos = [], idx = [];
  for (const inset of [0, p.borderT]) {
    for (let i = 0; i <= along; i++) for (let j = 0; j < round; j++) {
      pos.push(...sleevePoint(d, side, i / along, 2 * Math.PI * j / round, inset));
    }
  }
  const at = (skin, i, j) => skin * (along + 1) * round + i * round + (j % round);
  const quad = (a, b, c, e) => (side > 0 ? idx.push(a, b, c, a, c, e) : idx.push(a, c, b, a, e, c));
  for (let j = 0; j < round; j++) {
    for (let i = 0; i < along; i++) {
      quad(at(0, i, j), at(0, i, j + 1), at(0, i + 1, j + 1), at(0, i + 1, j));
      quad(at(1, i, j + 1), at(1, i, j), at(1, i + 1, j), at(1, i + 1, j + 1));
    }
    quad(at(0, along, j), at(0, along, j + 1), at(1, along, j + 1), at(1, along, j));   // cuff rim
    quad(at(1, 0, j), at(1, 0, j + 1), at(0, 0, j + 1), at(0, 0, j));                   // shoulder end
  }
  return finish(pos, idx, null);
}

// the strip round a cuff, starting underneath
function cuffWalk(d, side) {
  const u = 0.91, at = th => sleevePoint(d, side, u, th);
  const pts = [];
  for (let i = 0; i <= 720; i++) {
    const th = Math.PI + 2 * Math.PI * i / 720, P = at(th);
    if (pts.length && Math.hypot(...sub(P, pts[pts.length - 1].P)) < 2) continue;
    const along = sub(sleevePoint(d, side, u + 0.01, th), sleevePoint(d, side, u - 0.01, th));
    const around = sub(at(th + 0.01), at(th - 0.01));
    let N = unit(cross(around, along));
    const middle = sleevePoint(d, side, u, 0).map((v, k) => (v + sleevePoint(d, side, u, Math.PI)[k]) / 2);
    if (dot(N, sub(P, middle)) < 0) N = [-N[0], -N[1], -N[2]];
    pts.push({ P, N });
  }
  return pts;
}

// a point on the outside of the plain wall
function surface(p, d, phi, z) {
  const r = radius(phi, d.a(z), d.b(z));
  const lo = Math.max(0, z - 0.5), hi = Math.min(d.H, z + 0.5);
  const slope = (radius(phi, d.a(hi), d.b(hi)) - radius(phi, d.a(lo), d.b(lo))) / (hi - lo);
  const out = r + p.borderT * Math.hypot(1, slope);
  return [out * Math.sin(phi), -out * Math.cos(phi), z];
}

// distance round the back of the body, from where the back photo starts
function backArc(d) {
  const n = 720, table = [0];
  const at = phi => { const r = radius(phi, d.body, d.depth); return [r * Math.sin(phi), -r * Math.cos(phi)]; };
  let last = at(BACK);
  for (let i = 1; i <= n; i++) {
    const q = at(BACK + (2 * Math.PI - 2 * BACK) * i / n);
    table.push(table[i - 1] + Math.hypot(q[0] - last[0], q[1] - last[1]));
    last = q;
  }
  const length = table[n];
  return { length, at: phi => {
    const t = clamp((phi - BACK) / (2 * Math.PI - 2 * BACK), 0, 1) * n, i = Math.min(n - 1, Math.floor(t));
    return table[i] + (table[i + 1] - table[i]) * (t - i);
  } };
}

export function shirtArea(p, face = 'front') {
  const d = shirtDims(p);
  const z1 = p.marginBottom, z2 = Math.max(z1 + 10, d.H - p.marginTop);
  const width = face === 'back' ? backArc(d).length : 2 * d.body * Math.sin(FRONT);
  return { width, height: z2 - z1, z1, z2 };
}

export function buildShell(p, images, res) {
  const d = shirtDims(p), front = shirtArea(p), back = shirtArea(p, 'back'), arc = backArc(d);
  const rows = Math.ceil(d.H / res);
  // plain where the sleeves join: nothing this far out above the cuffs
  const reach = (r, turn, z) => (d.football && z > 0.53 * d.H ? 0.5 * d.tip - Math.abs(r * Math.sin(turn)) : Infinity);
  const thickness = (phi, r, z, top) => {
    const turn = wrapPi(phi);
    // plain under the color strips, so they glue down flat
    const strap = !d.football && z > d.armpit - 2 ? Math.abs(Math.abs(turn) - 90 * DEG) * r - TRIM.w / 2 - 1 : Infinity;
    const up = Math.min(z - front.z1, top - Math.max(p.marginTop, TRIM.w + 2) - z, strap);
    let v, edge;
    if (images.front && Math.abs(turn) < FRONT) {
      const x = r * Math.sin(turn);
      edge = Math.min((FRONT - Math.abs(turn)) * r, up, reach(r, turn, z));
      if (edge > 0) v = sample(images.front, x / front.width + 0.5, (z - front.z1) / front.height);
    } else if (images.back && Math.abs(turn) > BACK) {
      const s = arc.at((phi + 2 * Math.PI) % (2 * Math.PI));
      edge = Math.min(s, arc.length - s, up, reach(r, turn, z));
      if (edge > 0) v = sample(images.back, s / arc.length, (z - back.z1) / back.height);
    }
    if (v === undefined) return p.borderT;
    return p.borderT + (p.maxT - v * (p.maxT - p.minT) - p.borderT) * clamp(edge / 1.2, 0, 1);
  };
  const loop = phi => {
    const top = d.top(phi), outer = [], inner = [];
    for (let i = 0; i <= rows; i++) {
      const z = top * i / rows, r = radius(phi, d.a(z), d.b(z));
      const q = Math.min(d.H, z + 0.5), slope = (radius(phi, d.a(q), d.b(q)) - r) / (q - z || 1);
      const t = thickness(phi, r, z, top);
      outer.push([r + t * Math.hypot(1, slope), z, t]);
      inner.push([r, z]);
    }
    return [...outer, ...inner.reverse()];
  };
  const trunk = sweep(loop, res / Math.max(d.body, d.depth));
  return d.football ? merge([trunk, sleeve(p, d, 1, res), sleeve(p, d, -1, res)]) : trunk;
}

// Oval base: a groove for the hem, the light in the middle, its cable out of the back.
function buildShirtBase(p, res) {
  const d = shirtDims(p), c = p.clearance;
  const backHalf = r => Math.asin(Math.min(1, 4 / r));    // 8 mm wide cable path
  const slot = backHalf(d.pocketR);
  const loop = phi => {
    const hem = radius(phi, d.a(0), d.b(0));
    const ri = hem - c, ro = hem + p.borderT + c, out = ro + 3;
    const back = Math.abs(wrapPi(phi - Math.PI)) < slot;
    const wall = back ? d.pocketR + CABLE_DEPTH : d.pocketR;
    const rh = back ? wall : Math.min(11, d.pocketR - 2);
    const z0 = r => (Math.abs(wrapPi(phi - Math.PI)) < backHalf(r) ? 6 : 0);
    const top = d.baseTop, groove = top - GROOVE;
    const pts = [[out, z0(out)], [out, top - 1], [out - 1, top], [ro, top], [ro, groove], [ri, groove], [ri, top],
      [wall, top], [wall, FLOOR], [rh, FLOOR], [rh, z0(rh)]];
    for (let i = 1; i < 16; i++) { const r = rh + (out - rh) * i / 16; pts.push([r, z0(r)]); }
    return pts;
  };
  return sweep(loop, res / d.widest, [Math.PI - slot, Math.PI + slot]);
}

// ---------- glue-on color strips ----------
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// Paths are lists of [phi, z] on the jersey.
function stripPaths(p, d) {
  const collar = (from, to) => Array.from({ length: 91 }, (_, i) => {
    const phi = from + (to - from) * i / 90;
    return [phi, d.top(phi) - TRIM.w / 2 - 0.5];
  });
  const paths = [collar(-90 * DEG, 90 * DEG), collar(90 * DEG, 270 * DEG)];
  if (!d.football) {
    for (const side of [1, -1]) {       // armhole: up each side from the armpit to the strap
      paths.push(Array.from({ length: 41 }, (_, i) =>
        [side * 90 * DEG, d.armpit + 2 + (d.H - TRIM.w - d.armpit - 2) * i / 40]));
    }
  }
  return paths;
}

// Points about 2 mm apart along a path, with the surface normal at each.
function walk(p, d, path) {
  const pts = path.map(([phi, z]) => ({ phi, z, P: surface(p, d, phi, z) }));
  const keep = [pts[0]];
  for (const q of pts.slice(1)) if (Math.hypot(...sub(q.P, keep[keep.length - 1].P)) >= 2) keep.push(q);
  return keep.map(({ phi, z, P }) => {
    const u = sub(surface(p, d, phi + 0.002, z), surface(p, d, phi - 0.002, z));
    const v = sub(surface(p, d, phi, Math.min(d.H, z + 0.5)), surface(p, d, phi, z - 0.5));
    let N = unit(cross(u, v));
    if (N[0] * Math.sin(phi) - N[1] * Math.cos(phi) < 0) N = [-N[0], -N[1], -N[2]];
    return { P, N };
  });
}

// Lay a strip out flat: same length, same left and right bends, so it wraps back onto the jersey.
function flatten(walked) {
  const out = [[0, 0]];
  let heading = 0;
  for (let i = 1; i < walked.length; i++) {
    if (i > 1) {
      const { P, N } = walked[i - 1];
      const flat = v => { const k = dot(v, N); return unit([v[0] - N[0] * k, v[1] - N[1] * k, v[2] - N[2] * k]); };
      const a = flat(sub(P, walked[i - 2].P)), b = flat(sub(walked[i].P, P));
      heading += Math.atan2(dot(cross(a, b), N), dot(a, b));
    }
    const len = Math.hypot(...sub(walked[i].P, walked[i - 1].P)), last = out[i - 1];
    out.push([last[0] + len * Math.cos(heading), last[1] + len * Math.sin(heading)]);
  }
  // turn it so its two ends lie level
  const end = out[out.length - 1], a = -Math.atan2(end[1], end[0]);
  return out.map(([x, y]) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]);
}

// the same strip as it sits on the jersey, for the preview
function fitted(walked) {
  const pos = [], idx = [], n = walked.length;
  walked.forEach(({ P, N }, i) => {
    const T = unit(sub(walked[Math.min(n - 1, i + 1)].P, walked[Math.max(0, i - 1)].P));
    const S = unit(cross(N, T));
    for (const [s, h] of [[1, 0.1], [-1, 0.1], [-1, 0.1 + TRIM.t], [1, 0.1 + TRIM.t]]) {
      pos.push(...P.map((v, k) => v + S[k] * s * TRIM.w / 2 + N[k] * h));
    }
  });
  const quad = (a, b, c, e) => idx.push(a, b, c, a, c, e);
  for (let i = 0; i + 1 < n; i++) for (let k = 0; k < 4; k++) {
    quad(i * 4 + k, i * 4 + (k + 1) % 4, i * 4 + 4 + (k + 1) % 4, i * 4 + 4 + k);
  }
  quad(0, 3, 2, 1);
  quad(n * 4 - 4, n * 4 - 3, n * 4 - 2, n * 4 - 1);
  return finish(pos, idx, null);
}

function buildStrips(p) {
  const d = shirtDims(p);
  const walked = stripPaths(p, d).map(path => walk(p, d, path));
  if (d.football) walked.push(cuffWalk(d, 1), cuffWalk(d, -1));
  let y = 0;
  const flat = walked.map(w => {        // laid side by side on one plate
    const pts = flatten(w);
    const ys = pts.map(q => q[1]), xs = pts.map(q => q[0]);
    const lo = Math.min(...ys), mid = (Math.min(...xs) + Math.max(...xs)) / 2;
    const placed = pts.map(q => [q[0] - mid, q[1] - lo + y]);
    y += Math.max(...ys) - lo + TRIM.w + 4;
    return ribbon(placed, placed.map(() => TRIM.w), TRIM.t);
  });
  return { print: merge(flat), shown: merge(walked.map(fitted)) };
}

export function buildShirtParts(p, images, res) {
  const d = shirtDims(p), coarse = Math.max(res, 0.6);
  const parts = [
    { key: 'cup', name: 'Jersey lithophane', qty: 1, print: buildShell(p, images, res),
      place: (x, y, z) => [x, y, z + d.seat] },
    { key: 'base', name: 'Jersey base', qty: 1, print: buildShirtBase(p, coarse), place: (x, y, z) => [x, y, z] },
  ];
  if (p.trim) {
    const strips = buildStrips(p);
    parts.push({ key: 'trim', name: 'Color strips', qty: 1, print: strips.print, shown: strips.shown,
      place: (x, y, z) => [x, y, z + d.seat] });
  }
  return parts;
}
