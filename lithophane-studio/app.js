import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import * as G from './geometry.js';
import { PHOTO_DEFAULTS, prepare, paintGray } from './image.js';
import { stl, zip, threeMF, COLOR_OF } from './export.js';

const $ = s => document.querySelector(s);
const params = { ...G.DEFAULTS };
const photos = { front: null, back: null, wrap: [] };   // each photo: { bitmap, src, settings }
let face = 'front', view = 'lit', sel = 0;    // sel = which wrap photo is being edited
const MAX_WRAP = 8;
const isFlatish = () => G.isPanel(params);   // one photo on a panel
// shapes with their own photo layout, so the wrap and fit options don't apply
const ownFit = () => params.shape === 'football' || G.isShirt(params) || G.isHeart(params);
const isWrap = () => params.layout === 'wrap' && !isFlatish() && !ownFit();
const active = () => (isWrap() ? photos.wrap[sel] : photos[face]);

const PRINTERS = {
  P2S: { x: 256, y: 256, z: 256 }, A1: { x: 256, y: 256, z: 256 },
  P3C: { x: 256, y: 256, z: 260 }, Custom: { x: 220, y: 220, z: 250 },
};

// ---------- controls ----------
const sliders = {};
function slider(host, obj, key, label, min, max, step, unit, onChange) {
  const el = document.createElement('div');
  el.className = 'slider';
  el.innerHTML = `<div><label>${label}</label><output></output></div><input type="range" min="${min}" max="${max}" step="${step}" aria-label="${label}">`;
  const input = el.querySelector('input'), out = el.querySelector('output');
  const show = () => {
    const v = +input.value;
    input.style.setProperty('--fill', `${(v - min) / (max - min) * 100}%`);   // colors the track up to the thumb
    out.textContent = unit === 'size' ? `${v} mm (${(v / 25.4).toFixed(1)} in)` : `${v}${unit}`;
  };
  const set = v => { input.value = v; show(); };
  input.oninput = () => { obj()[key] = +input.value; show(); onChange(); };
  host.append(el);
  set(obj()[key]);
  return (sliders[key] = { set, input, el });
}
const P = () => params;
const changed = () => schedule();

const shape = $('#shapeControls');
for (const [k, name] of Object.entries(G.SHAPES)) $('#shape').add(new Option(name, k));
// a slider that only shows for the named shape
const forShape = (name, ...args) => (slider(shape, P, ...args, changed).el.dataset.shapes = name);
const shownFor = (el, shape) => el.dataset.shapes.split(' ').includes(shape);
forShape('trophy', 'height', 'Cup height', 80, 220, 1, 'size');
forShape('trophy', 'topDia', 'Top diameter', 70, 190, 1, 'size');
forShape('trophy', 'bottomDia', 'Bottom diameter', 45, 110, 1, 'size');
forShape('trophy', 'bulge', 'Bowl curve', -4, 22, 0.5, ' mm');
forShape('trophy', 'lip', 'Rim flare', 0, 10, 0.5, ' mm');
forShape('cylinder', 'cylHeight', 'Height', 80, 230, 1, 'size');
forShape('cylinder', 'cylDia', 'Diameter', 65, 190, 1, 'size');
forShape('football', 'fbLength', 'Length, tip to tip', 120, 250, 1, 'size');
forShape('football', 'fbDia', 'Width', 85, 170, 1, 'size');
forShape('football', 'fbPhotoW', 'Photo width', 60, 180, 1, ' mm');
forShape('football', 'fbPhotoH', 'Photo height', 40, 140, 1, ' mm');
shape.insertAdjacentHTML('beforeend', '<label class="field" data-shapes="football">Laces<select id="laces"><option value="top">On top</option><option value="front">On the front</option><option value="back">On the back</option><option value="none">No laces</option></select></label>');
$('#laces').onchange = e => { params.laces = e.target.value; changed(); };
forShape('flat', 'flatW', 'Width', 60, 240, 1, 'size');
forShape('flat', 'flatH', 'Height', 60, 230, 1, 'size');
forShape('curved', 'curveH', 'Height', 60, 230, 1, 'size');
forShape('curved', 'curveR', 'Curve radius', 45, 110, 1, ' mm');
forShape('curved', 'curveSpan', 'How far it wraps', 40, 180, 1, '°');
forShape('bbjersey fbjersey', 'jerseyW', 'Width', 100, 240, 1, 'size');
forShape('bbjersey fbjersey', 'jerseyH', 'Height', 110, 230, 1, 'size');
forShape('heart', 'heartW', 'Width', 130, 230, 1, 'size');
forShape('heart', 'heartD', 'Depth, front to back', 45, 100, 1, ' mm');
forShape('bbshirt fbshirt', 'shirtW', 'Width', 130, 240, 1, 'size');
forShape('bbshirt fbshirt', 'shirtH', 'Height', 130, 230, 1, 'size');
forShape('bbshirt fbshirt', 'shirtD', 'Depth, front to back', 70, 130, 1, ' mm');
shape.insertAdjacentHTML('beforeend', ['nameText:Name on the back:16', 'numberText:Number on the back:3'].map(s => { const [k, label, max] = s.split(':'); return `<label class="field" data-shapes="bbshirt fbshirt">${label}<input type="text" id="${k}" maxlength="${max}"></label>`; }).join(''));
for (const k of ['nameText', 'numberText']) $(`#${k}`).oninput = e => { params[k] = e.target.value; changed(); };
forShape('flat curved bbjersey fbjersey', 'lightGap', 'Light distance from panel', 25, 130, 1, ' mm');
forShape('flat curved bbjersey fbjersey', 'lightAngle', 'Light tilt (90° faces the panel)', 40, 90, 1, '°');
shape.insertAdjacentHTML('beforeend', '<label class="field" data-shapes="trophy">Handles<select id="handles"><option value="scroll">Scroll (curled ends)</option><option value="loop">Rounded loop</option><option value="classic">Long curl to base</option><option value="square">Long angled to base</option><option value="none">None</option></select></label>');
forShape('trophy', 'handleFlare', 'Handle flare', 14, 50, 1, ' mm');
slider(shape, P, 'clearance', 'Fit gap (looser →)', 0.1, 0.6, 0.05, ' mm', changed);
$('#handles').onchange = e => { params.handles = e.target.value; changed(); };

