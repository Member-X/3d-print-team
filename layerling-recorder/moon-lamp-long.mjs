// Footage for "Make a Moon Lamp in Free Browser CAD" (moon lamp Long, 16:9). Built from lamp-long.mjs by make-moon-recorder.py. One clip per voice paragraph that
// shows Layerling; real Layerling buttons + fake cursor. Usage: node lamp-long.mjs [SCENE ...] (no names = all).
// Clips go to video-scripts/layerling-star-lamp/footage/<SCENE>.mp4; each runs at least as long as its paragraph.
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, caption, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-star-lamp";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/lamp-shots";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;

const pj = JSON.parse(fs.readFileSync(path.join(PROJ, "layerling-star-lamp-long-voiceover.paras.json"), "utf8"));
const SLOT = {};
pj.paras.forEach(([n, s], i) => { SLOT[n] = (pj.paras[i + 1]?.[1] ?? pj.end + 1) - s; });
const P = {
  LOFT1: "LOFT THE BASE 1", LOFT2: "LOFT THE BASE 2", LOFT3: "LOFT THE BASE 3",
  SEAT1: "THE SHADE SEAT 1", SEAT2: "THE SHADE SEAT 2", SEAT3: "THE SHADE SEAT 3",
  CUT1: "CUT OUT THE POCKET 1", CUT2: "CUT OUT THE POCKET 2", CUT3: "CUT OUT THE POCKET 3", CUT4: "CUT OUT THE POCKET 4",
  HULL1: "HULL THE CABLE CHANNEL 1", HULL2: "HULL THE CABLE CHANNEL 2", HULL3: "HULL THE CABLE CHANNEL 3", HULL4: "HULL THE CABLE CHANNEL 4",
  TURN1: "TURN THE BASE 1", TURN2: "TURN THE BASE 2",
  SHADE1: "LOFT THE SHADE 1", SHADE2: "LOFT THE SHADE 2", SHADE3: "LOFT THE SHADE 3",
  MOON1: "MOONS WITHOUT SUPPORTS 1", MOON2: "MOONS WITHOUT SUPPORTS 2", MOON3: "MOONS WITHOUT SUPPORTS 3", MOON4: "MOONS WITHOUT SUPPORTS 4", MOON5: "MOONS WITHOUT SUPPORTS 5",
  PUNCH1: "PUNCH 1", PUNCH2: "PUNCH 2", PUNCH3: "PUNCH 3", PUNCH4: "PUNCH 4",
  LIM1: "WHERE LOFT HIT ITS LIMITS 1", LIM2: "WHERE LOFT HIT ITS LIMITS 2", LIM3: "WHERE LOFT HIT ITS LIMITS 3", LIM4: "WHERE LOFT HIT ITS LIMITS 4", LIM5: "WHERE LOFT HIT ITS LIMITS 5",
  EXPORT: "PRINTING 1",
};
const BASEC = "#475569", LIGHTC = "#cbd5e1", SHADEC = "#f8fafc", STARC = "#facc15", HOLEC = "#94a3b8", NUBC = "#22c55e", WALLC = "#e2e8f0";

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const lastBtn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).last();
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
const after = (root, t, what) => root.locator(`xpath=.//*[normalize-space(text())="${t}"]/following::${what}[1]`).first();
const input = (t) => after(insp(), t, "input");
const select = (t) => after(insp(), t, "select");
const panel = (t) => page.locator("aside").filter({ hasText: t }).filter({ visible: true }).last();
const heading = (t) => insp().getByText(t, { exact: true }).first();
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const byName = async (n) => (await objs()).find((o) => o.name === n)?.id;
const lastId = async () => (await objs()).at(-1).id;
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const fc = (fn, arg) => page.evaluate(fn, arg);
const upd = (a) => lay.call("layerling_update_object", a);
const mk = async (a) => { await lay.call("layerling_create_shape", a); return lastId(); };
const cursor = (on) => page.evaluate((on) => { document.getElementById("fc-cursor").style.display = on ? "" : "none"; }, on);
const selectIds = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };
const home = async () => { await btn("Home view").click().catch(() => {}); await sleep(900); };
const section = (opts) => lay.call("layerling_set_section_view", opts ? { enabled: true, showPlane: false, cutFace: "hatch", ...opts } : { enabled: false });
const status = (on) => fc((on) => window.__fc.quiet(!on), on);
await page.addStyleTag({ content: `.transform-overlay{display:none!important} body.fc-noinsp aside.shape-inspector{visibility:hidden!important}` });
const inspector = (on) => page.evaluate((on) => document.body.classList.toggle("fc-noinsp", !on), on);
const cap = (t, hold = 1800) => caption(page, t, { x: W * 0.36, y: H * 0.86, hold });

