// "Where's the fit test in Layerling?" Short: one continuous take of the REAL UI (normal window, focus mode off),
// every click timed to the voiceover .srt. Writes FW_MAIN.mp4 + fitwhere-marks.json (element boxes + times) for the Remotion camera.
// Usage: node fitwhere-short.mjs [--dry]
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-fit-test-where";
const OUT = `${PROJ}/footage`; fs.mkdirSync(OUT, { recursive: true });
const DRY = process.argv.includes("--dry");
const W = 1080, H = 1920, SCALE = 2;

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, scale: SCALE, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const press = (l) => page.evaluate((l) => document.querySelector(`button[aria-label="${l}"]`)?.click(), l);
// Hide the dev copy's "Update available" pill (viewers on layerling.com don't see it).
await page.addStyleTag({ content: `.fw-hide{display:none!important}` });
const hideUpdate = () => page.evaluate(() => { for (const e of document.querySelectorAll("a,button,div,span")) if (e.children.length < 3 && /^\s*Update available/.test(e.textContent || "")) (e.closest("a,button") || e).classList.add("fw-hide"); });

// ---- scene: a simple bin, back center, so "open any design" shows a design ----
const old = await objs(); if (old.length) await lay.call("layerling_delete_objects", { ids: old.map((o) => o.id) });
await lay.call("layerling_create_shape", { kind: "box", name: "Bin", width: 60, depth: 40, height: 30, x: -55, z: -75, color: "#3b82f6" });
let bin = (await objs()).at(-1).id;
await lay.call("layerling_hollow_object", { id: bin, thickness: 2, openings: "top" });
await lay.call("layerling_select_objects", { ids: [] });
await press("Home view"); await sleep(800);
for (let i = 0; i < 2; i++) { await press("Zoom out"); await sleep(250); }
await hideUpdate();
await sleep(5500); // let the MCP toasts fade before recording

// ---- helpers ----
let rec = null, t0 = 0;
const marks = [];
const now = () => (Date.now() - t0) / 1000 - (rec ? rec.pausedSeconds() : 0);
async function at(t, what) { const d = t - now(); if (d > 0) await sleep(d * 1000); else if (d < -0.15) console.log(`LATE ${what} by ${(-d).toFixed(2)}s`); }
async function boxOf(loc) { const b = await loc.boundingBox(); if (!b) throw new Error("no box"); return b; }
const glide = async (x, y, ms = 650) => { await page.evaluate(([x, y, ms]) => window.__fc.move(x, y, ms), [x, y, ms]); await page.mouse.move(x, y); };
/** Label UNDER the element (house rule: labels sit below the cursor). */
const labelBelow = (text, b) => page.evaluate(([t, b]) => {
  const l = document.getElementById("fc-label"); if (!t) { l.style.opacity = 0; return; }
  l.textContent = t; l.style.opacity = 1; const w = l.offsetWidth;
  l.style.left = Math.max(12, Math.min(innerWidth - w - 12, b.x + b.width / 2 - w / 2)) + "px"; l.style.top = b.y + b.height + 40 + "px";
}, [text, b]);
const ring = (b) => page.evaluate((b) => window.__fc.ring(b), b);
const clear = () => page.evaluate(() => { window.__fc.ring(null); window.__fc.label(null); });
async function show(name, loc, { label, tGlide, ms = 650 }) {
  await at(tGlide, name); const b = await boxOf(loc);
  await ring(b); await glide(b.x + b.width / 2, b.y + b.height / 2, ms);
  if (label) await labelBelow(label, b);
  marks.push({ name, t: +now().toFixed(2), box: b });
  return b;
}
async function click(name, tClick, b) {
  await at(tClick, name + " click");
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  await page.evaluate(([x, y]) => { window.__fc.press(true); window.__fc.ripple(x, y); }, [x, y]);
  await page.mouse.click(x, y); await sleep(110); await page.evaluate(() => window.__fc.press(false));
  marks.push({ name: name + ":click", t: +now().toFixed(2), box: b });
}
const gear = page.locator('button[aria-label="Workspace settings"]').filter({ visible: true }).first();
const dialog = () => page.getByRole("dialog").filter({ hasText: "Workspace settings" }).first();
const wpTab = () => page.getByRole("button", { name: "Workplane", exact: true }).first();
const printerSel = () => page.locator("select").filter({ has: page.locator('option:has-text("No printer")') }).first();
const pp = () => page.locator(".workspace-printer-play").first();
const pinBox = () => page.getByRole("checkbox", { name: /Test pin on a breakaway base/ }).first();
const makeBtn = () => page.getByRole("button", { name: "Make fit test", exact: true }).first();
const val = (v) => pp().getByRole("button", { name: v, exact: true }).first();

