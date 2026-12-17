// Footage for "Turn a Sketch Into a Christmas Cookie Cutter in Free Browser CAD (Layerling)".
// Scenes are recorded at a natural pace (the voiceover comes later; the edit speeds clips to fit).
// The tree outline is the original design in video-scripts/cookie-cutter-tree/print-files/tree_points.json, sketched with Smooth Curve.
// Usage: node cookie-long.mjs [SCENE ...]   (no names = all, in order). Also exports the final cutter (tree-cutter-sketched.stl/.lyl).
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, clickAt, pointAt, orbit, caption, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/cookie-cutter-tree";
const OUT = path.join(PROJ, "footage"), PF = path.join(PROJ, "print-files");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/cookie-shots";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const PTS = JSON.parse(fs.readFileSync(path.join(PF, "tree_points.json"), "utf8"));
function resample(p, step) { const out = [p[0]]; let acc = 0; for (let i = 1; i < p.length; i++) { acc += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (acc >= step) { out.push(p[i]); acc = 0; } } return out; }
const TREE = resample(PTS, 4);
// sketch editor after 2x Zoom in: 9.36 px per mm gives true size (measured 2026-11-24); v3 outline 56 x 86.5 mm
const S = 9.36, CX = 960, CY = 585, MX = 31, MY = 51.75;
const scr = ([x, y]) => [CX + (x - MX) * S, CY + (y - MY) * S];

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const lastId = async () => (await objs()).at(-1).id;
const byName = async (n) => (await objs()).find((o) => o.name === n)?.id;
const upd = (a) => lay.call("layerling_update_object", a);
const mk = async (a) => { await lay.call("layerling_create_shape", a); return lastId(); };
const selectIds = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const cap = (t, hold = 2200) => caption(page, t, { x: W * 0.36, y: H * 0.86, hold });
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const home = async () => { await btn("Home view").click().catch(() => {}); await sleep(900); };
await page.addStyleTag({ content: `.transform-overlay{display:none!important}` });
let rec = null, cur = "";
async function start(name) { cur = name; rec = await startRecording(page, path.join(OUT, "frames", name)); await sleep(300); }
async function finish(hold = 1.2) { await sleep(hold * 1000); const info = await rec.stop(path.join(OUT, `${cur}.mp4`), { tail: 0.4 }); fs.rmSync(path.join(OUT, "frames", cur), { recursive: true, force: true }); console.log(`CLIP ${cur.padEnd(8)} ${info.seconds.toFixed(1)}s`); }
async function reset() { for (let i = 0; i < 3; i++) await page.keyboard.press("Escape"); const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); await sleep(300); }
async function frame(out = 2) { await selectIds([]); await home(); for (let i = 0; i < out; i++) { await btn("Zoom out").click(); await sleep(250); } }
async function treeId() { return (await objs()).find((o) => o.kind !== "group" && o.dimensions.depth > 80 && o.dimensions.depth < 95)?.id ?? (await lastId()); }

// --- state builder: the sketched tree (no recording) ---
async function sketchTree(drag = false) {
  await page.getByRole("tab", { name: "Sketch", exact: true }).filter({ visible: true }).first().click(); await sleep(1200);
  await btn("Extrude sketch").click(); await sleep(1500);
  for (let i = 0; i < 2; i++) { await btn("Zoom in").click(); await sleep(500); }
  await btn("Smooth Curve").click(); await sleep(300);
  for (const p of TREE) { const [x, y] = scr(p); await page.mouse.click(x, y); await sleep(drag ? 0 : 40); }
  const [x0, y0] = scr(TREE[0]); await page.mouse.click(x0, y0); await sleep(600);
  await btn("Finish sketch").click(); await sleep(2500);
  const id = await lastId(); await upd({ id, name: "Tree", color: "#2e8b3e" });
  return id;
}

