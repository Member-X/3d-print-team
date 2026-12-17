// Footage for "5 New Layerling Features" (Layerling 1.192-1.194, Long 16:9). Every section starts on an empty workplane.
// One clip per voice section, real Layerling buttons + fake cursor. Usage: node newlids-long.mjs [SCENE ...]
// Clips -> video-scripts/layerling-updates-dec/footage/<SCENE>.mp4 (Remotion fits each to its section).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, caption, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-updates-dec";
const OUT = path.join(PROJ, "footage");
const SHOTS = process.env.LUPD_SHOTS || "C:/Users/steve/.claude/jobs/1c97ff31/tmp/lupd";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, "layerling-updates-dec-voiceover.sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.locator(`button[title="${name}"], button[aria-label="${name}"]`).or(page.getByRole("button", { name, exact: true })).or(page.locator("button", { hasText: new RegExp("^\\s*" + name.replace(/[()]/g, "\\$&") + "\\s*$") })).filter({ visible: true }).first();
const txt = (t) => page.locator("button", { hasText: t }).filter({ visible: true }).first();
const lbl = (t) => page.locator("label", { hasText: t }).or(page.locator("span,div,p", { hasText: new RegExp("^\\s*" + t) }).filter({ hasNot: page.locator("input") })).filter({ visible: true }).first();
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const upd = (a) => lay.call("layerling_update_object", a);
const fc = (fn, arg) => page.evaluate(fn, arg);
await page.addStyleTag({ content: `.transform-overlay{display:none!important} .editor-status{display:none!important}` });
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const select = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };
const home = async () => { await btn("Home view").click().catch(() => {}); await sleep(900); };
const zoom = (x, y, ticks, ms = 1400) => zoomAt(page, x, y, { ticks, ms, cursor: false });
/** Point the camera from a view-cube face/edge/corner (e.g. "back-right-top"), then zoom out a little. */
async function view(face, out = 1) { await lay.call("layerling_capture_image", { face }); await sleep(700); for (let i = 0; i < out; i++) { await btn("Zoom out").click().catch(() => {}); await sleep(250); } }
const BLUE = "#3b82f6", ORANGE = "#f97316", TEAL = "#14b8a6", PURPLE = "#8b5cf6";

async function reset() {
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(120); }
  for (const name of ["Cancel", "Close lid", "Close Tool insert"]) { const b = page.getByRole("button", { name, exact: true }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); }
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); await cursor(true); await sleep(400);
}
async function box({ name = "Box", w = 80, d = 60, h = 50, x = 0, z = 0, color = BLUE, settings } = {}) {
  await lay.call("layerling_create_shape", { kind: "roundedBox", name, width: w, depth: d, height: h, x, z, color, ...(settings ? { settings } : {}) });
  let id = (await objs()).at(-1).id; await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top" });
  return (await objs()).find((o) => o.name === name)?.id ?? (await objs()).at(-1).id;
}
async function jar({ name = "Jar", x = 0, z = 0, color = TEAL } = {}) {
  await lay.call("layerling_create_shape", { kind: "cylinder", name, width: 50, depth: 50, height: 60, x, z, color });
  const id = (await objs()).at(-1).id; await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top" }); return (await objs()).at(-1).id;
}
/** Open the Lid panel on a body, off camera (no cursor). */
async function openLidQuiet(id) { await select([id]); await btn("Lid").click(); await sleep(2500); }
async function openLid(id) { await select([id]); await clickOn(page, btn("Lid"), { label: "Lid", after: 2200 }); }
/** Bring a panel control into view (panel scrolls), then return its locator. */
async function show(loc) { await loc.scrollIntoViewIfNeeded().catch(() => {}); await sleep(350); return loc; }
/** Type a value into the number field on the same row as a label. */
async function field(labelText, value, label) {
  const l = await show(lbl(labelText)); const lb = await l.boundingBox(); const inp = page.locator("input[type=text]").filter({ visible: true });
  for (let i = 0; i < await inp.count(); i++) { const b = await inp.nth(i).boundingBox(); if (b && Math.abs(b.y - lb.y) < 14 && b.x > lb.x) { await typeInto(page, inp.nth(i), String(value), { label: label ?? `${labelText.replace(/mm$/, "")}: ${value}`, after: 1800 }); return; } }
  console.log("  no field", labelText);
}
async function tick(labelText, after = 1800) { const l = await show(lbl(labelText)); await clickOn(page, l, { label: labelText, after }); }
async function tile(t, after = 2600) { const b = await show(txt(t)); await clickOn(page, b, { label: t, after }); }
async function kind(t) { const b = await show(page.locator("button", { hasText: new RegExp("^\\s*" + t.replace(/[-]/g, "\\-") + "\\s*$") }).filter({ visible: true }).first()); await clickOn(page, b, { label: t, after: 2200 }); }

