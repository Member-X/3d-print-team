// Footage for "Box Dividers in Layerling: Five Real Organizers" (Layerling v1.204, Long 16:9).
// One clip per voice section. Usage (from layerling-recorder/): node bd-long.mjs [SCENE ...]
// Clips -> video-scripts/box-dividers-tutorial/footage/<SCENE>.mp4 (+ .marks.json)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/box-dividers-tutorial";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/bd";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const VB = "box-dividers-tutorial-voiceover";
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, VB + ".sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });
const SEC0 = {}; sj.sections.forEach(([n, s]) => { SEC0[n] = s; });
const PAUSES = JSON.parse(fs.readFileSync(path.join(PROJ, VB + "-held.sections.json"), "utf8")).pauses ?? [];
const inner = (s0, t) => PAUSES.filter(([at]) => at > s0 + 0.01 && at <= s0 + t + 1e-6).reduce((a, [, p]) => a + p, 0);

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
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
async function press(loc, label, after = 900) { await clickOn(page, loc, { label, after }); }
async function point(loc, label, hold = 1500) { await pointAt(page, loc, { label, hold }); }
async function field(loc, value, label, after = 800) { await typeInto(page, loc, String(value), { label, after, delay: 110 }); }
async function quiet(loc, value) { await loc.scrollIntoViewIfNeeded(); await loc.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(String(value)); await page.keyboard.press("Enter"); await sleep(250); }
async function closePanels() { for (const n of ["Close lid", "Cancel hollowing"]) { const b = page.getByRole("button", { name: n }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); } await sleep(300); }
async function openHollow(id, show = true) { await select([id]); if (show) await press(ribbon("Hollow"), "Edges & walls → Hollow", 900); else { await ribbon("Hollow").click(); await sleep(1100); } }
async function extras(show = true) {
  const d = page.locator("[data-testid=shell-extras]").first();
  if (!(await d.evaluate((e) => e.open))) { if (show) await press(d.locator("summary"), "Box extras", 600); else { await d.locator("summary").click(); await sleep(500); } }
}
async function dividersOn(show = true) { const b = hbtn(/^\s*Dividers\s*$/); if ((await b.getAttribute("aria-pressed")) !== "true") { if (show) await press(b, "Dividers", 1000); else { await b.click(); await sleep(1000); } } }
async function applyHollow(show = true) { const b = page.locator(`${HP} button`).filter({ hasText: /^\s*Hollow\s*$/ }).filter({ visible: true }).last(); if (show) await press(b, "Hollow", 1800); else { await b.click(); await sleep(2000); } }
async function noPreview() { const t = page.locator("[data-testid=lid-preview-toggle]").first(); if ((await t.count()) && (await t.isChecked())) { rec?.pause(); await t.click(); await sleep(700); rec?.resume(); } }
async function openLid(id, show = true) { await select([id]); if (show) await press(ribbon("Lid"), "Edges & walls → Lid", 600); else { await ribbon("Lid").click(); await sleep(1300); } await noPreview(); }
async function makeLid(show = true) { const b = lbtn(/^\s*Make lid\s*$/); if (show) await press(b, "Make lid", 2200); else { await b.click(); await sleep(2500); } }
const wallsPlan = () => page.locator("[data-testid=shell-walls-editor] [data-testid=shell-walls-plan]").first();
const wallsComp = (i) => page.locator("[data-testid=shell-walls-editor] [data-testid=shell-walls-compartment]").nth(i);
const scoopComp = (re) => page.locator("[data-testid=shell-scoops-editor] [data-testid=shell-walls-compartment]").filter({ has: page.locator("xpath=.") }).and(page.locator(`[data-testid=shell-scoops-editor] [data-testid=shell-walls-compartment]`));
/** Add a wall and set its fields. dir "along" (runs front-back: Distance from the left) or "across". */
async function addWall(dir, { at, start, end, slant }, { show = true, labels = {} } = {}) {
  const b = tid(dir === "along" ? "shell-walls-add-along" : "shell-walls-add-across");
  if (show) await press(b, dir === "along" ? "Wall along" : "Wall across", 700); else { await b.click(); await sleep(700); }
  const dist = hfield(dir === "along" ? /Distance from the left/ : /Distance from the back/);
  if (at != null) { if (show && labels.at !== false) await field(dist, at, labels.at ?? `${dir === "along" ? "From the left" : "From the back"}: ${at} mm`, 600); else await quiet(dist, at); }
  if (start != null) await quiet(hfield(/^\s*Start/), start);
  if (end != null) await quiet(hfield(/^\s*End/), end);
  if (slant != null) { if (show) await field(hfield(/^\s*Slant/), slant, `Slant: ${slant} mm`, 700); else await quiet(hfield(/^\s*Slant/), slant); }
}

