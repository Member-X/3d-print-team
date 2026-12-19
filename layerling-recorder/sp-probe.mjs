// Probe for the Split deep dive: builds each demo part and runs each Split step by MCP, prints the answers,
// saves a picture of each result. Usage (from layerling-recorder/): node sp-probe.mjs [test ...]
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, sleep } from "./lib.mjs";

const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sp";
const MODELS = "H:/ClaudeStuff/3d-print-team/video-scripts/split-deep-dive/models";
fs.mkdirSync(SHOTS, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 900 });
const call = (n, a = {}) => lay.call(n, a);
const objs = async () => (await call("layerling_list_objects")).objects;
const short = (r) => JSON.stringify(r, (k, v) => (Array.isArray(v) && v.length > 12 ? `[${v.length} items]` : v)).slice(0, 1800);
async function clear() { const o = await objs(); if (o.length) await call("layerling_delete_objects", { ids: o.map((x) => x.id) }); }
async function shot(name, face = "front-right-top") { await call("layerling_select_objects", { ids: [] }); await call("layerling_capture_image", { face }); await sleep(800); await page.screenshot({ path: path.join(SHOTS, name + ".png") }); }
const sz = (o) => o && `${o.name}: ${o.size ? `${o.size.width?.toFixed?.(1)} x ${o.size.depth?.toFixed?.(1)} x ${o.size.height?.toFixed?.(1)}` : JSON.stringify(o).slice(0, 200)}`;
async function importStl(file, color) { const r = await call("layerling_import_file", { fileName: path.basename(file), base64: fs.readFileSync(path.join(MODELS, file)).toString("base64"), color, timeoutMs: 90000 }); return r; }

const T = {};
T.pen = async () => {
  const c = await call("layerling_create_shape", { kind: "cylinder", width: 80, depth: 80, height: 120, color: "#2f8fdd" });
  const id = c.id ?? c.object?.id; await call("layerling_hollow_object", { id, thickness: 2.4 });
  const r = await call("layerling_split_objects", { ids: [id], axis: "z", rotationY: 30 }); console.log("pen split:", short(r));
  for (const o of await objs()) console.log("  ", sz(o)); await shot("pen");
};
T.lid = async () => {
  const c = await call("layerling_create_shape", { kind: "box", width: 120, depth: 80, height: 60, color: "#e0a030" });
  const id = c.id ?? c.object?.id; await call("layerling_hollow_object", { id, thickness: 3, openings: "none" });
  const r = await call("layerling_split_objects", { ids: [id], axis: "z", position: 45, connectors: "lip" }); console.log("lid split:", short(r));
  for (const o of await objs()) console.log("  ", sz(o)); await shot("lid");
};
T.sign = async () => {
  const b = await call("layerling_create_shape", { kind: "box", width: 600, depth: 120, height: 12, color: "#3a7d44" });
  const t = await call("layerling_create_shape", { kind: "text", text: "WELCOME", width: 520, depth: 80, height: 2, elevation: 12, color: "#ffffff" });
  const g = await call("layerling_group_objects", { ids: [b.id ?? b.object?.id, t.id ?? t.object?.id] }); console.log("group:", short(g));
  const gid = (await objs()).at(-1).id;
  let r;
  try { r = await call("layerling_split_objects", { ids: [gid], axis: "x", pieces: 3, connectors: "teeth", timeoutMs: 60000 }); console.log("sign teeth:", short(r)); }
  catch (e) { console.log("sign teeth FAILED:", e.message.slice(0, 400)); r = await call("layerling_split_objects", { ids: [gid], axis: "x", pieces: 3, timeoutMs: 60000 }); console.log("sign plain:", short(r)); }
  for (const o of await objs()) console.log("  ", sz(o)); await shot("sign", "top");
};
T.two = async () => {
  const t = await call("layerling_create_shape", { kind: "text", text: "2", width: 280, depth: 400, height: 30, color: "#d94f8a" });
  console.log("two:", short(t));
  const r = await call("layerling_split_objects", { ids: [t.id ?? t.object?.id], fitPrinter: true, bedWidth: 256, bedDepth: 256, bedHeight: 256, connectors: "dowels", timeoutMs: 120000 }); console.log("fit:", short(r));
  for (const o of await objs()) console.log("  ", sz(o)); await shot("two", "top");
};
T.box = async () => {
  const r0 = await importStl("box-with-compartments_Wiciu121_MW782239.stl", "#c8423a"); console.log("box import:", short(r0));
  const o = (await objs()).at(-1); console.log("  before", sz(o), JSON.stringify(o.position));
  const r = await call("layerling_split_objects", { ids: [o.id], axis: "x", stretch: 40, timeoutMs: 60000 }); console.log("box stretch:", short(r));
  for (const x of await objs()) console.log("  ", sz(x)); await shot("box", "top");
};
T.jar = async () => {
  await importStl("storage-jar_WebLabor_MW2163353.stl", "#e6b422"); const j = (await objs()).at(-1); console.log("  jar before", sz(j), JSON.stringify(j.position));
  await importStl("storage-jar-cap_WebLabor_MW2163353.stl", "#e6b422"); const cp = (await objs()).at(-1); console.log("  cap", sz(cp));
  await shot("jar-before");
  const r = await call("layerling_split_objects", { ids: [j.id], axis: "z", position: 30, stretch: 40, timeoutMs: 60000 }); console.log("jar stretch:", short(r));
  for (const x of await objs()) console.log("  ", sz(x)); await shot("jar-after", "front");
};
T.lattice = async () => {
  await importStl("lattice-container_Niro_MW781948.stl", "#444444"); const j = (await objs()).at(-1); console.log("  lattice before", sz(j), JSON.stringify(j.position));
  await shot("lattice-before", "front");
  const h = j.size?.height ?? 100;
  const r = await call("layerling_split_objects", { ids: [j.id], axis: "z", position: h * 0.5, stretch: 30, stretchFill: "pattern", timeoutMs: 120000 }); console.log("lattice pattern:", short(r));
  for (const x of await objs()) console.log("  ", sz(x)); await shot("lattice-pattern", "front");
};
T.die = async () => {
  const c = await call("layerling_create_shape", { kind: "roundedBox", width: 50, depth: 50, height: 50, color: "#c0392b" }); const id = c.id ?? c.object?.id; console.log("die:", short(c).slice(0, 300));
  const W = "#ffffff", d = 9, s = 13, P = [];
  const face = (n, c0, u, v, pts) => pts.forEach(([a, b]) => P.push({ mode: "circle", color: W, diameter: d, normal: n, point: [c0[0] + u[0] * a + v[0] * b, c0[1] + u[1] * a + v[1] * b, c0[2] + u[2] * a + v[2] * b] }));
  const one = [[0, 0]], two = [[-s, -s], [s, s]], three = [[-s, -s], [0, 0], [s, s]], four = [[-s, -s], [s, s], [-s, s], [s, -s]], five = [...four, [0, 0]], six = [...four, [-s, 0], [s, 0]];
  face([0, 1, 0], [0, 50, 0], [1, 0, 0], [0, 0, 1], one); face([0, -1, 0], [0, 0, 0], [1, 0, 0], [0, 0, 1], six);
  face([0, 0, 1], [0, 25, 25], [1, 0, 0], [0, 1, 0], two); face([0, 0, -1], [0, 25, -25], [1, 0, 0], [0, 1, 0], five);
  face([1, 0, 0], [25, 25, 0], [0, 0, 1], [0, 1, 0], three); face([-1, 0, 0], [-25, 25, 0], [0, 0, 1], [0, 1, 0], four);
  const pr = await call("layerling_paint", { id, strokes: P, timeoutMs: 60000 }); console.log("paint:", short(pr).slice(0, 500));
  await shot("die-painted");
  const r = await call("layerling_split_objects", { ids: [id], byColor: true, timeoutMs: 120000 }); console.log("by colour:", short(r));
  for (const x of await objs()) console.log("  ", sz(x)); await shot("die-split");
};

