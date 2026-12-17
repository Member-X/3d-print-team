// Footage for "Build Stackable Organizer Boxes" (Layerling 1.195+, Long 16:9). One clip per voice section.
// Usage: node sb-long.mjs [SCENE ...]   Clips -> video-scripts/stacking-box-tutorial/footage/<SCENE>.mp4
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";
import { checkMove } from "./collide.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/stacking-box-tutorial";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/sb";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const VB = "stacking-box-tutorial-voiceover";
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, VB + ".sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.locator(`button[title="${name}"], button[aria-label="${name}"]`).or(page.getByRole("button", { name, exact: true })).filter({ visible: true }).first();
const btnLast = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).last();
const lbl = (t) => page.locator("label", { hasText: t }).or(page.locator("span,div,p", { hasText: new RegExp("^\\s*" + t) }).filter({ hasNot: page.locator("input") })).filter({ visible: true }).first();
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const upd = (a) => lay.call("layerling_update_object", a);
const mk = (a) => lay.call("layerling_create_shape", a);
const last = async () => (await objs()).at(-1).id;
const fc = (fn, arg) => page.evaluate(fn, arg);
await page.addStyleTag({ content: `.transform-overlay{display:none!important} .editor-status{display:none!important}` });
// hide the "Steepest overhang ... need supports" notice (it counts the floating top box of the assembled stack)
await page.evaluate(() => setInterval(() => { for (const e of document.querySelectorAll("div,span,p")) { if (e.children.length < 3 && /^\s*Steepest overhang/.test(e.textContent || "")) { (e.closest("[role=status]") || e.parentElement || e).style.visibility = "hidden"; } } }, 200));
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const select = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };
const BLUE = "#2f7fd1", ORANGE = "#e8a33d";
const AX = -63, BX = 63;

async function reset() {
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(120); }
  for (const name of ["Cancel", "Close lid", "Cancel hollowing"]) { const b = page.getByRole("button", { name, exact: true }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); }
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  await lay.call("layerling_show_overhangs", { enabled: false }).catch(() => {});
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); await cursor(true); await sleep(400);
}
async function show(loc) { await loc.scrollIntoViewIfNeeded().catch(() => {}); await sleep(350); return loc; }
/** Type into the text field on the same row as a label (fields sit right of / just below their label). */
async function field(labelText, value, label) {
  const l = await show(lbl(labelText)); const lb = await l.boundingBox(); const inp = page.locator("input[type=text]").filter({ visible: true });
  for (let i = 0; i < await inp.count(); i++) { const b = await inp.nth(i).boundingBox(); if (b && Math.abs(b.y - lb.y) < 14 && b.x > lb.x) { await typeInto(page, inp.nth(i), String(value), { label: label ?? `${labelText}: ${value}`, after: 700, delay: 90 }); return; } }
  console.log("  no field", labelText);
}
async function press(loc, label, after = 1200) { await clickOn(page, await show(loc), { label, after }); }
async function point(loc, label, hold = 1600) { await show(loc); await pointAt(page, loc, { label, hold }); }

// ---------- recording + narration sync ----------
let rec = null, t0 = 0, cur = "", marks = [], after = 0;
const clk = () => (Date.now() - t0) / 1000 - (rec?.pausedSeconds?.() ?? 0);   // recording clock, minus cut-out pauses
const fsafe = (n) => n.replace(/[^A-Za-z0-9 ,.-]+/g, "_");
let collisions = [];
async function start(name) { cur = name; marks = []; collisions = []; after = 0; rec = await startRecording(page, path.join(OUT, "frames", fsafe(name))); t0 = Date.now(); await sleep(300); }
async function finish(target = SLOT[cur]) {
  await fc(() => { window.__fc?.ring(null); window.__fc?.label(null); });
  let dir = 1;
  while (clk() < target + 0.3) {
    const left = target + 0.3 - clk();
    if (left > 1.2) { const ms = Math.min(3500, left * 1000); await orbit(page, { from: { x: W * 0.4, y: H * 0.88 }, dx: dir * W * 0.03 * (ms / 3500), ms }); dir = -dir; }
    else await sleep(Math.max(50, left * 1000));
  }
  const out = path.join(OUT, `${fsafe(cur)}.mp4`); const info = await rec.stop(out, { tail: 0.4 });
  fs.writeFileSync(path.join(OUT, `${fsafe(cur)}.marks.json`), JSON.stringify({ slot: target, marks }, null, 1));
  fs.rmSync(path.join(OUT, "frames", fsafe(cur)), { recursive: true, force: true });
  fs.writeFileSync(path.join(OUT, `${fsafe(cur)}.collisions.json`), JSON.stringify(collisions, null, 1));
  console.log(`CLIP ${cur.padEnd(20)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)  collisions: ${collisions.length}`);
}
const SRT = fs.readFileSync(path.join(PROJ, VB + ".srt"), "utf8").trim().split(/\r?\n\r?\n/).map((b) => {
  const L = b.split(/\r?\n/); const g = L[1].match(/(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)/).slice(1).map(Number);
  return { s: g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000, e: g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000, text: L.slice(2).join(" ") };
});
const SEC0 = {}; sj.sections.forEach(([n, s]) => { SEC0[n] = s; });
async function say(phrase, lead = 0.3) {
  const s0 = SEC0[cur], end = s0 + SLOT[cur]; const low = phrase.toLowerCase(); let hit = null;
  for (const c of SRT) {
    if (c.e < s0 + after - 0.05 || c.s > end) continue;
    const i = c.text.toLowerCase().indexOf(low); if (i < 0) continue;
    const t = c.s + (c.e - c.s) * (i / Math.max(1, c.text.length)) - s0; if (t + 0.05 < after) continue; hit = t; break;
  }
  if (hit == null) { console.log(`  no phrase "${phrase}" in ${cur}`); return; }
  after = hit; const target = Math.max(0, hit - lead); const now = clk();
  if (target > now) await sleep((target - now) * 1000); else if (now - target > 0.4) console.log(`  LATE "${phrase}" by ${(now - target).toFixed(1)}s`);
  marks.push({ phrase, target: +target.toFixed(2), actual: +(clk()).toFixed(2) });
}
const lab = (t) => fc(([t, x, y]) => t ? window.__fc?.label(t, { x, y, width: 0, height: 0 }) : window.__fc?.label(null), [t, W * 0.3, H * 0.86]);
const cap = async (t, ms = 1800) => { await lab(t); await sleep(ms); await lab(null); };

