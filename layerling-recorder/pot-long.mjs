// Footage for "Does a 3D Printed Saucer Hold Water?" (plant pot Long, 16:9). One clip per voice paragraph that
// shows Layerling; real Layerling buttons + fake cursor. Usage: node pot-long.mjs [SCENE ...] (no names = all).
// Clips go to video-scripts/plant-pot-drainage/footage/<SCENE>.mjs; each runs at least as long as its paragraph.
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/plant-pot-drainage";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/pot-shots";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;

// paragraph slots from the voiceover (make by the paras step in the session; name -> seconds)
const pj = JSON.parse(fs.readFileSync(path.join(PROJ, "plant-pot-drainage-voiceover.paras.json"), "utf8"));
const SLOT = {};
pj.paras.forEach(([n, s], i) => { SLOT[n] = (pj.paras[i + 1]?.[1] ?? pj.end + 1) - s; });
const P = {
  BUILD1: "BUILDING THE POT IN LAYERLING 1", BUILD2: "BUILDING THE POT IN LAYERLING 2", BUILD3: "BUILDING THE POT IN LAYERLING 3", BUILD4: "BUILDING THE POT IN LAYERLING 4",
  DRAIN1: "DRAINAGE DONE RIGHT 1", DRAIN2: "DRAINAGE DONE RIGHT 2", DRAIN3: "DRAINAGE DONE RIGHT 3", DRAIN4: "DRAINAGE DONE RIGHT 4",
  REHOOK: "RE-HOOK 1",
  SAUCER1: "THE SAUCER 1", SAUCER2: "THE SAUCER 2", SAUCER3: "THE SAUCER 3", SAUCER4: "THE SAUCER 4",
  HIDDEN: "BONUS: HIDDEN SAUCER AND SELF-WATERING 2", SELFWATER: "BONUS: HIDDEN SAUCER AND SELF-WATERING 3",
};
const GREEN = "#16a34a", CLAY = "#c2410c";

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
const after = (t, what) => insp().locator(`xpath=.//*[normalize-space(text())="${t}"]/following::${what}[1]`).first();
const input = (t) => after(t, "input");
const select = (t) => after(t, "select");
const toggle = (t) => page.getByRole("switch", { name: t }).filter({ visible: true }).first();
const heading = (t) => insp().getByText(t, { exact: true }).first();
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const fc = (fn, arg) => page.evaluate(fn, arg);
const upd = (a) => lay.call("layerling_update_object", a);
const cursor = (on) => page.evaluate((on) => { document.getElementById("fc-cursor").style.display = on ? "" : "none"; }, on);
const selectIds = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(350); };
const home = async () => { await btn("Home view").click().catch(() => {}); await sleep(900); };
const zoom = (x, y, ticks, ms = 1600) => zoomAt(page, x, y, { ticks, ms, cursor: false });
const section = (opts) => lay.call("layerling_set_section_view", opts ? { enabled: true, showPlane: false, cutFace: "hatch", ...opts } : { enabled: false });
const status = (on) => fc((on) => window.__fc.quiet(!on), on);
await page.addStyleTag({ content: `.transform-overlay{display:none!important} body.fc-noinsp aside.shape-inspector{visibility:hidden!important}` });
const inspector = (on) => page.evaluate((on) => document.body.classList.toggle("fc-noinsp", !on), on);
const POT = { profile: "trichter", body: "hohl", wall: 2, bottom: 2.4, drainHoles: 5, drainDiameter: 6, floorSlope: 3, footHeight: 0 };

/** Scroll the inspector smoothly so an element sits in its middle. */
async function reveal(loc) { await loc.evaluate((el) => el.scrollIntoView({ behavior: "smooth", block: "center" })); await sleep(900); }
/** Open an inspector section (heading click) if it is collapsed. */
async function openSection(t) {
  const h = heading(t); await reveal(h);
  const open = await h.evaluate((el) => { const s = el.closest("section,details,div"); return !!s && s.innerText.split("\n").length > 2; }).catch(() => false);
  if (!open) { await clickOn(page, h, { after: 700 }); }
}
async function pick(t, value, label) { const s = select(t); await reveal(s); await clickOn(page, s, { label, hold: 600, after: 100, keepRing: true }); await s.selectOption(value); await sleep(1400); await fc(() => { window.__fc.ring(null); window.__fc.label(null); }); }
async function type(t, v, label) { const i = input(t); await reveal(i); await typeInto(page, i, v, { label, after: 1200 }); }
async function point(loc, label, hold = 2200) { await reveal(loc); await pointAt(page, loc, { label, hold }); }

