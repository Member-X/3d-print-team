// Footage for "Seven Kinds of Molds in One Free Tool: Layerling's Mold & Die" (Layerling v1.201, Long 16:9).
// One clip per voice section. Usage (from layerling-recorder/): node md-long.mjs [SCENE ...]
// Clips -> video-scripts/layerling-mold-and-die/footage/<SCENE>.mp4 (+ .marks.json)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-mold-and-die";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/md";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const VB = "layerling-mold-and-die-voiceover";
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, VB + ".sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });
const SEC0 = {}; sj.sections.forEach(([n, s]) => { SEC0[n] = s; });

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const upd = (a) => lay.call("layerling_update_object", a);
const fc = (fn, arg) => page.evaluate(fn, arg);
await page.addStyleTag({ content: `.transform-overlay{display:none!important} .editor-status{display:none!important}` });
// hide the "Update available" pill and MCP toasts
await page.evaluate(() => setInterval(() => { for (const e of document.querySelectorAll("div,span,p,button")) { const t = (e.textContent || "").trim(); if (e.children.length < 4 && (/^MCP /.test(t) || /^Update available/.test(t))) { (e.closest("[role=status]") || e).style.visibility = "hidden"; } } }, 150));
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const select = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };

// ---------- panel helpers ----------
const panel = () => page.locator(".mold-panel").filter({ visible: true }).first();
const mbtn = (name) => page.locator(".mold-panel button").filter({ hasText: new RegExp("^\\s*" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) }).filter({ visible: true }).last();
const mlabel = (t) => page.locator("label", { hasText: t }).filter({ visible: true }).last();
const panelLine = (re) => page.evaluate((src) => { const r = new RegExp(src); const el = [...document.querySelectorAll(".mold-panel *")].find((e) => e.children.length === 0 && r.test(e.textContent)); return el ? el.textContent.trim() : ""; }, re);
const settle = async () => { rec.pause(); await sleep(1200); await select([]); await sleep(300); rec.resume(); };
const makeBtn = () => page.getByRole("button", { name: /^Make( the mold again)?$/ }).filter({ visible: true }).last();
const moldRibbon = () => page.locator('button[title^="Mold"], button[aria-label^="Mold"]').filter({ visible: true }).first();
async function press(loc, label, after = 1000) { await clickOn(page, loc, { label, after }); }
async function point(loc, label, hold = 1600) { await pointAt(page, loc, { label, hold }); }
async function field(labelText, value, label) { const inp = mlabel(labelText).locator("input").first(); await typeInto(page, inp, String(value), { label: label ?? `${labelText}: ${value}`, after: 900, delay: 110 }); }
async function quiet(loc) { await loc.scrollIntoViewIfNeeded().catch(() => {}); await loc.click(); await sleep(500); }
async function quietField(labelText, value) { const inp = mlabel(labelText).locator("input").first(); await inp.scrollIntoViewIfNeeded(); await inp.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(String(value)); await page.keyboard.press("Enter"); await sleep(600); }
async function openPanel(id, kind = "Two-part mold") { await select([id]); await moldRibbon().click(); await sleep(1500); await panelTop(); if (kind) { await mbtn(kind).click(); await sleep(500); } const rtp = mbtn("Ready to print"); if (await rtp.count()) { await rtp.click(); await sleep(300); } await panelTop(); }
async function panelTop() { await page.evaluate(() => { const e = document.querySelector(".mold-panel"); if (e) e.scrollTop = 0; }); await sleep(300); }
async function closePanel() { const b = page.getByRole("button", { name: "Close mold & die" }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); await sleep(400); }