// ---------- camera ----------
async function frameObj({ fill = 0.55, ms = 1800, wide = false, region = null } = {}) {
  // region [x0, x1] frames the solid model inside part of the screen (e.g. leave room on the right for a see-through preview)
  const RX0 = region ? region[0] : 80, RY0 = 130, RX1 = region ? region[1] : wide ? W - 30 : 1440, RY1 = H - 60;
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
  for (let round = 0; round < 5; round++) {
    const s0 = size(b); if (Math.abs(Math.log(s0 / fill)) < 0.08) break;
    const dir = s0 > fill ? -1 : 1;
    await zoomAt(page, cx, cy, { ticks: dir * 2, ms: 80, cursor: false }); await sleep(150); const b2 = await boxOf(); if (!b2) return;
    const per = Math.log(size(b2) / s0) / 2; if (!isFinite(per) || Math.abs(per) < 0.003) break;
    const n = Math.round(Math.log(fill / size(b2)) / per);
    if (n > 0) await zoomAt(page, cx, cy, { ticks: dir * Math.min(n, 60), ms: round === 0 ? ms : 250, cursor: false });
    await sleep(200); b = await boxOf(); if (!b) return;
    const mx = (b[0] + b[2]) / 2, my = (b[1] + b[3]) / 2;
    if (Math.hypot(mx - cx, my - cy) > 20) { await page.mouse.move(mx, my); await page.mouse.down({ button: "middle" }); await page.mouse.move(cx, cy, { steps: 8 }); await page.mouse.up({ button: "middle" }); await sleep(150); b = await boxOf(); if (!b) return; }
  }
  await sleep(300);
}
async function setCam(face = "front-right-top", fill = 0.55, wide = true) { await select([]); await lay.call("layerling_capture_image", { face }); await sleep(600); await frameObj({ fill, ms: 300, wide }); }
async function look(face, fill = 0.6, ms = 900, wide = false) { await lay.call("layerling_capture_image", { face }); await sleep(500); await frameObj({ fill, ms, wide }); }
async function showcase(fill = 0.6) {
  for (const name of ["Cancel", "Close lid"]) { const b = page.getByRole("button", { name, exact: true }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); }
  await select([]); await cursor(false); await frameObj({ fill, ms: 1400, wide: true });
  await orbit(page, { from: { x: W * 0.5, y: H * 0.85 }, dx: -W * 0.12, ms: 4500 }); await sleep(600); await cursor(true);
}
/** Slide an object smoothly by (x, z, e) over `ms`. */
async function slide(id, d, ms = 1200) {
  const all = await objs(); const o = all.find((q) => q.id === id); if (!o) return; const p0 = o.position; const n = Math.max(6, Math.round(ms / 70));
  for (const h of checkMove(all, id, d)) { const c = { clip: cur, moving: o.name, into: h.otherName, depthMm: h.depth, atFraction: h.at, move: d }; collisions.push(c); console.log(`  COLLISION ${o.name} -> ${h.otherName} ${h.depth} mm deep (${Math.round(h.at * 100)}% of the move)`); }
  for (let i = 1; i <= n; i++) { const t = i / n, e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    await upd({ id, x: p0.x + (d.x || 0) * e, z: p0.z + (d.z || 0) * e, elevation: p0.elevation + (d.e || 0) * e }); }
}

/** Zoom toward a point of the model (fx, fy as fractions of its on-screen box), hold, zoom back. */
/** Close-up on the bottom-right corner of the model: the corner stays the bbox's bottom-right point while zooming,
 *  so re-measure and re-centre it after every small zoom step (the camera lags mouse moves, one big move misses). */
