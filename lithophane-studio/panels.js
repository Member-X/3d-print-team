// Flat and curved lithophane panels, each standing in a slot in its own light base.
// Pure geometry, no DOM. Units are mm, Z is up, the front faces -Y.
import { clamp, sample, sweep, finish } from './geometry.js';
import { isJersey, jerseyShape, jerseyColumns, jerseyBand, edgeDistance } from './jersey.js';

const DEG = Math.PI / 180;

export const SLOT = 8;    // how far the bottom of a panel drops into its base
const SIDE = 5;           // plain border down each side

// angled light holder: a cup with a tab that drops into a slot in a foot
const CUP_FLOOR = 2.4, CUP_WALL = 2;
const TAB = { w: 28, t: 4, len: 16, inSlot: 12 };
const FOOT_W = 44, SLOT_FLOOR = 6;

export const isPanel = p => p.shape === 'flat' || p.shape === 'curved' || isJersey(p);

export function panelDims(p) {
  const top = SLOT + 4;                               // top of the stand
  const curved = p.shape === 'curved';
  const jersey = isJersey(p);
  const H = curved ? p.curveH : jersey ? p.jerseyH : p.flatH;   // whole panel, including the part in the slot
  const cupR = p.lightDia / 2 + 0.4 + CUP_WALL;
  const cupH = CUP_FLOOR + Math.min(p.lightHeight, 10);
  // a curved panel has to leave room for the light holder inside it
  const rc = Math.max(p.curveR, cupR + 14);
  const span = p.curveSpan * DEG;
  const width = curved ? rc * span : jersey ? p.jerseyW : p.flatW;
  const hem = jersey ? jerseyShape(p).hem : width;    // how wide the bottom edge is, where the stand grips it
  const total = top - SLOT + H;

  // the holder, in side view: y is towards the back, z is up, measured from the foot's underside
  const th = p.lightAngle * DEG, sin = Math.sin(th), cos = Math.cos(th);
  const u = [cos, sin], n = [-sin, cos];              // up the back of the cup, and out of its opening
  const reach = cupR + TAB.len;                       // tip of the tab to the middle of the cup
  const origin = [-u[0] * -TAB.inSlot, SLOT_FLOOR];   // bottom of the slot
  const at = (up, out) => [u[0] * up + n[0] * out, SLOT_FLOOR + u[1] * up + n[1] * out];
  const footTop = SLOT_FLOOR + TAB.inSlot * sin;
  const c = p.clearance;
  const mouth = out => [(footTop - SLOT_FLOOR - n[1] * out) / sin * cos + n[0] * out, footTop];
  const front = mouth(TAB.t + c), back = mouth(-c);
  const foot = [front[0] - 9, Math.max(back[0] + 12, at(reach, 0)[0] + 12)];
  const profile = [[foot[0], 0], [foot[1], 0], [foot[1], footTop], back, at(0, -c), at(0, TAB.t + c), front, [foot[0], footTop]];

  // lightGap is from the back of the panel to the middle of the light's face; never so close that the holder touches
  const panelBack = curved ? -rc : 0;
  let nearest = foot[0];
  for (const up of [reach - cupR, reach + cupR]) for (const out of [0, cupH]) nearest = Math.min(nearest, at(up, out)[0]);
  const bow = curved ? rc - Math.sqrt(Math.max(0, rc * rc - cupR * cupR)) : 0;
  const least = panelBack + bow + 6 - nearest;
  const centre = at(reach, cupH);
  const holderY = Math.max(least, panelBack + p.lightGap - centre[0]);
  const gap = holderY + centre[0] - panelBack;        // middle of the light to the back of the panel

  const rMax = curved ? rc + p.maxT + 12 : Math.max(width / 2 + 8, holderY + foot[1]);
  return { top, H, rc, span, width, hem, total, rMax, curved, cupR, cupH, th, u, n, reach, at, profile, foot, holderY, gap,
    radiusRaised: curved && rc > p.curveR + 0.01 };
}