// part colors: they change the preview and which color each part opens in from the 3MF
const colorInputs = {};
for (const [key, label] of [['baseColor', 'Base / stand'], ['rimColor', 'Rim'], ['handleColor', 'Handles'], ['trimColor', 'Color strips']]) {
  $('#colorControls').insertAdjacentHTML('beforeend', `<label class="field">${label}<input type="color" aria-label="${label} color"></label>`);
  const input = (colorInputs[key] = $('#colorControls').lastElementChild.querySelector('input'));
  input.value = params[key];
  input.oninput = () => { params[key] = input.value; recolor(); };
}
$('#colorControls').insertAdjacentHTML('beforeend', '<label class="check"><input type="checkbox" id="trim"> Add color strips to print and glue on</label>');
$('#trim').onchange = e => { params.trim = e.target.checked; changed(); };
$('#colorsMatch').onclick = () => {
  for (const [k, input] of Object.entries(colorInputs)) if (k !== 'trimColor') input.value = params[k] = params.baseColor;
  recolor();
};
function syncColors() {
  const rim = params.shape === 'trophy' || params.shape === 'cylinder', handles = G.handleStyle(params) !== 'none';
  for (const [k, input] of Object.entries(colorInputs)) {
    input.value = params[k];
    input.parentElement.hidden = (k === 'rimColor' && !rim) || (k === 'handleColor' && !handles) || (k === 'trimColor' && !((G.isJersey(params) || G.isShirt(params)) && params.trim));
  }
  $('#colorsMatch').hidden = !rim;
  $('#trim').checked = params.trim;
  $('#trim').parentElement.hidden = !(G.isJersey(params) || G.isShirt(params));
}

const litho = $('#lithoControls');
litho.insertAdjacentHTML('beforeend', '<label class="field panels-only">Photo fit<select id="mapping"><option value="front">True from the front</option><option value="wrap">Wrap around curve</option></select></label>');
$('#mapping').onchange = e => { params.mapping = e.target.value; changed(); };
slider(litho, P, 'coverage', 'Photo width (each side)', 30, 80, 1, '°', changed).el.classList.add('panels-only');
slider(litho, P, 'marginTop', 'Top border', 4, 40, 1, ' mm', changed);
slider(litho, P, 'marginBottom', 'Bottom border', 3, 40, 1, ' mm', changed);
slider(litho, P, 'minT', 'Thinnest (white)', 0.4, 1.4, 0.05, ' mm', changed);
slider(litho, P, 'maxT', 'Thickest (black)', 1.8, 4, 0.05, ' mm', changed);
slider(litho, P, 'borderT', 'Plain wall', 0.8, 3.2, 0.05, ' mm', changed);

