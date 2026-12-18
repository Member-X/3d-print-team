// Footage for "Six Shaped Boxes in Layerling" (Layerling v1.205, Long 16:9). Built on bd-long.mjs.
// One clip per voice section. Usage (from layerling-recorder/): node sh-long.mjs [SCENE ...]
// Clips -> video-scripts/shaped-boxes-lids/footage/<SCENE>.mp4 (+ .marks.json)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";
import { builders, COL } from "./sh-builds.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/shaped-boxes-lids";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sh";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const VB = "shaped-boxes-lids-voiceover";
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, VB + ".sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });
const SEC0 = {}; sj.sections.forEach(([n, s]) => { SEC0[n] = s; });
const PAUSES = JSON.parse(fs.readFileSync(path.join(PROJ, VB + "-held.sections.json"), "utf8")).pauses ?? [];
const inner = (s0, t) => PAUSES.filter(([at]) => at > s0 + 0.01 && at <= s0 + t + 1e-6).reduce((a, [, p]) => a + p, 0);

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, screen: { width: 3000, height: 3000 } });
const B = builders(lay);
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const upd = (a) => lay.call("layerling_update_object", a);
const fc = (fn, arg) => page.evaluate(fn, arg);
await page.addStyleTag({ content: `.transform-overlay{display:none!important}` });
await page.evaluate(() => setInterval(() => { for (const e of document.querySelectorAll("div,span,p,button")) { const t = (e.textContent || "").trim(); if (e.children.length < 4 && t.length < 90 && (/^MCP /.test(t) || /^Update available/.test(t) || /updated by MCP/.test(t))) { (e.closest("[role=status]") || e).style.visibility = "hidden"; } } }, 150));
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const select = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };

