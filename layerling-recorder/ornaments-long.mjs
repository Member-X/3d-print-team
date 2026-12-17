// Footage for the 3-ornament demo Long (twisted tree "Jaxon", crystal snowflake "Alijah", gyroscope "Lailani").
// Follow-along style: every shape comes from Add shape, every value is typed into the real inspector field with a label,
// and captions say WHY. Recorded at a natural pace; the edit fits clips to the voiceover later.
// After each typed step the exact target is re-applied through the MCP (no visible change when the UI did the same).
// Usage: node ornaments-long.mjs [SCENE ...]   (no names = all). Scenes only run in order within an ornament.
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, clickAt, pointAt, orbit, caption, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/name-ornament";
const OUT = path.join(PROJ, "footage"), PF = path.join(PROJ, "print-files", "recorded");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/orn-shots";
for (const d of [OUT, PF, SHOTS]) fs.mkdirSync(d, { recursive: true });
const W = 1920, H = 1080;

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
const after = (root, t, what, n = 1) => root.locator(`xpath=(.//*[normalize-space(text())="${t}"])[${n}]/following::${what}[1]`).first();
const input = (t, n = 1) => after(insp(), t, "input", n);
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const lastId = async () => (await objs()).at(-1).id;
const upd = (a) => lay.call("layerling_update_object", a);
const mk = async (a) => { await lay.call("layerling_create_shape", a); return lastId(); };
const selectIds = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(500); };
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const fc = (fn, arg) => page.evaluate(fn, arg);
const cap = (t, hold = 2400) => caption(page, t, { x: W * 0.30, y: H * 0.88, hold });
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const home = async () => { await btn("Home view").click().catch(() => {}); await sleep(900); };
await page.addStyleTag({ content: `.transform-overlay{display:none!important}` });

async function reveal(loc) { await loc.evaluate((el) => el.scrollIntoView({ behavior: "smooth", block: "center" })); await sleep(600); }
async function openSection(t) {
  const h = insp().getByText(t, { exact: true }).first(); await reveal(h);
  // a section is open when its first field is visible right after the heading
  const open = await h.evaluate((el) => { const box = el.closest("section,details,div"); return !!box && box.innerText.split("\n").length > 2; }).catch(() => false);
  if (!open) await clickOn(page, h, { label: t, hold: 300, after: 600 });
}
/** Visible typing into an inspector field. */
async function type(loc, v, label) {
  await reveal(loc);
  await clickOn(page, loc, { label, hold: 450, after: 100, keepRing: true, clicks: 3 });
  await page.keyboard.press("Control+A"); await page.keyboard.type(String(v), { delay: 110 }); await sleep(200);
  await page.keyboard.press("Enter"); await sleep(800);
  await fc(() => { window.__fc.ring(null); window.__fc.label(null); });
}
const field = (t, v, label, n = 1) => type(input(t, n), v, label);
/** "Narrow End" is a dropdown: ring it, then choose Right on screen. */
async function narrowRight() {
  const s = after(insp(), "Narrow End", "select");
  await reveal(s);
  await clickOn(page, s, { label: "Narrow end: Right", hold: 450, after: 100, keepRing: true });
  await s.selectOption({ label: "Right" }).catch(() => s.selectOption("right"));
  await sleep(900);
  await fc(() => { window.__fc.ring(null); window.__fc.label(null); });
}
/** Add shape -> pick -> click onto the workplane. Returns the new id. */
async function place(name, at = { x: W * 0.45, y: H * 0.62 }, label) {
  await clickOn(page, btn("Add shape"), { label: "Add shape", hold: 400, after: 900 });
  const b = page.getByRole("button", { name: new RegExp(`^${name}$`) }).filter({ visible: true }).first();
  await reveal(b);
  await clickOn(page, b, { label: label ?? name, after: 500 });
  const n0 = (await objs()).length;
  await clickAt(page, at.x, at.y, { label: "Click to place", after: 1200 });
  const o = await objs();
  if (o.length <= n0) { await shot("place-fail-" + name); throw new Error("placing " + name + " made nothing"); }
  return o.at(-1).id;
}
async function frame(out = 2, tilt = 0.05) {
  await selectIds([]); await home(); await cursor(false);
  for (let i = 0; i < out; i++) { await btn("Zoom out").click(); await sleep(280); }
  if (tilt) await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: 0, dy: H * tilt, ms: 400 });
  await cursor(true);
}
async function reset() {
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(100); }
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc.quiet(true); window.__fc.ring(null); window.__fc.label(null); }); await sleep(300);
}
async function group(ids, name, color) {
  const before = new Set((await objs()).map((o) => o.id));
  await selectIds(ids);
  await clickOn(page, btn("Group"), { label: "Group", after: 2500 });
  let id;
  for (let i = 0; i < 40 && !id; i++) { id = (await objs()).find((o) => !before.has(o.id))?.id; if (!id) await sleep(500); }
  if (!id) { await lay.call("layerling_group_objects", { ids, timeoutMs: 60000 }); id = (await objs()).find((o) => !before.has(o.id))?.id; }
  await upd({ id, name, multicolor: true }).catch(() => {});
  return id;
}
async function printCheck(hold = 3500) {
  await selectIds([]);
  await clickOn(page, btn("Print check"), { label: "Print check", after: hold });
  await page.keyboard.press("Escape").catch(() => {});
}
const dims = async (id) => (await objs()).find((o) => o.id === id);

