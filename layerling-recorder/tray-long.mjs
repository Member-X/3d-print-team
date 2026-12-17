import { execFileSync } from "node:child_process";
// Footage for "Turn a Simple Picture Into a Holiday Snack Tray" (Long 16:9). One clip per voice section, real Layerling UI
// + fake cursor, each step timed to the Caleb voiceover (at(sec) = seconds from the section start).
// Usage: node tray-long.mjs [SCENE ...]   Clips -> video-scripts/holiday-snack-tray/footage/<SCENE>.mp4
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, typeInto, pointAt, orbit, zoomAt, caption, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/holiday-snack-tray";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/tray-shots";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const TREE = path.join(PROJ, "images/christmas-tree-silhouette-black.png"), GB = path.join(PROJ, "images/gingerbread-man-ai.png");
const W = 1920, H = 1080;
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, "holiday-snack-tray-voiceover.sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s, e]) => { SLOT[n] = e - s + 0.5; });
SLOT.SHOWCASE = 30;

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const tab = (n) => page.getByRole("tab", { name: n, exact: true }).filter({ visible: true }).first();
const txt = (t) => page.getByText(t, { exact: true }).filter({ visible: true }).first();
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const lastObj = async (n = 0) => { for (let i = 0; i < 40; i++) { const o = await objs(); if (o.length > n) return o.at(-1); await sleep(250); } throw new Error("no new body"); };
const upd = (a) => lay.call("layerling_update_object", a);
const fc = (fn, arg) => page.evaluate(fn, arg);
await page.addStyleTag({ content: `.transform-overlay{display:none!important}` });
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const select = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };
async function view(face, out = 1) { await lay.call("layerling_capture_image", { face }); await sleep(700); for (let i = 0; i < out; i++) { await btn("Zoom out").click().catch(() => {}); await sleep(250); } }
const cap = (t, hold = 2200) => caption(page, t, { x: W * 0.30, y: H * 0.9, hold });
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
await page.addStyleTag({ content: `#hb{position:fixed;right:0;bottom:0;width:2px;height:2px;z-index:2147483647;pointer-events:none;animation:hb .5s steps(2) infinite}@keyframes hb{0%{background:#fbf6ef}100%{background:#fbf6f0}}` });
await page.evaluate(() => { const d = document.createElement("div"); d.id = "hb"; document.body.appendChild(d); });