// ---------- ui ----------
const ribbon = (name) => page.locator(`button[title^="${name}"], button[aria-label^="${name}"]`).filter({ visible: true }).first();
const HP = ".shell-panel:not(.lid-panel)", LP = ".lid-panel";
const tid = (t) => page.locator(`[data-testid="${t}"]`).filter({ visible: true }).first();
const hbtn = (re) => page.locator(`${HP} button`).filter({ hasText: re }).filter({ visible: true }).first();
const lbtn = (re) => page.locator(`${LP} button`).filter({ hasText: re }).filter({ visible: true }).first();
const llabel = (re) => page.locator(`${LP} label`).filter({ hasText: re }).filter({ visible: true }).first();
const hfield = (re) => page.locator(`${HP} label`).filter({ hasText: re }).filter({ visible: true }).locator("input[type=text], input:not([type])").first();
const lfield = (re) => page.locator(`${LP} label`).filter({ hasText: re }).filter({ visible: true }).locator("input[type=text], input:not([type])").first();
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
const ifield = (re) => insp().locator("label").filter({ hasText: re }).locator("input[type=text], input:not([type])").first();
const ilabel = (re) => insp().locator("label").filter({ hasText: re }).first();
async function press(loc, label, after = 500) { await clickOn(page, loc, { label, after, hold: label ? 450 : 200 }); }
async function point(loc, label, hold = 1100) { await loc.scrollIntoViewIfNeeded().catch(() => {}); await pointAt(page, loc, { label, hold }); }
async function field(loc, value, label, after = 400) { await typeInto(page, loc, String(value), { label, after: Math.min(after, 400), delay: 50, hold: 250 }); }
async function quiet(loc, value) { await loc.scrollIntoViewIfNeeded(); await loc.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(String(value)); await page.keyboard.press("Enter"); await sleep(250); }
async function closePanels() { for (const n of ["Close lid", "Cancel hollowing", "Cancel split"]) { const b = page.getByRole("button", { name: n }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); } await sleep(300); }
const pw = async (ms) => { rec?.pause(); await sleep(ms); rec?.resume(); };
async function openHollow(id, show = true) { await select([id]); if (show) await press(ribbon("Hollow"), "Edges & walls → Hollow", 150); else await ribbon("Hollow").click(); await pw(1000); }
async function extras(show = true) {
  const d = page.locator("[data-testid=shell-extras]").first();
  if (!(await d.evaluate((e) => e.open))) { if (show) await press(d.locator("summary"), "Box extras", 200); else await d.locator("summary").click(); await pw(400); }
}
async function dividersOn(show = true) { const b = hbtn(/^\s*Dividers\s*$/); if ((await b.getAttribute("aria-pressed")) !== "true") { if (show) await press(b, "Dividers", 200); else await b.click(); await pw(900); } }
async function applyHollow(show = true) { const b = page.locator(`${HP} button`).filter({ hasText: /^\s*Hollow\s*$/ }).filter({ visible: true }).last(); if (show) await press(b, "Hollow", 150); else await b.click(); await pw(2000); return last(); }
async function noPreview() { const t = page.locator("[data-testid=lid-preview-toggle]").first(); if ((await t.count()) && (await t.isChecked())) { rec?.pause(); await t.click(); await sleep(700); rec?.resume(); } }
async function openLid(id, show = true) { await select([id]); if (show) await press(ribbon("Lid"), "Edges & walls → Lid", 150); else await ribbon("Lid").click(); await pw(1200); await noPreview(); }
async function makeLid(show = true) { const b = lbtn(/^\s*Make lid\s*$/); if (show) await press(b, "Make lid", 150); else await b.click(); rec?.pause(); await sleep(2800); await select([]); await frameObj({ fill: 0.6, ms: 200, region: NARROW }); rec?.resume(); }
/** Cutaway: build a finished copy off to the side by MCP, show only its box (or lid). endCutaway puts the work back. */
async function cutaway(key, lidArgs, { face = "front-right-top", fill = 0.6, keep = isBox } = {}) {
  rec?.pause(); await closePanels(); const before = (await objs()).map((o) => o.id);
  const b = await B[key + "Body"](); const h = await B[key + "Hollow"](b); await lay.call("layerling_make_lid", { ids: [h], centreOnPlate: false, timeoutMs: 90000, ...lidArgs });
  const fresh = (await objs()).filter((o) => !before.includes(o.id));
  const show = fresh.find(keep) ?? fresh[0];
  const r = await lay.call("layerling_hide_others", { ids: [show.id] }); await select([]);
  await lay.call("layerling_capture_image", { face }); await sleep(500); await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: 0, dy: TILT * 0.6, ms: 300 });
  await frameObj({ fill, ms: 200, region: NARROW }); rec?.resume();
  return { fresh: fresh.map((o) => o.id), hidden: r?.hiddenIds ?? before };
}
async function endCutaway(cw, boxId, restore) {
  rec?.pause(); await lay.call("layerling_delete_objects", { ids: cw.fresh });
  for (const id of cw.hidden) { try { await upd({ id, hidden: false }); } catch {} }
  await select([]); await view("front-right-top", 0.6, NARROW); await openLid(boxId, false); if (restore) await restore(); rec?.resume();
}
const ensureChecked = async (loc) => { const cb = loc.locator("input[type=checkbox]").first(); if ((await cb.count()) && !(await cb.isChecked())) { await loc.click(); await sleep(600); } };
async function addWall(dir, { at, start, end, slant }, text) {
  await press(tid(dir === "along" ? "shell-walls-add-along" : "shell-walls-add-across"), dir === "along" ? "Wall along" : "Wall across", 500);
  if (text) await lab(text);
  await quiet(hfield(dir === "along" ? /Distance from the left/ : /Distance from the back/), at);
  if (start != null) await quiet(hfield(/^\s*Start/), start);
  if (end != null) await quiet(hfield(/^\s*End/), end);
  if (slant != null) await quiet(hfield(/^\s*Slant/), slant);
}
/** Drag the picked wall's end grip on the plan a little, as the narration says, then type the exact slant. */
async function dragSlant(slant) {
  const g = page.locator("[data-testid=shell-walls-editor] [data-testid=shell-walls-grip-to]").filter({ visible: true }).last(); // grips belong to the picked wall
  const bb = await g.boundingBox().catch(() => null);
  if (bb) {
    const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2, dy = slant > 0 ? 18 : -18;
    await pointAt(page, g, { label: "Drag the end off its line", hold: 500 });
    await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move(x, y + dy, { steps: 18 }); await page.mouse.up(); await sleep(400);
  } else console.log("  no grip");
  await quiet(hfield(/^\s*Slant/), slant);
}
// shape library
async function library(quiet = false) {
  const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first();
  if (quiet) { await sb.click(); await sleep(900); return; }
  await clickOn(page, sb, { label: "Shapes", hold: 300, after: 200 }); await pw(600);
}
const libBtn = (name) => page.getByRole("button", { name: new RegExp(`^${name}`) }).filter({ visible: true }).first();
async function scrollTo(loc) { await loc.evaluate((el) => el.scrollIntoView({ block: "center" })); await sleep(150); }
/** Pick a shape in the library, click it onto the workplane, then size/colour it by MCP (a size caption shows). */
async function place(name, size, label, { pre, cam } = {}) {
  // with cam, the finished box stays on screen; the cut goes straight to a clear plate with the library open
  if (cam) { rec?.pause(); await camFor(cam, cam === "cap" ? 0.55 : 0.5); await library(true); rec?.resume(); } else await library();
  if (pre) await pre(); const b = libBtn(name); await scrollTo(b);
  await clickOn(page, b, { label: label ?? name, after: 200, hold: 400 });
  const n0 = (await objs()).length;
  await clickAt(page, W * 0.42, H * 0.6, { label: "Click to place", after: 300 }); rec?.pause(); await sleep(700);
  const o = await objs(); if (o.length <= n0) throw new Error("placing " + name + " made nothing");
  const id = o.at(-1).id; await page.keyboard.press("Escape").catch(() => {});
  if (size) await upd({ id, x: 0, z: 0, ...size });
  await select([id]); rec?.resume();
  return id;
}