// ---------- recording ----------
let rec = null, t0 = 0, cur = "";
const fsafe = (n) => n.replace(/[^A-Za-z0-9 ,.-]+/g, "_");
async function start(name) { cur = name; marks = []; after = 0; rec = await startRecording(page, path.join(OUT, "frames", fsafe(name))); t0 = Date.now(); await sleep(300); }
async function finish(target = SLOT[cur]) {
  await fc(() => { window.__fc?.ring(null); window.__fc?.label(null); });
  let dir = 1;
  while ((Date.now() - t0) / 1000 < target + 0.3) {
    const left = target + 0.3 - (Date.now() - t0) / 1000;
    if (left > 1.2) { const ms = Math.min(3500, left * 1000); await orbit(page, { from: { x: W * 0.45, y: H * 0.88 }, dx: dir * W * 0.03 * (ms / 3500), ms }); dir = -dir; }
    else await sleep(Math.max(50, left * 1000));
  }
  const out = path.join(OUT, `${fsafe(cur)}.mp4`); const info = await rec.stop(out, { tail: 0.4 });
  fs.writeFileSync(path.join(OUT, `${fsafe(cur)}.marks.json`), JSON.stringify({ slot: target, marks }, null, 1));
  fs.rmSync(path.join(OUT, "frames", fsafe(cur)), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(32)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
}

// ---------- helpers for this video ----------
const lab = (t) => fc(([t, x, y]) => t ? window.__fc?.label(t, { x, y, width: 0, height: 0 }) : window.__fc?.label(null), [t, W * 0.36, H * 0.86]);
const cap = async (t, ms = 1800) => { await lab(t); await sleep(ms); await lab(null); };
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
const PHOTO = path.join(PROJ, "assets/tools-on-letter.jpg");
const NOPHOTO = path.join(PROJ, "assets", "tools-on-letter-no-deburring.jpg");
// the big picture view of the tool insert (1920x1080): its buttons sit at fixed spots
const BIG = { grip: [1608, 93], out: [1738, 93], close: [1832, 76], deburr: [1318, 470], join: [1290, 800], caliperSide: [700, 600] };
/** Frame the model in the middle of the 3D view (zoom out until it fits, pan, zoom to `fill`). */
async function frameObj({ fill = 0.55, ms = 1800 } = {}) {
  const RX0 = 80, RY0 = 130, RX1 = (await insp().isVisible().catch(() => false)) ? 1440 : W - 30, RY1 = H - 60;
  const cx = (RX0 + RX1) / 2, cy = (RY0 + RY1) / 2;
  const boxOf = async () => { const f = path.join(SHOTS, "_frame.png"); await page.screenshot({ path: f }); return JSON.parse(execFileSync("python", ["objbox.py", f, RX0, RY0, RX1, RY1].map(String)).toString().trim()); };
  const touches = (b) => b[0] <= RX0 + 6 || b[1] <= RY0 + 6 || b[2] >= RX1 - 6 || b[3] >= RY1 - 6;
  let b = await boxOf();
  for (let k = 0; k < 8 && b && touches(b); k++) { await zoomAt(page, cx, cy, { ticks: -6, ms: 400, cursor: false }); await sleep(100); b = await boxOf(); }
  if (!b) return console.log("  frameObj: no model");
  const bx = (b[0] + b[2]) / 2, by = (b[1] + b[3]) / 2;
  if (Math.hypot(bx - cx, by - cy) > 12) { await page.mouse.move(bx, by); await page.mouse.down({ button: "middle" }); await page.mouse.move(cx, cy, { steps: Math.round(ms / 25) }); await page.mouse.up({ button: "middle" }); await sleep(250); b = await boxOf(); }
  if (!b) return;
  const size = (q) => Math.max((q[2] - q[0]) / (RX1 - RX0), (q[3] - q[1]) / (RY1 - RY0));
  const s0 = size(b); const dir = s0 > fill ? -1 : 1;
  await zoomAt(page, cx, cy, { ticks: dir, ms: 60, cursor: false }); await sleep(200); const b2 = await boxOf(); if (!b2) return;
  const per = Math.log(size(b2) / s0); if (!isFinite(per) || Math.abs(per) < 0.005) return;
  const n = Math.round(Math.log(fill / size(b2)) / per);
  if (n > 0) await zoomAt(page, cx, cy, { ticks: dir * Math.min(n, 30), ms, cursor: false });
  await sleep(300);
}
/** Quiet camera set-up before a clip starts: a view-cube corner, then frame the model. */
async function setCam(face = "front-right-top", fill = 0.55) { await select([]); await lay.call("layerling_capture_image", { face }); await sleep(600); await frameObj({ fill, ms: 300 }); }
/** Open the Shapes library and scroll a shape button into view. */
async function library(quiet = false) {
  const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first();
  if (quiet) { if (await sb.count()) await sb.click(); else await page.mouse.click(209, 47); await sleep(900); return; }
  if (await sb.count()) await clickOn(page, sb, { label: "Shapes", hold: 400, after: 900 }); else await clickAt(page, 209, 47, { label: "Shapes", hold: 400, after: 900 });
}
const libBtn = (name) => page.getByRole("button", { name: new RegExp(`^${name}`) }).filter({ visible: true }).first();
async function scrollTo(loc) { await loc.evaluate((el) => el.scrollIntoView({ behavior: "smooth", block: "center" })); await sleep(800); }
/** Pick a shape in the library and click it onto the workplane. Returns the new object's id. */
async function place(name, at = { x: W * 0.4, y: H * 0.6 }, label) {
  await library(); const b = libBtn(name); await scrollTo(b);
  await clickOn(page, b, { label: label ?? name, after: 500 });
  const n0 = (await objs()).length;
  await clickAt(page, at.x, at.y, { label: "Click to place", after: 1400 });
  const o = await objs(); if (o.length <= n0) throw new Error("placing " + name + " made nothing");
  return o.at(-1).id;
}
/** Show a <select> with a ring, then pick an option by its visible text. */
async function choose(selLoc, optText, label) {
  await show(selLoc); await pointAt(page, selLoc, { label: label ?? optText, hold: 900 });
  const v = await selLoc.evaluate((s, t) => [...s.options].find((o) => o.text.trim() === t)?.value, optText);
  if (v == null) { console.log("  no option", optText); return; }
  await selLoc.selectOption(v); await sleep(1600);
}
const selWith = (txt) => page.locator("select").filter({ hasText: txt }).filter({ visible: true }).first();
async function point(loc, label, hold = 1800) { await show(loc); await pointAt(page, loc, { label, hold }); }

// Pegboard layout (Layerling's own numbers): board 240 x 200 has slot columns 20 mm apart at x = -100..100, rows at
// y = 20..180; a slot sits where column + row index is even. A hook's tab bottom is 23 mm above its plate's bottom
// (30 mm plate) and rests on the slot's lower end; the plate's back lies on the board's front face.
const BOARD_W = 240, BOARD_H = 200, BOARD_FRONT = 6.5, BEHIND = 5 + 0.4 + 3;
const hookZ = (depth) => BOARD_FRONT - BEHIND + depth / 2 + 0.2;
const HOOKS = [["J hook", "j"], ["Double hook", "double"], ["Fork", "fork"], ["Shelf", "shelf"], ["Pin rack", "pins"]];
async function makeBoard(quiet = true) {
  await lay.call("layerling_create_shape", { kind: "skadis", name: "Nordic Board", width: BOARD_W, height: BOARD_H, color: "#4f7cac", settings: { skadisPart: "board" } });
  return (await objs()).at(-1).id;
}
/** One hook of a style, hung in the slot row at y = 160 (column x must be an odd multiple of 20 from -100). */
async function hangHook(style, x, name, color = ORANGE) {
  await lay.call("layerling_create_shape", { kind: "skadis", name, x, z: 0, elevation: 0, color, settings: { skadisPart: "hook", skadisHookStyle: style } });
  const o = (await objs()).at(-1); const d = o.dimensions.depth, h = o.dimensions.height;
  await upd({ id: o.id, x, z: hookZ(d), elevation: 160 - 7.5 - (h - 7) });
  return o.id;
}
async function hangBox(color = TEAL) {
  await lay.call("layerling_create_shape", { kind: "skadis", name: "Nordic Box", width: 80, height: 50, color, settings: { skadisPart: "bin", skadisLabel: true, skadisNotchLeft: true, skadisNotchRight: true } });
  const o = (await objs()).at(-1); const { width: w, depth: d, height: h } = o.dimensions;
  const count = Math.floor((w - 4.6 - 2) / 40 + 1e-9) + 1; const odd = count % 2 === 1;   // column x=0 is odd index -> odd row
  const ySlot = odd ? 80 : 60;
  await upd({ id: o.id, x: 0, z: hookZ(d), elevation: ySlot - 7.5 - (h - 7) });
  return o.id;
}
async function buildBoardScene() {
  await makeBoard(); const xs = [-80, -40, 0, 40, 80];
  for (let i = 0; i < HOOKS.length; i++) await hangHook(HOOKS[i][1], xs[i], HOOKS[i][0]);
  await hangBox();
  await lay.call("layerling_create_shape", { kind: "skadis", name: "Label", x: 160, z: 40, color: "#eab308", settings: { skadisPart: "label" } }).catch((e) => console.log("  label", String(e).slice(0, 120)));
}
async function buildTray() {
  const b64 = fs.readFileSync(NOPHOTO).toString("base64");
  await lay.call("layerling_create_tool_insert", { base64: b64, fileName: "tools.jpg", paper: "letter", pocketDepth: 15, chamfer: 1, smoothing: 1 });
  const o = (await objs()).at(-1); await upd({ id: o.id, color: BLUE }).catch(() => {}); return o.id;
}
async function buildLamp() {
  await lay.call("layerling_create_shape", { kind: "cylinder", name: "Lamp shade", width: 110, depth: 110, height: 140, color: ORANGE });
  const id = (await objs()).at(-1).id;
  await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top", openWall: true, openWallCell: 16, openWallWeb: 2.5, openWallSeed: 7 });
  return (await objs()).at(-1).id;
}
async function beauty(name, build, ms, face = "front-right-top", fill = 0.6) {
  await build(); await setCam(face, fill); await cursor(false);
  await start(name); await orbit(page, { from: { x: W * 0.3, y: H * 0.85 }, dx: W * 0.25, ms: ms * 0.6 }); await zoom(W * 0.5, H * 0.5, 2, ms * 0.15);
  await finish(ms / 1000);
}
const clearLabel = async (t = "Empty workplane") => { await cap(t, 1600); };

// ---------- narration sync: each step waits for its phrase in the voiceover (.srt) ----------
const SRT = fs.readFileSync(path.join(PROJ, "layerling-updates-dec-voiceover.srt"), "utf8").trim().split(/\r?\n\r?\n/).map((b) => {
  const L = b.split(/\r?\n/); const g = L[1].match(/(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)/).slice(1).map(Number);
  return { s: g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000, e: g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000, text: L.slice(2).join(" ") };
});
const SEC0 = {}; sj.sections.forEach(([n, s]) => { SEC0[n] = s; });
let marks = [], after = 0;
/** Wait until the narration reaches `phrase` (searched from the last phrase on), `lead` s early. Logs late steps. */
async function say(phrase, lead = 0.3) {
  const s0 = SEC0[cur], end = s0 + SLOT[cur]; const low = phrase.toLowerCase();
  let hit = null;
  for (const c of SRT) {
    if (c.e < s0 + after - 0.05 || c.s > end) continue;
    const i = c.text.toLowerCase().indexOf(low); if (i < 0) continue;
    const t = c.s + (c.e - c.s) * (i / Math.max(1, c.text.length)) - s0;
    if (t + 0.05 < after) continue; hit = t; break;
  }
  if (hit == null) { console.log(`  no phrase "${phrase}" in ${cur}`); return; }
  after = hit; const target = Math.max(0, hit - lead); const now = (Date.now() - t0) / 1000;
  if (target > now) await sleep((target - now) * 1000); else if (now - target > 0.4) console.log(`  LATE "${phrase}" by ${(now - target).toFixed(1)}s`);
  marks.push({ phrase, target: +target.toFixed(2), actual: +((Date.now() - t0) / 1000).toFixed(2) });
}

// ---------- scenes ----------
const S = {};
S["SHOW-BOARD"] = () => beauty("SHOW-BOARD", buildBoardScene, 24000, "front-right-top", 0.85);
S["SHOW-TRAY"] = () => beauty("SHOW-TRAY", buildTray, 20000, "front-right-top", 0.6);
S["SHOW-LAMP"] = () => beauty("SHOW-LAMP", buildLamp, 16000, "front-right-top", 0.55);

S.SETUP = async () => {
  await home(); await cursor(true);
  await start("SETUP");
  await say("New hook styles"); await library(); { const b = libBtn("Nordic Hook"); await scrollTo(b); await pointAt(page, b, { label: "Nordic Hook", hold: 1200 }); }
  await say("a board to hang"); await pointAt(page, libBtn("Nordic Board"), { label: "Nordic Board", hold: 1200 });
  await say("tool insert"); { const b = libBtn("Tool insert"); await scrollTo(b); await pointAt(page, b, { label: "Tool insert", hold: 1200 }); }
  await say("Open walls"); await page.keyboard.press("Escape"); await sleep(300);
  await lay.call("layerling_create_shape", { kind: "cylinder", name: "Cylinder", width: 60, depth: 60, height: 40, color: ORANGE }); const id = (await objs()).at(-1).id; await select([id]);
  await point(btn("Hollow"), "Hollow", 1200);
  await say("Partial cylinders"); await point(lbl("Angle"), "Angle", 1200);
  await say("surface textures"); await point(btn("Surface texture"), "Surface texture", 1200);
  await finish();
};
S["PEGBOARD PARTS"] = async () => {
  await preframe(() => mk({ kind: "skadis", name: "h", settings: { skadisPart: "hook", skadisHookStyle: "j" } }), "front-right-top", 0.35);
  await start("PEGBOARD PARTS");
  await say("Wall-System"); await library(); const ws = page.getByRole("button", { name: /^Wall-System/ }).filter({ visible: true }).first(); await scrollTo(ws); await pointAt(page, ws, { label: "Wall-System", hold: 1400 });
  await say("Skådis"); await cap("Fits IKEA Skådis pegboards", 1600);
  for (const n of ["Nordic Hook", "Nordic Box", "Nordic Cup", "Nordic Board"]) { await say(n, 0.2); await pointAt(page, libBtn(n), { label: n, hold: 900 }); }
  await say("had been around"); const b = libBtn("Nordic Hook"); await clickOn(page, b, { label: "Nordic Hook", after: 300 });
  await clickAt(page, W * 0.4, H * 0.62, { label: "Click to place", after: 600 });
  const id = (await objs()).at(-1).id; await upd({ id, x: 0, z: 0 }); await select([id]);
  await say("Hook style"); await point(selWith("Pin rack"), "Hook style", 1800);
  await showcase(0.45); await finish();
};
S["THE NEW HOOK STYLES"] = async () => {
  await preframe(() => mk({ kind: "skadis", name: "h", settings: { skadisPart: "hook", skadisHookStyle: "j", skadisArm: 50, skadisTip: 12 } }), "front-right-top", 0.6);
  await lay.call("layerling_create_shape", { kind: "skadis", name: "Nordic Hook", color: ORANGE, settings: { skadisPart: "hook" } });
  const id = (await objs()).at(-1).id; await select([id]); await cursor(true);
  await start("THE NEW HOOK STYLES");
  const hs = () => selWith("Pin rack");
  await say("Standard"); await choose(hs(), "Standard", "Standard: the plain plate");
  await say("J hook is"); await choose(hs(), "J hook");
  await say("Arm length"); await field("Arm length", 50, "Arm length: 50");
  await say("Arm thickness"); await point(lbl("Arm thickness"), "Arm thickness", 900);
  await say("Tip height"); await field("Tip height", 12, "Tip height: 12");
  await say("Curve width"); await point(lbl("Curve width"), "Curve width", 1000);
  await say("Double hook"); await choose(hs(), "Double hook");
  await say("Fork is"); await choose(hs(), "Fork");
  await say("Fork gap"); await field("Fork gap", 10, "Fork gap: 10");
  await say("Shelf is"); await choose(hs(), "Shelf");
  await say("Pin rack is"); await choose(hs(), "Pin rack");
  await say("Round edges"); await field("Round edges", 1, "Round edges: 1");
  await say("Rounded inner corners"); await field("Rounded inner corners", 1, "Rounded inner corners: 1");
  await showcase(0.55); await finish();
};
S["A BOARD TO SHOW THEM OFF"] = async () => {
  await preframe(() => makeBoard(), "front-right-top", 0.55);
  await start("A BOARD TO SHOW THEM OFF");
  await say("Drag in a Nordic Board"); await library(); const b = libBtn("Nordic Board"); await scrollTo(b); await clickOn(page, b, { label: "Nordic Board", after: 300 });
  await clickAt(page, W * 0.4, H * 0.62, { label: "Click to place", after: 600 });
  const id = (await objs()).at(-1).id; await upd({ id, x: 0, z: 0, color: "#4f7cac" }); await select([id]);
  await say("Set its width"); await field("Width", BOARD_W, `Width: ${BOARD_W}`); await field("Height", BOARD_H, `Height: ${BOARD_H}`);
  await say("how many slots"); const hint = page.getByText(/^Slots:/).filter({ visible: true }).first(); if (await hint.count()) await point(hint, "Slots and screw holes", 1600);
  await say("columns twenty"); await select([]); await cursor(false); await zoom(W * 0.42, H * 0.5, 4, 1500); await cap("Every second column 20 mm higher", 2500); await zoom(W * 0.42, H * 0.5, -4, 1200); await cursor(true); await select([id]);
  await say("In the corners"); await point(lbl("Screw holes"), "Screw holes", 1400);
  await say("bosses"); await point(lbl("Distance from the wall"), "Distance from the wall", 1600);
  await say("Then I add one"); await select([]); await cursor(false);
  const xs = [-80, -40, 0, 40, 80]; const said = ["A J hook", "a double hook", "a fork", "a shelf", "pin rack"];
  for (let i = 0; i < HOOKS.length; i++) { await say(said[i], 0.2); await hangHook(HOOKS[i][1], xs[i], HOOKS[i][0]); await lab(HOOKS[i][0]); }
  await lab(null); await say("side by side"); await showcase(0.62); await finish();
};
S["BEFORE YOU PRINT A HOOK"] = async () => {
  await makeBoard(); const hid = await hangHook("pins", 0, "Pin rack");
  await setCam("right-top", 0.5); await select([hid]); await cursor(true);
  await start("BEFORE YOU PRINT A HOOK");
  await say("Room in the slot"); await point(lbl("Room in the slot"), "Room in the slot: 0.2 mm", 1500);
  await say("make it bigger"); await field("Room in the slot", 0.25, "Hard to hang: bigger");
  await say("make it smaller"); await field("Room in the slot", 0.2, "Wobbles: smaller");
  await say("A printed board"); const bid = (await objs()).find((o) => o.name === "Nordic Board")?.id; if (bid) { await select([bid]); await point(lbl("Room in the slot"), "The board's slots have it too", 1800); }
  await say("The second is supports"); await select([]); await cursor(false); await orbit(page, { from: { x: W * 0.5, y: H * 0.8 }, dx: -W * 0.22, ms: 3500 });
  await say("The lips"); await lab("Lips behind the board");
  await say("pins reach out"); await lab("Pins print sideways");
  await say("check your slicer"); await lab("Check supports in your slicer");
  await sleep(1500); await lab(null);
  await showcase(0.55); await finish();
};
S["BOXES AND LABELS"] = async () => {
  await makeBoard(); await setCam("front-right-top", 0.5); await cursor(true);
  await start("BOXES AND LABELS");
  await say("The Nordic Box");
  await lay.call("layerling_create_shape", { kind: "skadis", name: "Nordic Box", width: 80, height: 50, color: TEAL, settings: { skadisPart: "bin" } });
  const o = (await objs()).at(-1); await upd({ id: o.id, x: 0, z: hookZ(o.dimensions.depth), elevation: 80 - 7.5 - (o.dimensions.height - 7) }).catch(() => {});
  await select([o.id]); await sleep(500);
  await say("label holder"); await tick("Label holder", 900);
  await say("forty five degrees"); await cap("Prints upright, no supports", 1800);
  await say("new part called Label"); await lay.call("layerling_create_shape", { kind: "skadis", name: "Label", x: 160, z: 50, color: "#eab308", settings: { skadisPart: "label" } }).catch(() => {});
  await cap("Label: a tag for the pocket", 1800); await select([o.id]);
  await say("grip notches"); await tick("Grip notch left", 900);
  await say("left, front and right"); await tick("Grip notch right", 900);
  await say("front notch goes away"); await cap("No front notch with the label holder on", 1800);
  await say("Hang a box"); const xs = [-80, -40, 0, 40, 80]; for (let i = 0; i < HOOKS.length; i++) await hangHook(HOOKS[i][1], xs[i], HOOKS[i][0]);
  await showcase(0.62); await finish();
};
async function toolPanel(quiet, photo = PHOTO) {
  await library(quiet); const b = libBtn("Tool insert"); await scrollTo(b);
  if (quiet) { await b.click(); await sleep(1500); } else await clickOn(page, b, { label: "Tool insert", after: 1200 });
  const chooser = page.getByRole("button", { name: /^Choose a photo/ }).filter({ visible: true }).first();
  if (!quiet) await say("Choose the photo");
  if (!quiet) await pointAt(page, chooser, { label: "Choose a photo", hold: 700 });
  const [fcx] = await Promise.all([page.waitForEvent("filechooser"), chooser.click()]); await fcx.setFiles(photo); await sleep(quiet ? 4500 : 1500);
  const ps = selWith("A4");
  if (quiet) { const v = await ps.evaluate((s) => [...s.options].find((o) => /^Letter/.test(o.text)).value); await ps.selectOption(v); await sleep(3500); }
  else { await say("sheet size"); const v = await ps.evaluate((s) => [...s.options].find((o) => /^Letter/.test(o.text)).text.trim()); await choose(ps, v, "Sheet: Letter"); }
}
const bigOpen = async (label) => { const b = page.getByRole("button", { name: "Show the picture large" }).filter({ visible: true }).first(); if (label) await clickOn(page, b, { label, after: 900 }); else { await b.click(); await sleep(900); } };
const bigClose = async () => { await page.mouse.click(...BIG.close); await sleep(700); };
const letter = async () => { const ps = selWith("A4"); if (await ps.count()) { const v = await ps.evaluate((s) => [...s.options].find((o) => /^Letter/.test(o.text)).value); await ps.selectOption(v); await sleep(2500); } };
S["A TRAY FOR EVERY TOOL"] = async () => {
  await home(); await cursor(true);
  await start("A TRAY FOR EVERY TOOL");
  await say("next to Gridfinity"); await library(); { const g = libBtn("Gridfinity"); await scrollTo(g); await pointAt(page, g, { label: "Gridfinity", hold: 900 }); }
  await say("tool insert makes"); await pointAt(page, libBtn("Tool insert"), { label: "Tool insert", hold: 900 });
  await say("You make it from a photo"); await page.keyboard.press("Escape"); await sleep(300);
  await say("Here's mine"); await toolPanel(false);
  const photo = page.getByRole("button", { name: "Photo", exact: true }).filter({ visible: true }).first();
  const pockets = page.getByRole("button", { name: "Pockets", exact: true }).filter({ visible: true }).first();
  await say("finds the sheet"); if (await photo.count()) await clickOn(page, photo, { label: "Photo: the sheet straightened", after: 300 });
  await say("traces each tool"); if (await pockets.count()) await clickOn(page, pockets, { label: "Pockets: each tool traced", after: 300 });
  await say("If a corner is off"); await cap("Drag a corner to fix it", 1600);
  await say("Sensitivity"); await point(lbl("Sensitivity"), "Sensitivity", 1400);
  await say("Check the outlines"); await bigOpen("Show the picture large");
  await say("pliers sat too close"); await page.mouse.move(...BIG.join, { steps: 25 }); await lab("Pliers + deburring tool: one pocket"); await sleep(2600); await lab(null);
  await say("Taking that pocket out"); await clickAt(page, ...BIG.out, { label: "Takes a pocket out", after: 300 }); await clickAt(page, ...BIG.deburr, { label: "Both tools go", hold: 500, after: 300 });
  await say("So either retake"); await clickAt(page, ...BIG.deburr, { label: "Click again: back", hold: 400, after: 300 }); await clickAt(page, ...BIG.grip, { label: "Sets a grip recess", after: 300 });
  await say("I removed the deburring tool"); await bigClose();
  { const ch = page.getByRole("button", { name: /^Choose a photo/ }).filter({ visible: true }).first(); await pointAt(page, ch, { label: "Choose a photo: the new one", hold: 500 });
    const [fc] = await Promise.all([page.waitForEvent("filechooser"), ch.click()]); await fc.setFiles(NOPHOTO); await sleep(2500); await letter();
    if (await pockets.count()) await pockets.click().catch(() => {}); await cursor(false); await bigOpen(); await sleep(2500); await bigClose(); await cursor(true); }
  await say("SVG drawing"); await point(page.getByRole("button", { name: /^Choose a photo/ }).filter({ visible: true }).first(), "Or an SVG drawing", 1800);
  await say("Every closed outline"); await cursor(false); await sleep(1500); await bigOpen(); await sleep(5000);
  await finish();
};
S["TOOL INSERT SETTINGS"] = async () => {
  await preframe(() => buildTray(), "front-right-top", 0.6); await toolPanel(true, NOPHOTO); await cursor(true);
  await start("TOOL INSERT SETTINGS");
  await say("Box or drawer"); await clickOn(page, await show(btn("Box or drawer")), { label: "Box or drawer", after: 300 });
  await say("or Gridfinity"); await clickOn(page, await show(btn("Gridfinity")), { label: "Gridfinity", after: 300 });
  await say("Depth sets"); await clickOn(page, await show(btn("Box or drawer")), { label: "Box or drawer", after: 300 }); await field("Pocket depth", 15, "Pocket depth: 15");
  await say("Room all round"); await point(lbl("Room all round"), "Room all round", 1200);
  await say("add grip recesses"); await bigOpen("Show the picture large"); await clickAt(page, ...BIG.caliperSide, { label: "Click: grip recess", hold: 600, after: 300 });
  await say("scoop beside a pocket"); await page.mouse.move(BIG.caliperSide[0] + 60, BIG.caliperSide[1] + 120, { steps: 20 }); await sleep(1500); await bigClose();
  await say("Grip recess shape"); await clickOn(page, await show(btn("Round")), { label: "Grip recess shape: Round", after: 300 });
  await say("Takes a pocket out"); await point(btn("Takes a pocket out"), "Takes a pocket out", 1400);
  await say("Bevel on the pockets"); await field("Bevel on the pockets", 1, "Bevel: 1");
  await say("Smooth the outlines"); await field("Smooth the outlines", 1, "Smooth the outlines: 1");
  await say("click Make insert"); const mkb = await show(btn("Make insert")); await clickOn(page, mkb, { label: "Make insert", after: 2500 });
  { const b = page.getByRole("button", { name: "Close Tool insert", exact: true }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); }
  await select([]); await cursor(false); await frameObj({ fill: 0.6, ms: 1400 });
  await say("measure one tool"); await cap("Measure one tool, print one test pocket", 2600);
  await showcase(0.6); await finish();
};
S["OPEN WALLS WITH VORONOI CELLS"] = async () => {
  await preframe(() => mk({ kind: "cylinder", name: "c", width: 110, depth: 110, height: 140 }), "front-right-top", 0.5);
  await start("OPEN WALLS WITH VORONOI CELLS");
  await say("add a cylinder"); const id = await place("Cylinder", { x: W * 0.4, y: H * 0.62 }); await upd({ id, x: 0, z: 0, width: 110, depth: 110, height: 140, color: ORANGE }); await select([id]);
  await say("Open the Hollow tool"); await clickOn(page, btn("Hollow"), { label: "Hollow", after: 600 });
  await say("button for Voronoi cells"); const vb = page.getByRole("button", { name: /Voronoi cells/ }).filter({ visible: true }).first(); await show(vb); await clickOn(page, vb, { label: "Open wall: Voronoi cells", after: 300 });
  await say("Cell size"); await field("Cell size", 16, "Cell size: 16");
  await say("Web between"); await point(lbl("Web between the cells"), "Web between the cells", 1200);
  await say("Another layout"); await clickOn(page, btn("Another layout"), { label: "Another layout", after: 300 });
  await say("The bottom it stands on"); const hb = page.getByRole("button", { name: "Hollow", exact: true }).filter({ visible: true }).last(); await clickOn(page, hb, { label: "Hollow", after: 1500 });
  await select([]);
  await say("solid rim"); await cap("Closed bottom, solid rim", 1800);
  await say("LED"); await cap("Only an LED inside, never a candle", 2200);
  await say("becomes a mesh"); await cap("Cut the cells last", 2200);
  await showcase(0.55); await finish();
};
S["PARTIAL CYLINDERS AND RINGS"] = async () => {
  await preframe(async () => { await mk({ kind: "cylinder", name: "a", width: 60, depth: 60, height: 30, x: -70, z: 0 }); await mk({ kind: "torus", name: "b", x: 10, z: 0 }); await mk({ kind: "box", name: "c", width: 50, depth: 50, height: 50, x: 90, z: 0 }); }, "front-right-top", 0.6);
  await start("PARTIAL CYLINDERS AND RINGS");
  const c = await place("Cylinder", { x: W * 0.3, y: H * 0.62 }); await upd({ id: c, width: 60, depth: 60, height: 30, x: -70, z: 0, color: BLUE }); await select([c]);
  await say("Angle setting"); await point(lbl("Angle"), "Angle: 360 = full", 1000);
  await say("Lower it"); await field("Angle", 120, "Angle: 120");
  await say("The torus"); const t = await place("Torus", { x: W * 0.55, y: H * 0.62 }); await upd({ id: t, x: 10, z: 0, color: ORANGE }); await select([t]);
  await say("Ring angle cuts"); await field("Ring angle", 180, "Ring angle: 180");
  await say("Tube angle cuts"); await field("Tube angle", 180, "Tube angle: 180");
  await say("Turn on Hollow"); await tick("Hollow", 600);
  await say("The box got one"); const b = await place("Box", { x: W * 0.7, y: H * 0.62 }); await upd({ id: b, x: 90, z: 0, width: 50, depth: 50, height: 50, color: TEAL }); await select([b]);
  await say("Turn on Open frame"); await tick("Open frame", 600);
  await showcase(0.6); await finish();
};
/** Frame the camera before a clip: build the section's objects quietly, frame them, then clear the workplane again. */
async function preframe(build, face = "front-right-top", fill = 0.55) {
  await cursor(false); await build(); await setCam(face, fill);
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); await sleep(300); await cursor(true);
}
const mk = (a) => lay.call("layerling_create_shape", a);
/** End of a section: close panels, frame the finished result and turn slowly round it, so viewers can see it. */
async function showcase(fill = 0.6) {
  for (const name of ["Close Tool insert", "Cancel"]) { const b = page.getByRole("button", { name, exact: true }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); }
  await select([]); await cursor(false); await frameObj({ fill, ms: 1400 });
  await orbit(page, { from: { x: W * 0.5, y: H * 0.85 }, dx: -W * 0.12, ms: 4500 }); await sleep(600);
}
async function pickTop(xFrac, shotName) {
  const pf = btn("Pick faces"); if (!(await pf.count())) return; await show(pf); await clickOn(page, pf, { label: "Pick faces", after: 500 });
  const f = path.join(SHOTS, shotName); await page.screenshot({ path: f });
  const bb = JSON.parse(execFileSync("python", ["objbox.py", f, 80, 130, 1440, H - 60].map(String)).toString().trim());
  if (bb) await clickAt(page, bb[0] + (bb[2] - bb[0]) * xFrac, bb[1] + (bb[3] - bb[1]) * 0.4, { label: "Click the top", hold: 500, after: 500 });
}
S["TEXTURES: TREE RINGS AND COPY-PASTE"] = async () => {
  await preframe(async () => { await mk({ kind: "cylinder", name: "a", width: 100, depth: 100, height: 8, x: -60, z: 0 }); await mk({ kind: "cylinder", name: "b", width: 100, depth: 100, height: 8, x: 60, z: 0 }); }, "front-right-top", 0.6);
  await start("TEXTURES: TREE RINGS AND COPY-PASTE");
  await say("make a round disc"); const d = await place("Cylinder", { x: W * 0.35, y: H * 0.62 }); await upd({ id: d, width: 100, depth: 100, height: 8, x: -60, z: 0, color: "#a16207" }); await select([d]);
  await say("Open Surface texture"); await clickOn(page, btn("Surface texture"), { label: "Surface texture", after: 600 });
  await say("choose Image"); const pb = page.locator("button", { hasText: "Knurling" }).filter({ visible: true }).last(); await clickOn(page, pb, { label: "Pattern", after: 400 });
  const im = page.locator("button", { hasText: /^\s*Image\s*$/ }).filter({ visible: true }).first(); await show(im); await clickOn(page, im, { label: "Image", after: 500 });
  await say("tree rings"); const tr = page.getByRole("button", { name: /Tree rings/ }).filter({ visible: true }).first();
  if (await tr.count()) { await show(tr); await clickOn(page, tr, { label: "Tree rings", after: 500 }); } else { const s2 = page.locator("select").filter({ hasText: "Tree rings" }).filter({ visible: true }).first(); if (await s2.count()) await choose(s2, "Tree rings"); }
  await pickTop(0.5, "_pick.png"); await field("Depth", 1.2, "Depth: 1.2");
  const ap = await show(btn("Apply texture")); await clickOn(page, ap, { label: "Apply texture", after: 800 });
  for (let i = 0; i < 80; i++) { if (!(await page.getByText(/Computing/).filter({ visible: true }).count())) break; await sleep(500); }
  await say("On a round top"); await select([]); await sleep(1500); await select([d]); await sleep(300);
  await say("click Copy texture");
  if (!(await page.getByRole("button", { name: "Copy texture" }).filter({ visible: true }).count())) { await btn("Surface texture").click().catch(() => {}); await sleep(800); }
  const cp = page.getByRole("button", { name: "Copy texture" }).filter({ visible: true }).first(); await show(cp); await clickOn(page, cp, { label: "Copy texture", after: 400 });
  await say("Select another body");
  await lay.call("layerling_create_shape", { kind: "cylinder", name: "Coaster 2", width: 100, depth: 100, height: 8, x: 60, z: 0, color: "#a16207" });
  const d2 = (await objs()).at(-1).id; await select([d2]); await sleep(300);
  await say("no texture yet"); await clickOn(page, await show(btn("Surface texture")), { label: "Starts with the copied texture", after: 500 });
  await pickTop(0.75, "_pick2.png");
  await say("Just click Apply"); const ap2 = await show(btn("Apply texture")); await clickOn(page, ap2, { label: "Apply texture", after: 800 });
  for (let i = 0; i < 80; i++) { if (!(await page.getByText(/Computing/).filter({ visible: true }).count())) break; await sleep(500); } await sleep(1000);
  await showcase(0.6); await finish();
};