const lightSel = $('#light');
for (const [k, l] of Object.entries(G.LIGHTS)) lightSel.add(new Option(l.name, k));
slider($('#lightControls'), P, 'lightDia', 'Light diameter', 30, 100, 0.5, ' mm', () => { setCustom(); changed(); });
slider($('#lightControls'), P, 'lightHeight', 'Pocket depth', 8, 70, 0.5, ' mm', () => { setCustom(); changed(); });
function setCustom() { params.light = lightSel.value = 'custom'; $('#lightNote').textContent = G.LIGHTS.custom.note; }
function applyLight(key) {
  const l = G.LIGHTS[key];
  params.light = key; params.lightDia = l.dia; params.lightHeight = l.height;
  sliders.lightDia.set(l.dia); sliders.lightHeight.set(l.height);
  $('#lightNote').textContent = l.note;
}
lightSel.onchange = () => { applyLight(lightSel.value); changed(); };

for (const k of Object.keys(PRINTERS)) $('#printer').add(new Option(k, k));
$('#printer').onchange = () => updateChecks();
$('#layer').onchange = $('#nozzle').onchange = () => updateChecks();

const photoHost = $('#photoControls');
const current = () => (active() ? active().settings : { ...PHOTO_DEFAULTS });
const photoChanged = () => schedule();
const photoSliders = [
  ['zoom', 'Zoom', 0.5, 5, 0.01, '×'], ['angle', 'Straighten', -45, 45, 0.5, '°'],
  ['brightness', 'Brightness', -100, 100, 1, ''], ['contrast', 'Contrast', -60, 100, 1, ''],
  ['shadows', 'Lift shadows', 0, 150, 1, ''], ['clarity', 'Face detail', 0, 150, 1, ''],
  ['sharpness', 'Sharpness', 0, 150, 1, ''],
];
for (const [k, label, a, b, s, u] of photoSliders) slider(photoHost, current, k, label, a, b, s, u, photoChanged);
photoHost.insertAdjacentHTML('beforeend', '<label class="check"><input type="checkbox" id="auto" checked> Auto levels</label><button id="rotate">Rotate 90°</button> ');
$('#auto').onchange = e => { current().auto = e.target.checked; schedule(); };
$('#rotate').onclick = async () => {
  const ph = active();
  if (!ph) return;
  const c = document.createElement('canvas');
  c.width = ph.bitmap.height; c.height = ph.bitmap.width;
  const x = c.getContext('2d');
  x.translate(c.width, 0); x.rotate(Math.PI / 2); x.drawImage(ph.bitmap, 0, 0);
  ph.src = c.toDataURL('image/jpeg', 0.92);
  ph.bitmap = await createImageBitmap(c);
  schedule();
};
function syncPhotoControls() {
  const s = current();
  for (const [k] of photoSliders) sliders[k].set(s[k]);
  $('#auto').checked = s.auto;
}
$('#resetPhoto').onclick = () => {
  if (active()) active().settings = { ...PHOTO_DEFAULTS };
  syncPhotoControls(); schedule();
};

