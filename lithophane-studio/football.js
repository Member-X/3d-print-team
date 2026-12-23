// An American football lying on its side in a cradle stand.
// The body is built (and printed) standing on one end: its long axis is print Z, the photo faces -Y,
// and print +X becomes the underside once it is laid down. That end is left open for printing
// and closed afterwards with the end cap.
import { clamp, inArc, sample, sweep, finish, CABLE_DEPTH } from './geometry.js';

const LEAN = 48 * Math.PI / 180;   // steepest the long sides close in: about the limit without supports
const LIP = 5;           // how far the end cap plugs into the body
const FLOOR = 10;

export function footballDims(p) {
  const pocketR = p.lightDia / 2 + 0.8;
  const hole = pocketR + 3.2;                                  // opening in the belly, over the stand's collar
  const Rm = Math.max(p.fbDia / 2, hole / 0.62);               // inside radius at the fattest point
  const Lh = clamp(p.fbLength / 2, Rm * 1.4, Rm * 2);          // inside half length
  const rn = 0.22 * Rm;                                        // radius of the rounded nose
  const cos = Math.cos(LEAN), sin = Math.sin(LEAN);
  // arc through the middle, a short straight run, then the rounded nose
  const rho = (Lh - (cos / sin) * Rm + rn * (cos * cos / sin - 1 + sin)) / (sin - (1 - cos) * cos / sin);
  const run = (Rm - rho * (1 - cos) - rn * cos) / sin;
  const sA = rho * sin, rA = Rm - rho * (1 - cos);
  const sN = Lh - rn;
  // inside radius at distance s from the middle
  const radius = s => {
    s = Math.abs(s);
    if (s <= sA) return Rm - rho + Math.sqrt(rho * rho - s * s);
    if (s <= sA + run * cos) return rA - (s - sA) * sin / cos;
    return Math.sqrt(Math.max(0, rn * rn - (s - sN) ** 2));
  };
  const rCut = clamp(0.42 * Rm, rn * cos + 1, rA - 1);
  const sCut = sA + (rA - rCut) * cos / sin;
  const mid = sCut, H = sCut + Lh;                             // mid = fattest point, above the cut
  const t = p.borderT;
  // stand: a saddle shaped like the underside of the ball
  const low = FLOOR + p.lightHeight + 2;
  const axisZ = low + Rm + p.maxT + p.clearance;
  const baseR = hole * 1.42 + 7;
  return { pocketR, hole, Rm, Lh, rn, rho, run, sA, rA, sN, radius, rCut, sCut, mid, H, low, axisZ, baseR,
    total: axisZ + Rm + t + (p.laces === 'top' ? 1.4 : 0), rMax: Lh + t, overhang: 48, bottomRaised: false,
    ballRaised: Rm > p.fbDia / 2 + 0.01 };
}

export function footballArea(p) {
  const d = footballDims(p);
  return { width: Math.min(p.fbPhotoW, 1.55 * d.Lh), height: Math.min(p.fbPhotoH, 1.75 * d.Rm) };
}

// Inside surface from the cut up to the tip: [r, z, normal r, normal z].
function meridian(d, res) {
  const pts = [], cos = Math.cos(LEAN), sin = Math.sin(LEAN);
  const add = (r, s, nr, nz) => pts.push([r, d.mid + s, nr, nz]);
  const line = (s0, s1, sign) => {
    const n = Math.max(2, Math.ceil(Math.abs(s1 - s0) / cos / res));
    for (let i = 0; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      add(d.radius(s), s, cos, sign * sin);
    }
  };
  const arc = (from, to, rad, cr, cs, last) => {
    const n = Math.max(6, Math.ceil(Math.abs(to - from) * rad / res));
    for (let i = 0; i < n + (last ? 1 : 0); i++) {
      const a = from + (to - from) * i / n;
      add(Math.max(0, cr + rad * Math.cos(a)), cs + rad * Math.sin(a), Math.cos(a), Math.sin(a));
    }
  };
  const sEnd = d.sA + d.run * cos;
  if (d.sCut > sEnd) arc(-Math.acos(d.rCut / d.rn), -LEAN, d.rn, 0, -d.sN, false);
  line(-Math.min(d.sCut, sEnd), -d.sA, -1);
  arc(-LEAN, LEAN, d.rho, d.Rm - d.rho, 0, false);
  line(d.sA, sEnd, 1);
  arc(LEAN, Math.PI / 2, d.rn, 0, d.sN, true);
  pts[pts.length - 1][0] = 0;
  return pts;
}