async function zoomCorner(ticks, holdFn) {
  rec?.pause();   // the camera moves on the way in look jumpy: cut straight to the close-up
  const RX0 = 80, RY0 = 130, RX1 = 1440, RY1 = H - 60, cx = (RX0 + RX1) / 2, cy = (RY0 + RY1) / 2;
  const bbox = async () => { const f = path.join(SHOTS, "_zc.png"); await page.screenshot({ path: f }); return JSON.parse(execFileSync("python", ["objbox.py", f, RX0, RY0, RX1, RY1].map(String)).toString().trim() || "null"); };
  const pan = async (ax, ay, bx2, by2, steps = 14) => { await page.mouse.move(ax, ay); await page.mouse.down({ button: "middle" }); await page.mouse.move(bx2, by2, { steps }); await page.mouse.up({ button: "middle" }); await sleep(350); };
  let done = 0; const step = 5;
  while (done < ticks) {
    const b = await bbox(); if (!b) break;
    const tx = b[2] - 4, ty = b[3] - 4; if (Math.hypot(tx - cx, ty - cy) > 10) await pan(tx, ty, cx, cy);
    const n = Math.min(step, ticks - done); await zoomAt(page, cx, cy, { ticks: n, ms: 260, cursor: false }); done += n; await sleep(300);
  }
  { const b = await bbox(); if (b) { const tx = b[2] - 4, ty = b[3] - 4; if (Math.hypot(tx - cx, ty - cy) > 10) await pan(tx, ty, cx, cy, 20); } }
  const f = path.join(SHOTS, "_zc_hold.png"); await page.screenshot({ path: f });   // proof frame for the review
  rec?.resume(); await page.mouse.move(cx + 1, cy + 1);
  await holdFn?.();
}
async function zoomPart(fx, fy, ticks, holdFn) {
  const f = path.join(SHOTS, "_zp.png"); await page.screenshot({ path: f });
  const bb = JSON.parse(execFileSync("python", ["objbox.py", f, 80, 130, 1440, H - 60].map(String)).toString().trim() || "null"); if (!bb) return holdFn?.();
  const x = bb[0] + (bb[2] - bb[0]) * fx, y = bb[1] + (bb[3] - bb[1]) * fy;
  // pan the target point to the middle of the view first, then zoom at the middle (zooming "at" a point drifts toward the centre)
  const cx = (80 + 1440) / 2, cy = (130 + H - 60) / 2;
  const pan = async (ax, ay, bx2, by2) => { await page.mouse.move(ax, ay); await page.mouse.down({ button: "middle" }); await page.mouse.move(bx2, by2, { steps: 30 }); await page.mouse.up({ button: "middle" }); await sleep(150); };
  await pan(x, y, cx, cy);
  await zoomAt(page, cx, cy, { ticks, ms: 1400, cursor: false }); await holdFn?.(); await zoomAt(page, cx, cy, { ticks: -ticks, ms: 900, cursor: false });
  await pan(cx, cy, x, y);
}