// ---------- photos ----------
async function setPhoto(which, blob, settings) {
  const bmp = await createImageBitmap(blob, { imageOrientation: 'from-image' });
  // keep a copy no bigger than needed, so saved projects stay small
  const k = Math.min(1, 2200 / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  x.imageSmoothingQuality = 'high';
  x.drawImage(bmp, 0, 0, c.width, c.height);
  const photo = { bitmap: await createImageBitmap(c), src: c.toDataURL('image/jpeg', 0.92), settings: { ...PHOTO_DEFAULTS, ...settings } };
  if (which === 'wrap') {
    if (photos.wrap.length >= MAX_WRAP) return;
    sel = photos.wrap.push(photo) - 1;
  } else photos[which] = photo;
  if (which === 'back') { params.backPhoto = true; $('#backPhoto').checked = true; }
  syncPhotoControls();
  schedule();
}
async function addPhotos(files) {
  const list = [...files].filter(f => f.type.startsWith('image/'));
  if (!list.length) return;
  if (!isWrap()) return setPhoto(face, list[0]);
  for (const f of list) await setPhoto('wrap', f);   // one at a time keeps the chosen order
}
$('#file').onchange = e => { addPhotos(e.target.files); e.target.value = ''; };
const cropBox = $('.crop');
cropBox.ondragover = e => e.preventDefault();
cropBox.ondrop = e => { e.preventDefault(); addPhotos(e.dataTransfer.files); };

const cropCanvas = $('#crop');
let drag = null;
cropCanvas.onpointerdown = e => { if (active()) { drag = [e.clientX, e.clientY]; cropCanvas.setPointerCapture(e.pointerId); } };
cropCanvas.onpointermove = e => {
  if (!drag) return;
  const s = current(), box = cropCanvas.getBoundingClientRect();
  s.panX += (e.clientX - drag[0]) / box.width;
  s.panY += (e.clientY - drag[1]) / box.height;
  drag = [e.clientX, e.clientY];
  schedule();
};
cropCanvas.onpointerup = cropCanvas.onpointercancel = () => (drag = null);
cropCanvas.onwheel = e => {
  if (!active()) return;
  e.preventDefault();
  const s = current();
  s.zoom = Math.min(5, Math.max(0.5, s.zoom * (e.deltaY < 0 ? 1.06 : 1 / 1.06)));
  sliders.zoom.set(s.zoom.toFixed(2));
  schedule();
};

function selectFace(f) {
  face = f;
  for (const b of $('#faceTabs').children) b.classList.toggle('on', b.dataset.face === f);
}
$('#faceTabs').onclick = e => {
  const f = e.target.dataset.face;
  if (!f) return;
  selectFace(f);
  $('#backRow').hidden = f !== 'back';
  syncPhotoControls(); schedule();
  lookFrom(f === 'back' ? Math.PI : 0);
};
$('#backPhoto').onchange = e => { params.backPhoto = e.target.checked; schedule(); };

// ---------- full wrap ----------
function applyLayout() {
  const wrap = isWrap();
  $('#layout').value = params.layout; $('#wrapFit').value = params.wrapFit;
  if (isFlatish() && face !== 'front') selectFace('front');
  $('#shape').value = params.shape; $('#laces').value = params.laces;
  $('#nameText').value = params.nameText; $('#numberText').value = params.numberText;
  for (const el of document.querySelectorAll('[data-shapes]')) el.hidden = !shownFor(el, params.shape);
  $('#layout').parentElement.hidden = isFlatish() || ownFit();
  $('#wrapBox').hidden = !wrap;
  $('#faceTabs').hidden = wrap || isFlatish();
  $('#backRow').hidden = wrap || face !== 'back';
  for (const el of document.querySelectorAll('.panels-only')) el.hidden = wrap || isFlatish() || ownFit();
  // the football sizes its photo directly, so the border sliders do nothing for it
  sliders.marginTop.el.hidden = sliders.marginBottom.el.hidden = params.shape === 'football';
  $('#chooseLabel').textContent = wrap ? 'Add photos' : 'Choose photo';
  $('#file').multiple = wrap;
}
$('#shape').onchange = e => {
  params.shape = e.target.value;
  applyLayout(); syncPhotoControls(); schedule(); lookFrom(0);
};
$('#layout').onchange = e => {
  params.layout = e.target.value;
  // start the wrap with the photos already chosen, so nothing has to be picked twice
  if (isWrap() && !photos.wrap.length) {
    for (const ph of [photos.front, params.backPhoto ? photos.back : null]) {
      if (ph) photos.wrap.push({ ...ph, settings: { ...ph.settings, zoom: 1, panX: 0, panY: 0 } });
    }
    sel = 0;
  }
  applyLayout(); syncPhotoControls(); schedule(); lookFrom(0);
};
$('#wrapFit').onchange = e => { params.wrapFit = e.target.value; changed(); };
slider($('#wrapControls'), P, 'wrapGap', 'Plain gap between photos', 0, 20, 0.5, ' mm', changed);
slider($('#wrapControls'), P, 'wrapTurn', 'Turn the wrap', -180, 180, 1, '°', changed);
function movePhoto(step) {
  const to = sel + step;
  if (to < 0 || to >= photos.wrap.length) return;
  [photos.wrap[sel], photos.wrap[to]] = [photos.wrap[to], photos.wrap[sel]];
  sel = to;
  schedule();
}
$('#moveLeft').onclick = () => movePhoto(-1);
$('#moveRight').onclick = () => movePhoto(1);
$('#removePhoto').onclick = () => {
  photos.wrap.splice(sel, 1);
  sel = Math.max(0, Math.min(sel, photos.wrap.length - 1));
  syncPhotoControls(); schedule();
};
const stripCanvas = $('#wrapStrip');
stripCanvas.onclick = e => {
  const n = photos.wrap.length;
  if (!n) return;
  const box = stripCanvas.getBoundingClientRect();
  sel = Math.min(n - 1, Math.floor((e.clientX - box.left) / box.width * n));
  syncPhotoControls(); schedule();
};

const panel = (side = face) => G.panelSize(params, photos.wrap.length, side);
const prepared = (ph, size, res) => prepare(ph.bitmap, ph.settings, size.width, size.height, res, isWrap() && params.wrapFit === 'stretch');

function preparedImages(res) {
  const size = panel();
  if (isWrap()) return { wrap: photos.wrap.map(ph => prepared(ph, size, res)) };
  const make = k => photos[k] && prepared(photos[k], panel(k), res);
  const out = { front: make('front'), back: params.backPhoto && !isFlatish() ? make('back') : null };
  if (G.isShirt(params)) out.back = lettering(out.back, panel('back'), res);
  return out;
}
// the name and number, drawn dark with a light edge so they stand out on any photo
function lettering(img, size, res) {
  const name = params.nameText.trim().toUpperCase(), number = params.numberText.trim();
  if (!name && !number) return img;
  const c = document.createElement('canvas');
  if (img) paintGray(c, img);
  else { c.width = Math.round(size.width / res); c.height = Math.round(size.height / res); }
  const x = c.getContext('2d');
  if (!img) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
  const k = c.height / size.height;               // pixels per mm
  x.textAlign = 'center'; x.textBaseline = 'top'; x.lineJoin = 'round';
  x.strokeStyle = '#fff'; x.fillStyle = '#000';
  const write = (text, tall, down, wide) => {
    if (!text) return;
    x.font = `900 ${tall * k}px "Arial Black", Impact, sans-serif`;
    x.lineWidth = tall * k * 0.16;
    x.strokeText(text, c.width / 2, down * k, wide * k);
    x.fillText(text, c.width / 2, down * k, wide * k);
  };
  write(name, 17, size.height * 0.2, 90);
  write(number, 52, size.height * 0.2 + 22, 90);
  const px = x.getImageData(0, 0, c.width, c.height).data;
  return { w: c.width, h: c.height, data: Float32Array.from({ length: c.width * c.height }, (_, i) => px[i * 4] / 255) };
}
// all the wrap photos side by side, the way they go round the cup
function drawStrip(size) {
  const n = photos.wrap.length;
  stripCanvas.hidden = !n;
  if (!n) return;
  const gap = params.wrapGap, total = n * (size.width + gap), k = 560 / total;
  stripCanvas.width = 560; stripCanvas.height = Math.max(20, Math.round(size.height * k));
  const x = stripCanvas.getContext('2d');
  x.fillStyle = '#c9c6bd'; x.fillRect(0, 0, stripCanvas.width, stripCanvas.height);
  const tile = document.createElement('canvas');
  photos.wrap.forEach((ph, i) => {
    paintGray(tile, prepared(ph, size, 1 / k));
    const left = (i * (size.width + gap) + gap / 2) * k, wide = size.width * k;
    x.drawImage(tile, left, 0, wide, stripCanvas.height);
    x.fillStyle = i === sel ? '#e8a33d' : '#0009';
    x.fillRect(left, 0, 26, 30);
    x.fillStyle = '#fff'; x.font = 'bold 22px sans-serif';
    x.fillText(i + 1, left + 7, 23);
    if (i === sel) { x.strokeStyle = '#e8a33d'; x.lineWidth = 5; x.strokeRect(left + 2.5, 2.5, wide - 5, stripCanvas.height - 5); }
  });
}
function drawCropPreview() {
  const size = panel();
  const ph = active();
  if (isWrap()) drawStrip(size);
  $('#cropHint').hidden = !!ph;
  $('#cropHint').textContent = isWrap() ? 'Drop photos here' : 'Drop a photo here';
  if (ph) paintGray(cropCanvas, prepared(ph, size, Math.max(size.width, size.height) / 560));
  else { cropCanvas.width = 280; cropCanvas.height = Math.round(280 * size.height / size.width); }
  if (G.isJersey(params)) shadeOutside(size, G.jerseyOutline(params));
  if (G.isHeart(params)) shadeOutside(size, G.heartOutline(params));
}
// darken the parts of the photo that the shape's outline cuts off
function shadeOutside(size, outline) {
  const x = cropCanvas.getContext('2d'), w = cropCanvas.width, h = cropCanvas.height;
  const pts = outline.map(([a, z]) => [(a + size.width / 2) / size.width * w, (size.z2 - z) / size.height * h]);
  x.beginPath();
  x.rect(0, 0, w, h);
  pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b)));
  x.closePath();
  x.fillStyle = '#000a';
  x.fill('evenodd');
}