S.PROBE = async () => {
  await home(); await toolPanel(true);
  const pk = page.getByRole("button", { name: "Pockets", exact: true }).filter({ visible: true }).first(); if (await pk.count()) await pk.click(); await sleep(800);
  await page.getByRole("button", { name: "Show the picture large" }).filter({ visible: true }).first().click(); await sleep(1500);
  await page.mouse.click(700, 600); await sleep(1500); await page.screenshot({ path: path.join(SHOTS, "p3-grip.png") });
  await page.mouse.click(1738, 93); await sleep(500);
  await page.mouse.click(1318, 470); await sleep(2000); await page.screenshot({ path: path.join(SHOTS, "p4-out.png") });
  await page.mouse.click(1832, 76); await sleep(1000);
  const mk = page.getByRole("button", { name: "Make insert" }).filter({ visible: true }).first(); await mk.scrollIntoViewIfNeeded(); await mk.click(); await sleep(8000);
  const cl = page.getByRole("button", { name: "Close Tool insert", exact: true }).filter({ visible: true }); if (await cl.count()) await cl.first().click();
  await select([]); await setCam("top", 0.7); await page.screenshot({ path: path.join(SHOTS, "p5-insert.png") });
};
S.THUMBS = async () => {
  const dir = "H:/ClaudeStuff/3d-print-team/animation-studio/public/lupdec"; fs.mkdirSync(dir, { recursive: true });
  const grab = async (name, face) => { await setCam(face, 0.8); await select([]); await sleep(800); const r = await lay.rpc("tools/call", { name: "layerling_capture_image", arguments: { ...lay.editor, face: "current", clean: true, transparent: true, plate: false } }); const im = r.result?.content?.find((c) => c.type === "image"); if (im) fs.writeFileSync(`${dir}/${name}.png`, Buffer.from(im.data, "base64")); else console.log("  no image", name); };
  await buildBoardScene(); await grab("thumb-board", "front-right-top"); await reset();
  await buildTray(); await grab("thumb-tray", "front-right-top"); await reset();
  await buildLamp(); await grab("thumb-lamp", "front-right-top");
};
const want = process.argv.slice(2); const names = want.length ? want : Object.keys(S);
for (const n of names) {
  if (!S[n]) { console.log("no scene", n); continue; }
  console.log("SCENE", n); await reset();
  try { await S[n](); } catch (e) { console.log("  FAILED", n, String(e).slice(0, 300)); try { await rec?.stop(path.join(OUT, `${fsafe(n)}.failed.mp4`)); } catch {} }
  await page.screenshot({ path: `${SHOTS}/end-${n.replace(/[^A-Za-z]/g, "_")}.png` });
}
await browser.close(); lay.close(); process.exit(0);