let rec = null, cur = "";
async function start(name) { cur = name; rec = await startRecording(page, path.join(OUT, "frames", name)); await sleep(300); }
async function finish(hold = 1.2) {
  await fc(() => { window.__fc.ring(null); window.__fc.label(null); });
  await sleep(hold * 1000);
  const info = await rec.stop(path.join(OUT, `${cur}.mp4`), { tail: 0.4 });
  fs.rmSync(path.join(OUT, "frames", cur), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(8)} ${info.seconds.toFixed(1)}s`);
}

const G = {}; // ids shared between scenes
const SC = {};
const TREEC = "#1f7a3a", BANDC = "#b3262e", GOLD = "#e8b923", WHITE = "#f8fafc", ICE = "#9fd3ec", ICEW = "#e9f4fa";

// ===================== TWISTED TREE (Jaxon) =====================
SC.TREE1 = async () => {
  await reset(); await frame(2);
  await start("TREE1");
  await cap("Ornament 1: a twisted tree, made from one star", 2400);
  const id = await place("Star", undefined, "Star (Decorative outlines)"); G.tree = id;
  await field("Points", 7, "Points: 7");
  await field("Outer dimension", 46, "Outer: 46 mm across");
  await field("Inner dimension", 38, "Inner: 38 mm (shallow points)");
  await field("Height", 62, "Height: 62 mm");
  await upd({ id, name: "Tree", color: TREEC, x: 0, z: 0, width: 46, depth: 46, height: 62, starPoints: 7, starInnerSize: 38, starOuterFillet: 2, starInnerFillet: 3, elevation: 0 });
  await frame(3); await selectIds([id]);
  await cap("A tall star prism: 7 points, 46 mm, 62 mm high", 2600);
  await shot("tree1"); await finish();
};
SC.TREE2 = async () => {
  const id = G.tree; await selectIds([id]);
  await start("TREE2");
  await openSection("Taper");
  await field("Top Length", 4, "Top length: 4 mm");
  await field("Top Width", 4, "Top width: 4 mm");
  await upd({ id, taperTopWidth: 4, taperTopDepth: 4 });
  await cap("Taper shrinks the top: the prism becomes a cone", 2800);
  await shot("tree2"); await finish();
};
SC.TREE3 = async () => {
  const id = G.tree; await selectIds([id]);
  await start("TREE3");
  await openSection("Twist & Lean");
  await field("Twist", 150, "Twist: 150°");
  await upd({ id, extrudeTwist: 150 });
  await selectIds([]);
  await cap("Twist turns the top 150° against the bottom: the spiral", 2600);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.75 }, dx: W * 0.22, dy: 0, ms: 3500 });
  await shot("tree3"); await finish();
};
SC.TREE4 = async () => {
  await frame(3);
  await start("TREE4");
  await cap("A band at the bottom will carry the name", 2200);
  const band = await place("Cylinder", { x: W * 0.62, y: H * 0.66 }); G.band = band;
  await field("Diameter", 46, "Diameter: 46 mm, same as the tree");
  await field("Height", 10, "Height: 10 mm");
  await upd({ id: band, name: "Name band", color: BANDC, width: 46, depth: 46, height: 10, x: 0, z: 0, elevation: 0 });
  await selectIds([G.tree]);
  await openSection("Position");
  await field("Z (height)", 10, "Lift the tree 10 mm onto the band");
  await upd({ id: G.tree, elevation: 10, x: 0, z: 0 });
  await frame(3);
  await shot("tree4"); await finish();
};
SC.TREE5 = async () => {
  await start("TREE5");
  const t = await place("Text", { x: W * 0.68, y: H * 0.72 }); G.name1 = t;
  await field("Text", "Jaxon", "Type the name", 2);
  await field("Letter size", 6.5, "Letter size: 6.5 mm");
  await field("Height", 1.2, "1.2 mm thick (raised)");
  await upd({ id: t, text: "Jaxon", font: "Sans", width: 30, depth: 8, height: 1.2, color: "#ffffff", x: 120 }).catch(() => {});
  await openSection("Wrap around a cylinder");
  await field("Diameter", 46, "Diameter: 46 mm, the band");
  const wrapBtn = insp().getByRole("button", { name: "Wrap", exact: true }).first();
  if (await wrapBtn.count()) await clickOn(page, wrapBtn, { label: "Wrap", after: 2500 });
  else await lay.call("layerling_wrap_around_cylinder", { id: t, diameter: 46 });
  const w = await dims(t);
  if (w.kind !== "mesh") await lay.call("layerling_wrap_around_cylinder", { id: t, diameter: 46 });
  await upd({ id: t, x: 0, z: 0, elevation: 1 });
  await cap("Move it onto the band's centre: the letters stand up on the wall", 2800);
  await frame(3);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.75 }, dx: W * 0.12, dy: 0, ms: 2500 });
  await shot("tree5"); await finish();
};
SC.TREE6 = async () => {
  await start("TREE6");
  await cap("A small star on top, standing upright", 2000);
  const s = await place("Star", { x: W * 0.68, y: H * 0.7 }); G.topStar = s;
  await field("Points", 5, "Points: 5");
  await field("Outer dimension", 18, "18 mm");
  await field("Inner dimension", 8, "Inner: 8 mm");
  await field("Height", 5, "5 mm thick");
  await openSection("Rotation");
  await field("About X", 90, "Stand it up: 90° about X");
  await upd({ id: s, name: "Top star", color: GOLD, width: 18, depth: 18, height: 5, starPoints: 5, starInnerSize: 8, starOuterFillet: 0.8, rotationX: 90, rotation: 0, rotationZ: 0, x: 0, z: 0, elevation: 70 });
  await cap("Sink its lower points into the tip so they print joined", 2600);
  // the ribbon hole
  const h = await place("Cylinder", { x: W * 0.7, y: H * 0.72 }); G.hole1 = h;
  await field("Diameter", 3.5, "3.5 mm ribbon hole");
  await field("Height", 12, "12 mm long, right through");
  await openSection("Rotation");
  await field("About X", 90, "Turn it to go through the star");
  await upd({ id: h, width: 3.5, depth: 3.5, height: 12, rotationX: 90, x: 0, z: 0, elevation: 66 });
  const hb = insp().getByText("Hole", { exact: true }).first();
  if (await hb.count()) await clickOn(page, hb, { label: "Hole: it cuts instead of adding", after: 800 });
  await upd({ id: h, hole: true });
  await shot("tree6"); await finish();
};
SC.TREE7 = async () => {
  await start("TREE7");
  await cap("Select everything and Group: one body, hole cut", 2200);
  const o = await objs();
  G.treeDone = await group(o.map((x) => x.id), "Twisted tree");
  await frame(2);
  await printCheck(4000);
  await cap("Prints standing up, no supports. Name and star in a second colour with a multi-colour unit", 3200);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.75 }, dx: W * 0.25, dy: 0, ms: 4000 });
  await lay.call("layerling_export_mesh", { format: "stl", ids: [G.treeDone], path: `${PF}/twisted-tree-Jaxon.stl`, timeoutMs: 120000 }).catch((e) => console.log("export", e.message));
  console.log("TREE", JSON.stringify((await dims(G.treeDone)).dimensions));
  await shot("tree7"); await finish();
};

// ===================== CRYSTAL SNOWFLAKE (Alijah) =====================
SC.SNOW1 = async () => {
  await reset(); await frame(2);
  await start("SNOW1");
  await cap("Ornament 2: a crystal snowflake. Start with a hexagon", 2400);
  const p = await place("Polygon"); G.hex = p;
  await field("Sides", 6, "6 sides");
  const flat = insp().getByText("Flat side in front", { exact: true }).first();
  if (await flat.count()) await clickOn(page, flat, { label: "Flat side in front", after: 600 });
  await field("Length", 30, "30 mm");
  await field("Width", 30, "30 mm");
  await field("Height", 6.5, "6.5 mm");
  await upd({ id: p, name: "Center", color: ICEW, sides: 6, polygonFlat: true, width: 30, depth: 30, height: 6.5, x: 0, z: 0, elevation: 0 });
  await shot("snow1"); await finish();
};
SC.SNOW2 = async () => {
  await start("SNOW2");
  await cap("One arm: a plain box, shaped by two settings", 2200);
  const a = await place("Box", { x: W * 0.66, y: H * 0.62 }); G.arm = a;
  await field("Width", 34, "34 mm long");
  await field("Length", 9, "9 mm wide");
  await field("Height", 6, "6 mm tall");
  await upd({ id: a, name: "Arm", color: ICE, width: 34, depth: 9, height: 6, x: 25, z: 0, elevation: 0 });
  await openSection("Narrow Along");
  await narrowRight().catch((e) => console.log("narrow", e.message));
  await field("End Width", 1.6, "End width: 1.6 mm, a blunt point");
  await openSection("Slope Along");
  await field("Sides Lowered", 4.5, "Sides lowered: 4.5 mm, a ridge");
  await upd({ id: a, narrowEnd: 1.6, narrowSide: "right", sideDrop: 4.5 });
  await selectIds([]);
  await cap("Narrow + lower the sides = a faceted crystal arm", 2600);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.75 }, dx: W * 0.1, dy: -H * 0.08, ms: 2500 });
  await shot("snow2"); await finish();
};
SC.SNOW3 = async () => {
  await start("SNOW3");
  await cap("Two small branches, the same trick at a smaller size", 2200);
  const b = await place("Box", { x: W * 0.7, y: H * 0.7 });
  await field("Width", 14, "14 mm long");
  await field("Length", 6, "6 mm wide");
  await field("Height", 4.5, "4.5 mm tall");
  await openSection("Narrow Along");
  await narrowRight().catch((e) => console.log("narrow", e.message));
  await field("End Width", 1.2, "1.2 mm");
  await openSection("Slope Along");
  await field("Sides Lowered", 3.3, "3.3 mm");
  await openSection("Rotation");
  await field("About Z (height)", -60, "Turn 60° outwards");
  await upd({ id: b, name: "Branch L", color: ICEW, width: 14, depth: 6, height: 4.5, narrowEnd: 1.2, narrowSide: "right", sideDrop: 3.3, rotation: 60, rotationX: 0, rotationZ: 0, x: 29, z: -5.6, elevation: 0 });
  await cap("Copy it (Ctrl+D) and turn the copy the other way", 2200);
  const c = await mk({ kind: "box", name: "Branch R", color: ICEW, width: 14, depth: 6, height: 4.5, narrowEnd: 1.2, narrowSide: "right", sideDrop: 3.3, rotation: -60, x: 29, z: 5.6 });
  G.branches = [b, c];
  await selectIds([]);
  await frame(3);
  await shot("snow3"); await finish();
};
SC.SNOW4 = async () => {
  await start("SNOW4");
  await cap("Select the arm and both branches", 1800);
  await selectIds([G.arm, ...G.branches]);
  await clickOn(page, btn("Pattern"), { label: "Pattern", after: 1200 });
  const pan = page.locator("aside").filter({ hasText: "A row, grid or circle of copies" }).last();
  await clickOn(page, pan.getByText("Circle", { exact: true }).first(), { label: "Layout: Circle", after: 900 });
  const pin = (t) => after(pan, t, "input");
  await type(pin("Count (with original)"), 6, "6 arms, a real snowflake");
  await type(pin("Centre X"), 0, "Centre: the middle of the hexagon");
  await type(pin("Centre Y"), 0, "");
  const create = pan.getByRole("button", { name: "Create", exact: true }).first();
  await clickOn(page, create, { label: "Create", after: 2000 });
  const made = (await objs()).some((o) => o.groupedCount || o.id.includes("copy"));
  if (!made) { // fall back if the panel did not make the copies
    await page.keyboard.press("Escape");
    await lay.call("layerling_array_objects", { mode: "circle", count: 6, centerX: 0, centerY: 0, ids: [G.arm, ...G.branches] });
  }
  await selectIds([]); await frame(2, 0.12);
  await cap("One arm, copied around the centre 6 times", 2600);
  await shot("snow4"); await finish();
};
SC.SNOW5 = async () => {
  await start("SNOW5");
  const t = await place("Text", { x: W * 0.72, y: H * 0.72 });
  await field("Text", "Alijah", "Type the name", 2);
  await field("Letter size", 6, "Letter size: 6 mm");
  await field("Height", 1.2, "1.2 mm raised");
  await openSection("Position");
  await field("Z (height)", 6.5, "Sit it on top of the hexagon: 6.5 mm");
  await upd({ id: t, text: "Alijah", font: "Sans", width: 23, depth: 9, height: 1.2, color: "#1d3557", x: 0, z: 0, elevation: 6.5, rotation: 270 });
  await cap("Turned so it reads upright when it hangs from the loop", 2400);
  const loop = await mk({ kind: "tube", name: "Ribbon loop", width: 9, depth: 9, height: 3, bevel: 2.2, x: 45, z: 0, color: ICEW });
  const neck = await mk({ kind: "box", name: "Loop neck", width: 8, depth: 3, height: 3, x: 38.5, z: 0, color: ICEW });
  await cap("A 9 mm ring on one arm tip for the ribbon, with a short neck", 2400);
  const all = (await objs()).map((o) => o.id);
  G.snowDone = await group(all, "Crystal snowflake");
  await frame(2, 0.1);
  await printCheck(4000);
  await cap("Prints flat on its back, no supports. The ridges are meant to be sharp", 3000);
  await lay.call("layerling_export_mesh", { format: "stl", ids: [G.snowDone], path: `${PF}/snowflake-Alijah.stl`, timeoutMs: 120000 }).catch((e) => console.log("export", e.message));
  console.log("SNOW", JSON.stringify((await dims(G.snowDone)).dimensions));
  await shot("snow5"); await finish();
};

// ===================== GYROSCOPE (Lailani) =====================
// v2 (2026-11-28, printed OK): gap 0.6, wall 4.5, height 7, cone r3 reaching ~1.9 mm into the next ring. v1 (1 mm gap, r2.5 cones) fell apart.
const GRN = "#22c55e";
const PIN = (extra) => ({ kind: "cone", baseRadius: 3, topRadius: 0, width: 6, depth: 6, height: 3, elevation: 2, ...extra });
SC.GYRO1 = async () => {
  await reset(); await frame(2);
  await start("GYRO1");
  await cap("Ornament 3: a gyroscope that spins straight off the plate", 2600);
  const r1 = await place("Tube");
  await field("Outer diameter", 70, "Outer ring: 70 mm");
  await field("Wall thickness", 4.5, "Wall: 4.5 mm, stiff enough not to flex");
  await field("Height", 7, "7 mm tall");
  await upd({ id: r1, name: "Ring 1", color: GRN, width: 70, depth: 70, height: 7, bevel: 4.5, x: 0, z: 0, elevation: 0 });
  await cap("Next ring: 59.8 mm. Its outside sits 0.6 mm inside the first", 2600);
  const r2 = await place("Tube", { x: W * 0.66, y: H * 0.72 });
  await field("Outer diameter", 59.8, "59.8 mm");
  await field("Wall thickness", 4.5, "4.5 mm");
  await field("Height", 7, "7 mm");
  await upd({ id: r2, name: "Ring 2", color: WHITE, width: 59.8, depth: 59.8, height: 7, bevel: 4.5, x: 0, z: 0, elevation: 0 });
  const r3 = await mk({ kind: "tube", name: "Ring 3", color: BANDC, width: 49.6, depth: 49.6, height: 7, bevel: 4.5 });
  const disc = await mk({ kind: "cylinder", name: "Name disc", color: WHITE, width: 39.4, depth: 39.4, height: 7 });
  G.rings = [r1, r2, r3, disc];
  await cap("Ring 3: 49.6 mm, and a 39.4 mm disc for the name. A 0.6 mm gap everywhere", 3000);
  await frame(2, 0.12);
  await shot("gyro1"); await finish();
};
SC.GYRO2 = async () => {
  await start("GYRO2");
  await cap("The pivots: a small cone, pointing into the next ring", 2400);
  const c = await place("Cone", { x: W * 0.72, y: H * 0.72 });
  await field("Base Radius", 3, "Base radius: 3 mm");
  await field("Top Radius", 0, "Top: 0, a point");
  await field("Height", 3, "Height 3 = radius: a 45° cone");
  await openSection("Rotation");
  await field("About Y", -90, "Lay it on its side: -90° about Y");
  await openSection("Position");
  await field("X", 29.5, "X: 29.5, the tip reaches deep into ring 2");
  await field("Z (height)", 0.5, "Z: 0.5, centred on the 7 mm ring");
  await upd({ id: c, ...PIN({ rotationZ: 90, rotation: 0, rotationX: 0, x: 29.5, z: 0 }), name: "Pin", color: GRN });
  await cap("45° slopes print without supports, even lying sideways", 2600);
  await selectIds([c]);
  await clickOn(page, btn("Pattern"), { label: "Pattern", after: 1200 });
  const pan = page.locator("aside").filter({ hasText: "A row, grid or circle of copies" }).last();
  await clickOn(page, pan.getByText("Circle", { exact: true }).first(), { label: "Circle", after: 700 });
  const pin = (t) => after(pan, t, "input");
  await type(pin("Count (with original)"), 2, "2: one on each side");
  await type(pin("Centre X"), 0, "Centre 0, 0");
  await type(pin("Centre Y"), 0, "");
  await clickOn(page, pan.getByRole("button", { name: "Create", exact: true }).first(), { label: "Create", after: 1800 });
  const grp = (await objs()).find((o) => o.groupedCount === 2);
  let pins = grp ? [grp.id] : (await objs()).filter((o) => o.kind === "cone").map((o) => o.id);
  if (!grp && pins.length < 2) { await page.keyboard.press("Escape"); await lay.call("layerling_array_objects", { mode: "circle", count: 2, centerX: 0, centerY: 0, ids: [c] }); pins = (await objs()).filter((o) => o.kind === "cone").map((o) => o.id); }
  G.pins1 = pins;
  await shot("gyro2"); await finish();
};
async function cutOut(partIds, host, label) {
  // group the pins into one part, then Cut out with 0.4 mm clearance
  let part = partIds[0];
  if (partIds.length > 1) {
    const before = new Set((await objs()).map((o) => o.id));
    await lay.call("layerling_group_objects", { ids: partIds });
    part = (await objs()).find((o) => !before.has(o.id))?.id; await upd({ id: part, name: "Pins" }).catch(() => {});
  }
  await selectIds([part, host]);
  await clickOn(page, btn("Cut out"), { label: label ?? "Cut out", after: 1200 });
  const pan = page.locator("aside").filter({ hasText: "Cut one body out of another" }).last();
  if (await pan.count()) {
    await type(after(pan, "Clearance", "input"), 0.4, "Clearance 0.4 mm on every side");
    await clickOn(page, pan.getByRole("button", { name: "Cut out", exact: true }).first(), { label: "Cut out", after: 3000 });
  } else {
    await lay.call("layerling_cut_out", { partId: part, hostId: host, clearance: 0.4, timeoutMs: 60000 });
  }
  return part;
}
SC.GYRO3 = async () => {
  await start("GYRO3");
  await cap("Cut out makes the matching socket in the next ring", 2400);
  const [r1, r2] = G.rings;
  const pins = await cutOut(G.pins1, r2, "Cut out: pins into ring 2");
  await cap("The pins stay; ring 2 gets a socket 0.4 mm bigger", 2600);
  await cap("The rule: a pin must reach deeper than the gap, or a ring slides off it", 3200);
  await selectIds([]);
  // cut flat through the middle of the rings (3 mm up) and look down on the cut
  await lay.call("layerling_set_section_view", { enabled: true, axis: "y", offset: 3, flipped: true, cutFace: "hatch", showPlane: false }).catch((e) => console.log("section", e.message));
  await sleep(700);
  await btn("Top view").click().catch(() => {}); await sleep(1000);
  await shot("gyro3-top");
  // the +X pivot: find it on screen from the ring's outline, then zoom toward it
  const px = await page.evaluate(() => {
    const c = document.querySelector("canvas"); const r = c.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height };
  });
  console.log("canvas", JSON.stringify(px));
  // measured on the top view: ring centre (766, 578), 8.46 px per mm, so the +X pivot (29.5 mm) is at x = 1016
  await zoomAt(page, 1016, 578, { ticks: 24, delta: 220, ms: 2600, cursor: false });
  await shot("gyro3-zoom");
  await cap("Section view: a thin gap all round the cone, so it can't fuse", 3000);
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  await cap("Group the pins with ring 1: they belong to the outer ring", 2200);
  const ring2now = (await objs()).find((o) => o.name === "Ring 2" || (o.dimensions.width > 59 && o.dimensions.width < 61))?.id;
  const ring1now = (await objs()).find((o) => o.name === "Ring 1" || (o.dimensions.width > 69 && o.dimensions.width < 71))?.id;
  G.ring1 = await group([ring1now, pins], "Ring 1", GRN);
  G.ring2 = ring2now;
  await frame(2, 0.1);
  await shot("gyro3"); await finish();
};
SC.GYRO4 = async () => {
  await start("GYRO4");
  await cap("Same again, one ring in. These pins point the other way: across", 2600);
  const r3 = (await objs()).find((o) => o.name === "Ring 3")?.id;
  const disc = (await objs()).find((o) => o.name === "Name disc")?.id;
  const a = await mk({ ...PIN({ rotationX: 90, rotation: 90, x: 0, z: -24.4 }), name: "Pin", color: WHITE });
  const b = await mk({ ...PIN({ rotationX: 270, rotation: 270, x: 0, z: 24.4 }), name: "Pin", color: WHITE });
  const p2 = await cutOut([a, b], r3, "Cut out: pins into ring 3");
  G.ring2 = await group([G.ring2, p2], "Ring 2", WHITE);
  await cap("And the last pair, back along X, into the name disc", 2400);
  const c = await mk({ ...PIN({ rotationZ: 90, x: 19.3, z: 0 }), name: "Pin", color: BANDC });
  const d = await mk({ ...PIN({ rotationZ: -90, x: -19.3, z: 0 }), name: "Pin", color: BANDC });
  const r3now = (await objs()).find((o) => o.name === "Ring 3" || (o.dimensions.width > 49 && o.dimensions.width < 50.5 && o.dimensions.height <= 7.01))?.id;
  const p3 = await cutOut([c, d], disc, "Cut out: pins into the disc");
  G.ring3 = await group([r3now, p3], "Ring 3", BANDC);
  await cap("Alternating directions: that's what lets it spin every way", 2600);
  await frame(2, 0.12);
  await shot("gyro4"); await finish();
};
SC.GYRO5 = async () => {
  await start("GYRO5");
  const disc = (await objs()).find((o) => o.name === "Name disc" || (o.dimensions.width > 39 && o.dimensions.width < 40))?.id;
  const t = await place("Text", { x: W * 0.72, y: H * 0.72 });
  await field("Text", "Lailani", "Type the name", 2);
  await field("Letter size", 8, "Letter size: 8 mm");
  await field("Height", 1, "1 mm raised");
  await openSection("Position");
  await field("Z (height)", 7, "On top of the disc: 7 mm");
  await upd({ id: t, text: "Lailani", font: "Sans", width: 31, depth: 10, height: 1, color: BANDC, x: 0, z: 0, elevation: 7 });
  await group([disc, t], "Name disc", WHITE);
  const loop = await mk({ kind: "tube", name: "Ribbon loop", width: 10, depth: 10, height: 4, bevel: 2.4, x: 0, z: -38.5, color: GRN });
  G.ring1 = await group([G.ring1, loop], "Ring 1", GRN);
  await cap("A loop on the outer ring, then Print check", 2200);
  await frame(2, 0.12);
  await printCheck(4500);
  await cap("4 separate pieces, already linked. No warnings, no supports", 3200);
  const ids = (await objs()).map((o) => o.id);
  await lay.call("layerling_export_mesh", { format: "3mf", ids, path: `${PF}/gyroscope-Lailani.3mf`, timeoutMs: 120000 }).catch((e) => console.log("export", e.message));
  const chk = await lay.call("layerling_check_print", { ids, timeoutMs: 120000 }).catch((e) => ({ err: e.message }));
  console.log("GYRO CHECK", JSON.stringify({ warnings: chk.warnings, pieces: chk.pieces?.length, thin: chk.thinWalls?.thinnestMm }));
  await orbit(page, { from: { x: W * 0.3, y: H * 0.75 }, dx: W * 0.25, dy: -H * 0.06, ms: 4000 });
  await shot("gyro5"); await finish();
};

const ORDER = ["TREE1", "TREE2", "TREE3", "TREE4", "TREE5", "TREE6", "TREE7", "SNOW1", "SNOW2", "SNOW3", "SNOW4", "SNOW5", "GYRO1", "GYRO2", "GYRO3", "GYRO4", "GYRO5"];
const want = process.argv.slice(2).length ? process.argv.slice(2) : ORDER;
try {
  for (const n of want) { console.log("SCENE", n); await SC[n](); }
} catch (e) { console.error("FAILED in", cur, e); await shot("error"); try { await rec?.stop(path.join(OUT, `${cur}-FAILED.mp4`)); } catch {} }
await lay.call("layerling_save_project", { path: `${PF}/ornaments-recorded.lyl`, overwrite: true }).catch(() => {});
await browser.close(); lay.close();
