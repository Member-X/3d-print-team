// Footage for the January Layerling update video (Long 16:9). Built on sh-long.mjs.
// Usage (from layerling-recorder/): node lj-long.mjs [SCENE ...]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-updates-jan";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/s/732482030742/scratchpad/lj";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const VB = "layerling-updates-jan-voiceover";
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, VB + ".sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });
const SEC0 = {}; sj.sections.forEach(([n, s]) => { SEC0[n] = s; });
const PAUSES = [];
const inner = (s0, t) => PAUSES.filter(([at]) => at > s0 + 0.01 && at <= s0 + t + 1e-6).reduce((a, [, p]) => a + p, 0);

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, screen: { width: 3000, height: 3000 } });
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
async function press(loc, label, after = 500) { await loc.waitFor({ state: "visible", timeout: 2500 }).catch((e) => console.log(`  MISS ${label}: ${e.message.split("\n")[0]}`)); if (await loc.isVisible().catch(() => false)) await clickOn(page, loc, { label, after, hold: label ? 450 : 200 }); }
async function point(loc, label, hold = 1100) { if (!(await loc.isVisible().catch(() => false))) return console.log(`  MISS ${label}`); await loc.scrollIntoViewIfNeeded().catch(() => {}); await pointAt(page, loc, { label, hold }).catch((e) => console.log(`  MISS ${label}: ${e.message.split("\n")[0]}`)); }
async function field(loc, value, label, after = 400) { if (!(await loc.isVisible().catch(() => false))) return console.log(`  MISS ${label}`); await typeInto(page, loc, String(value), { label, after: Math.min(after, 400), delay: 50, hold: 250 }); }
async function quiet(loc, value) { await loc.scrollIntoViewIfNeeded(); await loc.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(String(value)); await page.keyboard.press("Enter"); await sleep(250); }
async function closePanels() { for (const n of ["Close lid", "Cancel hollowing", "Cancel split"]) { const b = page.getByRole("button", { name: n }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); } await sleep(300); }
const pw = async (ms) => { rec?.pause(); await sleep(ms); rec?.resume(); };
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

// ---------- helpers ----------
const BLUE = "#2f7de1", TEAL = "#1f9e89", PURPLE = "#7a5ab5", RED = "#d81921", GREEN = "#3b9b3b", ORANGE = "#f2994a";
const extras = async (show = true) => { const d = page.locator("[data-testid=shell-extras]").first(); if (!(await d.evaluate((e) => e.open))) { if (show) await press(d.locator("summary"), "Box extras", 200); else await d.locator("summary").click(); await sleep(500); } };
async function library(quietly = false) { const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first(); if (quietly) { await sb.click(); await sleep(900); return; } await clickOn(page, sb, { label: "Shapes", hold: 300, after: 200 }); rec?.pause(); await sleep(600); rec?.resume(); }
const libBtn = (name) => page.getByRole("button", { name: new RegExp(`^${name}`) }).filter({ visible: true }).first();
async function scrollTo(loc) { await loc.evaluate((el) => el.scrollIntoView({ block: "center" })); await sleep(150); }
/** A drop-down: ring it, say what is chosen, choose it. */
async function choose(n, value, text, hold = 250) { const sel = insp().locator("select").nth(n); if (!(await sel.isVisible().catch(() => false))) return console.log("  MISS select " + value); await pointAt(page, sel, { label: text ?? String(value), hold }); await sel.selectOption({ label: String(value) }).catch((e) => console.log("  MISS option " + value)); await sleep(150); }
const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const btn = (re, scope = "body") => page.locator(`${scope} button`).filter({ hasText: re }).filter({ visible: true }).first();
const tb = (tag, n) => page.locator(`[data-testid=${tag}] button`).filter({ hasText: n }).filter({ visible: true }).first();
async function tryDo(what, fn) { try { await fn(); } catch (e) { console.log(`  MISS ${what}: ${e.message.split("\n")[0]}`); } }
async function reset() {
  for (let i = 0; i < 2; i++) { await page.keyboard.press("Escape"); await sleep(100); }
  await closePanels();
  try { await lay.call("layerling_close_group", {}); } catch {}
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await page.keyboard.press("Home"); await sleep(300);
  await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); await cursor(true); await sleep(300);
}
/** Cut: everything inside runs unrecorded. */
async function cut(fn) { rec?.pause(); try { await fn(); } catch (e) { console.log("  cut failed:", e.message.split("\n")[0]); } await sleep(400); rec?.resume(); }
async function look(face = "front-right-top", fill = 0.6, region = WIDE) { await lay.call("layerling_capture_image", { face }); await sleep(500); await frameObj({ fill, ms: 200, region }); await frameObj({ fill, ms: 200, region }); }
async function anim(id, from, to, ms = 1500) { const n = Math.max(8, Math.round(ms / 90)); for (let i = 1; i <= n; i++) { const e = (1 - Math.cos(Math.PI * i / n)) / 2; const a = { id }; for (const k in from) a[k] = from[k] + (to[k] - from[k]) * e; await upd(a); await sleep(40); } }
const swing = (ms = 2500, dx = 0.07) => orbit(page, { from: { x: W * 0.3, y: H * 0.9 }, dx: W * dx, ms });