export function buildFootball(p, images, res) {
  const d = footballDims(p), area = footballArea(p);
  const rows = meridian(d, res), M = rows.length - 1;
  const N = Math.max(120, Math.ceil(2 * Math.PI * d.Rm / res));
  const smooth = (v, over) => clamp(v / over, 0, 1);

  const thickness = (phi, r, z) => {
    let t = p.borderT;
    const c = Math.cos(phi), img = c > 0 ? images.front : images.back;
    if (img && Math.abs(c) > 0.15) {
      const x = (z - d.mid) * (c > 0 ? 1 : -1), y = -r * Math.sin(phi);
      const edge = Math.min(area.width / 2 - Math.abs(x), area.height / 2 - Math.abs(y));
      if (edge > 0) {
        const v = sample(img, x / area.width + 0.5, y / area.height + 0.5);
        t += (p.maxT - v * (p.maxT - p.minT) - t) * smooth(edge, 1.2);
      }
    }
    if (p.laces !== 'none') {
      const at = { top: -Math.PI / 2, front: 0, back: Math.PI }[p.laces] ?? -Math.PI / 2;
      const a = Math.abs(Math.atan2(Math.sin(phi - at), Math.cos(phi - at))) * r;
      const s = z - d.mid, L = d.Lh * 0.4;
      const bar = (x, halfX, y, halfY) => smooth(Math.min(halfX - x, halfY - y), 0.6);
      const gap = 2 * L / 8, k = clamp(Math.round(s / gap + 3.5), 0, 7);
      t += 1.4 * Math.max(bar(a, 1.8, Math.abs(s), L), bar(a, 9, Math.abs(s - (k - 3.5) * gap), 1.7));
    }
    return t;
  };
  // the opening underneath, with a pointed top (towards print +Z) so it prints without supports
  const inHole = (phi, r, z) => {
    if (Math.sin(phi) <= 0) return false;
    const y = Math.abs(r * Math.cos(phi)), s = z - d.mid, h = d.hole;
    return y * y + s * s < h * h || (s > h * Math.SQRT1_2 && y + s < h * Math.SQRT2);
  };

  const pos = [], tags = [];
  const grids = [false, true].map(outer => {
    const ids = [];
    for (let j = 0; j <= M; j++) {
      const [r, z, nr, nz] = rows[j], ring = [];
      for (let i = 0; i < N; i++) {
        if (j === M && i > 0) { ring.push(ring[0]); continue; }
        const phi = i / N * 2 * Math.PI;
        let rr = r, zz = z, tag = -1;
        if (outer) {
          tag = j === M ? p.borderT : thickness(phi, r, z);
          rr = Math.max(0, r + tag * nr); zz = z + tag * nz;
          if (j === 0) { rr = r + tag / nr; zz = 0; }      // flat end to sit on the plate
          else zz = Math.max(zz, 0.05);
          if (j === M) rr = 0;
        }
        ring.push(pos.length / 3);
        pos.push(rr * Math.sin(phi), -rr * Math.cos(phi), zz);
        tags.push(tag);
      }
      ids.push(ring);
    }
    return ids;
  });
  const [IN, OUT] = grids;
  const idx = [];
  const tri = (a, b, c) => { if (a !== b && b !== c && a !== c) idx.push(a, b, c); };
  const kept = new Uint8Array(M * N);
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
    const [r0, z0] = rows[j], [r1, z1] = rows[j + 1];
    kept[j * N + i] = inHole((i + 0.5) / N * 2 * Math.PI, (r0 + r1) / 2, (z0 + z1) / 2) ? 0 : 1;
  }
  const has = (j, i) => j >= 0 && j < M && kept[j * N + (i + N) % N];
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
    if (!kept[j * N + i]) continue;
    const k = (i + 1) % N;
    const cell = [[j, i], [j, k], [j + 1, k], [j + 1, i]];
    const o = cell.map(([a, b]) => OUT[a][b]), n = cell.map(([a, b]) => IN[a][b]);
    tri(o[0], o[1], o[2]); tri(o[0], o[2], o[3]);
    tri(n[0], n[2], n[1]); tri(n[0], n[3], n[2]);
    // close the wall wherever it ends: around the cut and around the opening
    const next = [has(j - 1, i), has(j, i + 1), has(j + 1, i), has(j, i - 1)];
    for (let e = 0; e < 4; e++) {
      const f = (e + 1) % 4;
      if (next[e] || o[e] === o[f]) continue;
      tri(o[f], o[e], n[e]); tri(o[f], n[e], n[f]);
    }
  }
  // drop the points that were inside the opening
  const map = new Int32Array(pos.length / 3).fill(-1), P = [], T = [];
  const I = idx.map(v => {
    if (map[v] < 0) { map[v] = P.length / 3; P.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]); T.push(tags[v]); }
    return map[v];
  });
  return finish(P, I, T);
}

