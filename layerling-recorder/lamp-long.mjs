// Footage for "Make a Star Lamp in Free Browser CAD" (star lamp Long, 16:9). One clip per voice paragraph that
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
  HULL1: "HULL THE CABLE SLIT 1", HULL2: "HULL THE CABLE SLIT 2", HULL3: "HULL THE CABLE SLIT 3", HULL4: "HULL THE CABLE SLIT 4",
  TURN1: "TURN THE BASE 1", TURN2: "TURN THE BASE 2",
  SHADE1: "LOFT THE SHADE 1", SHADE2: "LOFT THE SHADE 2", SHADE3: "LOFT THE SHADE 3",
  STARS1: "STARS WITH PATTERN 1", STARS2: "STARS WITH PATTERN 2",
  PUNCH1: "PUNCH 1", PUNCH2: "PUNCH 2", PUNCH3: "PUNCH 3", PUNCH4: "PUNCH 4",
  LIM1: "WHERE LOFT HIT ITS LIMITS 1", LIM2: "WHERE LOFT HIT ITS LIMITS 2", LIM3: "WHERE LOFT HIT ITS LIMITS 3", LIM4: "WHERE LOFT HIT ITS LIMITS 4", LIM5: "WHERE LOFT HIT ITS LIMITS 5",
  EXPORT: "PRINTING 1",
};
const BASEC = "#475569", LIGHTC = "#cbd5e1", SHADEC = "#f8fafc", STARC = "#facc15", HOLEC = "#94a3b8";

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
  await clickAt(page, 297, 47, { label: "Shapes", hold: 400, after: 900 });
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
async function sHoles() { await sPocket(); await mk({ kind: "cylinder", name: "Slit hole 1", width: 5, depth: 5, height: 40, elevation: -1, x: 0.0001, z: -28.5, hole: true }); await mk({ kind: "cylinder", name: "Slit hole 2", width: 5, depth: 5, height: 40, elevation: -1, x: 0.0001, z: -62, hole: true }); }
async function sSlit() { await sHoles(); await lay.call("layerling_hull_objects", { ids: [await byName("Slit hole 1"), await byName("Slit hole 2")] }); const h = await lastId(); await lay.call("layerling_group_objects", { ids: [await baseId(), h], name: "Base" }); await nameBase(); }
async function sTurned() { await sSlit(); await upd({ id: await baseId(), rotation: 22.5 }); }
async function sShade() { await sTurned(); await mk(SHADE); }
async function sStars() {
  await sShade();
  const ids = [];
  for (let i = 0; i < 8; i++) ids.push(await mk({ kind: "star", name: "Star", width: 8, depth: 8, height: 4, starPoints: 5, starInnerSize: 3.8, rotationX: 270, x: -7, z: 70, elevation: 45 + 15 * i, color: STARC }));
  for (let i = 0; i < 8; i++) ids.push(await mk({ kind: "star", name: "Star", width: 8, depth: 8, height: 4, starPoints: 5, starInnerSize: 3.8, rotationX: 270, x: 7, z: 70, elevation: 52.5 + 15 * i, color: STARC }));
  await lay.call("layerling_group_objects", { ids, name: "Stars" }); await upd({ id: await lastId(), name: "Stars", color: STARC });
}
async function baseId() { return (await objs()).find((o) => o.name === "Base" || (o.kind === "mesh" && o.dimensions.width > 100) || (o.groupedCount && o.dimensions.width > 100))?.id; }
async function nameBase() { const id = (await objs()).find((o) => o.name !== "Light" && o.dimensions.width > 100)?.id; if (id) await upd({ id, name: "Base", color: BASEC }); return id; }
async function shadeId() { return (await objs()).find((o) => o.dimensions.height >= 139 && o.name !== "Stars")?.id; }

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
S.HULL1 = async () => {
  await selectIds([]); await inspector(false); await cursor(false);
  await frame(2, 0.12);
  await start("HULL1");
  await orbit(page, { from: { x: W * 0.3, y: H * 0.8 }, dx: W * 0.28, dy: 0, ms: 5000 });
  await cap("The button box won't fit through a hole", 3000);
  await shot("hull1");
  await finish();
  await inspector(true); await cursor(true);
};
S.HULL2 = async () => {
  await frame(2, 0.12);
  await start("HULL2");
  const a = await place("Cylinder", { x: W * 0.62, y: H * 0.75 });
  await upd({ id: a, name: "Slit hole 1", width: 5, depth: 5, height: 40, elevation: -1, x: 0.0001, z: -28.5, hole: true }); await selectIds([a]);
  await cap("Hole, 5 mm, at the back edge of the pocket", 2200);
  await clickOn(page, btn("Duplicate"), { label: "Duplicate", after: 800 });
  const b = await lastId();
  await upd({ id: b, name: "Slit hole 2", z: -62, x: 0.0001 }); await selectIds([b]);
  await cap("A second one just outside the base", 2000);
  await shot("hull2");
  await finish();
};
S.HULL3 = async () => {
  await selectIds([await byName("Slit hole 1"), await byName("Slit hole 2")]);
  await start("HULL3");
  await clickOn(page, btn("Hull"), { label: "Hull", after: 1800 });
  await cap("A slot with round ends, still a hole", 2500);
  await shot("hull3");
  await finish();
};
S.HULL4 = async () => {
  await start("HULL4");
  const h = (await objs()).find((o) => o.hole)?.id;
  await selectIds([await baseId(), h]);
  await clickOn(page, btn("Group"), { label: "Group", after: 1500 });
  await nameBase(); await selectIds([]);
  await inspector(false); await cursor(false);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.6 }, dx: W * 0.3, dy: H * 0.1, ms: 4000 });
  await cap("Pocket to the back, top to bottom", 2500);
  await shot("hull4");
  await finish();
  await inspector(true); await cursor(true);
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
S.STARS1 = async () => {
  await frame(5);
  await start("STARS1");
  const id = await place("Star", { x: W * 0.3, y: H * 0.78 });
  await upd({ id, name: "Star", color: STARC }); await selectIds([id]);
  await field("Points", 5, "5 points");
  await field("Outer dimension", 8, "Outer 8 mm");
  await field("Inner dimension", 3.8, "Inner about 4: sharp points");
  await upd({ id, width: 8, depth: 8, starInnerSize: 3.8 });
  await upd({ id, rotationX: 270, x: -7, z: 70, elevation: 45, height: 4 }); await sleep(600);
  await cap("Stand it up, out in front", 1800);
  await shot("stars1");
  await finish();
};
S.STARS2 = async () => {
  const star = await byName("Star"); await selectIds([star]);
  await start("STARS2");
  await clickOn(page, btn("Pattern"), { label: "Pattern", after: 1000 });
  const pn = panel("A row, grid or circle of copies");
  await type(after(pn, "Count (with original)", "input"), 8, "8 stars");
  await type(after(pn, "Spacing X", "input"), 0, "");
  await type(after(pn, "Spacing Y", "input"), 0, "");
  await type(after(pn, "Spacing Z (height)", "input"), 15, "15 mm apart, going up");
  await clickOn(page, pn.getByRole("button", { name: "Create", exact: true }).first(), { label: "Create", after: 1500 });
  const T = Date.now(); console.log("AFTER PATTERN", JSON.stringify((await objs()).map((o) => [o.name, o.kind, o.groupedCount, Math.round(o.dimensions.width), Math.round(o.dimensions.height), o.position])));
  // whatever Pattern made (a group or 8 stars), copy the column 14 across and 7.5 up
  let col = (await objs()).filter((o) => o.kind === "star" || (o.groupedCount && o.dimensions.width < 12));
  await selectIds(col.map((o) => o.id));
  await clickOn(page, btn("Duplicate"), { label: "Copy the column", after: 700 });
  const all = await objs(); const copies = all.filter((o) => !col.find((c) => c.id === o.id) && (o.kind === "star" || (o.groupedCount && o.dimensions.width < 12)));
  for (const c of copies) await upd({ id: c.id, x: c.position.x + 14, elevation: c.position.elevation + 7.5 });
  console.log("copies", copies.length, (Date.now() - T) / 1000); await cap("14 mm across, 7.5 up: a zigzag", 1500);
  const stars = (await objs()).filter((o) => o.kind === "star" || (o.groupedCount && o.dimensions.width < 30 && o.name !== "Base"));
  await selectIds(stars.map((o) => o.id));
  await clickOn(page, btn("Group"), { label: "Group: 16 stars", after: 1200 });
  await upd({ id: await lastId(), name: "Stars", color: STARC });
  await shot("stars2");
  await finish();
};
S.PUNCH1 = async () => {
  await frame(5);
  await selectIds([await byName("Stars"), await shadeId()]);
  await start("PUNCH1");
  await clickOn(page, btn("Punch"), { label: "Punch", after: 1000 });
  const pn = panel("Punch an outline through a body");
  await point(pn.getByText(/^Punch \(stays\)/).first(), "The stars stay", 1600);
  await clickOn(page, pn.locator("button").filter({ hasText: /^\s*Y\s*$/ }).first(), { label: "Y: front to back", after: 600 });
  await clickOn(page, lastBtn("Punch"), { label: "Punch", after: 2500 });
  await shot("punch1");
  await finish();
};
S.PUNCH2 = async () => {
  await selectIds([]); await cursor(false); await inspector(false);
  await start("PUNCH2");
  await orbit(page, { from: { x: W * 0.2, y: H * 0.7 }, dx: W * 0.5, dy: 0, ms: 3500 });
  await cap("The back face got stars too", 2000);
  await shot("punch2");
  await finish();
  await cursor(true); await inspector(true);
};
S.PUNCH3 = async () => {
  await frame(5);
  const stars = await byName("Stars");
  await start("PUNCH3");
  await upd({ id: stars, rotation: 90, x: 70, z: 0.0001 }); await sleep(700);
  await selectIds([stars, await shadeId()]);
  await clickOn(page, btn("Punch"), { label: "Turn the stars, Punch", after: 800 });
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
  const stars = await byName("Stars");
  await start("PUNCH4");
  await selectIds([stars]);
  await clickOn(page, btn("Hide selected"), { label: "Hide the stars", hold: 400, after: 800 });
  await selectIds([]);
  await status(true);
  await clickOn(page, btn("Print check"), { label: "Print check", after: 2500 });
  const pc = panel("What would go wrong when printing");
  const ok = pc.getByText(/Every mesh is closed/).first();
  if (await ok.count()) await point(ok, "No broken surfaces", 1800);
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
  const t = await byName(targetName), s = await byName("Test star");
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
  if (!(await byName("Test star"))) await mk({ kind: "star", name: "Test star", width: 8, depth: 8, height: 4, rotationX: 270, z: 70, elevation: 70, color: STARC });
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
  await reset(); await sStars(); await upd({ id: await byName("Light"), hidden: true }).catch(() => {});
  await lay.call("layerling_punch", { punchId: await byName("Stars"), targetId: await shadeId(), direction: "y", timeoutMs: 60000 });
  await upd({ id: await byName("Stars"), hidden: true });
  await selectIds([]); await frame(5, 0.08);
  await start("EXPORT");
  await clickOn(page, btn("File: click to show its tools"), { label: "File", after: 700 });
  await clickOn(page, btn("Export"), { label: "Export", after: 3000 });
  await shot("export");
  await finish({ drift: false });
  await page.keyboard.press("Escape");
};