// ---------- the design, built quietly (for presets and beauty shots) ----------
async function boxA({ hollow = true } = {}) {
  await mk({ kind: "box", name: "Box A", width: 120, depth: 80, height: 45, x: AX, z: 0, color: BLUE }); const id = await last();
  if (hollow) await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top", stack: 4, stackGrip: 30, dividersX: 1, dividersZ: 1, timeoutMs: 60000 });
  return (await objs()).find((o) => o.name === "Box A")?.id ?? await last();
}
async function boxB({ x = BX, e = 0, hollow = true } = {}) {
  await mk({ kind: "box", name: "Box B", width: 120, depth: 80, height: 30, x, z: 0, elevation: e, color: ORANGE }); const id = await last();
  if (hollow) await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top", stack: 4, stackGrip: 30, dividersX: 2, dividersZ: 1, timeoutMs: 60000 });
  return (await objs()).find((o) => o.name === "Box B")?.id ?? await last();
}
async function lidOn(bId) {
  const r = await lay.call("layerling_make_lid", { ids: [bId], type: "plug", stackTop: true, latches: 2, latchBack: true, centreOnPlate: false, timeoutMs: 90000 });
  return { lid: r.object.id, clips: r.latches?.clips?.id, box: r.body.id };
}
/** Latch on one side wall (side +1 right, -1 left), pins fixed: upper pin = copy of the lower one, 24 mm up. */
async function sideLatch(side, { fix = true } = {}) {
  await mk({ kind: "latch", name: side > 0 ? "Side latch R" : "Side latch L", x: AX + side * 63.1, z: 0, elevation: 25, rotation: side > 0 ? 90 : -90, color: "#5c8aa8", settings: { latchPart: "both", latchSpacing: 24 } });
  const id = await last(); if (!fix) return { id };
  const parts = (await lay.call("layerling_separate_parts", { id })).objects;
  const pins = parts.filter((p) => p.dimensions.height < 20).sort((a, b) => a.position.elevation - b.position.elevation);
  const clip = parts.find((p) => p.dimensions.height >= 20);
  await lay.call("layerling_delete_objects", { ids: [pins[1].id] });
  const r = await lay.call("layerling_array_objects", { ids: [pins[0].id], mode: "row", count: 2, direction: "z", spacing: 24 });
  return { lower: pins[0].id, upper: r.copies[0].id, clip: clip?.id };
}
async function fullStack({ latches = true } = {}) {
  let a = await boxA(); let b = await boxB({ x: AX, e: 41 }); const L = await lidOn(b); b = L.box;
  await upd({ id: L.lid, x: AX, z: 0, elevation: 67 }); if (L.clips) await upd({ id: L.clips, hidden: true });
  if (latches) {
    const r = await sideLatch(1), l = await sideLatch(-1);
    await lay.call("layerling_group_objects", { ids: [a, r.lower, l.lower] }); a = await last();
    await lay.call("layerling_group_objects", { ids: [b, r.upper, l.upper] }); b = await last();
    return { a, b, lid: L.lid, clips: L.clips, sideClips: [r.clip, l.clip] };
  }
  return { a, b, lid: L.lid, clips: L.clips };
}
async function libraryBtn(name) {
  const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first();
  if (await sb.count()) await clickOn(page, sb, { label: "Shapes", hold: 400, after: 900 }); else await clickAt(page, 209, 47, { label: "Shapes", hold: 400, after: 900 });
  const b = page.getByRole("button", { name: new RegExp(`^${name}`) }).filter({ visible: true }).first();
  await b.evaluate((el) => el.scrollIntoView({ behavior: "smooth", block: "center" })); await sleep(800); return b;
}
/** Pick a shape in the library and click it onto the workplane. Returns the new object's id. */
async function place(name, at, label) {
  const b = await libraryBtn(name); await clickOn(page, b, { label: label ?? name, after: 500 });
  const n0 = (await objs()).length; await clickAt(page, at.x, at.y, { label: "Click to place", after: 1400 });
  const o = await objs(); if (o.length <= n0) throw new Error("placing " + name + " made nothing"); return o.at(-1).id;
}
const hollowRibbon = () => page.getByRole("button", { name: "Hollow", exact: true }).filter({ visible: true }).first();
const hollowApply = () => btnLast("Hollow");
/** Open the Hollow panel on a body quietly and set it up as far as `upto` (wall, stack, grip, dividers). */
async function hollowPreset(id, upto) {
  await select([id]); await hollowRibbon().click(); await sleep(1500);
  if (upto >= 1) { await btn("Stackable").scrollIntoViewIfNeeded(); await btn("Stackable").click(); await sleep(900); await quietField("Foot height", 4); }
  if (upto >= 2) { await lbl("Grip recess").click(); await sleep(900); }
}
async function quietField(labelText, value) {
  const l = lbl(labelText); await l.scrollIntoViewIfNeeded(); const lb = await l.boundingBox(); const inp = page.locator("input[type=text]").filter({ visible: true });
  for (let i = 0; i < await inp.count(); i++) { const b = await inp.nth(i).boundingBox(); if (b && Math.abs(b.y - lb.y) < 14 && b.x > lb.x) { await inp.nth(i).click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(String(value)); await page.keyboard.press("Enter"); await sleep(700); return; } }
}

