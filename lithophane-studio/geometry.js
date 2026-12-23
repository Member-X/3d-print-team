// Pure geometry: no DOM, so it can be tested with node. Units are mm, Z is up.
// The front of the trophy faces -Y. Angle "phi" is measured from the front.

import { isPanel, panelDims, panelArea, buildPanelParts } from './panels.js';
export { isPanel };
export { isShirt } from './shirt.js';
export { isHeart, heartOutline } from './heart.js';
export { isJersey, jerseyOutline } from './jersey.js';
import { isShirt, shirtDims, shirtArea, buildShirtParts } from './shirt.js';
import { isHeart, heartDims, heartArea, buildHeartParts } from './heart.js';
import { footballDims, footballArea, buildFootballParts } from './football.js';

export const DEG = Math.PI / 180;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
export const inArc = (phi, center, half) => Math.abs(angDiff(phi, center)) < half;

export const SHAPES = {
  trophy: 'Trophy cup', cylinder: 'Cylinder', football: 'American football',
  flat: 'Flat panel', curved: 'Curved panel', heart: 'Heart',
  bbshirt: 'Basketball jersey', fbshirt: 'Football jersey',
  bbjersey: 'Basketball jersey (flat)', fbjersey: 'Football jersey (flat)',
};
export const handleStyle = p => (p.shape === 'trophy' ? p.handles : 'none');

export const LIGHTS = {
  bambu001: { name: 'Bambu LED Lamp Kit 001 (USB)', dia: 59, height: 18, cable: true,
    note: 'Bambu lists 8 mm tall (US store) and 18 mm (EU store). The pocket fits either. 1.5 m USB cable.' },
  puck: { name: 'Battery puck light', dia: 68, height: 25, cable: false, note: 'Sizes vary. Measure yours.' },
  tealight: { name: 'LED tea light', dia: 38, height: 40, cable: false, note: 'Height includes the flame tip. Measure yours.' },
  cob: { name: 'USB COB disc light', dia: 50, height: 12, cable: true, note: 'Sizes vary. Measure yours.' },
  strip: { name: 'Coiled LED strip (USB or battery)', dia: 55, height: 25, cable: true, note: 'Coil the strip on a printed puck or card.' },
  fairy: { name: 'Battery fairy lights + battery box', dia: 60, height: 22, cable: false, note: 'Check the battery box fits.' },
  cord: { name: 'E12 bulb cord set (LED bulb only)', dia: 45, height: 60, cable: true, note: 'LED bulb only. A hot bulb will soften PLA.' },
  custom: { name: 'Custom size', dia: 60, height: 20, cable: true, note: 'Enter your own diameter and height.' },
};

export const DEFAULTS = {
  height: 140, topDia: 130, bottomDia: 70, bulge: 8, lip: 3,
  minT: 0.8, maxT: 4, baseColor: '#7a4a32', rimColor: '#7a4a32', handleColor: '#7a4a32', borderT: 1.6,
  coverage: 65, marginBottom: 8, marginTop: 8, mapping: 'front', backPhoto: false,
  light: 'bambu001', lightDia: 59, lightHeight: 18,
  handles: 'scroll', handleFlare: 30, clearance: 0.3,
  layout: 'panels', wrapGap: 0, wrapTurn: 0, wrapFit: 'fill',   // 'wrap' = photos all the way round
  shape: 'trophy',
  cylDia: 100, cylHeight: 150,
  fbDia: 125, fbLength: 205, fbPhotoW: 130, fbPhotoH: 92, laces: 'top',
  flatW: 150, flatH: 120, lightAngle: 75, lightGap: 80,
  curveR: 75, curveSpan: 120, curveH: 130,
  jerseyW: 160, jerseyH: 190, trim: false, trimColor: '#c1272d',
  heartW: 170, heartD: 70,
  shirtW: 180, shirtH: 190, shirtD: 84, nameText: '', numberText: '',
};

// side-handle pin: w = height, t = thickness; hole = socket height; depth = how far it goes in
export const PIN = { w: 4, t: 5.4, hole: 4.6, depth: 4 };

export const CABLE_DEPTH = 5;   // how far the upright cable channel goes past the light (it is 8 mm wide)

