// Gyroscope v2 (2026-11-27): v1 printed loose - rings slid 1 mm and the 1 mm-deep cones slipped out.
// v2: gap 0.6 mm, cones r3 (45 deg, 3 long) reaching ~1.9 mm into the next ring, walls 4.5 mm, height 7 mm.
// Sockets by Cut out with 0.4 mm clearance (as in the video). Exports print-files/gyroscope-Lailani-v2.3mf.
import { Layerling, openEditor, sleep } from "./lib.mjs";
const PF = "H:/ClaudeStuff/3d-print-team/video-scripts/name-ornament/print-files";
const lay = new Layerling(); await lay.init();
const { browser } = await openEditor(lay, { width: 1600, height: 900 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const newId = async (before) => (await objs()).find((o) => !before.has(o.id))?.id;
async function mk(a) { const b = new Set((await objs()).map((o) => o.id)); await lay.call("layerling_create_shape", a); return newId(b); }
async function group(ids, name, color) {
  const b = new Set((await objs()).map((o) => o.id));
  await lay.call("layerling_group_objects", { ids, timeoutMs: 60000 });
  let id; for (let i = 0; i < 40 && !id; i++) { id = await newId(b); if (!id) await sleep(300); }
  await lay.call("layerling_update_object", { id, name, multicolor: true, ...(color ? { color } : {}) }).catch(() => {});
  return id;
}
async function cut(part, host) {
  const b = new Set((await objs()).map((o) => o.id));
  await lay.call("layerling_cut_out", { partId: part, hostId: host, clearance: 0.4, timeoutMs: 90000 });
  return (await newId(b)) ?? host;
}
const H = 7, WALL = 4.5, GAP = 0.6, R = 3;            // ring height, wall, gap, cone base radius
const r1o = 35, r1i = r1o - WALL, r2o = r1i - GAP, r2i = r2o - WALL, r3o = r2i - GAP, r3i = r3o - WALL, rd = r3i - GAP;
console.log("radii", { r1o, r1i, r2o, r2i, r3o, r3i, rd });
// a cone turned on its side: elevation counts from the unturned box, so centre = elev + R/2 -> elev = H/2 - R/2
const pin = (extra) => ({ kind: "cone", baseRadius: R, topRadius: 0, width: 2 * R, depth: 2 * R, height: R, elevation: H / 2 - R / 2, ...extra });
const at = (a) => a - (R - 0.5) / 2 - 0.5 + 0.5 - 0.25; // centre of a pin whose base sits 0.5 mm into the ring at radius a: from a+0.5 to a+0.5-R
const ctr = (a) => a + 0.5 - R / 2;

const ring1 = await mk({ kind: "tube", name: "Ring 1", width: 2 * r1o, depth: 2 * r1o, height: H, bevel: WALL, color: "#22c55e" });
const ring2 = await mk({ kind: "tube", name: "Ring 2", width: 2 * r2o, depth: 2 * r2o, height: H, bevel: WALL, color: "#f8fafc" });
const ring3 = await mk({ kind: "tube", name: "Ring 3", width: 2 * r3o, depth: 2 * r3o, height: H, bevel: WALL, color: "#dc2626" });
const disc = await mk({ kind: "cylinder", name: "Name disc", width: 2 * rd, depth: 2 * rd, height: H, color: "#f8fafc" });

// ring 1 -> ring 2 along X
const p1a = await mk(pin({ rotationZ: 90, x: ctr(r1i) }));
const p1b = await mk(pin({ rotationZ: -90, x: -ctr(r1i) }));
let r2 = await cut(p1a, ring2); r2 = await cut(p1b, r2);
// ring 2 -> ring 3 along Z
const p2a = await mk(pin({ rotationX: 90, rotation: 90, z: -ctr(r2i) }));
const p2b = await mk(pin({ rotationX: 270, rotation: 270, z: ctr(r2i) }));
let r3 = await cut(p2a, ring3); r3 = await cut(p2b, r3);
// ring 3 -> disc along X
const p3a = await mk(pin({ rotationZ: 90, x: ctr(r3i) }));
const p3b = await mk(pin({ rotationZ: -90, x: -ctr(r3i) }));
let d = await cut(p3a, disc); d = await cut(p3b, d);

const text = await mk({ kind: "text", text: "Lailani", font: "Sans", width: 31, depth: 10, height: 1, elevation: H, color: "#dc2626" });
const loop = await mk({ kind: "tube", name: "Ribbon loop", width: 10, depth: 10, height: 4, bevel: 2.4, z: -(r1o + 3.5), color: "#22c55e" });

const g1 = await group([ring1, p1a, p1b, loop], "Ring 1");
const g2 = await group([r2, p2a, p2b], "Ring 2");
const g3 = await group([r3, p3a, p3b], "Ring 3");
const g4 = await group([d, text], "Name disc");
const ids = [g1, g2, g3, g4];
const chk = await lay.call("layerling_check_print", { ids, timeoutMs: 120000 });
console.log("CHECK", JSON.stringify({ warnings: chk.warnings, pieces: chk.pieces?.map((p) => [p.name, p.heightMm, p.onPlate]), thin: chk.thinWalls?.thinnestMm, overhang: chk.overhangs?.steepestDegrees }));
const est = await lay.call("layerling_estimate_print", { ids, timeoutMs: 120000 }).catch(() => null);
console.log("ESTIMATE", JSON.stringify(est?.estimate ?? est));
await lay.call("layerling_export_mesh", { format: "3mf", ids, path: `${PF}/gyroscope-Lailani-v2.3mf`, timeoutMs: 120000 });
await lay.call("layerling_save_project", { path: `${PF}/gyroscope-v2.lyl`, overwrite: true }).catch(() => {});
// section image at mid height to confirm the pins sit in their sockets
await lay.call("layerling_set_section_view", { enabled: true, axis: "y", offset: H / 2, flipped: true, cutFace: "hatch", showPlane: false });
console.log("OBJECTS", JSON.stringify((await objs()).map((o) => [o.name, o.dimensions])));
await sleep(500);
await browser.close(); lay.close();
console.log("V2_OK");
