// Footage for "Print-in-Place: How Hinges Print Already Moving" (Long, 16:9). One clip per Layerling section,
// real Layerling buttons + fake cursor. Usage: node pip-long.mjs [SCENE ...]  (no names = all Layerling scenes).
// Clips go to video-scripts/print-in-place-hinges/footage/. Each runs at least as long as its voice section.
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/print-in-place-hinges";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/efbb693d-78ff-484c-84f9-665a7812ee52/scratchpad/pip";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;

const sj = JSON.parse(fs.readFileSync(path.join(PROJ, "print-in-place-hinges-voiceover.sections.json"), "utf8"));
const SLOT = {};
sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.end + 1) - s; });

const FISH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 70" width="160mm" height="70mm">
<path d="M 4 35 C 20 8, 62 2, 98 18 L 132 4 C 126 22, 126 48, 132 66 L 98 52 C 62 68, 20 62, 4 35 Z" fill="#000"/></svg>`;
const ORANGE = "#f97316", BLUE = "#3b82f6", TEAL = "#14b8a6";

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const radio = (name) => page.getByRole("radio", { name, exact: true }).filter({ visible: true }).first();
const lbl = (t) => page.locator("label", { hasText: t }).filter({ visible: true }).first();
const panel = () => page.locator(".flexi-panel").filter({ visible: true }).first();
const field = (t) => panel().locator("label, .edge-modifier-field", { hasText: t }).first();
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const fc = (fn, arg) => page.evaluate(fn, arg);
const upd = (a) => lay.call("layerling_update_object", a);
const cursor = (on) => page.evaluate((on) => { document.getElementById("fc-cursor").style.display = on ? "" : "none"; }, on);
const select = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(350); };
const home = async () => { await btn("Home view").click().catch(() => {}); await sleep(900); };
const zoom = (x, y, ticks, ms = 1600) => zoomAt(page, x, y, { ticks, ms, cursor: false });
const section = (opts) => lay.call("layerling_set_section_view", opts ? { enabled: true, showPlane: false, cutFace: "hatch", ...opts } : { enabled: false });
const status = (on) => fc((on) => window.__fc.quiet(!on), on);
await page.addStyleTag({ content: `.transform-overlay{display:none!important} body.fc-noinsp aside.shape-inspector{visibility:hidden!important}` });
const inspector = (on) => page.evaluate((on) => document.body.classList.toggle("fc-noinsp", !on), on);

async function reset() {
  await section(null).catch(() => {});
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(120); }
  for (const n of ["Close flexi joints", "Cancel", "Close"]) { const b = page.getByRole("button", { name: n, exact: true }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); }
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc.quiet(true); window.__fc.ring(null); window.__fc.label(null); }); await cursor(true); await inspector(false);
  await sleep(400);
}
async function fish({ x = 0, z = 0, color = ORANGE } = {}) {
  const r = await lay.call("layerling_import_file", { fileName: "fish.svg", text: FISH_SVG });
  const id = r.imported[0].id;
  await upd({ id, height: 8, color, name: "Fish", x, z });
  await sleep(1200);
  return id;
}
async function strip({ name = "Tag", x = 0, z = 0, w = 110, d = 22, h = 6, color = BLUE } = {}) {
  await lay.call("layerling_create_shape", { kind: "slot", name, width: w, depth: d, height: h, x, z, color });
  await sleep(800);
  return (await objs()).at(-1).id;
}
/** Look at the whole plate from a little closer than Home. */
async function frame(ticks = 4, tilt = 0.06) { await select([]); await home(); if (tilt) { await cursor(false); await orbit(page, { from: { x: W * 0.5, y: H * 0.6 }, dx: 0, dy: H * tilt, ms: 400 }); await cursor(true); } if (ticks) await zoom(W * 0.45, H * 0.55, ticks, 700); }

// ---------- recording ----------
let rec = null, t0 = 0, cur = "";
async function start(name) { cur = name; rec = await startRecording(page, path.join(OUT, "frames", name)); t0 = Date.now(); await sleep(400); }
async function finish(target = SLOT[cur], { drift = true } = {}) {
  await fc(() => { window.__fc.ring(null); window.__fc.label(null); });
  let dir = 1;
  while ((Date.now() - t0) / 1000 < target + 0.3) {
    const left = target + 0.3 - (Date.now() - t0) / 1000;
    if (drift && left > 1.2) { const ms = Math.min(3500, left * 1000); await orbit(page, { from: { x: W * 0.62, y: H * 0.86 }, dx: dir * W * 0.035 * (ms / 3500), dy: 0, ms }); dir = -dir; }
    else await sleep(Math.max(50, left * 1000));
  }
  const out = path.join(OUT, `${cur}.mp4`);
  const info = await rec.stop(out, { tail: 0.4 });
  fs.rmSync(path.join(OUT, "frames", cur), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(24)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
}
/** Open Flexi joints on a body through the ribbon. */
async function openFlexi(id, label = "Flexi joints") { await select([id]); await clickOn(page, btn("Flexi joints"), { label, after: 900 }); }
async function makeLinks(label = "Make links") {
  const before = new Set((await objs()).map((o) => o.id));
  await clickOn(page, panel().getByRole("button", { name: "Make links" }), { label, after: 300 });
  for (let i = 0; i < 160; i++) { await sleep(250); const n = (await objs()).filter((o) => !before.has(o.id)); if (n.length) { await sleep(700); return n[0]; } }
  throw new Error("links never appeared");
}

// ---------- scenes ----------
const S = {};

S.HOOK = async () => {
  await fish(); const f = (await objs()).at(-1).id;
  await lay.call("layerling_flexi_joints", { ids: [f] });
  await frame(1); await cursor(false);
  await start("HOOK");
  await orbit(page, { from: { x: W * 0.3, y: H * 0.85 }, dx: W * 0.25, dy: H * 0.08, ms: 5500 });
  await finish();
};

S["DRAW THE FISH"] = async () => {
  await frame(1); await cursor(false);
  await start("DRAW THE FISH");
  const r = await lay.call("layerling_import_file", { fileName: "fish.svg", text: FISH_SVG });
  const id = r.imported[0].id; await upd({ id, color: ORANGE, name: "Fish", height: 1 });
  for (let i = 1; i <= 24; i++) { await upd({ id, height: 1 + 7 * (i / 24) }); await sleep(30); }
  await sleep(600);
  await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: W * 0.1, dy: H * 0.12, ms: 3000 });
  await select([id]); await inspector(true); await cursor(true);
  const hField = page.getByRole("textbox", { name: /^Height/i }).filter({ visible: true });
  if (await hField.count()) await pointAt(page, hField.first(), { label: "8 mm thick", hold: 2600 });
  await shot("draw");
  await finish();
};

S["FLEXI JOINTS"] = async () => {
  const id = (await objs()).find((o) => o.name === "Fish")?.id ?? await fish();
  await select([]); await cursor(true); await inspector(true);
  await start("FLEXI JOINTS");
  await openFlexi(id);
  await pointAt(page, page.locator(".flexi-panel .edge-modifier-header").first(), { label: "Cut a flat body into links that move", hold: 2600 });
  await pointAt(page, radio("Longer side"), { label: "Cut along: nose to tail", hold: 2600 });
  await pointAt(page, radio("To the sides"), { label: "Links move: to the sides", hold: 2600 });
  await pointAt(page, field("Joints"), { label: "Joints: filled in for this body", hold: 3000 });
  await shot("flexi-panel");
  await finish();
};

S["CLEARANCE AND SWING"] = async () => {
  await start("CLEARANCE AND SWING");
  await pointAt(page, field("Clearance"), { label: "Clearance 0.4 mm", hold: 3500 });
  await pointAt(page, panel().locator(".shell-openings-summary").first(), { label: "Take more if links stick", hold: 4500 });
  await pointAt(page, field("Swing to each side"), { label: "Swing 30° each way", hold: 4500 });
  await shot("clearance");
  await finish();
};

S["MAKE LINKS"] = async () => {
  await start("MAKE LINKS");
  await status(true);
  const b = await makeLinks();
  await sleep(500); await shot("links-status");
  const st = page.locator(".editor-status").filter({ visible: true }).first();
  if (await st.count()) await pointAt(page, st, { label: "Print them as they lie, in one piece", hold: 5000 });
  await status(false);
  await select([]); await inspector(false);
  await frame(1);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.85 }, dx: W * 0.12, dy: H * 0.05, ms: 3500 });
  await finish();
};

S["SEE THE JOINT"] = async () => {
  await select([]); await inspector(false); await cursor(false);
  await frame(1);
  await start("SEE THE JOINT");
  await sleep(800);
  await section({ axis: "z", center: true, flipped: true });
  await sleep(1500);
  await zoom(W * 0.42, H * 0.5, 14, 3000);
  await shot("joint-section");
  await finish();
  await section(null);
};

S["TWEAK IT"] = async () => {
  await reset(); const id = await fish(); await frame(1); await inspector(true);
  await start("TWEAK IT");
  await openFlexi(id);
  const j = field("Joints").locator("input").first();
  if (await j.count()) await typeInto(page, j, 5, { label: "Joints: set your own" });
  await clickOn(page, lbl("Links all the same length"), { label: "Untick: links all the same length", hold: 900, after: 900 });
  await pointAt(page, field("First joint from the start"), { label: "First joint from the nose", hold: 2600 });
  await pointAt(page, field("Last joint from the end"), { label: "Last joint from the tail", hold: 2600 });
  await shot("tweak");
  await finish();
  await clickOn(page, panel().getByRole("button", { name: "Cancel" }), { after: 300 }).catch(() => {});
};

S["FOLDING KEYCHAIN"] = async () => {
  await reset(); const id = await strip(); await frame(6); await inspector(true);
  await start("FOLDING KEYCHAIN");
  await sleep(1200);
  await openFlexi(id);
  await clickOn(page, radio("Up and down"), { label: "Links move: up and down", hold: 1000, after: 1200 });
  await pointAt(page, field("Joints"), { label: "Each cut becomes a folding hinge", hold: 3000 });
  await shot("fold-panel");
  await finish();
};

S["FOLD SETTINGS"] = async () => {
  await start("FOLD SETTINGS");
  await pointAt(page, field("Fold up and down by"), { label: "Fold up and down by", hold: 3000 });
  await makeLinks();
  await select([]); await inspector(false); await cursor(false);
  const tag = (await objs()).at(-1);
  await section({ axis: "y", offset: 3 });
  await frame(6);
  await zoom(W * 0.48, H * 0.52, 10, 2000);
  await shot("fold-section");
  await finish();
  await section(null);
};

S["THE HINGE SHAPE"] = async () => {
  await reset(); await cursor(true);
  await lay.call("layerling_create_shape", { kind: "hinge", name: "Hinge", color: TEAL, width: 50, depth: 40, height: 8 });
  const id = (await objs()).at(-1).id;
  await frame(7); await inspector(true); await select([id]);
  await start("THE HINGE SHAPE");
  await sleep(900);
  const style = page.getByText("With cones", { exact: true }).filter({ visible: true }).first();
  if (await style.count()) await clickOn(page, style, { label: "Style: With cones", hold: 1200, after: 1500 });
  else await upd({ id, hingeStyle: "cone" });
  await shot("hinge-cones");
  for (const [t, l] of [["Clearance", "Clearance 0.4 mm"], ["Knuckles", "Knuckles"], ["Opening angle", "Opening angle"]]) {
    const f = page.getByRole("textbox", { name: new RegExp(`^${t}`, "i") }).filter({ visible: true });
    if (await f.count()) await pointAt(page, f.first(), { label: l, hold: 1800 });
  }
  await select([]); await inspector(false); await cursor(false);
  await section({ axis: "y", offset: 4 });
  await zoom(W * 0.45, H * 0.5, 8, 1500);
  await shot("hinge-section");
  await finish();
  await section(null);
};

S["A CLEARANCE TEST"] = async () => {
  await reset(); await cursor(false);
  const vals = [0.3, 0.4, 0.5];
  for (let i = 0; i < 3; i++) {
    const id = await strip({ name: `Test ${vals[i]}`, w: 70, d: 16, h: 6, z: -36 + i * 36, color: [ORANGE, TEAL, BLUE][i] });
    await lay.call("layerling_flexi_joints", { ids: [id], joints: 2, clearance: vals[i] });
  }
  await frame(3);
  await start("A CLEARANCE TEST");
  await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: W * 0.14, dy: H * 0.08, ms: 5000 });
  await shot("test-strips");
  await finish();
};

S["CHECK BEFORE YOU PRINT"] = async () => {
  await select([]); await cursor(true); await inspector(true);
  await start("CHECK BEFORE YOU PRINT");
  await status(true);
  await clickOn(page, btn("Print check"), { label: "Print check", after: 3500 });
  await shot("printcheck");
  for (const n of ["Close", "Close print check"]) { const b = page.getByRole("button", { name: n, exact: true }).filter({ visible: true }); if (await b.count()) { await b.first().click().catch(() => {}); break; } }
  await clickOn(page, btn("Check clearance"), { label: "Check clearance", after: 1500 });
  const pip = lbl("print in place");
  if (await pip.count()) await pointAt(page, pip, { label: "Checks print-in-place parts", hold: 2500 });
  const run = page.locator("button.primary").filter({ visible: true }).last();
  if (await run.count()) await clickOn(page, run, { label: "Check", after: 3000 });
  await shot("clearance-check");
  await status(false);
  await finish();
};

S["CHOOSING A HINGE"] = async () => {
  await reset(); await cursor(false);
  await lay.call("layerling_create_shape", { kind: "box", name: "Box", width: 50, depth: 40, height: 25, x: -45, color: BLUE });
  let b = (await objs()).at(-1).id;
  await lay.call("layerling_hollow_object", { id: b, thickness: 2, openings: "top" }); b = (await objs()).at(-1).id;
  await lay.call("layerling_make_lid", { ids: [b], type: "plug", hinge: true, hingeStyle: "outside" });
  // place the cone hinge clear of the box and its lid (the lid lies beside the box)
  const ob = await objs();
  const right = Math.max(...ob.map((o) => o.position.x + o.dimensions.width / 2));
  await lay.call("layerling_create_shape", { kind: "hinge", name: "Print-in-place hinge", color: TEAL, width: 50, depth: 40, height: 8, x: right + 45, hingeStyle: "cone" });
  console.log("  objects:", (await objs()).map((o) => `${o.name}@x${Math.round(o.position.x)} w${Math.round(o.dimensions.width)}`).join(", "));
  await frame(5);
  await start("CHOOSING A HINGE");
  await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: W * 0.12, dy: H * 0.1, ms: 5000 });
  await shot("choosing");
  await finish();
};

S.OUTRO = async () => {
  await reset(); const f = await fish(); await lay.call("layerling_flexi_joints", { ids: [f] });
  await frame(1); await cursor(false);
  await start("OUTRO");
  await orbit(page, { from: { x: W * 0.62, y: H * 0.85 }, dx: -W * 0.22, dy: H * 0.06, ms: 6000 });
  await finish();
};

// ---------- run ----------
const ORDER = ["HOOK", "DRAW THE FISH", "FLEXI JOINTS", "CLEARANCE AND SWING", "MAKE LINKS", "SEE THE JOINT", "TWEAK IT", "FOLDING KEYCHAIN", "FOLD SETTINGS", "THE HINGE SHAPE", "A CLEARANCE TEST", "CHECK BEFORE YOU PRINT", "CHOOSING A HINGE", "OUTRO"];
const want = process.argv.slice(2).length ? process.argv.slice(2) : ORDER;
// scenes that continue the previous scene's state
const CHAIN = { "FLEXI JOINTS": "DRAW THE FISH", "CLEARANCE AND SWING": "FLEXI JOINTS", "MAKE LINKS": "CLEARANCE AND SWING", "SEE THE JOINT": "MAKE LINKS", "FOLD SETTINGS": "FOLDING KEYCHAIN", "CHECK BEFORE YOU PRINT": "A CLEARANCE TEST" };
try {
  let prev = null;
  for (const name of want) {
    if (!S[name]) { console.log("no scene", name); continue; }
    if (CHAIN[name] !== prev) { await reset(); if (CHAIN[name]) for (const dep of chainOf(name)) { console.log("  (setup)", dep); await silent(dep); } }
    console.log("SCENE", name); await S[name](); prev = name;
  }
} catch (e) { console.error("FAILED in", cur, e); await shot("error"); }
await browser.close(); lay.close();

function chainOf(name) { const c = []; let p = CHAIN[name]; while (p) { c.unshift(p); p = CHAIN[p]; } return c; }
/** Run a scene's setup without keeping its clip (used when a chained scene is recorded on its own). */
async function silent(name) { const s = startRecording; await S[name](); }
