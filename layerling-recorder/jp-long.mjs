// Footage for "9 Ways to Join 3D Printed Parts" (Layerling 1.195, Long 16:9). Every section starts on an empty workplane.
// One clip per voice section, real Layerling buttons + fake cursor. Usage: node newlids-long.mjs [SCENE ...]
// Clips -> video-scripts/joining-printed-parts/footage/<SCENE>.mp4 (Remotion fits each to its section).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, caption, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/joining-printed-parts";
const OUT = path.join(PROJ, "footage");
const SHOTS = process.env.JP_SHOTS || "C:/Users/steve/.claude/jobs/1c97ff31/tmp/jp";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, "joining-printed-parts-voiceover.sections.json"), "utf8"));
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
/** Frame the model in the middle of the 3D view (zoom out until it fits, pan, zoom to `fill`). */
async function frameObj({ fill = 0.55, ms = 1800, wide = false } = {}) {
  const RX0 = 80, RY0 = 130, RX1 = wide ? W - 30 : 1440, RY1 = H - 60;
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
/** Quiet camera set-up before a clip starts: a view-cube corner, then frame the model. */
async function setCam(face = "front-right-top", fill = 0.55) { await select([]); await lay.call("layerling_capture_image", { face }); await sleep(600); await frameObj({ fill, ms: 300, wide: true }); }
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
// ---------- narration sync: each step waits for its phrase in the voiceover (.srt) ----------
const SRT = fs.readFileSync(path.join(PROJ, "joining-printed-parts-voiceover.srt"), "utf8").trim().split(/\r?\n\r?\n/).map((b) => {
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
/** Frame the camera before a clip: build the section's objects quietly, frame them, then clear the workplane again. */
async function preframe(build, face = "front-right-top", fill = 0.55) {
  await cursor(false); await build(); await setCam(face, fill);
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); await sleep(300); await cursor(true);
}
const mk = (a) => lay.call("layerling_create_shape", a);
/** End of a section: close panels, frame the finished result and turn slowly round it, so viewers can see it. */
async function showcase(fill = 0.6) {
  for (const name of ["Close Tool insert", "Cancel"]) { const b = page.getByRole("button", { name, exact: true }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); }
  await select([]); await cursor(false); await frameObj({ fill, ms: 1400, wide: true });
  await orbit(page, { from: { x: W * 0.5, y: H * 0.85 }, dx: -W * 0.12, ms: 4500 }); await sleep(600);
}

const S = {};
/** In-clip camera change: a view-cube face, then frame the model. */
async function look(face, fill = 0.65, ms = 900) { await lay.call("layerling_capture_image", { face }); await sleep(500); await frameObj({ fill, ms }); }
/** Separate the two halves along an axis: the lower one moves -d, the higher one +d. */
async function apart(ids, axis, d, ms = 1300) {
  const o = (await objs()).filter((q) => ids.includes(q.id)).sort((a, b) => b.dimensions.size - a.dimensions.size).slice(0, 2);
  if (o.length < 2) return; const k = axis === "e" ? "elevation" : axis; o.sort((a, b) => a.position[k] - b.position[k]);
  await slide(o[1].id, { [axis]: d }, ms); if (axis !== "e") await slide(o[0].id, { [axis]: -d }, ms);
}
// ---------- parts for this video ----------
const GOLD = "#eab308", GREY = "#7f8c8d", GREEN = "#27ae60", PINK = "#ec4899";
const last = async () => (await objs()).at(-1).id;
const newIds = async (before) => (await objs()).filter((o) => !before.has(o.id)).map((o) => o.id);
const idset = async () => new Set((await objs()).map((o) => o.id));
async function group(ids) { await lay.call("layerling_group_objects", { ids }); return last(); }
async function organizer({ x = 0, z = 0, color = BLUE } = {}) {
  const ids = [];
  await mk({ kind: "roundedBox", name: "Organizer", width: 300, depth: 90, height: 40, x, z, color, settings: { cornerFillet: 6 } }); ids.push(await last());
  for (const [px, pz] of [[-120, -20], [-95, -20], [-120, 20], [-95, 20], [-70, 0]]) { await mk({ kind: "cylinder", name: "pen", width: 14, depth: 14, height: 34, x: x + px, z: z + pz, elevation: 8, hole: true }); ids.push(await last()); }
  await mk({ kind: "roundedBox", name: "tray", width: 90, depth: 66, height: 30, x: x + 10, z, elevation: 12, hole: true, settings: { cornerFillet: 6 } }); ids.push(await last());
  await mk({ kind: "roundedBox", name: "tray2", width: 90, depth: 66, height: 30, x: x + 110, z, elevation: 12, hole: true, settings: { cornerFillet: 6 } }); ids.push(await last());
  const g = await group(ids); await upd({ id: g, name: "Desk organizer", color }); return g;
}
async function sign({ x = 0, z = 0 } = {}) {
  await mk({ kind: "roundedBox", name: "Plate", width: 320, depth: 60, height: 20, x, z, color: BLUE, settings: { cornerFillet: 4 } }); const a = await last();
  await mk({ kind: "text", text: "WORKSHOP", height: 3, x, z, elevation: 20, color: BLUE }); const t = await last(); await upd({ id: t, width: 270, depth: 40, x, z, elevation: 20 });
  const g = await group([a, t]); await upd({ id: g, name: "Name sign", color: BLUE }); return g;
}
async function cup({ x = 0, z = 0 } = {}) {
  await mk({ kind: "cylinder", name: "Tall cup", width: 90, depth: 90, height: 300, x, z, color: TEAL }); const id = await last();
  await lay.call("layerling_hollow_object", { id, thickness: 3, openings: "top" }); return last();
}
async function figure({ x = 0, z = 0 } = {}) {
  await mk({ kind: "cylinder", name: "Body", width: 60, depth: 60, height: 40, x, z, color: PURPLE }); const a = await last();
  await mk({ kind: "sphere", name: "Head", width: 50, depth: 50, height: 50, x, z, elevation: 30, color: PURPLE }); const b = await last();
  const g = await group([a, b]); await upd({ id: g, name: "Figure", color: PURPLE }); return g;
}
async function projectBox({ x = 0, z = 0, bosses = true } = {}) {
  await mk({ kind: "roundedBox", name: "Project box", width: 110, depth: 80, height: 40, x, z, color: BLUE, settings: { cornerFillet: 5 } }); const b = await last();
  await lay.call("layerling_hollow_object", { id: b, thickness: 2.4, openings: "top" });
  const ids = [await last()];
  await mk({ kind: "port", portPreset: "usbC", depth: 10, x, z: z + 40, elevation: 12, rotationX: 90 }); ids.push(await last());
  if (bosses) for (const [px, pz] of [[-44, -29], [44, -29], [-44, 29], [44, 29]]) { await mk({ kind: "screwBoss", height: 37.6, x: x + px, z: z + pz, elevation: 2.4, color: BLUE }); ids.push(await last()); }
  const g = await group(ids); await upd({ id: g, name: "Project box", color: BLUE }); return g;
}
async function bracketBody({ x = 0, z = 0 } = {}) {
  await mk({ kind: "box", name: "Bracket base", width: 60, depth: 30, height: 14, x, z, color: BLUE }); const a = await last();
  await mk({ kind: "box", name: "Bracket upright", width: 8, depth: 30, height: 60, x: x - 26, z, color: BLUE }); const b = await last();
  const g = await group([a, b]); await upd({ id: g, name: "Bracket", color: BLUE }); return g;
}
async function bracketFull({ x = 0, z = 0 } = {}) {
  const g = await bracketBody({ x, z });
  await mk({ kind: "counterbore", screwSize: "M5", height: 14.5, x: x + 12, z, elevation: 0 }); const c = await last();
  await mk({ kind: "polygon", nut: "M5", hole: true, sides: 6, x: x + 12, z, elevation: -0.5 }); const n = await last();
  await mk({ kind: "counterbore", screwSize: "M5", height: 9, rotationZ: 90, x: x - 26, z, elevation: 40 }); const c2 = await last();
  return group([g, c, n, c2]);
}
async function threads({ x = 0, z = 0 } = {}) {
  await mk({ kind: "thread", threadSize: "M12", height: 50, x: x - 25, z, name: "Bolt", color: BLUE, settings: { threadRole: "screw", threadHead: "hex" } }); const a = await last();
  await mk({ kind: "thread", threadSize: "M12", height: 10, x: x + 25, z, name: "Nut", color: ORANGE, settings: { threadRole: "nut", threadHead: "hex" } }); const b = await last();
  return [a, b];
}
async function snap({ x = 0, z = 0 } = {}) { await mk({ kind: "snapFit", x, z, name: "Snap-fit", color: GREEN }); return last(); }
async function hirthPair({ x = 0, z = 0, gap = 0 } = {}) {
  await mk({ kind: "hirth", width: 50, depth: 50, height: 10, x, z, name: "Hirth bottom", color: PURPLE }); const a = await last();
  await mk({ kind: "hirth", width: 50, depth: 50, height: 10, x, z, elevation: 6.7 + gap, rotationX: 180, name: "Hirth top", color: GOLD }); const b = await last();
  return [a, b];
}
async function splitParts(id, axis, position, connectors, extra = {}) {
  const before = await idset(); await lay.call("layerling_split_objects", { ids: [id], axis, position, connectors, ...extra }); return newIds(before);
}
/** Slide an object smoothly by (dx, dz, de) over `ms`. */
async function slide(id, d, ms = 1200) {
  const o = (await objs()).find((q) => q.id === id); if (!o) return; const p0 = o.position; const n = Math.max(6, Math.round(ms / 70));
  for (let i = 1; i <= n; i++) { const t = i / n, e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    await upd({ id, x: p0.x + (d.x || 0) * e, z: p0.z + (d.z || 0) * e, elevation: p0.elevation + (d.e || 0) * e }); }
}
async function lineup() {
  await sign({ x: -250, z: -170 }); await organizer({ x: 120, z: -170 }); await cup({ x: 360, z: -170 });
  await figure({ x: -250, z: 10 }); await projectBox({ x: 0, z: 10 }); await bracketFull({ x: 230, z: 10 });
  await threads({ x: -250, z: 150 }); await snap({ x: 0, z: 150 }); await hirthPair({ x: 230, z: 150, gap: 25 });
}
async function libPoint(name, label) { await library(); const b = libBtn(name); await scrollTo(b); await pointAt(page, b, { label: label ?? name, hold: 1100 }); await page.keyboard.press("Escape"); await sleep(250); }
async function openSplit() { await clickOn(page, btn("Split"), { label: "Split", after: 1200 }); }
async function axisBtn(a, label) { await clickOn(page, await show(btn(a)), { label: label ?? `Cut across: ${a}`, after: 700 }); }
async function conn(c, label) { await clickOn(page, await show(btn(c)), { label: label ?? `Connectors: ${c}`, after: 1400 }); }
async function splitModel() { const b = await show(btn("Split model")); const before = await idset(); await clickOn(page, b, { label: "Split model", after: 2500 }); return newIds(before); }

// ---------- scenes ----------
S["HOOK"] = async () => {
  const g = await organizer(); await setCam("front-right-top", 0.75); await select([g]); await cursor(true);
  await start("HOOK");
  await say("three hundred millimeters"); await select([]); await look("top", 0.6, 1000); await cap("300 mm PART", 1800);
  await say("two fifty-six"); await cap("256 mm BED: it hangs over both ends", 2400);
  await say("A couple of clicks"); await look("front-right-top", 0.75, 600); await select([g]); await openSplit(); await axisBtn("X", "Cut across the middle");
  await conn("Dovetail"); const halves = await splitModel(); await select([]);
  await say("slide together"); const plus = halves.find(async () => true);
  { const o = (await objs()).filter((q) => halves.includes(q.id)).sort((a, b) => b.position.x - a.position.x); if (o[0]) { await slide(o[0].id, { e: 60 }, 800); await slide(o[0].id, { e: -60 }, 1600); } }
  await say("I'll show you nine"); await showcase(0.7); await finish();
};
const beautyLine = (name, ms) => async () => { await lineup(); await setCam("front-right-top", 0.74); await cursor(false); await start(name); await orbit(page, { from: { x: W * 0.3, y: H * 0.85 }, dx: W * 0.1, ms: Math.min(ms, SLOT[name] * 1000) * 0.6 }); await finish(); };
S["THREE KINDS OF JOINT"] = beautyLine("THREE KINDS OF JOINT", 30000);
S["DOWEL PINS"] = async () => {
  const g = await sign(); await setCam("top", 0.62); await cursor(true);
  await start("DOWEL PINS");
  await say("too long for the bed"); await cap("320 mm sign · 256 mm bed", 2200);
  await say("Select it, and in Split"); await look("front-right-top", 0.7, 600); await select([g]); await openSplit();
  await say("That see-through plane"); await axisBtn("X", "Cut across: X");
  await say("between the two words"); await cap("Cut between the words", 1600);
  await say("pick Dowels"); await conn("Dowels");
  await say("white rings"); await look("right", 0.7, 700); await cap("White rings: where the pins go", 2000);
  await say("set how thick"); await field("Diameter", 4, "Diameter: 4 mm");
  await say("Each half gets holes"); await look("front-right-top", 0.4, 700); await point(lbl("Depth into each half"), "Depth into each half", 1600);
  await say("Now hit Split model"); const parts = await splitModel(); await select([]);
  const pins = (await objs()).find((o) => /dowel|pin/i.test(o.name)); const halves = parts.filter((i) => i !== pins?.id);
  await apart(halves, "x", 30, 1400);
  await say("line the halves up neatly"); await frameObj({ fill: 0.75, ms: 900 });
  await say("superglue"); await cap("PLA: superglue", 1800);
  await say("two-part epoxy"); await cap("Big joint or gap: two-part epoxy", 2200);
  await say("B7000"); await cap("I use B7000: tiny applicator nozzle", 2600);
  await say("Pick Plugs"); { const o = await objs(); await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); } const g2 = await sign(); await select([g2]); await openSplit(); await axisBtn("X");
  await conn("Plugs", "Plugs: pegs on one half");
  await say("too thin for pins"); await cap("Too thin? It tells you, and suggests a smaller pin", 2600);
  await clickOn(page, await show(btn("Cancel")), { label: "Cancel", after: 500 }).catch(() => {});
  await showcase(0.65); await finish();
};
S["DOVETAIL"] = async () => {
  const g = await organizer(); await setCam("front-right-top", 0.75); await select([g]); await cursor(true);
  await start("DOVETAIL");
  await say("Same split"); await openSplit(); await axisBtn("X"); await conn("Dovetail");
  await say("arrows show"); await cap("Arrows: the way they slide", 1800);
  await say("Width is six"); await point(lbl("Width at the cut face"), "Width: 6 mm", 1300); await point(lbl("Depth into the other half"), "Depth: 4 mm", 1300); await point(lbl("Flank angle"), "Flank angle: 15°", 1300);
  await say("bigger angle"); await field("Flank angle", 20, "Bigger angle: holds tighter"); await field("Flank angle", 15, "Back to 15°");
  await say("Automatic direction on"); await point(lbl("Automatic direction"), "Automatic direction: on", 1600);
  await say("runs up the cut face"); const parts = await splitModel(); await select([]);
  { const o = (await objs()).filter((q) => parts.includes(q.id)).sort((a, b) => b.dimensions.size - a.dimensions.size).slice(0, 2).sort((a, b) => b.position.x - a.position.x);
    if (o[0]) { await slide(o[0].id, { e: 50 }, 1000); await slide(o[0].id, { x: 40 }, 800); await slide(o[0].id, { e: -50 }, 900); } }
  await say("solid face to sit on"); await frameObj({ fill: 0.7, ms: 900 }); await cap("Needs a solid cut face", 2000);
  await say("On a hollow part"); await cap("Hollow part: only the thin floor", 2200);
  await showcase(0.7); await finish();
};
S["A LIP FOR HOLLOW PARTS"] = async () => {
  const c = await cup(); await setCam("front-right-top", 0.75); await select([c]); await cursor(true);
  await start("A LIP FOR HOLLOW PARTS");
  await say("three hundred millimeters"); await cap("300 mm tall", 1600);
  await say("there's Lip"); await openSplit(); await axisBtn("Z", "Cut across: Z"); await cap("Cut at 150 mm", 1400);
  await conn("Lip");
  await say("ring on one half"); await look("top", 0.6, 700); await cap("Ring on one half, recess in the other", 2200);
  await say("push them together"); await look("front-right-top", 0.75, 600); const parts = await splitModel(); await select([]);
  const top = (await objs()).sort((a, b) => b.position.elevation - a.position.elevation)[0];
  if (top) {
    await slide(top.id, { e: 60 }, 900); await slide(top.id, { x: 380 }, 1200);
    await look("front-right-top", 0.55, 500);
    const f = path.join(SHOTS, "_rim.png"); await page.screenshot({ path: f });
    const bb = JSON.parse(execFileSync("python", ["objbox.py", f, 80, 130, W - 30, H - 60].map(String)).toString().trim() || "null");
    if (bb) { const rx = (bb[0] + bb[2]) / 2, ry = bb[1] + (bb[3] - bb[1]) * 0.05;
      await zoomAt(page, rx, ry, { ticks: 16, ms: 1400, cursor: false }); await cap("The lip: a ring on the bottom half", 3400); await cap("The top half has the matching recess", 2200);
      await zoomAt(page, rx, ry, { ticks: -16, ms: 900, cursor: false }); }
    await slide(top.id, { x: -380 }, 1200); await slide(top.id, { e: -60 }, 1300); await cap("Push together", 1200);
  }
  await say("thick enough"); await cap("Wall: at least 1.8 mm", 2000);
  await say("glue it"); await cap("Has to stay? Glue it", 1800);
  await showcase(0.75); await finish();
};
S["MAGNETS"] = async () => {
  const g = await figure(); await setCam("front-right-top", 0.6); await select([g]); await cursor(true);
  await start("MAGNETS");
  await say("head to pull off"); await cap("The head should pull off", 1600);
  await say("Magnets is for"); await openSplit(); await axisBtn("Z", "Cut across: Z");
  await say("I cut it at the neck"); await cap("Cut at the neck", 1400); await conn("Magnets");
  await say("Pick your magnet size"); await look("top", 0.6, 700); { const s = selWith("2 × 1 mm"); await choose(s, "6 × 2 mm", "Magnet size: 6 × 2 mm"); }
  await say("glue well"); await point(lbl("Glue well below the pocket"), "Glue well below the pocket", 1600);
  await look("front-right-top", 0.6, 600); const parts = await splitModel(); await select([]);
  const top = (await objs()).sort((a, b) => b.position.elevation - a.position.elevation)[0]; if (top) await slide(top.id, { e: 35 }, 1400);
  await say("Magnet pocket tool"); await library(); { const b = libBtn("Magnet pocket"); await scrollTo(b); await pointAt(page, b, { label: "Magnet pocket: for parts already split", hold: 2200 }); } await page.keyboard.press("Escape"); await sleep(300);
  await say("mark the faces"); await cap("Mark the faces that touch", 2200);
  await say("parts push apart"); await cap("One backwards = they push apart", 1800);
  await say("kids and pets"); await cap("Keep magnets away from kids and pets", 2600);
  await showcase(0.6); await finish();
};
S["HEAT-SET INSERTS"] = async () => {
  await preframe(async () => { await projectBox({ x: -40 }); await mk({ kind: "box", width: 40, depth: 40, height: 20, x: 90 }); }, "front-right-top", 0.7);
  const bx = await projectBox({ x: -40, bosses: false }); await mk({ kind: "roundedBox", name: "Lid block", width: 40, depth: 40, height: 20, x: 90, color: ORANGE }); const blk = await last();
  await cursor(true); await start("HEAT-SET INSERTS");
  await say("brass thread"); await cap("Heat-set insert: brass thread", 2000);
  await say("box for some electronics"); await select([bx]); await sleep(800); await select([]);
  await say("grab a Screw boss"); await libPoint("Screw boss", "Screw boss (Enclosure parts)"); await mk({ kind: "screwBoss", height: 37.6, x: -84, z: -29, elevation: 2.4, color: BLUE }); const sb = await last(); await select([sb]);
  await say("one in each corner"); for (const [px, pz] of [[4, -29], [-84, 29], [4, 29]]) { await mk({ kind: "screwBoss", height: 37.6, x: px, z: pz, elevation: 2.4, color: BLUE }); await sleep(250); }
  await select([sb]); await point(lbl("Size"), "Size: M3", 1300);
  await say("already built"); { const keep = new Set([blk]); const o = await objs(); await lay.call("layerling_delete_objects", { ids: o.filter((q) => !keep.has(q.id)).map((q) => q.id) }); }
  await select([]); await look("front-right-top", 0.45, 700); await select([blk]); await library(); { const b = libBtn("Thread insert"); await scrollTo(b); await clickOn(page, b, { label: "Thread insert (Holes & cut-outs)", after: 1500 }); }
  await say("click where you want"); { const f = path.join(SHOTS, "_blk.png"); await page.screenshot({ path: f }); const bb = JSON.parse(execFileSync("python", ["objbox.py", f, 80, 130, 1440, H - 60].map(String)).toString().trim() || "null");
    if (bb) { const cx = bb[0] + (bb[2] - bb[0]) * 0.3, cy = bb[1] + (bb[3] - bb[1]) * 0.62; await clickAt(page, cx, cy, { label: "Click a spot", labelDy: 62, after: 1200 });
      await say("Green means"); await cap("Green: enough wall and depth", 2000);
      await say("Red tells you"); await clickAt(page, bb[0] + 7, cy, { label: "Near the edge: red", labelDy: 62, after: 1600 }); await cap("Red says what's missing", 1600); } }
  await page.keyboard.press("Escape"); await sleep(400); await page.keyboard.press("Escape"); await select([]);
  await say("print one post first"); await cap("Print one post first", 1800);
  await say("hotter than you print"); await cap("PLA: about 430–460 °F (220–240 °C)", 3200);
  await say("will burn you"); await cap("Keep the iron in its stand", 2400);
  await say("Self-tapping"); await lay.call("layerling_delete_objects", { ids: (await objs()).map((q) => q.id) }); await projectBox({ x: 0, bosses: false }); let sb2; for (const [px, pz] of [[-44, -29], [44, -29], [-44, 29], [44, 29]]) { await mk({ kind: "screwBoss", height: 37.6, x: px, z: pz, elevation: 2.4, color: BLUE }); sb2 = sb2 ?? await last(); } await select([]); await look("front-right-top", 0.6, 500); await select([sb2]); { const s = selWith("Self-tapping"); await choose(s, "Self-tapping screw for plastics", "Fastener: Self-tapping screw"); }
  await showcase(0.7); await finish();
};
S["SCREW AND NUT"] = async () => {
  await preframe(() => bracketBody(), "front-right-top", 0.7);
  const g = await bracketBody(); await cursor(true);
  await start("SCREW AND NUT");
  await say("socket head screw"); await select([g]); await sleep(600); await select([]);
  await say("Grab a Counterbore"); await libPoint("Counterbore", "Counterbore (Holes & cut-outs)"); await mk({ kind: "counterbore", height: 14.5, x: 12, z: 0, elevation: 0 }); const c = await last(); await select([c]); await cap("Already a hole", 1200);
  await say("Set Screw size"); { const s = selWith("M30"); await choose(s, "M5", "Screw size: M5"); }
  await say("six-sided Polygon"); await mk({ kind: "polygon", sides: 6, hole: true, width: 12, depth: 12, height: 5, x: 12, z: 0, elevation: -0.5 }); const n = await last(); await select([n]); await point(lbl("Sides"), "Polygon, 6 sides, as a hole", 1300);
  await say("Set Nut pocket"); { const s = page.locator("select").filter({ hasText: "M30" }).filter({ visible: true }).first(); await choose(s, "M5", "Nut pocket: M5"); } await sleep(300);
  await upd({ id: n, x: 12, z: 0, elevation: -0.5 }).catch(() => {});
  await say("Group them"); await select([g, c, n]); await clickOn(page, btn("Group"), { label: "Group", after: 1500 }); await select([]);
  await say("screw head sits flush"); await look("top", 0.6, 700); await cap("Top: pocket for the screw head", 1800);
  await say("can't spin"); await look("bottom", 0.6, 700); await cap("Bottom: hex pocket, the nut can't spin", 2400);
  await look("front-right-top", 0.6, 600);
  await showcase(0.55); await finish();
};
S["PRINTED THREADS"] = async () => {
  await preframe(() => threads(), "front-right-top", 0.6);
  const [bolt, nut] = await threads(); await cursor(true);
  await start("PRINTED THREADS");
  await say("M12 bolt"); await cap("M12 bolt and nut", 1500);
  await say("Clearance makes"); await select([nut]); await point(lbl("Clearance (XY)"), "Clearance (XY): wider across", 1500);
  await say("Play along the axis gives"); await point(lbl("Play along the axis"), "Play along the axis (Z)", 1500);
  await say("starts at point four"); await cap("New nut: 0.4 and 0", 1800);
  await say("guide suggests"); await field("Clearance (XY)", 0.2, "Clearance: 0.2"); await field("Play along the axis", 0.2, "Play along the axis: 0.2");
  await say("short test screw"); await select([]); await cap("Print a short test pair first", 2000);
  await say("snap along its layers"); await cap("Standing: layers across the screw", 2000);
  await say("Split lengthwise"); await select([bolt]); const sl = await show(btn("Split lengthwise and lay flat")); await clickOn(page, sl, { label: "Split lengthwise and lay flat", after: 2500 }); await select([]);
  await say("both halves lie flat"); await frameObj({ fill: 0.6, ms: 900 });
  await say("layers run along"); await cap("Lying flat: layers along the screw", 2200);
  await say("Centering pins are on"); await cap("With centring pins: on already", 2000);
  await showcase(0.6); await finish();
};
S["SNAP-FIT"] = async () => {
  await preframe(() => snap(), "front-right-top", 0.7);
  await cursor(true); await start("SNAP-FIT");
  await say("the snap-fit"); await libPoint("Snap-fit"); const s = await snap(); await select([s]);
  await say("hook and a catch"); await point(lbl("Part"), "Hook and catch", 1500);
  await say("slope under the hook"); await point(lbl("Entry angle"), "Entry angle: slides in", 1500);
  await say("face above it holds"); await point(lbl("Holding angle"), "Holding angle: holds", 1300);
  await say("ninety degrees"); await field("Holding angle", 90, "90°: holds for good");
  await say("forty-five"); await field("Holding angle", 45, "45°: comes apart again"); await field("Holding angle", 90, "Back to 90°");
  await say("Arm thickness, the panel"); await point(lbl("Arm thickness"), "Arm thickness", 1200);
  { const st = page.getByText(/%/).filter({ visible: true }).first(); if (await st.count()) await point(st, "How much the arm stretches", 2200); }
  await say("under about two percent"); await cap("PLA: under 2 %  ·  PETG / ABS: under 4 %", 3000);
  await say("arm longer or thinner"); await field("Undercut", 0.8, "Hook reaches in less");
  await say("arm lies flat"); await select([]); await cap("Print the arm lying flat", 2200);
  await showcase(0.7); await finish();
};
S["HIRTH JOINT"] = async () => {
  await preframe(() => hirthPair({ gap: 30 }), "front-right-top", 0.55);
  await cursor(true); await start("HIRTH JOINT");
  await say("Hirth joint"); await libPoint("Hirth Joint", "Hirth Joint (Mechanics & moving parts)"); await mk({ kind: "hirth", width: 50, depth: 50, height: 10, x: 0, z: 0, name: "Hirth Joint", color: PURPLE }); const a = await last(); await select([a]);
  await say("ring of teeth"); await point(lbl("Teeth"), "Teeth: 24", 1500);
  await say("Flip a copy"); await select([]); await mk({ kind: "hirth", width: 50, depth: 50, height: 10, x: 0, z: 0, elevation: 45, rotationX: 180, name: "Hirth top", color: GOLD }); const b = await last(); await cap("Copy, flipped front to back", 1500);
  await slide(b, { e: -38.3 }, 2200);
  await say("center the two halves"); await cap("Teeth center the halves", 1600);
  await say("Put a bolt through"); await cap("Bolt through the middle", 1600);
  await say("Loosen it"); await slide(b, { e: 8 }, 700); await upd({ id: b, rotationZ: 15 }).catch(() => {}); await sleep(400); await slide(b, { e: -8 }, 700); await cap("One tooth = 15°", 1600);
  await say("More teeth means"); await select([a]); await point(lbl("Teeth"), "24 teeth = 15° steps", 2000); await select([]);
  await showcase(0.55); await finish();
};
S["WHICH ONE"] = beautyLine("WHICH ONE", 34000);
S["OUTRO"] = beautyLine("OUTRO", 14000);
S.FRAME_TEST = async () => { await sign(); await setCam("right", 0.7); await page.screenshot({ path: SHOTS + "/ft1.png" }); await lay.call("layerling_delete_objects", { ids: (await objs()).map(q=>q.id) }); await mk({ kind: "roundedBox", width: 40, depth: 40, height: 20 }); await setCam("front-right-top", 0.45); await page.screenshot({ path: SHOTS + "/ft2.png" }); };
S.NUT_TEST = async () => { const g = await bracketBody(); await mk({ kind: "counterbore", screwSize: "M5", height: 9, x: 12, z: 0, elevation: 0 }); const c = await last(); await mk({ kind: "polygon", nut: "M5", hole: true, sides: 6, x: 12, z: 0, elevation: -0.5 }); const n = await last(); console.log(JSON.stringify((await objs()).map(o=>[o.name,o.kind,o.position,o.dimensions]))); await lay.call("layerling_group_objects", { ids: [g, c, n] }); for (const f of ["front-right-top","front-right-bottom"]) { await setCam(f, 0.5); await zoomAt(page, 760, 560, { ticks: 12, ms: 300, cursor: false }); await page.screenshot({ path: SHOTS + "/nut-" + f + ".png" }); } };
S.THUMB = async () => {
  await cursor(false); try { await lay.call("layerling_show_workplane", { visible: false }); } catch (e) { console.log("wp", String(e).slice(0,150)); }
  const shot = async (n, face, fill) => { await setCam(face, fill); await sleep(800); await page.screenshot({ path: SHOTS + "/th-" + n + ".png" }); await lay.call("layerling_delete_objects", { ids: (await objs()).map(q=>q.id) }); };
  if (!process.env.ONLY2) { const g = await organizer(); const p = await splitParts(g, "x", 0, "dovetail"); const o = (await objs()).sort((a,b)=>b.position.x-a.position.x); await upd({ id: o[0].id, x: o[0].position.x + 45, elevation: 35 }); await shot("dove", "front-right-top", 0.8); }
  { const [a,b] = await hirthPair({ gap: 28 }); await upd({ id: b, color: ORANGE }); await shot("hirth", "front-right-top", 0.7); }
  { const [a] = await threads({ x: 0 }); await upd({ id: a, color: BLUE }); await shot("bolt", "front-right-top", 0.7); }
  if (!process.env.ONLY2) { const g = await figure(); const p = await splitParts(g, "z", 40, "magnets"); const top = (await objs()).sort((a,b)=>b.position.elevation-a.position.elevation)[0]; await upd({ id: top.id, elevation: top.position.elevation + 30 }); await shot("magnet", "front-right-top", 0.6); }
};
S.LINEUP_TEST = async () => { await lineup(); await setCam("front-right-top", 0.9); await page.screenshot({ path: `${SHOTS}/lineup.png` }); };

const want = process.argv.slice(2); const names = want.length ? want : Object.keys(S).filter((n) => !/TEST/.test(n));
for (const n of names) {
  if (!S[n]) { console.log("no scene", n); continue; }
  console.log("SCENE", n); await reset();
  try { await S[n](); } catch (e) { console.log("  FAILED", n, String(e).slice(0, 300)); try { await rec?.stop(path.join(OUT, `${fsafe(n)}.failed.mp4`)); } catch {} }
  await page.screenshot({ path: `${SHOTS}/end-${n.replace(/[^A-Za-z]/g, "_")}.png` });
}
await browser.close(); lay.close(); process.exit(0);