// ---------- recording + narration sync ----------
let rec = null, t0 = 0, cur = "", marks = [], after = 0;
const clk = () => (Date.now() - t0) / 1000 - (rec?.pausedSeconds?.() ?? 0);
const fsafe = (n) => n.replace(/[^A-Za-z0-9 ,.-]+/g, "_");
async function start(name) {
  cur = name; marks = []; after = 0; rec = await startRecording(page, path.join(OUT, "frames", fsafe(name))); t0 = Date.now();
  let depth = 0; const p0 = rec.pause.bind(rec), r0 = rec.resume.bind(rec);
  rec.pause = () => { if (depth++ === 0) p0(); }; rec.resume = () => { if (depth > 0 && --depth === 0) r0(); };
  await sleep(300);
}
async function finish(target = SLOT[cur] + inner(SEC0[cur], SLOT[cur] - 0.05)) {
  await fc(() => { window.__fc?.ring(null); window.__fc?.label(null); });
  let dir = 1;
  while (clk() < target + 0.3) {
    const left = target + 0.3 - clk();
    if (left > 1.2) { const ms = Math.min(3500, left * 1000); await orbit(page, { from: { x: W * 0.35, y: H * 0.9 }, dx: dir * W * 0.03 * (ms / 3500), ms }); dir = -dir; }
    else await sleep(Math.max(50, left * 1000));
  }
  const out = path.join(OUT, `${fsafe(cur)}.mp4`); const info = await rec.stop(out, { tail: 0.4 });
  fs.writeFileSync(path.join(OUT, `${fsafe(cur)}.marks.json`), JSON.stringify({ slot: target, marks }, null, 1));
  fs.rmSync(path.join(OUT, "frames", fsafe(cur)), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(28)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
}
const SRT = fs.readFileSync(path.join(PROJ, VB + ".srt"), "utf8").trim().split(/\r?\n\r?\n/).map((b) => {
  const L = b.split(/\r?\n/); const g = L[1].match(/(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)/).slice(1).map(Number);
  return { s: g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000, e: g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000, text: L.slice(2).join(" ") };
});
async function say(phrase, lead = 0.3) {
  const s0 = SEC0[cur], end = s0 + SLOT[cur]; const low = phrase.toLowerCase(); let hit = null;
  for (const c of SRT) {
    if (c.e < s0 + after - 0.05 || c.s > end) continue;
    const i = c.text.toLowerCase().indexOf(low); if (i < 0) continue;
    const t = c.s + (c.e - c.s) * (i / Math.max(1, c.text.length)) - s0; if (t + 0.05 < after) continue; hit = t; break;
  }
  if (hit == null) { console.log(`  no phrase "${phrase}" in ${cur}`); return; }
  after = hit; const target = Math.max(0, hit - lead); const wait = target + inner(s0, target); const now = clk();
  if (wait > now) await sleep((wait - now) * 1000); else if (now - wait > 0.4) console.log(`  LATE "${phrase}" by ${(now - wait).toFixed(1)}s`);
  marks.push({ phrase, target: +target.toFixed(2), actual: +(clk()).toFixed(2) });
}
const lab = (t, x = W * 0.3, y = H * 0.86) => fc(([t, x, y]) => t ? window.__fc?.label(t, { x, y, width: 0, height: 0 }) : window.__fc?.label(null), [t, x, y]);
const cap = async (t, ms = 1800) => { await lab(t); await sleep(ms); await lab(null); };

// ---------- camera ----------
async function frameObj({ fill = 0.55, ms = 1500, region = [80, 1500] } = {}) {
  const [RX0, RX1] = region, RY0 = 140, RY1 = H - 70; const cx = (RX0 + RX1) / 2, cy = (RY0 + RY1) / 2;
  const boxOf = async () => { const f = path.join(SHOTS, "_frame.png"); await page.screenshot({ path: f }); return JSON.parse(execFileSync("python", ["objbox.py", f, RX0, RY0, RX1, RY1].map(String)).toString().trim() || "null"); };
  const touches = (b) => b[0] <= RX0 + 6 || b[1] <= RY0 + 6 || b[2] >= RX1 - 6 || b[3] >= RY1 - 6;
  const pan = async (ax, ay, bx, by, steps) => { await page.mouse.move(ax, ay); await page.mouse.down({ button: "middle" }); await page.mouse.move(bx, by, { steps }); await page.mouse.up({ button: "middle" }); await sleep(200); };
  let b = await boxOf();
  for (let k = 0; k < 8 && b && touches(b); k++) { await zoomAt(page, cx, cy, { ticks: -6, ms: 350, cursor: false }); await sleep(100); b = await boxOf(); }
  if (!b) return console.log("  frameObj: no model");
  { const bx = (b[0] + b[2]) / 2, by = (b[1] + b[3]) / 2; if (Math.hypot(bx - cx, by - cy) > 12) { await pan(bx, by, cx, cy, Math.round(ms / 25)); b = await boxOf(); } }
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
    if (Math.hypot(mx - cx, my - cy) > 20) { await pan(mx, my, cx, cy, 8); b = await boxOf(); if (!b) return; }
  }
  await sleep(250);
}
const NARROW = [80, 1500], WIDE = [80, W - 80];
const TILT = Number(process.env.TILT ?? 120);
async function view(face = "front-right-top", fill = 0.55, region = NARROW, ms = 300) { await lay.call("layerling_capture_image", { face }); await sleep(500); await frameObj({ fill, ms, region }); }
async function reframe(fill = 0.6, region = NARROW) { rec?.pause(); await frameObj({ fill, ms: 200, region }); rec?.resume(); }
async function turnTo(face, fill = 0.6, region = NARROW) { rec?.pause(); await view(face, fill, region); rec?.resume(); }
async function tiltUp(ms = 1300) { await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: 0, dy: TILT, ms }); }
/** Close-up on one object: hide the rest (Hide others), look from a face, frame it. A cut in the footage. */
async function focusOn(pick, face = "front-right-top", fill = 0.6, tilt = true) {
  rec?.pause(); const o = await objs(); const id = typeof pick === "function" ? o.find(pick)?.id : pick;
  if (!id) { console.log("  focusOn: nothing"); rec?.resume(); return; }
  await lay.call("layerling_hide_others", { ids: [id] }); await select([]);
  await lay.call("layerling_capture_image", { face }); await sleep(500); if (tilt) await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: 0, dy: TILT * 0.6, ms: 300 });
  await frameObj({ fill, ms: 200, region: NARROW }); rec?.resume();
}
const isBox = (o) => !/ lid| pin| clip| clasp|Group/i.test(o.name);
const isLid = (o) => / lid$/.test(o.name);