// ---------- cup profile ----------
export function dims(p) {
  const lightR = p.lightDia / 2;
  if (isPanel(p)) return { ...panelDims(p), overhang: 0, bottomRaised: false };
  if (isShirt(p)) return { ...shirtDims(p), bottomRaised: false };
  if (isHeart(p)) return { ...heartDims(p), bottomRaised: false };
  if (p.shape === 'football') return footballDims(p);
  const cyl = p.shape === 'cylinder';
  const wanted = cyl ? p.cylDia / 2 : p.bottomDia / 2;
  const rb = Math.max(wanted, lightR + 1.8);    // cup bottom must let the light drop into the base
  const rt = cyl ? rb : Math.max(p.topDia / 2, rb);
  const H = cyl ? p.cylHeight : p.height;
  const R = cyl ? () => rb
    : u => rb + (rt - rb) * Math.sin(u * Math.PI / 2) + p.bulge * Math.sin(Math.PI * u) + p.lip * u ** 8;
  const dR = u => (R(Math.min(1, u + 1e-4)) - R(Math.max(0, u - 1e-4))) / (H * (Math.min(1, u + 1e-4) - Math.max(0, u - 1e-4)));
  let rMax = 0, overhang = 0;
  for (let i = 0; i <= 200; i++) {
    const u = i / 200;
    rMax = Math.max(rMax, R(u));
    overhang = Math.max(overhang, Math.atan(dR(u)) / DEG);
  }
  const rs = rb - 1;                       // twist-lock spigot radius
  const lug = { h: 2.5, out: 1.8, half: 12 * DEG, twist: 30 * DEG, centers: [0, 120 * DEG, 240 * DEG] };
  const spigot = 9;                         // 6 mm straight + 3 mm chamfer
  const c = p.clearance;
  const socketR = rs + c;
  const pocketR = lightR + 0.8;
  const hw = 3;                             // half width of a handle socket
  const rH = rs + 11;                        // handle socket radius on the base
  const style = handleStyle(p);
  const longH = style === 'classic' || style === 'square';   // reach down to the base
  const sideH = style === 'scroll' || style === 'loop';       // join the rim ring and the cup
  const baseR = longH ? rH + 6 : rs + 12;
  const floor = 10;
  const zs = floor + p.lightHeight + 0.5;   // socket floor
  const baseTop = zs + 6;
  const topIn = R(1), topOut = topIn + p.borderT * Math.hypot(1, dR(1));
  const rHt = topOut + 2 + hw;              // handle socket radius on the rim ring
  const cupZ = zs;                          // height of the cup's z=0 when assembled
  const ringZ = cupZ + spigot + H - 4;      // ring underside when assembled
  const total = ringZ + 7;
  // side handles: a pin pushes sideways into the rim ring and into a small socket on the cup
  const earR = topOut + p.clearance + 1.6 + PIN.depth;
  const lowZ = spigot + H * 0.34;                              // cup height of the lower socket
  const wallAt = z => { const u = clamp((z - spigot) / H, 0, 1); return R(u) + p.borderT * Math.hypot(1, dR(u)); };
  const bossR = wallAt(lowZ + PIN.hole / 2 + 1) + PIN.depth + 0.3;
  const sockBot = lowZ - PIN.hole / 2 - 1.2;
  const sockZ = [sockBot - (bossR - (wallAt(sockBot) - 0.9)), lowZ + PIN.hole / 2 + 1.2];   // cup height the socket covers
  return { longH, sideH, earR, lowZ, sockZ, wallAt, bossR, H, rb, rt, R, dR, rMax, overhang, rs, lug, spigot, socketR, pocketR, hw, rH, baseR, floor, zs,
    baseTop, topIn, topOut, rHt, cupZ, ringZ, total, bottomRaised: rb > wanted + 0.01 };
}

// Size in mm of the space one photo fills. n = number of photos sharing a full wrap.
export function panelSize(p, n = 1, face = 'front') {
  if (isPanel(p)) return panelArea(p);
  if (isShirt(p)) return shirtArea(p, face);
  if (isHeart(p)) return heartArea(p);
  if (p.shape === 'football') return footballArea(p);
  const d = dims(p);
  const z1 = p.marginBottom, z2 = Math.max(z1 + 10, d.H - p.marginTop);
  if (p.layout === 'wrap') {
    let narrow = Infinity, wide = 0;
    for (let i = 0; i <= 100; i++) {
      const r = d.R((z1 + (z2 - z1) * i / 100) / d.H);
      narrow = Math.min(narrow, r); wide = Math.max(wide, r);
    }
    let ref = 0;
    for (let i = 0; i <= 100; i++) ref += d.R((z1 + (z2 - z1) * i / 100) / d.H) / 101;
    const count = Math.max(1, n);
    // taper = how much wider the picture comes out at the top than at the bottom
    return { width: Math.max(10, 2 * Math.PI * ref / count - p.wrapGap), height: z2 - z1, z1, z2,
      ref, taper: wide / narrow };
  }
  let ref = 0;
  for (let i = 0; i <= 100; i++) ref = Math.max(ref, d.R((z1 + (z2 - z1) * i / 100) / d.H));
  const A = p.coverage * DEG;
  const width = p.mapping === 'front' ? 2 * ref * Math.sin(Math.min(A, Math.PI / 2)) : 2 * ref * A;
  return { width, height: z2 - z1, z1, z2, A };
}

