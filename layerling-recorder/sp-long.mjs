// Footage for "One Tool, Four Jobs: The Layerling Split Tool" (Layerling v1.207, Long 16:9). Built on sh-long.mjs.
// One clip per voice section. Usage (from layerling-recorder/): node sp-long.mjs [SCENE ...]
// Clips -> video-scripts/split-deep-dive/footage/<SCENE>.mp4 (+ .marks.json)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/split-deep-dive";
const MODELS = path.join(PROJ, "models");
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sp";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const VB = "split-deep-dive-voiceover";
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, VB + ".sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });
const SEC0 = {}; sj.sections.forEach(([n, s]) => { SEC0[n] = s; });
const PAUSES = JSON.parse(fs.readFileSync(path.join(PROJ, VB + "-held.sections.json"), "utf8")).pauses ?? [];
const inner = (s0, t) => PAUSES.filter(([at]) => at > s0 + 0.01 && at <= s0 + t + 1e-6).reduce((a, [, p]) => a + p, 0);

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, screen: { width: 3000, height: 3000 } });
const call = (n, a = {}) => lay.call(n, a);
const objs = async () => (await call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const idOf = (r) => r?.id ?? r?.object?.id;
const upd = (a) => call("layerling_update_object", a);
const fc = (fn, arg) => page.evaluate(fn, arg);
await page.addStyleTag({ content: `.transform-overlay{display:none!important}` });
await page.evaluate(() => setInterval(() => { for (const e of document.querySelectorAll("div,span,p,button")) { const t = (e.textContent || "").trim(); if (e.children.length < 4 && t.length < 90 && (/^MCP /.test(t) || /^Update available/.test(t) || /updated by MCP/.test(t))) { (e.closest("[role=status]") || e).style.visibility = "hidden"; } } }, 150));
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const select = async (ids) => { await call("layerling_select_objects", { ids }); await sleep(400); };

// ---------- ui ----------
const ribbon = (name) => page.locator(`button[title^="${name}"], button[aria-label^="${name}"]`).filter({ visible: true }).first();
const SP = ".split-panel";
const fset = (re) => page.locator(`${SP} fieldset`).filter({ has: page.locator("legend", { hasText: re }) }).filter({ visible: true }).first();
const fbtn = (legend, re) => fset(legend).locator("button").filter({ hasText: re }).first();
const modeBtn = (name) => fbtn(/^\s*Mode\s*$/, new RegExp(`^\\s*${name}\\s*$`));
const axisBtn = (a) => fbtn(/Plane orientation/, new RegExp(`^\\s*${a}\\s*$`));
const conBtn = (name) => fbtn(/^\s*Connectors\s*$/, new RegExp(`^\\s*${name}\\s*$`));
const fillBtn = (name) => page.locator(`${SP} .split-stretch-fill button`).filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) }).first();
const sbtn = (re) => page.locator(`${SP} button`).filter({ hasText: re }).filter({ visible: true }).first();
const sfield = (re) => page.locator(`${SP} label`).filter({ hasText: re }).filter({ visible: true }).locator("input:not([type=range]):not([type=checkbox])").first();
const posField = () => page.getByRole("textbox", { name: "Split plane position", exact: true }).first();
const rotField = (ax) => page.getByRole("textbox", { name: `Split plane rotation around ${ax} axis` }).first();
const applyBtn = () => page.locator(`${SP} .split-panel-footer button`).filter({ hasText: /Split model|Stretch|Replace|Split by colour/ }).last();
async function press(loc, label, after = 500) { await clickOn(page, loc, { label, after, hold: label ? 450 : 200 }); }
async function point(loc, label, hold = 1100) { await loc.scrollIntoViewIfNeeded().catch(() => {}); await pointAt(page, loc, { label, hold }); }
async function field(loc, value, label, after = 400) { await typeInto(page, loc, String(value), { label, after: Math.min(after, 400), delay: 50, hold: 250 }); }
async function quiet(loc, value) { await loc.scrollIntoViewIfNeeded(); await loc.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(String(value)); await page.keyboard.press("Enter"); await sleep(250); }
async function closePanels() { for (const n of ["Cancel split", "Close lid", "Cancel hollowing"]) { const b = page.getByRole("button", { name: n }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); } await sleep(300); }
const pw = async (ms) => { rec?.pause(); await sleep(ms); rec?.resume(); };
async function openSplit(ids, show = true) { await select(ids); if (show) await press(ribbon("Split"), "Split & shape → Split", 150); else await ribbon("Split").click(); await pw(900); }
async function mode(name, show = true) { const b = modeBtn(name); if ((await b.getAttribute("aria-pressed")) === "true" && !show) return; if (show) await press(b, name, 300); else { await b.click(); } await pw(600); }
async function apply(show = true, wait = 2500) { const b = applyBtn(); if (show) await press(b, null, 100); else await b.click(); rec?.pause(); for (let i = 0; i < 120; i++) { await sleep(250); if (!(await page.locator(SP).filter({ visible: true }).count())) break; } await sleep(wait / 4); await select([]); rec?.resume(); }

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
  console.log(`CLIP ${cur.padEnd(40)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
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
const boxOf = async (RX0, RY0, RX1, RY1) => { const f = path.join(SHOTS, "_frame.png"); await page.screenshot({ path: f }); return JSON.parse(execFileSync("python", ["objbox.py", f, RX0, RY0, RX1, RY1].map(String)).toString().trim() || "null"); };
async function frameObj({ fill = 0.55, ms = 1500, region = [80, 1500] } = {}) {
  const [RX0, RX1] = region, RY0 = 140, RY1 = H - 70; const cx = (RX0 + RX1) / 2, cy = (RY0 + RY1) / 2;
  const bx = () => boxOf(RX0, RY0, RX1, RY1);
  const touches = (b) => b[0] <= RX0 + 6 || b[1] <= RY0 + 6 || b[2] >= RX1 - 6 || b[3] >= RY1 - 6;
  const pan = async (ax, ay, bx2, by, steps) => { await page.mouse.move(ax, ay); await page.mouse.down({ button: "middle" }); await page.mouse.move(bx2, by, { steps }); await page.mouse.up({ button: "middle" }); await sleep(200); };
  let b = await bx();
  for (let k = 0; k < 8 && b && touches(b); k++) { await zoomAt(page, cx, cy, { ticks: -6, ms: 350, cursor: false }); await sleep(100); b = await bx(); }
  if (!b) return console.log("  frameObj: no model");
  { const mx = (b[0] + b[2]) / 2, my = (b[1] + b[3]) / 2; if (Math.hypot(mx - cx, my - cy) > 12) { await pan(mx, my, cx, cy, Math.round(ms / 25)); b = await bx(); } }
  if (!b) return;
  const size = (q) => Math.max((q[2] - q[0]) / (RX1 - RX0), (q[3] - q[1]) / (RY1 - RY0));
  for (let round = 0; round < 5; round++) {
    const s0 = size(b); if (Math.abs(Math.log(s0 / fill)) < 0.08) break;
    const dir = s0 > fill ? -1 : 1;
    await zoomAt(page, cx, cy, { ticks: dir * 2, ms: 80, cursor: false }); await sleep(150); const b2 = await bx(); if (!b2) return;
    const per = Math.log(size(b2) / s0) / 2; if (!isFinite(per) || Math.abs(per) < 0.003) break;
    const n = Math.round(Math.log(fill / size(b2)) / per);
    if (n > 0) await zoomAt(page, cx, cy, { ticks: dir * Math.min(n, 60), ms: round === 0 ? ms : 250, cursor: false });
    await sleep(200); b = await bx(); if (!b) return;
    const mx = (b[0] + b[2]) / 2, my = (b[1] + b[3]) / 2;
    if (Math.hypot(mx - cx, my - cy) > 20) { await pan(mx, my, cx, cy, 8); b = await bx(); if (!b) return; }
  }
  await sleep(250);
}
const NARROW = [80, 1500], WIDE = [80, W - 80];
const TILT = Number(process.env.TILT ?? 120);
async function view(face = "front-right-top", fill = 0.55, region = NARROW, ms = 300) { await call("layerling_capture_image", { face }); await sleep(500); await frameObj({ fill, ms, region }); }
async function reframe(fill = 0.6, region = NARROW) { rec?.pause(); await frameObj({ fill, ms: 200, region }); rec?.resume(); }
async function turnTo(face, fill = 0.6, region = NARROW) { rec?.pause(); await select([]); await view(face, fill, region); rec?.resume(); }
async function tiltUp(ms = 1300) { await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: 0, dy: TILT, ms }); }

// ---------- builds (by MCP, before or between takes) ----------
async function reset() {
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(100); }
  await closePanels();
  try { await call("layerling_close_group", {}); } catch {}
  const o = await objs(); if (o.length) await call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); await cursor(true); await sleep(300);
}
const COL = { pen: "#2f8fdd", lid: "#e0a030", sign: "#3a7d44", two: "#d94f8a", box: "#c8423a", jar: "#e6b422", grip: "#17a589", die: "#c0392b" };
async function importStl(file, color) { await call("layerling_import_file", { fileName: path.basename(file), base64: fs.readFileSync(path.join(MODELS, file)).toString("base64"), color, timeoutMs: 90000 }); return last(); }
const B = {
  async pen() { const id = idOf(await call("layerling_create_shape", { kind: "cylinder", width: 80, depth: 80, height: 120, color: COL.pen })); await call("layerling_hollow_object", { id, thickness: 2.4 }); return last(); },
  async penDone() { const id = await B.pen(); await call("layerling_split_objects", { ids: [id], axis: "z", rotationY: 30 }); const top = (await objs()).find((o) => /\(Z\+\)/.test(o.name)); if (top) await call("layerling_delete_objects", { ids: [top.id] }); return last(); },
  async lidBox() { const id = idOf(await call("layerling_create_shape", { kind: "box", width: 120, depth: 80, height: 60, color: COL.lid })); await call("layerling_hollow_object", { id, thickness: 3, openings: "none" }); return last(); },
  async sign() {
    const b = idOf(await call("layerling_create_shape", { kind: "box", width: 600, depth: 120, height: 12, color: COL.sign }));
    const t = idOf(await call("layerling_create_shape", { kind: "text", text: "WELCOME", width: 520, depth: 80, height: 2, elevation: 12, color: "#ffffff" }));
    const g = await call("layerling_group_objects", { ids: [b, t] }); return idOf(g) ?? last();
  },
  async spread(gap, axis = "x") { const o = await objs(); const c = o.reduce((a, q) => a + q.position[axis], 0) / o.length; for (const q of o) { const d = q.position[axis] - c; if (Math.abs(d) > 1) await upd({ id: q.id, [axis]: q.position[axis] + Math.sign(d) * gap }); } },
  async signDone() { const g = await B.sign(); await call("layerling_split_objects", { ids: [g], axis: "x", pieces: 3, connectors: "teeth", timeoutMs: 90000 }); await B.spread(25); },
  async two() { return idOf(await call("layerling_create_shape", { kind: "text", text: "2", width: 280, depth: 400, height: 30, textStretch: true, color: COL.two })); },
  async twoDone() { const id = await B.two(); await call("layerling_split_objects", { ids: [id], fitPrinter: true, bedWidth: 256, bedDepth: 256, bedHeight: 256, connectors: "dowels", timeoutMs: 120000 }); await B.spread(20, "x"); await B.spread(20, "z"); },
  async box() { return importStl("box-with-compartments_Wiciu121_MW782239.stl", COL.box); },
  async jar(withCap = true) { const j = await importStl("storage-jar_WebLabor_MW2163353.stl", COL.jar); await upd({ id: j, x: 0, z: 0 }); if (withCap) { const c = await importStl("storage-jar-cap_WebLabor_MW2163353.stl", COL.jar); await upd({ id: c, x: 100, z: 0 }); } return j; },
  async jarDone() { const j = await B.jar(); await call("layerling_split_objects", { ids: [j], axis: "z", position: 30, stretch: 40, timeoutMs: 60000 }); return j; },
  // The grip as ONE mesh (exported from gripParts below): Replace on a group only changes the part the plane crosses.
  async grip() { const id = await importStl("grip-layerling.stl", COL.grip); await upd({ id, x: 0, z: 0 }); return id; },
  async gripParts() {
    const r = idOf(await call("layerling_create_shape", { kind: "cylinder", width: 40, depth: 40, height: 15, color: COL.grip }));
    const k = idOf(await call("layerling_create_shape", { kind: "knurl", width: 40, depth: 40, height: 80, elevation: 15, color: COL.grip, settings: { knurlPattern: "diamond", knurlDepth: 1.2, knurlCount: 20, knurlChamfer: 0 } }));
    const g = await call("layerling_group_objects", { ids: [r, k] }); return idOf(g) ?? last();
  },
  async die() {
    const id = idOf(await call("layerling_create_shape", { kind: "roundedBox", width: 50, depth: 50, height: 50, color: COL.die }));
    const Wt = "#ffffff", d = 9, s = 13, P = [];
    const face = (n, c0, u, v, pts) => pts.forEach(([a, b]) => P.push({ mode: "circle", color: Wt, diameter: d, normal: n, point: [c0[0] + u[0] * a + v[0] * b, c0[1] + u[1] * a + v[1] * b, c0[2] + u[2] * a + v[2] * b] }));
    const four = [[-s, -s], [s, s], [-s, s], [s, -s]];
    face([0, 1, 0], [0, 50, 0], [1, 0, 0], [0, 0, 1], [[0, 0]]); face([0, -1, 0], [0, 0, 0], [1, 0, 0], [0, 0, 1], [...four, [-s, 0], [s, 0]]);
    face([0, 0, 1], [0, 25, 25], [1, 0, 0], [0, 1, 0], [[-s, -s], [s, s]]); face([0, 0, -1], [0, 25, -25], [1, 0, 0], [0, 1, 0], [...four, [0, 0]]);
    face([1, 0, 0], [25, 25, 0], [0, 0, 1], [0, 1, 0], [[-s, -s], [0, 0], [s, s]]); face([-1, 0, 0], [-25, 25, 0], [0, 0, 1], [0, 1, 0], four);
    await call("layerling_paint", { id, strokes: P, timeoutMs: 60000 }); return id;
  },
  async dieDone() { const id = await B.die(); await call("layerling_split_objects", { ids: [id], byColor: true, timeoutMs: 120000 }); const w = (await objs()).find((o) => o.color?.toLowerCase() === "#ffffff"); if (w) await upd({ id: w.id, elevation: 45 }); },
};
async function show(fn, { face = "front-right-top", fill = 0.7, region = NARROW, tilt = true } = {}) { await reset(); const r = await fn(); await select([]); await call("layerling_capture_image", { face }); await sleep(400); if (tilt) await tiltUp(300); await frameObj({ fill, ms: 200, region }); return r; }
const byName = async (re) => (await objs()).find((o) => re.test(o.name));

// ---------- scenes ----------
const S = {};
S["HOOK"] = async () => {
  await show(B.die, { fill: 0.5 });
  await start("HOOK"); await cursor(false);
  await say("A split tool sounds like"); await lab("ONE TOOL");
  await say("In Layerling, a free CAD"); await lab("Layerling: free, in your browser · layerling.com");
  await say("the Split button has four jobs"); await lab("FOUR JOBS");
  await say("It cuts a part in two"); rec.pause(); await show(B.penDone, { fill: 0.55 }); rec.resume(); await lab("SPLIT IN TWO");
  await say("It chops a model"); rec.pause(); await show(B.twoDone, { face: "top", fill: 0.75, tilt: false, region: WIDE }); rec.resume(); await lab("FIT PRINTER");
  await say("It makes a part longer"); rec.pause(); await show(B.jarDone, { face: "front", fill: 0.6, tilt: false, region: WIDE }); rec.resume(); await lab("STRETCH");
  await say("And it splits a painted model"); rec.pause(); await show(B.dieDone, { fill: 0.6 }); rec.resume(); await lab("BY COLOUR");
  await say("I'll show you all four"); await lab(null);
  await cursor(true); await finish();
};
S["WHERE IT LIVES"] = async () => {
  const p = await show(B.pen, { fill: 0.5 });
  await start("WHERE IT LIVES");
  await say("Split is in the toolbar"); await point(ribbon("Split"), "Split & shape → Split", 1400);
  await say("Select one or more parts"); await openSplit([p]);
  await say("a see-through plane"); await cap("The cut plane", 1600);
  await say("A white line marks"); await cap("White line: where the cut meets the part", 2200);
  await say("Nothing changes until you apply"); await cap("Nothing changes until you apply", 2400);
  await say("under Mode"); for (const m of ["Split in two", "Stretch", "Fit printer", "By colour"]) await point(modeBtn(m), m, 700);
  await say("Your slicer can cut too"); await cap("Slicer: one cut at a time", 2000);
  await say("Layerling adds many cuts"); await cap("Many cuts · fit the plate · stretch · by color", 2600);
  await say("One thing to know first"); await lab("SPLIT PARTS = MESHES · FINISH SIZES + TEXT FIRST");
  await say("If you forget, Undo"); await lab("Undo brings it back");
  await say("I covered dowels"); await lab("Dowels · dovetails · lips · magnets: joining parts video, linked below");
  await say("Today you'll see a lip"); await lab("Today: Lip + Teeth"); await sleep(1800); await lab(null); await closePanels();
  await finish();
};
S["SPLIT IN TWO: THE ANGLED PEN HOLDER"] = async () => {
  const p = await show(B.pen, { fill: 0.5 });
  await start("SPLIT IN TWO: THE ANGLED PEN HOLDER");
  await say("This is a cylinder"); await lab("Ø 80 × 120 mm · hollow · open top");
  await say("I want a pen holder"); await lab(null); await openSplit([p]);
  await say("Plane orientation has three choices"); await point(axisBtn("X"), "X: left-right", 900);
  await say("Y between front and back"); await point(axisBtn("Y"), "Y: front-back", 900);
  await say("Z makes a level cut"); await point(axisBtn("Z"), "Z: level", 600);
  await say("I pick Z"); await press(axisBtn("Z"), "Z", 400);
  await say("The plane starts in the middle"); await point(page.getByRole("slider", { name: "Split plane position slider" }).first(), "Drag the slider", 900);
  await say("type a number"); await point(posField(), "Type a number", 900);
  await say("grab the arrow"); await cap("Or pull the arrow on the plane", 1600);
  await say("The arrow keys nudge"); await cap("Arrow keys: nudge it", 1500);
  await say("two rotation sliders"); { const r = (await rotField("Y").count()) ? rotField("Y") : page.locator('input[aria-label^="Split plane rotation around"]').first(); await field(r, 30, "30° FROM LEVEL", 300); }
  await say("and the cut runs at a slant"); await reframe(0.55); await lab("30° FROM LEVEL");
  await say("press T for See-through"); await lab(null); await page.keyboard.press("t"); await cap("T: See-through", 1600);
  await say("It only changes the view"); await page.keyboard.press("t"); await cap("View only: the model doesn't change", 1600);
  await say("Then Split model"); await apply(true);
  await say("Each part the plane crosses"); await cap("Cylinder (Z+) · Cylinder (Z-)", 2400);
  await say("I delete the top"); { const t = await byName(/\(Z\+\)/); if (t) { await call("layerling_delete_objects", { ids: [t.id] }); } await sleep(400); await reframe(0.55); } await lab("My pen holder");
  await say("Its flat bottom"); await lab("Flat bottom: already on the plate");
  await say("Lay flat on face"); await lab("Lay flat on face: turns a loose piece onto a face"); await sleep(2200); await lab(null);
  await finish();
};
async function clickTopFace() {
  const b = await boxOf(80, 140, 1500, H - 70); if (!b) return false;
  await clickAt(page, (b[0] + b[2]) / 2, b[1] + (b[3] - b[1]) * 0.2, { label: "Click the top", after: 500 }); return true;
}
S["PICK FACE: A LID FROM ANY BOX"] = async () => {
  await show(B.penDone, { fill: 0.55 }); await cursor(false);
  await start("PICK FACE: A LID FROM ANY BOX");
  await say("That's the first job done"); await lab("1 OF 4");
  await say("give the video a like"); await lab(null);
  await say("Next, a trick"); rec.pause(); const bx = await show(B.lidBox, { fill: 0.5 }); rec.resume(); await cursor(true); await lab("120 × 80 × 60 mm · closed · 3 mm walls");
  await say("I want to cut a lid off"); await lab("Lid: 15 mm tall"); await openSplit([bx], true);
  await say("Click Pick face"); await lab(null); await press(sbtn(/Pick face/), "Pick face", 400);
  await say("then click the top of the box"); await clickTopFace();
  await say("A blue plane under the pointer"); { const v = await posField().inputValue().catch(() => "?"); console.log("  pick face -> position", v); } await cap("The plane jumps onto the face", 1800);
  await say("Now a new field shows up"); { const ff = page.getByRole("textbox", { name: "Distance of the split plane from the picked face" }).first(); if (await ff.count()) { await point(ff, "From face", 1400); await say("I type minus fifteen"); await field(ff, -15, "From face: -15", 300); } else { console.log("  NO From face field"); await say("I type minus fifteen"); await field(posField(), 45, "45 mm", 300); } }
  await say("The plane drops"); await cap("-15 = 15 mm BELOW THE FACE", 2200);
  await say("under Connectors I pick Lip"); await press(conBtn("Lip"), "Connectors: Lip", 400);
  await say("A ring stands up"); await cap("A ring on one half, a recess in the other", 2400);
  await say("Split model, and the box"); await apply(true);
  { rec.pause(); const top = await byName(/\(Z\+\)/); if (top) await upd({ id: top.id, elevation: 85 }); await select([]); await sleep(400); await call("layerling_capture_image", { face: "front" }); await sleep(400); await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: W * 0.04, dy: TILT * 0.35, ms: 300 }); await frameObj({ fill: 0.6, ms: 200 }); rec.resume(); } await cap("The lip stands up · the lid pushes on", 2200);
  await say("Pick face works on a sloped face"); await cap("Works on a sloped face too: no angles to work out", 2600);
  await finish();
};
S["PIECES AND TEETH: THE LONG SIGN"] = async () => {
  const g = await show(B.sign, { fill: 0.85, region: WIDE });
  await start("PIECES AND TEETH: THE LONG SIGN");
  await say("This sign is six hundred"); await lab("600 mm long · the plate is 256 mm");
  await say("It won't fit this printer"); await lab(null); await openSplit([g]);
  await say("I choose X"); await press(axisBtn("X"), "X", 300); await point(page.locator('input[aria-label^="Split plane rotation around"]').first(), "Rotations: 0", 600);
  await say("then set Pieces to three"); await field(sfield(/^\s*Pieces/), 3, "Pieces: 3", 400);
  await say("Two planes appear"); await cap("CUTS 200 mm APART", 2200);
  await say("The cuts are evenly spaced"); await cap("Even by length, not by weight", 2400);
  await say("You can go up to ten pieces"); await cap("UP TO 10 · ONE UNDO", 2200);
  await say("The pieces are numbered"); await cap("(1/3) · (2/3) · (3/3)", 2200);
  await say("I'll use the new connector, Teeth"); await press(conBtn("Teeth"), "Connectors: Teeth", 400);
  await say("It turns each seam"); await cap("Teeth through the whole thickness", 2200);
  await say("The pieces mesh together"); await cap("Print flat · no supports", 1800);
  await say("Tooth shape gives you"); { const s = page.locator(`${SP} select[aria-label="Tooth shape"]`).first(); await point(s, "Triangle (sawtooth) · Square (finger joint)", 1400); await say("I pick Triangle"); await s.selectOption("triangle").catch(() => {}); await lab("Triangle"); }
  await say("Tooth depth sets"); await lab(null); await field(sfield(/Tooth depth/), 8, "Tooth depth: 8 mm", 400);
  await say("A white wave on the plane"); await cap("White wave: where the teeth go", 2000);
  await say("Teeth don't lock on their own"); await apply(true, 4000); { rec.pause(); await B.spread(25); await select([]); await view("top", 0.85, WIDE); rec.resume(); } await cap("Glue the seams", 1800);
  await say("they line the pieces up"); await cap("Lined up along the whole seam · more glue surface", 2600);
  await say("The teeth add a few millimeters"); await cap("+ a few mm per piece", 1800);
  await say("With plugs and lips"); { rec.pause(); const g2 = await show(B.sign, { fill: 0.85, region: WIDE }); await openSplit([g2], false); await axisBtn("X").click(); await sleep(400); rec.resume(); await press(conBtn("Plugs"), "Connectors: Plugs", 600); }
  await say("Swap sides turns the plane around"); await press(sbtn(/Swap sides/), "Swap sides", 1200); await cap("The halves trade jobs, the cut stays", 1800);
  await say("A dovetail can swap by itself"); await cap("Dovetail: check the preview", 1800);
  await say("And with dowels"); await press(conBtn("Dowels"), "Connectors: Dowels", 500);
  await say("Place by hand lets you click"); await point(sbtn(/Place by hand/), "Place by hand", 1800); await closePanels();
  await finish();
};
S["FIT PRINTER: THE GIANT BIRTHDAY NUMBER"] = async () => {
  await show(B.signDone, { face: "top", fill: 0.85, region: WIDE, tilt: false });
  await start("FIT PRINTER: THE GIANT BIRTHDAY NUMBER");
  await say("Even pieces are fine"); await lab("Long and flat: even pieces");
  await say("A part that's too big in two directions"); await lab("Too big two ways: a grid");
  await say("This is a birthday number two"); rec.pause(); const t = await show(B.two, { face: "top", fill: 0.75, region: WIDE, tilt: false }); rec.resume(); await lab("280 × 400 mm");
  await say("It's way too big"); await lab("Plate: 256 × 256 mm");
  await say("Switch the mode to Fit printer"); await lab(null); await openSplit([t]); await mode("Fit printer");
  await say("It takes the plate size"); await point(sfield(/Plate width/), "Plate width", 800); await point(sfield(/Plate depth/), "Plate depth", 600); await point(sfield(/Build height/), "Build height", 600);
  await say("an even grid of cuts"); await cap("X, Y and Z at once · as few pieces as it can", 2400);
  await say("Each piece keeps a margin"); await point(sfield(/Margin to the edge/), "Margin to the edge: 5 mm", 1600);
  await say("With no printer in the settings"); await point(page.locator(`${SP} .split-fit-control p.split-panel-help`).first(), "No printer chosen: the workplane", 1800);
  await say("you can type your own plate size"); await cap("Type your own, for this cut only", 1800);
  await say("Before you cut, the panel shows the plan"); { const pl = page.locator(`${SP} .split-fit-summary`).first(); console.log("  PLAN:", (await pl.textContent().catch(() => "?"))?.trim()); await point(pl, "The plan", 2400); }
  await say("On a plate that's longer"); await cap("Long plate: it tries the part turned 90°", 2200);
  await say("This plate is square"); await cap("Square plate: turning won't help", 1800);
  await say("I add dowels"); await press(conBtn("Dowels"), "Connectors: Dowels", 500);
  await say("A peg or tongue that sticks out"); await cap("Pegs count toward the size", 1800);
  await say("so none gets cut in half"); await cap("Connectors stay clear of the other cuts", 1800);
  await say("Split model, and every piece"); await apply(true, 4000); { rec.pause(); await B.spread(20, "x"); await B.spread(20, "z"); await select([]); await view("top", 0.8, WIDE); rec.resume(); }
  await say("The status bar tells you"); await cap("4 pieces · all fit the plate", 2200);
  await say("One limit to know"); await cap("Dovetail · lip · teeth: one direction only", 2400);
  await say("For a grid like this"); await lab("GRID CUTS: DOWELS · PLUGS · MAGNETS"); await sleep(2200); await lab(null);
  await finish();
};
S["STRETCH: MAKE A DOWNLOAD BIGGER"] = async () => {
  const bx = await show(B.box, { face: "front-right-top", fill: 0.55 });
  await start("STRETCH: MAKE A DOWNLOAD BIGGER");
  await say("Next is Stretch"); await lab("STRETCH");
  await say("It's for models you downloaded"); await lab("STL, NO CAD FILE");
  await say("I've got two from MakerWorld"); await lab("BOX WITH COMPARTMENTS BY WICIU121 · MAKERWORLD");
  await say("Say one column is too short"); await lab("One column: too short");
  await say("Switch to Stretch"); await lab(null); await openSplit([bx]); await mode("Stretch");
  await say("put the plane through that column"); await press(axisBtn("X"), "Through the middle column", 600);
  await say("I type forty"); await field(sfield(/Longer by/), 40, "Longer by: 40 mm", 400);
  await say("A dashed outline shows"); await cap("Dashed outline: where the end lands", 2000);
  await say("the stretched box appears"); await cap("Preview: see-through over the old one", 2000);
  await say("Click Stretch"); await apply(true, 3000); { rec.pause(); await view("top", 0.6); rec.resume(); }
  await say("the other compartments keep"); await cap("That column +40 mm · the others unchanged", 2400);
  await say("Flip direction turns the arrow"); { rec.pause(); await turnTo("front-right-top", 0.55); await openSplit([bx], false); await mode("Stretch", false); await axisBtn("X").click(); await sleep(400); await quiet(sfield(/Longer by/), 40); rec.resume(); await press(sbtn(/Flip direction/), "Flip direction", 1400); }
  await say("A minus number takes a slice out"); await field(sfield(/Longer by/), -20, "Longer by: -20 mm", 600);
  await say("keep that slice clear"); await cap("Keep the slice clear of dividers and corners", 2200); await closePanels();
  await say("Now a round one"); rec.pause(); const j = await show(() => B.jar(true), { face: "front", fill: 0.6, tilt: false }); rec.resume(); await lab("STORAGE JAR BY WEBLABOR · MAKERWORLD");
  await say("I want it taller"); await lab("Ø 80 × 60 mm");
  await say("I pick Z"); await lab(null); await openSplit([j]); await mode("Stretch", false); await press(axisBtn("Z"), "Z: level", 300);
  await say("put it halfway up"); await field(posField(), 30, "30 mm: the straight wall", 300);
  await say("Longer by forty"); await field(sfield(/Longer by/), 40, "Longer by: 40 mm", 300); await apply(true, 3000); await reframe(0.6);
  await say("The jar is now a hundred tall"); await lab("60 → 100 mm");
  await say("the thread at the top"); await lab("Thread unchanged: the same cap fits");
  await say("That's the rule for round parts"); await lab("Straight wall: OK · Curve: the shape changes");
  await say("Stretch needs a closed mesh"); await lab("CLOSED MESH NEEDED");
  await say("The last one is a grip"); rec.pause(); const gp = await show(B.grip, { face: "front", fill: 0.5, tilt: false }); rec.resume(); await lab("Smooth ring + diamond knurl");
  await say("Stretched with the normal fill"); await lab(null); await openSplit([gp]); await mode("Stretch", false); await axisBtn("Z").click(); await sleep(300);
  rec.pause(); await quiet(posField(), 50); await quiet(sfield(/Longer by/), 30); await sleep(1500); rec.resume(); await cap("Cut: diamonds turn into stripes", 2200);
  await say("I pick Pattern"); await press(fillBtn("Pattern"), "Fill with: Pattern", 500); await pw(3000);
  await say("Put the plane inside the pattern"); await cap("At least one full row behind the plane", 2200);
  await say("Layerling finds how far apart"); await cap("Spacing found · whole rows laid in", 2000);
  await say("Each copy gets drawn out"); await apply(true, 3000); await reframe(0.55); await lab("Pattern: +30 mm of diamonds"); await sleep(2200);
  await say("And Replace does something else"); await lab(null); { rec.pause(); const g2 = await show(B.grip, { face: "front", fill: 0.5, tilt: false }); await openSplit([g2], false); await mode("Stretch", false); await axisBtn("Z").click(); await sleep(300); rec.resume();
    await say("Put the plane on the smooth ring"); await field(posField(), 8, "On the smooth ring", 300);
    await say("set Replace over"); await press(fillBtn("Replace"), "Fill with: Replace", 300); await field(sfield(/Replace over/), 30, "Replace over: 30 mm", 300);
    await say("and click Replace"); await apply(true, 3000); await reframe(0.55); }
  await say("The smooth ring now runs"); await lab("Smooth ring: 15 → 38 mm · same length"); await sleep(2400); await lab(null);
  await finish();
};
S["BY COLOUR: A DIE WITH PAINTED DOTS"] = async () => {
  const d = await show(B.die, { fill: 0.5 });
  await start("BY COLOUR: A DIE WITH PAINTED DOTS");
  await say("The last job is for anyone"); await lab("BY COLOUR: no color changer needed");
  await say("If the color is only on top"); await lab("Color only on top: change filament at a height");
  await say("I showed that in my name ornament"); await lab("Name ornament video, linked below");
  await say("But this die has dots"); await lab("Dots on all six sides"); await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: W * 0.12, ms: 2500 });
  await say("The die is one body"); await lab(null); await point(ribbon("Paint"), "Surface → Paint · Circle", 1800);
  await say("Now Split, mode By colour"); await openSplit([d]); await mode("By colour");
  await say("The panel lists the colors"); await point(page.locator(`${SP} .split-color-summary`).first(), "Colors found: 2", 1800);
  await say("The color with the most area"); await cap("Most area: stays the main part", 2200);
  await say("Each color goes in as deep"); await cap("Thin lines: 1-2 mm · bigger spots: deeper", 2400);
  await say("Leave Depth at zero"); await point(sfield(/Depth/), "Depth (0 = automatic)", 1600);
  await say("Click Split by colour"); await apply(true, 4000); { rec.pause(); const w = (await objs()).find((o) => o.color?.toLowerCase() === "#ffffff"); if (w) await upd({ id: w.id, elevation: 45 }); await select([]); await frameObj({ fill: 0.65, ms: 200 }); rec.resume(); }
  await say("sitting in matching pockets"); await cap("One white part · pockets in the die", 2200);
  await say("Print the die in one color"); await lab("Die: red · dots: white");
  await say("This is great if you don't have an AMS"); await lab("No AMS? Each color prints on its own");
  await say("Each color prints on its own"); await lab("No filament swaps · no purge waste");
  await say("so test one dot first"); await lab("Exact size: test one dot, sand if tight");
  await say("glue them in"); await lab("Then glue them in");
  await say("And if a piece is still too big"); await lab("Then cut pieces too large for the printer to fit"); await sleep(2400); await lab(null);
  await finish();
};
S["BEFORE YOU PRINT"] = async () => {
  await show(B.signDone, { face: "top", fill: 0.85, region: WIDE, tilt: false });
  await start("BEFORE YOU PRINT");
  await say("A few quick things"); await lab("BEFORE YOU PRINT");
  await say("Pick a print side"); await lab("1. A broad, flat face down");
  await say("Keep pegs and tongues off the bed"); await lab("Pegs and tongues off the bed");
  await say("For dowels, plugs and teeth"); { rec.pause(); await lab(null); const t = await show(B.sign, { fill: 0.85, region: WIDE }); await openSplit([t], false); await axisBtn("X").click(); await sleep(300); await conBtn("Dowels").click(); await sleep(600); rec.resume(); await point(sfield(/Clearance per side/), "Clearance per side: 0.2 mm", 2000); }
  await say("If you've done the fit test"); await cap("Fit test: in the every-lid video", 2000);
  await say("Printer play"); await cap("Printer play: your printer's own number", 2200); await closePanels();
  await say("And print one seam first"); await lab("TEST ONE SEAM FIRST");
  await say("It's a small print"); await sleep(2000); await lab(null);
  await finish();
};
S["OUTRO"] = async () => {
  await show(B.penDone, { fill: 0.55 });
  await start("OUTRO"); await cursor(false);
  await say("So that's the Split tool"); await lab("SPLIT IN TWO");
  await say("Fit printer, for models"); rec.pause(); await show(B.twoDone, { face: "top", fill: 0.75, tilt: false, region: WIDE }); rec.resume(); await lab("FIT PRINTER");
  await say("Stretch, to make a part longer"); rec.pause(); await show(B.jarDone, { face: "front", fill: 0.6, tilt: false, region: WIDE }); rec.resume(); await lab("STRETCH");
  await say("And By colour"); rec.pause(); await show(B.dieDone, { fill: 0.6 }); rec.resume(); await lab("BY COLOUR");
  await say("Which one will you try first"); await lab(null);
  await cursor(true); await finish();
};

const order = sj.sections.map(([n]) => n);
const want = process.argv.slice(2);
for (const n of (want.length ? want : order)) { if (!S[n]) { console.log("no scene", n); continue; } try { await S[n](); } catch (e) { console.log("SCENE FAILED", n, e.message.split("\n")[0]); await page.screenshot({ path: path.join(SHOTS, "failed-" + fsafe(n) + ".png") }).catch(() => {}); try { await rec?.stop(path.join(SHOTS, "failed.mp4")); } catch {} } }
await browser.close(); lay.close();