// ---------- 3D view ----------
const host = $('#view');
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
host.append(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 1, 5000);
camera.up.set(0, 0, 1);
const controls = new OrbitControls(camera, renderer.domElement);
const hemi = new THREE.HemisphereLight(0xffffff, 0x303540, 1.6);
hemi.position.set(0, 0, 1);
const sun = new THREE.DirectionalLight(0xffffff, 1.6);
sun.position.set(-1.4, -1, 0.7);
scene.add(hemi, sun);
const group = new THREE.Group();
scene.add(group);

function lookFrom(angle) {
  const d = G.dims(params);
  const tall = host.clientWidth / Math.max(1, host.clientHeight);   // back off on narrow screens so the sides fit
  const dist = Math.max(d.total, d.rMax * 2.6) * (view === 'exploded' ? 4 : 2.3) * Math.max(1, 1.1 / (tall || 1.1));
  const mid = d.total * (view === 'exploded' ? 0.75 : 0.5);
  camera.position.set(Math.sin(angle) * dist, -Math.cos(angle) * dist, mid + dist * 0.12);
  controls.target.set(0, 0, mid);
  controls.update();
}
$('#frontView').onclick = () => lookFrom(0);
$('#backViewBtn').onclick = () => lookFrom(Math.PI);
$('#viewTabs').onclick = e => {
  const v = e.target.dataset.view;
  if (!v) return;
  view = v;
  for (const b of $('#viewTabs').children) b.classList.toggle('on', b.dataset.view === v);
  show();
  lookFrom(0);
};