// ---------- generic closed sweep ----------
// loop(phi) returns a fixed-length list of [r, z] describing a closed cross-section.
// Sweeping it all the way round gives a watertight solid.
export function sweep(loop, step, breaks = []) {
  const phis = [];
  const n = Math.max(90, Math.ceil(2 * Math.PI / step));
  for (let i = 0; i < n; i++) phis.push(i / n * 2 * Math.PI);
  const EPS = 0.0006;
  for (const b of breaks) {
    const a = ((b % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    phis.push(a - EPS, a + EPS);
  }
  phis.sort((a, b) => a - b);
  const cols = [];
  for (const a of phis) {
    const v = (a + 2 * Math.PI) % (2 * Math.PI);
    if (!cols.length || v - cols[cols.length - 1] > EPS / 2) cols.push(v);
  }

  const pos = [], ids = [], tags = [], axis = new Map();   // axis = points shared by every column
  for (const phi of cols) {
    const pts = loop(phi), col = new Int32Array(pts.length), seen = new Map();
    const s = Math.sin(phi), c = Math.cos(phi);
    for (let j = 0; j < pts.length; j++) {
      const [r, z, tag] = pts[j];
      const key = Math.round(r * 1e4) + ',' + Math.round(z * 1e4);
      const shared = r < 1e-6 ? axis : seen;
      let id = shared.get(key);
      if (id === undefined) {
        id = pos.length / 3;
        pos.push(r * s, -r * c, z);
        tags.push(tag === undefined ? -1 : tag);
        shared.set(key, id);
      }
      col[j] = id;
    }
    ids.push(col);
  }

  const idx = [];
  const tri = (a, b, c) => { if (a !== b && b !== c && a !== c) idx.push(a, b, c); };
  const m = ids[0].length;
  for (let i = 0; i < ids.length; i++) {
    const A = ids[i], B = ids[(i + 1) % ids.length];
    for (let j = 0; j < m; j++) {
      const k = (j + 1) % m;
      tri(A[j], B[j], B[k]);
      tri(A[j], B[k], A[k]);
    }
  }
  return finish(pos, idx, tags);
}

export function finish(pos, idx, tags) {
  const positions = Float64Array.from(pos);
  const indices = Uint32Array.from(idx);
  if (signedVolume(positions, indices) < 0) {
    for (let i = 0; i < indices.length; i += 3) {
      const t = indices[i + 1]; indices[i + 1] = indices[i + 2]; indices[i + 2] = t;
    }
  }
  return { positions, indices, tags: tags ? Float32Array.from(tags) : null };
}

export function signedVolume(P, I) {
  let v = 0;
  for (let i = 0; i < I.length; i += 3) {
    const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3;
    v += P[a] * (P[b + 1] * P[c + 2] - P[b + 2] * P[c + 1])
       - P[a + 1] * (P[b] * P[c + 2] - P[b + 2] * P[c])
       + P[a + 2] * (P[b] * P[c + 1] - P[b + 1] * P[c]);
  }
  return v / 6;
}

// ---------- photo lookup ----------
export function sample(img, u, v) {
  const x = clamp(u, 0, 1) * (img.w - 1), y = (1 - clamp(v, 0, 1)) * (img.h - 1);
  const x0 = Math.floor(x), y0 = Math.floor(y), x1 = Math.min(img.w - 1, x0 + 1), y1 = Math.min(img.h - 1, y0 + 1);
  const fx = x - x0, fy = y - y0, d = img.data;
  return (d[y0 * img.w + x0] * (1 - fx) + d[y0 * img.w + x1] * fx) * (1 - fy)
       + (d[y1 * img.w + x0] * (1 - fx) + d[y1 * img.w + x1] * fx) * fy;
}

// ---------- parts ----------
export function buildCup(p, images, res) {
  const d = dims(p), { H, R, rs, lug, spigot } = d;
  const wrap = p.layout === 'wrap';
  const shots = wrap ? (images.wrap || []).filter(Boolean) : [];
  const panel = panelSize(p, shots.length);
  const rows = Math.ceil(H / res);
  const innerRows = 60;
  const faces = [{ c: 0, img: images.front }];
  if (p.backPhoto) faces.push({ c: Math.PI, img: images.back });

  // per-row values that do not depend on angle
  const row = [];
  for (let i = 0; i <= rows; i++) {
    const u = i / rows;
    row.push({ z: u * H, r: R(u), sf: Math.hypot(1, d.dR(u)) });
  }

  // Full wrap: the circle is shared equally, the first photo centred on the front.
  const wrapThickness = (phi, r, z) => {
    const n = shots.length;
    if (!n || z < panel.z1 || z > panel.z2) return p.borderT;
    const slot = 2 * Math.PI / n;
    let s = ((phi - p.wrapTurn * DEG) / slot + 0.5) % n;
    if (s < 0) s += n;
    const i = Math.min(n - 1, Math.floor(s));
    const a = (s - i - 0.5) * slot;
    const half = slot / 2 - p.wrapGap / panel.ref / 2;
    if (Math.abs(a) > half) return p.borderT;
    const v = sample(shots[i], a / (2 * half) + 0.5, (z - panel.z1) / panel.height);
    const t = p.maxT - v * (p.maxT - p.minT);
    let w = clamp(Math.min(z - panel.z1, panel.z2 - z) / 1.2, 0, 1);
    if (p.wrapGap > 0) w *= clamp((half - Math.abs(a)) * r / 1.2, 0, 1);
    // the wall has to stay plain under the two handle sockets
    if (d.sideH) {
      const zc = spigot + z;
      const up = Math.max(d.sockZ[0] - zc, zc - d.sockZ[1]);
      const across = Math.min(Math.abs(angDiff(phi, Math.PI / 2)), Math.abs(angDiff(phi, -Math.PI / 2))) * r - (PIN.t + 0.6) / 2 - 1.7;
      w *= clamp(Math.max(up, across) / 1.2, 0, 1);
    }
    return p.borderT + (t - p.borderT) * w;
  };

  const thickness = wrap ? wrapThickness : (phi, r, z) => {
    for (const f of faces) {
      if (!f.img) continue;
      const a = angDiff(phi, f.c);
      if (Math.abs(a) > panel.A || z < panel.z1 || z > panel.z2) continue;
      const x = p.mapping === 'front' ? r * Math.sin(a) : r * a;
      const half = panel.width / 2;
      if (Math.abs(x) > half) continue;
      const v = sample(f.img, x / panel.width + 0.5, (z - panel.z1) / panel.height);
      const t = p.maxT - v * (p.maxT - p.minT);
      // blend into the plain border over about 1.2 mm
      const edge = Math.min(half - Math.abs(x), (panel.A - Math.abs(a)) * r, z - panel.z1, panel.z2 - z);
      const w = clamp(edge / 1.2, 0, 1);
      return p.borderT + (t - p.borderT) * w;
    }
    return p.borderT;
  };

  const inner = rs - 2.4;
  const loop = phi => {
    const lugged = lug.centers.some(c => inArc(phi, c, lug.half));
    const rl = lugged ? rs + lug.out : rs;
    const pts = [[rl, 0], [rl, lug.h], [rs, lug.h], [rs, spigot - 3]];
    for (let i = 0; i <= rows; i++) {
      const o = row[i];
      const t = thickness(phi, o.r, o.z);
      pts.push([o.r + t * o.sf, spigot + o.z, t]);
    }
    for (let i = innerRows; i >= 0; i--) pts.push([R(i / innerRows), spigot + H * i / innerRows]);
    pts.push([inner, spigot - 3.4], [inner, 0]);
    return pts;
  };
  const breaks = lug.centers.flatMap(c => [c - lug.half, c + lug.half]);
  const cup = sweep(loop, res / d.rMax, breaks);
  return d.sideH ? merge([cup, ...cupSockets(p, d)]) : cup;
}

// Small blocks on each side of the cup that hold the lower end of a side handle.
// The underside is sloped at 45 degrees so it prints without supports.
function cupSockets(p, d) {
  const { lowZ, bossR, wallAt } = d;
  const hw = (PIN.t + 0.6) / 2, cheek = 1.2, hz = PIN.hole / 2, top = lowZ + hz + 1.2, bot = lowZ - hz - 1.2;
  const inner = z => wallAt(z) - 0.9;                  // start inside the wall so the two fuse
  const foot = bot - (bossR - inner(bot));
  const out = [];
  for (const side of [1, -1]) {
    const piece = (profile, y0, y1) => prism(profile, y0, y1, (x, y, z) => [side * x, side * y, z]);
    const full = [[inner(foot), foot], [bossR, bot], [bossR, top], [inner(top), top]];
    out.push(piece(full, hw, hw + cheek), piece(full, -hw - cheek, -hw));
    out.push(piece([[inner(foot), foot], [bossR, bot], [bossR, lowZ - hz], [inner(lowZ - hz), lowZ - hz]], -hw - 0.3, hw + 0.3));
    out.push(piece([[inner(lowZ + hz), lowZ + hz], [bossR, lowZ + hz], [bossR, top], [inner(top), top]], -hw - 0.3, hw + 0.3));
  }
  return out;
}

// Convex (x, z) outline extruded from y0 to y1.
function prism(profile, y0, y1, place) {
  const n = profile.length, pos = [], idx = [];
  for (const y of [y0, y1]) for (const [x, z] of profile) pos.push(...place(x, y, z));
  for (let k = 1; k + 1 < n; k++) idx.push(0, k, k + 1, n, n + k + 1, n + k);
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; idx.push(i, n + j, j, i, n + i, n + j); }
  return finish(pos, idx, null);
}

// Several closed solids in one mesh; the slicer fuses them where they overlap.
export function merge(meshes) {
  const pos = [], idx = [], tags = [];
  let base = 0;
  for (const m of meshes) {
    for (const v of m.positions) pos.push(v);
    for (const i of m.indices) idx.push(i + base);
    for (let i = 0; i < m.positions.length / 3; i++) tags.push(m.tags ? m.tags[i] : -1);
    base += m.positions.length / 3;
  }
  return { positions: Float64Array.from(pos), indices: Uint32Array.from(idx), tags: Float32Array.from(tags) };
}

export function buildBase(p, res) {
  const d = dims(p), { rs, lug, socketR, pocketR, rH, baseR, floor, zs, baseTop, hw } = d;
  const c = p.clearance;
  const slotR = rs + lug.out + c;
  const lugHalf = lug.half + c / rs;
  const chan = lug.h + 0.5;
  const hasHandles = d.longH;
  const hHalf = (hw + 0.15) / (rH - hw);
  const handleAng = [90 * DEG, 270 * DEG];
  const outer = baseR + 8;
  const backHalf = r => Math.asin(Math.min(1, 4 / r));   // 8 mm wide cable path
  const radii = [];
  for (let i = 1; i < 16; i++) radii.push(i / 16);
  const slotHalfHole = backHalf(pocketR);

  const loop = phi => {
    const entry = lug.centers.some(k => inArc(phi, k + lug.twist, lugHalf));
    const run = lug.centers.some(k => inArc(phi, k + lug.twist / 2, lugHalf + lug.twist / 2));
    const bump = lug.centers.some(k => inArc(phi, k + lugHalf + 2 * DEG, 1.5 * DEG)) ? 0.35 : 0;
    const hole = hasHandles && handleAng.some(a => inArc(phi, a, hHalf)) ? 5 : 0;
    const back = inArc(phi, Math.PI, slotHalfHole);
    const wall = back ? pocketR + CABLE_DEPTH : pocketR;   // upright cable channel behind the light
    const rh = back ? wall : Math.min(11, pocketR - 2);
    const z0 = r => inArc(phi, Math.PI, backHalf(r)) ? 6 : 0;
    const pts = [
      [outer, z0(outer)], [outer, 8], [baseR + 4, 11], [baseR, 14],
      [baseR, baseTop - 1.5], [baseR - 1.5, baseTop],
      [Math.min(rH + hw + 0.15, baseR - 2), baseTop], [Math.min(rH + hw + 0.15, baseR - 2), baseTop - hole],
      [Math.min(rH - hw - 0.15, baseR - 3), baseTop - hole], [Math.min(rH - hw - 0.15, baseR - 3), baseTop],
      // socket wall with the L-shaped twist-lock slots
      [entry ? slotR : socketR, baseTop], [entry ? slotR : socketR, zs + chan],
      [entry || run ? slotR : socketR, zs + chan], [entry || run ? slotR : socketR, zs + bump],
      [socketR, zs + bump], [socketR, zs],
      // light pocket, floor, cable drop
      [wall, zs], [wall, floor], [rh, floor], [rh, z0(rh)],
    ];
    // underside, with the cable channel out of the back
    for (const f of radii) { const r = rh + (outer - rh) * f; pts.push([r, z0(r)]); }
    return pts;
  };
  const breaks = [];
  for (const k of lug.centers) {
    breaks.push(k + lug.twist - lugHalf, k + lug.twist + lugHalf, k - lugHalf, k + lugHalf,
      k + lugHalf + 0.5 * DEG, k + lugHalf + 3.5 * DEG);
  }
  if (hasHandles) for (const a of handleAng) breaks.push(a - hHalf, a + hHalf);
  breaks.push(Math.PI - slotHalfHole, Math.PI + slotHalfHole);
  return sweep(loop, res / baseR, breaks);
}

export function buildRing(p, res) {
  const d = dims(p), { topIn, topOut, rHt, hw } = d;
  const c = p.clearance;
  // the cup can still be curving where the ring grips it, so fit the tightest point over that 4 mm
  let inMin = topIn, outMax = topOut;
  for (let k = 0; k <= 20; k++) {
    const u = 1 - (4 / d.H) * k / 20, r = d.R(u);
    inMin = Math.min(inMin, r);
    outMax = Math.max(outMax, r + p.borderT * Math.hypot(1, d.dR(u)));
  }
  const rIn = inMin - 2.6;
  const lipOut = outMax + c + 1.8;
  const angs = [90 * DEG, 270 * DEG];
  const g = outMax + c;
  const side = d.sideH, long = d.longH;
  const earR = Math.max(d.earR, g + 1.6 + PIN.depth);
  // long handles drop into a hole in the top face, side handles push into the outer face
  const hHalf = long ? (hw + 0.15) / (rHt - hw) : ((PIN.t + 0.6) / 2) / (earR - PIN.depth);
  const earHalf = long ? hHalf + 4 / rHt : hHalf + 2.4 / earR;
  const loop = phi => {
    const ear = (long || side) && angs.some(a => inArc(phi, a, earHalf));
    const holeArc = angs.some(a => inArc(phi, a, hHalf));
    const hole = long && holeArc ? 5 : 0;
    const out = !ear ? lipOut : long ? rHt + hw + 3 : earR;
    const q = r => Math.min(r, out - 1);
    const deep = side && holeArc ? earR - PIN.depth - 0.3 : out;
    const zl = 3.5 - PIN.hole / 2, zh = 3.5 + PIN.hole / 2;
    return [
      [rIn, 0], [rIn, 7],
      [q(rHt - hw - 0.15), 7], [q(rHt - hw - 0.15), 7 - hole], [q(rHt + hw + 0.15), 7 - hole], [q(rHt + hw + 0.15), 7],
      [out - (side && ear ? 0 : 1), 7], [out, side && ear ? 7 : 6],
      [out, zh], [deep, zh], [deep, zl], [out, zl], [out, 0],
      [g, 0], [g, 4], [inMin - c, 4], [inMin - c, 0],
    ];
  };
  const breaks = long || side ? angs.flatMap(a => [a - earHalf, a + earHalf, a - hHalf, a + hHalf]) : [];
  return sweep(loop, res / lipOut, breaks);
}

const bezier = (P, n = 48) => Array.from({ length: n }, (_, k) => {
  const t = (k + 1) / n, a = (1 - t) ** 3, b = 3 * (1 - t) ** 2 * t, c = 3 * (1 - t) * t * t, e = t ** 3;
  return [a * P[0][0] + b * P[1][0] + c * P[2][0] + e * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + e * P[3][1]];
});

// A curl that leaves the arm heading down, swings outward and winds back up.
function scrollEnd(r, z, size) {
  const pts = [], widths = [], n = 56;
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = Math.PI + t * 1.75 * Math.PI, rad = size * (1 - 0.55 * t);
    pts.push([r + size + rad * Math.cos(a), z + rad * Math.sin(a)]);
    widths.push(4.2 - 1.4 * t);
  }
  return { pts, widths };
}

