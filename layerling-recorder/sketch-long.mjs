import { execFileSync } from "node:child_process";
// Footage for "Draw Your Own Parts in Layerling: Sketch, Extrude and Revolve" (Long 16:9, Layerling 1.191).
// One clip per voice section, real Layerling UI + fake cursor. Usage: node sketch-long.mjs [SCENE ...]
// Clips -> video-scripts/layerling-sketch-extrude-revolve/footage/<SCENE>.mp4
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, caption, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-sketch-extrude-revolve";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/sk-shots";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, "layerling-sketch-extrude-revolve-voiceover.sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });
SLOT.SHOWCASE = 30;

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const tab = (n) => page.getByRole("tab", { name: n, exact: true }).filter({ visible: true }).first();
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const lastObj = async (n = 0) => { for (let i = 0; i < 40; i++) { const o = await objs(); if (o.length > n) return o.at(-1); await sleep(250); } throw new Error("no new body"); };
const upd = (a) => lay.call("layerling_update_object", a);
const fc = (fn, arg) => page.evaluate(fn, arg);
await page.addStyleTag({ content: `.transform-overlay{display:none!important}` });
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const select = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };
const zoom = (x, y, ticks, ms = 1400) => zoomAt(page, x, y, { ticks, ms, cursor: false });
async function view(face, out = 1) { await lay.call("layerling_capture_image", { face }); await sleep(700); for (let i = 0; i < out; i++) { await btn("Zoom out").click().catch(() => {}); await sleep(250); } }
const cap = (t, hold = 2200) => caption(page, t, { x: W * 0.30, y: H * 0.9, hold });
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const lab = (t) => fc((t) => { const p = window.__fc.pos(); window.__fc.label(t, { x: p.x - 10, y: p.y + 62, width: 0, height: 0 }); }, t);
await page.addStyleTag({ content: `#hb{position:fixed;right:0;bottom:0;width:2px;height:2px;z-index:2147483647;pointer-events:none;animation:hb .5s steps(2) infinite}@keyframes hb{0%{background:#fbf6ef}100%{background:#fbf6f0}}` });
await page.evaluate(() => { const d = document.createElement("div"); d.id = "hb"; document.body.appendChild(d); });

// sketch sheet at default zoom: 4.94 px per mm, origin at (960, 586), y up
const SC = 4.94, OX = 960, OY = 586; const P = (x, y) => [OX + x * SC, OY - y * SC];
const STAND = [[90, 0], [6, 90], [30, 180], [70, 65], [15, 180], [70, 245], [15, 180], [10, 90], [5, 180], [10, 270], [25, 180]];
const S0 = [-40, -11];
const VASE_SIDE = [[-22, 15], [-33, 40], [-14, 70], [-17, 80]];