T.knurl = async () => {
  const c = await call("layerling_create_shape", { kind: "knurl", width: 40, depth: 40, height: 80, color: "#5d6d7e", settings: { knurlPattern: "diamond", knurlDepth: 1.2, knurlCount: 20 } }); const id = c.id ?? c.object?.id; console.log("knurl:", short(c).slice(0, 600));
  await shot("knurl-before", "front");
  const r = await call("layerling_split_objects", { ids: [id], axis: "z", position: 40, stretch: 30, stretchFill: "pattern", timeoutMs: 120000 }); console.log("knurl pattern:", short(r).slice(0, 700));
  await shot("knurl-pattern", "front");
};
T.grip = async () => {
  const r0 = await call("layerling_create_shape", { kind: "cylinder", width: 40, depth: 40, height: 15, color: "#5d6d7e" });
  const k = await call("layerling_create_shape", { kind: "knurl", width: 40, depth: 40, height: 80, elevation: 15, color: "#5d6d7e", settings: { knurlPattern: "diamond", knurlDepth: 1.2, knurlCount: 20, knurlChamfer: 0 } });
  const g = await call("layerling_group_objects", { ids: [r0.id ?? r0.object?.id, k.id ?? k.object?.id] }); const gid = (g.object ?? g).id;
  await shot("grip-before", "front");
  try { const r = await call("layerling_split_objects", { ids: [gid], axis: "z", position: 8, stretch: 30, stretchFill: "replace", timeoutMs: 120000 }); console.log("grip replace:", short(r).slice(0, 500)); } catch (e) { console.log("grip replace FAILED", e.message.slice(0, 300)); }
  await shot("grip-replace", "front");
};
T.jarreplace = async () => {
  await importStl("storage-jar_WebLabor_MW2163353.stl", "#e6b422"); const j = (await objs()).at(-1);
  await shot("jar-whole", "front");
  for (const p of [3, 5]) { try { const r = await call("layerling_split_objects", { ids: [j.id], axis: "z", position: p, stretch: 20, stretchFill: "replace", timeoutMs: 120000 }); console.log("jar replace at", p, short(r).slice(0, 400)); break; } catch (e) { console.log("jar replace at", p, "FAILED", e.message.slice(0, 300)); } }
  await shot("jar-replace", "front");
};

for (const n of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(T)) {
  console.log("=== " + n); await clear();
  try { await T[n](); } catch (e) { console.log("FAILED", n, e.message.slice(0, 500)); await page.screenshot({ path: path.join(SHOTS, "failed-" + n + ".png") }).catch(() => {}); }
}
await browser.close(); lay.close();