// Scroll and loop handles: pins point inward, into the rim ring (top) and the cup socket (bottom).
function sideHandle(p, d) {
  const scroll = p.handles === 'scroll';
  const c = Math.min(p.clearance, 0.4);
  const zTop = d.ringZ + 3.5, zLow = d.cupZ + d.lowZ;
  const earR = d.earR, rB = d.bossR, H = d.H;
  const make = flare => {
    const X = earR + flare, start = [earR + 2.5, zTop], end = [rB + 3, zLow];
    let mid;
    if (scroll) {
      const turn = [X, zTop - H * 0.12];
      mid = [
        ...bezier([start, [earR + flare * 0.45, zTop + flare * 0.5], [X + 2, zTop + flare * 0.42], turn]),
        ...bezier([turn, [X - 3, zTop - H * 0.36], [rB + flare * 0.5, zLow + H * 0.09], end]),
      ];
    } else {
      mid = bezier([start, [earR + flare * 1.3, zTop + 5], [earR + flare * 1.3, zLow + H * 0.14], end], 72);
    }
    const pts = [[earR - PIN.depth, zTop], [earR + 0.4, zTop], start, ...mid, [rB + 0.4, zLow], [rB - PIN.depth, zLow]];
    const body = scroll ? 6.4 : 7;
    const widths = pts.map((q, i) => {
      if (i < 2 || i > pts.length - 3) return PIN.w;
      const t = (i - 2) / (pts.length - 5);
      return PIN.w + (body - PIN.w) * Math.min(1, Math.sin(Math.PI * t) * 2.2);
    });
    const size = Math.max(5, Math.min(9, flare * 0.26));
    const curls = scroll ? [scrollEnd(start[0], start[1], size), scrollEnd(end[0], end[1], size)] : [];
    return { pts, widths, curls };
  };
  const clears = h => h.pts.every(([r, z], i) => {
    if (i < 3 || i > h.pts.length - 4) return true;
    const u = (z - d.cupZ - d.spigot) / d.H;
    const photoExtra = p.layout === 'wrap' ? p.maxT - p.borderT : 0;   // the photo reaches the sides
    return u < 0 || u > 1 || r - h.widths[i] / 2 - 0.8 > d.wallAt(z - d.cupZ) + photoExtra;
  });
  let flare = p.handleFlare;
  while (flare < 70 && !clears(make(flare))) flare += 1;
  return { ...make(flare), width: PIN.w, thick: PIN.t, flare, clear: flare < 70 };
}