// ---------- helpers ----------
async function reset() {
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(120); }
  const cancel = btn("Cancel"); if (await cancel.count()) { await cancel.click().catch(() => {}); await sleep(600); }
  if (await tab("3D editor").count()) { await tab("3D editor").click().catch(() => {}); await sleep(600); }
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); await cursor(true); await sleep(400);
}
/** number field on the same row as a text label (inspector / panels) */
/** find one visible input in a single page call (fast) and tag it; test is a function source run in the page with the given vars */
async function inputNear(test, vars) {
  return page.evaluate(([src, vars]) => { const f = new Function(...Object.keys(vars), "return " + src)(...Object.values(vars)); const tag = "r" + Math.random().toString(36).slice(2, 8);
    for (const i of document.querySelectorAll("input")) { if (!i.offsetParent) continue; if (f(i)) { i.setAttribute("data-rec", tag); return tag; } } return null; }, [test.toString(), vars]);
}
async function field(text, value, { label, after = 1500, scope = page, hold = 500, delay = 160 } = {}) {
  const t = scope.getByText(text, { exact: true }).filter({ visible: true }).first();
  await t.scrollIntoViewIfNeeded().catch(() => {}); await sleep(300);
  const lb = await t.boundingBox(); if (!lb) { console.log("  no label", text); return; }
  const tag = await inputNear((i) => { const b = i.getBoundingClientRect(); return i.type === "text" && Math.abs(b.y + b.height / 2 - CY) < 16 && b.x > LX; }, { CY: lb.y + lb.height / 2, LX: lb.x });
  if (tag) await typeInto(page, page.locator(`input[data-rec="${tag}"]`), String(value), { label: label ?? `${text}: ${value}`, after, hold, delay }); else console.log("  no field", text);
}
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
async function typeLine(L, A, slow) {
  const d = slow ? 110 : 25;
  await page.keyboard.type(String(L), { delay: d }); await sleep(slow ? 350 : 60);
  await page.keyboard.press("Tab"); await sleep(slow ? 250 : 40);
  await page.keyboard.type(String(A), { delay: d }); await sleep(slow ? 450 : 60);
  await page.keyboard.press("Enter"); await sleep(slow ? 650 : 120);
}
const resetView = async () => { await sleep(600); await btn("Reset sketch view").click().catch(() => {}); await sleep(1800); };
async function sketchExtrude(quiet) { if (quiet) { await tab("Sketch").click(); await sleep(1000); await btn("Extrude sketch").click(); } else { await clickOn(page, tab("Sketch"), { label: "Sketch", after: 900 }); await clickOn(page, btn("Extrude sketch"), { label: "Extrude sketch", after: 1200 }); } await sleep(1200); await resetView(); }
/** Smoothly frame the model in the middle of the 3D view: zoom out until it is fully visible, pan it to the centre (middle-drag), then zoom to about 55% of the view. */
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
  // one calibration tick tells us how much a wheel tick scales, then glide the rest
  const size = (q) => Math.max((q[2] - q[0]) / (RX1 - RX0), (q[3] - q[1]) / (RY1 - RY0));
  const s0 = size(b); const dir = s0 > fill ? -1 : 1;
  await zoomAt(page, cx, cy, { ticks: dir, ms: 60, cursor: false }); await sleep(200); const b2 = await box(); if (!b2) return;
  const per = Math.log(size(b2) / s0); if (!isFinite(per) || Math.abs(per) < 0.005) return;
  const n = Math.round(Math.log(fill / size(b2)) / per);
  if (n > 0) await zoomAt(page, cx, cy, { ticks: dir * Math.min(n, 30), ms, cursor: false });
  await sleep(300);
}

