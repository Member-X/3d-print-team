// "Christmas stocking gift box" Short: one take of the real Layerling UI (portrait 1080x1920 @2x), every click timed to
// the voiceover .srt, with hard cuts (rec.pause) while Layerling computes or while setup happens off camera.
// Writes footage/SG_MAIN.mp4 + sg-marks.json (element boxes + times) for the Remotion camera.
// Usage (from layerling-recorder/): node sg-short.mjs [--dry]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/stocking-gift-box/short";
const LIDS = "H:/ClaudeStuff/3d-print-team/video-scripts/shaped-boxes-lids/samples/lids";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sg";
const OUT = `${PROJ}/footage`; fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const DRY = process.argv.includes("--dry");
const W = 1080, H = 1920, SCALE = 2;
const RED = "#dc2626", DARKRED = "#b91c1c", WHITE = "#ffffff";

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, scale: SCALE, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const upd = (a) => lay.call("layerling_update_object", a);
const fc = (fn, arg) => page.evaluate(fn, arg);
// hide the dev copy's "Update available" pill and the MCP toasts (viewers on layerling.com never see them)
await page.addStyleTag({ content: `.transform-overlay{display:none!important} body.sg-clean aside.shape-inspector{visibility:hidden!important}` });
/** Hook and ending only: hide the settings panel (each MCP move re-selects the lid), as if nothing were selected. */
const clean = (on) => page.evaluate((on) => document.body.classList.toggle("sg-clean", on), on);
await page.evaluate(() => setInterval(() => { for (const e of document.querySelectorAll("div,span,p,button")) { const t = (e.textContent || "").trim(); if (e.children.length < 4 && t.length < 90 && (/^MCP /.test(t) || /^Update available/.test(t) || /by MCP/.test(t))) { (e.closest("[role=status]") || e).style.visibility = "hidden"; } } }, 120));

// ---------- ui ----------
const btn = (name) => page.locator(`button[title^="${name}"], button[aria-label^="${name}"]`).filter({ visible: true }).first();
const txt = (re, scope = "") => page.locator(`${scope} button`).filter({ hasText: re }).filter({ visible: true }).first();
const lab = (re, scope = "") => page.locator(`${scope} label`).filter({ hasText: re }).filter({ visible: true }).first();
const svgItem = () => page.locator("button, [role=menuitem]").filter({ hasText: /^\s*Import SVG\s*$/ }).filter({ visible: true }).last();
const numField = (name) => page.getByRole("textbox", { name }).filter({ visible: true }).first();
const wallField = () => page.locator(".shell-panel label").filter({ hasText: /Wall thickness/ }).filter({ visible: true }).locator("input").first();
const hollowApply = () => page.locator(".shell-panel button").filter({ hasText: /^\s*Hollow\s*$/ }).filter({ visible: true }).last();

// ---------- recording + narration clock ----------
let rec = null, t0 = 0;
const marks = [];
const now = () => (Date.now() - t0) / 1000 - (rec ? rec.pausedSeconds() : 0);
const cut = async (fn) => { rec?.pause(); try { await fn(); } finally { rec?.resume(); } marks.push({ name: "cut", t: +now().toFixed(2) }); };
const SRT = fs.readFileSync(`${PROJ}/stocking-gift-box-short-voiceover.srt`, "utf8").trim().split(/\r?\n\r?\n/).map((b) => {
  const L = b.split(/\r?\n/); const g = L[1].match(/(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)/).slice(1).map(Number);
  return { s: g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000, e: g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000, text: L.slice(2).join(" ") };
});
let after = 0;
/** Time (s) the phrase starts being spoken, estimated by its character position in its .srt cue. */
function when(phrase) {
  const low = phrase.toLowerCase();
  for (const c of SRT) {
    if (c.e < after - 0.05) continue;
    const i = c.text.toLowerCase().indexOf(low); if (i < 0) continue;
    const t = c.s + (c.e - c.s) * (i / Math.max(1, c.text.length)); if (t + 0.05 < after) continue;
    after = t; return t;
  }
  throw new Error(`phrase not found: ${phrase}`);
}
async function at(t, what) { const d = t - now(); if (d > 0) await sleep(d * 1000); else if (d < -0.25) console.log(`LATE ${what} by ${(-d).toFixed(2)}s`); }
async function say(phrase, lead = 0.35) { const t = when(phrase); await at(Math.max(0, t - lead), phrase); return t; }