// ----- drawer -----
const HPB = (re) => page.locator(`${HP} button`).filter({ hasText: re }).filter({ visible: true }).first();
/** A 100 x 90 x 60 box with the Hollow window open: front open, top closed, tray ticked. */
async function drawerPanel({ rails, front, knob } = {}) {
  await reset(); const b = await mk({ kind: "box", width: 100, depth: 90, height: 60, color: BLUE }); await select([b]); await view("front-right-top", 0.42, NARROW);
  await ribbon("Hollow").click(); await sleep(1000);
  await HPB(/^\s*Front\s*$/).click(); await HPB(/^\s*Top\s*$/).click(); await sleep(300);
  await extras(false); await page.locator("[data-testid=shell-tray]").check(); await sleep(600);
  if (rails) await tb("shell-tray-rails", rails).click();
  if (front) await tb("shell-tray-front", front).click();
  if (knob) await tb("shell-tray-knob", knob).click();
  await sleep(400); return b;
}
async function applyDrawer() {
  await page.locator(`${HP} button`).filter({ hasText: /^\s*Hollow\s*$/ }).filter({ visible: true }).last().click();
  for (let i = 0; i < 40; i++) { await sleep(500); if ((await objs()).length >= 2) break; }
  await select([]); const o = await objs(); const box = o.find((x) => !/tray/i.test(x.name)), tray = o.find((x) => /tray/i.test(x.name)); await upd({ id: tray.id, color: ORANGE });
  const out = tray.position.z, seat = -42.8 + tray.dimensions.depth / 2;
  return { box: box.id, tray: tray.id, out, seat };
}
async function drawer(opts) { await drawerPanel(opts); return applyDrawer(); }
/** Cut to a finished drawer (pulled out in front of its box) with this knob. */
async function knobShot(knob, label) { await cut(async () => { await closePanels(); const d = await drawer({ rails: "At the sides", front: "Framed", knob }); await upd({ id: d.box, hidden: true }); await select([]); await look("front-right-top", 0.6); }); await lab(label); }
const slideIn = (d, ms) => anim(d.tray, { z: d.out }, { z: d.seat }, ms);
const slideOut = (d, ms) => anim(d.tray, { z: d.seat }, { z: d.out }, ms);
/** Box alone, seen into the open front. */
async function insideView(d) { await upd({ id: d.tray, hidden: true }); await select([]); await look("front", 0.55); await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: W * 0.04, dy: 70, ms: 300 }); await frameObj({ fill: 0.62, ms: 200, region: WIDE }); }

// ----- bearing -----
async function bearingTurn() {
  await reset(); const id = await mk({ kind: "bearing", color: BLUE, x: 0, z: 0 }).catch(async () => null);
  return id;
}
/** Show a bearing in two colours: a copy split into its rings (inner ring orange) stands where the real one is; the real one stays, hidden, for its card. */
async function twoTone(pid) {
  const o = (await objs()).find((x) => x.id === pid); const c = await mk({ kind: "bearing", color: BLUE, x: o.position.x, z: o.position.z });
  await upd({ id: c, width: o.dimensions.width, depth: o.dimensions.depth, height: o.dimensions.height }); await lay.call("layerling_separate_parts", { id: c });
  const parts = (await objs()).filter((x) => /Bearing Part/.test(x.name)).sort((a, b) => a.dimensions.width - b.dimensions.width);
  await upd({ id: parts[0].id, color: ORANGE }); await upd({ id: pid, hidden: true }); return parts.map((x) => x.id);
}
async function makeBearing() { await reset(); await library(true); const b = libBtn("Bearing"); await scrollTo(b); await b.click(); await sleep(400); await clickAt(page, W * 0.42, H * 0.6); await sleep(1500); await page.keyboard.press("Escape"); const id = await last(); await upd({ id, x: 0, z: 0, color: BLUE }); return id; }
/** Simulated turn: a dot on the outer ring goes round. */
async function turnDot(ms) { const css = await page.addStyleTag({ content: "aside.shape-inspector{visibility:hidden!important}" }); const dot = await mk({ kind: "cylinder", width: 2.4, depth: 2.4, height: 1.2, x: 9.6, z: 0, color: RED }); await upd({ id: dot, elevation: 7 }); await select([]); const n = Math.round(ms / 100); for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2; await upd({ id: dot, x: 9.6 * Math.cos(a), z: 9.6 * Math.sin(a) }); await sleep(50); } await css.evaluate((e) => e.remove()); }
/** Shapes go where you click; templates (energy chain, French cleat) are built as soon as their card is clicked. */
async function libPlace(name, label) {
  await library(); const b = libBtn(name); await scrollTo(b);
  const n0 = (await objs()).length;
  await clickOn(page, b, { label: label ?? name, after: 200, hold: 400 });
  rec?.pause(); await sleep(3000); const direct = (await objs()).length > n0; rec?.resume();
  if (!direct) await clickAt(page, W * 0.42, H * 0.6, { label: "Click to place", after: 300 });
  rec?.pause(); for (let i = 0; i < 40 && (await objs()).length <= n0; i++) await sleep(500); await sleep(800);
  if ((await objs()).length <= n0) { rec?.resume(); throw new Error("placing " + name + " made nothing"); }
  const id = await last(); await page.keyboard.press("Escape").catch(() => {}); await upd({ id, x: 0, z: 0 }); await select([id]); rec?.resume(); return id;
}
const chain = async (a = {}) => { await lay.call("layerling_create_energy_chain", { size: "10x15", lengthMm: 470, x: 0, z: 0, ...a }); const id = await last(); await upd({ id, color: TEAL, multicolor: false }); return id; };
const roof = async (a = {}) => { const id = await mk({ kind: "houseRoof", color: TEAL }); await upd({ id, x: 0, z: 0, ...a }); return id; };
async function blendPair() { const a = await mk({ kind: "sphere", width: 40, depth: 40, height: 40, x: 0, z: 0, color: PURPLE }); const b = await mk({ kind: "cone", width: 20, depth: 20, height: 30, x: 0, z: 18, color: PURPLE }); await upd({ id: b, rotationX: 90, elevation: 8 }); return [a, b]; }
async function blended(radius = 12) { const ids = await blendPair(); await lay.call("layerling_blend_objects", { ids, radius }); return last(); }
/** Drawer, bearing, chain, roof and blend side by side. */
async function showAll(fill = 0.8) {
  await reset(); const d = await drawer({ rails: "At the sides", front: "Framed", knob: "Bow" }); await upd({ id: d.box, x: -130 }); await upd({ id: d.tray, x: -130, z: d.seat + 45 });
  await lay.call("layerling_create_shape", { kind: "houseRoof", color: TEAL }); await upd({ id: await last(), x: 20, z: -60 });
  await chain({ lengthMm: 300 }); await upd({ id: await last(), x: 140, z: -20, color: GREEN });
  const bl = await blended(); await upd({ id: bl, x: 10, z: 60 });
  await select([]); await look("front-right-top", fill);
}

