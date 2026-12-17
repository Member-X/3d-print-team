// Turns a photo plus the slider settings into the grey grid the geometry reads.

export const PHOTO_DEFAULTS = {
  zoom: 1, panX: 0, panY: 0, angle: 0,
  auto: true, brightness: 0, contrast: 0, shadows: 25, clarity: 30, sharpness: 30,
};

function boxBlur(src, w, h, radius) {
  const r = Math.max(1, Math.round(radius));
  let a = Float32Array.from(src);
  const b = new Float32Array(a.length);
  const pass = (from, to, n, m, step, stride) => {
    for (let j = 0; j < m; j++) {
      const base = j * stride;
      let sum = 0;
      for (let k = -r; k <= r; k++) sum += from[base + Math.min(n - 1, Math.max(0, k)) * step];
      for (let i = 0; i < n; i++) {
        to[base + i * step] = sum / (2 * r + 1);
        sum += from[base + Math.min(n - 1, i + r + 1) * step] - from[base + Math.max(0, i - r) * step];
      }
    }
  };
  for (let k = 0; k < 2; k++) {
    pass(a, b, w, h, 1, w);
    pass(b, a, h, w, w, 1);
  }
  return a;
}

// Draws the cropped area of the photo into a w x h canvas.
// stretch = squeeze the whole photo to the canvas shape instead of cropping it.
export function drawCrop(canvas, bitmap, s, stretch = false) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const { width: w, height: h } = canvas;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  const scale = Math.max(w / bitmap.width, h / bitmap.height) * s.zoom;
  const dw = stretch ? w * s.zoom : bitmap.width * scale, dh = stretch ? h * s.zoom : bitmap.height * scale;
  ctx.save();
  ctx.translate(w / 2 + s.panX * w, h / 2 + s.panY * h);
  ctx.rotate(s.angle * Math.PI / 180);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
  return ctx;
}

export function prepare(bitmap, s, widthMm, heightMm, res, stretch = false) {
  const w = Math.max(16, Math.min(2400, Math.round(widthMm / res)));
  const h = Math.max(16, Math.min(1600, Math.round(heightMm / res)));
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const px = drawCrop(canvas, bitmap, s, stretch).getImageData(0, 0, w, h).data;
  let g = new Float32Array(w * h);
  for (let i = 0; i < g.length; i++) g[i] = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;

  if (s.auto) {
    const sorted = Float32Array.from(g).sort();
    const lo = sorted[Math.floor(sorted.length * 0.005)], hi = sorted[Math.floor(sorted.length * 0.995)];
    if (hi - lo > 0.05) for (let i = 0; i < g.length; i++) g[i] = Math.min(1, Math.max(0, (g[i] - lo) / (hi - lo)));
  }
  // lift shadows: keeps detail in darker faces and hair
  if (s.shadows) {
    const gamma = 1 / (1 + s.shadows / 100);
    for (let i = 0; i < g.length; i++) g[i] = Math.pow(g[i], gamma);
  }
  // clarity = wide local contrast (face shape), sharpness = fine edges (about 1 mm and 0.4 mm)
  for (const [amount, radiusMm] of [[s.clarity / 100, 4], [s.sharpness / 100 * 1.2, 0.5]]) {
    if (!amount) continue;
    const blur = boxBlur(g, w, h, radiusMm / res);
    for (let i = 0; i < g.length; i++) g[i] += (g[i] - blur[i]) * amount;
  }
  const k = 1 + s.contrast / 100, add = s.brightness / 200;
  for (let i = 0; i < g.length; i++) g[i] = Math.min(1, Math.max(0, (g[i] - 0.5) * k + 0.5 + add));
  return { w, h, data: g };
}

export function paintGray(canvas, img) {
  canvas.width = img.w; canvas.height = img.h;
  const ctx = canvas.getContext('2d');
  const out = ctx.createImageData(img.w, img.h);
  for (let i = 0; i < img.data.length; i++) {
    const v = img.data[i] * 255;
    out.data.set([v, v, v, 255], i * 4);
  }
  ctx.putImageData(out, 0, 0);
}