// ---------- fake cursor (labels sit BELOW the element: house rule) ----------
const glide = async (x, y, ms = 420) => { await fc(([x, y, ms]) => window.__fc.move(x, y, ms), [x, y, ms]); await page.mouse.move(x, y); };
const labelBelow = (text, b) => fc(([t, b]) => {
  const l = document.getElementById("fc-label"); if (!t) { l.style.opacity = 0; return; }
  l.textContent = t; l.style.opacity = 1; const w = l.offsetWidth, h = l.offsetHeight;
  l.style.left = Math.max(12, Math.min(innerWidth - w - 12, b.x + b.width / 2 - w / 2)) + "px";
  l.style.top = Math.min(innerHeight - h - 12, b.y + b.height + 36) + "px";
}, [text, b]);
const clear = () => fc(() => { window.__fc.ring(null); window.__fc.label(null); });
async function show(name, loc, { label, ms = 420 } = {}) {
  await loc.waitFor({ state: "visible", timeout: 10000 });
  await loc.evaluate((e) => e.scrollIntoView({ block: "nearest" })).catch(() => {});
  const b = await loc.boundingBox(); if (!b) throw new Error(`no box for ${name}`);
  await fc((b) => window.__fc.ring(b), b); await glide(b.x + b.width / 2, b.y + b.height / 2, ms);
  if (label) await labelBelow(label, b);
  marks.push({ name, t: +now().toFixed(2), box: b });
  return b;
}
async function click(name, b, { hold = 180, clicks = 1 } = {}) {
  await sleep(hold);
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  await fc(([x, y]) => { window.__fc.press(true); window.__fc.ripple(x, y); }, [x, y]);
  await page.mouse.click(x, y, { clickCount: clicks }); await sleep(110); await fc(() => window.__fc.press(false));
  marks.push({ name: name + ":click", t: +now().toFixed(2), box: b });
}
async function press(name, loc, label, { after = 250, hold } = {}) { const b = await show(name, loc, { label }); await click(name, b, { hold }); await sleep(after); await clear(); return b; }
async function point(name, loc, label, holdS = 1.2) { const b = await show(name, loc, { label }); await sleep(holdS * 1000); await clear(); return b; }
async function typeIn(name, loc, value, label) {
  const b = await show(name, loc, { label }); await click(name, b, { hold: 300, clicks: 3 });
  await page.keyboard.press("Control+A"); await page.keyboard.type(String(value), { delay: 90 }); await sleep(150);
  await page.keyboard.press("Enter"); await sleep(300); await clear();
}