// ---------- recording + narration sync ----------
let rec = null, t0 = 0, cur = "", marks = [], after = 0;
const clk = () => (Date.now() - t0) / 1000 - (rec?.pausedSeconds?.() ?? 0);
const fsafe = (n) => n.replace(/[^A-Za-z0-9 ,.-]+/g, "_");
async function start(name) {
  cur = name; marks = []; after = 0; rec = await startRecording(page, path.join(OUT, "frames", fsafe(name))); t0 = Date.now();
  // nesting-safe: a helper's own pause/resume inside an outer pause must not end the outer one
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
  console.log(`CLIP ${cur.padEnd(24)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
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
const TILT = Number(process.env.TILT ?? 120); // right-drag dy that raises the camera (sign checked on screen)
async function view(face = "front-right-top", fill = 0.55, region = NARROW, ms = 300) { await lay.call("layerling_capture_image", { face }); await sleep(500); await frameObj({ fill, ms, region }); }
async function reframe(fill = 0.6, region = NARROW) { rec?.pause(); await frameObj({ fill, ms: 200, region }); rec?.resume(); }
async function turnTo(face, fill = 0.6, region = NARROW) { rec?.pause(); await view(face, fill, region); rec?.resume(); }

// ---------- finished designs (MCP, for hook/outro and setups) ----------
const BLUE = "#2f80c0", RED = "#c0392b", GREEN = "#27ae60", PURPLE = "#8e44ad", TEAL = "#16a085", STICK = "#e67e22";
async function reset() {
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(100); }
  await closePanels();
  try { await lay.call("layerling_close_group", {}); } catch {}
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); await cursor(true); await sleep(300);
}
const hollowed = async (id, args) => { await lay.call("layerling_hollow_object", { id, thickness: 2, timeoutMs: 60000, ...args }); return last(); };
async function buildToy({ lid = true } = {}) {
  const b = await mk({ kind: "box", width: 180, depth: 120, height: 50, color: BLUE }); await upd({ id: b, name: "Toy box" });
  const scoops = []; for (const x of [29, 88, 147]) for (const z of [29, 87]) scoops.push({ x, z, side: "front" });
  const h = await hollowed(b, { dividersX: 2, dividersZ: 1, dividerThickness: 2, dividerHeight: 24, scoops });
  if (lid) await lay.call("layerling_make_lid", { ids: [h], type: "slide", slideSide: "front", clickBumps: true, handle: "notch", centreOnPlate: false, timeoutMs: 60000 });
  return h;
}
const CARD_WALLS = [{ dir: "z", at: 70.8, from: 0, to: 116 }, { dir: "z", at: 142.2, from: 0, to: 116 }, { dir: "x", at: 58, from: 0, to: 70.2 }];
async function buildCard({ lid = true } = {}) {
  const b = await mk({ kind: "box", width: 217, depth: 120, height: 105, color: RED }); await upd({ id: b, name: "Card box" });
  const h = await hollowed(b, { dividerWalls: CARD_WALLS, dividerHeight: 50.5 });
  if (lid) await lay.call("layerling_make_lid", { ids: [h], type: "cap", centreOnPlate: false, timeoutMs: 60000 });
  return h;
}
const BAT_WALLS = [32.6, 57.8, 89].map((at) => ({ dir: "z", at, from: 0, to: 96 }));
async function buildBattery({ lid = true } = {}) {
  const b = await mk({ kind: "box", width: 124, depth: 100, height: 65, color: GREEN }); await upd({ id: b, name: "Battery box" });
  const h = await hollowed(b, { dividerWalls: BAT_WALLS });
  if (lid) await batteryLidUI(h);
  return h;
}
async function batteryLidUI(h) { // split lids only exist in the panel
  await openLid(h, false);
  await lbtn(/^\s*Push in\s*$/).click(); await sleep(400);
  await tid("lid-split-each").click(); await sleep(600);
  await llabel(/^\s*Hinge\s*$/).click(); await sleep(800);
  await quiet(lfield(/Pin diameter/), 3);
  await llabel(/Print the pin too/).click(); await sleep(500);
  await tid("lid-label-side-outside").click(); await sleep(800);
  for (const [i, t] of ["AA", "AAA", "9V", "COIN"].entries()) { await quiet(tid(`lid-label-text-${i}`), t); }
  await makeLid(false); await select([]);
}
// USB stand: 8 stick slots (18 x 8, 2 rows) + 4 SD slots (24 x 2.1), inner 106 x 66, play 0.3 a side
const rect = (cx, cz, w, d, p = 0.3) => [[cx - w / 2 - p, cz - d / 2 - p], [cx + w / 2 + p, cz - d / 2 - p], [cx + w / 2 + p, cz + d / 2 + p], [cx - w / 2 - p, cz + d / 2 + p]].map(([x, z]) => ({ x, z }));
const SX = [13.25, 39.75, 66.25, 92.75];
async function buildUSB() {
  const b = await mk({ kind: "box", width: 110, depth: 70, height: 30, color: PURPLE }); await upd({ id: b, name: "USB stand" });
  const pockets = [...SX.map((x) => ({ points: rect(x, 12, 18, 8), depth: 20 })), ...SX.map((x) => ({ points: rect(x, 30, 18, 8), depth: 20 })), ...SX.map((x) => ({ points: rect(x, 50, 24, 2.1), depth: 20 }))];
  return hollowed(b, { pockets });
}
const DESK_WALLS = [
  { dir: "z", at: 40, from: 0, to: 171, slant: 15 }, { dir: "z", at: 176, from: 0, to: 171, slant: -15 },
  { dir: "z", at: 68.4, from: 0, to: 171 }, { dir: "z", at: 147.6, from: 0, to: 171 },
  { dir: "x", at: 45, from: 43, to: 68.4 }, { dir: "x", at: 45, from: 147.6, to: 173 },
  { dir: "x", at: 78.6, from: 68.4, to: 147.6 }, { dir: "x", at: 125, from: 68.4, to: 147.6 },
];
async function buildDesk() {
  const b = await mk({ kind: "box", width: 220, depth: 175, height: 60, color: TEAL }); await upd({ id: b, name: "Desk tray" });
  return hollowed(b, { dividerWalls: DESK_WALLS, scoops: [{ x: 108, z: 148, side: "front" }] });
}
async function show(builder, face = "front-right-top", fill = 0.6) {
  await reset(); await builder(); await select([]); await lay.call("layerling_capture_image", { face }); await sleep(400);
  await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: 0, dy: TILT, ms: 300 }); await frameObj({ fill, ms: 200, region: WIDE });
}
const toyOpen = () => buildToy({ lid: false });

// ---------- scenes ----------
const S = {};
S["HOOK"] = async () => {
  await show(toyOpen);
  await start("HOOK"); await cursor(false);
  await say("A toy box"); await cap("TOY BOX", 1600);
  await say("A card box"); rec.pause(); await show(buildCard); rec.resume(); await cap("CARD BOX", 1600);
  await say("A battery box"); rec.pause(); await show(buildBattery); rec.resume(); await cap("BATTERY BOX", 1600);
  await say("A stand with a slot"); rec.pause(); await show(buildUSB); rec.resume(); await cap("USB STAND", 1600);
  await say("And a desk tray"); rec.pause(); await show(buildDesk, "front-right-top", 0.62); rec.resume(); await cap("DESK TRAY", 1600);
  await say("the same plain box"); rec.pause(); await reset(); await mk({ kind: "box", width: 180, depth: 120, height: 50, color: BLUE }); await select([]); await view("front-right-top", 0.5, WIDE); rec.resume();
  await say("a free CAD program"); await cap("Layerling: free, in your browser · layerling.com", 2600);
  await cursor(true); await finish();
};
S["THE DIVIDER SETTINGS"] = async () => {
  await reset(); { const tmp = await mk({ kind: "box", width: 180, depth: 120, height: 50, color: BLUE }); await select([]); await view("front-right-top", 0.5, NARROW); await lay.call("layerling_delete_objects", { ids: [tmp] }); await sleep(400); }
  await start("THE DIVIDER SETTINGS");
  await say("I drag a box"); const b = await mk({ kind: "box", width: 180, depth: 120, height: 50, color: BLUE }); await select([]); await reframe(0.5);
  await say("and click Hollow"); await select([b]); await press(ribbon("Hollow"), "Edges & walls → Hollow", 200);
  await say("Wall thickness, two"); await point(hfield(/Wall thickness/), "Wall thickness: 2 mm", 900); await point(hbtn(/^\s*Top\s*$/), "Open: top", 600);
  await say("open Box extras"); await press(page.locator("[data-testid=shell-extras] summary").first(), "Box extras", 200);
  await say("click Dividers"); await press(hbtn(/^\s*Dividers\s*$/), "Dividers", 200);
  await say("Even grid is the quick way"); await point(tid("shell-dividers-even"), "Even grid", 500);
  await say("One slider sets"); await field(hfield(/Dividers across/), 2, "Dividers across: 2", 200);
  await say("the other the dividers along"); await field(hfield(/Dividers along/), 1, "Dividers along: 1", 200);
  await say("up to eight each"); await cap("Up to 8 each, evenly spaced", 1300);
  await say("every compartment shows its size"); await cap("Each compartment shows its size", 2200);
  await say("Divider thickness"); await point(hfield(/Divider thickness/), "Divider thickness: 1.2 mm", 1500);
  await say("quick buttons for twenty-five"); await press(hbtn(/^\s*25 %\s*$/), "25 %", 100); await press(hbtn(/^\s*50 %\s*$/), "50 %", 100); await press(hbtn(/^\s*75 %\s*$/), "75 %", 100);
  await say("And Flush"); await press(hbtn(/^\s*Flush\s*$/), "Flush: up to the rim", 300);
  await say("Or drag the slider"); await point(hfield(/Divider height/), "Divider height: any value", 1000);
  await say("By hand"); await point(tid("shell-dividers-manual"), "By hand", 1500);
  await finish();
};
S["THE TOY BOX"] = async () => {
  await reset(); const b = await mk({ kind: "box", width: 180, depth: 120, height: 50, color: BLUE }); await upd({ id: b, name: "Toy box" }); await select([]); await view("front-right-top", 0.55, NARROW);
  await start("THE TOY BOX");
  await say("whatever's taking over"); await select([b]); await press(ribbon("Hollow"), "Hollow", 200); await press(page.locator("[data-testid=shell-extras] summary").first(), "Box extras", 100);
  await say("The box is a hundred and eighty"); await lab("180 × 120 × 50 mm"); await press(hbtn(/^\s*Dividers\s*$/), undefined, 300); await lab(null);
  await say("Even grid, two dividers"); await field(hfield(/Dividers across/), 2, "Dividers across: 2", 100); await field(hfield(/Dividers along/), 1, "Dividers along: 1", 100);
  await say("That's six compartments"); await cap("6 compartments", 1400);
  await say("so I set Divider thickness"); await field(hfield(/Divider thickness/), 2, "Divider thickness: 2 mm");
  await say("Flush dividers make deep"); await cap("Flush = deep, narrow pits", 1600);
  await say("So I click fifty percent"); await press(hbtn(/^\s*50 %\s*$/), "Height: 50 %", 900);
  await say("if the box tips"); await cap("Low walls: pieces can hop over", 1800);
  await say("Each compartment on the box shows a little hand"); await point(page.locator("[data-testid=shell-walls-overlay-scoop]").first(), "The hand: a finger scoop", 1300);
  await say("Tap it"); await press(page.locator("[data-testid=shell-walls-overlay-scoop]").first(), "Tap: scoop at the front", 1200);
  await say("Tap again"); await press(page.locator("[data-testid=shell-walls-overlay-scoop]").first(), "Tap again: next side", 1200);
  await say("Scoop in every compartment"); await press(tid("shell-scoops-all"), "Scoop in every compartment", 1400);
  await say("slides up and out"); await turnTo("front-right-top", 0.62); await cap("One finger slides it out", 1500);
  await say("The scoop starts at a twelve"); await point(hfield(/Scoop radius/), "Scoop radius: 12 mm", 1600);
  await say("but it takes more room"); await applyHollow(); const h = await last(); await select([]);
  await say("For the lid"); await openLid(h);
  await say("pick Slide-in"); await press(lbtn(/^\s*Slide-in\s*$/), "Slide-in", 1000);
  await say("Slides in from on Front"); await point(lbtn(/^\s*Front\s*$/), "Slides in from: Front", 1600);
  await say("I tick Click bumps"); await press(llabel(/^\s*Click bumps/), "Click bumps", 900);
  await say("Finger notch"); await press(lbtn(/^\s*Finger notch\s*$/), "Handle: Finger notch", 900);
  await say("The dividers get cut down"); await makeLid(); await reframe(0.6, NARROW);
  await finish();
};
S["THE CARD BOX"] = async () => {
  await reset(); const b = await mk({ kind: "box", width: 217, depth: 120, height: 105, color: RED }); await upd({ id: b, name: "Card box" }); await select([]); await view("front-right-top", 0.5, NARROW);
  await start("THE CARD BOX");
  await say("Standard-size trading cards"); await cap("Card: 63 × 88 mm (2.5 × 3.5 in)", 2600);
  await say("In standard sleeves"); await cap("Sleeved: about 66 × 91 mm", 2200);
  await say("The cards stand on edge"); await select([b]); await press(ribbon("Hollow"), "Hollow", 200);
  await say("So the box is two hundred"); await lab("217 × 120 × 105 mm"); await press(page.locator("[data-testid=shell-extras] summary").first(), undefined, 100); await press(hbtn(/^\s*Dividers\s*$/), undefined, 600); await lab(null);
  await say("I start with Even grid"); await point(tid("shell-dividers-even"), "Even grid", 200); await field(hfield(/Dividers across/), 2, "Dividers across: 2", 100); await quiet(hfield(/Dividers along/), 0);
  await say("That gives three lanes"); await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: 0, dy: TILT, ms: 1500 }); await reframe(0.6); await cap("3 lanes, about 70 mm each", 1800);
  await say("Now I switch to By hand"); await press(tid("shell-dividers-manual"), "By hand", 1000);
  await say("The panel draws the box"); await point(wallsPlan(), "From above: back at the top", 1600);
  await say("I click just that lane"); await press(wallsComp(0), "Click one lane", 600); await press(tid("shell-walls-add-across"), "Wall across", 900);
  await say("It splits only the compartment"); await cap("Only that lane is split", 1600);
  await say("For the height"); await press(hbtn(/^\s*50 %\s*$/), "Height: 50 %", 900);
  await say("Fifty percent holds them"); await lab("Tops stand clear: grab a stack"); await applyHollow(); await lab(null); const h = await last(); await select([]); await openLid(h);
  await say("I pick Over the top"); await press(lbtn(/^\s*Over the top\s*$/), "Over the top", 600);
  await say("Its rim goes around"); await cap("Rim goes around the outside", 1800);
  await say("labels need dividers"); await cap("Labels need dividers up to the rim", 2400);
  await say("Check both parts"); await makeLid(); await reframe(0.62, NARROW); await cap("Lid about 221 mm wide: 2 print jobs", 2400);
  await finish();
};
S["THE BATTERY BOX"] = async () => {
  await reset(); const b = await mk({ kind: "box", width: 124, depth: 100, height: 65, color: GREEN }); await upd({ id: b, name: "Battery box" }); await select([]); await view("front-right-top", 0.5, NARROW);
  await start("THE BATTERY BOX");
  await say("An AA is about"); await cap("AA: 14.5 × 50.5 mm", 1800);
  await say("A triple A"); await cap("AAA: 10.5 × 44.5 mm", 1800);
  await say("A nine volt"); await cap("9 V: 26.5 × 17.5 × 48.5 mm", 2200);
  await say("so the box is sixty-five"); await lab("124 × 100 × 65 mm"); await select([b]); await press(ribbon("Hollow"), undefined, 100); await press(page.locator("[data-testid=shell-extras] summary").first(), undefined, 100); await press(hbtn(/^\s*Dividers\s*$/), "Dividers", 100); await lab(null);
  await say("switch straight to By hand"); await press(tid("shell-dividers-manual"), "By hand", 300);
  await say("click Remove all walls"); await press(tid("shell-walls-clear"), "Remove all walls", 200);
  await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: 0, dy: TILT, ms: 1200 }); await reframe(0.6);
  const wall = async (at, text) => { await press(tid("shell-walls-add-along"), "Wall along", 100); await lab(text); await quiet(hfield(/Distance from the left/), at); await quiet(hfield(/^\s*Start/), 0); await quiet(hfield(/^\s*End/), 96); };
  await say("I add walls"); await wall(32.6, "From the left: 32.6 mm");
  await say("Thirty-two millimeters for the AAs"); await lab("AA lane: 32 mm (two rows)");
  await say("Twenty-four for the triple As"); await wall(57.8, "AAA lane: 24 mm");
  await say("Thirty for the nine volts"); await wall(89, "9 V lane: 30 mm");
  await say("the last lane for coin cells"); await lab("Last lane: coin cells and spares"); await sleep(1200); await lab(null);
  await say("Flush dividers this time"); await press(hbtn(/^\s*Flush\s*$/), "Flush", 300); await applyHollow(); const h = await last(); await select([]);
  await say("Now the lid"); await openLid(h);
  await say("In the Lid panel"); await press(lbtn(/^\s*Push in\s*$/), "Push in", 300);
  await say("One per compartment"); await press(tid("lid-split-each"), "Split the lid: One per compartment", 1200);
  await say("I add a hinge at the back"); await press(llabel(/^\s*Hinge\s*$/), "Hinge", 900);
  await say("set to Outside"); await point(lbtn(/^\s*Outside\s*$/), "Outside", 1000); await point(lbtn(/^\s*Back\s*$/), "Back", 900);
  await say("I set the pin to three"); await field(lfield(/Pin diameter/), 3, "Pin diameter: 3 mm");
  await say("Print the pin too"); await press(llabel(/Print the pin too/), "Print the pin too", 900);
  await say("Under Labels for the compartments"); await press(tid("lid-label-side-outside"), "Labels: Outside", 900);
  await say("type AA"); for (const [i, t] of ["AA", "AAA", "9V", "COIN"].entries()) await field(tid(`lid-label-text-${i}`), t, `Label: ${t}`, 300);
  await say("They're cut into the lids"); await makeLid(); await select([]); await reframe(0.62, NARROW);
  await say("Now you open just"); await cap("Open one lane, the rest stay shut", 2000);
  await say("Keep nine volts"); await cap("Tape 9 V terminals, or keep them packaged", 3000);
  await say("On a plain copy"); rec.pause(); await reset(); const c = await mk({ kind: "box", width: 124, depth: 100, height: 65, color: GREEN }); const ch = await hollowed(c, { dividerWalls: BAT_WALLS }); await select([]); await view("front-right-top", 0.5, NARROW); rec.resume();
  await openHollow(ch); await extras(false); await press(page.locator(`${HP} label`).filter({ hasText: /Dividers as a loose insert/ }).first(), "Dividers as a loose insert", 900); await applyHollow(); await select([]); await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: 0, dy: TILT, ms: 1200 }); await reframe(0.65, NARROW);
  await say("Lift the insert out"); await cap("Lift it out, rinse it, drop it back", 2200);
  await say("Its outer wall stops"); await cap("Insert wall: 4.5 mm below the rim", 2000);
  await say("Scoops and shaped pockets"); await cap("Scoops and pockets: fixed dividers only", 2200);
  await finish();
};
S["THE USB STAND"] = async () => {
  await reset(); const b = await mk({ kind: "box", width: 110, depth: 70, height: 30, color: PURPLE }); await upd({ id: b, name: "USB stand" }); const st = await hollowed(b, {}); await select([]); await view("front-right-top", 0.5, NARROW);
  await start("THE USB STAND");
  await say("My stick is about"); await cap("Stick: 45 × 18 × 8 mm", 2200);
  await say("I make a box the size"); const k = await mk({ kind: "box", width: 18, depth: 8, height: 45, x: 90, z: 0, color: STICK }); await upd({ id: k, name: "USB stick" }); await select([]); await reframe(0.55);
  await say("Layerling adds point three"); await cap("+0.3 mm play, added for you", 1800);
  await say("Still, test one slot"); await cap("Test one slot first", 1400);
  await say("The stand is a box"); await cap("Stand: 110 × 70 × 30 mm, hollowed", 1800);
  await say("I stand the stick on its end"); for (const [x, z, e] of [[90, 0, 36], [-39.75 + 6, -21, 36], [-39.75, -21, 36], [-39.75, -21, 31]]) { await upd({ id: k, x, z, elevation: e }); await sleep(250); }
  await openHollow(st); await extras(false);
  await say("go down to Shaped pocket"); await point(tid("shell-pockets"), "Shaped pocket", 1000);
  await say("I pick the stick"); await point(tid("shell-pocket-part"), "Part: USB stick", 1000);
  await say("click Shaped pocket for this part"); await press(tid("shell-pocket-add"), "Shaped pocket for this part", 1500);
  await say("That's too deep"); await point(hfield(/Depth of the last pocket/), "Starts at the floor: 28 mm", 1200);
  await say("So I set Depth"); await field(hfield(/Depth of the last pocket/), 20, "Depth of the last pocket: 20 mm");
  // moving the stand-in by MCP selects it and closes the panel, so the panel is applied first and the later
  // pockets are set off camera with hollow_object (it replaces the box's pockets in place, same id: probe5)
  const P = (x, z, w = 18, d = 8) => ({ points: rect(x + 53, z + 33, w, d), depth: 20 }); // world (stand at 0,0) -> inside
  const spots = []; for (const z of [-21, -3]) for (const x of [-39.75, -13.25, 13.25, 39.75]) spots.push([x, z]);
  const reopen = async () => { await select([st]); await ribbon("Hollow").click(); await sleep(1300); await extras(false); };
  const pockets = (n, sd = 0) => [...spots.slice(0, n).map(([x, z]) => P(x, z)), ...[-39.75, -13.25, 13.25, 39.75].slice(0, sd).map((x) => P(x, 17, 24, 2.1))];
  await say("Then I move the stand-in"); rec.pause(); await applyHollow(false); rec.resume();
  for (const [x, z, e] of [[-39.75, -21, 36], [-13.25, -21, 36], [-13.25, -21, 31]]) { await upd({ id: k, x, z, elevation: e }); await sleep(350); }
  await say("make the next pocket"); rec.pause(); await lay.call("layerling_hollow_object", { id: st, thickness: 2, pockets: pockets(2), timeoutMs: 60000 }); await reopen(); rec.resume(); await cap("Pocket 2", 900);
  await say("Each new pocket starts"); await field(hfield(/Depth of the last pocket/), 20, "Depth: 20 mm every time", 200);
  rec.pause(); await applyHollow(false); await lay.call("layerling_hollow_object", { id: st, thickness: 2, pockets: pockets(8), timeoutMs: 60000 }); await upd({ id: k, x: 39.75, z: -3, elevation: 36 }); await select([]); rec.resume();
  await say("Eight slots"); await cap("8 slots, 2 rows", 1400);
  await say("And a row of thinner slots"); await upd({ id: k, width: 24, depth: 2.1, height: 32, x: -39.75, z: 17, elevation: 31 }); await select([]); await cap("SD card: 32 × 24 × 2.1 mm", 1600);
  await say("Their depth gets set"); rec.pause(); await lay.call("layerling_hollow_object", { id: st, thickness: 2, pockets: pockets(8, 4), timeoutMs: 60000 }); await upd({ id: k, x: 39.75, elevation: 36 }); await reopen(); rec.resume(); await cap("Each one: 20 mm deep", 1400);
  await say("Filling height sets"); await point(hfield(/Filling height/), "Filling height: full", 1500);
  await say("delete the stand-ins"); await applyHollow(false); await lay.call("layerling_delete_objects", { ids: [k] }); await select([]); await cap("Delete the stand-ins", 1200); await reframe(0.6);
  await finish();
};
S["THE DESK TRAY"] = async () => {
  await reset(); const b = await mk({ kind: "box", width: 220, depth: 175, height: 60, color: TEAL }); await upd({ id: b, name: "Desk tray" }); await select([]); await view("front-right-top", 0.5, NARROW);
  await start("THE DESK TRAY");
  await say("Pens, sticky notes"); await select([b]); await press(ribbon("Hollow"), "Hollow", 100); await extras(false); await dividersOn(false);
  await say("The box is two hundred and twenty"); await cap("220 × 175 × 60 mm", 1800);
  await say("By hand again"); await press(tid("shell-dividers-manual"), "By hand", 100); await tid("shell-walls-clear").click(); await sleep(400);
  await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: 0, dy: TILT, ms: 1200 }); await reframe(0.6);
  const qwall = async (dir, at, s, e, slant) => { await tid(dir === "along" ? "shell-walls-add-along" : "shell-walls-add-across").click(); await sleep(400); await quiet(hfield(dir === "along" ? /Distance from the left/ : /Distance from the back/), at); await quiet(hfield(/^\s*Start/), s); await quiet(hfield(/^\s*End/), e); if (slant != null) await quiet(hfield(/^\s*Slant/), slant); };
  await say("A wall doesn't have to run straight"); await press(tid("shell-walls-add-along"), "Wall along", 100); await lab("From the left: 40 mm"); await quiet(hfield(/Distance from the left/), 40); await quiet(hfield(/^\s*Start/), 0); await quiet(hfield(/^\s*End/), 171); await lab(null);
  await say("or type a Slant"); await field(hfield(/^\s*Slant/), 15, "Slant: 15 mm", 200);
  await say("a small corner beside it"); await lab("Erasers: a small corner"); await qwall("along", 68.4, 0, 171); await qwall("across", 45, 43, 68.4); await lab(null);
  await say("Then Mirror left to right"); await press(tid("shell-walls-mirror-x"), "Mirror left ↔ right", 600);
  await say("a square for sticky notes"); await lab("Sticky notes: 78 mm square"); await qwall("across", 78.6, 68.4, 147.6); await lab(null);
  await say("about seventy-six millimeters"); await cap("3 × 3 in = 76 mm → 78 mm square", 2000);
  await say("one small compartment in front"); await addWall("across", { at: 125, start: 68.4, end: 147.6 }, { show: false });
  await say("with a scoop"); { // the hand on the front-middle compartment: of the middle-column hands, the lowest on screen
    const c = page.locator("[data-testid=shell-walls-overlay-scoop]"); const n = await c.count(); const bbs = []; for (let i = 0; i < n; i++) bbs.push(await c.nth(i).boundingBox());
    const xs = bbs.filter(Boolean).map((b) => b.x).sort((a, b) => a - b); const mid = (xs[0] + xs.at(-1)) / 2;
    let best = 0, score = -1e9; bbs.forEach((b, i) => { if (!b) return; const s = b.y - 2 * Math.abs(b.x - mid); if (s > score) { score = s; best = i; } });
    await press(c.nth(best), "Paper clips: scoop at the front", 900); }
  await say("No lid on this one"); await applyHollow(); await select([]); await reframe(0.6);
  await finish();
};
S["BEFORE YOU PRINT"] = async () => {
  await reset(); const h = await buildToy({ lid: false }); await select([]); await view("front-right-top", 0.5, NARROW);
  await start("BEFORE YOU PRINT");
  await say("First, divider thickness"); await openHollow(h); await extras(false); await point(hfield(/Divider thickness/), "1.2 mm: light storage", 1400);
  await say("try thicker"); await field(hfield(/Divider thickness/), 3, "Up to 3 mm", 600);
  await say("Second, play"); await cap("Size + a little play", 2200);
  await say("Every size in this video"); await applyHollow(false); const h2 = await last(); await select([]);
  await say("print one small box"); await openLid(h2);
  await say("pick the next looser fit"); await point(lbtn(/Normal/), "Normal: 0.2 mm a side", 1400);
  await say("loose is point three"); await point(lbtn(/Loose/), "Loose: 0.3 mm", 1300);
  await say("My lid video"); await cap("Lid fit test: in the lid video", 2200);
  await say("That one's linked"); await cap("Links in the description", 2200);
  await finish();
};
S["OUTRO"] = async () => {
  await show(buildCard);
  await start("OUTRO"); await cursor(false);
  // a caption after each cut also makes the screencast send a fresh frame (a still page sends none)
  await say("five organizers"); await lab("FIVE ORGANIZERS");
  await say("Even grid when"); rec.pause(); await show(toyOpen); rec.resume(); await lab("EVEN GRID");
  await say("By hand for exact"); rec.pause(); await show(buildDesk, "front-right-top", 0.62); rec.resume(); await lab("BY HAND");
  await say("shaped pockets"); rec.pause(); await show(buildUSB); rec.resume(); await lab("SHAPED POCKETS");
  await say("a lid for each compartment"); rec.pause(); await show(buildBattery); rec.resume(); await lab("A LID FOR EACH COMPARTMENT");
  await say("What would you sort first"); await lab(null);
  await cursor(true); await finish();
};

const order = sj.sections.map(([n]) => n);
const want = process.argv.slice(2);
for (const n of (want.length ? want : order)) { if (!S[n]) { console.log("no scene", n); continue; } try { await S[n](); } catch (e) { console.log("SCENE FAILED", n, e.message.split("\n")[0]); await page.screenshot({ path: path.join(SHOTS, "failed-" + fsafe(n) + ".png") }).catch(() => {}); try { await rec?.stop(path.join(SHOTS, "failed.mp4")); } catch {} } }
await browser.close(); lay.close();