async function reveal(loc) { await loc.evaluate((el) => el.scrollIntoView({ behavior: "smooth", block: "center" })); await sleep(700); }
async function openSection(t) {
  const h = heading(t); await reveal(h);
  const open = await h.evaluate((el) => { const s = el.closest("section,details,div"); return !!s && s.innerText.split("\n").length > 2; }).catch(() => false);
  if (!open) await clickOn(page, h, { after: 600 });
}
async function pick(t, label, cap) { const s = select(t); await reveal(s); await clickOn(page, s, { label: cap, hold: 500, after: 100, keepRing: true }); await s.selectOption({ label }); await sleep(1000); await fc(() => { window.__fc.ring(null); window.__fc.label(null); }); }
/** Visible typing into a field, quicker than lib's typeInto. */
async function type(loc, v, label) {
  await reveal(loc);
  await clickOn(page, loc, { label, hold: 350, after: 100, keepRing: true, clicks: 3 });
  await page.keyboard.press("Control+A"); await page.keyboard.type(String(v), { delay: 90 }); await sleep(150);
  await page.keyboard.press("Enter"); await sleep(650);
  await fc(() => { window.__fc.ring(null); window.__fc.label(null); });
}
const field = (t, v, label) => type(input(t), v, label);
async function point(loc, label, hold = 1800) { await reveal(loc); await pointAt(page, loc, { label, hold }); }
/** Open the Shapes library, pick a shape, click it onto the workplane. */
async function place(name, at, label) {
  const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first();
  if (await sb.count()) await clickOn(page, sb, { label: "Shapes", hold: 400, after: 900 });
  else await clickAt(page, 209, 47, { label: "Shapes", hold: 400, after: 900 });
  const b = page.getByRole("button", { name: new RegExp(`^${name}`) }).filter({ visible: true }).first();
  await b.evaluate((el) => el.scrollIntoView({ behavior: "smooth", block: "center" })); await sleep(700);
  await clickOn(page, b, { label: label ?? name, after: 500 });
  const n0 = (await objs()).length;
  await shot("place-" + name);
  await clickAt(page, at.x, at.y, { label: "Click to place", after: 1200 });
  const o = await objs();
  if (o.length <= n0) { await shot("place-fail-" + name); throw new Error("placing " + name + " made nothing"); }
  return o.at(-1).id;
}
/** Duplicate the selection with Ctrl+D (the Clipboard group is folded at this width). Returns the new ids. */
async function dup(label) {
  const before = new Set((await objs()).map((o) => o.id));
  await cap(label, 900);
  await page.mouse.move(W * 0.5, H * 0.5); await page.keyboard.press("Control+d"); await sleep(900);
  return (await objs()).filter((o) => !before.has(o.id)).map((o) => o.id);
}
async function frame(out = 2, tilt = 0.06) {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(200);
  await home(); await cursor(false);
  for (let i = 0; i < out; i++) { await btn("Zoom out").click(); await sleep(300); }
  if (tilt) await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: 0, dy: H * tilt, ms: 400 });
  await cursor(true);
}
async function reset() {
  await section(null).catch(() => {});
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(100); }
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc.quiet(true); window.__fc.ring(null); window.__fc.label(null); }); await cursor(true); await inspector(true);
  await sleep(300);
}

// ---------- state builders (for scenes recorded on their own) ----------
const FOOT = { kind: "loft", name: "Foot", width: 110, depth: 110, height: 24, color: BASEC, loftBottomOutline: "round", loftTopOutline: "polygon", loftTopSides: 8, loftBottomWidth: 110, loftBottomDepth: 110, loftTopWidth: 82, loftTopDepth: 82, loftSmooth: 0.6 };
const SHADE = { kind: "loft", name: "Shade", width: 82, depth: 82, height: 140, elevation: 30, rotation: 22.5, color: SHADEC, loftBottomOutline: "polygon", loftTopOutline: "polygon", loftBottomSides: 8, loftTopSides: 8, loftBottomWidth: 82, loftBottomDepth: 82, loftTopWidth: 66, loftTopDepth: 66, loftWall: 2 };
async function sFoot() { return mk(FOOT); }
async function sSeat() { await sFoot(); await mk({ kind: "polygon", name: "Ledge", sides: 8, width: 82, depth: 82, height: 6, elevation: 24, color: BASEC }); await mk({ kind: "polygon", name: "Seat", sides: 8, width: 76.6, depth: 76.6, height: 6, elevation: 30, color: BASEC }); }
async function sGrouped() { await sSeat(); const o = await objs(); await lay.call("layerling_group_objects", { ids: o.map((x) => x.id), name: "Base" }); await upd({ id: await lastId(), name: "Base", color: BASEC }); await mk({ kind: "cylinder", name: "Light", width: 59.5, depth: 59.5, height: 9, elevation: 27, color: LIGHTC }); }
async function sPocket() { await sGrouped(); const light = await byName("Light"), base = await byName("Base"); await lay.call("layerling_cut_out", { partId: light, hostId: base, clearance: 0.4, timeoutMs: 60000 }); await nameBase(); await upd({ id: light, x: 95, hidden: true }); }
const DROP = { kind: "roundedBox", name: "Drop hole", width: 17, depth: 16, height: 42, elevation: -1, x: 0.0001, z: -20.5, cornerFillet: 1.5, topBottomFillet: 0 };
const CH = { kind: "cylinder", width: 3.7, depth: 3.7, height: 5.2, elevation: -1, x: 0.0001 };
const NUBS = [[2.4, -38], [-2.4, -38], [2.4, -45], [-2.4, -45], [2.4, -52], [-2.4, -52]];
async function holeMk(a) { const id = await mk(a); await upd({ id, hole: true }); return id; }
async function sDrop() { await sPocket(); await holeMk(DROP); }
async function sChanHoles() { await sDrop(); await holeMk({ ...CH, name: "Channel 1", z: -20.5 }); await holeMk({ ...CH, name: "Channel 2", z: -62 }); }
async function sChannel() {
  await sChanHoles();
  await lay.call("layerling_hull_objects", { ids: [await byName("Channel 1"), await byName("Channel 2")] });
  const hull = await lastId();
  await lay.call("layerling_group_objects", { ids: [await baseId(), await byName("Drop hole"), hull], name: "Base" }); await nameBase();
}
async function addNubs() { const ids = []; for (const [x, z] of NUBS) ids.push(await mk({ kind: "cylinder", name: "Bump", width: 2, depth: 2, height: 1.4, elevation: 0, x, z, color: NUBC })); return ids; }
async function sBase() { await sChannel(); const ids = await addNubs(); await lay.call("layerling_group_objects", { ids: [await baseId(), ...ids], name: "Base" }); await nameBase(); }
const sSlit = sBase;
async function sTurned() { await sBase(); await upd({ id: await baseId(), rotation: 22.5 }); }
async function sShade() { await sTurned(); await mk(SHADE); }
// moon = 12 mm disc with a 21.6 mm round bite 9.6 mm off at 12.5 degrees (moon-shade.mjs); shade stands at elevation 30 here
const MD = 12, BR = 10.8, BD = 9.6, TILT = 12.5 * Math.PI / 180;
async function moonAt(x, el, z = 70, name = "Moon") {
  const cy = el + MD / 2;
  const t = await mk({ kind: "cylinder", name: "Disc", width: MD, depth: MD, height: 4, sides: 64, rotationX: 90, x, z, elevation: cy - 2, color: STARC });
  const b = await holeMk({ kind: "cylinder", name: "Bite", width: 2 * BR, depth: 2 * BR, height: 6, sides: 96, rotationX: 90, x: x + BD * Math.cos(TILT), z, elevation: cy + BD * Math.sin(TILT) - 3 });
  await lay.call("layerling_group_objects", { ids: [t, b], name }); const id = await lastId(); await upd({ id, name, color: STARC }); return id;
}
async function sMoons() {
  await sShade();
  const ids = [];
  for (let i = 0; i < 7; i++) ids.push(await moonAt(-4.5, 44 + 17 * i));
  for (let i = 0; i < 6; i++) ids.push(await moonAt(7.5, 52.5 + 17 * i));
  await lay.call("layerling_group_objects", { ids, name: "Moons" }); await upd({ id: await lastId(), name: "Moons", color: STARC });
}
const sStars = sMoons;
async function baseId() { return (await objs()).find((o) => o.name === "Base" || (o.kind === "mesh" && o.dimensions.width > 100) || (o.groupedCount && o.dimensions.width > 100))?.id; }
async function nameBase() { const id = (await objs()).find((o) => o.name !== "Light" && o.dimensions.width > 100)?.id; if (id) await upd({ id, name: "Base", color: BASEC }); return id; }
async function shadeId() { return (await objs()).find((o) => o.dimensions.height >= 139 && o.name !== "Moons" && !o.hidden)?.id; }