// Centre line of a handle in (radius, height), assembled position.
// Long handles: both ends point down, so they drop into the base and the rim ring from above.
export function handlePath(p) {
  const d = dims(p);
  if (d.sideH) return sideHandle(p, d);
  const w = 6 - 2 * Math.min(p.clearance, 0.4);
  const ringTop = d.ringZ + 7, earOut = d.rHt + d.hw + 3;
  const z0 = d.baseTop - 4.6, z1 = d.baseTop + 3, z4 = ringTop - 4.6;
  const cupR = z => {
    const u = (z - d.cupZ - d.spigot) / d.H;
    if (u < 0 || u > 1) return 0;
    const inPhoto = u * d.H > p.marginBottom && u * d.H < d.H - p.marginTop;
    return d.R(u) + (inPhoto ? p.maxT : p.borderT) * Math.hypot(1, d.dR(u));
  };
  const make = flare => {
    const X = d.rHt + flare;                 // outermost point of the curl
    const rho = flare / 2;                    // radius of the curl
    const zc = ringTop + 4;                   // centre height of the curl
    const h = zc - z1;
    const pts = [[d.rH, z0], [d.rH, z1]];
    if (p.handles === 'square') {
      const top = zc + rho * 0.7, k = Math.min(8, rho * 0.6);
      pts.push([X, z1 + h * 0.35], [X, top - k], [X - k, top], [d.rHt + k, top], [d.rHt, top - k]);
    } else {
      const P0 = [d.rH, z1], P1 = [d.rH + flare * 0.7, z1 + h * 0.2], P2 = [X, zc - h * 0.38], P3 = [X, zc];
      for (let i = 1; i <= 60; i++) {
        const t = i / 60, a = (1 - t) ** 3, b = 3 * (1 - t) ** 2 * t, c = 3 * (1 - t) * t * t, e = t ** 3;
        pts.push([a * P0[0] + b * P1[0] + c * P2[0] + e * P3[0], a * P0[1] + b * P1[1] + c * P2[1] + e * P3[1]]);
      }
      // rounded top: half circle from the outer edge back over to the rim socket
      for (let i = 1; i <= 36; i++) {
        const a = Math.PI * i / 36;
        pts.push([X - rho + rho * Math.cos(a), zc + rho * Math.sin(a)]);
      }
    }
    pts.push([d.rHt, z4]);
    return pts;
  };
  // must miss the cup and the ring, both when seated and while being lowered into place
  const clears = pts => {
    for (let i = 1; i + 2 < pts.length; i++) {
      for (let k = 0; k <= 10; k++) {
        const r = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k / 10;
        const z = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k / 10;
        for (const lift of [0, 2.5, 5]) {
          const zz = z + lift;
          if (zz > d.cupZ + d.spigot && zz < d.ringZ && r - w / 2 - 1 < cupR(zz)) return false;
        }
        if (z > d.ringZ - w / 2 && z < ringTop + w / 2 && r > d.rHt + w && r - w / 2 < earOut + 0.5) return false;
      }
    }
    return true;
  };
  let flare = p.handleFlare;
  while (flare < 70 && !clears(make(flare))) flare += 1;
  const pts = make(flare);
  return { pts, widths: pts.map(() => w), curls: [], width: w, thick: 6 - 2 * Math.min(p.clearance, 0.4), flare, clear: flare < 70 };
}