let parts = [];
// How light comes through the filament, measured from a printed shade test strip (0.8-3.2 mm, 2026-12-16):
// the color of the 0.8 mm step, and how fast red, green and blue fade per mm of extra thickness.
const SHADE = { at: 0.8, color: [0.90, 0.774, 0.414], fade: [0.224, 0.314, 0.614] };
function geometryFor(mesh, placeFn, glow) {
  const placed = G.transform(mesh, placeFn);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(placed.positions), 3));
  g.setIndex(new THREE.BufferAttribute(placed.indices, 1));
  if (glow) {
    // light through the wall falls off exponentially with thickness, blue fastest
    const n = mesh.positions.length / 3, col = new Float32Array(n * 3);
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const t = !mesh.tags || mesh.tags[i] < 0 ? params.borderT : mesh.tags[i];
      const [r, g, b] = SHADE.color.map((v, k) => Math.min(1, v * Math.exp(-(t - SHADE.at) * SHADE.fade[k])));
      c.setRGB(r, g, b, THREE.LinearSRGBColorSpace);
      col.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  g.dispose();
  return flat;
}

function show() {
  for (const m of group.children) { m.geometry.dispose(); m.material.dispose(); }
  group.clear();
  const lit = view === 'lit';
  scene.background = new THREE.Color(lit ? 0x0b0c0f : 0x2a2e36);
  hemi.intensity = lit ? 0.45 : 1.6;
  sun.intensity = lit ? 0.5 : 1.8;
  const lift = { base: 0, trim: 0.45, cup: 0.45, cap: 0.45, handle: 0.45, ring: 0.95, foot: 0.3, holder: 0.6, plug: -0.25 };
  const d = G.dims(params), H = params.shape === 'football' ? d.Rm * 1.6 : d.H;
  for (const part of parts) {
    const places = part.place2 ? [part.place, part.place2] : [part.place];
    places.forEach((place, i) => {
      const dz = view === 'exploded' ? lift[part.key] * H : 0;
      const dx = view !== 'exploded' ? 0 : part.key === 'handle' ? (i ? -1 : 1) * 45 : part.key === 'cap' ? -55 : 0;
      const forward = view === 'exploded' && part.key === 'trim' ? -40 : 0;
      const fn = (x, y, z) => { const [a, b, c] = place(x, y, z); return [a + dx, b + forward, c + dz]; };
      const mesh = part.shown || part.print;   // some parts print flat but sit curved
      const glow = lit && (part.key === 'cup' || part.key === 'cap');
      const material = glow
        ? new THREE.MeshBasicMaterial({ vertexColors: true })
        : new THREE.MeshStandardMaterial({ color: COLOR_OF[part.key] ? params[COLOR_OF[part.key]] : 0xf1efe8, roughness: 0.65, metalness: 0.05 });
      const item = new THREE.Mesh(glow ? geometryFor(mesh, fn, true) : geometryFor(mesh, fn, false), material);
      item.userData.part = part.key;
      group.add(item);
    });
  }
  recolor();
}

// Repaint the colored parts only. The color picker calls this on every movement, so it must not rebuild anything.
function recolor() {
  for (const { material, userData: { part } } of group.children) {
    if (!material.vertexColors && COLOR_OF[part]) material.color.set(params[COLOR_OF[part]]);
    if (part === 'trim' && view === 'lit') material.emissive.set(params.trimColor).multiplyScalar(0.35);   // keep the team color readable
  }
}

new ResizeObserver(() => {
  const w = host.clientWidth, h = host.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}).observe(host);
renderer.setAnimationLoop(() => renderer.render(scene, camera));