// ---------- camera ----------
async function frameObj({ fill = 0.6, region = [80, 750], ry = [170, 1820] } = {}) {
  const [RX0, RX1] = region, [RY0, RY1] = ry; const cx = (RX0 + RX1) / 2, cy = (RY0 + RY1) / 2;
  const boxOf = async () => { const f = path.join(SHOTS, "_frame.png"); await page.screenshot({ path: f, scale: "css" }); return JSON.parse(execFileSync("python", ["objbox.py", f, RX0, RY0, RX1, RY1].map(String)).toString().trim() || "null"); };
  const touches = (b) => b[0] <= RX0 + 6 || b[1] <= RY0 + 6 || b[2] >= RX1 - 6 || b[3] >= RY1 - 6;
  const pan = async (ax, ay, bx, by) => { await page.mouse.move(ax, ay); await page.mouse.down({ button: "middle" }); await page.mouse.move(bx, by, { steps: 8 }); await page.mouse.up({ button: "middle" }); await sleep(200); };
  let b = await boxOf();
  for (let k = 0; k < 10 && b && touches(b); k++) { await zoomAt(page, cx, cy, { ticks: -6, ms: 200, cursor: false }); await sleep(100); b = await boxOf(); }
  if (!b) return console.log("  frameObj: no model");
  const size = (q) => Math.max((q[2] - q[0]) / (RX1 - RX0), (q[3] - q[1]) / (RY1 - RY0));
  for (let round = 0; round < 6; round++) {
    const mx = (b[0] + b[2]) / 2, my = (b[1] + b[3]) / 2;
    if (Math.hypot(mx - cx, my - cy) > 15) { await pan(mx, my, cx, cy); b = await boxOf(); if (!b) return; }
    const s0 = size(b); if (Math.abs(Math.log(s0 / fill)) < 0.08) break;
    const dir = s0 > fill ? -1 : 1;
    await zoomAt(page, cx, cy, { ticks: dir * 2, ms: 60, cursor: false }); await sleep(150); const b2 = await boxOf(); if (!b2) return;
    const per = Math.log(size(b2) / s0) / 2; if (!isFinite(per) || Math.abs(per) < 0.003) break;
    const n = Math.round(Math.log(fill / size(b2)) / per);
    if (n > 0) await zoomAt(page, cx, cy, { ticks: dir * Math.min(n, 60), ms: 200, cursor: false });
    await sleep(200); b = await boxOf(); if (!b) return;
  }
}
async function view(face, opts) { await lay.call("layerling_capture_image", { face }); await sleep(600); await frameObj(opts); }
async function deselect() { await lay.call("layerling_select_objects", { ids: [] }); await sleep(300); }

// ---------- the stocking, built with MCP (hook + setup) ----------
const SVG_BODY = `${LIDS}/stocking-body.svg`, SVG_CUFF = `${LIDS}/stocking-cuff.svg`;
const CUFF_DX = 1.2, CUFF_DZ = -54.2;              // cuff centre relative to the body centre (from the two SVGs)
const LOOP_DX = 25, LOOP_DZ = -89.3;               // ring 18 / hole 7, overlapping the back (cuff end) wall by ~4 mm
const pos = async (id) => (await objs()).find((o) => o.id === id);
async function makeLoop(body) {
  const p = (await pos(body)).position;
  await lay.call("layerling_create_shape", { kind: "cylinder", width: 18, depth: 18, height: 3, name: "Loop", color: RED });
  const ring = (await objs()).at(-1).id;
  await lay.call("layerling_create_shape", { kind: "cylinder", width: 7, depth: 7, height: 3, name: "Loop hole", hole: true });
  const hole = (await objs()).at(-1).id;
  for (const id of [ring, hole]) await upd({ id, x: p.x + LOOP_DX, z: p.z + LOOP_DZ, elevation: 0 });
  return [ring, hole];
}
/** Lid flipped back over (lip down) and seated in the box; cuff glued on its top. */
async function assemble(box, lid, cuff) {
  const p = (await pos(box)).position, L = await pos(lid), lidH = L.dimensions.height;
  await upd({ id: lid, rotationX: ((L.rotation?.x ?? 0) + 180) % 360, timeoutMs: 60000 });
  await upd({ id: lid, x: p.x, z: p.z, elevation: 40 - (lidH - 2), color: DARKRED });
  if (!cuff) return { lid, lidZ: 40 - (lidH - 2) };
  await upd({ id: cuff, x: p.x + CUFF_DX, z: p.z + CUFF_DZ, elevation: 40 + 2, height: 2, color: WHITE });
  await lay.call("layerling_group_objects", { ids: [lid, cuff], timeoutMs: 60000 });   // glued on: lid + cuff move as one
  const g = (await objs()).find((o) => o.id !== box && (o.groupedCount ?? 0) > 0 && o.id !== lid)?.id ?? (await objs()).at(-1).id;
  await upd({ id: g, multicolor: true });                                              // red lid, white cuff (a group is one colour otherwise)
  return { lid: g, lidZ: 40 - (lidH - 2) };
}
async function buildFinished() {
  const imp = async (f) => (await lay.call("layerling_import_file", { fileName: path.basename(f), text: fs.readFileSync(f, "utf8") })).imported[0].id;
  let body = await imp(SVG_BODY); const cuff = await imp(SVG_CUFF);
  await upd({ id: body, height: 40, color: RED, name: "Stocking box" });
  await upd({ id: cuff, height: 2, color: WHITE, name: "White cuff" });
  await lay.call("layerling_hollow_object", { id: body, thickness: 2, timeoutMs: 60000 });
  body = (await objs()).find((o) => o.name === "Stocking box").id;
  await lay.call("layerling_make_lid", { ids: [body], type: "plug", clickBumps: true, centreOnPlate: false, timeoutMs: 120000 });
  const lid = (await objs()).find((o) => / lid$/i.test(o.name)).id;
  body = (await objs()).find((o) => o.id !== lid && o.id !== cuff).id;
  const loop = await makeLoop(body);
  await lay.call("layerling_group_objects", { ids: [body, ...loop], timeoutMs: 60000 });
  const box = (await objs()).find((o) => o.id !== lid && o.id !== cuff).id;
  const a = await assemble(box, lid, cuff);
  return { box, lid: a.lid, cuff: null, lidZ: a.lidZ };
}
/** Lift the lid (and the cuff glued on it) up and back down, in small steps. */
async function lidLift({ lid, cuff, lidZ }, up = 45, s = 1.2, hold = 0.5) {
  const n = Math.round(s * 14), step = async (e) => { await upd({ id: lid, elevation: lidZ + e }); if (cuff) await upd({ id: cuff, elevation: 42 + e }); };
  for (let i = 1; i <= n; i++) { const k = i / n; await step(up * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2)); }
  await sleep(hold * 1000);
  for (let i = n - 1; i >= 0; i--) { const k = i / n; await step(up * (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2)); }
}
async function slowOrbit(untilT, dx = 70) {
  let dir = 1; while (now() < untilT - 0.3) { const ms = Math.min(3000, (untilT - now()) * 1000); if (ms < 600) break; await orbit(page, { from: { x: W * 0.45, y: H * 0.82 }, dx: dir * dx * (ms / 3000), ms }); dir = -dir; }
}
async function wipe() { await deselect(); const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); await sleep(400); }