const SC = {};
SC.SKETCH1 = async () => {
  await reset(); await frame(1);
  await start("SKETCH1");
  await clickOn(page, page.getByRole("tab", { name: "Sketch", exact: true }).filter({ visible: true }).first(), { label: "Sketch", after: 1200 });
  await clickOn(page, btn("Extrude sketch"), { label: "Extrude sketch", after: 1500 });
  await clickOn(page, btn("Zoom in"), { label: "", hold: 200, after: 500 }); await clickOn(page, btn("Zoom in"), { label: "", hold: 200, after: 700 });
  await cap("A flat drawing board with a millimetre grid", 2600);
  await shot("sketch1");
  await finish();
};
SC.SKETCH2 = async () => {
  await start("SKETCH2");
  await clickOn(page, btn("Smooth Curve"), { label: "Smooth Curve", after: 600 });
  let k = 0;
  for (const p of TREE) { const [x, y] = scr(p); await clickAt(page, x, y, { label: "", hold: 0, after: 60 }); if (++k === 6) await cap("Each click adds a point; the curve bends through them", 0); }
  const [x0, y0] = scr(TREE[0]); await clickAt(page, x0, y0, { label: "Click the first point: closed", hold: 900, after: 800 });
  await shot("sketch2");
  await finish();
};
SC.SKETCH3 = async () => {
  await start("SKETCH3");
  await clickOn(page, btn("Select"), { label: "Select", after: 500 });
  const p = TREE[Math.floor(TREE.length * 0.18)]; const [x, y] = scr(p);
  await cap("Select, then drag a point", 900);
  await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x - 25, y + 8, { steps: 12 }); await sleep(500); await page.mouse.move(x, y, { steps: 12 }); await page.mouse.up(); await sleep(500);
  await clickOn(page, btn("Finish sketch"), { label: "Finish sketch", after: 2600 });
  const id = await lastId(); await upd({ id, name: "Tree", color: "#2e8b3e" });
  await frame(1); await selectIds([id]);
  await cap("A flat tree, the size of the cookie", 2400);
  await shot("sketch3");
  await finish();
};
SC.SIZE = async () => {
  const id = await treeId(); await selectIds([id]);
  const o = (await objs()).find((q) => q.id === id); console.log("TREE SIZE", JSON.stringify(o.dimensions));
  await start("SIZE");
  const insp = page.locator("aside.shape-inspector").filter({ visible: true }).first();
  for (const t of ["Width", "Length"]) { const el = insp.getByText(t, { exact: true }).first(); if (await el.count()) await pointAt(page, el, { label: t, hold: 1400 }); }
  await cap(`About ${o.dimensions.width.toFixed(0)} × ${o.dimensions.depth.toFixed(0)} mm`, 2400);
  const kp = insp.getByText("Keep proportions", { exact: true }).first(); if (await kp.count()) await pointAt(page, kp, { label: "Keep proportions: on to scale", hold: 1800 });
  await shot("size");
  await finish();
};
SC.BUILD = async () => {
  const id = await treeId();
  await lay.call("layerling_select_objects", { ids: [id] });
  await clickOn(page, btn("Duplicate"), { label: "", hold: 0, after: 0 }).catch(async () => { await page.keyboard.press("Control+d"); });
  await sleep(600); const copy = await lastId(); if (copy !== id) await upd({ id: copy, name: "Tree (flat copy)", x: -80, hidden: true });
  await frame(2); await selectIds([id]);
  await start("BUILD");
  await clickOn(page, btn("Cookie cutter"), { label: "Cookie cutter", after: 1200 });
  const apply = page.getByRole("button", { name: /Build cookie cutter/ }).filter({ visible: true }).first();
  await pointAt(page, apply, { label: "Build cookie cutter", hold: 900 });
  await clickOn(page, apply, { label: "", hold: 200, after: 4000 });
  const cc = (await objs()).find((o) => o.name === "Cookie cutter")?.id; if (cc) await upd({ id: cc, color: "#e8eef5" }).catch(() => {});
  await selectIds([]);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.7 }, dx: W * 0.25, dy: -H * 0.05, ms: 3500 });
  await cap("Notice: the tree now leans the other way", 2600);
  await shot("build");
  await finish();
};
SC.WALL = async () => {
  await frame(1);
  await start("WALL");
  await lay.call("layerling_set_section_view", { enabled: true, axis: "x", center: true, cutFace: "fill", showPlane: false }).catch(() => {});
  await sleep(800);
  await zoomAt(page, W * 0.48, H * 0.52, { ticks: 10, ms: 1400, cursor: false });
  await cap("Wall 1.2 mm, narrowing to a 0.4 mm cutting edge", 3000);
  await cap("Rim 4 mm wide, 2 mm tall · fillets at the foot", 3000);
  await shot("wall");
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  await finish();
};
SC.TOP = async () => {
  // why it's backwards: the cutter from above next to the flat copy
  const flat = await byName("Tree (flat copy)"); if (flat) await upd({ id: flat, hidden: false, x: -85 });
  await selectIds([]);
  await lay.call("layerling_capture_image", { face: "top" }); await sleep(900);
  await start("TOP");
  await cap("The sketch (left) and the cutter (right): mirrored", 3200);
  await cap("Printed rim down, used rim up: flipping it puts it right", 3200);
  await shot("top");
  await finish();
  if (flat) await upd({ id: flat, hidden: true });
};
SC.CHECK = async () => {
  await frame(2); await selectIds([]);
  await start("CHECK");
  await clickOn(page, btn("Print check"), { label: "Print check", after: 3000 });
  await shot("check");
  await finish(2);
  await page.keyboard.press("Escape").catch(() => {});
};
SC.EXPORT = async () => {
  const o = await objs(); const cc = o.find((q) => q.name === "Cookie cutter");
  console.log("CUTTER SIZE", JSON.stringify(cc?.dimensions));
  console.log("EXPORT", JSON.stringify(await lay.call("layerling_export_mesh", { format: "stl", ids: [cc.id], path: `${PF}/tree-cutter-sketched.stl`, timeoutMs: 120000 })).slice(0, 220));
  await lay.call("layerling_save_project", { path: `${PF}/tree-cutter-sketched.lyl`, overwrite: true }).catch((e) => console.log("save", e.message));
};
SC.SHAPES = async () => {
  await reset();
  const star = await mk({ kind: "star", name: "Star", width: 50, depth: 50, height: 4, starPoints: 5, starInnerSize: 24, z: -12, color: "#facc15" });
  const disc = await mk({ kind: "cylinder", name: "Circle", width: 34, depth: 34, height: 4, z: 14, color: "#facc15" });
  await frame(2);
  await start("SHAPES");
  await cap("Library shapes work too: a star on a circle", 2200);
  await selectIds([star, disc]);
  await clickOn(page, btn("Cookie cutter"), { label: "Cookie cutter", after: 1000 });
  await clickOn(page, page.getByRole("button", { name: /Build cookie cutter/ }).filter({ visible: true }).first(), { label: "Build cookie cutter", after: 3500 });
  await selectIds([]);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.7 }, dx: W * 0.2, dy: 0, ms: 3000 });
  await shot("shapes");
  await finish();
};
SC.HOLES = async () => {
  await reset();
  const o1 = await mk({ kind: "cylinder", name: "Ring", width: 60, depth: 60, height: 4, color: "#93c5fd" });
  const o2 = await mk({ kind: "cylinder", name: "Hole", width: 30, depth: 30, height: 6, elevation: -1 }); await upd({ id: o2, hole: true });
  await lay.call("layerling_group_objects", { ids: [o1, o2], name: "Letter O" }); const ring = await lastId();
  await frame(2);
  await start("HOLES");
  await selectIds([ring]);
  await clickOn(page, btn("Cookie cutter"), { label: "A shape with a hole: Cookie cutter", after: 1200 });
  const br = page.getByText("Bridges", { exact: true }).filter({ visible: true }).first(); if (await br.count()) await pointAt(page, br, { label: "Inner walls held by: Bridges", hold: 1800 });
  const pl = page.getByText("Plate", { exact: true }).filter({ visible: true }).first(); if (await pl.count()) await pointAt(page, pl, { label: "or a Plate", hold: 1500 });
  const lw = page.getByText("Inner walls lower by", { exact: true }).filter({ visible: true }).first(); if (await lw.count()) await pointAt(page, lw, { label: "Lower inner walls only press a line", hold: 2000 });
  await clickOn(page, page.getByRole("button", { name: /Build cookie cutter/ }).filter({ visible: true }).first(), { label: "Build cookie cutter", after: 3500 });
  await selectIds([]);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.7 }, dx: W * 0.2, dy: -H * 0.08, ms: 3000 });
  await cap("The hole gets its own wall, held by bridges on the rim side", 2600);
  await shot("holes");
  await finish();
};

const ORDER = ["SKETCH1", "SKETCH2", "SKETCH3", "SIZE", "BUILD", "WALL", "TOP", "CHECK", "EXPORT", "SHAPES", "HOLES"];
const want = process.argv.slice(2).length ? process.argv.slice(2) : ORDER;
try {
  for (const n of want) {
    if (["SIZE", "BUILD"].includes(n) && !(await objs()).length) { await reset(); await sketchTree(true); await page.getByRole("tab", { name: "3D editor", exact: true }).filter({ visible: true }).first().click().catch(() => {}); await sleep(800); }
    console.log("SCENE", n); await SC[n]();
  }
} catch (e) { console.error("FAILED in", cur, e); await shot("error"); }
await browser.close(); lay.close();
