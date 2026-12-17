// collide.mjs — path collision check for recorder moves (added 2026-12-09 after the stacking-box lid slid through the box).
// Each object is treated as its bounding box (x/z = centre, elevation = bottom, rotation about the vertical axis swaps
// width/depth at 90°). A move is flagged when, anywhere along its straight-line path (end included), it sinks deeper into
// another part than it was at the start, beyond a small nesting allowance at the end (a stacking foot or lid plug sitting
// in the box below). Passing through on the way, or ending up buried inside another part, is flagged.

const TOL = 1.0;          // mm of extra overlap allowed mid-move (rounding, touching faces)
const STEPS = 24;         // samples along the path
const NEST = 6;           // mm a part may END nested in another (4 mm stacking foot, lid plug); deeper = buried

function box(o, at) {
  const p = at ?? o.position, d = o.dimensions;
  const r = o.rotation ?? {}; const deg = Math.abs(Number(r.y || 0)) > 0.5 ? r.y : Number(r.z || 0);
  const quarter = Math.abs(((Math.abs(deg) % 180) + 180) % 180 - 90) < 1;
  const w = quarter ? d.depth : d.width, dp = quarter ? d.width : d.depth;
  return { x0: p.x - w / 2, x1: p.x + w / 2, z0: p.z - dp / 2, z1: p.z + dp / 2, e0: p.elevation, e1: p.elevation + d.height };
}
/** How deep two boxes overlap (mm, 0 if apart): the smallest of the three axis overlaps. */
function depth(a, b) {
  const dx = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), dz = Math.min(a.z1, b.z1) - Math.max(a.z0, b.z0), de = Math.min(a.e1, b.e1) - Math.max(a.e0, b.e0);
  return dx > 0 && dz > 0 && de > 0 ? Math.min(dx, dz, de) : 0;
}
const hidden = (o) => o.hidden === true || o.visible === false;

/**
 * Check a straight move of object `id` by d = {x, z, e} against every other visible object.
 * Returns a list of hits: { other, otherName, depth, at } (at = fraction of the move where it is deepest).
 */
export function checkMove(objects, id, d) {
  const m = objects.find((o) => o.id === id); if (!m || hidden(m)) return [];
  const p0 = m.position, at = (t) => ({ x: p0.x + (d.x || 0) * t, z: p0.z + (d.z || 0) * t, elevation: p0.elevation + (d.e || 0) * t });
  const hits = [];
  for (const o of objects) {
    if (o.id === id || hidden(o)) continue;
    const ob = box(o), d0 = depth(box(m, at(0)), ob), d1 = depth(box(m, at(1)), ob);
    let worst = 0, wt = 0;
    for (let i = 1; i <= STEPS; i++) { const t = i / STEPS, dd = depth(box(m, at(t)), ob); if (dd > worst) { worst = dd; wt = t; } }
    // already overlapping at the start (moving apart) is fine; ending nested is fine up to NEST mm
    if (worst > Math.max(d0, Math.min(d1, NEST)) + TOL) hits.push({ other: o.id, otherName: o.name, depth: +worst.toFixed(1), at: +wt.toFixed(2) });
  }
  return hits;
}