const S = {};
S["HOOK"] = async () => {
  await reset(); const d = await drawer({ rails: "At the sides", front: "Framed", knob: "Bow" }); await upd({ id: d.tray, z: d.seat }); await look("front-right-top", 0.5);
  await upd({ id: d.tray, z: d.out }); await frameObj({ fill: 0.75, ms: 200, region: WIDE }); await upd({ id: d.tray, z: d.seat });
  await start("HOOK"); await cursor(false);
  await say("A drawer that slides"); await slideOut(d, 1800);
  await say("A bearing that comes off"); await cut(async () => { await reset(); const ph = await mk({ kind: "box", width: 42, depth: 42, height: 14, color: BLUE }); await select([]); await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(500); await frameObj({ fill: 0.6, ms: 200, region: WIDE }); await lay.call("layerling_delete_objects", { ids: [ph] }); const id = await mk({ kind: "bearing", color: BLUE, x: 0, z: 0 }); await twoTone(id); await select([]); }); await turnDot(1500);
  await say("A cable chain"); await cut(async () => { await reset(); await chain(); await select([]); await look("front-right-top", 0.75); }); await swing(1500);
  await say("two shapes that melt"); let ids; await cut(async () => { await reset(); ids = await blendPair(); await select([]); await look("right", 0.5); });
  await sleep(900); await cut(async () => { await lay.call("layerling_blend_objects", { ids, radius: 14 }); await select([]); });
  await say("You can make every one"); await cut(async () => { await showAll(); }); await swing(2500);
  await say("It's free"); await lab("Layerling: free, in your browser · layerling.com");
  await finish();
};
S["SETUP"] = async () => {
  await showAll(0.55); await start("SETUP"); await cursor(false); await finish(); // checklist drawn in Remotion
};
S["DRAWERS THAT RUN ON RAILS"] = async () => {
  await reset(); await library(true);
  await start("DRAWERS THAT RUN ON RAILS");
  await clickOn(page, libBtn("Box"), { label: "Box", after: 100, hold: 300 }); await clickAt(page, W * 0.42, H * 0.6, { label: "Click to place", after: 200 });
  let b; await cut(async () => { await sleep(1000); b = await last(); await page.keyboard.press("Escape"); await upd({ id: b, x: 0, z: 0 }); });
  await cut(async () => { await upd({ id: b, width: 100, depth: 90, height: 60, color: BLUE }); await select([b]); await frameObj({ fill: 0.42, ms: 200, region: NARROW }); });
  await say("open the Hollow tool"); await press(ribbon("Hollow"), "Edges & walls → Hollow", 300);
  await say("switch on the front"); await press(HPB(/^\s*Front\s*$/), "Open sides: Front", 300);
  await say("click it off"); await press(HPB(/^\s*Top\s*$/), "Top: off", 300);
  await say("unfold Box extras"); await extras(true);
  await say("tick Loose tray"); await press(page.locator("[data-testid=shell-tray]"), "Loose tray without dividers", 500);
  await say("that tray becomes your drawer"); await point(page.locator("[data-testid=shell-drawer]"), "This tray is the drawer", 1800);
  await say("Rails for the drawer"); await point(page.locator("[data-testid=shell-tray-rails]"), "Rails for the drawer", 1300);
  await say("Under the drawer puts"); await press(tb("shell-tray-rails", "Under the drawer"), "Under the drawer", 500);
  await say("two strips on the floor"); await cut(async () => { await insideView(await applyDrawer()); }); await lab("Two strips on the floor, each with a guide");
  await say("At the sides gives"); await lab(null); await cut(async () => { await drawerPanel(); }); await press(tb("shell-tray-rails", "At the sides"), "At the sides", 500);
  await say("two sloped rails"); let d; await cut(async () => { d = await applyDrawer(); await insideView(d); }); await lab("Two sloped rails the drawer hangs on");
  await say("Either way"); await lab("Part of the box · no supports"); await swing(2500);
  await say("With the top closed"); await lab(null); await cut(async () => { await upd({ id: d.tray, hidden: false, z: d.out }); await select([]); await look("front-right-top", 0.7); });
  await say("the drawer slides in"); await slideIn(d, 2200);
  await say("One thing to watch"); await lab("Rounded box edges?");
  await say("rounding the box off"); await lab("Rounded edges → a slightly smaller drawer"); await slideOut(d, 1500);
  await finish();
};
S["FRONTS AND HANDLES"] = async () => {
  await drawerPanel({ rails: "At the sides" }); const fr = page.locator("[data-testid=shell-tray-front]");
  await start("FRONTS AND HANDLES");
  await say("the drawer front"); await scrollTo(fr); await point(fr, "Drawer front", 1200);
  await say("add a front that sits over"); await point(tb("shell-tray-front", "Own wall"), "Own wall, or a front over the box", 1500);
  await say("It comes flat"); await press(tb("shell-tray-front", "Flat"), "Flat", 100); await press(tb("shell-tray-front", "Bevelled"), "Beveled", 100); await press(tb("shell-tray-front", "Framed"), "Framed", 100);
  await say("a round knob and a grip bar"); await knobShot("Round knob", "Round knob");
  await say("grip bar already"); await knobShot("Grip bar", "Grip bar");
  await say("a bow to put"); await knobShot("Bow", "New: Bow");
  await say("a cup you hook"); await knobShot("Cup", "New: Cup");
  await say("a notch in the top"); await knobShot("Notch", "New: Notch");
  await say("Click the Hollow button"); await lab(null); await cut(async () => { await closePanels(); await drawerPanel({ rails: "At the sides", front: "Framed", knob: "Bow" }); });
  await press(page.locator(`${HP} button`).filter({ hasText: /^\s*Hollow\s*$/ }).filter({ visible: true }).last(), "Hollow", 100);
  let d; await cut(async () => { for (let i = 0; i < 40 && (await objs()).length < 2; i++) await sleep(500); await select([]); const o = await objs(); const t = o.find((x) => /tray/i.test(x.name)); await upd({ id: t.id, color: ORANGE }); d = { tray: t.id, out: t.position.z, seat: -42.8 + t.dimensions.depth / 2 }; await look("front-right-top", 0.65); });
  await lab("The drawer is laid in front of the box");
  await say("Slide it in"); await lab("Check the fit"); await slideIn(d, 1800);
  await say("move it back out"); await lab("Move it out again to print"); await slideOut(d, 1500);
  await say("check the cabinet roof"); await lab("Check the closed roof in your slicer");
  await say("Dividers are only offered"); await lab(null); await cut(async () => { await reset(); const b = await mk({ kind: "box", width: 100, depth: 90, height: 60, color: BLUE }); await select([b]); await view("front-right-top", 0.42, NARROW); await ribbon("Hollow").click(); await sleep(900); await extras(false); });
  await point(hbtn(/^\s*Dividers\s*$/), "Dividers: only when just the top is open", 2500);
  await say("If this is giving you"); await cut(async () => { await closePanels(); await reset(); const d2 = await drawer({ rails: "At the sides", front: "Framed", knob: "Bow" }); await upd({ id: d2.tray, z: (d2.seat + d2.out) / 2 }); await look("front-right-top", 0.6); });
  await cursor(false); await finish();
};
S["A BEARING THAT PRINTS ASSEMBLED"] = async () => {
  await reset(); await start("A BEARING THAT PRINTS ASSEMBLED");
  await say("Now the bearing", 0.5); await library(); { const g = libBtn("Bearing"); await scrollTo(g); await point(g, "Mechanics & moving parts → Bearing", 1800); }
  await say("two separate rings"); await page.keyboard.press("Escape"); const id = await libPlace("Bearing", "Bearing");
  await cut(async () => { await upd({ id, color: BLUE }); await twoTone(id); await select([]); await look("front-right-top", 0.55); });
  await say("For illustrative purposes"); await lab("Inner ring recolored for illustration");
  await say("The inner ring has a ridge"); await cut(async () => { await lay.call("layerling_set_section_view", { enabled: true, axis: "z", offset: 0, cutFace: "fill", flipped: true, showPlane: false }); await look("front", 0.7); });
  await lab("Ridge on the inner ring, groove in the outer");
  await say("forty-five degrees"); await lab("45° slopes: made to print without supports");
  await say("Skip the brim"); await lab(null); await cut(async () => { await lay.call("layerling_set_section_view", { enabled: false }); await look("front-right-top", 0.55); }); await lab("No brim · watch the first layer");
  await say("the common 608 size"); await lab(null); await cut(async () => { await select([id]); await frameObj({ fill: 0.45, ms: 200, region: NARROW }); });
  await point(insp().getByText("Size preset").first(), "608: 8 × 22 × 7 mm", 2000);
  await say("presets for a few other sizes"); await point(insp().locator("select").first(), "625 · 688 · 6001, or your own", 2000);
  await say("plain bearing with no balls"); await lab("Plain bearing, no balls");
  await say("Think of it for"); await lab("Spool holder · small turntable"); await cut(async () => { await select([]); await look("front-right-top", 0.55); }); await turnDot(2600);
  await say("The setting that matters"); await lab(null); await cut(async () => { const o = (await objs()).filter((x) => /cylinder/i.test(x.name)); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); await select([id]); await frameObj({ fill: 0.45, ms: 200, region: NARROW }); });
  await point(ilabel(/Clearance/), "Clearance: the gap between the rings", 1800);
  await say("four tenths of a millimeter"); await point(ifield(/Clearance/), "Starts at 0.4 mm", 1500);
  await say("that test uses a pin"); await lab("Fit test: pin and hole printed apart");
  await say("type four tenths back"); await lab(null); await field(ifield(/Clearance/), 0.4, "First try: 0.4 mm", 400);
  await say("come off the bed stuck"); await lab("Stuck: a little more");
  await say("If they rattle"); await lab("Rattles: a little less");
  await say("The fit test is still"); await lab(null); await cut(async () => { await reset(); await lay.call("layerling_printer_play", { makeFitTest: true }); await sleep(2500); { const f = await objs(); if (f.length === 1) await lay.call("layerling_separate_parts", { id: f[0].id }).catch(() => {}); } { const o = (await objs()).sort((a, b) => b.dimensions.width * b.dimensions.depth - a.dimensions.width * a.dimensions.depth); for (const [k, x] of o.entries()) await upd({ id: x.id, color: k === 0 ? BLUE : ORANGE }); } await select([]); await look("front-right-top", 0.75); });
  await say("a test plate and a pin"); await lab("Test plate + pin"); await swing(2500);
  await say("save that number"); await lab("Save the snuggest hole that still turns");
  await say("Lids and snap fits"); await lab("Lids and snap fits can start from it");
  await say("a short video"); await lab("Linked in the description");
  await finish();
};
S["A CABLE CHAIN IN ONE PIECE"] = async () => {
  await reset(); await start("A CABLE CHAIN IN ONE PIECE");
  await say("Under Systems and templates", 0.5); const id0 = await libPlace("Energy chain", "Systems & templates → Energy chain");
  await cut(async () => { await upd({ id: id0, color: TEAL, multicolor: false }); await select([]); await look("front-right-top", 0.65); });
  await say("keeps cables tidy"); await swing(3000);
  await say("lays it out on its side"); await cut(async () => { await look("top", 0.7); }); await lab("A spiral, links already joined");
  await say("Pick one of two sizes"); await lab(null); await cut(async () => { await select([id0]); await look("front-right-top", 0.5, NARROW); await select([id0]); });
  await point(insp().getByRole("button", { name: /15\s*×\s*20/ }).first(), "Size: 10 × 15 or 15 × 20", 1500);
  await say("Add one link at a time"); await field(ifield(/^\s*Length/), 700, "Length", 300);
  await say("up to one and a half meters"); await lab("Up to 1.5 m (about 59 in)");
  await say("Each link has a little beak"); await lab(null); await cut(async () => { await select([]); await look("top", 0.7); await zoomAt(page, W * 0.5, H * 0.25, { ticks: 30, ms: 300, cursor: false }); }); await lab("A beak on each link: bends one way only"); await swing(2500, 0.03);
  await say("cut windows into the sides"); await lab(null); await cut(async () => { await look("front-right-top", 0.5, NARROW); const o = await objs(); await select([o[0].id]); });
  await tryDo("windows", () => press(insp().getByText(/Windows in the side walls/).first(), "Windows: lighter", 300));
  await say("end pieces, which have screw holes"); await cut(async () => { await select([]); await look("front-right-top", 0.8); }); await lab("End pieces: screw holes and sliding doors");
  await say("Layerling recommends PETG"); await lab(null); await cut(async () => { const o = await objs(); await select([o[0].id]); await frameObj({ fill: 0.45, ms: 200, region: NARROW }); });
  await point(insp().getByText(/Print it in PETG/).first(), "PETG. PLA link plates can break", 3000);
  await say("The end pieces need supports"); await point(insp().getByText(/end pieces need supports/i).first(), "Paint supports on the end pieces", 2500);
  await say("switch the end pieces off"); await tryDo("ends", () => press(insp().getByText(/End pieces \(with doors\)/).first(), "End pieces: off", 300));
  await say("It also tells you"); await field(ifield(/^\s*Length/), 1500, "Length: 1500 mm", 300);
  await say("too big for your build plate"); await lab("A note appears when it won't fit the plate");
  await say("check the full travel"); await lab("Check travel and cable bend first"); await cut(async () => { await reset(); await chain(); await select([]); await look("front-right-top", 0.75); }); await swing(3000);
  await finish();
};
const rail = async (part, a = {}) => { await lay.call("layerling_create_french_cleat", { part, x: 0, z: 0, ...a }); const id = await last(); await upd({ id, color: a.color ?? BLUE }).catch(() => {}); return id; };
S["FRENCH CLEATS FOR THE WALL"] = async () => {
  await reset(); await start("FRENCH CLEATS FOR THE WALL");
  await say("two rails with a matching slope", 0.5); await cut(async () => { await rail("pair"); await select([]); await look("front-right-top", 0.65); });
  await swing(2500);
  await say("Layerling has them in"); await cut(async () => { await reset(); }); const id = await libPlace("French cleat", "Wall-System → French cleat");
  await cut(async () => { await upd({ id, color: BLUE }); await select([id]); await frameObj({ fill: 0.5, ms: 200, region: NARROW }); });
  await say("You set the length"); await point(ilabel(/^\s*Length \(mm\)/), "Length", 100); await point(ilabel(/Rail height/), "Rail height", 100);
  await say("the thickness"); await point(ilabel(/Thickness/), "Thickness", 100); await point(ilabel(/Angle/), "Angle", 100);
  await say("the screw holes"); await point(insp().getByText("Screw holes per rail").first(), "Screw holes", 100);
  await say("both rails side by side"); await point(insp().locator("select").first(), "Both, or just one", 300);
  await say("a Play setting"); await point(ilabel(/^\s*Play/), "Play: object rail a touch thicker", 2500);
  await say("Use the same angle"); await point(ilabel(/Angle/), "Same angle on every rail", 1200); await point(ilabel(/Thickness/), "Same thickness", 1200);
  await say("all swap places"); await cut(async () => { await reset(); await rail("pair"); await select([]); await look("front-right-top", 0.6); }); await swing(3000);
  await say("How much they'll hold"); await lab("Load: filament · settings · screws · wall");
  await say("slowly sag"); await lab("Printed parts can sag: start light and low");
  await say("A spacer near the bottom"); await lab("Spacer at the bottom, one rail thick"); // side-view illustration drawn in Remotion
  await say("build a cleat right into"); await lab(null); let h, plate; await cut(async () => { await reset(); plate = await mk({ kind: "box", width: 130, depth: 80, height: 6, x: -40, z: 0, color: TEAL }); await lay.call("layerling_create_french_cleat", { part: "hanger", screws: 3, x: 90, z: 0 }); h = await last(); await upd({ id: h, color: BLUE }); await select([]); await look("front-right-top", 0.65); await select([h]); });
  await say("Choose the rail for the object"); await choose(0, "For the object", "Rails: For the object", 700);
  await say("set the screw holes to zero"); await choose(1, 0, "Screw holes: 0", 500);
  await say("Turn it over"); await cut(async () => { await select([]); }); await lab("Turn it over: small face on your part"); await anim(h, { rotationX: 0, elevation: 0 }, { rotationX: 180, elevation: 30 }, 1500); await anim(h, { x: 90, elevation: 30 }, { x: -40, elevation: 30 }, 900); await anim(h, { elevation: 30 }, { elevation: 6 }, 700);
  await say("Then group the two"); await lab(null); await select([plate, h]); await press(ribbon("Group"), "Combine → Group", 300);
  await say("print as one piece"); await cut(async () => { await select([]); }); await lab("Holder + cleat in one print"); await swing(2500);
  await finish();
};
S["A ROOF FOR A MODEL HOUSE"] = async () => {
  await reset(); await start("A ROOF FOR A MODEL HOUSE");
  await say("The new House roof shape", 0.8); const id = await libPlace("House roof", "House roof");
  await cut(async () => { await upd({ id, color: TEAL }); await select([id]); await frameObj({ fill: 0.45, ms: 200, region: NARROW }); });
  const type = (n) => n;
  await say("gable, hip"); await choose(0, "Gable", "Gable", 0); await choose(0, "Hip", "Hip", 0);
  await say("half-hip"); await choose(0, "Half-hip", "Half-hip", 0); await choose(0, "Gambrel", "Gambrel", 0); await choose(0, "Mansard", "Mansard", 0); await choose(0, "Shed", "Shed", 0);
  await say("You type the length"); await choose(0, "Gable", "Gable", 0); await field(ifield(/House length/), 100, "House length: 100 mm", 200);
  await say("width of your house"); await field(ifield(/House width/), 70, "House width: 70 mm", 200);
  await say("add the overhang"); await field(ifield(/Overhang/), 5, "Overhang: 5 mm", 200);
  await say("set the pitch"); await field(ifield(/^\s*Pitch/), 40, "Pitch: 40°", 200);
  await say("The height follows"); await lab("The height follows");
  await say("pull a handle instead"); await lab("Pull the height handle: the pitch updates"); await cut(async () => {}); const o = (await objs())[0]; await anim(id, { height: o.dimensions.height }, { height: o.dimensions.height * 1.5 }, 1800); await select([id]);
  await point(ilabel(/^\s*Pitch/), "New pitch", 400);
  await say("Gambrel and mansard"); await choose(0, "Gambrel", "Gambrel", 0);
  await say("an upper and a lower pitch"); await point(ilabel(/Upper pitch/), "Upper pitch", 200); await point(ilabel(/Lower pitch/), "Lower pitch", 200);
  await say("edge at the eaves"); await field(ifield(/Edge at the eaves/), 3, "Edge at the eaves: 3 mm", 300);
  await say("knife edge"); await lab("No knife edge");
  await say("The underside is flat"); await lab(null); await cut(async () => { await select([]); await look("front-right-top", 0.55); }); await anim(id, { rotationX: 0, elevation: 0 }, { rotationX: 180, elevation: 45 }, 1200); await lab("Flat underside: no supports");
  await say("open the surface textures"); await lab(null); await cut(async () => { await upd({ id, rotationX: 0, elevation: 0 }); await select([id]); await frameObj({ fill: 0.5, ms: 200, region: NARROW }); });
  await tryDo("texture button", () => press(ribbon("Surface texture"), "Surface → Surface texture", 500));
  await say("give it tiles"); await cut(async () => { await page.keyboard.press("Escape"); await sleep(300); await lay.call("layerling_texture_surface", { id, pattern: "roof", roofType: "tiles" }); await select([]); await look("front-right-top", 0.7); }); await lab("Roof covering: tiles");
  await say("S-tile covering"); await cut(async () => { await lay.call("layerling_texture_surface", { id, pattern: "roof", roofType: "sTile" }); await select([]); }); await lab("New: S-tiles"); await swing(2500);
  await finish();
};
const pair = async () => { const a = await mk({ kind: "cylinder", width: 36, depth: 36, height: 36, x: -45, z: 0, color: BLUE }); const b = await mk({ kind: "box", width: 40, depth: 40, height: 40, x: 45, z: 0, color: TEAL }); await upd({ id: a, rotationZ: 90 }); return [a, b]; };
S["ADAPTERS BETWEEN TWO SHAPES"] = async () => {
  await reset(); let ids = await pair(); await select([]); await view("front-right-top", 0.5, NARROW);
  await start("ADAPTERS BETWEEN TWO SHAPES");
  await say("a round tube and a square one"); await lab("A round end and a square end");
  await say("select both"); await lab(null); await select(ids);
  await say("click Adapter"); await press(ribbon("Adapter"), "Combine → Adapter", 400);
  await say("You see it before"); await lab("Live preview");
  await say("It can be solid"); await lab(null); await point(btn(/^\s*Solid\s*$/), "Solid", 700);
  await say("have a passage"); await press(btn(/^\s*With a wall\s*$/), "With a wall", 400);
  await say("straight or in a smooth curve"); await field(page.locator("label").filter({ hasText: /Smooth transition/ }).locator("input").first(), 70, "Smooth transition", 300);
  await say("Think vacuum hose"); await lab("Hose to power tool · fan to duct");
  await say("choose another side"); await lab(null); await point(page.locator("select").filter({ visible: true }).first(), "Side picker for each shape", 2000);
  await say("reach a little way"); await point(page.getByText("Reach into the bodies").first(), "Reach into the bodies", 2200);
  await say("Your two original shapes"); await press(btn(/Make adapter/), "Make adapter", 300);
  await cut(async () => { await sleep(1500); await select([]); }); const ad = await last(); await upd({ id: ad, color: ORANGE }); await lab("Both originals stay"); await anim(ad, { z: 0 }, { z: 60 }, 1200);
  await say("don't have to line up"); await lab(null); await cut(async () => { await reset(); const a = await mk({ kind: "cylinder", width: 36, depth: 36, height: 36, x: -45, z: 0, color: BLUE }); const b = await mk({ kind: "box", width: 40, depth: 40, height: 40, x: 45, z: 25, color: TEAL }); await upd({ id: a, rotationZ: 90 }); await upd({ id: b, elevation: 20 }); await select([a, b]); await ribbon("Adapter").click(); await sleep(2500); await btn(/Make adapter/).click(); await sleep(3000); await select([]); await upd({ id: await last(), color: ORANGE }); await look("front-right-top", 0.6); });
  await say("higher or off to the side"); await lab("Off-center ends: it slants across"); await swing(2500);
  await finish();
};
S["RE-HOOK"] = async () => {
  await reset(); let ids = await blendPair(); await select([]); await look("right", 0.55);
  await start("RE-HOOK"); await cursor(false);
  await say("The next one"); await cut(async () => { await lay.call("layerling_blend_objects", { ids, radius: 14 }); await select([]); });
  await finish();
};
S["BLEND: SHAPES THAT FLOW TOGETHER"] = async () => {
  await reset(); let ids = await blendPair(); await select([]); await view("right", 0.45, NARROW);
  await start("BLEND: SHAPES THAT FLOW TOGETHER");
  await say("select them and click Blend"); await select(ids); await press(ribbon("Blend"), "Combine → Blend", 300); await cut(async () => { await sleep(3000); });
  await say("rounded transition grows"); await cut(async () => { await select([]); }); await swing(3000);
  await say("Blend over controls"); await cut(async () => { const o = await objs(); await select([o[0].id]); });
  await field(ifield(/Blend over/), 4, "Blend over: 4 mm", 600);
  await say("keep any gap"); await field(ifield(/Blend over/), 18, "Blend over: 18 mm", 600); await lab("Gap smaller than half this number");
  await say("Away from the join"); await lab(null); await cut(async () => { await reset(); const a = await mk({ kind: "box", width: 50, depth: 50, height: 20, color: PURPLE }); const b = await mk({ kind: "sphere", width: 30, depth: 30, height: 30, color: PURPLE }); await upd({ id: b, elevation: 14 }); await lay.call("layerling_blend_objects", { ids: [a, b], radius: 12 }); await select([]); await look("front-right-top", 0.55); }); await lab("Flat faces and sharp edges stay"); await swing(2200);
  await say("the parts are still in there"); await lab(null); let bl; await cut(async () => { await reset(); bl = await blended(14); await select([bl]); await look("right", 0.5, NARROW); await select([bl]); });
  await say("Open it like a group"); await tryDo("edit group", () => press(insp().getByRole("button", { name: /Edit group/ }).first(), "Edit group", 300));
  await say("move the nose"); await cut(async () => { await sleep(600); }); { const nose = (await objs()).find((o) => /cone/i.test(o.name)); if (nose) await anim(nose.id, { elevation: 8 }, { elevation: 18 }, 1500); else console.log("  no nose", (await objs()).map((o) => o.name)); }
  await say("close it"); await cut(async () => { await lay.call("layerling_close_group", {}); await sleep(3000); await select([]); }); await lab("Closed: the blend is built again");
  await say("The result is a mesh"); await lab("A mesh: no fillet, no STEP");
  await say("round any edges"); await lab("Round edges before you blend");
  await say("Holes are handled"); await lab(null); let k; await cut(async () => { await reset(); const lid = await mk({ kind: "box", width: 60, depth: 60, height: 8, color: PURPLE }); const knob = await mk({ kind: "sphere", width: 28, depth: 28, height: 28, color: PURPLE }); await upd({ id: knob, elevation: 4 }); const hole = await mk({ kind: "cylinder", width: 8, depth: 8, height: 60, hole: true }); k = [lid, knob, hole]; await select([]); await look("front-right-top", 0.5); });
  await say("Layerling cuts it out"); await cut(async () => { await lay.call("layerling_blend_objects", { ids: k, radius: 10 }); await select([]); for (let i = 0; i < 60 && (await objs()).length > 1; i++) await sleep(500); await sleep(2000); await page.screenshot({ path: path.join(SHOTS, "_idle.png") }); await sleep(2000); }); await lab("The screw hole stays clean");
  await say("character models"); await lab("Character models · handles · hooks");
  await say("a hand is going to touch"); await lab("Anything a hand will touch");
  await finish();
};
const design = async () => { await reset(); const d = await drawer({ rails: "At the sides", front: "Framed", knob: "Bow" }); await upd({ id: d.tray, z: (d.seat + d.out) / 2 }); await select([]); await look("front-right-top", 0.6); };
S["TURN IT INTO A VIDEO"] = async () => {
  await design(); const dl = []; page.on("download", async (d) => { const f = path.join(OUT, "turntable-" + d.suggestedFilename()); await d.saveAs(f); dl.push(f); console.log("  saved", f); });
  await start("TURN IT INTO A VIDEO");
  await say("Switch on the presentation"); await lab("Presentation: Ctrl+Alt+F"); await page.keyboard.press("Control+Alt+F"); await sleep(1200); await lab(null);
  await say("Turn on the turntable"); await lab("Turntable: T"); await page.keyboard.press("t"); await sleep(1200); await lab(null);
  await say("a Save button"); await press(page.locator('button[title^="Save one turn"]').first(), "Save", 500);
  await say("animated GIF"); await point(page.getByText(/GIF/).filter({ visible: true }).first(), "Animated GIF", 1500);
  await say("a short video"); await point(page.getByText(/MP4|Video/).filter({ visible: true }).first(), "Video (MP4)", 1500);
  await say("all made inside your browser"); await press(page.getByText(/MP4|Video/).filter({ visible: true }).first(), "Video", 300);
  await say("nothing gets uploaded"); await lab("Made in your browser · nothing uploaded");
  await say("Send it to a friend"); await lab(null);
  await finish();
  for (let i = 0; i < 60 && !dl.length; i++) await sleep(1000);
  await page.keyboard.press("Escape"); await sleep(500); await page.keyboard.press("Escape"); await sleep(500);
};
S["WHICH ONE FIRST"] = async () => {
  await reset(); const d = await drawer({ rails: "At the sides", front: "Framed", knob: "Bow" }); await upd({ id: d.box, x: -50 }); await upd({ id: d.tray, x: -50, z: (d.seat + d.out) / 2 });
  const b = await mk({ kind: "cylinder", width: 1, depth: 1, height: 1, x: 70, z: 20 }); await lay.call("layerling_delete_objects", { ids: [b] });
  await library(true); { const g = libBtn("Bearing"); await scrollTo(g); await g.click(); await sleep(400); await clickAt(page, W * 0.6, H * 0.6); await sleep(1500); await page.keyboard.press("Escape"); await upd({ id: await last(), x: 60, z: 30, color: BLUE, width: 44, depth: 44, height: 14 }); await twoTone(await last()); }
  await select([]); await look("front-right-top", 0.7);
  await start("WHICH ONE FIRST"); await cursor(false);
  await say("The drawer"); await lab("1. A drawer"); await swing(3000);
  await say("print a single bearing"); await lab("2. A single bearing");
  await say("plenty more"); await lab("Also: pipe clamps · worm gears · Braille signs · new lids");
  await finish();
};
S["OUTRO"] = async () => {
  await showAll(0.7); await start("OUTRO"); await cursor(false);
  await finish();
};

const order = sj.sections.map(([n]) => n);
const want = process.argv.slice(2);
for (const n of (want.length ? want : order)) { if (!S[n]) { console.log("no scene", n); continue; } try { await S[n](); } catch (e) { console.log("SCENE FAILED", n, e.message.split("\n")[0]); await page.screenshot({ path: path.join(SHOTS, "failed-" + fsafe(n) + ".png") }).catch(() => {}); try { await rec?.stop(path.join(SHOTS, "failed.mp4")); } catch {} } }
await browser.close(); lay.close();