// The rounded end that plugs into the open end. Prints lip down, tip up.
export function buildEndCap(p, res) {
  const d = footballDims(p), t = p.borderT, c = p.clearance;
  const cos = Math.cos(LEAN), sin = Math.sin(LEAN), tan = sin / cos;
  const z = s => LIP + s - d.sCut;                        // s = distance from the ball's middle
  const sEnd = d.sA + d.run * cos;
  const pts = [];
  const onCone = d.sCut < sEnd;
  if (onCone) pts.push([d.rCut + t / cos, LIP]);
  const start = onCone ? LEAN : Math.acos(d.rCut / d.rn);
  for (let i = 0; i <= 24; i++) {
    const a = start + (Math.PI / 2 - start) * i / 24;
    pts.push([i === 24 ? 0 : (d.rn + t) * Math.cos(a), z(d.sN + (d.rn + t) * Math.sin(a))]);
  }
  for (let i = 0; i <= 24; i++) {
    const a = Math.PI / 2 - (Math.PI / 2 - start) * i / 24;
    pts.push([i === 0 ? 0 : d.rn * Math.cos(a), z(d.sN + d.rn * Math.sin(a))]);
  }
  const lipIn = d.rCut - c - 1.6;
  pts.push([lipIn, LIP + (d.rCut - lipIn) / tan], [lipIn, 0], [d.rCut - c, 0], [d.rCut - c, LIP]);
  return sweep(() => pts, res / d.rCut);
}

// Stand: light pocket, a collar that pokes up into the ball, and a saddle it rests in.
export function buildCradle(p, res) {
  const d = footballDims(p), { pocketR, baseR, low, axisZ } = d;
  const collarOut = pocketR + 1.5, collarH = 4.5;
  const surface = (r, phi) => {
    const x = r * Math.sin(phi), y = r * Math.cos(phi);
    const R = d.radius(x) + p.maxT + p.clearance;
    return axisZ - Math.sqrt(Math.max(0, R * R - y * y));
  };
  const backHalf = r => Math.asin(Math.min(1, 4 / r));
  const holeHalf = backHalf(pocketR);
  const loop = phi => {
    const back = inArc(phi, Math.PI, holeHalf);
    const wall = back ? pocketR + CABLE_DEPTH : pocketR;
    const rim = back ? wall : collarOut, up = back ? 0 : collarH;
    const rh = back ? wall : Math.min(11, pocketR - 2);
    const z0 = r => inArc(phi, Math.PI, backHalf(r)) ? 6 : 0;
    const pts = [[baseR, z0(baseR)]];
    for (let i = 0; i <= 12; i++) { const r = baseR + (rim - baseR) * i / 12; pts.push([r, surface(r, phi)]); }
    const s = surface(rim, phi);
    pts.push([rim, s + up], [wall, surface(wall, phi) + up], [wall, FLOOR], [rh, FLOOR], [rh, z0(rh)]);
    for (let i = 1; i < 16; i++) { const r = rh + (baseR - rh) * i / 16; pts.push([r, z0(r)]); }
    return pts;
  };
  return sweep(loop, res / baseR, [Math.PI - holeHalf, Math.PI + holeHalf]);
}

export function buildFootballParts(p, images, res) {
  const d = footballDims(p), coarse = Math.max(res, 0.5);
  const lay = (x, y, z) => [z - d.mid, y, d.axisZ - x];    // stand it up for printing, lay it down for display
  return [
    { key: 'cup', name: 'Lithophane football', qty: 1, print: buildFootball(p, images, res), place: lay },
    { key: 'cap', name: 'Football end cap', qty: 1, print: buildEndCap(p, coarse), place: (x, y, z) => lay(x, -y, LIP - z) },
    { key: 'base', name: 'Football stand', qty: 1, print: buildCradle(p, coarse), place: (x, y, z) => [x, y, z] },
  ];
}