async function reset() {
  await section(null).catch(() => {});
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(120); }
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc.quiet(true); window.__fc.ring(null); window.__fc.label(null); }); await cursor(true); await inspector(true);
  await sleep(400);
}
/** The finished pot (as built in the BUILD scenes), selected, for scenes recorded on their own. */
async function pot(extra = {}) {
  await lay.call("layerling_create_shape", { kind: "vase", name: "Pot", width: 100, depth: 100, height: 90, color: CLAY, vase: { ...POT, ...extra } });
  const id = (await objs()).at(-1).id; await sleep(1500); return id;
}
const potId = async () => (await objs()).find((o) => o.name === "Pot" || o.kind === "vase")?.id;
/** Camera on the pot: Home view, zoom out with the button (out clicks), then tilt to look down a little. */
async function frame(out = 2, tilt = 0.08) {
  await home(); await cursor(false);
  for (let i = 0; i < out; i++) { await btn("Zoom out").click(); await sleep(350); }
  if (tilt) await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: 0, dy: H * tilt, ms: 400 });
  await cursor(true);
}

// ---------- recording ----------
let rec = null, t0 = 0, cur = "";
async function start(name) { cur = name; rec = await startRecording(page, path.join(OUT, "frames", name)); t0 = Date.now(); await sleep(400); }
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
  console.log(`CLIP ${cur.padEnd(10)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
}

// ---------- scenes ----------
const S = {};

S.BUILD1 = async () => {
  await home(); await cursor(true);
  await start("BUILD1");
  await sleep(600);
  await clickAt(page, 297, 47, { label: "Shapes", hold: 600, after: 1200 });
  await shot("b1-library");
  const v = page.getByRole("button", { name: /^Vase/ }).filter({ visible: true }).first();
  await clickOn(page, v, { label: "Vase", after: 600 });
  await clickAt(page, W * 0.42, H * 0.62, { label: "Click to place", after: 1500 });
  const id = (await objs()).at(-1).id; await upd({ id, name: "Pot", color: CLAY });
  await status(false);
  await frame(3);
  await selectIds([id]);
  await shot("b1-placed");
  await finish();
};

S.BUILD2 = async () => {
  const id = await potId(); await selectIds([id]); await cursor(true);
  await start("BUILD2");
  await openSection("Form and pattern");
  await pick("Body form", "trichter", "Body form: Funnel");
  await shot("b2-funnel");
  await finish();
};

S.BUILD3 = async () => {
  await start("BUILD3");
  await type("Diameter", 100, "100 mm across (about 4 in)");
  await type("Height", 90, "90 mm tall");
  await frame();
  const id = await potId(); await selectIds([id]);
  await shot("b3-size");
  await finish();
};

S.BUILD4 = async () => {
  await start("BUILD4");
  const hint = insp().getByText(/For the slicer's vase mode/).first();
  await point(select("Build"), "Build: Solid is for vase mode", 2500);
  await point(hint, "One wall in a spiral", 2500);
  await pick("Build", "hohl", "Build: Hollow with wall");
  await type("Wall", 2, "Wall 2 mm");
  await type("Bottom", 2.4, "Bottom 2.4 mm");
  await inspector(false); await cursor(false);
  await section({ axis: "x", center: true, flipped: true });
  await sleep(2500);
  await shot("b4-section");
  await finish();
  await section(null); await inspector(true); await cursor(true);
};

S.DRAIN1 = async () => {
  const id = await potId(); await selectIds([id]); await cursor(true);
  await start("DRAIN1");
  await openSection("Bottom and wall");
  await type("Drain holes", 5, "Drain holes: 5");
  await type("Hole diameter", 6, "6 mm (about ¼ in)");
  // look down into the pot to see the holes
  await cursor(false);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.5 }, dx: 0, dy: H * 0.32, ms: 2500 });
  await btn("Zoom in").click(); await sleep(600);
  await shot("d1-holes");
  await finish();
  await frame();
};

S.DRAIN2 = async () => {
  const id = await potId(); await selectIds([id]); await cursor(true);
  await openSection("Bottom and wall");
  await start("DRAIN2");
  await type("Slope to the hole", 3, "Slope to the hole: 3 mm");
  await openSection("Print");
  const note = insp().getByText(/Slope limited to/).first();
  await point(note, "Layerling limits it to 1.2 mm", 4000);
  await shot("d2-limit");
  await inspector(false); await cursor(false);
  await section({ axis: "x", center: true, flipped: true });
  await btn("Zoom in").click(); await sleep(600);
  await shot("d2-section");
  await finish();
  await section(null); await inspector(true); await cursor(true);
};

async function printCheck(label) {
  await status(true);
  await clickOn(page, btn("Print check"), { label, after: 3500 });
}
async function closeCheck() { for (const n of ["Close", "Close print check"]) { const b = page.getByRole("button", { name: n, exact: true }).filter({ visible: true }); if (await b.count()) { await b.first().click().catch(() => {}); break; } } await status(false); }

S.DRAIN3 = async () => {
  const id = await potId(); await selectIds([id]); await frame(3); await cursor(true);
  await start("DRAIN3");
  await openSection("Bottom and wall");
  await type("Hollow foot", 4, "Hollow foot: 4 mm");
  await printCheck("Print check");
  const ov = page.getByText("Overhangs", { exact: true }).filter({ visible: true }).first();
  if (await ov.count()) await pointAt(page, ov, { label: "Overhang: the floor hangs over air", hold: 4000 });
  await shot("d3-check");
  await finish();
};

S.DRAIN4 = async () => {
  await start("DRAIN4");
  await closeCheck();
  const id = await potId(); await selectIds([id]);
  await type("Hollow foot", 0, "Hollow foot: 0");
  await printCheck("Check again");
  const ok = page.getByText(/Nothing found/).filter({ visible: true }).first();
  if (await ok.count()) await pointAt(page, ok, { label: "No warnings", hold: 3000 });
  await shot("d4-clean");
  await finish();
  await closeCheck();
};

S.REHOOK = async () => {
  await selectIds([]); await inspector(false); await cursor(false); await frame();
  await start("REHOOK");
  await orbit(page, { from: { x: W * 0.3, y: H * 0.85 }, dx: W * 0.2, dy: H * 0.04, ms: 6000 });
  await finish();
  await inspector(true);
};

S.SAUCER1 = async () => {
  const id = await potId(); await selectIds([id]); await frame(); await cursor(true);
  await start("SAUCER1");
  await openSection("Accessories");
  await pick("Saucer", "schale", "Saucer: Bowl");
  await point(input("Saucer height"), "Height", 1300);
  await point(input("Saucer wall"), "Wall", 1300);
  await point(input("Gap to the pot"), "Gap to the pot", 1800);
  await clickOn(page, insp().getByRole("button", { name: "Lay out accessories" }).first(), { label: "Lay out accessories", after: 1500 });
  await selectIds([]); await frame(3); await selectIds([id]);
  await shot("s1-saucer");
  await finish();
};

S.SAUCER2 = async () => {
  await selectIds([]); await inspector(false); await cursor(false); await frame(3, 0.22);
  await start("SAUCER2");
  await orbit(page, { from: { x: W * 0.3, y: H * 0.85 }, dx: W * 0.18, dy: 0, ms: 9000 });
  await shot("s2-ribs");
  await finish();
};

S.SAUCER3 = async () => {
  const id = await potId(); await frame(3); await selectIds([id]); await inspector(true); await cursor(true);
  await start("SAUCER3");
  await openSection("Accessories");
  await status(true);
  await clickOn(page, insp().getByRole("button", { name: "Lay out accessories" }).first(), { label: "Lay out accessories", after: 1200 });
  const st = page.locator(".editor-status").filter({ visible: true }).first();
  if (await st.count()) await pointAt(page, st, { label: "A part of its own, ready to print", hold: 4500 });
  await shot("s3-status");
  await status(false);
  await finish();
};

S.SAUCER4 = async () => {
  const id = await potId(); await selectIds([id]); await cursor(true);
  await start("SAUCER4");
  await openSection("Bottom and wall");
  const t = toggle("Must hold water"); await reveal(t);
  await clickOn(page, t, { label: "Must hold water", after: 1500 });
  await openSection("Print");
  const warn = insp().getByText(/contradict/).first();
  if (await warn.count()) await point(warn, "Clashes with drain holes", 3500);
  await shot("s4-conflict");
  await reveal(t); await clickOn(page, t, { label: "Off again", after: 800 });
  await finish();
};

S.HIDDEN = async () => {
  await reset(); const id = await pot({ saucerMode: "versteckt", footHeight: 15 }); await selectIds([id]); await frame();
  await start("HIDDEN");
  await openSection("Accessories");
  await point(select("Saucer"), "Saucer: Hidden in the foot", 2500);
  await openSection("Bottom and wall");
  await point(input("Hollow foot"), "Hollow foot: 15 mm", 2500);
  await openSection("Accessories");
  await clickOn(page, insp().getByRole("button", { name: "Lay out accessories" }).first(), { label: "Lay out accessories", after: 2000 });
  await selectIds([]); await inspector(false); await cursor(false);
  await btn("Bottom view").evaluate((el) => el.click()); await sleep(1500);
  await btn("Zoom out").click(); await sleep(600);
  await shot("h-section");
  await finish();
  await inspector(true); await cursor(true);
};

S.SELFWATER = async () => {
  await reset(); const id = await pot({ drainHoles: 0, floorSlope: 0, saucerMode: "keine", insertMode: "bewaesserung" }); await selectIds([id]); await frame();
  await start("SELFWATER");
  await openSection("Accessories");
  await point(select("Insert"), "Insert: Self-watering", 2800);
  await clickOn(page, insp().getByRole("button", { name: "Lay out accessories" }).first(), { label: "Lay out accessories", after: 2000 });
  await selectIds([]); await inspector(false); await cursor(false);
  await frame(3, 0.15);
  await shot("w-section");
  await finish();
  await inspector(true); await cursor(true);
};

// ---------- run ----------
const ORDER = ["BUILD1", "BUILD2", "BUILD3", "BUILD4", "DRAIN1", "DRAIN2", "DRAIN3", "DRAIN4", "REHOOK", "SAUCER1", "SAUCER2", "SAUCER3", "SAUCER4", "HIDDEN", "SELFWATER"];
const want = process.argv.slice(2).length ? process.argv.slice(2) : ORDER;
// scenes that continue the previous scene's state; a chained scene recorded alone gets the finished pot instead
const CHAIN = { BUILD2: "BUILD1", BUILD3: "BUILD2", BUILD4: "BUILD3", DRAIN1: "BUILD4", DRAIN2: "DRAIN1", DRAIN3: "DRAIN2", DRAIN4: "DRAIN3", REHOOK: "DRAIN4", SAUCER1: "REHOOK", SAUCER2: "SAUCER1", SAUCER3: "SAUCER2", SAUCER4: "SAUCER3" };
const STATE = { BUILD2: { profile: "flasche", body: "voll", drainHoles: 0, floorSlope: 0, w: 90, h: 180 }, BUILD3: { body: "voll", drainHoles: 0, floorSlope: 0, w: 90, h: 180 }, BUILD4: { body: "voll", drainHoles: 0, floorSlope: 0 }, DRAIN1: { drainHoles: 0, floorSlope: 0 }, DRAIN2: { floorSlope: 0 }, DRAIN3: {}, DRAIN4: { footHeight: 4 }, SAUCER1: {}, SAUCER2: { saucerMode: "schale" }, SAUCER3: { saucerMode: "schale" }, SAUCER4: { saucerMode: "schale" } };
try {
  let prev = null;
  for (const name of want) {
    if (!S[name]) { console.log("no scene", name); continue; }
    if (CHAIN[name] && CHAIN[name] !== prev) {
      await reset(); const st = { ...(STATE[name] || {}) }; const w = st.w ?? 100, h = st.h ?? 90; delete st.w; delete st.h;
      await lay.call("layerling_create_shape", { kind: "vase", name: "Pot", width: w, depth: w, height: h, color: CLAY, vase: { ...POT, ...st } });
      if (["SAUCER2", "SAUCER3", "SAUCER4"].includes(name)) await upd({ id: (await objs()).at(-1).id, vaseParts: true });
      await sleep(1500); await frame(w > 95 ? 2 : 3); await status(false);
    } else if (!CHAIN[name] && name !== "HIDDEN" && name !== "SELFWATER") await reset();
    console.log("SCENE", name); await S[name](); prev = name;
  }
} catch (e) { console.error("FAILED in", cur, e); await shot("error"); }
await browser.close(); lay.close();