// ---------- recording + narration sync ----------
let rec = null, t0 = 0, cur = "", marks = [], after = 0;
const clk = () => (Date.now() - t0) / 1000 - (rec?.pausedSeconds?.() ?? 0);
const fsafe = (n) => n.replace(/[^A-Za-z0-9 ,.-]+/g, "_");
async function start(name) { cur = name; marks = []; after = 0; rec = await startRecording(page, path.join(OUT, "frames", fsafe(name))); t0 = Date.now(); await sleep(300); }
async function finish(target = SLOT[cur]) {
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
  console.log(`CLIP ${cur.padEnd(34)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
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
  after = hit; const target = Math.max(0, hit - lead); const now = clk();
  if (target > now) await sleep((target - now) * 1000); else if (now - target > 0.4) console.log(`  LATE "${phrase}" by ${(now - target).toFixed(1)}s`);
  marks.push({ phrase, target: +target.toFixed(2), actual: +(clk()).toFixed(2) });
}
const lab = (t) => fc(([t, x, y]) => t ? window.__fc?.label(t, { x, y, width: 0, height: 0 }) : window.__fc?.label(null), [t, W * 0.3, H * 0.86]);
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
const NARROW = [80, 1500];   // left of the mold panel
async function view(face = "front-right-top", fill = 0.55, region = NARROW, ms = 300) { await lay.call("layerling_capture_image", { face }); await sleep(500); await frameObj({ fill, ms, region }); }
async function reframe(fill = 0.62, region = [80, W - 80]) { rec?.pause(); await frameObj({ fill, ms: 200, region }); rec?.resume(); }
async function showcase(fill = 0.6, region = NARROW) { await cursor(false); await frameObj({ fill, ms: 1200, region }); await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: -W * 0.1, ms: 4000 }); await cursor(true); }

// ---------- masters ----------
const TAN = "#3d7ab8", WAX = "#8f6fd1", SOAPC = "#2f9e98", MUSH = "#c0392b", STEM = "#e8873a", CLAY = "#a0522d", GREY = "#4f86ad", GOLD = "#8e44ad";
async function reset() {
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(100); }
  await closePanel();
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); await cursor(true); await sleep(300);
}
async function group(ids, name) { await lay.call("layerling_group_objects", { ids }); const id = await last(); await upd({ id, name }); return id; }
async function pawn(x = 0, z = 0) {
  const a = await mk({ kind: "cylinder", width: 30, depth: 30, height: 6, x, z, color: TAN });
  const b = await mk({ kind: "cone", width: 22, depth: 22, height: 26, x, z, elevation: 5, color: TAN, settings: { topRadius: 4.5, baseRadius: 11 } });
  const c = await mk({ kind: "cylinder", width: 17, depth: 17, height: 3, x, z, elevation: 29, color: TAN });
  const d = await mk({ kind: "sphere", width: 16, depth: 16, height: 16, x, z, elevation: 30, color: TAN });
  return group([a, b, c, d], "Pawn");
}
async function candle(x = 0, z = 0) {
  const a = await mk({ kind: "cylinder", width: 40, depth: 40, height: 55, x, z, color: WAX });
  const b = await mk({ kind: "halfSphere", width: 40, depth: 40, height: 14, x, z, elevation: 55, color: WAX });
  return group([a, b], "Candle");
}
async function soap(x = 0, z = 0) {
  const a = await mk({ kind: "roundedBox", width: 80, depth: 55, height: 24, x, z, color: SOAPC });
  const t = await mk({ kind: "text", text: "SOAP", width: 54, depth: 16, height: 2, x, z, elevation: 24, color: SOAPC, font: "Rounded" });
  return group([a, t], "Soap bar");
}
async function mushroom(x = 0, z = 0) {
  const s = await mk({ kind: "cylinder", width: 18, depth: 18, height: 26, x, z, color: STEM });
  const c = await mk({ kind: "halfSphere", width: 52, depth: 52, height: 24, x, z, elevation: 24, color: MUSH });
  return group([s, c], "Mushroom");
}
async function planter(x = 0, z = 0) {
  const id = await mk({ kind: "cone", width: 70, depth: 70, height: 65, x, z, color: GREY, settings: { topRadius: 35, baseRadius: 26 } });
  await lay.call("layerling_hollow_object", { id, thickness: 5, openings: "top", timeoutMs: 60000 });
  const o = await objs(); const p = o.at(-1).id; await upd({ id: p, name: "Planter" }); return p;
}
async function cup(x = 0, z = 0) { const id = await mk({ kind: "cone", width: 56, depth: 56, height: 60, x, z, color: CLAY, settings: { topRadius: 28, baseRadius: 22 } }); await upd({ id, name: "Cup" }); return id; }
async function star(x = 0, z = 0) { const id = await mk({ kind: "star", width: 60, depth: 60, height: 4, x, z, color: GOLD }); await upd({ id, name: "Star" }); return id; }
async function coin(x = 0, z = 0) {
  const a = await mk({ kind: "cylinder", width: 44, depth: 44, height: 3, x, z, color: GOLD });
  const t = await mk({ kind: "text", text: "L", width: 18, depth: 24, height: 1.5, x, z, elevation: 3, color: GOLD, font: "Serif" });
  return group([a, t], "Coin");
}
const mold = (ids, args = {}) => lay.call("layerling_make_mold", { ids, timeoutMs: 90000, ...args });

// ---------- scenes ----------
const S = {};
S["HOOK"] = async () => {
  // quick gallery: each kind beside its master, hard cuts
  const kinds = [
    [pawn, { kind: "twoPart" }], [candle, { kind: "twoPart", direction: "x", pour: "seam", wick: true }], [soap, { kind: "tray" }],
    [mushroom, { kind: "box" }], [mushroom, { kind: "skin" }], [planter, { kind: "core", drain: true }], [star, { kind: "die" }],
  ];
  const build = async (i) => { await reset(); await cursor(false); const [fn, a] = kinds[i]; const m = await fn(); await mold([m], a); await select([]); await view("front-right-top", 0.62, [60, W - 60]); };
  await build(0);
  await start("HOOK");
  for (let i = 0; i < kinds.length; i++) {
    if (i) { rec.pause(); await build(i); rec.resume(); }
    await orbit(page, { from: { x: W * 0.4, y: H * 0.92 }, dx: -W * 0.04, ms: 1250 });
  }
  await finish();
};
S["WHERE IT IS"] = async () => {
  await reset(); const p = await pawn(); await select([]); await view("front-right-top", 0.45, [80, W - 80]);
  await start("WHERE IT IS");
  await say("Split and shape"); await point(moldRibbon(), "Split & shape", 1300);
  await say("Mold and die"); await point(moldRibbon(), "Mold & die", 1300);
  await say("You select the shape"); await select([p]); await cap("The master: the shape you want to cast", 1800);
  await say("then click the button"); await press(moldRibbon(), "Mold & die", 1500); await panelTop();
  await say("choose what to make"); await point(mbtn("Two-part mold"), "Make: 7 kinds", 2000);
  await say("stays exactly where"); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.6);
  await say("already turned the way they print"); await cap("Laid out beside it, ready to print", 2000);
  await say("version one point two"); await cap("Layerling v1.201", 2200);
  await say("By the end"); await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: -W * 0.06, ms: 3000 });
  await finish();
};
S["THE TWO-PART MOLD"] = async () => {
  await reset(); const p = await pawn(); await select([]); await view("front-right-top", 0.42); await openPanel(p);
  await start("THE TWO-PART MOLD");
  await say("Choose Two-part mold"); await press(mbtn("Two-part mold"), "Two-part mold", 800);
  await say("press Make"); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.6);
  await say("where the halves split"); rec.pause(); await reset(); const p2 = await pawn(); await select([]); await view("front-right-top", 0.42); await openPanel(p2); rec.resume();
  await cap("The parting line: where the halves split", 2200);
  await say("Then it tells you where"); await point(mlabel("Find the parting height"), "Find the parting height", 2000);
  await say("checks the way the mold opens"); await point(mbtn("Suggestion"), "Opening direction", 1400);
  await say("Up and down"); await press(mbtn("Up/down"), "Up/down: 24 % undercut", 1600);
  await say("left and right"); await press(mbtn("Left/right"), "Left/right: 0 %", 1200);
  await say("front and back"); await press(mbtn("Front/back"), "Front/back: 0 %", 1200);
  await say("An undercut is"); await press(mbtn("Up/down"), "Up/down", 900); await cap("Undercut: the cast hooks into the mold", 2400);
  await say("If it finds one"); await cap("Try another direction, height, turn the master, or silicone", 3200);
  await say("tilt the opening freely"); await press(mbtn("Free"), "Free", 1600);
  await say("keep the suggestion"); await press(mbtn("Suggestion"), "Suggestion: 0 %", 1400);
  await finish();
};
S["KEYS, SPRUE AND VENTS"] = async () => {
  await reset(); const p = await pawn(); await mold([p], { kind: "twoPart" }); await select([]);
  await upd({ id: p, hidden: true }); await select([]); await sleep(300);
  await view("top", 0.86, [60, W - 60]);
  await start("KEYS, SPRUE AND VENTS");
  await say("Those cones are keys"); await cap("Keys: cones into holes", 2200);
  await say("One key is smaller"); await cap("One key smaller: closes only one way", 2400);
  await say("funnel and a channel"); await cap("Sprue + funnel: where you pour", 2200);
  await say("The thin holes are vents"); await cap("Vents: let the air out", 2200);
  await say("little slots"); await cap("Pry slots: for a flathead screwdriver", 2400);
  await say("switch any of these off"); rec.pause(); await reset(); const p2 = await pawn(); await select([]); await view("front-right-top", 0.42); await openPanel(p2);
  await page.evaluate(() => { const e = document.querySelector(".mold-panel"); if (e) e.scrollTop = 500; }); await sleep(400); rec.resume();
  await point(mlabel("Keys (one smaller"), "Keys", 1000); await point(mlabel("Sprue with funnel"), "Sprue", 900); await point(mlabel("Air vents"), "Vents", 900);
  await say("click right on the master"); await press(mlabel("Set the openings myself"), "Set the openings myself", 1200);
  const take = page.getByRole("button", { name: /Take over the suggested/ }).filter({ visible: true }).first();
  if (await take.count()) await press(take, "Take over the suggested ones", 1500);
  await say("Take away a vent"); const rm = page.getByRole("button", { name: /Remove this opening/ }).filter({ visible: true }).last();
  if (await rm.count()) await press(rm, "Remove a vent", 1500); else await press(mlabel("Vent 1"), "Vent 1 off", 1500);
  await cap("Air may get trapped there", 2400);
  await finish();
};
S["PRINTING AND CLAMPING"] = async () => {
  await reset(); const p = await pawn(); await mold([p], { kind: "twoPart" }); await select([]);
  const half = () => objs().then((o) => o.find((x) => x.id !== p && !x.hidden)?.id);
  await view("front-right-top", 0.62, [80, W - 80]);
  await start("PRINTING AND CLAMPING");
  await say("parting face up"); await cap("Parting face up: the cavity opens upward", 2400);
  await say("check your slicer"); await cap("Check your slicer preview", 1800);
  await say("Closed round the master"); rec.pause(); await openPanel(await half()); await page.evaluate(() => { const e = document.querySelector(".mold-panel"); if (e) e.scrollTop = 1500; }); await sleep(300); rec.resume();
  await press(mbtn("Closed round the master"), "Result: Closed round the master", 400); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.6, NARROW);
  await say("switch it back"); rec.pause(); await openPanel(await half()); rec.resume(); await press(mbtn("Ready to print"), "Ready to print", 600);
  await say("five millimeters by default"); await point(mlabel("Wall"), "Wall: 5 mm", 1300);
  await say("below three"); await field("Wall", 2.5, "Wall: 2.5 mm"); await cap("Under 3 mm: may warp or crack", 2000);
  await say("three walls"); await quietField("Wall", 5); await cap("Slicer: 3+ walls, so liquid can't seep into the infill", 2400);
  await say("Clamp ears"); await press(mlabel("Clamp ears"), "Clamp ears with bolt holes", 600);
  await say("bolt holes straight"); await press(mlabel("Bolt holes through"), "Bolt holes through both halves", 600);
  await say("rubber bands"); await press(mlabel("Grooves for rubber bands"), "Grooves for rubber bands", 600);
  await say("sealing lip"); await press(mlabel("Sealing lip"), "Sealing lip round the cavity", 400); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62, [80, W - 80]); await cap("Ears · bolt holes · band grooves · sealing lip", 2200);
  await say("two tenths of a millimeter"); rec.pause(); await openPanel(await half()); const sum = page.locator("summary", { hasText: "Keys, sprue, vents" }).first(); await sum.scrollIntoViewIfNeeded(); await sum.click(); await sleep(500); rec.resume();
  await point(mlabel("Key play per side"), "Key play: 0.2 mm per side", 2200);
  await say("fit test from the lids"); await cap("Fit test: see the lids video", 2200);
  await finish();
};S["WHAT TO MIX"] = async () => {
  await reset(); const p = await pawn(); await select([]); await view("front-right-top", 0.42); await openPanel(p);
  await start("WHAT TO MIX");
  await say("pick what you're casting"); await press(mbtn("Casting resin"), "Casting material: Casting resin", 1000);
  await point(mbtn("Plaster"), "Plaster", 500); await point(mbtn("Wax"), "Wax", 500); await point(mbtn("Concrete"), "Concrete", 500); await point(mbtn("Slip (clay)"), "Slip (clay)", 500);
  await say("small shrink value"); await page.evaluate(() => { const e = document.querySelector(".mold-panel"); if (e) e.scrollTop = 1250; }); await sleep(400); await point(mlabel("Shrinkage"), "Resin: 0.5 % to start", 2000);
  await say("The rest start at zero"); await press(mbtn("Plaster"), "Plaster: 0 %", 800); await point(mlabel("Shrinkage"), "Plaster: 0 %", 1200); await press(mbtn("Casting resin"), "Casting resin", 800);
  await say("Open Mixing ratio"); const sum = page.locator("summary", { hasText: "Mixing ratio and price" }).first(); await press(sum, "Mixing ratio and price", 900);
  await say("ratio by weight"); await point(mlabel("Ratio, first part"), "Ratio by weight: from the data sheet", 2200);
  await say("by volume"); await cap("By volume is a different number", 1800);
  await say("Now you get"); { const pour = await panelLine("^To pour"); const mix = await panelLine("^Mix \\d"); console.log("  MIXLINES", pour, "|", mix); await cap(pour && mix ? `${pour}  ·  ${mix}` : "Cavity ml · weight · grams A + B", 2600); }
  await say("Add the price per kilo"); await field("Price per kg", 25, "Price per kg: 25"); await sleep(500); { const cost = await panelLine("^Material about"); console.log("  COSTLINE", cost); await cap(cost ? "Cast costs " + cost.replace(/^Material /, "") + " (at 25 a kilo)" : "…and what the cast costs", 2400); }
  await finish();
};
S["HEAT, AND WHAT TO PRINT IT IN"] = async () => {
  await reset(); const p = await candle(); await select([]); await view("front-right-top", 0.4); await openPanel(p);
  await start("HEAT, AND WHAT TO PRINT IT IN");
  const warn = () => page.locator(".mold-panel div", { hasText: /poured hot/ }).last();
  await say("One warning pops up"); await press(mbtn("Wax"), "Casting material: Wax", 600); { const w = warn(); await w.scrollIntoViewIfNeeded(); await sleep(300); await point(w, "Hot material: print the mold in PETG or ASA", 1800); }
  await say("PLA starts to soften"); await cap("PLA softens ~140°F / 60°C", 2400);
  await say("Layerling suggests PETG"); await cap("Hot wax, soap, some resins: PETG or ASA", 2200);
  await say("every layer line"); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.6);
  await finish();
};
S["CANDLES AND TRICKY SHAPES"] = async () => {
  await reset(); const p = await candle(); await select([]); await view("front-right-top", 0.42); await openPanel(p);
  await start("CANDLES AND TRICKY SHAPES");
  await say("Turn the candle upside down"); await closePanel(); await upd({ id: p, rotationX: 180 }); await lay.call("layerling_update_object", { id: p, elevation: 0 }).catch(() => {}); await cap("Upside down: poured from its foot", 1800); rec.pause(); await openPanel(p); rec.resume();
  await say("left and right"); await press(mbtn("Left/right"), "Opening direction: Left/right", 1000);
  await say("Standing, through the seam"); await press(mbtn("Standing, through the seam"), "Poured: Standing, through the seam", 1200);
  await say("wick hole"); await press(mlabel("Wick hole"), "Wick hole for a candle", 500);
  await say("There's even a notch"); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62); await cap("Wick hole + notch for the rod", 1800);
  await say("Print this one in PETG"); await cap("Print this one in PETG", 1500);
  await say("If two halves still trap"); rec.pause(); await reset(); const m = await mushroom(); await select([]); await view("front-right-top", 0.42); await openPanel(m); rec.resume();
  await press(mbtn("Four parts"), "Parts: Four parts", 1500);
  await say("Check the undercut number"); await point(mbtn("Suggestion"), "Check the undercut % again", 2000);
  await say("save filament"); await press(mbtn("Two halves"), "Two halves", 700); await press(mbtn("Contour shell"), "Outside: Contour shell", 900); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62);
  await finish();
};
S["THE OPEN MOLD"] = async () => {
  await reset(); const p = await soap(); await select([]); await view("front-right-top", 0.42); await openPanel(p);
  await start("THE OPEN MOLD");
  await say("choose Open mold"); await press(mbtn("Open mold"), "Open mold", 1000);
  await say("Put the flat side down"); await cap("Flat side down on the plate", 2000);
  await say("Layerling flips it"); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62);
  await say("No sprue"); await cap("No sprue, no keys", 1800);
  await say("checks for undercuts"); await lay.call("layerling_capture_image", { face: "top" }); await sleep(500); await reframe(0.62); await cap("The word ends up in the floor", 2200);
  await say("three millimeters by default"); await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(500); await reframe(0.62); await cap("Floor: 3 mm", 1600);
  await finish();
};
S["SILICONE: POUR BOX AND SKIN MOLD"] = async () => {
  await reset(); const p = await mushroom(); await select([]); await view("front-right-top", 0.42); await openPanel(p);
  await start("SILICONE: POUR BOX AND SKIN MOLD");
  await say("Silicone can"); await press(mbtn("Up/down"), "Up/down: undercut", 1400);
  await say("Silicone pour box gives"); await press(mbtn("Silicone pour box"), "Silicone pour box", 900); const sil = await panelLine("^To pour"); console.log("  SILLINE", sil); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62);
  await say("ten millimeters"); await cap("About 10 mm of silicone all around", 2200);
  await say("how much silicone"); await cap(sil ? "Silicone: " + sil.replace(/^To pour:?\s*/, "") : "Layerling works out the silicone", 1800);
  await say("Before you pour"); await cap("Seal the joints · test a dab first", 2400);
  await say("two ways to use less"); rec.pause(); await reset(); const m2 = await mushroom(); await select([]); await view("front-right-top", 0.42); await openPanel(m2); await quiet(mbtn("Silicone pour box")); rec.resume();
  await press(mbtn("Follows the outline"), "Frame: Follows the outline", 1200);
  await say("Silicone skin mold"); await press(mbtn("Silicone skin mold"), "Silicone skin mold", 900); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62);
  await say("Hold the shell down"); await cap("Hold the shell down while you pour", 2200);
  await finish();
};
S["PLANTERS AND SLIP CASTING"] = async () => {
  await reset(); const p = await planter(); await select([]); await view("front-right-top", 0.42); await openPanel(p);
  await start("PLANTERS AND SLIP CASTING");
  await say("Core mold for a vessel"); await press(mbtn("Core mold for a vessel"), "Core mold for a vessel", 1000);
  await say("Turn on the drain hole"); await press(mlabel("Drain hole"), "Drain hole in the bottom", 900); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62);
  await say("It checks the shape"); await cap("Checks: core comes out · rim level · flat foot", 3000);
  await say("Two cases for mold halves"); rec.pause(); await reset(); const c = await cup(); await select([]); await view("front-right-top", 0.42); await openPanel(c); rec.resume();
  await press(mbtn("Two cases for mold halves"), "Two cases for mold halves", 500); { const lr = mbtn("Left/right"); await lr.scrollIntoViewIfNeeded(); await press(lr, "Opening: Left/right", 500); }
  await say("poured from plaster"); await press(mbtn("Plaster"), "Poured from: Plaster", 700); await press(mbtn("Slip (clay)"), "Casting material: Slip (clay)", 900);
  await say("twenty-five millimeters"); await cap("About 25 mm of plaster around it", 2000);
  await say("natches"); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62); await cap("Natches line up the halves", 2200);
  await say("about ten percent bigger"); await cap("Slip: mold +10 % to start", 2200);
  await finish();
};
S["STAMP AND DIE"] = async () => {
  await reset(); const p = await star(); await select([]); await view("front-right-top", 0.42); await openPanel(p);
  await start("STAMP AND DIE");
  await say("Stamp and die makes"); await press(mbtn("Stamp & die"), "Stamp & die", 1000); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62);
  await say("Form or emboss"); rec.pause(); { const part = (await objs()).find((o) => o.id !== p).id; await openPanel(part, null); } rec.resume(); await point(mbtn("Form / emboss"), "Form / emboss: gap = sheet", 2000);
  await say("Cut is different"); await press(mbtn("Cut"), "Cut: ~7 % per side", 1600);
  await say("sheet's thickness"); await field("Material thickness", 1, "Material thickness: 1 mm");
  await say("seven hundredths"); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62); await cap("Cut: 0.07 mm per side · die open below", 2200);
  await say("Test on a scrap"); await cap("Test on scrap first", 1500);
  await say("In Form mode"); rec.pause(); await reset(); const k = await coin(); await select([]); await view("front-right-top", 0.42); await openPanel(k); await quiet(mbtn("Stamp & die")); rec.resume();
  await say("Emboss relief"); await press(mbtn("Emboss relief"), "Emboss relief", 900); await press(makeBtn(), "Make", 0); await settle(); await reframe(0.62);
  await say("Guide pins"); await cap("Guide pins line up the plates", 2000);
  await say("turn the die over"); await cap("Turn the die over onto the stamp", 2000);
  await finish();
};

const want = process.argv.slice(2); const order = Object.keys(S);
for (const n of (want.length ? want : order)) { if (!S[n]) { console.log("no scene", n); continue; } try { await S[n](); } catch (e) { console.log("SCENE FAILED", n, e.message.split("\n")[0]); await page.screenshot({ path: path.join(SHOTS, "failed-" + fsafe(n) + ".png") }).catch(() => {}); try { await rec?.stop(path.join(SHOTS, "failed.mp4")); } catch {} } }
await browser.close(); lay.close();






