// ---------- rebuild ----------
// A quick rough pass keeps the sliders responsive; the detailed one follows once things settle.
const DRAFT = 0.8;
let timer = 0, sharpenTimer = 0, held = false;
function schedule() {
  clearTimeout(timer); clearTimeout(sharpenTimer);
  $('#status').textContent = 'Updating…';
  timer = setTimeout(rebuild, 180);
}
function sharpenSoon() {
  clearTimeout(sharpenTimer);
  if (held) return;   // still dragging: wait for the release
  sharpenTimer = setTimeout(() => rebuild(+$('#detail').value), 450);
}
addEventListener('pointerdown', e => {
  if (e.target.matches('input[type=range], #crop')) { held = true; clearTimeout(sharpenTimer); }
}, true);
for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => {
  if (held) { held = false; schedule(); }
}, true);
$('#detail').onchange = () => schedule();
function rebuild(res = DRAFT) {
  const sharp = res < DRAFT, wanted = +$('#detail').value;
  try {
    if (!sharp) drawCropPreview();
    parts = G.buildAll(params, preparedImages(res / 1.5), res);
    syncColors();
    show();
    updateChecks();
    const d = G.dims(params);
    // the curled handles rise above the rim
    let tall = d.total;
    if (G.handleStyle(params) !== 'none') {
      const h = G.handlePath(params);
      tall = Math.max(tall, ...h.pts.map(q => q[1] + h.width / 2));
    }
    const more = !sharp && wanted < DRAFT;
    $('#status').textContent = `Assembled height ${tall.toFixed(0)} mm (${(tall / 25.4).toFixed(1)} in)${more ? ' · sharpening…' : ''}`;
    if (more) sharpenSoon();
  } catch (err) {
    console.error(err);
    $('#status').textContent = 'Could not build the model: ' + err.message;
  }
}

function updateChecks() {
  if (!parts.length) return;
  const d = G.dims(params), bed = PRINTERS[$('#printer').value];
  const items = [];
  const tooBig = parts.filter(p => { const s = G.bounds(p.print).size; return s[0] > bed.x || s[1] > bed.y || s[2] > bed.z; });
  items.push(tooBig.length
    ? ['warn', `Too big for the ${$('#printer').value} plate: ${tooBig.map(p => p.name.toLowerCase()).join(', ')}. Lower the height or diameter.`]
    : ['', `Every part fits the ${$('#printer').value} plate`]);
  if (isFlatish()) items.push(['', 'Prints standing up, no supports. Use a brim so the panel stays put.']);
  else if (G.isHeart(params)) items.push(['', 'Prints standing on its collar. Use a brim.']);
  else if (d.football && G.isShirt(params)) items.push(['', 'Prints standing on its hem. Tree supports hold up the sleeve cuffs.']);
  else if (G.isShirt(params)) items.push(d.overhang > 56 ? ['warn', `Overhang ${d.overhang.toFixed(0)}° from vertical. Make the jersey taller.`] : ['', 'Prints standing on its hem, no supports needed']);
  else items.push(d.overhang > 50 ? ['warn', `Overhang ${d.overhang.toFixed(0)}° from vertical. Lower the bowl curve or top diameter.`]
    : ['', `Steepest cup overhang ${d.overhang.toFixed(0)}°, no supports needed`]);
  if (d.bottomRaised) items.push(['warn', `${params.shape === 'cylinder' ? 'Diameter' : 'Bottom diameter'} raised to ${(d.rb * 2).toFixed(0)} mm so the light fits`]);
  if (d.radiusRaised) items.push(['warn', `Curve radius raised to ${Math.ceil(d.rc)} mm so the light fits behind it`]);
  if (isFlatish()) items.push(d.gap > params.lightGap + 0.5
    ? ['warn', `Light moved back to ${Math.round(d.gap)} mm so the holder clears the panel`]
    : ['', `Set the angle foot so the light is ${Math.round(d.gap)} mm behind the panel`]);
  if (d.ballRaised) items.push(['warn', `Football width raised to ${Math.ceil(d.Rm * 2)} mm so the light fits underneath`]);
  if (G.handleStyle(params) !== 'none') {
    const h = G.handlePath(params);
    if (!h.clear) items.push(['warn', 'Handles may touch the cup. Try another handle style.']);
    else if (h.flare > params.handleFlare) items.push(['warn', `Handle flare raised to ${h.flare} mm so the handles clear the cup`]);
  }
  if (+$('#nozzle').value > 0.4) items.push(['warn', 'A nozzle over 0.4 mm loses face detail']);
  if (+$('#layer').value > 0.16) items.push(['warn', 'Layers over 0.16 mm show as bands in the photo']);
  if (params.minT < 2 * +$('#nozzle').value - 0.05) items.push(['warn', `Thinnest wall ${params.minT} mm is under two nozzle widths`]);
  if (isWrap()) {
    if (!photos.wrap.length) items.push(['warn', 'No photos in the wrap yet']);
    const taper = panel().taper;
    if (taper > 1.25) items.push(['warn', params.shape === 'trophy'
      ? `The cup flares, so the picture is ${Math.round((taper - 1) * 100)}% wider at the top than the bottom. Bring the top and bottom diameters closer to reduce it.`
      : `This shape changes width, so the picture is ${Math.round((taper - 1) * 100)}% wider at its widest point than at its narrowest.`]);
    if (G.handleStyle(params) !== 'none') items.push(['warn', 'Handles stand in front of the wrap on the left and right. Turn the wrap to move faces, or pick no handles.']);
  } else {
    if (!photos.front) items.push(['warn', 'No front photo yet']);
    if (params.backPhoto && !isFlatish() && !photos.back) items.push(['warn', 'Back photo is ticked but none chosen']);
  }
  $('#checks').innerHTML = items.map(([c, t]) => `<li class="${c}">${t}</li>`).join('');
}