// ---------- helpers ----------
async function reset() {
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(120); }
  for (const c of ["Cancel"]) { const b = btn(c); if (await b.count()) { await b.click().catch(() => {}); await sleep(600); } }
  if (await tab("3D editor").count()) { await tab("3D editor").click().catch(() => {}); await sleep(600); }
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); await cursor(true); await sleep(400);
}
async function inputNear(test, vars) {
  return page.evaluate(([src, vars]) => { const f = new Function(...Object.keys(vars), "return " + src)(...Object.values(vars)); const tag = "r" + Math.random().toString(36).slice(2, 8);
    for (const i of document.querySelectorAll("input")) { if (!i.offsetParent) continue; if (f(i)) { i.setAttribute("data-rec", tag); return tag; } } return null; }, [test.toString(), vars]);
}
/** number field on the same row as (or just below) a text label */
async function field(text, value, { label, after = 1200, hold = 400, delay = 140, quiet = false, below = false } = {}) {
  const t = txt(text); await t.scrollIntoViewIfNeeded().catch(() => {}); await sleep(200);
  const lb = await t.boundingBox(); if (!lb) { console.log("  no label", text); return; }
  const tag = await inputNear((i) => { const b = i.getBoundingClientRect(); const cy = b.y + b.height / 2;
    return i.type === "text" && !i.disabled && (BELOW ? (cy > CY && cy < CY + 45) : Math.abs(cy - CY) < 16) && b.x > LX - (BELOW ? 400 : 0); }, { CY: lb.y + lb.height / 2, LX: lb.x, BELOW: below });
  if (!tag) { console.log("  no field", text); return; }
  const loc = page.locator(`input[data-rec="${tag}"]`);
  if (quiet) { await loc.fill(String(value)); await loc.press("Enter"); await sleep(400); return; }
  await typeInto(page, loc, String(value), { label: label ?? `${text}: ${value}`, after, hold, delay });
}
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
const resetView = async () => { await sleep(500); await btn("Reset sketch view").click().catch(() => {}); await sleep(1500); };
async function newSketch(slow) {
  if (slow) { await clickOn(page, tab("Sketch"), { label: "Sketch", after: 700 }); await clickOn(page, btn("Extrude sketch"), { label: "Extrude sketch", after: 900 }); }
  else { await tab("Sketch").click(); await sleep(1000); await btn("Extrude sketch").click(); await sleep(1200); }
  await resetView();
}
async function addImage(img, slow) {
  const chooser = page.waitForEvent("filechooser", { timeout: 10000 });
  if (slow) await clickOn(page, btn("Add Image"), { label: "Add Image", after: 300 }); else await btn("Add Image").click();
  await (await chooser).setFiles(img); await sleep(slow ? 1800 : 2200);
}
const imgWidth = async (w, o = {}) => { await field("Width", w, { below: true, ...o }); await zoomAt(page, 800, 560, { ticks: -ZO, ms: o.quiet ? 80 : 1200, cursor: false }); await sleep(300); };
const ZO = Number(process.env.ZO ?? 3);
const traceBtn = () => page.getByRole("button", { name: /^Trace/ }).filter({ visible: true }).first();
/** the panel's own Hollow (apply) button, not the ribbon one */
async function hollowApply() { const bs = page.getByRole("button", { name: /Hollow/ }).filter({ visible: true }); for (let i = 0; i < await bs.count(); i++) { const b = await bs.nth(i).boundingBox(); if (b && b.x > 1300 && b.y > 600) return bs.nth(i); } return null; }
const hollowRibbon = () => page.getByRole("button", { name: "Hollow", exact: true }).filter({ visible: true }).first();
async function traced(img, w) { await newSketch(false); await addImage(img, false); await imgWidth(w, { quiet: true }); await traceBtn().click(); await sleep(2500); await btn("Apply").click(); await sleep(2500); await page.keyboard.press("Escape"); await sleep(400); }
async function finishSketch() { await page.getByRole("button", { name: /Finish sketch/i }).filter({ visible: true }).first().click(); await sleep(3500); }
async function buildTray(img, w, { name, color, dividers = false, x = 0 } = {}) {
  await traced(img, w); await finishSketch();
  const id = (await lastObj()).id; await upd({ id, name, color, height: 25, x }); await sleep(1500);
  for (let k = 0; k < 4; k++) { try { await lay.call("layerling_hollow_object", { id, thickness: 2.4, openings: "top", ...(dividers ? { dividersZ: 2, dividersX: 0 } : {}) }); break; } catch (e) { console.log("  hollow retry", String(e).slice(0, 80)); await sleep(1500); } }
  await sleep(1500); return id;
}
/** Smoothly frame the model in the middle of the 3D view (from sketch-long.mjs). */
async function frameObj({ fill = 0.55, ms = 1800 } = {}) {
  const RX0 = 80, RY0 = 130, RX1 = (await insp().isVisible().catch(() => false)) ? 1440 : W - 30, RY1 = H - 60;
  const cx = (RX0 + RX1) / 2, cy = (RY0 + RY1) / 2;
  const box = async () => { const f = path.join(SHOTS, "_frame.png"); await page.screenshot({ path: f }); const r = execFileSync("python", [path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "objbox.py"), f, RX0, RY0, RX1, RY1].map(String)).toString().trim(); return JSON.parse(r); };
  const touches = (b) => b[0] <= RX0 + 6 || b[1] <= RY0 + 6 || b[2] >= RX1 - 6 || b[3] >= RY1 - 6;
  let b = await box();
  for (let k = 0; k < 6 && b && touches(b); k++) { await zoomAt(page, cx, cy, { ticks: -6, ms: 500, cursor: false }); await sleep(100); b = await box(); }
  if (!b) { console.log("  frameObj: no model found"); return; }
  const bx = (b[0] + b[2]) / 2, by = (b[1] + b[3]) / 2;
  if (Math.hypot(bx - cx, by - cy) > 12) { await page.mouse.move(bx, by); await page.mouse.down({ button: "middle" }); await page.mouse.move(cx, cy, { steps: Math.round(ms / 25) }); await page.mouse.up({ button: "middle" }); await sleep(250); b = await box(); }
  if (!b) return;
  const size = (q) => Math.max((q[2] - q[0]) / (RX1 - RX0), (q[3] - q[1]) / (RY1 - RY0));
  const s0 = size(b); const dir = s0 > fill ? -1 : 1;
  await zoomAt(page, cx, cy, { ticks: dir, ms: 60, cursor: false }); await sleep(200); const b2 = await box(); if (!b2) return;
  const per = Math.log(size(b2) / s0); if (!isFinite(per) || Math.abs(per) < 0.005) return;
  const n = Math.round(Math.log(fill / size(b2)) / per);
  if (n > 0) await zoomAt(page, cx, cy, { ticks: dir * Math.min(n, 30), ms, cursor: false });
  await sleep(300);
}