export function panelArea(p) {
  const d = panelDims(p);
  const z1 = SLOT + p.marginBottom, z2 = Math.max(z1 + 10, d.H - p.marginTop);
  return { width: d.width - 2 * SIDE, height: z2 - z1, z1, z2 };
}

export function buildPanel(p, image, res) {
  const d = panelDims(p), a = panelArea(p);
  const nx = Math.ceil(d.width / res), nz = Math.ceil(d.H / res);
  const thickness = (s, z) => {              // s = mm from the left edge, along the panel
    const x = s - SIDE;
    if (!image || x < 0 || x > a.width || z < a.z1 || z > a.z2) return p.borderT;
    const t = p.maxT - sample(image, x / a.width, (z - a.z1) / a.height) * (p.maxT - p.minT);
    const w = clamp(Math.min(x, a.width - x, z - a.z1, a.z2 - z) / 1.2, 0, 1);
    return p.borderT + (t - p.borderT) * w;
  };
  const at = (s, z, t) => {
    if (!d.curved) return [s - d.width / 2, -t, z];
    const phi = s / d.rc - d.span / 2, r = d.rc + t;
    return [r * Math.sin(phi), -r * Math.cos(phi), z];
  };
  return slab(nx, nz, (i, j) => {
    const s = d.width * i / nx, z = d.H * j / nz, t = thickness(s, z);
    return { p: at(s, z, t), tag: t };
  }, (i, j) => ({ p: at(d.width * i / nx, d.H * j / nz, 0), tag: -1 }));
}

// Flat lithophane cut to a jersey outline, with a plain band of SIDE mm all round the edge.
function buildJersey(p, image, res) {
  const a = panelArea(p), shape = jerseyShape(p), edge = edgeDistance(p);
  const xs = jerseyColumns(shape, res), nz = Math.ceil(p.jerseyH / res);
  const point = (i, j) => {
    const x = xs[i], lo = shape.bottom(x);
    return [x, lo + (shape.top(x) - lo) * j / nz];
  };
  const thickness = (x, z) => {
    const u = x + a.width / 2;
    if (!image || u < 0 || u > a.width || z < a.z1 || z > a.z2) return p.borderT;
    const w = clamp(Math.min(u, a.width - u, z - a.z1, a.z2 - z, edge(x, z) - SIDE) / 1.2, 0, 1);
    if (!w) return p.borderT;
    const t = p.maxT - sample(image, u / a.width, (z - a.z1) / a.height) * (p.maxT - p.minT);
    return p.borderT + (t - p.borderT) * w;
  };
  return slab(xs.length - 1, nz, (i, j) => {
    const [x, z] = point(i, j), t = thickness(x, z);
    return { p: [x, -t, z], tag: t };
  }, (i, j) => {
    const [x, z] = point(i, j);
    return { p: [x, 0, z], tag: -1 };
  });
}

// The colored outline: a thin frame that prints flat and glues onto the plain band on the front.
const TRIM_T = 1.2;
function buildTrim(p) {
  const { outer, inner } = jerseyBand(p, SLOT, SIDE);
  const pos = [], idx = [], ids = new Map();
  const id = ([x, y], z) => {
    const key = `${x},${y},${z}`;
    if (!ids.has(key)) { ids.set(key, pos.length / 3); pos.push(x, y, z); }
    return ids.get(key);
  };
  const tri = (a, b, c) => { if (a !== b && b !== c && a !== c) idx.push(a, b, c); };
  const quad = (a, b, c, e) => { tri(a, b, c); tri(a, c, e); };
  for (let i = 0; i < outer.length; i++) {
    const j = (i + 1) % outer.length;
    const [a, b, c, e] = [outer[i], outer[j], inner[j], inner[i]];
    quad(id(a, TRIM_T), id(b, TRIM_T), id(c, TRIM_T), id(e, TRIM_T));   // top
    quad(id(a, 0), id(e, 0), id(c, 0), id(b, 0));                       // underside
    quad(id(a, 0), id(b, 0), id(b, TRIM_T), id(a, TRIM_T));             // outer wall
    quad(id(e, 0), id(e, TRIM_T), id(c, TRIM_T), id(c, 0));             // inner wall
  }
  return finish(pos, idx, null);
}