// ---------- run ----------
const ORDER = Object.keys(P);
const want = process.argv.slice(2).length ? process.argv.slice(2) : ORDER;
// state a scene needs when it is recorded without the scene before it
const NEED = { LOFT2: async () => { const id = await mk({ kind: "loft", name: "Foot", color: BASEC }); }, LOFT3: sFoot, SEAT1: sFoot, SEAT2: async () => { await sFoot(); await mk({ kind: "polygon", name: "Ledge", sides: 8, width: 82, depth: 82, height: 6, elevation: 24, color: BASEC }); }, SEAT3: sSeat, CUT1: sSeat, CUT2: sGrouped, CUT3: sGrouped, CUT4: sPocket, HULL1: sPocket, HULL2: sPocket, HULL3: sHoles, HULL4: async () => { await sHoles(); await lay.call("layerling_hull_objects", { ids: [await byName("Slit hole 1"), await byName("Slit hole 2")] }); }, TURN1: sSlit, TURN2: sTurned, SHADE1: sTurned, SHADE2: async () => { await sTurned(); await mk({ ...SHADE, wall: undefined, loftWall: 0, x: 120, elevation: 0, rotation: 0.0001 }); }, SHADE3: async () => { await sTurned(); await mk({ ...SHADE, x: 120, elevation: 0, rotation: 0.0001 }); }, STARS1: sShade, STARS2: async () => { await sShade(); await mk({ kind: "star", name: "Star", width: 8, depth: 8, height: 4, starPoints: 5, starInnerSize: 3.8, rotationX: 270, x: -7, z: 70, elevation: 45, color: STARC }); }, PUNCH1: sStars, PUNCH2: async () => { await sStars(); await lay.call("layerling_punch", { punchId: await byName("Stars"), targetId: await shadeId(), direction: "y", timeoutMs: 60000 }); }, PUNCH3: async () => { await NEED.PUNCH2(); }, PUNCH4: async () => { await NEED.PUNCH2(); }, LIM2: async () => { await mk({ ...HEX, x: -110 }); await mk({ ...ROUND, x: 0.0001 }); await mk({ ...TWIST, x: 110 }); await frame(5, 0.05); }, LIM3: async () => { await NEED.LIM2(); await mk({ kind: "star", name: "Test star", width: 8, depth: 8, height: 4, rotationX: 270, z: 70, elevation: 70, color: STARC }); }, LIM5: sShade };
const PREV = Object.fromEntries(ORDER.map((n, i) => [n, ORDER[i - 1]]));
try {
  let prev = null;
  if (want[0] === "LOFT1") await reset();
  for (const name of want) {
    if (!S[name]) { console.log("no scene", name); continue; }
    if (PREV[name] !== prev && NEED[name]) { await reset(); await NEED[name](); await sleep(1200); await frame(name.startsWith("S") || name.startsWith("P") || name.startsWith("L") && name !== "LOFT2" && name !== "LOFT3" ? 4 : 2); await status(false); }
    console.log("SCENE", name); await S[name](); prev = name;
  }
} catch (e) { console.error("FAILED in", cur, e); await shot("error"); }
await browser.close(); lay.close();
