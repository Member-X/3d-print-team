// Heart lamp: a hollow, puffy 3D heart with a short collar at its point, standing in a pedestal that
// holds the light. Pure geometry, no DOM.
import { clamp, sample, sweep, finish, CABLE_DEPTH } from './geometry.js';

export const isHeart = p => p.shape === 'heart';

const LOBE = 0.46;        // lobe centres sit this far out, as a share of the lobe radius
const RISE = 1.75;        // and this high above the point
const NOTCH = 8;          // rounds off the dip between the lobes
const COLLAR = 8;         // drops into the pedestal
const OPENING = 0.15;     // half the opening at the point, as a share of the width
const FLOOR = 10;         // room under the light
const CONE = 11;          // between the light pocket and the collar socket

export function heartDims(p) {
  const W = p.heartW, r = W / (2 * (1 + LOBE)), c = LOBE * r, zc = RISE * r, H = zc + r;
  const dist = Math.hypot(c, zc), side = Math.atan2(c, zc) + Math.asin(r / dist);   // side angle from upright
  const len = Math.sqrt(dist * dist - r * r), xt = len * Math.sin(side), zt = len * Math.cos(side);
  const xw = OPENING * W, zCut = xw / Math.tan(side);
  const top = x => {
    const a = Math.abs(x), s = a < NOTCH ? (a * a + NOTCH * NOTCH) / (2 * NOTCH) : a;
    return zc + Math.sqrt(Math.max(0, r * r - (s - c) ** 2));
  };
  const point = x => {                      // lower edge of the whole heart, before the point is cut off
    const a = Math.abs(x);
    return a < xt ? a * zt / xt : zc - Math.sqrt(Math.max(0, r * r - (a - c) ** 2));
  };
  const half = W / 2, halfD = p.heartD / 2;
  const pocketR = p.lightDia / 2 + 0.8;
  const waist = Math.max(pocketR + CABLE_DEPTH + 2.5, 1.35 * xw);
  const baseTop = FLOOR + p.lightHeight + 1 + CONE + COLLAR + 3;
  const seat = baseTop - COLLAR;            // collar bottom when assembled
  const rMax = Math.max(half + p.maxT, waist + 16);
  return { W, H, r, c, zc, xt, zt, xw, zCut, half, halfD, top, point, pocketR, waist, baseTop, seat,
    total: seat + H - zCut + COLLAR, rMax, overhang: side * 180 / Math.PI };
}

// the edge of the heart as [x, z] points, once round
export function heartOutline(p, n = 400) {
  const d = heartDims(p);
  const xs = Array.from({ length: n + 1 }, (_, i) => -d.half * Math.cos(Math.PI * i / n));
  return [...xs.map(x => [x, d.top(x)]), ...xs.slice(1, -1).reverse().map(x => [x, d.point(x)])];
}

// Distance to the edge, smoothed so that the puffed face has no creases.
function edgeDistance(p) {
  const pts = heartOutline(p, 160);
  const segs = pts.map((a, i) => {
    const b = pts[(i + 1) % pts.length];
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(b[0] - a[0], b[1] - a[1])];
  }).filter(s => s[2] > 0);
  const C = 5 * Math.PI / 16;
  // Close to the edge the smoothed sum ripples between its sample points, which puts a saw-tooth
  // seam round the heart. There the exact distance is used instead, to a much finer outline: the
  // face rises so steeply at the edge that even a few thousandths of a millimetre would show.
  const fine = heartOutline(p, 160 * 16), N = fine.length;
  const toSegment = (x, z, a, b) => {
    const ux = b[0] - a[0], uz = b[1] - a[1];
    const t = clamp(((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz || 1), 0, 1);
    return (x - a[0] - t * ux) ** 2 + (z - a[1] - t * uz) ** 2;
  };
  const exact = (x, z) => {
    let best = Infinity, at = 0;
    for (let i = 0; i < pts.length; i++) {
      const q = toSegment(x, z, pts[i], pts[(i + 1) % pts.length]);
      if (q < best) { best = q; at = i; }
    }
    best = Infinity;
    for (let i = (at - 2) * 16; i < (at + 3) * 16; i++)
      best = Math.min(best, toSegment(x, z, fine[(i + N) % N], fine[(i + 1 + N) % N]));
    return Math.sqrt(best);
  };
  return (x, z) => {
    const near = exact(x, z), mix = clamp((near - 3) / 5, 0, 1);
    if (!mix) return near;
    let sum = 0;
    for (const [sx, sz, len] of segs) {
      const q = (x - sx) ** 2 + (z - sz) ** 2 + 1e-4;
      sum += len / (q * q * q * q);
    }
    return near + ((sum / C) ** (-1 / 7) - near) * mix * mix * (3 - 2 * mix);
  };
}