// ---------- setup: the finished stocking for the hook ----------
await wipe();
let fin = await buildFinished();
await deselect();
await view("front-right-top", { fill: 0.62, region: [60, 1020] });
await sleep(4000);
await page.screenshot({ path: `${SHOTS}/40-hook-start.png`, scale: "css" });

// ---------- take ----------
await fc(([x, y]) => window.__fc.set(x, y), [W * 0.8, H * 0.86]);
if (!DRY) rec = await startRecording(page, path.join(OUT, "frames", "SG_MAIN"), { maxWidth: W * SCALE, maxHeight: H * SCALE });
else { let p = false, at0 = 0, sh = 0; rec = { pause() { if (!p) { p = true; at0 = Date.now() / 1000; } }, resume() { if (p) { sh += Date.now() / 1000 - at0; p = false; } }, pausedSeconds: () => sh + (p ? Date.now() / 1000 - at0 : 0), stop: null }; }
t0 = Date.now();
// HOOK "This Christmas stocking is a gift box, with a lid that pushes right in." (0-3.6): lid lifts off, drops back in
await clean(true);
await sleep(500);
await lidLift(fin, 45, 1.0, 0.5);
marks.push({ name: "hookLift", t: +now().toFixed(2) });
// "Here's how to make one in Layerling..." (3.8-7.5): slow orbit
await slowOrbit(when("Start with the outline") - 0.6);
await cut(async () => { await clean(false); await wipe(); await page.locator('button[aria-label="Home view"]').first().click(); await sleep(800); await fc(([x, y]) => window.__fc.set(x, y), [W * 0.6, H * 0.5]); });