// Flat extrusion of the handle: x = radius, y = height, z = thickness (prints lying down).
export function buildHandle(p) {
  const h = handlePath(p);
  return merge([h, ...h.curls].map(part => ribbon(part.pts, part.widths, h.thick)));
}

export function ribbon(pts, widths, T) {
  const n = pts.length, pos = [], idx = [];
  const dir = i => {
    const dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1], l = Math.hypot(dx, dy);
    return [dx / l, dy / l];
  };
  for (let i = 0; i < n; i++) {
    const a = dir(Math.max(0, i - 1)), b = dir(Math.min(n - 2, i));
    let tx = a[0] + b[0], ty = a[1] + b[1];
    const l = Math.hypot(tx, ty); tx /= l; ty /= l;
    const miter = 1 / Math.max(0.5, tx * a[0] + ty * a[1]);
    const nx = -ty * widths[i] / 2 * miter, ny = tx * widths[i] / 2 * miter;
    const [x, y] = pts[i];
    pos.push(x + nx, y + ny, 0, x - nx, y - ny, 0, x - nx, y - ny, T, x + nx, y + ny, T);
  }
  const quad = (a, b, c, e) => idx.push(a, b, c, a, c, e);
  for (let i = 0; i + 1 < n; i++) {
    const a = i * 4, b = a + 4;
    for (let k = 0; k < 4; k++) quad(a + k, a + (k + 1) % 4, b + (k + 1) % 4, b + k);
  }
  quad(0, 3, 2, 1);
  const e = (n - 1) * 4;
  quad(e, e + 1, e + 2, e + 3);
  return finish(pos, idx, null);
}