// ---------- export / project ----------
function download(name, data, type = 'application/octet-stream') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
// stock Bambu settings for the chosen printer; the 3MF needs them to open as a project
async function bambuProject() {
  const key = { P2S: 'p2s', A1: 'a1', P3C: 'p3c' }[$('#printer').value] || 'p2s';
  const [r, k] = await Promise.all([fetch(`bambu/${key}.json`), fetch('bambu/filament-keys.json')]);
  if (!r.ok || !k.ok) throw new Error(`could not load the ${key.toUpperCase()} print settings`);
  return [await r.json(), (await k.json())[key]];
}
export async function exportData(kind, res = +$('#quality').value) {
  if (kind === 'strip') return stl(G.buildTestStrip(params.minT, params.maxT));
  const built = G.buildAll(params, preparedImages(res / 1.5), res);
  if (kind === '3mf') { const [project, keys] = await bambuProject(); return threeMF(built, params.shape, project, $('#layer').value, params, keys); }
  return zip(built.map(p => ({ name: `${p.key}${p.qty > 1 ? `_print${p.qty}` : ''}.stl`, data: stl(p.print) })));
}
function exporter(button, kind, name) {
  $(button).onclick = () => {
    const b = $(button), label = b.textContent;
    b.disabled = true; b.textContent = 'Building…';
    setTimeout(async () => {
      try { download(name(), await exportData(kind)); }
      catch (err) { alert('Export failed: ' + err.message + '\nTry a lower export detail.'); }
      b.disabled = false; b.textContent = label;
    }, 60);
  };
}
exporter('#export3mf', '3mf', () => `${params.shape}.3mf`);
exporter('#exportZip', 'zip', () => `${params.shape}-stl.zip`);
exporter('#exportStrip', 'strip', () => 'shade-test-strip.stl');

$('#saveProject').onclick = () => {
  const keep = v => v && { src: v.src, settings: v.settings };
  const data = { app: 'elevat3d-lithophane', version: 2, params, printer: $('#printer').value,
    photos: { front: keep(photos.front), back: keep(photos.back), wrap: photos.wrap.map(keep) } };
  download(`${params.shape}-project.json`, JSON.stringify(data), 'application/json');
};
$('#openProject').onchange = async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (data.app !== 'elevat3d-lithophane') throw new Error('not a studio project file');
    Object.assign(params, G.DEFAULTS, data.params);
    for (const [k, s] of Object.entries(sliders)) if (k in params) s.set(params[k]);
    $('#handles').value = params.handles; $('#mapping').value = params.mapping;
    lightSel.value = params.light; $('#backPhoto').checked = params.backPhoto;
    $('#printer').value = data.printer || 'P2S';
    photos.front = photos.back = null;
    photos.wrap.length = 0;
    const { front, back, wrap = [] } = data.photos || {};
    for (const [k, v] of [['front', front], ['back', back], ...wrap.map(w => ['wrap', w])]) {
      if (!v || !v.src.startsWith('data:image/')) continue;
      await setPhoto(k, await (await fetch(v.src)).blob(), v.settings);
    }
    sel = 0;
    params.backPhoto = !!data.params.backPhoto; $('#backPhoto').checked = params.backPhoto;
    applyLayout(); syncPhotoControls();
    schedule();
  } catch (err) { alert('Could not open that file: ' + err.message); }
};

applyLight(params.light);
lightSel.value = params.light;
applyLayout();
rebuild();
lookFrom(0);

window.studio = { params, photos, setPhoto, exportData, lookFrom, schedule, renderer };