// ---------- finished designs ----------
async function reset() {
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(100); }
  await closePanels();
  try { await lay.call("layerling_close_group", {}); } catch {}
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); await cursor(true); await sleep(300);
}
async function spreadTriLids() { const ls = (await objs()).filter((o) => / lid|Group/.test(o.name) && !/^Triangle box$/.test(o.name)); if (ls.length < 2) return; const cx = ls.reduce((a, o) => a + o.position.x, 0) / ls.length, cz = ls.reduce((a, o) => a + o.position.z, 0) / ls.length; for (const o of ls) { const dx = o.position.x - cx, dz = o.position.z - cz, d = Math.hypot(dx, dz) || 1; await upd({ id: o.id, x: o.position.x + 10 * dx / d, z: o.position.z + 10 * dz / d }); } }
/** All six boxes (no lids) in two rows. */
async function showAll(fill = 0.85) {
  await reset();
  for (const [k, x, z] of [["hex", -170, -100], ["round", 0, -100], ["heart", 170, -100], ["cap", -150, 110], ["star", 70, 110], ["tri", 260, 110]]) { const h = await B.all(k, { lidOn: false }); await upd({ id: h, x, z }); }
  await select([]); await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(400); await tiltUp(300); await frameObj({ fill, ms: 200, region: WIDE });
}
async function show(key, { lidOn = true, face = "front-right-top", fill = 0.8 } = {}) {
  await reset(); const h = await B.all(key, { lidOn }); if (key === "tri" && lidOn) await spreadTriLids(); await select([]); await lay.call("layerling_capture_image", { face }); await sleep(400);
  await tiltUp(300); await frameObj({ fill, ms: 200, region: WIDE }); return h;
}
/** A plain body set up before a clip, deleted again, so the camera is ready for the shape the clip places. */
async function camFor(key, fill = 0.5) { await reset(); const b = await B[key + "Body"](); await select([]); await view("front-right-top", fill, NARROW); await lay.call("layerling_delete_objects", { ids: [b] }); await sleep(400); }