// Stepped strip (0.8 ... 3.2 mm), printed standing like the cup wall, to calibrate shades.
export function buildTestStrip(minT, maxT, steps = 9) {
  const W = 12, H = 30;
  const t = i => minT + (maxT - minT) * i / (steps - 1);
  const outline = [[0, 0]];
  for (let i = 1; i <= steps; i++) outline.push([i * W, 0]);
  for (let i = steps - 1; i >= 0; i--) outline.push([(i + 1) * W, t(i)], [i * W, t(i)]);
  const n = outline.length, pos = [], idx = [];
  for (const z of [0, H]) for (const [x, y] of outline) pos.push(x, y, z);
  const at = (x, y) => outline.findIndex(q => Math.abs(q[0] - x) < 1e-9 && Math.abs(q[1] - y) < 1e-9);
  for (let i = 0; i < steps; i++) {
    const poly = [at(i * W, 0), at((i + 1) * W, 0), at((i + 1) * W, t(i)), at(i * W, t(i))];
    if (i > 0) poly.push(at(i * W, t(i - 1)));
    for (let k = 1; k + 1 < poly.length; k++) {
      // fan from the bottom-right corner, which shares no straight edge with the extra point
      const a = poly[1], b = poly[(1 + k) % poly.length], c = poly[(2 + k) % poly.length];
      if (b === a || c === a) continue;
      idx.push(a, c, b, n + a, n + b, n + c);
    }
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    idx.push(i, j, n + j, i, n + j, n + i);
  }
  return finish(pos, idx, null);
}