// ---------- scenes ----------
const S = {};
S["HOOK"] = async () => {
  const P = await fullStack(); await setCam("front-right-top", 0.55); await cursor(false);
  await start("HOOK");
  await orbit(page, { from: { x: W * 0.3, y: H * 0.85 }, dx: W * 0.06, ms: 3000 });
  await say("its own compartments"); await cap("4 COMPARTMENTS  ·  6 COMPARTMENTS", 1800);
  await say("lid with latches"); await cap("LATCHED LID", 1400);
  await say("two clips on the sides"); await cap("SIDE CLIPS", 1500);
  await say("designed to print");
  await Promise.all([slide(P.lid, { e: 70 }, 1600), slide(P.clips, { e: 70 }, 1600)]); await select([]);
  await Promise.all([slide(P.b, { e: 35 }, 1300), ...P.sideClips.map((c) => slide(c, { e: 35 }, 1300))]); await select([]);
  await say("click by click"); await frameObj({ fill: 0.6, ms: 1000, wide: true });
  await say("By the end"); await Promise.all([slide(P.b, { e: -35 }, 1300), ...P.sideClips.map((c) => slide(c, { e: -35 }, 1300))]);
  await Promise.all([slide(P.lid, { e: -70 }, 1500), slide(P.clips, { e: -70 }, 1500)]);
  await finish();
};
S["THE PLAN"] = async () => {
  await boxA({ hollow: false }); await boxB({ hollow: false }); await setCam("front-right-top", 0.6); await cursor(false);
  await start("THE PLAN");
  await say("Two boxes, both"); await cap("120 x 80 mm  ·  256 x 256 mm bed", 2600);
  await say("check yours"); await cap("Check your bed: the clips stick out a little", 2200);
  await say("forty-five millimeters tall"); await cap("BOX A: 45 mm tall, 4 compartments", 2200);
  await say("thirty tall"); await cap("BOX B: 30 mm tall, 6 compartments", 2200);
  await say("stacking foot"); await cap("Stacking foot on every box", 1800);
  await say("Then a lid"); await cap("Lid on top, then side clips", 1800);
  await say("plain one with straight walls"); await cap("Straight walls for the stacking foot", 2600);
  await finish();
};
S["THE FIRST BOX"] = async () => {
  await setCam("front-right-top", 0.55); await cursor(true);
  await start("THE FIRST BOX");
  await say("I drag a box"); const id = await place("Box", { x: W * 0.36, y: H * 0.62 }, "Box");
  await upd({ id, name: "Box A", x: AX, z: 0 });
  await say("A hundred and twenty wide"); await field("Width", 120, "Width: 120"); await field("Length", 80, "Depth: 80"); await field("Height", 45, "Height: 45");
  await say("make it blue"); await upd({ id, color: BLUE }); await cap("Color: blue", 1400); await frameObj({ fill: 0.5, ms: 900 });
  await say("I click Hollow"); await select([id]); await press(hollowRibbon(), "Hollow", 1500);
  await say("Wall thickness"); await field("Wall thickness", 2, "Wall thickness: 2 mm");
  await say("down to point eight"); await cap("Stacking works down to 0.8 mm walls", 2200);
  await say("Open sides stays on Top"); await point(btn("Top"), "Open sides: Top", 1800);
  await say("plain open box"); await cap("Not done with this panel yet", 1800);
  await finish();
};
S["THE STACKING FOOT"] = async () => {
  const id = await boxA({ hollow: false }); await setCam("front-right-top", 0.5, false); await cursor(false); await hollowPreset(id, 0); await cursor(true);
  await start("THE STACKING FOOT");
  await say("I click Stackable"); await press(btn("Stackable"), "Stackable", 1400);
  await say("turns the bottom"); await look("front-right", 0.55, 900); await cap("The foot: narrower by the wall + 0.25 mm per side", 3200);
  await say("Foot height, I'll set"); await field("Foot height", 4, "Foot height: 4 mm");
  await say("Watch the preview"); rec.pause(); await look("front", 0.55, 700); await zoomCorner(14, () => cap("45° up to full size", 2800)); rec.pause(); await look("front-right", 0.55, 700); rec.resume();
  await say("That slope is there"); await cap("45°: prints without supports", 2200);
  await say("Check your slicer"); await cap("Check your slicer's preview", 1800);
  await say("Hollow foot"); await point(lbl("Hollow foot"), "Hollow foot: left off", 2000);
  await finish();
};
S["A GRIP TO LIFT IT"] = async () => {
  const id = await boxA({ hollow: false }); await setCam("front-right-top", 0.5, false); await cursor(false); await hollowPreset(id, 1); await cursor(true);
  await start("A GRIP TO LIFT IT");
  await say("hard to pull apart"); await look("front-right", 0.55, 900);
  await say("I switch on Grip recess"); await press(lbl("Grip recess"), "Grip recess", 1400);
  await say("cuts a notch"); await look("front", 0.55, 700); await zoomPart(0.5, 0.95, 18, () => cap("Notch in the middle of the front", 2400));
  await say("thirty millimeters wide"); await field("Grip width", 30, "Grip width: 30 mm");
  await say("slopes at forty-five"); await cap("Notch top: 45°", 1800);
  await say("more than one side"); await point(btnLast("Front"), "Grip on: Front", 1800);
  await finish();
};
S["DIVIDERS"] = async () => {
  const id = await boxA({ hollow: false }); await setCam("front-right-top", 0.5, false); await cursor(false); await hollowPreset(id, 2); await quietField("Grip width", 30); await cursor(true);
  await start("DIVIDERS");
  await say("A little higher up"); await press(btn("Dividers"), "Dividers", 1300);
  await say("On Even grid"); await point(btn("Even grid"), "Even grid", 1500);
  await say("One divider across"); await field("Dividers across", 1, "Dividers across: 1"); await field("Dividers along", 1, "Dividers along: 1");
  await say("four equal"); await look("top", 0.5, 900); await cap("4 COMPARTMENTS", 1600);
  await say("one point two"); await point(lbl("Divider thickness"), "1.2 mm thick", 1600);
  await say("nice detail"); await look("front-right-top", 0.5, 800); await cap("Stackable: dividers stop below the rim", 2600);
  await say("pull the height down"); await point(lbl("Divider height"), "Divider height", 1600);
  await say("switch to By hand"); await point(btn("By hand"), "By hand: add walls where you need them", 2400);
  await say("now I click Hollow"); await press(hollowApply(), "Hollow", 2600);
  await showcase(0.55); await finish();
};
S["THE SECOND BOX"] = async () => {
  const a = await boxA(); await setCam("front-right-top", 0.6); await cursor(true);
  await start("THE SECOND BOX");
  await say("A new box"); const id = await place("Box", { x: W * 0.62, y: H * 0.62 }, "Box"); await upd({ id: a, hidden: true }); await upd({ id, name: "Box B", x: AX, z: 0 });
  await field("Width", 120, "Width: 120"); await field("Length", 80, "Depth: 80"); await field("Height", 30, "Height: 30");
  await cursor(false); await upd({ id, color: ORANGE }); await upd({ id: a, hidden: true }); await frameObj({ fill: 0.6, ms: 900 }); await cursor(true);
  await say("Orange this time"); await upd({ id, color: ORANGE }); await cap("Color: orange", 1200);
  await say("Hollow, two millimeter"); await select([id]); await press(hollowRibbon(), "Hollow", 1000);
  await press(btn("Stackable"), "Stackable", 700); await field("Foot height", 4, "Foot height: 4");
  await press(lbl("Grip recess"), "Grip recess: 30 mm", 700);
  await say("either one can go on top"); await cap("Same foot: any box stacks on any box", 2400);
  await say("small compartments"); await press(btn("Dividers"), "Dividers", 800); await field("Dividers across", 2, "Dividers across: 2"); await field("Dividers along", 1, "Dividers along: 1");
  await say("screws, nuts, washers"); await cap("6 COMPARTMENTS", 1600);
  await say("Click Hollow"); await press(hollowApply(), "Hollow", 2600);
  await select([]); await frameObj({ fill: 0.3, ms: 900, wide: true }); await slide(id, { x: BX - AX }, 1200); await upd({ id: a, hidden: false }); await select([]);
  await showcase(0.6); await finish();
};
S["STACK THEM UP"] = async () => {
  const a = await boxA(); const b = await boxB(); await setCam("front-right-top", 0.6); await cursor(true);
  await start("STACK THEM UP");
  await say("I lift the orange box"); await select([b]); await slide(b, { e: 60 }, 1100); await slide(b, { x: AX - BX }, 1500);   // up clear, then over
  { const pos = page.getByRole("button", { name: "Position", exact: true }).filter({ visible: true }).first(); if (await pos.count()) await press(pos, "Position", 900); }
  await say("Forty-five minus"); await cap("45 − 4 = 41", 1500); await field("Z (height)", 41, "Z (height): 41");  await say("And there it is"); await select([]); await look("front-right-top", 0.6, 900);
  await say("Section view"); await lay.call("layerling_set_section_view", { enabled: true, axis: "z", offset: 20, cutFace: "hatch", flipped: true, showPlane: false }); await look("front", 0.6, 900);
  await say("a little gap all around"); await zoomPart(0.02, 1 - 45 / 71, 24, () => cap("0.25 mm PER SIDE", 3400));
  await say("test print of one corner"); await lay.call("layerling_set_section_view", { enabled: false }); await look("front-right-top", 0.6, 800); await cap("Test print one corner", 1800);
  await showcase(0.6); await finish();
};
S["THE LID"] = async () => {
  const a = await boxA(); const b = await boxB({ x: AX, e: 41 }); await setCam("front-right-top", 0.32);
  // the see-through preview lid appears to the right of the stack and can't be seen by the framing, so make room for it now:
  // stack small and on the left side of the view (middle-drag pans the view)
  { const cx = 760, cy = 600; await page.mouse.move(cx, cy); await page.mouse.down({ button: "middle" }); await page.mouse.move(cx - 300, cy - 60, { steps: 10 }); await page.mouse.up({ button: "middle" }); await sleep(300); }
  await cursor(true);
  await start("THE LID");
  await say("I click Lid"); await select([b]); await press(page.getByRole("button", { name: "Make lid", exact: true }).filter({ visible: true }).first(), "Make lid", 2200);
  await say("Type, Push in"); await press(page.locator("button", { hasText: /^\s*Push in\s*$/ }).filter({ visible: true }).first(), "Type: Push in", 1600);
  await say("I click Stacking top"); await press(lbl("Stacking top"), "Stacking top", 1800);
  await say("another stackable box"); await cap("A tray on top: the stack keeps growing", 2200);
  await say("plug comes down"); await cap("Plug stops just above the dividers", 2400);
  await say("Then Latches"); await field("Latches", 2, "Latches: 2");
  { const t = page.locator("button", { hasText: /^\s*Clips\s*$/ }).filter({ visible: true }).first(); if (await t.count()) await press(t, "Clips", 900); }
  await press(lbl("Latches on the back too"), "Latches on the back too", 1200);
  await say("battery door"); await cap("Clip hangs from the lid pin, snaps over the box pin", 3000);
  await say("Next, the fit"); await press(btn("Normal 0.2"), "Fit: Normal 0.2 mm per side", 1400);
  await say("fit test"); await cap("Ran the fit test? Your number is used", 2000);
  await say("Click Make lid"); { const before = new Set((await objs()).map((o) => o.id)); await press(btnLast("Make lid"), "Make lid", 3000);
    const lid = (await objs()).find((o) => !before.has(o.id) && /lid/i.test(o.name) && !/clip/i.test(o.name)) ?? (await objs()).find((o) => /lid$/i.test(o.name));
    await select([]); await frameObj({ fill: 0.6, ms: 900, wide: true });
    await say("The lid prints upright"); await cap("Lid prints upright · clips on their side", 2400);
    const clips = (await objs()).find((o) => !before.has(o.id) && /clip/i.test(o.name));
    // put the lid on: lift it clear above the stack (top at 71 mm), carry it over, lower the plug into the orange box
    if (lid) { const o = (await objs()).find((q) => q.id === lid.id); const up = 100 - o.position.elevation;
      await slide(lid.id, { e: up }, 1100); await slide(lid.id, { x: AX - o.position.x, z: -o.position.z }, 1500); await slide(lid.id, { e: 67 - 100 }, 1100); }
    if (clips) await upd({ id: clips.id, hidden: true });
    await frameObj({ fill: 0.6, ms: 900, wide: true }); }
  await say("Matching stacking lid"); await cap("Simple lid? Hollow panel › Matching stacking lid", 3000);
  await showcase(0.6); await finish();
};
S["LID_PROBE"] = async () => {
  const a = await boxA(); const b = await boxB({ x: AX, e: 41 }); await setCam("front-right-top", 0.55);
  await select([b]); await page.getByRole("button", { name: "Lid", exact: true }).filter({ visible: true }).first().click(); await sleep(2000);
  await page.screenshot({ path: path.join(SHOTS, "lidprobe.png") });
  const t = await page.evaluate(() => [...document.querySelectorAll("button,label,[role=tab]")].filter((e) => e.offsetParent).map((e) => `${e.tagName}|${(e.textContent || "").trim().slice(0, 40)}|${e.title || e.getAttribute("aria-label") || ""}`));
  console.log(t.filter((s) => !/^BUTTON\|\|/.test(s)).join("\n"));
};
S["LID_ORIENT"] = async () => {
  const b = await boxB({ x: AX, e: 0 }); const L = await lidOn(b);
  const all = await objs(); console.log(JSON.stringify(all.map((o) => ({ n: o.name, id: o.id, pos: o.position, dim: o.dimensions, rot: o.rotation }))));
  for (const o of all) if (o.id !== L.lid) await upd({ id: o.id, hidden: true });
  await setCam("front", 0.5); await page.screenshot({ path: path.join(SHOTS, "lid_front.png") });
  await setCam("front-right-bottom", 0.5).catch(() => {}); await page.screenshot({ path: path.join(SHOTS, "lid_below.png") });
};
S["THE SIDE CLIPS"] = async () => {
  const P = await fullStack({ latches: false }); await setCam("right", 0.45); await cursor(true);
  await start("THE SIDE CLIPS");
  await say("bottom one stays behind"); await slide(P.lid, { e: 25 }, 600); await slide(P.b, { e: 25 }, 900); await sleep(500); await slide(P.b, { e: -25 }, 900); await slide(P.lid, { e: -25 }, 600);
  await say("shape called Latch"); const lb = await libraryBtn("Latch"); await clickOn(page, lb, { label: "Latch (Enclosure parts)", after: 500 });
  const n0 = (await objs()).length; await clickAt(page, W * 0.55, H * 0.75, { label: "Click to place", after: 1200 });
  let id = (await objs()).length > n0 ? await last() : null;
  if (!id) { await mk({ kind: "latch", x: AX + 63.1, z: 0, elevation: 25, rotation: 90 }); id = await last(); }
  await say("Pins and clip"); await point(page.locator("select").filter({ hasText: "Pins and clip" }).filter({ visible: true }).first(), "Part: Pins and clip", 1400);
  await upd({ id, rotation: 90, color: "#5c8aa8" }); { const o = (await objs()).find((q) => q.id === id);
    // up to the pin height first (in front of the stack, clear of it), then onto the right-hand wall
    await slide(id, { e: 25 - o.position.elevation }, 700); await slide(id, { x: AX + 63.1 - o.position.x, z: -o.position.z }, 1200); }
  await frameObj({ fill: 0.55, ms: 700 }); await select([id]);
  await say("seam between the two boxes"); await cap("The seam runs between the two pins", 2400);
  await say("Pin spacing, twenty-four"); await field("Pin spacing", 24, "Pin spacing: 24 mm"); await upd({ id, elevation: 25 });
  await say("small trick I promised"); await select([]); await lay.call("layerling_show_overhangs", { enabled: true }); await frameObj({ fill: 0.55, ms: 900 });
  await say("would hang in the air"); await cap("Top pin's supports hang in the air (red)", 2600);
  await say("Separate Parts splits"); await select([id]); { const sp = page.getByRole("button", { name: /Separate Parts/i }).filter({ visible: true }).first(); if (await sp.count()) await press(sp, "Separate Parts", 1800); else await lay.call("layerling_separate_parts", { id }); }
  const parts = (await objs()).filter((o) => o.dimensions.width < 7 && o.position.x > AX + 55);
  const pins = parts.filter((p) => p.dimensions.height < 20).sort((a, b) => a.position.elevation - b.position.elevation);
  await say("I delete the top pin"); if (pins[1]) { await select([pins[1].id]); await sleep(500); await cap("Delete the top pin", 1200); await lay.call("layerling_delete_objects", { ids: [pins[1].id] }); }
  await say("copy the bottom one"); const r = await lay.call("layerling_array_objects", { ids: [pins[0].id], mode: "row", count: 2, direction: "z", spacing: 0.01 }); const up = r.copies[0].id;
  await select([up]); await cap("Copy, move up 24 mm", 1200); await slide(up, { e: 24 }, 1400);
  await say("Then I group the lower pin"); await select([P.a, pins[0].id]); await press(btn("Group"), "Group: lower pin + blue box", 1400); const a2 = await last();
  await select([P.b, up]); await press(btn("Group"), "Group: upper pin + orange box", 1400); const b2 = await last();
  await say("same on the left side"); { const l = await sideLatch(-1); await lay.call("layerling_group_objects", { ids: [a2, l.lower] }); await lay.call("layerling_group_objects", { ids: [b2, l.upper] }); }
  await select([]); await cap("Same on the left", 1200);
  await say("slope into the wall"); await look("right", 0.6, 800); await cap("Supports slope in from underneath: no red", 2600);
  await lay.call("layerling_show_overhangs", { enabled: false });
  await showcase(0.55); await finish();
};
S["CHECK AND PRINT"] = async () => {
  const P = await fullStack(); await setCam("front-right-top", 0.6); await cursor(false);
  await start("CHECK AND PRINT");
  await say("Check clearance"); const ids = (await objs()).map((o) => o.id);
  const cl = await lay.call("layerling_check_clearance", { ids, threshold: 0.15, searchLength: 1, splitParts: false, timeoutMs: 90000 });
  await cap(`Check clearance: ${cl.overlaps.length} overlaps`, 2200);
  await say("only the small gaps"); await cap("Only the planned gaps, like 0.25 mm round the foot", 2600);
  await say("parts go on the plate"); await frameObj({ fill: 0.45, ms: 600, wide: true });
  // every part goes up clear first, then across, then down, so nothing passes through another part
  await slide(P.lid, { e: 40 }, 700); await slide(P.lid, { x: 63 - AX, z: 60 }, 1200); await slide(P.lid, { e: -107 }, 900);            // lid → back right
  await slide(P.b, { e: 45 }, 700); await slide(P.b, { x: 126, z: -60 }, 1200); await slide(P.b, { e: -86 }, 900);                       // orange → front right
  const sc = P.sideClips.filter(Boolean); await Promise.all(sc.map((c) => slide(c, { e: 50 }, 700)));                                  // side clips up, clear of the pins
  await slide(P.a, { z: 60 }, 900);                                                                                                         // blue → back left
  for (const [k, c] of sc.entries()) { const o = (await objs()).find((q) => q.id === c); if (o) { await slide(c, { x: -100 + k * 24 - o.position.x, z: -40 - o.position.z }, 800); await slide(c, { e: -o.position.elevation }, 600); } }
  if (P.clips) { await upd({ id: P.clips, hidden: false, x: 0, z: -122, elevation: 40 }); await slide(P.clips, { e: -40 }, 700); }        // lid clips → front edge
  await select([]); await setCam("top", 0.7);
  await say("standing on their feet"); await cap("Boxes and lid upright · clips on their side", 2600);
  await say("rough estimate"); await cap("~190 g PLA · 2 wall lines · 15 % infill (estimate)", 3200);
  await say("elephant's foot"); await cap("ELEPHANT FOOT COMPENSATION", 3000);
  await say("snap each lid clip"); await cap("Clip onto the lid pin · swing down · click over the box pin", 3200);
  await say("pull its tab"); await cap("Open: pull the tab", 1600);
  await say("carry the stack from underneath"); await cap("Heavy? Carry it from underneath", 2200);
  await finish();
};
const beauty = (name, caps = []) => async () => {
  await fullStack(); await setCam("front-right-top", 0.55); await cursor(false); await start(name);
  for (const [ph, t, ms] of caps) { await say(ph); await cap(t, ms); }
  await finish();
};
S["MAKE IT YOUR OWN"] = beauty("MAKE IT YOUR OWN", [["third box", "Add a third box", 1600], ["deeper for tools", "Deeper for tools · shallower for parts", 2200], ["loose insert", "Dividers as a loose insert", 2200], ["bottom box a lid", "A lid for the bottom box too", 2000], ["sliders and draw latches", "Lids video → description", 2400]]);
S["OUTRO"] = beauty("OUTRO", []);
S.BUILD_TEST = async () => { const P = await fullStack(); await setCam("front-right-top", 0.55); await page.screenshot({ path: `${SHOTS}/full.png` }); await setCam("right", 0.6); await page.screenshot({ path: `${SHOTS}/full-right.png` }); console.log(JSON.stringify(P)); };

const want = process.argv.slice(2); const names = want.length ? want : Object.keys(S).filter((n) => !/TEST/.test(n));
for (const n of names) {
  if (!S[n]) { console.log("no scene", n); continue; }
  console.log("SCENE", n); await reset();
  try { await S[n](); } catch (e) { console.log("  FAILED", n, String(e).slice(0, 300)); try { await rec?.stop(path.join(OUT, `${fsafe(n)}.failed.mp4`)); } catch {} }
  rec = null; await page.screenshot({ path: `${SHOTS}/end-${n.replace(/[^A-Za-z]/g, "_")}.png` });
}
await browser.close(); lay.close(); process.exit(0);