// OUTLINE "Start with the outline. Open a sketch and import an SVG of a stocking, or add a picture under the sketch and trace it."
await say("Start with the outline", 0.1);
await press("sketchTab", btn("Sketch"), "Sketch", { after: 150 });
await cut(() => sleep(900));
await say("Open a sketch", 0.3);
await press("extrudeSketch", txt(/^\s*Extrude sketch\s*$/), "Extrude sketch", { after: 150 });
await cut(() => sleep(1100));
await say("import an SVG", 0.4);
await press("importSvg", btn("Import SVG"), "Import SVG", { after: 250, hold: 120 });
{ const b = await show("importSvgItem", svgItem(), { label: "stocking.svg", ms: 400 });
  const [chooser] = await Promise.all([page.waitForEvent("filechooser", { timeout: 8000 }), click("importSvgItem", b, { hold: 200 })]);
  await clear(); await cut(async () => { await chooser.setFiles(SVG_BODY); await sleep(900); }); await sleep(150); }
await say("add a picture", 0.3);
await point("addImage", btn("Add Image"), "Add Image (trace a picture)", 1.1);
// SIZE "Mine is about a hundred and fifteen by a hundred and seventy-two millimeters." (14.97-18.48)
await say("Mine is about", 0.5);
await press("finish", btn("Finish sketch"), "Finish sketch", { after: 80, hold: 120 });
await cut(async () => {
  await sleep(2500); const sk = (await objs())[0].id; await deselect();
  await view("front-right-top", { fill: 0.55 }); await sleep(800); await view("front-right-top", { fill: 0.55 });
  await lay.call("layerling_select_objects", { ids: [sk] }); await sleep(600);
});
await say("a hundred and fifteen", 0.3);
await point("width", numField("Width"), "115 mm wide", 0.7);
await say("seventy-two", 0.5);
await point("length", numField("Length"), "172 mm long", 0.7);
// HEIGHT + HOLLOW "Make it forty millimeters tall, click Hollow, and set the walls to two millimeters, open at the top." (18.66-23.97)
await say("Make it forty", 0.2);
await typeIn("height", numField("Height"), 40, "Height 40 mm");
await cut(async () => { await sleep(600); await view("front-right-top", { fill: 0.55 }); });
await say("click Hollow", 0.3);
await press("hollow", btn("Hollow"), "Hollow", { after: 100, hold: 120 });
await cut(() => sleep(900));
await say("two millimeters", 0.4);
await point("wall", wallField(), "Wall thickness 2 mm", 0.6);
await say("open at the top", 0.2);
await point("top", txt(/^\s*Top\s*$/, ".shell-panel"), "Open at the top", 0.5);
await cut(async () => { await hollowApply().click(); await sleep(2500); await view("front-right-top", { fill: 0.55 }); });
// LID "For the lid, pick Push in and turn on Click bumps." (24.15-27.0)
await say("For the lid", 0.15);
await press("lid", btn("Lid"), "Lid", { after: 100, hold: 120 });
await cut(() => sleep(1000));
await say("Push in", 0.3);
await press("pushIn", txt(/^\s*Push in\s*$/, ".lid-panel"), "Push in", { after: 200, hold: 200 });
await say("Click bumps", 0.3);
await press("clickBumps", lab(/Click bumps/, ".lid-panel"), "Click bumps", { after: 200, hold: 200 });
await press("makeLid", txt(/^\s*Make lid\s*$/, ".lid-panel"), "Make lid", { after: 100, hold: 150 });
let box, lid;
await cut(async () => {
  await sleep(4000);
  const o = await objs(); lid = o.find((q) => / lid$/i.test(q.name)).id; box = o.find((q) => q.id !== lid).id;
  await upd({ id: lid, color: DARKRED });
  await deselect(); await view("front-top", { fill: 0.7, region: [60, 1020] });
});
// "The lip follows the stocking's outline, heel and toe included, and a little bump helps hold it shut. Test the fit once it's printed." (27.18-34.57)
marks.push({ name: "lidMade", t: +now().toFixed(2) });
await slowOrbit(when("Then the cuff") - 0.2, 90);