// ---- take ----
await page.evaluate(([x, y]) => window.__fc.set(x, y), [W * 0.62, H * 0.62]);
if (!DRY) rec = await startRecording(page, path.join(OUT, "frames", "FW_MAIN"), { maxWidth: W * SCALE, maxHeight: H * SCALE });
t0 = Date.now();
// HOOK + "Open any design first": gentle orbit on the design.
await orbit(page, { from: { x: W * 0.62, y: H * 0.62 }, dx: 60, ms: 3000 });
await orbit(page, { from: { x: W * 0.66, y: H * 0.62 }, dx: -40, ms: 2400 });
// "Then click the little gear in the top right corner of the window." (6.56-9.31)
let b = await show("gear1", gear, { label: "Settings", tGlide: 6.75, ms: 900 });
await click("gear1", 8.55, b); await clear();
await sleep(500); marks.push({ name: "dialog1", t: +now().toFixed(2), box: await boxOf(dialog()) });
// "On the left, click Workplane." (9.49-11.37)
b = await show("workplane1", wpTab(), { label: "Workplane", tGlide: 9.6 });
await click("workplane1", 10.6, b); await clear();
// "Pick your printer in the Printer box..." (11.55-15.12)
b = await show("printer", printerSel(), { label: "Printer", tGlide: 11.7 });
await click("printer", 12.9, b);
await printerSel().selectOption({ label: "Bambu Lab P2S" }); await sleep(300); await clear();
// "Under Printer play, if your bed slides back and forth, check Test pin on a breakaway base." (15.30-20.02)
b = await show("printerplay", pp(), { label: "Printer play", tGlide: 15.35, ms: 500 });
await at(17.4, "pp hold"); await clear();
b = await show("pinbase", pinBox(), { label: "Test pin on a breakaway base", tGlide: 17.5 });
await click("pinbase", 18.9, b); await sleep(300); await clear();
// "Then click Make fit test." (20.20-22.02)
b = await show("make", makeBtn(), { label: "Make fit test", tGlide: 20.25 });
await click("make", 21.25, b); await clear();
// "The window closes and the test sits on your plate." (22.20-24.73)
await glide(W * 0.85, H * 0.8, 600);
await at(23.3, "cut");
rec?.pause();
await press("Home view"); await sleep(700);
await press("Top view"); await sleep(900);
await page.mouse.click(W * 0.5, H * 0.93); await sleep(400); // click empty plate = deselect
await page.evaluate(([x, y]) => window.__fc.set(x, y), [W * 0.85, H * 0.8]);
await sleep(600);
await page.screenshot({ path: `${OUT}/FW_top.png` });
rec?.resume();
marks.push({ name: "topcut", t: +now().toFixed(2) });
// "Seven holes, each a little bigger, and a five millimeter pin." (24.91-28.16): holes measured in the --dry screenshot
const HOLES = JSON.parse(fs.existsSync(`${OUT}/holes.json`) ? fs.readFileSync(`${OUT}/holes.json`, "utf8") : "null");
if (HOLES) {
  await at(24.9, "holes");
  await glide(HOLES.holes[0][0], HOLES.holes[0][1] + 70, 450);
  await glide(HOLES.holes[6][0], HOLES.holes[6][1] + 70, 1700);
  await at(26.9, "pin");
  await glide(HOLES.pin[0], HOLES.pin[1] + 60, 500);
  await labelBelow("5 mm pin", { x: HOLES.pin[0] - 40, y: HOLES.pin[1] + 40, width: 80, height: 40 });
  await at(28.3, "pin off"); await clear();
}
await glide(W * 0.8, H * 0.82, 700);
// READ (30.77-39.09): still; Remotion draws the hole scan.
// SET IT: "Open the gear again, click Workplane, and under Printer play, click that number." (39.27-43.70)
b = await show("gear2", gear, { label: "Settings", tGlide: 39.3, ms: 700 });
await click("gear2", 40.25, b); await clear();
await sleep(450); marks.push({ name: "dialog2", t: +now().toFixed(2), box: await boxOf(dialog()) });
b = await show("workplane2", wpTab(), { label: "Workplane", tGlide: 40.9, ms: 500 });
await click("workplane2", 41.6, b); await clear();
b = await show("v015", val("0.15"), { label: "0.15", tGlide: 42.0, ms: 600 });
await click("v015", 43.2, b); await clear();
// "New lids, snap fits, dovetails and nuts start from it." (43.88-47.03): ring the field
const field = pp().locator("input").first();
b = await show("field", field, { label: "0.15 mm per side", tGlide: 43.9, ms: 500 });
await at(48.6, "field off"); await clear();
// CLOSE: "Change filament? Print the fit test again." (49.21-53.03) close the window
const closeBtn = dialog().getByRole("button", { name: "Close" }).first();
b = await show("close", closeBtn, { tGlide: 49.3, ms: 600 });
await click("close", 50.0, b); await clear();
await glide(W * 0.7, H * 0.6, 700);
// "It's the gear, top right, under Workplane." (53.21-55.59)
b = await show("gear3", gear, { label: "Settings › Workplane", tGlide: 53.25, ms: 800 });
await at(56.8, "end");
fs.writeFileSync(`${OUT}/fitwhere-marks.json`, JSON.stringify({ scale: SCALE, w: W, h: H, marks }, null, 1));
if (rec) {
  const info = await rec.stop(path.join(OUT, "FW_MAIN.mp4"), { tail: 0.3 });
  fs.rmSync(path.join(OUT, "frames", "FW_MAIN"), { recursive: true, force: true });
  console.log(`CLIP FW_MAIN ${info.frames} frames ${info.seconds.toFixed(2)}s`);
}
console.log("MARKS", marks.map((m) => `${m.name}@${m.t}`).join(" "));
await browser.close(); lay.close(); process.exit(0);