export function heartArea(p) {
  const d = heartDims(p), z1 = d.zCut + 3, z2 = d.H - 3;
  return { width: d.W - 8, height: z2 - z1, z1, z2 };
}

export function buildHeart(p, images, res) {
  const d = heartDims(p), dist = edgeDistance(p), area = heartArea(p);
  const round = d.r * 0.62;               // how far in from the edge the face keeps curving
  const puff = (x, z) => d.halfD * Math.sqrt(1 - (1 - clamp(dist(x, z) / round, 0, 1)) ** 2);

  // columns across the heart, closer together towards the edges, with the opening's ends exact
  const nSide = Math.max(12, Math.ceil((d.half - d.xw) * 1.3 / res)), nMid = 2 * Math.ceil(d.xw / res);
  const flank = Array.from({ length: nSide }, (_, i) => d.half - (d.half - d.xw) * Math.sin(Math.PI / 2 * i / nSide));
  const mid = Array.from({ length: nMid + 1 }, (_, i) => d.xw * (2 * i / nMid - 1));
  const xs = [...flank.map(x => -x), ...mid, ...flank.slice().reverse()];
  const nx = xs.length - 1, nt = Math.max(24, Math.ceil(d.H * 1.2 / res));

  const S = [], info = [], idx = [], grid = [[], []];
  const add = (x, y, z, face, edge) => { S.push([x, y, z]); info.push({ face, edge }); return S.length - 1; };
  xs.forEach((x, i) => {
    const end = i === 0 || i === nx, cut = Math.abs(x) < d.xw - 1e-6;
    const lo = cut ? d.zCut : Math.max(d.point(x), Math.abs(Math.abs(x) - d.xw) < 1e-6 ? d.zCut : -Infinity);
    const hi = d.top(x);
    grid[0][i] = []; grid[1][i] = [];
    let single = null;
    for (let j = 0; j <= nt; j++) {
      const z = lo + (hi - lo) * (1 - Math.cos(Math.PI * j / nt)) / 2;
      // front and back meet along the edge of the heart, but not along the opening
      const onEdge = end || j === nt || (j === 0 && !cut && d.point(x) >= d.zCut - 1e-6);
      if (end) {
        single = single ?? add(x, 0, d.zc, 0, 0);
        grid[0][i][j] = grid[1][i][j] = single;
      } else if (onEdge) grid[0][i][j] = grid[1][i][j] = add(x, 0, z, 0, 0);
      else {
        const f = puff(x, z), edge = Math.min(dist(x, z), z - d.zCut - 2);
        grid[0][i][j] = add(x, -f, z, -1, edge);
        grid[1][i][j] = add(x, f, z, 1, edge);
      }
    }
  });
  // Below the opening's ends the heart would carry on to a point; those rows start at the cut instead.
  const tri = (a, b, c) => { if (a !== b && b !== c && a !== c) idx.push(a, b, c); };
  for (let i = 0; i < nx; i++) for (let j = 0; j < nt; j++) for (let k = 0; k < 2; k++) {
    const a = grid[k][i][j], b = grid[k][i + 1][j], c = grid[k][i + 1][j + 1], e = grid[k][i][j + 1];
    if (k === 0) { tri(a, b, c); tri(a, c, e); } else { tri(a, c, b); tri(a, e, c); }
  }

  // smooth outward direction at every point
  const N = S.map(() => [0, 0, 0]);
  for (let t = 0; t < idx.length; t += 3) {
    const [a, b, c] = [S[idx[t]], S[idx[t + 1]], S[idx[t + 2]]];
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    for (const k of [idx[t], idx[t + 1], idx[t + 2]]) for (let m = 0; m < 3; m++) N[k][m] += n[m];
  }
  for (const n of N) { const l = Math.hypot(...n) || 1; n[0] /= l; n[1] /= l; n[2] /= l; }

  // edges used by only one triangle: the rim of the opening
  const count = S.length, used = new Set();
  for (let t = 0; t < idx.length; t += 3) for (let k = 0; k < 3; k++) used.add(idx[t + k] * count + idx[t + (k + 1) % 3]);
  const rim = [];
  for (const key of used) {
    const a = Math.floor(key / count), b = key % count;
    if (!used.has(b * count + a)) rim.push([a, b]);
  }
  // horizontal outward direction round the rim, for the collar
  const flat = new Map();
  for (const [a, b] of rim) for (const k of [a, b]) {
    const [x, y] = S[k], l = Math.hypot(x / d.xw ** 2, y / (puff(0, d.zCut) || 1) ** 2) || 1;
    flat.set(k, [x / d.xw ** 2 / l, y / (puff(0, d.zCut) || 1) ** 2 / l]);
  }

  const pos = [], tags = [];
  const push = (v, tag) => { pos.push(v[0], v[1], v[2] - d.zCut + COLLAR); tags.push(tag); };
  // outer skin: the inner surface pushed out by the wall (or photo) thickness
  S.forEach((s, k) => {
    const { face, edge } = info[k];
    const img = face < 0 ? images.front : face > 0 ? images.back : null;
    let t = p.borderT;
    if (img && edge > 1.5) {
      const u = 0.5 + (face < 0 ? s[0] : -s[0]) / area.width;
      const v = sample(img, u, (s[2] - area.z1) / area.height);
      t += (p.maxT - v * (p.maxT - p.minT) - p.borderT) * clamp((edge - 1.5) / 4, 0, 1);
    }
    const h = flat.get(k);
    if (h) { push([s[0] + h[0] * t, s[1] + h[1] * t, s[2]], t); return; }
    // Just above the collar the skin is pushed out level, easing into its true direction. Pushed
    // straight out it dipped below the collar's top and folded over, leaving a weak joint.
    const n = N[k], ease = clamp((s[2] - d.zCut) / 6, 0, 1), l = Math.hypot(n[0], n[1], n[2] * ease) || 1;
    push([s[0] + n[0] / l * t, s[1] + n[1] / l * t, s[2] + n[2] * ease / l * t], t);
  });
  S.forEach(s => push(s, -1));                                  // inner skin
  const tris = [...idx];
  for (let t = 0; t < idx.length; t += 3) tris.push(idx[t] + count, idx[t + 2] + count, idx[t + 1] + count);

  // collar: straight down from the rim
  const low = new Map();
  for (const [k, h] of flat) {
    const s = S[k], outer = pos.length / 3;
    push([s[0] + h[0] * p.borderT, s[1] + h[1] * p.borderT, d.zCut - COLLAR], -1);
    push([s[0], s[1], d.zCut - COLLAR], -1);
    low.set(k, [outer, outer + 1]);
  }
  const quad = (a, b, c, e) => tris.push(a, b, c, a, c, e);
  for (const [a, b] of rim) {
    const [Oa, Ia] = low.get(a), [Ob, Ib] = low.get(b);
    quad(b, a, Oa, Ob);
    quad(a + count, b + count, Ib, Ia);
    quad(Ob, Oa, Ia, Ib);
  }
  // collar cross-section, for the socket: [angle, inner radius]
  const ring = [...flat.keys()].map(k => [Math.atan2(S[k][0], -S[k][1]), Math.hypot(S[k][0], S[k][1])])
    .sort((u, v) => u[0] - v[0]);
  return { ...finish(pos, tris, tags), ring };
}