// CUFF "Then the cuff. Import just the cuff's outline and make it two millimeters thick." (34.75-39.89)
await cut(async () => {
  await btn("Sketch").click(); await sleep(1200);
  await txt(/^\s*Extrude sketch\s*$/).click(); await sleep(1500);
  await fc(([x, y]) => window.__fc.set(x, y), [W * 0.6, H * 0.5]);
});
await say("Import just", 0.3);
await press("importSvg2", btn("Import SVG"), "Import SVG", { after: 300, hold: 150 });
{ const b = await show("importSvgItem2", svgItem(), { label: "cuff.svg", ms: 350 });
  const [chooser] = await Promise.all([page.waitForEvent("filechooser", { timeout: 8000 }), click("importSvgItem2", b, { hold: 150 })]);
  await clear(); await cut(async () => { await chooser.setFiles(SVG_CUFF); await sleep(700); }); }
let cuff;
await cut(async () => {
  await btn("Finish sketch").click(); await sleep(2200);
  const o = await objs(); cuff = o.find((q) => q.id !== lid && q.id !== box).id;
  // on the plate just in front of the lid, clear of it (it prints as its own part)
  const L = await pos(lid); await upd({ id: cuff, x: L.position.x, z: L.position.z + L.dimensions.depth / 2 + 40, elevation: 0 });
  await lay.call("layerling_select_objects", { ids: [cuff] }); await sleep(500);
  await view("front-top", { fill: 0.75, region: [60, 750] });
});
await say("two millimeters thick", 0.4);
await typeIn("cuffHeight", numField("Height"), 2, "2 mm thick");
// "Print it in white, and glue it onto the top of the lid." (40.07-42.55)
await say("Print it in white", 0.1);
await upd({ id: cuff, color: WHITE }); marks.push({ name: "white", t: +now().toFixed(2) }); await sleep(500);
await say("top of the lid", 0.3);
await cut(async () => {
  await deselect();
  const a = await assemble(box, lid, cuff);
  fin = { box, lid: a.lid, cuff: null, lidZ: a.lidZ }; lid = a.lid; cuff = null;
  await view("front-right-top", { fill: 0.62, region: [60, 1020] });
});
// LOOP "Group a small loop onto the top of the box for a ribbon, and it hangs on the tree." (42.73-46.75)
let loop;
await cut(async () => { loop = await makeLoop(box); await deselect(); await view("top", { fill: 0.55, region: [60, 750] }); });
await say("Group a small loop", 0.1);
await sleep(600);
await lay.call("layerling_select_objects", { ids: [box, ...loop] }); await sleep(500);
marks.push({ name: "loopSelected", t: +now().toFixed(2) });
await say("for a ribbon", 0.3);
await press("combine", btn("Combine"), "Combine", { after: 400, hold: 150 });
await press("group", page.locator('button[aria-label="Group"], button[title="Group"], button[title^="Group ("], button[title^="Group:"]').filter({ visible: true }).first(), "Group", { after: 300, hold: 200 });
await cut(async () => {
  await sleep(1500); await deselect();
  const o = await objs(); fin.box = o.find((q) => q.id !== fin.lid).id;
  await view("front-right-top", { fill: 0.62, region: [60, 1020] });
});
// END "Fill it with wrapped candy or a small gift, and the box is part of the present." (46.93-50.83)
await say("Fill it", 0.1);
await clean(true);
await lidLift(fin, 45, 0.9, 0.9);
await slowOrbit(SRT.at(-1).e + 1.2, 60);

fs.writeFileSync(`${OUT}/sg-marks.json`, JSON.stringify({ scale: SCALE, w: W, h: H, marks }, null, 1));
if (rec?.stop) {
  const info = await rec.stop(path.join(OUT, "SG_MAIN.mp4"), { tail: 0.3 });
  fs.rmSync(path.join(OUT, "frames", "SG_MAIN"), { recursive: true, force: true });
  console.log(`CLIP SG_MAIN ${info.frames} frames ${info.seconds.toFixed(2)}s`);
}
console.log("MARKS", marks.map((m) => `${m.name}@${m.t}`).join(" "));
await browser.close(); lay.close(); process.exit(0);