// Closed solid between two (nx+1) x (ny+1) grids of points that share the same layout.
function slab(nx, ny, front, back) {
  const pos = [], tags = [], idx = [], n = (nx + 1) * (ny + 1);
  for (const side of [front, back]) {
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const q = side(i, j);
      pos.push(...q.p); tags.push(q.tag);
    }
  }
  const id = (i, j) => j * (nx + 1) + i;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const a = id(i, j), b = id(i + 1, j), c = id(i + 1, j + 1), e = id(i, j + 1);
    idx.push(a, b, c, a, c, e, n + a, n + c, n + b, n + a, n + e, n + c);
  }
  const rim = [];
  for (let i = 0; i < nx; i++) rim.push(id(i, 0));
  for (let j = 0; j < ny; j++) rim.push(id(nx, j));
  for (let i = nx; i > 0; i--) rim.push(id(i, ny));
  for (let j = ny; j > 0; j--) rim.push(id(0, j));
  for (let k = 0; k < rim.length; k++) {
    const a = rim[k], b = rim[(k + 1) % rim.length];
    idx.push(b, a, n + a, b, n + a, n + b);
  }
  return finish(pos, idx, tags);
}

// Rectangular stand: a slot for the panel in front, and a flat deck behind for the light holder.
function buildFlatBase(p) {
  const d = panelDims(p), c = p.clearance;
  const half = Math.max(d.hem + 16, FOOT_W + 24) / 2;
  const slot = [-p.borderT - c, c];
  const y0 = -12, y1 = d.holderY + d.foot[1] + 45;   // spare deck behind, so the light can slide back
  const height = (x, y) => (y > slot[0] && y < slot[1] && Math.abs(x) < d.hem / 2 + c ? d.top - SLOT : d.top);
  // grid lines in pairs either side of every step, so the walls come out vertical
  const lines = (lo, hi, steps) => {
    const out = [lo, hi];
    for (const s of steps) out.push(s - 0.01, s + 0.01);
    return out.sort((m, n) => m - n);
  };
  const xs = lines(-half, half, [-d.hem / 2 - c, d.hem / 2 + c]);
  const ys = lines(y0, y1, slot);
  return slab(xs.length - 1, ys.length - 1,
    (i, j) => ({ p: [xs[i], ys[j], height(xs[i], ys[j])], tag: -1 }),
    (i, j) => ({ p: [xs[i], ys[j], 0], tag: -1 }));
}

// Round stand with a curved slot. The light holder sits on top of it.
function buildCurvedBase(p, res) {
  const d = panelDims(p), c = p.clearance, { top } = d;
  const slotIn = d.rc - c, slotOut = d.rc + p.borderT + c;
  const outer = Math.max(d.rc + p.maxT + 12, Math.hypot(FOOT_W / 2, d.holderY + d.foot[1]) + 4);
  const slotHalf = d.span / 2 + c / d.rc;
  const loop = phi => {
    const floor = top - (Math.abs(Math.atan2(Math.sin(phi), Math.cos(phi))) < slotHalf ? SLOT : 0);
    return [[0, 0], [outer, 0], [outer, top - 1.5], [outer - 1.5, top],
      [slotOut, top], [slotOut, floor], [slotIn, floor], [slotIn, top], [0, top]];
  };
  return sweep(loop, res / outer, [-slotHalf, slotHalf]);
}

// Shallow cup for the light, with a gap in one side for the cable and a tab underneath. Prints flat.
function buildLightCup(p, res) {
  const d = panelDims(p), inner = d.cupR - CUP_WALL;
  const gapHalf = Math.asin(Math.min(1, 4.5 / inner));
  const gapAt = Math.PI / 2;
  const loop = phi => {
    const h = Math.abs(Math.atan2(Math.sin(phi - gapAt), Math.cos(phi - gapAt))) < gapHalf ? CUP_FLOOR : d.cupH;
    return [[0, 0], [d.cupR, 0], [d.cupR, h], [inner, h], [inner, CUP_FLOOR], [0, CUP_FLOOR]];
  };
  const cup = sweep(loop, res / d.cupR, [gapAt - gapHalf, gapAt + gapHalf]);
  const x = TAB.w / 2, y0 = -d.reach, y1 = -(d.cupR - 5);
  const tab = prism([[-x, y0], [x, y0], [x, y1], [-x, y1]], 0, TAB.t);
  return join(cup, tab);
}