// radius of the collar's inside at angle phi (0 = front)
function ringRadius(ring, phi) {
  const a = Math.atan2(Math.sin(phi), Math.cos(phi)), n = ring.length;
  let i = ring.findIndex(q => q[0] > a);
  if (i < 0) i = 0;
  const [a1, r1] = ring[(i + n - 1) % n], [a2, r2] = ring[i];
  const span = (a2 - a1 + 2 * Math.PI) % (2 * Math.PI), at = (a - a1 + 2 * Math.PI) % (2 * Math.PI);
  return r1 + (r2 - r1) * (span ? clamp(at / span, 0, 1) : 0);
}

// The light goes in from underneath (the collar opening is too small for it) and rests against the
// narrowing roof of the pocket. This cover pushes in below it. Built deck down, ready to print.
function buildCover(p, ring, res) {
  const d = heartDims(p);
  const bore = Math.min(...ring.map(q => q[1])) - 1.5;
  const ledge = d.seat - 3 - Math.max(0, d.pocketR - bore);      // where the roof starts to close in
  const tall = Math.max(5, ledge - p.lightHeight - 0.3), body = d.pocketR - 0.25;
  const loop = phi => {
    // three slim ribs make it a push fit
    const rib = [60, 180, 300].some(a => Math.abs(Math.atan2(Math.sin(phi - a * Math.PI / 180), Math.cos(phi - a * Math.PI / 180))) < 0.06);
    const r = rib ? d.pocketR + 0.12 : body;
    return [[0, 0], [r - 0.6, 0], [r, 0.6], [r, tall - 1], [r - 0.8, tall], [body - 2.4, tall], [body - 2.4, 2], [0, 2]];
  };
  const breaks = [60, 180, 300].flatMap(a => [a * Math.PI / 180 - 0.06, a * Math.PI / 180 + 0.06]);
  return { mesh: sweep(loop, res / d.pocketR, breaks), tall };
}