async function drawStand(slow, onLine) {
  if (slow) await clickOn(page, btn("Line"), { label: "Line", after: 500 }); else { await btn("Line").click(); await sleep(200); }
  const [sx, sy] = P(...S0);
  if (slow) await clickAt(page, sx, sy, { labelDy: 62, label: "First point", hold: 500, after: 600 }); else { await page.mouse.click(sx, sy); await sleep(150); }
  for (let i = 0; i < STAND.length; i++) { await onLine?.(i); await typeLine(...STAND[i], slow && i < 6); }
}
async function closeStand(slow) { const [sx, sy] = P(...S0); if (slow) await clickAt(page, sx, sy, { labelDy: 62, label: "Click the first point: closed", hold: 800, after: 900 }); else { await page.mouse.click(sx, sy); await sleep(500); } }
/** circle hole: drag Circle from Add sketch shape to (x, y), select it, size 6 */
async function circleAt(x, y, slow, size = 6) {
  if (slow) await clickOn(page, btn("Add sketch shape"), { label: "Add sketch shape", after: 700 }); else { await btn("Add sketch shape").click(); await sleep(500); }
  const c = page.getByText("Circle", { exact: true }).filter({ visible: true }).first(); const cb = await c.boundingBox();
  const [tx, ty] = P(x, y);
  if (slow) { await fc(([a, b]) => window.__fc.move(a, b, 600), [cb.x + 20, cb.y + 10]); await sleep(650); await lab("Drag a circle into place"); }
  await page.mouse.move(cb.x + 20, cb.y + 10); await page.mouse.down();
  if (slow) { await page.mouse.move(tx, ty, { steps: 40 }); await fc(([a, b]) => window.__fc.set(a, b), [tx, ty]); } else await page.mouse.move(tx, ty, { steps: 8 });
  await page.mouse.up(); await sleep(slow ? 900 : 400);
  if (slow) await clickAt(page, tx, ty, { labelDy: 62, label: "Click it to select", hold: 400, after: 700 }); else { await page.mouse.click(tx, ty); await sleep(400); }
  await sizePills(size, slow); await setXY(x, y, slow);
}
async function sizePills(v, slow) {
  for (let k = 0; k < 2; k++) {
    const bx = await page.evaluate(() => { const el = [...document.querySelectorAll("body *")].find((e) => e.children.length === 0 && (e.textContent || "").trim() === "20.00"); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
    if (!bx) { console.log("  no size pill"); break; }
    if (slow) await clickAt(page, bx.x, bx.y, { labelDy: 62, label: k ? "" : "Click the size and type 6", hold: 300, after: 300 }); else { await page.mouse.click(bx.x, bx.y); await sleep(200); }
    await page.keyboard.press("Control+a"); await page.keyboard.type(String(v), { delay: slow ? 90 : 0 }); await page.keyboard.press("Enter"); await sleep(slow ? 700 : 250);
  }
}
async function dupHole(x, y, slow) { if (slow) await lab("Ctrl+D: a copy"); await page.keyboard.press("Control+d"); await sleep(900); await setXY(x, y, slow); }
async function setXY(x, y, slow) {
  const inp = page.locator("input[type=text]").filter({ visible: true }); const row = [];
  for (let j = 0; j < await inp.count(); j++) { const b = await inp.nth(j).boundingBox(); if (b && b.y > 112 && b.y < 165 && b.x > 1100) row.push([b.x, inp.nth(j)]); }
  row.sort((a, b) => a[0] - b[0]);
  if (row.length < 2) { console.log("  no X/Y fields"); return; }
  for (const [k, v] of [[0, x], [1, y]]) { const el = row.at(-2 + k)[1]; if (slow) await typeInto(page, el, String(v), { label: `${k ? "Y" : "X"} ${v} mm`, after: 700 }); else { await el.fill(String(v)); await el.press("Enter"); await sleep(250); } }
}async function buildStand() { // state: finished stand body, 70 wide (no recording)
  await sketchExtrude(true); await drawStand(false); await closeStand(false);
  await btn("Select").click(); await sleep(200);
  await circleAt(23.1, 17.7, false); await dupHole(31.5, 35.8, false); await page.keyboard.press("Escape");
  await btn("Finish sketch").click(); await sleep(2500);
  const id = (await lastObj()).id; await upd({ id, name: "Phone stand", height: 70, color: "#3b82f6" }); return id;
}
async function drawVase(slow, stroke = false) {
  const go = async (b, l) => { if (slow) await clickOn(page, btn(b), { label: l ?? b, after: 500 }); else { await btn(b).click(); await sleep(200); } };
  const pt = async (p, l) => { const [x, y] = P(...p); if (slow) await clickAt(page, x, y, { labelDy: 62, label: l ?? "", hold: l ? 500 : 150, after: 450 }); else { await page.mouse.click(x, y); await sleep(150); } };
  await go("Line"); await pt([0, 0], "On the axis, at the ground"); await pt([-28, 0], "Out along the ground");
  await go("Smooth Curve"); for (const [i, p] of VASE_SIDE.entries()) await pt(p, slow ? ["Waist", "Belly", "Neck", "Lip"][i] : undefined);
  if (stroke) { const [x, y] = P(...VASE_SIDE.at(-1)); await page.mouse.dblclick(x, y); await sleep(600); return; }
  await go("Line"); await pt([0, 80], "Across to the axis"); await pt([0, 0], "Down the axis: closed");
}
async function buildVase(name = "Vase", x = 0) {
  await tab("Sketch").click(); await sleep(1000); await btn("Revolve sketch").click(); await sleep(1500); await resetView();
  await drawVase(false); await btn("Finish revolve").click(); await sleep(3000);
  const id = (await lastObj()).id; await upd({ id, name, color: "#22c55e", x }); return id;
}
async function buildStar(x = 0) {
  await sketchExtrude(true); await btn("Add sketch shape").click(); await sleep(500);
  await page.getByText("Star", { exact: true }).filter({ visible: true }).first().click(); await sleep(600);
  await btn("Finish sketch").click(); await sleep(2500);
  const id = (await lastObj()).id; await upd({ id, name: "Twisted star", width: 60, depth: 60, height: 120, color: "#f97316", x }); return id;
}

// ---------- recording ----------
let rec = null, t0 = 0, cur = "";
const fsafe = (n) => n.replace(/[^A-Za-z0-9 ,.-]+/g, "_");
async function start(name) { cur = name; rec = await startRecording(page, path.join(OUT, "frames", fsafe(name))); t0 = Date.now(); await sleep(300); }
async function finish({ target = SLOT[cur], spin = false } = {}) {
  await fc(() => { window.__fc?.ring(null); window.__fc?.label(null); });
  let dir = 1;
  while ((Date.now() - t0) / 1000 < target + 0.3) {
    const left = target + 0.3 - (Date.now() - t0) / 1000;
    if (spin && left > 1.2) { const ms = Math.min(3500, left * 1000); await orbit(page, { from: { x: W * 0.4, y: H * 0.88 }, dx: dir * W * 0.03 * (ms / 3500), ms }); dir = -dir; }
    else await sleep(Math.max(50, Math.min(1000, left * 1000)));
  }
  const out = path.join(OUT, `${fsafe(cur)}.mp4`); const info = await rec.stop(out, { tail: 0.4 });
  fs.rmSync(path.join(OUT, "frames", fsafe(cur)), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(26)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
}

// ---------- scenes ----------
const S = {};
S["SKETCH MODE"] = async () => {
  await view("front-right-top", 0);
  await start("SKETCH MODE");
  await pointAt(page, tab("3D editor"), { label: "3D editor", hold: 1200 });
  await clickOn(page, tab("Sketch"), { label: "Sketch", after: 1400 });
  await pointAt(page, btn("Extrude sketch"), { label: "Extrude sketch: pull it straight up", hold: 2600 });
  await pointAt(page, btn("Revolve sketch"), { label: "Revolve sketch: spin it round an axis", hold: 2600 });
  await pointAt(page, btn("Sweep sketch"), { label: "Sweep sketch: along a path", hold: 2400 });
  await clickOn(page, btn("Extrude sketch"), { label: "Extrude sketch", after: 2500 });
  await cap("A flat sheet with a grid: your drawing surface", 3000);
  await shot("sketch-mode"); await finish();
};
S["LINES BY NUMBERS"] = async () => {
  // timed to the v3 voiceover: each step waits for its sentence (seconds from the start of the section)
  const at = async (sec) => { const w = sec * 1000 - (Date.now() - t0); if (w > 0) await sleep(w); else if (w < -300) console.log(`  LATE at ${sec}s by ${(-w / 1000).toFixed(1)}s`); };
  await sketchExtrude(true);
  await start("LINES BY NUMBERS");
  await cap("Drawn from the side, the way it sits on a desk", 2600);
  await at(5.6); await clickOn(page, btn("Line"), { label: "Line", after: 600 });
  let [x, y] = P(-60, 60); await at(7.6); await clickAt(page, x, y, { labelDy: 62, label: "Click: snaps to the grid", hold: 600, after: 500 });
  await at(10.6); await page.keyboard.down("Shift"); [x, y] = P(-30, 75); await page.mouse.move(x, y, { steps: 25 }); await sleep(700); await lab("Shift: 15° steps"); await sleep(1400); [x, y] = P(-25, 60); await page.mouse.move(x, y, { steps: 20 }); await sleep(700); await page.keyboard.up("Shift");
  await page.keyboard.press("Escape"); await sleep(300); await page.keyboard.press("Escape"); await sleep(300);
  await at(15.6); await clickOn(page, btn("Line"), { label: "For exact sizes: type them", after: 400 });
  const [sx, sy] = P(...S0); await at(17.9); await clickAt(page, sx, sy, { labelDy: 62, label: "First point", hold: 600, after: 600 });
  await at(23.6); await cap("Type: length · Tab · angle · Enter", 3400);
  await at(30.4); await cap("0° right · 90° up · 180° left · 270° down", 4600);
  const names = ["base 90 at 0°", "back of base 6 at 90°", "30 at 180°", "back rest 70 at 65°", "top 15 at 180°", "front face 70 at 245°", "slot 15 at 180°", "lip 10 at 90°", "5 at 180°", "10 at 270°", "front of base 25 at 180°"];
  const when = [35.4, 41.3, 44.9, 51.0, 56.9, 59.4, 67.1, 68.6, 69.9, 71.0, 72.1];
  for (let i = 0; i < STAND.length; i++) { await at(when[i]); await lab(names[i]); await typeLine(...STAND[i], i < 6); }
  await at(75.0); await cap("Sums work too: 40+12.5", 3600);
  await at(79.6); await cap("Leave the angle empty: the line follows the mouse", 4400);
  await at(84.9); await cap("Escape closes the fields, the line carries on", 2800);
  await at(87.8); await pointAt(page, btn("Arc"), { label: "Arc: two ends, then a point it passes through", hold: 5000 });
  await shot("lines"); await finish();
};
S["CLOSING THE OUTLINE"] = async () => {
  await sketchExtrude(true); await drawStand(false);
  await start("CLOSING THE OUTLINE");
  await closeStand(true);
  await cap("Closed outline: it can become a solid", 2000);
  await clickOn(page, btn("Select"), { label: "Select (the arrow)", after: 600 });
  const [x, y] = P(20, -5); await clickAt(page, x, y, { labelDy: 62, label: "Click a corner", hold: 700, after: 1500 });
  await cap("Lengths of both lines, and the angle between them", 2600);
  await cap("Click a number to type a new one", 2400);
  await shot("closing"); await finish();
};
S["ROUNDED CORNERS"] = async () => {
  await sketchExtrude(true); await drawStand(false); await closeStand(false); await btn("Select").click(); await sleep(300);
  await start("ROUNDED CORNERS");
  let [x, y] = P(20, -5); await clickAt(page, x, y, { labelDy: 62, label: "The inside corner behind the back rest", hold: 800, after: 600 });
  await clickOn(page, btn("Fillet corner"), { label: "Fillet corner", after: 700 });
  await page.keyboard.press("Control+a"); await page.keyboard.type("3", { delay: 120 }); await lab("Radius 3 mm, then the tick"); await sleep(900); await page.keyboard.press("Enter"); await sleep(1300);
  [x, y] = P(5, -5); await clickAt(page, x, y, { labelDy: 62, label: "", hold: 300, after: 300 });
  await page.keyboard.down("Shift"); [x, y] = P(-10, -5); await clickAt(page, x, y, { labelDy: 62, label: "Shift-click more corners", hold: 700, after: 500 }); await page.keyboard.up("Shift");
  await clickOn(page, btn("Fillet corner"), { label: "Fillet corner: same radius for all", after: 700 });
  await page.keyboard.press("Control+a"); await page.keyboard.type("2", { delay: 120 }); await sleep(700); await page.keyboard.press("Enter"); await sleep(1300);
  await pointAt(page, btn("Chamfer corner"), { label: "Chamfer corner: a flat bevel instead", hold: 2400 });
  await page.keyboard.press("Escape"); await sleep(300);
  [x, y] = P(5, 15); await zoom(x, y, 3, 1500);
  await shot("rounded"); await finish();
};
S.HOLES = async () => {
  await sketchExtrude(true); await drawStand(false); await closeStand(false); await btn("Select").click(); await sleep(300);
  await start("HOLES");
  await circleAt(23.1, 17.7, true);
  await cap("A circle completely inside the outline: a hole", 2400);
  await dupHole(31.5, 35.8, true); await page.keyboard.press("Escape"); await sleep(600);
  await cap("Only overlapping? No hole: the two shapes merge", 3000);
  await shot("holes"); await finish();
};
S["FINISH SKETCH"] = async () => {
  await sketchExtrude(true); await drawStand(false); await closeStand(false); await btn("Select").click(); await sleep(200);
  await circleAt(23.1, 17.7, false); await dupHole(31.5, 35.8, false); await page.keyboard.press("Escape");
  await start("FINISH SKETCH");
  await clickOn(page, btn("Finish sketch"), { label: "Finish sketch", after: 2600 });
  const id = (await lastObj()).id; await upd({ id, name: "Phone stand" }); await select([id]);
  await field("Height", 70, { label: "Height 70 = how wide the stand is", after: 2200, scope: insp() });
  await select([]); await sleep(300); await frameObj({ ms: 2200 });
  await cap("Lying on its side, the way it prints · 90 × 70 × 70 mm (3.5 × 2.8 × 2.8 in)", 3600);
  const exp = page.locator("button").filter({ visible: true }).filter({ has: page.locator("svg") });
  let ex = null; for (let i = 0; i < await exp.count(); i++) { const b = await exp.nth(i).boundingBox(); if (b && b.x > 1820 && b.y < 70) { ex = exp.nth(i); break; } }
  if (ex) await pointAt(page, ex, { label: "Export: STL or 3MF", hold: 2600 }); else console.log("  no export button");
  await shot("finish"); await finish({ spin: true });
};
S["CHANGING IT LATER"] = async () => {
  const id = await buildStand(); await select([id]); await view("front-right-top", 2);
  await start("CHANGING IT LATER");
  await clickOn(page, insp().getByText("Edit sketch", { exact: true }).first(), { label: "Edit sketch (or double-click)", after: 2200 });
  await btn("Select").click().catch(() => {}); await sleep(200);
  let [a, b] = P(28, 68); let [c, d] = P(58, 50);
  await page.mouse.move(a, b); await page.mouse.down(); await page.mouse.move(c, d, { steps: 25 }); await page.mouse.up(); await sleep(700);
  await lab("Box-select the top two points"); await sleep(800);
  [a, b] = P(49.6, 58.4); [c, d] = P(49.6, 68.4);
  await page.mouse.move(a, b, { steps: 10 }); await page.mouse.down(); await page.mouse.move(c, d, { steps: 30 }); await page.mouse.up(); await sleep(700);
  await lab("Drag them up 10 mm"); await sleep(900);
  await clickOn(page, btn("Finish sketch"), { label: "Finish sketch: rebuilt", after: 2600 });
  await select([]); await sleep(300); await frameObj(); await cap("Same body, taller back rest", 2400);
  await cap("Several outlines in one sketch? Separate Parts gives each its own body", 3200);
  await shot("changing"); await finish({ spin: true });
};
S["TAPER AND TWIST"] = async () => {
  // timed to the v4 voice (seconds from the start of the section)
  const at = async (sec) => { const w = sec * 1000 - (Date.now() - t0); if (w > 0) await sleep(w); else if (w < -300) console.log(`  LATE at ${sec}s by ${(-w / 1000).toFixed(1)}s`); };
  { // open the Taper and Twist & Lean panels on a throwaway star, so they are already open during the take
    const tmp = await buildStar(); await select([tmp]); await sleep(500);
    for (const h of ["Taper", "Twist & Lean"]) { const fld = h === "Taper" ? "Top Length" : "Twist"; if (!(await insp().getByText(fld, { exact: true }).first().isVisible().catch(() => false))) { await insp().getByText(h, { exact: true }).first().click().catch(() => {}); await sleep(400); } }
    await lay.call("layerling_delete_objects", { ids: [tmp] }); await sleep(400);
  }
  await view("front-right-top", 4);
  await sketchExtrude(true);
  await start("TAPER AND TWIST");
  await at(1.2); await clickOn(page, btn("Add sketch shape"), { label: "Add sketch shape", hold: 250, after: 250 });
  await field("Sides / points", 6, { label: "Sides / points: 6, before you add it", after: 250, hold: 250, delay: 80 });
  await clickOn(page, page.getByText("Star", { exact: true }).filter({ visible: true }).first(), { label: "Star", hold: 250, after: 250 });
  await at(5.4); await clickOn(page, btn("Finish sketch"), { label: "Finish sketch", hold: 250, after: 300 });
  const id = (await lastObj()).id; await upd({ id, name: "Twisted star", width: 60, depth: 60, height: 120, color: "#f97316" }); await select([id]);
  await at(7.6); if (!(await insp().getByText("Top Length", { exact: true }).first().isVisible().catch(() => false))) await clickOn(page, insp().getByText("Taper", { exact: true }).first(), { label: "Taper", hold: 250, after: 150 });
  await field("Top Length", 30, { label: "Taper: top smaller than the bottom", after: 300, scope: insp(), hold: 250, delay: 80 });
  if (!(await insp().getByText("Twist", { exact: true }).first().isVisible().catch(() => false))) await clickOn(page, insp().getByText("Twist & Lean", { exact: true }).first(), { label: "Twist & Lean", hold: 250, after: 150 });
  await field("Twist", 120, { label: "Twist & Lean: twist 120°", after: 400, scope: insp(), hold: 250, delay: 80 });
  await at(14.1); await select([]); await cap("One flat star, tapered and twisted", 2800);
  await at(17.0); await cap("Print it in your slicer's vase mode", 3300);
  await at(20.5); await cap("The sketch is still there: drag the star's points later", 4500);
  await shot("taper"); await finish({ spin: true });
};
S.REVOLVE = async () => {
  await start("REVOLVE");
  await clickOn(page, tab("Sketch"), { label: "Sketch", after: 900 });
  await clickOn(page, btn("Revolve sketch"), { label: "Revolve sketch", after: 1800 }); await resetView();
  await cap("Draw half the side view, LEFT of the axis", 2600);
  await pointAt(page, page.getByText("3D preview", { exact: false }).filter({ visible: true }).first(), { label: "Live 3D preview", hold: 1800 });
  await drawVase(true);
  await cap("Flat bottom, flat top, smooth side", 2600);
  await clickOn(page, btn("Finish revolve"), { label: "Finish revolve", after: 2600 });
  const id = (await lastObj()).id; await upd({ id, name: "Vase", color: "#22c55e" }); await select([]);
  await zoom(W * 0.5, H * 0.45, -6, 1600);
  const pc = page.getByRole("button", { name: /Print check/i }).filter({ visible: true }).first();
  if (await pc.count()) await clickOn(page, pc, { label: "Print check: steep slopes show up", after: 4000 }); else console.log("  no Print check");
  await page.keyboard.press("Escape").catch(() => {});
  await shot("revolve"); await finish({ spin: true });
};
S["THIN WALLS"] = async () => {
  const at = async (sec) => { const w = sec * 1000 - (Date.now() - t0); if (w > 0) await sleep(w); else if (w < -300) console.log(`  LATE at ${sec}s by ${(-w / 1000).toFixed(1)}s`); };
  const hid = await buildVase("Vase hollow", 3000);
  for (let k = 0; k < 4; k++) { try { await lay.call("layerling_hollow_object", { id: hid, thickness: 2, openings: "top" }); break; } catch (e) { console.log("  hollow retry", String(e).slice(0, 80)); await sleep(1500); } }
  const id = await buildVase(); await select([id]); await view("front-right-top", 1); await frameObj({ fill: 0.5, ms: 300 });
  await start("THIN WALLS");
  await at(0.4); await lay.call("layerling_set_section_view", { enabled: true, axis: "x", offset: 0, flipped: true, cutFace: "fill", showPlane: false }).catch(() => {});
  await cap("Solid all the way through", 2600);
  await at(4.4); await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  const hb = page.getByRole("button", { name: /^Hollow/ }).filter({ visible: true }).first();
  await at(5.5); if (await hb.isVisible().catch(() => false)) await Promise.race([pointAt(page, hb, { label: "Way 1: the Hollow tool", hold: 2600 }), sleep(3300)]); else { console.log("  no Hollow button"); await cap("Way 1: the Hollow tool", 2600); }
  await at(9.0); { await upd({ id, x: 3000 }); await upd({ id: hid, x: 0 }); await select([]); }
  await sleep(300); await lay.call("layerling_set_section_view", { enabled: true, axis: "x", offset: 0, flipped: true, cutFace: "fill", showPlane: false }).catch(() => {});
  await cap("Hollow: 2 mm wall, open top", 3000);
  await at(14.0); await cap("Edit the sketch later and the hollow is dropped", 3300);
  await at(17.6); await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  await at(18.0); await clickOn(page, tab("Sketch"), { label: "Way 2: in the sketch", hold: 400, after: 400 });
  await clickOn(page, btn("Revolve sketch"), { label: "Revolve sketch", hold: 300, after: 400 }); await btn("Reset sketch view").click().catch(() => {}); await sleep(700);
  await at(21.0); const capP = cap("One open line, left of the axis, not closed", 3200);
  await at(23.6); await clickOn(page, btn("Line"), { label: "Line", hold: 250, after: 150 });
  let [x, y] = P(0, 0); await clickAt(page, x, y, { labelDy: 62, label: "On the axis", hold: 300, after: 150 });
  [x, y] = P(-28, 0); await clickAt(page, x, y, { labelDy: 62, label: "The floor", hold: 300, after: 150 });
  await at(26.6); await clickOn(page, btn("Smooth Curve"), { label: "Smooth Curve: the side", hold: 250, after: 150 });
  for (const p of VASE_SIDE.slice(0, -1)) { [x, y] = P(...p); await clickAt(page, x, y, { hold: 80, after: 150 }); }
  [x, y] = P(...VASE_SIDE.at(-1)); await page.mouse.move(x, y, { steps: 8 }); await page.mouse.dblclick(x, y); await sleep(400);
  await capP; await at(30.2); await clickOn(page, btn("Stroke"), { label: "Stroke", hold: 300, after: 500 });
  await at(32.8);
  { const tag = await inputNear((i) => { const b = i.getBoundingClientRect(); return i.type !== "checkbox" && b.x > 1560 && b.y > 150 && b.y < 260; }, {});
    if (tag) await typeInto(page, page.locator(`input[data-rec="${tag}"]`), "2", { label: "Build as a stroke is ticked · width 2 mm", after: 800, hold: 300, delay: 90 }); else console.log("  no stroke width"); }
  await at(38.4); await cap("Wall and floor in one band, spun round", 4200);
  await at(45.0); await cap("Part of the sketch, so it stays when you edit", 3200);
  await at(48.3); await cap("Holding water? Fill a print and check for leaks first", 4200);
  await shot("thin"); await finish();
};
S.SMOOTHNESS = async () => {
  const id = await buildVase(); await upd({ id, width: 160, depth: 160, height: 190 }).catch(() => {}); await select([id]); await view("front-right-top", 1);
  await start("SMOOTHNESS");
  await zoom(W * 0.4, H * 0.45, 4, 1500);
  await cap("Round faces are cut into small flat pieces", 2400);
  const sel = insp().locator("select").filter({ visible: true });
  for (const v of ["Fine", "Extra fine"]) { const s = sel.first(); await s.scrollIntoViewIfNeeded().catch(() => {}); await pointAt(page, s, { label: `Smoothness: ${v}`, hold: 600 }); await s.selectOption({ label: v }).catch((e) => console.log("  sel", String(e).slice(0, 80))); await sleep(2600); }
  await zoom(W * 0.4, H * 0.45, -4, 1200);
  // coil
  await lay.call("layerling_delete_objects", { ids: [id] });
  await tab("Sketch").click(); await sleep(900); await btn("Revolve sketch").click(); await sleep(1300); await resetView();
  await btn("Select").click().catch(() => {}); await circleAt(-15, 5, false, 5); await page.keyboard.press("Escape");
  await clickOn(page, btn("Finish revolve"), { label: "Finish revolve", after: 2400 });
  const cid = (await lastObj()).id; await upd({ id: cid, name: "Coil", color: "#a855f7" }); await select([cid]);
  await field("Pitch", 8, { label: "Pitch 8: a coil", after: 1500, scope: insp() });
  await field("Turns", 6, { label: "Turns 6", after: 2200, scope: insp() });
  await select([]); await shot("smooth"); await finish({ spin: true });
};
S["ONE SKETCH, TWO BODIES"] = async () => {
  const id = await buildStand(); await select([id]); await view("front-right-top", 2);
  await start("ONE SKETCH, TWO BODIES");
  await clickOn(page, insp().getByText("Edit sketch", { exact: true }).first(), { label: "Edit sketch", after: 1800 }); await resetView();
  const badge = page.locator(".sketch-mode-badge select").first();
  await pointAt(page, badge, { label: "The badge says what it becomes", hold: 1800 });
  await badge.selectOption({ label: "Revolve sketch" }); await fc(() => window.__fc.label("Revolve sketch", { x: 1010, y: 145, width: 0, height: 0 })); await sleep(3000);
  await cap("Same outline, now a round part", 2600);
  await shot("badge"); await finish();
  await btn("Cancel").click().catch(() => {});
};
S.TIPS = async () => {
  await sketchExtrude(true);
  await start("TIPS");
  await clickOn(page, btn("Smooth Curve"), { label: "Few points: smoother curves", after: 400 });
  for (const p of [[-50, 0], [-30, 30], [0, 10], [30, 35], [55, 5]]) { const [x, y] = P(...p); await clickAt(page, x, y, { labelDy: 62, label: "", hold: 120, after: 350 }); }
  { const [x, y] = P(55, 5); await page.mouse.dblclick(x, y); await sleep(600); }
  await pointAt(page, btn("Construction line"), { label: "Construction line: dashed, never part of the solid", hold: 2600 });
  await pointAt(page, btn("Add Image"), { label: "Add Image: trace a drawing or photo", hold: 2400 });
  await cap("Select half a part, then Mirror for the other half", 2800);
  await shot("tips"); await finish();
};
S.SHOWCASE = async () => { // used for HOOK / SETUP / RE-HOOK / PAYOFF / OUTRO
  const st = await buildStand(); await upd({ id: st, x: -90 });
  await buildVase("Vase", 10);
  { const sid = await buildStar(95); await upd({ id: sid, height: 80 }); }
  await select([]); await view("front-right-top", 3); await cursor(false);
  await start("SHOWCASE"); await orbit(page, { from: { x: W * 0.3, y: H * 0.8 }, dx: W * 0.25, ms: 12000 }); await sleep(2500);
  await orbit(page, { from: { x: W * 0.6, y: H * 0.8 }, dx: -W * 0.25, ms: 12000 }); await finish({ target: 30 });
};

const want = process.argv.slice(2); const names = want.length ? want : Object.keys(S);
for (const n of names) {
  if (!S[n]) { console.log("no scene", n); continue; }
  console.log("SCENE", n); await reset();
  try { await S[n](); } catch (e) { console.log("  FAILED", n, String(e).slice(0, 300)); try { await rec?.stop(path.join(OUT, `${fsafe(n)}.failed.mp4`)); } catch {} await shot(`fail-${fsafe(n)}`); }
  await shot(`end-${fsafe(n)}`);
}
await browser.close(); lay.close(); process.exit(0);