// Extrude a simple outline (any winding, corners may point inwards) from z = z0 to z1.
function prism(outline, z0, z1) {
  let pts = outline.slice();
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  let area = 0;
  pts.forEach((q, i) => { const r = pts[(i + 1) % pts.length]; area += q[0] * r[1] - r[0] * q[1]; });
  if (area < 0) pts.reverse();
  const n = pts.length, pos = [], idx = [];
  for (const z of [z0, z1]) for (const [x, y] of pts) pos.push(x, y, z);
  const left = pts.map((_, i) => i);
  while (left.length >= 3) {
    let cutAt = -1;
    for (let k = 0; k < left.length && cutAt < 0; k++) {
      const a = left[(k + left.length - 1) % left.length], b = left[k], c = left[(k + 1) % left.length];
      if (cross(pts[a], pts[b], pts[c]) <= 1e-9) continue;
      const blocked = left.some(q => q !== a && q !== b && q !== c &&
        cross(pts[a], pts[b], pts[q]) >= -1e-9 && cross(pts[b], pts[c], pts[q]) >= -1e-9 && cross(pts[c], pts[a], pts[q]) >= -1e-9);
      if (!blocked) cutAt = k;
    }
    if (cutAt < 0) throw new Error('could not triangulate the light holder');
    const a = left[(cutAt + left.length - 1) % left.length], b = left[cutAt], c = left[(cutAt + 1) % left.length];
    idx.push(a, c, b, n + a, n + b, n + c);
    left.splice(cutAt, 1);
    if (left.length < 3) break;
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    idx.push(i, j, n + j, i, n + j, n + i);
  }
  return finish(pos, idx, null);
}

// Two closed solids in one mesh; the slicer fuses them where they overlap.
function join(a, b) {
  const base = a.positions.length / 3;
  const positions = new Float64Array(a.positions.length + b.positions.length);
  positions.set(a.positions); positions.set(b.positions, a.positions.length);
  const indices = new Uint32Array(a.indices.length + b.indices.length);
  indices.set(a.indices); indices.set(b.indices.map(i => i + base), a.indices.length);
  return { positions, indices, tags: null };
}

export function buildPanelParts(p, images, res) {
  const d = panelDims(p), coarse = Math.max(res, 0.5);
  const [u, n] = [d.u, d.n];
  const trim = isJersey(p) && p.trim
    ? [{ key: 'trim', name: 'Jersey outline', qty: 1, print: buildTrim(p),
      place: (x, y, z) => [x, -p.borderT - z, y + d.top - SLOT] }]
    : [];
  return [
    { key: 'cup', name: isJersey(p) ? 'Jersey lithophane' : d.curved ? 'Curved lithophane' : 'Flat lithophane', qty: 1,
      print: (isJersey(p) ? buildJersey : buildPanel)(p, images.front, res), place: (x, y, z) => [x, y, z + d.top - SLOT] },
    { key: 'base', name: 'Panel stand', qty: 1,
      print: d.curved ? buildCurvedBase(p, coarse) : buildFlatBase(p), place: (x, y, z) => [x, y, z] },
    { key: 'holder', name: 'Light cup', qty: 1, print: buildLightCup(p, coarse),
      place: (x, y, z) => { const up = y + d.reach; return [x, d.holderY + u[0] * up + n[0] * z, d.top + SLOT_FLOOR + u[1] * up + n[1] * z]; } },
    // the foot prints lying on its side
    { key: 'foot', name: 'Angle foot', qty: 1, print: prism(d.profile, 0, FOOT_W),
      place: (x, y, z) => [FOOT_W / 2 - z, d.holderY + x, d.top + y] },
    ...trim,
  ];
}