// Flared pedestal: a socket for the heart's collar, the light underneath, its cable out of the back.
function buildPedestal(p, ring, res) {
  const d = heartDims(p), c = p.clearance, W = d.waist, foot = W + 14, top = d.baseTop, seat = d.seat;
  const backHalf = r => Math.asin(Math.min(1, 4 / r));    // 8 mm wide cable path
  const slot = backHalf(d.pocketR);
  const loop = phi => {
    const inner = ringRadius(ring, phi), socket = inner + p.borderT + c + 0.2, bore = inner - 1.5;
    const back = Math.abs(Math.atan2(Math.sin(phi - Math.PI), Math.cos(phi - Math.PI))) < slot;
    const wall = back ? d.pocketR + CABLE_DEPTH : d.pocketR;   // cable channel down the back
    const z0 = r => (Math.abs(Math.atan2(Math.sin(phi - Math.PI), Math.cos(phi - Math.PI))) < backHalf(r) ? 6 : 0);
    const lip = Math.max(W + 2.5, socket + 3.5), neck = seat - 3;
    const pts = [[foot, z0(foot)], [foot, 4], [W, 18], [W, top - 14], [lip, top - 8], [lip, top - 1], [lip - 1, top],
      [socket, top], [socket, seat], [bore, seat], [bore, neck], [wall, neck - Math.max(0, wall - bore)],
      [wall, z0(wall)]];   // the light's pocket is open underneath
    for (let i = 1; i < 16; i++) { const r = wall + (foot - wall) * i / 16; pts.push([r, z0(r)]); }
    return pts;
  };
  return sweep(loop, res / foot, [Math.PI - slot, Math.PI + slot]);
}

export function buildHeartParts(p, images, res) {
  const d = heartDims(p), shell = buildHeart(p, images, res), cover = buildCover(p, shell.ring, Math.max(res, 0.6));
  return [
    { key: 'cup', name: 'Heart lithophane', qty: 1, print: shell, place: (x, y, z) => [x, y, z + d.seat] },
    { key: 'base', name: 'Heart pedestal', qty: 1, print: buildPedestal(p, shell.ring, Math.max(res, 0.6)), place: (x, y, z) => [x, y, z] },
    { key: 'plug', name: 'Light cover', qty: 1, print: cover.mesh, place: (x, y, z) => [x, -y, cover.tall - z] },
  ];
}