/** build a throwaway tray, frame the 3D camera on it, delete it: the real take then needs no reframing */
async function preFrame(img, w, fill = 0.5) { const t = await buildTray(img, w, {}); await select([]); await view("front-right-top", 1); await frameObj({ fill, ms: 300 }); await lay.call("layerling_delete_objects", { ids: [t] }); await sleep(400); }
// ---------- recording ----------
let rec = null, t0 = 0, cur = "";
const fsafe = (n) => n.replace(/[^A-Za-z0-9 ,.-]+/g, "_");
const at = async (sec) => { const w = sec * 1000 - (Date.now() - t0); if (w > 0) await sleep(w); else if (w < -300) console.log(`  LATE at ${sec}s by ${(-w / 1000).toFixed(1)}s`); };
async function start(name) { cur = name; rec = await startRecording(page, path.join(OUT, "frames", fsafe(name))); t0 = Date.now(); await sleep(150); }
async function finish({ target = SLOT[cur], spin = false } = {}) {
  await fc(() => { window.__fc?.ring(null); window.__fc?.label(null); });
  let dir = 1;
  while ((Date.now() - t0) / 1000 < target) {
    const left = target - (Date.now() - t0) / 1000;
    if (spin && left > 1.2) { const ms = Math.min(3500, left * 1000); await orbit(page, { from: { x: W * 0.4, y: H * 0.88 }, dx: dir * W * 0.03 * (ms / 3500), ms }); dir = -dir; }
    else await sleep(Math.max(50, Math.min(1000, left * 1000)));
  }
  const out = path.join(OUT, `${fsafe(cur)}.mp4`); const info = await rec.stop(out, { tail: 0.4 });
  fs.rmSync(path.join(OUT, "frames", fsafe(cur)), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(26)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
}

// ---------- scenes ----------
const S = {};
S["PICTURE INTO A SKETCH"] = async () => {
  await view("front-right-top", 0);
  await start("PICTURE INTO A SKETCH");
  await at(0.3); await clickOn(page, tab("Sketch"), { label: "Sketch", hold: 500, after: 600 });
  await at(3.4); await clickOn(page, btn("Extrude sketch"), { label: "Extrude sketch", hold: 500, after: 500 }); await resetView();
  await at(6.0); await addImage(TREE, true);
  await at(9.7); await cap("The picture lands in the middle of the sketch", 2400);
  await at(13.0); await imgWidth(180, { label: "Width: 180 mm (about 7 in)", after: 1500 });
  await at(21.6); await cap("That's the picture's width, white space included", 4800);
  await at(28.0); await cap("256 mm print bed: fits with room to spare", 3800);
  await at(35.8); await cap("The other way it comes out about 191 mm", 4200);
  await at(40.8); await cap("180 mm bed? Set the width to 160", 4200);
  await at(46.2); await page.keyboard.press("Control+l"); await sleep(400);
  { const lk = page.getByRole("button", { name: /Unlock sketch image/i }).filter({ visible: true }).first();
    if (await lk.count()) await pointAt(page, lk, { label: "Ctrl+L: locked", hold: 2600 }); else { console.log("  no lock button"); await cap("Ctrl+L: locked", 2600); } }
  await page.keyboard.press("Control+l"); await sleep(300); // unlocked again off-screen so Calibrate isn't greyed
  await at(51.7); await pointAt(page, btn("Calibrate"), { label: "Calibrate: click two points, type the distance", hold: 5200 });
  await shot("picture"); await finish();
};
S["TRACE IT"] = async () => {
  await newSketch(false); await addImage(TREE, false); await imgWidth(180, { quiet: true });
  await start("TRACE IT");
  await at(1.6); await clickOn(page, traceBtn(), { label: "Trace", hold: 500, after: 900 });
  await at(4.4); await clickOn(page, txt("Dark shape"), { label: "Dark shape: black on white", hold: 900, after: 600 });
  await at(7.8); await cap("Red line: the outline Layerling found", 3200);
  await at(11.6); await pointAt(page, txt("Points"), { label: "Points: fewer = smoother curves", hold: 4600 });
  await at(16.9); await pointAt(page, page.getByText(/\d+ points · corners/).filter({ visible: true }).first(), { label: "90 points", hold: 2400 });
  await at(20.0); { const r = txt("Rotation"); await r.scrollIntoViewIfNeeded().catch(() => {}); await pointAt(page, r, { label: "Align → Rotation: straighten a crooked picture", hold: 4400 }); }
  await at(25.5); { const t = txt("Threshold"); await t.scrollIntoViewIfNeeded().catch(() => {}); await pointAt(page, t, { label: "Threshold: where dark turns light", hold: 4600 }); }
  await at(31.0); await pointAt(page, txt("Leave out specks up to"), { label: "Leave out specks: tiny dots dropped", hold: 4600 });
  await at(36.7); await clickOn(page, btn("Apply"), { label: "Apply", hold: 500, after: 1500 });
  await at(39.6); await cap("Ordinary sketch points now: drag any you don't like", 4200);
  await shot("trace"); await finish();
};
S["MAKE IT A TRAY"] = async () => {
  await preFrame(TREE, 180); await traced(TREE, 180);
  await start("MAKE IT A TRAY");
  await at(0.2); await clickOn(page, page.getByRole("button", { name: /Finish sketch/i }).filter({ visible: true }).first(), { label: "Finish sketch", hold: 500, after: 1200 });
  const id = (await lastObj()).id; await upd({ id, name: "Tree tray", color: "#2f8f4e" }); await select([id]);
  await at(5.8); await field("Height", 25, { label: "Height 25 mm (about 1 in)", after: 1500 });
  await at(13.4); await clickOn(page, hollowRibbon(), { label: "Hollow", hold: 500, after: 1200 });
  await at(15.9); await field("Wall thickness", 2.4, { label: "Wall 2.4 mm", after: 600, hold: 300, delay: 110 });
  await pointAt(page, btn("Top"), { label: "Top: open", hold: 1500 });
  await at(20.1); { const a = await hollowApply(); if (a) await clickOn(page, a, { label: "Hollow", hold: 400, after: 1800 }); else console.log("  no apply"); }
  await at(23.0); await cap("Rounded inside? Round the outside edges first, then hollow", 6600);
  await at(31.3); await cap("Walls grow inward: the outside stays the same size", 3700);
  await at(35.3); await cap("Floor: 2.4 mm too", 3200);
  await shot("tray"); await finish({ spin: true });
};
S["ADD DIVIDERS"] = async () => {
  const id = await buildTray(TREE, 180, { name: "Tree tray", color: "#2f8f4e" }); await select([id]);
  await view("top", 0); await frameObj({ fill: 0.6, ms: 300 });
  await start("ADD DIVIDERS");
  await at(3.9); await clickOn(page, hollowRibbon(), { label: "Hollow again", hold: 500, after: 1200 });
  await at(6.4); await clickOn(page, btn("Dividers"), { label: "Dividers", hold: 500, after: 900 });
  await at(8.4); await field("Dividers along", 2, { label: "Dividers along: 2", after: 300, hold: 300, delay: 100 });
  await field("Dividers across", 0, { label: "Dividers across: 0", after: 500, hold: 300, delay: 100 });
  await at(12.4); { const a = await hollowApply(); if (a) await clickOn(page, a, { label: "Hollow", hold: 400, after: 1500 }); else console.log("  no apply"); }
  await select([]); await sleep(300);
  await at(15.1); await cap("Three sections: top, middle, bottom", 3500);
  await at(18.9); await cap("Straight dividers, stopped at the tree's walls", 3800);
  await at(23.0); await cap("Pretzels · chocolate · nuts", 3600);
  await at(27.4); await select([id]); await clickOn(page, hollowRibbon(), { label: "", hold: 200, after: 900 });
  await pointAt(page, txt("Divider thickness"), { label: "1.2 mm to start", hold: 3000 });
  await at(32.3); await pointAt(page, btn("By hand"), { label: "By hand: drag each wall yourself", hold: 4600 });
  await at(37.8); { const f = txt("Finger scoop"); await f.scrollIntoViewIfNeeded().catch(() => {}); await pointAt(page, f, { label: "Finger scoop: the floor curves up one side", hold: 5600 }); }
  await at(44.0); await btn("Cancel").click().catch(() => {}); await sleep(600);
  { const cc = page.getByRole("button", { name: /Change compartments/i }).filter({ visible: true }).first();
    if (await cc.count()) await pointAt(page, cc, { label: "Change compartments: edit them later", hold: 4000 }); else { console.log("  no Change compartments"); await cap("Change compartments: edit them later", 4000); } }
  await shot("dividers"); await finish();
};
S["TRACE A COLOR PICTURE"] = async () => {
  await newSketch(false);
  await start("TRACE A COLOR PICTURE");
  await at(0.5); await addImage(GB, true);
  await at(3.6); await imgWidth(170, { label: "Width: 170 mm", after: 600, hold: 300, delay: 110 });
  await at(7.0); await clickOn(page, traceBtn(), { label: "Trace", hold: 400, after: 1200 });
  await at(9.5); await pointAt(page, txt("Object"), { label: "Object: chosen on its own", hold: 2800 });
  await at(12.6); await cap("Background = the color at the picture's edge", 3500);
  await at(16.3); await cap("Everything that stands out: one outline", 4400);
  await at(21.1); await pointAt(page, page.getByText(/\d+ points · corners/).filter({ visible: true }).first(), { label: "27 points: plenty for round shapes", hold: 2900 });
  await at(24.2); await pointAt(page, txt("Threshold"), { label: "Something missed? Lower the Threshold", hold: 3500 });
  await at(28.0); await pointAt(page, btn("Magnetic lasso"), { label: "Busy background: Magnetic lasso", hold: 5000 });
  await at(33.6); await clickOn(page, btn("Apply"), { label: "Apply", hold: 400, after: 800 });
  await shot("gb-trace"); await finish();
};
S["TRAY NUMBER TWO"] = async () => {
  await preFrame(GB, 170, 0.45); await traced(GB, 170);
  await start("TRAY NUMBER TWO");
  await at(0.2); await clickOn(page, page.getByRole("button", { name: /Finish sketch/i }).filter({ visible: true }).first(), { label: "Finish sketch", hold: 300, after: 900 });
  const id = (await lastObj()).id; await upd({ id, name: "Gingerbread tray", color: "#b5651d" }); await select([id]);
  await at(2.3); await field("Height", 25, { label: "Height 25 mm", after: 300, hold: 200, delay: 90 });
  await at(4.4); await clickOn(page, hollowRibbon(), { label: "Hollow", hold: 300, after: 700 });
  await field("Wall thickness", 2.4, { label: "Wall 2.4 mm · top open", after: 300, hold: 200, delay: 90 });
  { const a = await hollowApply(); if (a) await clickOn(page, a, { label: "Hollow", hold: 300, after: 1200 }); }
  await select([]);
  await at(12.6); await cap("About 143 × 164 mm (5.6 × 6.5 in)", 4000);
  await at(17.1); await cap("Smaller: the picture had white space around the cookie", 3600);
  await shot("gb-tray"); await finish({ spin: true });
};
S["CHECK, EXPORT AND PRINT"] = async () => {
  const a = await buildTray(TREE, 180, { name: "Tree tray", color: "#2f8f4e", dividers: true, x: -95 });
  const b = await buildTray(GB, 170, { name: "Gingerbread tray", color: "#b5651d", x: 100 });
  await select([]); await view("front-right-top", 1); await frameObj({ fill: 0.6, ms: 300 });
  await start("CHECK, EXPORT AND PRINT");
  const pc = page.getByRole("button", { name: /Print check/i }).filter({ visible: true }).first();
  await at(0.3); if (await pc.count()) await clickOn(page, pc, { label: "Print check", hold: 400, after: 1200 }); else console.log("  no Print check");
  await at(3.1); await cap("Too-thin walls · floating parts · steep overhangs", 4500);
  await at(8.1); await cap("Both trays: no warnings", 2600);
  await at(10.8); { const ex = page.getByRole("button", { name: /^Export …/ }).filter({ visible: true }).first();
    if (await ex.count()) await clickOn(page, ex, { label: "Export: STL or 3MF", hold: 400, after: 1500 }); else console.log("  no Export … button"); }
  await at(14.8); { const c = btn("Calculate"); if (await c.count()) { await clickOn(page, c, { label: "Calculate: rough filament weight", hold: 500, after: 1500 });
      const w = txt("Weight"); if (await w.count()) await pointAt(page, w, { label: "Before you even open the slicer", hold: 2200 }); } else console.log("  no Calculate"); }
  await shot("export"); await at(20.0);
  { const x = page.getByRole("button", { name: /^Close/ }).filter({ visible: true }).first(); if (await x.count()) await x.click().catch(() => {}); else await page.keyboard.press("Escape"); await sleep(600); }
  await cap("Print it floor down: no supports needed", 4000);
  await at(25.9); await cap("P2S · 0.2 mm standard · PLA: tree ≈ 2 h 43 min, 92 g", 8500);
  await at(37.4); await cap("Gingerbread man ≈ 1 h 50 min, 69 g", 4500);
  await finish({ spin: true });
};
S.SHOWCASE = async () => { // used for HOOK and RECAP
  await buildTray(TREE, 180, { name: "Tree tray", color: "#2f8f4e", dividers: true, x: -95 });
  await buildTray(GB, 170, { name: "Gingerbread tray", color: "#b5651d", x: 100 });
  await select([]); await view("front-right-top", 1); await frameObj({ fill: 0.62, ms: 300 }); await cursor(false);
  await start("SHOWCASE"); await orbit(page, { from: { x: W * 0.3, y: H * 0.8 }, dx: W * 0.22, ms: 12000 }); await sleep(2500);
  await orbit(page, { from: { x: W * 0.6, y: H * 0.8 }, dx: -W * 0.22, ms: 12000 }); await finish({ target: 30 });
};

const want = process.argv.slice(2); const names = want.length ? want : Object.keys(S);
for (const n of names) {
  if (!S[n]) { console.log("no scene", n); continue; }
  console.log("SCENE", n); await reset();
  try { await S[n](); } catch (e) { console.log("  FAILED", n, String(e).slice(0, 300)); try { await rec?.stop(path.join(OUT, `${fsafe(n)}.failed.mp4`)); } catch {} await shot(`fail-${fsafe(n)}`); }
  await shot(`end-${fsafe(n)}`);
}
await browser.close(); lay.close(); process.exit(0);