// ---------- print layout and assembly ----------
export function transform(mesh, fn) {
  const P = mesh.positions, out = new Float64Array(P.length);
  for (let i = 0; i < P.length; i += 3) {
    const [x, y, z] = fn(P[i], P[i + 1], P[i + 2]);
    out[i] = x; out[i + 1] = y; out[i + 2] = z;
  }
  return { ...mesh, positions: out };
}

export function bounds(mesh) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  const P = mesh.positions;
  for (let i = 0; i < P.length; i += 3) for (let k = 0; k < 3; k++) {
    if (P[i + k] < min[k]) min[k] = P[i + k];
    if (P[i + k] > max[k]) max[k] = P[i + k];
  }
  return { min, max, size: [max[0] - min[0], max[1] - min[1], max[2] - min[2]] };
}

// Returns every part in its print orientation, sitting on z = 0, plus how to place it assembled.
export function buildAll(p, images, res) {
  if (isPanel(p)) return buildPanelParts(p, images, res);
  if (isShirt(p)) return buildShirtParts(p, images, res);
  if (isHeart(p)) return buildHeartParts(p, images, res);
  if (p.shape === 'football') return buildFootballParts(p, images, res);
  const d = dims(p);
  const coarse = Math.max(res, 0.5);
  const parts = [
    { key: 'cup', name: 'Lithophane cup', qty: 1, print: buildCup(p, images, res), place: (x, y, z) => [x, y, z + d.cupZ] },
    { key: 'base', name: 'Twist-lock base', qty: 1, print: buildBase(p, coarse), place: (x, y, z) => [x, y, z] },
    // exported upside down so the groove faces up and needs no supports
    { key: 'ring', name: 'Top rim ring', qty: 1, print: transform(buildRing(p, coarse), (x, y, z) => [x, -y, 7 - z]),
      place: (x, y, z) => [x, -y, 7 - z + d.ringZ] },
  ];
  if (handleStyle(p) !== 'none') {
    const h = buildHandle(p);
    const T = handlePath(p).thick;
    const low = bounds(h).min[1];
    const print = transform(h, (x, y, z) => [x, y - low, z]);
    parts.push({ key: 'handle', name: 'Handle (print 2)', qty: 2, print,
      place: (x, y, z) => [x, z - T / 2, y + low],
      place2: (x, y, z) => [-x, -(z - T / 2), y + low] });
  }
  return parts;
}