// ---------- scenes ----------
const S = {};
S["HOOK"] = async () => {
  await show("hex");
  await start("HOOK"); await cursor(false);
  await say("A hexagon with"); await cap("HEXAGON · HINGE + CLIP", 1800);
  await say("A round box"); rec.pause(); await show("round"); rec.resume(); await cap("ROUND · TWIST LOCK", 1800);
  await say("A heart"); rec.pause(); await show("heart"); rec.resume(); await cap("HEART · MAGNETS", 1800);
  await say("pencil capsule"); rec.pause(); await show("cap"); rec.resume(); await lab("CAPSULE");
  await say("a star"); rec.pause(); await show("star"); rec.resume(); await lab("STAR");
  await say("a triangle with three lids"); rec.pause(); await show("tri"); rec.resume(); await lab("TRIANGLE · 3 LIDS");
  await say("Six boxes"); rec.pause(); await showAll(); rec.resume(); await lab("6 BOXES, NONE OF THEM SQUARE");
  await say("In Layerling"); await lab("Layerling: free, in your browser · layerling.com");
  await say("The dividers and the lid follow"); await lab(null);
  await cursor(true); await finish();
};
S["WHAT CHANGES ON A SHAPED BOX"] = async () => {
  await reset(); const b = await B.hexBody(); await select([]); await view("front-right-top", 0.5, NARROW);
  await start("WHAT CHANGES ON A SHAPED BOX");
  await say("If you saw my box dividers"); await cap("Same panels as the box dividers video", 2200);
  await say("You pick a shape"); await openHollow(b);
  await say("set the wall thickness"); await point(hfield(/Wall thickness/), "Wall thickness", 700);
  await say("and add dividers"); await extras(); await dividersOn();
  await say("Even grid for quick"); await point(tid("shell-dividers-even"), "Even grid", 900); await quiet(hfield(/Dividers across/), 2); await quiet(hfield(/Dividers along/), 1);
  await say("or By hand"); await point(tid("shell-dividers-manual"), "By hand", 1200);
  await say("dividers stop at the wall"); await tiltUp(1200); await reframe(0.6); await cap("Dividers stop at the wall", 1800);
  await say("On a curve or a slant"); await cap("Trimmed to fit, by themselves", 2000);
  await say("The lid follows the outline"); const h = await applyHollow(); await select([]); await openLid(h);
  await say("A Push in lid"); await point(lbtn(/^\s*Push in\s*$/), "Push in: a lip in the same shape", 1500);
  await say("an Over the top lid"); await point(lbtn(/^\s*Over the top\s*$/), "Over the top: a rim outside", 1500);
  await say("some lids care about the shape"); await lab(null);
  await say("Screw on, Screw in and Bayonet"); await point(lbtn(/^\s*Screw on\s*$/), "Screw on", 500); await point(lbtn(/^\s*Screw in\s*$/), "Screw in", 500); await point(lbtn(/^\s*Bayonet\s*$/), "Bayonet: round bodies only", 1000);
  await say("Clips need a straight wall"); await cap("Clips: a straight wall", 1800);
  await say("when a lid splits"); await point(tid("lid-split"), "Split the lid: straight rows only", 1800);
  await say("Most of these boxes"); await closePanels();
  await finish();
};
S["THE HEXAGON BOX"] = async () => {
  await show("hex", { fill: 0.6 }); await cursor(false);
  await start("THE HEXAGON BOX");
  await say("First, the hexagon", 0.8); await cursor(true); const p = await place("Polygon", { color: COL.hex }, "Polygon", { cam: "hex" });
  await say("Sides set to six"); await field(ifield(/^\s*Sides/), 6, "Sides: 6", 400);
  await say("a hundred and thirty wide"); await upd({ id: p, width: 130, depth: 150, height: 50 }); await lab("130 × 150 × 50 mm"); await reframe(0.5); await select([p]);
  await say("That keeps it a regular hexagon"); await lab("Flat sides left and right, points front and back");
  await say("Flat side in front"); await lab(null); await point(ilabel(/Flat side in front/), "Flat side in front: off", 1600);
  await say("Hollow, two millimeter"); await openHollow(p); await field(hfield(/Wall thickness/), 2, "Wall thickness: 2 mm", 300);
  await say("Even grid, two dividers"); await extras(false); await dividersOn(false); await field(hfield(/Dividers across/), 2, "Dividers across: 2", 100); await field(hfield(/Dividers along/), 1, "Dividers along: 1", 100);
  await say("Divider thickness to one point six"); await field(hfield(/Divider thickness/), 1.6, "Divider thickness: 1.6 mm", 300);
  await say("Divider height is measured"); await field(hfield(/Divider height/), 38, "Divider height: 38 mm", 300);
  await say("Look at the compartments"); const h = await applyHollow(false); await select([]); await tiltUp(1400); await reframe(0.62);
  await say("The dividers run right up"); await cap("They stop at the angled walls", 2000);
  await say("Now the lid"); await openLid(h);
  await say("Push in, then Hinge"); await press(lbtn(/^\s*Push in\s*$/), "Push in", 300); await press(llabel(/^\s*Hinge\s*$/), "Hinge", 600);
  await say("A clip latch needs"); await cap("A clip goes opposite the hinge", 2000);
  await say("With points at the front"); await cap("No straight wall at the front or back", 2200);
  await say("So I set Hinge side to Left"); await press(lbtn(/^\s*Left\s*$/), "Hinge side: Left", 900);
  await say("I set the pin to three"); await field(lfield(/Pin diameter/), 3, "Pin diameter: 3 mm", 300); await press(llabel(/Print the pin too/), "Print the pin too", 600);
  await say("Then I set Latches to one"); await field(lfield(/^\s*Latches/), 1, "Latches: 1", 300);
  await say("I pick Clips"); await press(lbtn(/^\s*Clips\s*$/), "Kind: Clips", 200); await makeLid(false);
  await say("The clip lands on the flat right side"); await focusOn(isBox, "right", 0.62); await cap("The clip's pin: flat right side", 1800);
  await say("It snaps over a pin"); await cap("Like a camera battery door", 2400);
  await say("When it's open"); await cap("Open: it hangs from the lid", 2200);
  await finish();
};
S["THE ROUND TWIST BOX"] = async () => {
  await show("hex", { fill: 0.6 });
  await start("THE ROUND TWIST BOX"); await cursor(false);
  await say("One box down"); await lab("1 OF 6");
  await say("give the video a like"); await lab(null); // the like pill is drawn in Remotion
  await say("It really helps");
  await say("Next, a round box"); await lab(null); rec.pause(); await show("round", { fill: 0.6 }); rec.resume();
  await say("A Cylinder"); await cursor(true); const c = await place("Cylinder", { width: 100, depth: 100, height: 60, color: COL.round }, "Cylinder", { cam: "round" }); await lab("Ø 100 × 60 mm");
  await say("hollowed with walls"); await lab(null); await openHollow(c); await field(hfield(/Wall thickness/), 2.4, "Wall thickness: 2.4 mm", 200); const h = await applyHollow(false); await select([]);
  await say("A round body opens up"); await openLid(h);
  await say("Screw on is a cap"); await point(lbtn(/^\s*Screw on\s*$/), "Screw on: a cap with a thread", 1600);
  await say("Screw in is a plug"); await point(lbtn(/^\s*Screw in\s*$/), "Screw in: a threaded plug", 1600);
  await say("And Bayonet is a twist lock"); await point(lbtn(/^\s*Bayonet\s*$/), "Bayonet: a twist lock", 900);
  await say("I'm using Bayonet"); await press(lbtn(/^\s*Bayonet\s*$/), "Bayonet", 600);
  await say("It puts lugs"); const cw = await cutaway("round", { type: "bayonet" }, { fill: 0.65 }); await cap("Lugs on the box, L-shaped slots in the cap", 2600);
  await say("Push the cap down"); await cap("Push down, turn clockwise, click", 2400);
  await say("Three lugs is the default"); await endCutaway(cw, h, async () => { await lbtn(/^\s*Bayonet\s*$/).click(); await sleep(800); }); await point(lfield(/^\s*Lugs/), "Lugs: 3", 1500);
  await say("slope at forty-five"); await cap("45° slopes underneath", 2000);
  await say("designed to print without supports"); await cap("Box upright, cap upside down", 2400);
  await say("called the Detent"); await point(lfield(/Detent height/), "Detent: stops it turning back", 1800);
  await say("one more option, Flip-top"); await press(llabel(/^\s*Flip-top/), "Flip-top", 600);
  await say("It cuts a round opening"); await cap("A round opening with a flap", 1600);
  await say("I set the Opening"); await field(lfield(/^\s*Opening/), 20, "Opening: 20 mm", 300);
  await say("That's why this box has no divider"); await makeLid(false); await focusOn(isLid, "front-right-top", 0.55);
  await say("It's a shaker"); await cap("A shaker: beads, screws", 2400);
  await say("A thin strip at the back"); await cap("The thin strip is the flap's hinge", 2200);
  await say("recommends PETG"); await cap("Cap: PETG or polypropylene", 2200);
  await say("In PLA"); await cap("PLA: the strip can crack", 2000);
  await finish();
};
S["THE HEART BOX"] = async () => {
  await show("heart", { fill: 0.6 }); await cursor(false);
  await start("THE HEART BOX");
  await say("Now a heart", 0.5); await cursor(true); const p = await place("Heart", { color: COL.heart }, "Heart", { cam: "heart", pre: async () => { const d = libBtn("Decorative outlines"); await scrollTo(d); await point(d, "Decorative outlines", 900); } });
  await say("a hundred and forty wide"); await upd({ id: p, width: 140, depth: 130, height: 40 }); await lab("140 × 130 × 40 mm"); await reframe(0.5); await select([p]);
  await say("hollow it with two point four"); await lab(null); await openHollow(p); await field(hfield(/Wall thickness/), 2.4, "Wall thickness: 2.4 mm", 200);
  await say("This one's for two people"); await extras(false); await dividersOn(false);
  await say("one divider across and none along"); await field(hfield(/Dividers across/), 1, "Dividers across: 1", 100); await field(hfield(/Dividers along/), 0, "Dividers along: 0", 100);
  await say("I set the height to Flush"); await press(hbtn(/^\s*Flush\s*$/), "Flush: up to the rim", 600);
  await say("That matters for the labels"); const h = await applyHollow(false); await select([]); await reframe(0.6);
  await say("I don't want a hinge"); await openLid(h);
  await say("So the lid is Push in"); await press(lbtn(/^\s*Push in\s*$/), "Push in", 300); await press(llabel(/^\s*Magnets in the corners/), "Magnets in the corners", 600);
  await say("four magnet pockets"); await point(lfield(/Magnet diameter/), "6 × 2 mm by default", 900); const cw = await cutaway("heart", { type: "plug", thickness: 2.8, magnets: true }, { face: "top", fill: 0.6 }); await cap("4 pockets in the box, 4 in the lid", 1400);
  await say("press the magnets into the box first"); await cap("1. Magnets into the box", 2000);
  await say("put one more magnet on top"); await cap("2. One more on top of each", 2000);
  await say("press the lid down"); await cap("3. Press the lid onto them", 2000);
  await say("each pair pulls together"); await cap("Each pair pulls together", 1800);
  await say("Then labels"); await endCutaway(cw, h, async () => { await lbtn(/^\s*Push in\s*$/).click(); await sleep(500); await ensureChecked(llabel(/^\s*Magnets in the corners/)); }); await point(tid("lid-labels"), "Labels for the compartments", 900);
  await say("I pick Outside"); await press(tid("lid-label-side-outside"), "Outside", 600);
  await say("type HIS"); await field(tid("lid-label-text-0"), "HIS", "HIS", 200); await field(tid("lid-label-text-1"), "HERS", "HERS", 200);
  await say("You can type any names"); await makeLid(false); await select([]); await reframe(0.62);
  await say("They're cut into the top"); { rec.pause(); const L = (await objs()).find(isLid); if (L) { await lay.call("layerling_hide_others", { ids: [L.id] }); await upd({ id: L.id, rotationX: 180 }); await select([]); await lay.call("layerling_capture_image", { face: "top" }); await sleep(500); await frameObj({ fill: 0.75, ms: 200, region: NARROW }); } rec.resume(); } await cap("Cut in, not raised: prints flat", 2200);
  await finish();
};
S["THE CAPSULE PENCIL BOX"] = async () => {
  await camFor("cap", 0.55);
  await start("THE CAPSULE PENCIL BOX");
  await say("The fourth shape is a capsule", 0.5); const p = await place("Capsule", { color: COL.cap }, "Capsule");
  await say("A regular pencil"); await cap("Pencil: about 19 cm (7.5 in)", 2000);
  await say("two hundred and forty long"); await upd({ id: p, width: 240, depth: 80, height: 40 }); await lab("240 × 80 × 40 mm"); await reframe(0.55); await select([p]);
  await say("hollow it with two"); await lab(null); await openHollow(p); await field(hfield(/Wall thickness/), 2, "Wall thickness: 2 mm", 200);
  await say("I switch to By hand"); await extras(false); await dividersOn(false); await press(tid("shell-dividers-manual"), "By hand", 300);
  await say("Remove all walls"); await press(tid("shell-walls-clear"), "Remove all walls", 300);
  await say("add one Wall across"); await addWall("across", { at: 38, start: 0, end: 236 }, "Runs the whole length"); await lab(null);
  await say("That makes two long lanes"); await tiltUp(1200); await reframe(0.6); await cap("Pens · pencils", 1800);
  await say("I keep the divider low"); await field(hfield(/Divider height/), 25, "Divider height: 25 mm", 300);
  await say("For the lid"); const h = await applyHollow(false); await select([]); await openLid(h);
  await press(lbtn(/^\s*Push in\s*$/), "Push in", 200); await press(llabel(/^\s*Hinge\s*$/), "Hinge", 300); await point(lbtn(/^\s*Back\s*$/), "Back", 400);
  await say("a three millimeter pin"); await field(lfield(/Pin diameter/), 3, "Pin diameter: 3 mm", 200);
  await say("Print the pin too"); await press(llabel(/Print the pin too/), "Print the pin too", 400);
  await say("Then I set Latches to one"); await field(lfield(/^\s*Latches/), 1, "Latches: 1", 300);
  await say("Hook clasps"); await press(lbtn(/^\s*Hook clasps\s*$/), "Kind: Hook clasps", 200);
  await makeLid(false);
  await say("A hook on the front"); await focusOn(isBox, "front", 0.7); rec.pause(); await zoomAt(page, 790, 650, { ticks: 14, ms: 200, cursor: false }); rec.resume(); await cap("Hook swings up over a stud on the lid", 2200);
  await say("I covered the hook clasp"); await cap("More in the new lid features video", 2600);
  await finish();
};
S["THE STAR BOX"] = async () => {
  await show("star", { fill: 0.6 }); await cursor(false);
  await start("THE STAR BOX");
  await say("Fifth, a star", 0.8); await cursor(true); const p = await place("Star", { color: COL.star }, "Star", { cam: "star" });
  await say("Its points are long and thin"); await cap("Long, thin points", 1600);
  await say("almost nothing left inside"); await cap("Walls leave little room in each point", 2000);
  await say("First I type the size"); await field(ifield(/Outer dimension/), 170, "Outer dimension: 170 mm", 200); await field(ifield(/^\s*Height/), 40, "Height: 40 mm", 200); await reframe(0.5); await select([p]);
  await say("I raise Inner dimension"); await point(ifield(/Inner dimension/), "Inner dimension: 20", 500); await field(ifield(/Inner dimension/), 55, "Inner dimension: 55 mm", 300);
  await say("That makes the star chunkier"); await cap("Fat points", 1200);
  await say("Outer fillet at eight"); await field(ifield(/Outer fillet/), 8, "Outer fillet: 8 mm", 200); await field(ifield(/Inner fillet/), 6, "Inner fillet: 6 mm", 200);
  await say("Hollow, two millimeter"); await openHollow(p); await quiet(hfield(/Wall thickness/), 2); await lab("Wall thickness: 2 mm");
  await say("Even grid, one divider"); await lab(null); await extras(false); await dividersOn(false); await quiet(hfield(/Dividers across/), 1); await quiet(hfield(/Dividers along/), 1); await field(hfield(/Divider height/), 30, "Divider height: 30 mm", 200);
  await say("Each divider stops"); const h = await applyHollow(false); await select([]); await tiltUp(1300); await reframe(0.62); await cap("Stops at the wall, even in the notches", 1800);
  await say("For the lid"); await openLid(h); await press(lbtn(/^\s*Over the top\s*$/), "Over the top", 600);
  await say("Then I tick Click bumps"); await press(llabel(/^\s*Click bumps/), "Click bumps", 600);
  await makeLid(false);
  await say("Small bumps inside the rim"); await focusOn(isBox, "front-right-top", 0.75); await cap("Bumps in the rim, dimples in the box", 2200);
  await say("On a shape with this many points"); await cap("No lip to line up in each point", 2400);
  await say("Check the fit"); await cap("Test print the fit", 1800);
  await finish();
};
S["THE TRIANGLE BOX"] = async () => {
  await camFor("tri");
  await start("THE TRIANGLE BOX");
  await say("Last, the triangle", 0.8); const p = await place("Polygon", { color: COL.tri }, "Polygon");
  await say("Sides set to three"); await field(ifield(/^\s*Sides/), 3, "Sides: 3", 300);
  await say("The Roof shape"); await library(); { const r = libBtn("Roof"); await scrollTo(r); await pointAt(page, r, { label: "Roof: lies on its side", hold: 1600 }); } await page.keyboard.press("Escape"); await sleep(300);
  await say("A hundred and eighty wide"); await upd({ id: p, width: 180, depth: 156, height: 40 }); await lab("180 × 156 × 40 mm"); await reframe(0.5); await select([p]);
  await say("Hollow, two"); await lab(null); await openHollow(p); await quiet(hfield(/Wall thickness/), 2); await lab("Wall thickness: 2 mm");
  await say("an even grid doesn't work"); await lab(null); await extras(false); await dividersOn(false); await quiet(hfield(/Dividers across/), 2); await quiet(hfield(/Dividers along/), 2); await tiltUp(1000); await reframe(0.6);
  await say("thin slivers in the corners"); await cap("Slivers in the corners", 1800);
  await say("So, By hand"); await press(tid("shell-dividers-manual"), "By hand", 200); await press(tid("shell-walls-clear"), "Remove all walls", 200);
  await say("One wall runs from the middle"); await addWall("along", { at: 88, start: 0, end: 51 }, "From the middle of the back"); await lab(null);
  await say("two more go from there"); await addWall("across", { at: 51, start: 88, end: 140 }); await addWall("across", { at: 81, start: 36, end: 88 });
  await say("I drag one end of each"); {
    const wall = (i) => page.locator("[data-testid=shell-walls-editor] [data-testid=shell-walls-wall]").nth(i);
    await wall(1).click({ force: true }).catch(() => console.log("  pick arm 1 failed")); await sleep(300); await dragSlant(30);
    await wall(2).click({ force: true }).catch(() => console.log("  pick arm 2 failed")); await sleep(300); await dragSlant(-30);
  }
  await say("one section in each corner"); await cap("One section in each corner", 1500);
  await say("I set them Flush"); await press(hbtn(/^\s*Flush\s*$/), "Flush", 400);
  await say("I want a lid for each section"); const h = await applyHollow(false); await select([]); await openLid(h);
  await say("Split the lid does that"); await point(tid("lid-split"), "Split the lid: straight rows only", 1600);
  await say("So I make one Push in lid"); await press(lbtn(/^\s*Push in\s*$/), "Push in", 200); await makeLid(false); await select([]); await reframe(0.6);
  const L = (await objs()).find((o) => / lid/.test(o.name));
  await select([L.id]); await press(ribbon("Split"), "Split & shape → Split", 700); await point(page.getByRole("textbox", { name: "Split plane rotation around X axis" }).first(), "Turn the cut to match", 900);
  await page.getByRole("button", { name: "Cancel split" }).filter({ visible: true }).first().click().catch(() => {}); await sleep(300); await select([]);
  await lab("Cut 1, 2, 3: along each wall"); const tip = await B.triSplit(L.id); await sleep(600); await lab(null);
  await say("The front section comes out"); await select(tip); await press(ribbon("Group"), "Group", 900); await select([]);
  await say("That's three lids"); { const ls = (await objs()).filter((o) => / lid|Group/.test(o.name) && !/^Triangle box$/.test(o.name)); const cx = ls.reduce((a, o) => a + o.position.x, 0) / ls.length, cz = ls.reduce((a, o) => a + o.position.z, 0) / ls.length; for (const o of ls) { const dx = o.position.x - cx, dz = o.position.z - cz, d = Math.hypot(dx, dz) || 1; await upd({ id: o.id, x: o.position.x + 10 * dx / d, z: o.position.z + 10 * dz / d }); } } await select([]); await reframe(0.62); await cap("3 lids, one over each corner", 1800);
  await say("the same trick works"); await cap("Works on any shape", 1500);
  await finish();
};
S["BEFORE YOU PRINT"] = async () => {
  await show("cap", { fill: 0.75 });
  await start("BEFORE YOU PRINT");
  await say("First, size"); await lab("1. SIZE");
  await say("so it needs a big bed"); await lab("240 mm long: needs a big bed");
  await say("On a smaller printer"); await lab("Smaller printer: make it shorter");
  await say("separate plates"); await lab("Box and lid can go on separate plates");
  await say("Second, fit"); rec.pause(); { const hx = await show("hex", { lidOn: false, fill: 0.55 }); await openLid(hx, false); } rec.resume(); await lab("2. FIT");
  await say("Print one small box"); await lab("Print one small box and lid first");
  await say("pick a looser Fit"); await lab(null); await point(lbtn(/Normal/), "Normal: 0.2 mm", 900); await point(lbtn(/Loose/), "Loose: 0.3 mm", 1200);
  await say("My every-lid video"); await cap("Fit test print: in the lid video", 2400);
  await say("And third, filament"); await closePanels(); await lab("3. FILAMENT");
  await say("PLA can work"); await lab("PLA: boxes and pin hinges");
  await say("worth testing a clip"); await lab("Test a clip first");
  await say("The flip-top cap"); await lab("Flip-top cap: PETG or polypropylene");
  await say("every time you open it"); await sleep(1200); await lab(null);
  await finish();
};
S["OUTRO"] = async () => {
  await show("hex");
  await start("OUTRO"); await cursor(false);
  await say("six shaped boxes"); await lab("SIX SHAPED BOXES");
  await say("A hexagon with its clip"); await lab("HEXAGON");
  await say("a round box with a twist"); rec.pause(); await show("round"); rec.resume(); await lab("ROUND");
  await say("A heart with magnets"); rec.pause(); await show("heart"); rec.resume(); await lab("HEART");
  await say("a capsule for pencils"); rec.pause(); await show("cap"); rec.resume(); await lab("CAPSULE");
  await say("a chunky star"); rec.pause(); await show("star"); rec.resume(); await lab("STAR");
  await say("a triangle with three lids"); rec.pause(); await show("tri"); rec.resume(); await lab("TRIANGLE");
  await say("Which shape would you build"); rec.pause(); await showAll(); rec.resume(); await lab(null);
  await say("If this helped"); await lab(null);
  await cursor(true); await finish();
};

const order = sj.sections.map(([n]) => n);
const want = process.argv.slice(2);
for (const n of (want.length ? want : order)) { if (!S[n]) { console.log("no scene", n); continue; } try { await S[n](); } catch (e) { console.log("SCENE FAILED", n, e.message.split("\n")[0]); await page.screenshot({ path: path.join(SHOTS, "failed-" + fsafe(n) + ".png") }).catch(() => {}); try { await rec?.stop(path.join(SHOTS, "failed.mp4")); } catch {} } }
await browser.close(); lay.close();