// ---------- recording ----------
let rec = null, t0 = 0, cur = "";
async function start(name) { cur = name; rec = await startRecording(page, path.join(OUT, "frames", name)); t0 = Date.now(); await sleep(300); }
async function finish({ drift = true } = {}) {
  const target = SLOT[P[cur]];
  await fc(() => { window.__fc.ring(null); window.__fc.label(null); });
  let dir = 1;
  while ((Date.now() - t0) / 1000 < target + 0.3) {
    const left = target + 0.3 - (Date.now() - t0) / 1000;
    if (drift && left > 1.2) { const ms = Math.min(3500, left * 1000); await orbit(page, { from: { x: W * 0.4, y: H * 0.86 }, dx: dir * W * 0.035 * (ms / 3500), dy: 0, ms }); dir = -dir; }
    else await sleep(Math.max(50, left * 1000));
  }
  const out = path.join(OUT, `${cur}.mp4`);
  const info = await rec.stop(out, { tail: 0.4 });
  fs.rmSync(path.join(OUT, "frames", cur), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(8)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)${info.seconds > target + 2 ? "  LONG" : ""}`);
}

// ---------- scenes ----------
const S = {};
S.LOFT1 = async () => {
  await frame(2); await status(false);
  await start("LOFT1");
  await sleep(500);
  const id = await place("Loft", { x: W * 0.4, y: H * 0.6 });
  await upd({ id, name: "Foot", color: BASEC, x: 0.0001, z: 0.0001 }); await selectIds([id]);
  await shot("loft1");
  await finish();
};
S.LOFT2 = async () => {
  const id = await byName("Foot"); await selectIds([id]);
  await start("LOFT2");
  await pick("Bottom Outline", "Circle / ellipse", "Bottom outline: Circle");
  await field("Bottom Width", 110, "110 mm"); await upd({ id, loftBottomDepth: 110 }); await sleep(300);
  await pick("Top Outline", "Polygon", "Top outline: Polygon");
  await field("Top Corners", 8, "8 corners");
  await field("Top Width", 82, "82 mm"); await upd({ id, loftTopDepth: 82 }); await sleep(300);
  await field("Height", 24, "24 mm tall");
  await shot("loft2");
  await finish();
};
S.LOFT3 = async () => {
  const id = await byName("Foot"); await selectIds([id]);
  await start("LOFT3");
  const sm = input("Smooth transition (%)");
  await type(sm, 0, "Smooth transition: 0, straight");
  await type(sm, 100, "100: an S-curve");
  await sleep(800);
  await type(sm, 60, "60: a soft flare");
  await shot("loft3");
  await finish();
};
S.SEAT1 = async () => {
  await start("SEAT1");
  const id = await place("Polygon", { x: W * 0.62, y: H * 0.7 });
  await upd({ id, name: "Ledge", sides: 8, width: 82, depth: 82, height: 6, x: 0.0001, z: 0.0001, elevation: 24, color: BASEC }); await selectIds([id]);
  await cap("Ledge: octagon 82 mm, 6 tall", 2200);
  await shot("seat1");
  await finish();
};
S.SEAT2 = async () => {
  await start("SEAT2");
  const id = await place("Polygon", { x: W * 0.62, y: H * 0.7 });
  await upd({ id, name: "Seat", sides: 8, width: 82, depth: 82, height: 6, x: 0.0001, z: 0.0001, elevation: 30, color: "#64748b" }); await selectIds([id]);
  await cap("Seat ring: on top of the ledge", 1800);
  await field("Width", 76.6, "Shade inside ≈ 78, minus play"); await upd({ id, depth: 76.6 });
  await sleep(500);
  await shot("seat2");
  await finish();
};
S.SEAT3 = async () => {
  await selectIds([]); await upd({ id: await byName("Seat"), color: BASEC }).catch(() => {});
  await cursor(false); await inspector(false);
  await start("SEAT3");
  await zoomAt(page, W * 0.45, H * 0.4, { ticks: 6, ms: 1500, cursor: false });
  await cap("A starting gap: test your own fit", 3500);
  await shot("seat3");
  await finish();
  await inspector(true); await cursor(true);
};
S.CUT1 = async () => {
  await frame(2);
  await start("CUT1");
  await selectIds([await byName("Foot"), await byName("Ledge"), await byName("Seat")]);
  await clickOn(page, btn("Group"), { label: "Group", after: 1500 });
  await nameBase(); await selectIds([]);
  const id = await place("Cylinder", { x: W * 0.7, y: H * 0.72 }, "Cylinder: the stand-in");
  await upd({ id, name: "Light", width: 59.5, depth: 59.5, height: 9, x: 0.0001, z: 0.0001, elevation: 27, color: LIGHTC }); await selectIds([id]);
  await cap("Stand-in: 59.5 × 9 mm, top level with the ring", 2600);
  await shot("cut1");
  await finish();
};
S.CUT2 = async () => {
  await selectIds([await byName("Light"), await byName("Base")]);
  await start("CUT2");
  await clickOn(page, btn("Cut out"), { label: "Cut out", after: 1200 });
  const pn = panel("Cut one body out of another");
  await point(pn.getByText(/^Part \(stays\)/).first(), "The stand-in stays", 2000);
  await point(pn.getByText(/^Body to cut/).first(), "The base gets cut", 2000);
  await type(after(pn, "Clearance", "input"), 0.4, "Clearance 0.4 mm");
  await point(pn.getByText(/How much larger the cavity/).first(), "Extra room on every side", 2200);
  await shot("cut2");
  await finish({ drift: false });
};
S.CUT3 = async () => {
  await start("CUT3");
  await clickOn(page, lastBtn("Cut out"), { label: "Cut out", after: 2500 });
  await nameBase();
  const light = await byName("Light");
  await upd({ id: light, x: 95 }); await selectIds([]);
  await inspector(false); await cursor(false);
  await btn("Front view").click().catch(() => {}); await sleep(900);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.5 }, dx: W * 0.03, dy: H * 0.08, ms: 600 });
  await section({ axis: "z", center: true, flipped: process.env.FLIP !== "0" });
  await zoomAt(page, W * 0.42, H * 0.5, { ticks: 8, ms: 1200, cursor: false });
  await cap("0.4 mm all round, the floor too", 3000);
  await shot("cut3");
  await finish();
  await section(null); await inspector(true); await cursor(true);
};
S.CUT4 = async () => {
  await frame(2);
  await start("CUT4");
  await selectIds([await byName("Light")]);
  await clickOn(page, btn("Hide selected"), { label: "Hide it", hold: 500, after: 600 });
  await finish({ drift: false });
};
async function bottomView() {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(200);
  await lay.call("layerling_show_workplane", { visible: false });
  await lay.call("layerling_capture_image", { face: "back-right-bottom" }); await sleep(900);
}
const workplane = () => lay.call("layerling_show_workplane", { visible: true });
S.HULL1 = async () => {
  await frame(2, 0.18);
  await start("HULL1");
  await cap("The plug and the button box go down through the base", 2000);
  const id = await place("Rounded Box", { x: W * 0.62, y: H * 0.75 }, "Rounded Box");
  await upd({ id, ...DROP }); await upd({ id, hole: true }); await selectIds([id]);
  await cap("Button box 15.8 × 14.7, plug 14.3", 2200);
  await cap("Hole 17 × 16, rounded corners, at the back of the pocket", 2600);
  await cap("About 1 mm to spare. Measure your own kit", 2000);
  await shot("hull1");
  await finish();
};
S.HULL2 = async () => {
  await selectIds([]);
  await frame(2, 0.18);
  await start("HULL2");
  const a = await place("Cylinder", { x: W * 0.62, y: H * 0.78 });
  await upd({ id: a, name: "Channel 1", ...CH, z: -20.5 }); await upd({ id: a, hole: true }); await selectIds([a]);
  await cap("Hole 3.7 across, 4.2 tall, on the workplane, in the drop hole", 2800);
  const d = await dup("Duplicate (Ctrl+D)");
  const b = d.length ? d[0] : await holeMk({ ...CH, name: "Channel 2", z: -62 });
  await upd({ id: b, name: "Channel 2", z: -62, x: 0.0001 }); await selectIds([b]);
  await cap("A second one at the back edge", 2200);
  await shot("hull2");
  await finish();
};
S.HULL3 = async () => {
  await selectIds([await byName("Channel 1"), await byName("Channel 2")]);
  await start("HULL3");
  await clickOn(page, btn("Hull"), { label: "Hull", after: 1800 });
  await cap("A slot with round ends, still a hole", 2200);
  const h = await lastId();
  await selectIds([await baseId(), await byName("Drop hole"), h]);
  await clickOn(page, btn("Group"), { label: "Group with the base", after: 1800 });
  await nameBase(); await selectIds([]);
  await inspector(false); await cursor(false);
  await bottomView();
  await cap("A channel from the drop hole out to the back", 2800);
  await shot("hull3");
  await finish();
  await workplane(); await inspector(true); await cursor(true);
};
S.HULL4 = async () => {
  await inspector(false); await cursor(false);
  await bottomView();
  await zoomAt(page, W * 0.58, H * 0.44, { ticks: 9, ms: 1200, cursor: false });
  await cursor(true); await inspector(true);
  await start("HULL4");
  await cap("An open channel: the cable can drop out", 2200);
  const first = await place("Cylinder", { x: W * 0.5, y: H * 0.5 });
  await upd({ id: first, name: "Bump", width: 2, depth: 2, height: 1.4, elevation: 0, x: NUBS[0][0], z: NUBS[0][1], color: NUBC }); await selectIds([first]);
  await cap("Bumps 2 mm wide, 1.4 tall", 2000);
  const ids = [first];
  for (const [x, z] of NUBS.slice(1)) { ids.push(await mk({ kind: "cylinder", name: "Bump", width: 2, depth: 2, height: 1.4, elevation: 0, x, z, color: NUBC })); await sleep(250); }
  await cap("Three pairs, 2.8 mm apart: a 3 mm cable clicks in", 2800);
  await selectIds([await baseId(), ...ids]);
  await clickOn(page, btn("Group"), { label: "Group them in last, so the holes don't cut them", hold: 1400, after: 1500 });
  await nameBase(); await selectIds([]);
  await shot("hull4");
  await finish();
  await workplane();
};
S.TURN1 = async () => {
  await frame(2, 0.2);
  await selectIds([await baseId()]);
  await start("TURN1");
  await openSection("Rotation");
  await field("About Z (height)", 22.5, "Turn 22.5°");
  await sleep(600);
  await cap("A flat side faces the front", 2500);
  await shot("turn1");
  await finish();
};
S.TURN2 = async () => {
  await selectIds([]); await inspector(false); await cursor(false);
  await frame(2, 0.1);
  await start("TURN2");
  await orbit(page, { from: { x: W * 0.25, y: H * 0.8 }, dx: W * 0.3, dy: 0, ms: 7000 });
  await shot("turn2");
  await finish();
  await inspector(true); await cursor(true);
};
S.SHADE1 = async () => {
  await frame(5);
  await start("SHADE1");
  const id = await place("Loft", { x: W * 0.66, y: H * 0.62 }, "Loft");
  await upd({ id, name: "Shade", color: SHADEC }); await selectIds([id]);
  await pick("Bottom Outline", "Polygon", "Bottom: Polygon");
  await field("Bottom Corners", 8, "8 corners");
  await field("Bottom Width", 82, "82 mm, matches the ledge"); await upd({ id, loftBottomDepth: 82 }); await sleep(250);
  await pick("Top Outline", "Polygon", "Top: Polygon");
  await upd({ id, loftTopSides: 8, loftTopWidth: 66, loftTopDepth: 66 });
  await point(input("Top Width"), "Same octagon, 66 mm", 1300);
  await field("Height", 140, "140 mm tall");
  await shot("shade1");
  await finish();
};
S.SHADE2 = async () => {
  const id = await byName("Shade"); await selectIds([id]);
  await start("SHADE2");
  await field("Wall Thickness (0 = solid)", 2, "Wall 2 mm: a tube");
  await shot("shade2");
  await finish();
};
S.SHADE3 = async () => {
  const id = await byName("Shade"); await selectIds([id]);
  await start("SHADE3");
  await cap("Onto the ledge", 900);
  await upd({ id, x: 0.0001, z: 0.0001, elevation: 30 }); await sleep(900);
  await openSection("Rotation");
  await field("About Z (height)", 22.5, "Turn 22.5°, same as the base");
  await cursor(false);
  await btn("Top view").click().catch(() => {}); await sleep(1200);
  await shot("shade3");
  await finish({ drift: false });
  await cursor(true);
};
async function overhangs(on) {
  const trig = page.locator(".visibility-menu-trigger").filter({ visible: true }).first();
  if (await trig.count()) {
    await clickOn(page, trig, { label: "Visibility menu", hold: 500, after: 600 });
    const item = page.getByRole("menuitemcheckbox").filter({ hasText: /Show overhangs/ }).first();
    if (await item.count()) { await clickOn(page, item, { label: on ? "Show overhangs" : "", hold: on ? 900 : 200, after: 900 }); return; }
    await page.keyboard.press("Escape");
  }
  await lay.call("layerling_show_overhangs", { enabled: on, angle: 45 }); await sleep(800);
}
const WALL = { kind: "box", width: 34, depth: 2, height: 34, color: WALLC };
const KEEP = new Set(["Base", "Shade", "Light", "My moon", "Moons"]);
async function clearTests(keep = KEEP) { const x = (await objs()).filter((o) => !keep.has(o.name)); if (x.length) await lay.call("layerling_delete_objects", { ids: x.map((o) => o.id) }); }
/** front view, framed on the test walls (everything that isn't a lamp part) */
async function centerOn(ids) {
  await lay.call("layerling_select_objects", { ids }); await sleep(250);
  await page.getByRole("button", { name: "Center view on selection", exact: true }).first().click({ force: true }).catch(() => {});
  await sleep(800);
}
async function wallView(ticks = 0) {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(150);
  await lay.call("layerling_show_workplane", { visible: false });
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(600);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.05, dy: -H * 0.07, ms: 400 });
  const ids = (await objs()).filter((o) => !KEEP.has(o.name) && !o.hidden).map((o) => o.id);
  await lay.call("layerling_select_objects", { ids }); await sleep(250);
  await page.getByRole("button", { name: "Center view on selection", exact: true }).first().click({ force: true }).catch(() => {});
  await sleep(900); await lay.call("layerling_select_objects", { ids: [] }); await sleep(300);
}
async function testPunch(cutter, wall) { await lay.call("layerling_punch", { punchId: cutter, targetId: wall, direction: "y", timeoutMs: 60000 }); await sleep(600); }
S.MOON1 = async () => {
  await upd({ id: await shadeId(), hidden: true }); await upd({ id: await baseId(), hidden: true });
  await selectIds([]); await frame(3, 0.04);
  await start("MOON1");
  const w = await place("Box", { x: W * 0.42, y: H * 0.62 }, "Box: a test wall");
  await upd({ id: w, name: "Test wall 1", ...WALL, x: -40, z: 0.0001 }); await selectIds([w]);
  await cap("A test wall, 2 mm thick", 1600);
  const c = await place("Crescent", { x: W * 0.62, y: H * 0.7 }, "Crescent from the library");
  await upd({ id: c, name: "Crescent", width: 14, depth: 14, height: 6, rotationX: 90, x: -40, z: -12, elevation: 10, color: STARC }); await selectIds([c, w]);
  await clickOn(page, btn("Punch"), { label: "Punch", after: 900 });
  const pn = panel("Punch an outline through a body");
  await clickOn(page, pn.locator("button").filter({ hasText: /^\s*Y\s*$/ }).first(), { label: "Y", after: 400 });
  await clickOn(page, lastBtn("Punch"), { label: "Punch", after: 2000 });
  await upd({ id: c, hidden: true }); await selectIds([]);
  await wallView(7);
  await overhangs(true);
  await cap("Red: leaning more than 45° from straight up", 2600);
  await shot("moon1");
  await finish({ drift: false });
};
S.MOON2 = async () => {
  await start("MOON2");
  await cap("Every hole in a standing wall has a top edge", 2600);
  const c = await byName("Crescent");
  for (const [i, r] of [[2, 25], [3, -30]].entries()) {
    const w = await mk({ ...WALL, name: `Test wall ${r[0]}`, x: -40 + 40 * (i + 1), z: 0.0001 });
    await upd({ id: c, hidden: false, x: -40 + 40 * (i + 1), rotation: 0.0001, rotationX: 90, rotationY: r[1] }).catch(() => {});
    await testPunch(c, w); await upd({ id: c, hidden: true });
    await cap(i ? "Another tilt: still red" : "Turned: still red", 1800);
  }
  await wallView(4);
  await cap("A flat stretch across the top of the hole", 2600);
  await shot("moon2");
  await finish({ drift: false });
};
S.MOON3 = async () => {
  await overhangs(false);
  await lay.call("layerling_show_workplane", { visible: true });
  await clearTests();
  await selectIds([]); await frame(4, 0.04);
  await start("MOON3");
  const t = await place("Cylinder", { x: W * 0.45, y: H * 0.65 }, "Cylinder, 12 mm");
  await upd({ id: t, name: "Disc", width: 12, depth: 12, height: 4, sides: 64, rotationX: 90, x: 0.0001, z: -12, elevation: 14, color: STARC });
  await cursor(false); await lay.call("layerling_capture_image", { face: "front" }); await sleep(500);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.05, dy: H * 0.04, ms: 400 });
  await centerOn([t]); await zoomAt(page, W * 0.42, H * 0.5, { ticks: -25, ms: 600, cursor: false }).catch(() => {}); await cursor(true); await selectIds([t]);
  await cap("Stand it up, facing front", 2000);
  const b = await place("Cylinder", { x: W * 0.62, y: H * 0.72 }, "Bigger cylinder, 21.6 mm");
  await upd({ id: b, name: "Bite", width: 21.6, depth: 21.6, height: 6, sides: 96, rotationX: 90, x: 0.0001, z: -12, elevation: 13 }); await upd({ id: b, hole: true }); await selectIds([b]);
  await cap("Set it to Hole", 1800);
  await upd({ id: b, x: BD * Math.cos(TILT), elevation: 20 + BD * Math.sin(TILT) - 3 }); await sleep(700);
  await cap("9.4 right, 2.1 up", 2000);
  await selectIds([t, b]);
  await clickOn(page, btn("Group"), { label: "Group: a crescent", after: 1500 });
  await upd({ id: await lastId(), name: "My moon", color: STARC });
  await shot("moon3");
  await finish();
};
S.MOON4 = async () => {
  const m = await byName("My moon");
  const w = await mk({ ...WALL, name: "Test wall 4", x: 0.0001, z: 0.0001 });
  await selectIds([]);
  await start("MOON4");
  await testPunch(m, w); await upd({ id: m, hidden: true });
  await wallView(7);
  await overhangs(true);
  await cap("Only a sliver of red: about 4 mm of top edge", 3200);
  await cap("Short enough for the printer to bridge", 2400);
  await cap("Round holes: Layerling's Teardrop hole shape", 2800);
  await shot("moon4");
  await finish({ drift: false });
  await overhangs(false);
  await lay.call("layerling_show_workplane", { visible: true });
};
S.MOON5 = async () => {
  const m = await byName("My moon");
  await clearTests();
  await upd({ id: await shadeId(), hidden: false }).catch(() => {});
  for (const o of await objs()) if (o.hidden && o.name !== "Light" && o.name !== "My moon" && o.name !== "Moons") await upd({ id: o.id, hidden: false });
  await upd({ id: m, hidden: false, x: -4.5, z: 70, elevation: 44 + MD / 2 - 2 }); // group origin: disc bottom
  const mo = (await objs()).find((o) => o.id === m); const dz = 44 - (mo.position.elevation ?? 44); if (Math.abs(dz) > 0.05) await upd({ id: m, elevation: mo.position.elevation + dz });
  await frame(5); await selectIds([m]);
  await start("MOON5");
  await clickOn(page, page.locator(".toolbar-section").getByRole("button", { name: "Pattern", exact: true }).filter({ visible: true }).first(), { label: "Pattern", after: 1000 });
  const pn = page.getByText("A row, grid or circle of copies").first().locator("xpath=ancestor::*[.//button[normalize-space()='Create']][1]");
  await type(after(pn, "Count (with original)", "input"), 7, "7 moons");
  await type(after(pn, "Spacing X", "input"), 0, "");
  await type(after(pn, "Spacing Y", "input"), 0, "");
  await type(after(pn, "Spacing Z (height)", "input"), 17, "17 mm apart, going up");
  await clickOn(page, pn.getByRole("button", { name: "Create", exact: true }).first(), { label: "Create", after: 1500 });
  // Pattern makes one group of 7 moons (the column)
  const LAMP = new Set(["Base", "Light", "Shade"]);
  const isMoon = (o) => !LAMP.has(o.name) && !o.hidden;
  await sleep(800);
  const col = (await objs()).filter(isMoon);
  console.log("AFTER PATTERN", col.length, JSON.stringify(col.map((o) => [o.name, o.groupedCount, o.position])));
  await selectIds(col.map((o) => o.id));
  const d = await dup("Copy the column (Ctrl+D)");
  let copies = (await objs()).filter((o) => isMoon(o) && !col.find((c) => c.id === o.id));
  for (const c of copies) await upd({ id: c.id, x: c.position.x + 12, elevation: c.position.elevation + 8.5 });
  await sleep(500); await cap("12 across, 8.5 up", 1400);
  // take the copied column apart so its top moon can go
  if (copies.length === 1 && copies[0].groupedCount > 1) { await lay.call("layerling_ungroup_objects", { ids: [copies[0].id] }); await sleep(600); }
  copies = (await objs()).filter((o) => isMoon(o) && !col.find((c) => c.id === o.id));
  console.log("COPIES", copies.length, JSON.stringify(copies.map((o) => [o.name, o.groupedCount, o.position.elevation])));
  const top = copies.sort((a, b) => (b.position.elevation + b.dimensions.height) - (a.position.elevation + a.dimensions.height))[0];
  if (top && copies.length > 1) {
    await selectIds([top.id]); await cap("Delete its top moon", 900);
    await page.mouse.move(W * 0.5, H * 0.5); await page.keyboard.press("Delete"); await sleep(700);
    if ((await objs()).find((o) => o.id === top.id)) await lay.call("layerling_delete_objects", { ids: [top.id] });
  }
  const all = (await objs()).filter(isMoon);
  await selectIds(all.map((o) => o.id));
  await clickOn(page, btn("Group"), { label: `Group: ${all.length} moons`, after: 1200 });
  await upd({ id: await lastId(), name: "Moons", color: STARC });
  await shot("moon5");
  await finish();
};
S.PUNCH1 = async () => {
  await frame(5);
  await selectIds([await byName("Moons"), await shadeId()]);
  await start("PUNCH1");
  await clickOn(page, btn("Punch"), { label: "Punch", after: 1000 });
  const pn = panel("Punch an outline through a body");
  await point(pn.getByText(/^Punch \(stays\)/).first(), "The moons stay", 1600);
  await clickOn(page, pn.locator("button").filter({ hasText: /^\s*Y\s*$/ }).first(), { label: "Y: front to back", after: 600 });
  await clickOn(page, lastBtn("Punch"), { label: "Punch", after: 2500 });
  await shot("punch1");
  await finish();
};
S.PUNCH2 = async () => {
  await selectIds([]); await cursor(false); await inspector(false);
  await start("PUNCH2");
  await orbit(page, { from: { x: W * 0.2, y: H * 0.7 }, dx: W * 0.5, dy: 0, ms: 3500 });
  await cap("The back face got moons too", 2000);
  await shot("punch2");
  await finish();
  await cursor(true); await inspector(true);
};
S.PUNCH3 = async () => {
  await frame(5);
  const stars = await byName("Moons");
  await start("PUNCH3");
  await upd({ id: stars, rotation: 90, x: 70, z: 0.0001 }); await sleep(700);
  await selectIds([stars, await shadeId()]);
  await clickOn(page, btn("Punch"), { label: "Turn the moons, Punch", after: 800 });
  const pn = panel("Punch an outline through a body");
  await clickOn(page, pn.locator("button").filter({ hasText: /^\s*X\s*$/ }).first(), { label: "X: left to right", after: 400 });
  await clickOn(page, lastBtn("Punch"), { label: "Punch", after: 1500 });
  const sh = await shadeId();
  await upd({ id: sh, rotation: 67.5 }); await sleep(500);
  await cap("Turn the shade 45°, punch both ways again", 400);
  await lay.call("layerling_punch", { punchId: stars, targetId: await shadeId(), direction: "x", timeoutMs: 60000 }); await sleep(500);
  await upd({ id: stars, rotation: 0.0001, x: 0.0001, z: 70 }); await sleep(400);
  await lay.call("layerling_punch", { punchId: stars, targetId: await shadeId(), direction: "y", timeoutMs: 60000 }); await sleep(800);
  await shot("punch3");
  await finish();
};
S.PUNCH4 = async () => {
  const stars = await byName("Moons");
  await start("PUNCH4");
  await selectIds([stars]);
  await clickOn(page, btn("Hide selected"), { label: "Hide the moons", hold: 400, after: 800 });
  await selectIds([]);
  await status(true);
  await clickOn(page, btn("Print check"), { label: "Print check", after: 2500 });
  const pc = panel("What would go wrong when printing");
  const ok = pc.getByText(/Every mesh is closed/).first();
  if (await ok.count()) await point(ok, "No broken surfaces", 1800);
  await cap("A little red at each moon top: short enough to bridge", 2600);
  await shot("punch4");
  await finish({ drift: false });
  for (const n of ["Close"]) await lastBtn(n).click().catch(() => {});
  await status(false);
};
// Where loft hit its limits: real attempts, real error message
const LIM = { kind: "loft", height: 140, loftWall: 2, color: "#e2e8f0" };
const HEX = { ...LIM, name: "Hexagon try", width: 82, depth: 71, loftBottomOutline: "polygon", loftBottomSides: 6, loftTopOutline: "polygon", loftTopSides: 6, loftBottomWidth: 82, loftBottomDepth: 71, loftTopWidth: 66, loftTopDepth: 57.2 };
const ROUND = { ...LIM, name: "Round-top try", width: 82, depth: 82, loftBottomOutline: "polygon", loftBottomSides: 6, loftTopOutline: "round", loftBottomWidth: 82, loftBottomDepth: 82, loftTopWidth: 66, loftTopDepth: 66 };
const TWIST = { ...LIM, name: "Twist try", width: 82, depth: 82, loftBottomOutline: "polygon", loftBottomSides: 8, loftTopOutline: "polygon", loftTopSides: 8, loftBottomWidth: 82, loftBottomDepth: 82, loftTopWidth: 66, loftTopDepth: 66, loftTwist: 45 };
async function tryPunch(targetName, label, fast = false) {
  const t = await byName(targetName), s = await byName("Test cutter");
  await upd({ id: s, x: (await objs()).find((o) => o.id === t).position.x + 0.0001 });
  await selectIds([s, t]);
  await status(true);
  await clickOn(page, btn("Punch"), { label, hold: fast ? 300 : 700, after: fast ? 400 : 700 });
  const pn = panel("Punch an outline through a body");
  if (!fast) await clickOn(page, pn.locator("button").filter({ hasText: /^\s*Y\s*$/ }).first(), { after: 300 }).catch(() => {});
  await clickOn(page, lastBtn("Punch"), { label: "Punch", hold: fast ? 250 : 700, after: 600 });
  const err = page.locator(".edge-modifier-error").filter({ visible: true }).first();
  await err.waitFor({ state: "visible", timeout: 8000 }).catch(() => {});
  if (await err.count()) await pointAt(page, err, { label: "It wouldn't cut", hold: fast ? 1300 : 2000 });
  await page.keyboard.press("Escape").catch(() => {});
}
S.LIM1 = async () => {
  await reset();
  await mk({ ...HEX, x: -110 }); await mk({ ...ROUND, x: 0.0001 }); await mk({ ...TWIST, x: 110 });
  await selectIds([]); await frame(5, 0.05); await inspector(false); await cursor(false);
  await start("LIM1");
  await orbit(page, { from: { x: W * 0.3, y: H * 0.8 }, dx: W * 0.15, dy: 0, ms: 4000 });
  await cap("My first tries: hexagon, round top, twist", 2500);
  await shot("lim1");
  await finish();
  await inspector(true); await cursor(true);
};
S.LIM2 = async () => {
  if (!(await byName("Test cutter"))) await mk({ kind: "cylinder", name: "Test cutter", width: 8, depth: 8, height: 4, rotationX: 90, z: 70, elevation: 70, color: STARC });
  await start("LIM2");
  const hex = await byName("Hexagon try"); await selectIds([hex]);
  await point(input("Bottom Length"), "Box set to the hexagon: 82 × 71", 2200);
  await tryPunch("Hexagon try", "Punch the hexagon");
  await shot("lim2");
  await finish();
};
S.LIM3 = async () => {
  await start("LIM3");
  await tryPunch("Round-top try", "Polygon to circle, with a wall", true);
  await tryPunch("Twist try", "With a twist", true);
  await shot("lim3");
  await finish({ drift: false });
};
S.LIM4 = async () => {
  await reset(); await sShade(); await upd({ id: await byName("Light"), hidden: true }).catch(() => {});
  await selectIds([]); await frame(5, 0.08); await inspector(false); await cursor(false);
  await start("LIM4");
  await cap("Octagon to octagon, plain taper", 2500);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.8 }, dx: W * 0.2, dy: 0, ms: 4000 });
  await cap("Round to octagon stays in the solid base", 2500);
  await shot("lim4");
  await finish();
  await inspector(true); await cursor(true);
};
S.LIM5 = async () => {
  await selectIds([]);
  await start("LIM5");
  await status(true);
  await clickOn(page, btn("Print check"), { label: "After a loft: Print check", after: 2500 });
  await shot("lim5");
  await finish({ drift: false });
  await lastBtn("Close").click().catch(() => {}); await status(false);
};
S.EXPORT = async () => {
  await reset(); await sMoons(); await upd({ id: await byName("Light"), hidden: true }).catch(() => {});
  await punchAll();
  await selectIds([]); await frame(5, 0.08);
  await start("EXPORT");
  await clickOn(page, btn("File: click to show its tools"), { label: "File", after: 700 });
  await clickOn(page, btn("Export"), { label: "Export", after: 3000 });
  await shot("export");
  await finish({ drift: false });
  await page.keyboard.press("Escape");
};

async function punchAll() {
  const m = await byName("Moons"); const P = (d) => lay.call("layerling_punch", { punchId: m, targetId: (async () => 0) && undefined, direction: d });
  const go = async (d) => lay.call("layerling_punch", { punchId: m, targetId: await shadeId(), direction: d, timeoutMs: 90000 });
  await go("y"); await upd({ id: m, rotation: 90, x: 70, z: 0.0001 }); await go("x");
  const sh = await shadeId(); await upd({ id: sh, rotation: 67.5 }); await go("x");
  await upd({ id: m, rotation: 0.0001, x: 0.0001, z: 70 }); await go("y"); await upd({ id: m, hidden: true });
}
// ---------- run ----------
const ORDER = Object.keys(P);
const want = process.argv.slice(2).length ? process.argv.slice(2) : ORDER;
// state a scene needs when it is recorded without the scene before it
const NEED = { LOFT2: async () => { await mk({ kind: "loft", name: "Foot", color: BASEC }); }, LOFT3: sFoot, SEAT1: sFoot, SEAT2: async () => { await sFoot(); await mk({ kind: "polygon", name: "Ledge", sides: 8, width: 82, depth: 82, height: 6, elevation: 24, color: BASEC }); }, SEAT3: sSeat, CUT1: sSeat, CUT2: sGrouped, CUT3: sGrouped, CUT4: sPocket,
  HULL1: sPocket, HULL2: sDrop, HULL3: sChanHoles, HULL4: sChannel, TURN1: sBase, TURN2: sTurned, SHADE1: sTurned,
  SHADE2: async () => { await sTurned(); await mk({ ...SHADE, loftWall: 0, x: 120, elevation: 0, rotation: 0.0001 }); },
  SHADE3: async () => { await sTurned(); await mk({ ...SHADE, x: 120, elevation: 0, rotation: 0.0001 }); },
  MOON1: sShade, MOON3: sShade,
  MOON5: async () => { await sShade(); const t = await mk({ kind: "cylinder", name: "Disc", width: 12, depth: 12, height: 4, sides: 64, rotationX: 90, x: 0.0001, z: -12, elevation: 14, color: STARC }); const b = await holeMk({ kind: "cylinder", name: "Bite", width: 21.6, depth: 21.6, height: 6, sides: 96, rotationX: 90, x: BD * Math.cos(TILT), z: -12, elevation: 20 + BD * Math.sin(TILT) - 3 }); await lay.call("layerling_group_objects", { ids: [t, b], name: "My moon" }); await upd({ id: await lastId(), name: "My moon", color: STARC }); await mk({ ...WALL, name: "Test wall 4", x: 0.0001, z: 0.0001 }); },
  PUNCH1: sMoons, PUNCH2: async () => { await sMoons(); await lay.call("layerling_punch", { punchId: await byName("Moons"), targetId: await shadeId(), direction: "y", timeoutMs: 60000 }); },
  PUNCH3: async () => { await NEED.PUNCH2(); }, PUNCH4: async () => { await sMoons(); await punchAll(); await upd({ id: await byName("Moons"), hidden: false }); },
  LIM2: async () => { await mk({ ...HEX, x: -110 }); await mk({ ...ROUND, x: 0.0001 }); await mk({ ...TWIST, x: 110 }); await frame(5, 0.05); },
  LIM3: async () => { await NEED.LIM2(); await mk({ kind: "cylinder", name: "Test cutter", width: 8, depth: 8, height: 4, rotationX: 90, z: 70, elevation: 70, color: STARC }); }, LIM5: sShade };
const PREV = Object.fromEntries(ORDER.map((n, i) => [n, ORDER[i - 1]]));
try {
  let prev = null;
  if (want[0] === "LOFT1") await reset();
  for (const name of want) {
    if (!S[name]) { console.log("no scene", name); continue; }
    if (PREV[name] !== prev && NEED[name]) { await reset(); await NEED[name](); await sleep(1200); await frame(name.startsWith("S") || name.startsWith("P") || name.startsWith("M") || name.startsWith("L") && name !== "LOFT2" && name !== "LOFT3" ? 4 : 2); await status(false); }
    console.log("SCENE", name); await S[name](); prev = name;
  }
} catch (e) { console.error("FAILED in", cur, e); await shot("error"); }
await browser.close(); lay.close();
