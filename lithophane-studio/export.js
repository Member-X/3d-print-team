// Binary STL, 3MF and zip writers. No libraries.
import { bounds, isPanel } from './geometry.js';

export function stl(mesh) {
  const { positions: P, indices: I } = mesh;
  const count = I.length / 3;
  const buf = new ArrayBuffer(84 + count * 50);
  const v = new DataView(buf);
  v.setUint32(80, count, true);
  let o = 84;
  for (let t = 0; t < count; t++) {
    const a = I[t * 3] * 3, b = I[t * 3 + 1] * 3, c = I[t * 3 + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2];
    const wx = P[c] - P[a], wy = P[c + 1] - P[a + 1], wz = P[c + 2] - P[a + 2];
    let nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
    const l = Math.hypot(nx, ny, nz) || 1;
    for (const n of [nx / l, ny / l, nz / l]) { v.setFloat32(o, n, true); o += 4; }
    for (const i of [a, b, c]) for (let k = 0; k < 3; k++) { v.setFloat32(o, P[i + k], true); o += 4; }
    o += 2;
  }
  return new Uint8Array(buf);
}

const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(data) {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i++) c = crcTable[(c ^ data[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// Uncompressed zip: [{ name, data: Uint8Array }]
export function zip(files) {
  const enc = new TextEncoder();
  const chunks = [], central = [];
  let offset = 0;
  const header = (sig, fields) => {
    const size = 4 + fields.reduce((s, [, n]) => s + n, 0);
    const d = new DataView(new ArrayBuffer(size));
    d.setUint32(0, sig, true);
    let o = 4;
    for (const [val, n] of fields) { n === 2 ? d.setUint16(o, val, true) : d.setUint32(o, val, true); o += n; }
    return new Uint8Array(d.buffer);
  };
  for (const f of files) {
    const name = enc.encode(f.name), crc = crc32(f.data), len = f.data.length;
    const common = [[20, 2], [0x800, 2], [0, 2], [0, 2], [0x21, 2], [crc, 4], [len, 4], [len, 4], [name.length, 2], [0, 2]];
    const local = header(0x04034b50, common);
    chunks.push(local, name, f.data);
    central.push(header(0x02014b50, [[20, 2], ...common, [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]), name);
    offset += local.length + name.length + len;
  }
  const size = central.reduce((s, c) => s + c.length, 0);
  chunks.push(...central, header(0x06054b50, [[0, 2], [0, 2], [files.length, 2], [files.length, 2], [size, 4], [offset, 4], [0, 2]]));
  const out = new Uint8Array(chunks.reduce((s, c) => s + c.length, 0));
  let o = 0;
  for (const c of chunks) { out.set(c, o); o += c.length; }
  return out;
}

// Bambu Studio settings saved on each part. They sit on top of whatever printer and filament are selected.
export function printSettings(part, shape, layer = '0.12') {
  if (part.key !== 'cup' && part.key !== 'cap') return { sparse_infill_density: '15%', enable_support: '0' };
  const s = { layer_height: layer, wall_loops: '6', sparse_infill_density: '15%', enable_support: '0' };
  const panel = isPanel({ shape });
  // the football sleeve cuffs hang in the air
  if (part.key === 'cup' && shape === 'fbshirt') Object.assign(s, { enable_support: '1', support_type: 'tree(auto)', support_on_build_plate_only: '1' });
  if (part.key === 'cup' && (panel || shape === 'football')) Object.assign(s, { brim_type: 'outer_only', brim_width: '5' });
  // the heart is tall and heavy on a small ring: a wide brim inside and out, touching the part
  if (part.key === 'cup' && shape === 'heart') Object.assign(s, { brim_type: 'outer_and_inner', brim_width: '10', brim_object_gap: '0', outer_wall_speed: '60' });
  if (panel) s.outer_wall_speed = '40';   // cheap on a panel; on a cup it more than doubles the print time
  return s;
}

// Which color setting a part follows; the lithophane itself is always white.
export const COLOR_OF = { base: 'baseColor', holder: 'baseColor', foot: 'baseColor', plug: 'baseColor', ring: 'rimColor', handle: 'handleColor', trim: 'trimColor' };

// Turns a one-filament project into one with a filament slot per color.
function withColors(project, colors, filamentKeys) {
  const n = colors.length, out = { ...project };
  for (const k of filamentKeys) if (Array.isArray(project[k])) out[k] = colors.flatMap(() => project[k]);
  for (const k of ['different_settings_to_system', 'inherits_group']) {
    const v = project[k];
    if (Array.isArray(v)) out[k] = [v[0], ...colors.map(() => v[1]), v[v.length - 1]];
  }
  out.filament_colour = colors;
  if ('filament_multi_colour' in project) out.filament_multi_colour = colors;
  out.flush_volumes_vector = colors.flatMap(() => ['140', '140']);
  out.flush_volumes_matrix = colors.flatMap((_, i) => colors.map((_, j) => (i === j ? '0' : '280')));
  return out;
}

const xml = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// A Bambu Studio project: every part on its own plate, with its print settings attached.
// project is the printer/process/filament settings JSON from bambu/*.json. Bambu Studio ignores
// settings in a 3MF that isn't marked as its own, so this has to look like one of its projects.
export function threeMF(parts, shape, project, layer, params, filamentKeys) {
  const colorFor = part => (params[COLOR_OF[part.key]] || '#ffffff').toUpperCase();
  const colors = [...new Set(['#FFFFFF', ...parts.map(colorFor)])];
  project = withColors(project, colors, filamentKeys);
  const enc = new TextEncoder();
  const BED = 256, STRIDE = BED * 1.2, cols = Math.ceil(Math.sqrt(parts.length));
  const chunks = [];
  let text = '<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:BambuStudio="http://schemas.bambulab.com/package/2021">\n'
    + `<metadata name="Application">BambuStudio-${project.version}</metadata>\n<metadata name="BambuStudio:3mfVersion">1</metadata>\n<resources>\n`;
  const flush = () => { chunks.push(enc.encode(text)); text = ''; };
  const items = [], objects = [], plates = [];
  parts.forEach((part, n) => {
    const id = n + 1, meshId = 101 + n;
    const { positions: P, indices: I } = part.print;
    text += `<object id="${meshId}" type="model"><mesh><vertices>\n`;
    for (let i = 0; i < P.length; i += 3) {
      text += `<vertex x="${P[i].toFixed(3)}" y="${P[i + 1].toFixed(3)}" z="${P[i + 2].toFixed(3)}"/>`;
      if (text.length > 1e6) flush();
    }
    text += '</vertices><triangles>\n';
    for (let i = 0; i < I.length; i += 3) {
      text += `<triangle v1="${I[i]}" v2="${I[i + 1]}" v3="${I[i + 2]}"/>`;
      if (text.length > 1e6) flush();
    }
    text += `</triangles></mesh></object>\n<object id="${id}" type="model"><components><component objectid="${meshId}"/></components></object>\n`;

    const b = bounds(part.print);
    const x0 = (n % cols) * STRIDE + BED / 2 - (b.min[0] + b.max[0]) / 2;
    const yMid = -Math.floor(n / cols) * STRIDE + BED / 2 - (b.min[1] + b.max[1]) / 2;
    const step = b.size[1] + 12;   // copies sit one behind the other
    const instances = [];
    for (let q = 0; q < part.qty; q++) {
      const y = yMid + (q - (part.qty - 1) / 2) * step;
      items.push(`<item objectid="${id}" transform="1 0 0 0 1 0 0 0 1 ${x0.toFixed(3)} ${y.toFixed(3)} ${(-b.min[2]).toFixed(3)}" printable="1"/>`);
      instances.push(`    <model_instance>\n      <metadata key="object_id" value="${id}"/>\n      <metadata key="instance_id" value="${q}"/>\n      <metadata key="identify_id" value="${id * 10 + q}"/>\n    </model_instance>`);
    }
    const meta = Object.entries({ name: part.name, extruder: String(colors.indexOf(colorFor(part)) + 1), ...printSettings(part, shape, layer) })
      .map(([k, v]) => `    <metadata key="${k}" value="${xml(v)}"/>`).join('\n');
    objects.push(`  <object id="${id}">\n${meta}\n    <part id="${meshId}" subtype="normal_part">\n      <metadata key="name" value="${xml(part.name)}"/>\n    </part>\n  </object>`);
    plates.push(`  <plate>\n    <metadata key="plater_id" value="${id}"/>\n    <metadata key="plater_name" value="${xml(part.name)}"/>\n    <metadata key="locked" value="false"/>\n${instances.join('\n')}\n  </plate>`);
  });
  text += `</resources>\n<build>\n${items.join('\n')}\n</build>\n</model>\n`;
  flush();
  const model = new Uint8Array(chunks.reduce((s, c) => s + c.length, 0));
  let o = 0;
  for (const c of chunks) { model.set(c, o); o += c.length; }
  return zip([
    { name: '[Content_Types].xml', data: enc.encode('<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>') },
    { name: '_rels/.rels', data: enc.encode('<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>') },
    { name: '3D/3dmodel.model', data: model },
    { name: 'Metadata/model_settings.config', data: enc.encode(`<?xml version="1.0" encoding="UTF-8"?>\n<config>\n${objects.join('\n')}\n${plates.join('\n')}\n</config>\n`) },
    { name: 'Metadata/project_settings.config', data: enc.encode(JSON.stringify(project)) },
  ]);
}
