// Jersey outlines for flat lithophanes. Pure maths, no DOM. x = 0 is the middle, z = 0 is the hem.
// Each outline is a bottom and a top height for every x, so the panel meshes as one smooth grid.

export const isJersey = p => p.shape === 'bbjersey' || p.shape === 'fbjersey';

export function jerseyShape(p) {
  const W = p.jerseyW, H = p.jerseyH, half = W / 2;
  if (p.shape === 'bbjersey') {           // tank top: two straps, deep neck and armholes
    const neck = 0.17 * W, deep = 0.17 * H, strap = 0.33 * W, armpit = 0.6 * H;
    return {
      hem: W, breaks: [-half, -strap, -neck, neck, strap, half], curved: [0, 2, 4],
      bottom: () => 0,
      top: x => {
        const a = Math.abs(x);
        if (a < neck) return H - deep * Math.sqrt(1 - (a / neck) ** 2);
        if (a <= strap) return H;
        const u = Math.min(1, (a - strap) / (half - strap));
        return armpit + (H - armpit) * (1 - Math.sqrt(1 - (1 - u) ** 2));
      },
    };
  }
  // football: wide shoulders and short sleeves. The sleeves rise at 45 degrees underneath so they
  // print standing up without supports.
  const body = 0.32 * W, neck = 0.12 * W, deep = 0.09 * H, armpit = 0.6 * H, drop = 0.08 * H;
  return {
    hem: 2 * body, breaks: [-half, -body - 0.005, -body + 0.005, -neck, neck, body - 0.005, body + 0.005, half], curved: [3],
    bottom: x => (Math.abs(x) <= body ? 0 : armpit + (Math.abs(x) - body)),
    top: x => {
      const a = Math.abs(x);
      if (a < neck) return H - deep * (1 - a / neck);                 // V neck
      return H - drop * (a - neck) / (half - neck);                   // sloping shoulders
    },
  };
}

// Column positions, about res apart, packed closer at the ends of the curved stretches.
export function jerseyColumns(shape, res) {
  const xs = [shape.breaks[0]];
  for (let k = 0; k + 1 < shape.breaks.length; k++) {
    const a = shape.breaks[k], b = shape.breaks[k + 1], n = Math.max(1, Math.ceil((b - a) / res));
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      xs.push(a + (b - a) * (shape.curved.includes(k) ? (1 - Math.cos(Math.PI * t)) / 2 : t));
    }
  }
  return xs;
}

// The outline as a closed list of [x, z] points.
export function jerseyOutline(p, res = 3) {
  const s = jerseyShape(p), xs = jerseyColumns(s, res);
  return [...xs.map(x => [x, s.bottom(x)]), ...xs.reverse().map(x => [x, s.top(x)])];
}

// Returns (x, z) -> mm from the nearest edge of the outline.
export function edgeDistance(p) {
  const pts = jerseyOutline(p, 4);
  const segs = pts.map((a, i) => {
    const b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dz = b[1] - a[1];
    return [a[0], a[1], dx, dz, dx * dx + dz * dz || 1];
  });
  return (x, z) => {
    let best = Infinity;
    for (const [ax, az, dx, dz, len] of segs) {
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / len));
      const ex = x - ax - dx * t, ez = z - az - dz * t, d = ex * ex + ez * ez;
      if (d < best) best = d;
    }
    return Math.sqrt(best);
  };
}

// A closed band `width` mm wide just inside the outline, starting at height `floor`, as matching
// outer and inner points. Outer points that crowd a corner share one inner point, so it never folds.
export function jerseyBand(p, floor, width) {
  const s = jerseyShape(p), xs = jerseyColumns(s, 1);
  const raw = [...xs.map(x => [x, Math.max(floor, s.bottom(x))]), ...[...xs].reverse().map(x => [x, s.top(x)])];
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.05;
  const outer = raw.filter((q, i) => far(q, raw[(i + raw.length - 1) % raw.length]));   // counter-clockwise
  const n = outer.length;
  const normal = (a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); return [-dz / l, dx / l]; };
  const dist = q => {
    let best = Infinity;
    for (let i = 0; i < n; i++) {
      const a = outer[i], b = outer[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1];
      const t = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dz) / (dx * dx + dz * dz)));
      best = Math.min(best, Math.hypot(q[0] - a[0] - dx * t, q[1] - a[1] - dz * t));
    }
    return best;
  };
  const offset = outer.map((q, i) => {
    const a = normal(outer[(i + n - 1) % n], q), b = normal(q, outer[(i + 1) % n]);
    const k = width / Math.max(0.3, 1 + a[0] * b[0] + a[1] * b[1]);
    const o = [q[0] + (a[0] + b[0]) * k, q[1] + (a[1] + b[1]) * k];
    return dist(o) > width - 0.05 ? o : null;
  });
  // each dropped point borrows the nearest kept one, going whichever way round is shorter
  const inner = offset.map((o, i) => {
    for (let step = 0; !o && step < n; step++) o = offset[(i + n - step) % n] || offset[(i + step) % n];
    return o;
  });
  // points that all but coincide become one, so no sliver can fold over
  inner.forEach((q, i) => { if (i && Math.hypot(q[0] - inner[i - 1][0], q[1] - inner[i - 1][1]) < 0.05) inner[i] = inner[i - 1]; });
  return { outer, inner };
}
