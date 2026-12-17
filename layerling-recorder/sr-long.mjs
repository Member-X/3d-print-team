// Footage for "Letters That Don't Fall Out and Parts That Don't Tip Over" (Layerling v1.202, Long 16:9).
// One clip per voice section. Usage (from layerling-recorder/): node sr-long.mjs [SCENE ...]
// Clips -> video-scripts/layerling-stencil-bridges-support-rib/footage/<SCENE>.mp4 (+ .marks.json)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-stencil-bridges-support-rib";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sr";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const VB = "layerling-stencil-bridges-support-rib-voiceover";
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, VB + ".sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });
const SEC0 = {}; sj.sections.forEach(([n, s]) => { SEC0[n] = s; });
// pauses build_hold.py puts in the voice (raw time, seconds): the recorder waits through the ones inside a section, so the
// action there plays at normal speed; marks keep raw targets (gen_timeline adds the pauses again)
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
// hide the "Update available" pill and MCP toasts (the editor's own status line stays: the rib's messages show there)
await page.evaluate(() => setInterval(() => { for (const e of document.querySelectorAll("div,span,p,button")) { const t = (e.textContent || "").trim(); if (e.children.length < 4 && t.length < 90 && (/^MCP /.test(t) || /^Update available/.test(t) || /updated by MCP/.test(t))) { (e.closest("[role=status]") || e).style.visibility = "hidden"; } } }, 150));
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const select = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };

// ---------- ui ----------
const ribbon = (name) => page.locator(`button[title^="${name}"], button[aria-label^="${name}"]`).filter({ visible: true }).first();
const groupLabel = () => page.getByText(/^split & shape$/i).filter({ visible: true }).first();
const SP = ".stencil-bridge-panel", RP = ".support-rib-panel";
const pfield = (cls, labelText) => page.locator(`${cls} label`, { hasText: labelText }).filter({ visible: true }).locator("input").first();
const pbtn = (cls, re) => page.locator(`${cls} button`).filter({ hasText: re }).filter({ visible: true }).first();
const status = (cls) => page.locator(`${cls} .panel-target, ${cls} p, ${cls} div`).filter({ hasText: /would fall out|Nothing here|cannot be reached|replaced|Rib \d|Click the lower|does not|almost|would end inside/ }).last();
const panelText = async (cls) => (await page.locator(cls).first().innerText().catch(() => "")).replace(/\s+/g, " ");
async function press(loc, label, after = 1000) { await clickOn(page, loc, { label, after }); }
async function point(loc, label, hold = 1600) { await pointAt(page, loc, { label, hold }); }
async function field(cls, labelText, value, label) { await typeInto(page, pfield(cls, labelText), String(value), { label: label ?? `${labelText}: ${value}`, after: 900, delay: 110 }); }
async function quietField(cls, labelText, value) { const inp = pfield(cls, labelText); await inp.scrollIntoViewIfNeeded(); await inp.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(String(value)); await page.keyboard.press("Enter"); await sleep(600); }
async function closePanels() { for (const n of ["Close stencil bridges", "Close support rib", "Close print analysis"]) { const b = page.getByRole("button", { name: n }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); } await sleep(300); }
async function closeExport() { const b = page.locator("[role=dialog], .export-dialog, .export-panel").getByRole("button", { name: /close/i }).filter({ visible: true }); if (await b.count()) { await b.first().click(); } else { const x = page.getByRole("button", { name: /^close/i }).filter({ visible: true }); if (await x.count()) await x.first().click(); else await page.keyboard.press("Escape"); } await sleep(500); }
async function drop(id) { await select([id]); await ribbon("Drop to workplane").click(); await sleep(700); }

// ---------- recording + narration sync ----------
let rec = null, t0 = 0, cur = "", marks = [], after = 0;
const clk = () => (Date.now() - t0) / 1000 - (rec?.pausedSeconds?.() ?? 0);
const fsafe = (n) => n.replace(/[^A-Za-z0-9 ,.-]+/g, "_");
async function start(name) { cur = name; marks = []; after = 0; rec = await startRecording(page, path.join(OUT, "frames", fsafe(name))); t0 = Date.now(); await sleep(300); }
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
  after = hit; const target = Math.max(0, hit - lead); const wait = target + inner(s0, target); const now = clk();
  if (wait > now) await sleep((wait - now) * 1000); else if (now - wait > 0.4) console.log(`  LATE "${phrase}" by ${(now - wait).toFixed(1)}s`);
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
const NARROW = [80, 1500], WIDE = [80, W - 80];
async function view(face = "front-right-top", fill = 0.55, region = NARROW, ms = 300) { await lay.call("layerling_capture_image", { face }); await sleep(500); await frameObj({ fill, ms, region }); }
async function reframe(fill = 0.62, region = WIDE) { rec?.pause(); await frameObj({ fill, ms: 200, region }); rec?.resume(); }
async function turnTo(face, fill = 0.6, region = WIDE) { rec?.pause(); await view(face, fill, region); rec?.resume(); }
async function section(on, axis = "x", offset = 0) { await lay.call("layerling_set_section_view", on ? { enabled: true, axis, offset, cutFace: "fill", showPlane: false } : { enabled: false }); await sleep(500); }

// ---------- masters ----------
const BLUE = "#2f80c0", ORANGE = "#e8873a", ISL = "#f1c40f";
async function reset() {
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(100); }
  await closePanels();
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  await lay.call("layerling_show_overhangs", { enabled: false }).catch(() => {});
  try { await lay.call("layerling_close_group", {}); } catch {}
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); await cursor(true); await sleep(300);
}
const T = 1.2; // stencil thickness
async function plateParts(text = "BOOK", w = 110, engraved = false) {
  const p = await mk({ kind: "box", width: 130, depth: 50, height: T, color: BLUE });
  const t = await mk({ kind: "text", text, width: w, depth: 34 * w / 110, height: engraved ? 0.6 : T, elevation: engraved ? T - 0.6 : 0, hole: true, font: "Sans" });
  return [p, t];
}
async function stencil(text = "BOOK", w = 110, engraved = false) { const [p, t] = await plateParts(text, w, engraved); await lay.call("layerling_group_objects", { ids: [p, t] }); const g = await last(); await upd({ id: g, name: "Stencil" }); return g; }
/** One big O cut through a 50 mm plate, bridged with args. Its two bridges run front to back at x = 0, z = +-14.3. */
async function oStencil(args = {}) {
  const p = await mk({ kind: "box", width: 50, depth: 50, height: T, color: BLUE });
  const t = await mk({ kind: "text", text: "O", width: 30, depth: 36, height: T, hole: true, font: "Sans" });
  await lay.call("layerling_group_objects", { ids: [p, t] }); const g = await last(); await upd({ id: g, name: "Stencil" });
  await lay.call("layerling_stencil_bridges", { ids: [g], ...args }); return last();
}
/** Section through the O's bridges, camera framed close on the front one (helper box framed, then deleted). */
async function oSectionClose() {
  await section(true, "x", 0); await select([]);
  const h = await mk({ kind: "box", width: 14, depth: 14, height: 3, x: 0, z: 14.3 });
  await lay.call("layerling_capture_image", { face: "front-left-top" }); await sleep(400);
  await lay.call("layerling_saved_view", { frame: true, ids: [h] }); await lay.call("layerling_delete_objects", { ids: [h] }); await select([]); await sleep(500);
}
/** The B's bridges (BOOK, 110 wide, Sans): Layerling gives its two islands 4; top = highest, bot = lowest (slanted), mid = the
 *  straight one between the islands, extra = the second, slanted one between them. */
const BX = -45.0; // middle of the B's two islands
async function bBridges() {
  const k = (await objs()).filter((o) => /^Bridge/.test(o.name) && o.position.x < -35);
  const top = k.reduce((a, b) => (a.position.z > b.position.z ? a : b)), bot = k.reduce((a, b) => (a.position.z < b.position.z ? a : b));
  const off = (o) => Math.abs(((o.rotation?.y ?? 0) % 180) - 90) + (Math.abs(o.rotation?.x ?? 0) > 1 ? 1 : 0);
  const mids = k.filter((o) => o !== top && o !== bot).sort((a, b) => off(a) - off(b));
  return { top, bot, mid: mids[0], extra: mids.slice(1) };
}
/** user 2026-12-15: the B needs only 3 bridges (one per island + one joining them), lined up. Edits the group in place. */
async function fixB(g) {
  await lay.call("layerling_open_group", { id: g }); await sleep(400);
  const { top, bot, mid, extra } = await bBridges();
  await upd({ id: top.id, x: BX, width: 6.6 }); await upd({ id: mid.id, x: BX, width: 6.2 });
  await upd({ id: bot.id, x: BX, width: 6.8, rotation: 90, rotationX: 0, rotationZ: 0 });
  if (extra.length) await lay.call("layerling_delete_objects", { ids: extra.map((o) => o.id) });
  await lay.call("layerling_close_group", {}); await sleep(400); await select([]); return g;
}
async function bridged(args = {}, fix = true) { const g = await stencil(); await lay.call("layerling_stencil_bridges", { ids: [g], ...args }); const b = await last(); if (fix) await fixB(b); return last(); }
/** The plate with its loose middles as separate bodies, middles in yellow. Returns {plate, islands}. */
async function loose(text = "BOOK", w = 110) {
  const g = await stencil(text, w); await lay.call("layerling_separate_parts", { id: g }); const o = await objs();
  const plate = o.reduce((a, b) => (a.dimensions.width > b.dimensions.width ? a : b));
  const islands = o.filter((x) => x.id !== plate.id); for (const x of islands) await upd({ id: x.id, color: ISL });
  return { plate: plate.id, islands: islands.map((x) => x.id), objs: o };
}
const insp = (on) => page.evaluate((on) => { let s = document.getElementById("hide-insp"); if (!s) { s = document.createElement("style"); s.id = "hide-insp"; document.head.appendChild(s); } s.textContent = on ? "" : ".shape-inspector{visibility:hidden!important}"; }, on);
async function lift(id, to = 28, step = 2) { await insp(false); for (let e = 0; e <= to; e += step) await upd({ id, elevation: e }); await select([]); await insp(true); }
// user 2026-12-16: the 68 mm zigzag hook failed 3 live prints (top flexed, then came off the bed); compact 10 mm thick hook,
// and a 2 mm flat cut on the edge it stands on so it sits on a flat strip instead of a knife edge
const FOOT_CUT = 2;
// the hook's lower (leaning) face: x = 14.8 - h at height h (hook built at x 0); the print version's rib: 20 mm high, 14 mm foot
const RIBARGS = { point: [14.8 - 12, 12, 0], normal: [-Math.SQRT1_2, -Math.SQRT1_2, 0], height: 20, footWidth: 14 };
async function hook({ tilt = 45, dropIt = true } = {}) {
  const a = await mk({ kind: "box", width: 10, depth: 20, height: 34, x: 0, color: ORANGE });
  const b = await mk({ kind: "box", width: 24, depth: 20, height: 10, x: 17, elevation: 24, color: ORANGE });
  const c = await mk({ kind: "box", width: 10, depth: 20, height: 18, x: 24, elevation: 24, color: ORANGE });
  await lay.call("layerling_group_objects", { ids: [a, b, c] }); let g = await last(); await upd({ id: g, name: "Hook" });
  if (tilt) {
    await upd({ id: g, rotationZ: tilt }); await sleep(300);
    if (dropIt) {
      await drop(g);
      if (FOOT_CUT) {
        const o = (await objs()).find((x) => x.id === g);
        const h = await mk({ kind: "box", width: 60, depth: 40, height: 10, x: o.position.x, z: o.position.z, elevation: FOOT_CUT - 10, hole: true });
        await lay.call("layerling_add_to_group", { groupId: g, ids: [h] }); await sleep(300); await drop(g);
      }
    }
  }
  await select([]); return g;
}
const RIB_CLICK = [960, 480]; // lower face of the 45 deg hook in the front-left-bottom view (probe sr-probe2)
async function ribPanelPicked(g, { show = false } = {}) {
  // opens Support rib on the hook and picks the lower face; searches the click point with the recording paused, then clicks it on camera
  await select([g]); if (show) await press(ribbon("Support rib"), "Split & shape → Support rib", 800); else { await ribbon("Support rib").click(); await sleep(1000); }
  rec?.pause(); await lay.call("layerling_capture_image", { face: "front-left-bottom" }); await sleep(800);
  const picked = async () => /Rib [\d.]+ mm high/.test(await panelText(RP));
  let hit = null;
  outer: for (const r of [0, 30, 60, 90, 120, 160, 200, 250, 300]) for (const [dx, dy] of r ? [[0, -r], [0, r], [-r, 0], [r, 0], [-r, -r], [r, r], [-r, r], [r, -r]] : [[0, 0]]) {
    const x = 960 + dx, y = 500 + dy; await page.mouse.click(x, y); await sleep(900);
    if (await picked()) { hit = [x, y]; break outer; }
  }
  if (!hit) { console.log("  RIB FACE NOT FOUND"); rec?.resume(); return false; }
  if (show) { const again = pbtn(RP, /Another face/); if (await again.count()) { await again.click(); await sleep(700); } rec?.resume(); await clickAt(page, hit[0], hit[1], { label: "Click the lower face", after: 1200, hold: 600 }); }
  else rec?.resume();
  return true;
}const RIBC = "#2fae6a";
async function tintRib(bundle) { try { await lay.call("layerling_open_group", { id: bundle }); await sleep(400); const k = (await objs()).filter((o) => /rib/i.test(o.name)); for (const x of k) await upd({ id: x.id, color: RIBC }); await lay.call("layerling_close_group", {}); await sleep(400); await select([]); console.log("  tinted", k.length); } catch (e) { console.log("  tint failed", e.message); } }
async function hookWithRib(args = {}) { const g = await hook(); await lay.call("layerling_support_rib", { targetId: g, ...RIBARGS, ...args }).catch(async (e) => { console.log("  RIB API ERR", e.message.slice(0, 200)); await ribPanelPicked(g); await pbtn(RP, /^\s*Create/).click(); await sleep(1500); }); const b = await last(); await tintRib(b); await select([]); return b; }

// ---------- scenes ----------
const S = {};
S["HOOK"] = async () => {
  await reset(); const L = await loose(); await select([]); await view("front-right-top", 0.6, WIDE);
  await start("HOOK"); await cursor(false);
  await say("print it"); await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: -W * 0.03, ms: 1200 });
  await say("drop straight out"); await lift(L.plate, 28, 2); await sleep(600);
  await say("A few clicks"); rec.pause(); await reset(); const g = await bridged(); await select([]); await view("front-right-top", 0.6, WIDE); rec.resume();
  await say("every letter keeps"); await lift(g, 28, 2); await sleep(400);
  await say("And in the second half"); rec.pause(); await reset(); await hookWithRib(); await view("front", 0.55, WIDE); rec.resume();
  await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: -W * 0.05, ms: 2500 });
  await cursor(true); await finish();
};
S["SETUP"] = async () => {
  await reset(); const g = await bridged(); const hk = await hook(); await upd({ id: g, z: -60 }); await upd({ id: hk, x: 0, z: 50 }); await select([]); await view("front-right-top", 0.5, WIDE);
  await start("SETUP");
  await say("Split and Shape group"); await point(groupLabel(), "Split & shape", 1200);
  await point(ribbon("Stencil bridges"), "Stencil bridges", 1100); await point(ribbon("Support rib"), "Support rib", 1100);
  await say("Layerling is free"); await cap("Free · in your browser or download: layerling.com", 3200);
  await say("start with stencils"); await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: -W * 0.05, ms: 3000 });
  await finish();
};
S["WHY LETTERS FALL OUT"] = async () => {
  await reset(); const L = await loose(); for (const id of L.islands) await upd({ id, color: BLUE }); await select([]); await view("top", 0.62, WIDE);
  await start("WHY LETTERS FALL OUT");
  const byX = [...L.objs].filter((o) => L.islands.includes(o.id)).sort((a, b) => a.position.x - b.position.x);
  const bIsl = byX.filter((o) => o.dimensions.width < 10).map((o) => o.id), oIsl = byX.filter((o) => o.dimensions.width >= 10).map((o) => o.id);
  await say("completely surrounded"); await cap("Islands: nothing holds them", 1800);
  await say("The inside of an O"); for (const id of oIsl) await upd({ id, color: ISL }); await sleep(800);
  await say("two holes in a B"); for (const id of bIsl) await upd({ id, color: ISL }); await sleep(800);
  await say("little triangle in an A"); rec.pause(); await reset(); const L2 = await loose("ARDe68", 110); await select([]); await view("front-right-top", 0.48, WIDE); rec.resume(); await cap("A · R · D · e · 6 · 8", 1500);
  await say("lift the stencil"); await lift(L2.plate, 16, 1);
  await say("People call them islands"); await cap("Islands", 1400);
  await say("Think of R and D"); await cap("R · D · e · 6 · 8 (depends on the font)", 2600);
  await say("Stencil fonts"); await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: -W * 0.04, ms: 2500 });
  await finish();
};
S["WHERE IT IS AND FIRST RUN"] = async () => {
  await reset(); const [p, t] = await plateParts(); await select([]); await view("top", 0.6, NARROW);
  await start("WHERE IT IS AND FIRST RUN");
  await say("typed the word as text"); await select([t]); await cap("Text: BOOK", 1200);
  await say("made it a hole"); await cap("Made a hole", 1000);
  await say("grouped it with a thin plate"); await select([p, t]); await press(ribbon("Group"), "Group", 600);
  const g = await last(); await upd({ id: g, name: "Stencil" }); await select([]);
  await say("Now select the plate"); await select([g]); await cap("Select the plate", 900);
  await say("Open Split and Shape"); await point(groupLabel(), "Split & shape", 900); await press(ribbon("Stencil bridges"), "Stencil bridges", 700);
  await say("right-click the plate"); await closePanels(); await select([g]);
  // user 2026-12-15: slower, so the viewer can follow (the voice pauses 2 s after "right-click the plate")
  await clickAt(page, 700, 640, { label: "Right-click", after: 0, hold: 500 }); await page.mouse.click(700, 640, { button: "right" }); await sleep(700);
  { const it = page.locator('[role="menuitem"], .context-menu button').filter({ hasText: "Stencil bridges" }).first(); if (await it.count()) await point(it, "Stencil bridges", 1400); }
  await page.keyboard.press("Escape"); await sleep(200);
  await say("press Control K"); await page.keyboard.press("Control+k"); await sleep(300); await page.keyboard.type("stencil b", { delay: 70 }); await sleep(300);
  { const it = page.getByText("Stencil bridges", { exact: true }).filter({ visible: true }).last(); if (await it.count()) await press(it, "Ctrl+K → Stencil bridges", 400); else await page.keyboard.press("Enter"); }
  await say("The panel says it's looking", 0); await point(status(SP), "Looking for parts that would fall out", 1600);
  await say("how many it found"); await point(status(SP), "4 parts · 8 bridges", 1800);
  await say("For BOOK, that's four islands"); await cap("4 islands", 1600);
  await say("Two in the B"); await cap("2 in the B · 1 in each O", 1800);
  await say("that's eight bridges"); await cap("2 each = 8 bridges", 1600);
  await say("Click Create"); await press(pbtn(SP, /^\s*Create/), "Create", 0); await sleep(800); await select([]); await reframe(0.62, WIDE);
  await say("from above"); await cap("Seen from above, like a cutter or laser", 2000);
  await say("Anything sitting inside a hole"); rec.pause(); await view("front-right-top", 0.62, WIDE); rec.resume();
  await say("keep them short"); await cap("Spread around each piece, kept short", 2000);
  await say("bridge text that doesn't go all the way"); rec.pause(); await reset(); const e = await stencil("BOOK", 110, true); await select([]); await view("front-right-top", 0.55, NARROW); rec.resume(); await cap("Engraved: not cut through", 1800);
  await say("If you try it on that"); await select([e]); await press(ribbon("Stencil bridges"), "Stencil bridges", 500); await point(status(SP), "Nothing here would fall out", 3200);
  await finish();
};
S["THE SETTINGS"] = async () => {
  await reset(); const g = await stencil(); await select([]); await view("top", 0.55, NARROW); await select([g]); await ribbon("Stencil bridges").click(); await sleep(1200);
  await start("THE SETTINGS");
  const create = async () => { await press(pbtn(SP, /^\s*Create/), "Create", 0); await sleep(900); await select([]); };
  const reopen = async () => { rec.pause(); const id = await last(); await select([id]); await ribbon("Stencil bridges").click(); await sleep(1000); rec.resume(); };
  await say("four settings"); await cap("Width · Bridges per part · Height · Position", 1800);
  await say("Width is how wide"); await point(pfield(SP, "Bridge width"), "Bridge width", 1200);
  await say("one and a half millimeters"); await cap("Starts at 1.5 mm", 1200);
  await say("Thinner bridges hide better"); await field(SP, "Bridge width", 0.8, "Bridge width: 0.8 mm"); await create(); await cap("0.8 mm: hides better, snaps easier", 1800);
  await say("one and a half is a good place"); await reopen(); await quietField(SP, "Bridge width", 1.5); await cap("0.4 mm nozzle: start at 1.5 mm", 1600);
  await say("Bridges per part goes"); await field(SP, "Bridges per part", 1, "Bridges per part: 1"); await create();
  await say("hanging off one side"); await cap("1 bridge: the middle can flap", 1800);
  await say("Two holds it"); await reopen(); await field(SP, "Bridges per part", 2, "Bridges per part: 2 (default)"); await create();
  await say("Height is how thick"); await reopen(); await point(pfield(SP, "Bridge height"), "Bridge height", 1100);
  await say("full thickness"); await cap(`Starts at the plate's thickness: ${T} mm`, 1400);
  await say("Lower it"); await field(SP, "Bridge height", 0.4, "Bridge height: 0.4 mm");
  { const top = pbtn(SP, /^\s*Top/); await press(top, "Position: Top", 500); } await create();
  rec.pause(); await reset(); await oStencil({ height: 0.4, position: "top" }); await oSectionClose(); rec.resume();
  await say("Why bother"); await cap("Cut through an O: bridge at the top of the plate", 1300);
  await say("which side goes down"); await cap("Bed side down on your work", 1800);
  await say("top means up off the surface"); await cap("Top = up off the surface · Bottom = against it", 2600);
  await say("A bridge at full height"); rec.pause(); await reset(); await oStencil(); await oSectionClose(); rec.resume(); await cap("Full height: a clear gap in the letter", 2000);
  await say("A raised bridge"); rec.pause(); await reset(); await oStencil({ height: 0.4, position: "top" }); await oSectionClose(); rec.resume(); await cap("Raised: spray may reach under it", 2200);
  await say("compare both on scrap"); await cap("Compare both on scrap", 1500);
  await say("If a gap is too narrow"); rec.pause(); await section(false); await reset(); const n = await stencil("aeo", 40); await select([]); await view("top", 0.5, NARROW); await select([n]); await ribbon("Stencil bridges").click(); await sleep(1000); rec.resume();
  await field(SP, "Bridge width", 5, "Bridge width: 5 mm"); await point(status(SP), "Parts it cannot reach", 1800);
  await say("Make the bridges narrower"); await field(SP, "Bridge width", 1, "Bridge width: 1 mm"); await point(status(SP), "All held", 1400);
  await finish();
};
S["THEY'RE JUST BOXES"] = async () => {
  // user 2026-12-15: the B only needs 3 bridges (one per island, one joining them), lined up: shown here as the edit
  await reset(); const g = await bridged({}, false); await select([]); await lay.call("layerling_capture_image", { face: "top" }); await sleep(400);
  { const h = await mk({ kind: "box", width: 34, depth: 38, height: 1, x: BX, z: 0 }); await lay.call("layerling_saved_view", { frame: true, ids: [h] }); await lay.call("layerling_delete_objects", { ids: [h] }); await select([]); await sleep(500); }
  await start("THEY'RE JUST BOXES"); await page.mouse.move(1450, 980);
  await say("plain box"); await lay.call("layerling_open_group", { id: g }); await sleep(800);
  const B0 = await bBridges(); await select([B0.top.id]); await cap("Each bridge: a box in the group", 1400);
  await say("move it"); await lab("Move: line them up");
  for (let i = 1; i <= 3; i++) { const f = i / 3; await upd({ id: B0.top.id, x: B0.top.position.x + (BX - B0.top.position.x) * f }); await upd({ id: B0.mid.id, x: B0.mid.position.x + (BX - B0.mid.position.x) * f }); }
  await upd({ id: B0.top.id, width: 6.6 }); await upd({ id: B0.mid.id, width: 6.2 }); await select([B0.top.id, B0.mid.id]); await sleep(500); await lab(null);
  await say("delete it"); await select([B0.bot.id, ...B0.extra.map((o) => o.id)]); await sleep(500); await lay.call("layerling_delete_objects", { ids: [B0.bot.id, ...B0.extra.map((o) => o.id)] }); await cap("Delete: the two crooked ones", 900);
  await say("copy one"); await select([B0.top.id]); await page.keyboard.press("Control+d"); await sleep(500);
  { const c = (await objs()).at(-1); const z0 = c.position.z; await upd({ id: c.id, x: BX }); for (let i = 1; i <= 4; i++) await upd({ id: c.id, z: z0 + (B0.bot.position.z - z0) * i / 4 }); await upd({ id: c.id, width: 6.8 }); await select([]); }
  await cap("B: 3 bridges, lined up", 1600);
  await say("run Stencil bridges on the group again"); rec.pause(); await lay.call("layerling_close_group", {}); await sleep(600); await view("top", 0.6, WIDE); rec.resume();
  { const gg = (await objs()).find((o) => o.id === g) ? g : await last(); await select([gg]); await press(ribbon("Stencil bridges"), "Stencil bridges again", 600); }
  await say("swaps out the bridges"); await point(status(SP), "The bridges made before are replaced", 2400);
  await say("laser or a vinyl cutter"); await closePanels(); await select([(await objs()).find((o) => o.id === g) ? g : await last()]); await page.keyboard.press("Control+e"); await sleep(1000);
  { const dxf = page.locator(".export-format-slider [role=radio], .export-format-slider button", { hasText: /DXF/ }).first(); await press(dxf, "DXF", 500); }
  { const cb = page.locator("label", { hasText: "Bridges for parts that would fall out" }).filter({ visible: true }).first(); await press(cb, "Bridges for parts that would fall out", 1200); }
  await say("Want a pattern"); rec.pause(); await closeExport(); await reset();
  await mk({ kind: "patties", width: 120, depth: 80, height: T, color: BLUE, settings: { patties: { mode: "stencil", pattern: "petals" } } }); await select([]); await view("top", 0.6, WIDE); rec.resume();
  await cap("Patties pattern plate · Stencil mode", 1800);
  await say("dots, flowers, stars"); rec.pause(); { const id = await last(); await upd({ id, settings: { patties: { pattern: "dots", amount: 60, sides: 5 } } }); } await sleep(800); rec.resume(); await cap("Dots, flowers, stars and more", 1600);
  await say("picture of your own"); await cap("Your own picture: holes inside it are filled in", 2400);
  await finish();
};
S["PRINTING AND USING A STENCIL"] = async () => {
  await reset(); const g = await bridged({ height: 0.4, position: "top" }); await select([]); await view("front-right-top", 0.62, WIDE);
  await start("PRINTING AND USING A STENCIL"); await cursor(false);
  await say("Print the stencil flat"); await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: -W * 0.05, ms: 3000 });
  await say("Bridges in the middle or at the top"); rec.pause(); await reset(); await oStencil({ height: 0.4, position: "top" }); await oSectionClose(); rec.resume(); await cap("Raised bridge: spans the opening", 2200);
  await say("check the preview on a big letter"); rec.pause(); await reset(); await bridged({ height: 0.4, position: "top" }); await select([]); await view("front-right-top", 0.62, WIDE); rec.resume();
  await cursor(true); await finish();
};
S["WHY TILT A PART"] = async () => {
  await reset(); const g = await hook({ tilt: 0 }); await view("front", 0.7, WIDE); await lay.call("layerling_show_overhangs", { enabled: true }); await sleep(800);
  await start("WHY TILT A PART");
  await say("Take this hook"); await cap("A wall hook", 1200);
  await say("hangs out in the air"); await cap("Red = overhang that needs support", 2200);
  await say("Tilt it over onto one edge"); for (let a = 0; a <= 45; a += 3) await upd({ id: g, rotationZ: a }); await upd({ id: g, rotationZ: 45 }); await drop(g); await select([]); await reframe(0.5, WIDE);
  await say("under about forty-five degrees"); await cap("Under ~45°: a starting point, check your slicer", 2400);
  await say("standing on one thin edge"); await lay.call("layerling_show_overhangs", { enabled: false }); await cap("Standing on one thin edge", 1300);
  await say("Your filament"); await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: -W * 0.04, ms: 2400 });
  await say("wobble"); await insp(false); await lab("It can wobble, or tip over");
  for (const a of [42, 39, 42, 45, 48, 51, 48, 45, 42, 39, 42, 45, 48, 50, 48, 45]) { await upd({ id: g, rotationZ: a }); await sleep(70); }
  await lab(null);
  await say("tips right over"); for (const a of [60, 75, 90]) await upd({ id: g, rotationZ: a }); await drop(g); await select([]); await insp(true); await sleep(300);
  await say("A brim helps", 0); rec.pause(); await upd({ id: g, rotationZ: 45 }); await drop(g); await select([]); rec.resume(); await cap("Brim: grip at the bed", 1600);
  await say("bracing higher up"); await cap("Rib: bracing higher up", 1600);
  await say("You could let the slicer"); await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: -W * 0.05, ms: 3500 });
  await say("leave marks"); await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: W * 0.05, ms: 3500 });
  await say("only tiny bridges touch"); rec.pause(); await reset(); await hookWithRib(); await view("front", 0.55, WIDE); rec.resume();
  await finish();
};
S["MAKING A RIB"] = async () => {
  await reset(); const g = await hook(); await view("front", 0.5, WIDE);
  await start("MAKING A RIB");
  await say("Select the tilted part"); await select([g]); await cap("Select the tilted part", 900);
  await say("pick Support rib"); await point(groupLabel(), "Split & shape", 700);
  await ribPanelPicked(g, { show: true });
  await say("thin triangle under it"); rec.pause(); await lay.call("layerling_capture_image", { face: "front" }); await sleep(600); await frameObj({ fill: 0.6, ms: 200, region: NARROW }); rec.resume(); await cap("A thin triangle under the face", 1600);
  await say("The foot sits on the bed"); await cap("Foot on the bed · back upright · slope a gap away", 3000);
  await say("thin oval plate"); rec.pause(); await lay.call("layerling_capture_image", { face: "front-left-top" }); await sleep(600); await frameObj({ fill: 0.6, ms: 200, region: NARROW }); rec.resume(); await cap("Oval plate: no sharp corners", 2000);
  await say("Good bed adhesion"); await cap("Bed adhesion still matters", 1400);
  await say("Then come the bridges"); await point(status(RP), "Rib · bridges every 3 mm", 1600);
  await say("one layer high"); await cap("Bridges: 1 layer high · ~1 nozzle wide", 2400);
  await say("leans toward the rib"); await cap("Leans in → the slope catches it", 1800);
  await say("tip away"); await cap("Tips away → the bridges hold it", 1800);
  await say("set the nozzle, layer height"); await point(pfield(RP, "Nozzle"), "Nozzle", 700); await point(pfield(RP, "Layer height"), "Layer height", 700); await point(pfield(RP, "First layer"), "First layer", 700);
  await say("exact layer"); await press(pbtn(RP, /^\s*Create/), "Create", 0); await sleep(1200); await select([]);
  rec.pause(); await tintRib(await last()); await view("front", 0.6, WIDE); rec.resume();
  await say("fixed layer height"); await cap("Slicer: fixed layer height · don't scale it", 2600);
  await finish();
};
S["THE OTHER SETTINGS"] = async () => {
  await reset(); const g = await hook(); await view("front", 0.5, NARROW); await ribPanelPicked(g); await lay.call("layerling_capture_image", { face: "front" }); await sleep(500); await frameObj({ fill: 0.55, ms: 200, region: NARROW });
  await start("THE OTHER SETTINGS");
  await say("Rib height starts halfway"); await point(pfield(RP, "Rib height"), "Rib height: halfway up", 1400);
  await say("A taller rib"); await field(RP, "Rib height", 20, "Rib height: 20 mm"); await point(status(RP), "More bridges", 1200);
  await say("Bridges every sets"); await field(RP, "Bridges every", 2, "Bridges every: 2 mm");
  await say("Under More settings"); { const s = page.locator(`${RP} summary`).first(); await press(s, "More settings", 700); }
  await point(pfield(RP, "Rib thickness"), "Rib thickness", 700); await point(pfield(RP, "Gap to the part"), "Gap to the part", 700); await point(pfield(RP, "Bridge width"), "Bridge width", 700);
  await say("point eight millimeters"); await cap("0.4 nozzle: rib 0.8 · gap 0.2 · bridges 0.4", 2400);
  await say("gap at the bridge ends"); await point(pfield(RP, "Gap at the bridge ends"), "Gap at the bridge ends", 1000);
  await say("At zero"); await cap("0: bridges reach into the part", 1600);
  await say("Set a small gap"); await field(RP, "Gap at the bridge ends", 0.2, "Gap at the bridge ends: 0.2"); await sleep(500); { const t = await panelText(RP); console.log("  GAPLINE", t.slice(0, 200)); } await point(status(RP), "Bridges would end inside the rib", 1500);
  await say("widen Gap to the part"); await field(RP, "Gap to the part", 0.3, "Gap to the part: 0.3"); await point(status(RP), "Now it fits", 1300);
  await say("Bundle with the part"); { const b = page.locator(`${RP} label`, { hasText: "Bundle with the part" }).first(); await b.scrollIntoViewIfNeeded().catch(() => {}); await point(b, "Bundle with the part: on", 1200); }
  await press(pbtn(RP, /^\s*Create/), "Create", 0); await sleep(1200); rec.pause(); await tintRib(await last()); rec.resume();
  await say("move together"); { const id = await last(); await select([id]); const o = (await objs()).find((x) => x.id === id); for (let i = 1; i <= 10; i++) await upd({ id, x: o.position.x + i * 3 }); } await cap("Rib and part move together", 1500);
  await finish();
};
S["WHEN IT SAYS NO"] = async () => {
  const tryBox = async (ang, face, elev = 0) => {
    rec?.pause(); await reset(); const b = await mk({ kind: "box", width: 50, depth: 30, height: 6, color: ORANGE }); await upd({ id: b, rotationZ: ang }); await drop(b);
    if (elev) await upd({ id: b, elevation: elev }); await select([b]); await ribbon("Support rib").click(); await sleep(900); await lay.call("layerling_capture_image", { face }); await sleep(700); rec?.resume();
    await clickAt(page, 960, 540, { label: "Click the lower face", after: 1400, hold: 400 });
  };
  await reset(); await hook(); await view("front", 0.5, WIDE);
  await start("WHEN IT SAYS NO");
  await say("picky"); await cap("The panel says what's wrong", 1400);
  await say("fifteen and seventy-five"); await tryBox(10, "bottom"); await cap("Under 15° from the bed: almost level", 1600);
  await tryBox(80, "right-bottom"); await cap("Over 75°: almost upright", 1500);
  await say("allowed range"); await cap("15–75° from the bed: the tool's range, not a promise", 2200);
  await say("The face has to be flat"); await cap("Rounded part: click the flat face above the rounding", 2400);
  await say("It has to reach the bed"); await cap("Reach the bed, or stop within 3 mm at a rounded edge", 2400);
  await say("sit on the bed"); await tryBox(45, "left-bottom", 8); await cap("Drop it onto the workplane first", 1500);
  await say("Print analysis can send you"); rec.pause(); await reset(); const g = await hook({ tilt: 0 }); await view("front", 0.45, NARROW); await select([g]); rec.resume();
  await press(ribbon("Print analysis"), "Print analysis", 2500);
  await say("area without support"); { const f = page.getByText("Area without support").filter({ visible: true }).first(); if (await f.count()) await point(f, "Area without support", 1200); }
  { const b = page.getByRole("button", { name: /Support rib/ }).filter({ visible: true }).last(); if (await b.count()) await point(b, "Fix: Support rib", 2000); }
  await finish();
};
S["PRINTING AND REMOVING THE RIB"] = async () => {
  await reset(); const r = await hookWithRib(); await view("front-left-top", 0.55, WIDE);
  await start("PRINTING AND REMOVING THE RIB");
  await say("Export the part and the rib together"); await select([r]); await page.keyboard.press("Control+e"); await sleep(1200);
  { const stl = page.locator(".export-format-slider [role=radio], .export-format-slider button", { hasText: /^STL$/ }).first(); if (await stl.count()) await point(stl, "Export part + rib together", 1600); }
  await say("leave automatic supports off"); await closeExport(); await select([]); await cap("Check all overhangs first", 1800);
  await cursor(false); await finish();
};
S["THE PAYOFF"] = async () => {
  await reset(); await hookWithRib(); await view("front", 0.62, WIDE);
  await start("THE PAYOFF"); await cursor(false);
  await say("slope stays a gap away"); await cap("The slope stays a gap away", 1800);
  await say("leans toward it"); await cap("Leans in → the slope catches it", 1800);
  await say("If it tips away"); await cap("Tips away → the bridges hold it", 1800);
  await say("And for the stencil"); rec.pause(); await section(false); await reset(); await bridged(); await select([]); await view("front-right-top", 0.6, WIDE); rec.resume();
  await cursor(true); await finish();
};
S["OUTRO"] = async () => {
  await reset(); const g = await bridged(); await upd({ id: g, x: -50 }); const r = await hookWithRib(); await upd({ id: r, x: 70 }); await select([]); await view("front-right-top", 0.6, WIDE);
  await start("OUTRO"); await cursor(false);
  await finish();
  await cursor(true);
};

// user 2026-12-15: the demo hook with its support rib as a printable STL (for live print footage); tool defaults: 0.4 nozzle, 0.2 layers
S["STL"] = async () => {
  await reset(); const b = await hookWithRib();
  const dir = path.join(PROJ, "print"); fs.mkdirSync(dir, { recursive: true });
  const r = await lay.call("layerling_export_mesh", { format: "stl", path: path.join(dir, "hook-with-support-rib.stl"), ids: [b] }); console.log("STL", JSON.stringify(r).slice(0, 300));
  for (const o of await objs()) console.log("OBJ", o.name, JSON.stringify(o.dimensions));
  await view("front", 0.6, WIDE); await page.screenshot({ path: path.join(SHOTS, "stl-front.png") });
  await view("front-left-top", 0.6, WIDE); await page.screenshot({ path: path.join(SHOTS, "stl-flt.png") });
};
// user 2026-12-16: second live print failed at the top; add 2 more ribs (front + back edge of the leaning leg, reaching near the elbow)
S["RIBPROBE"] = async () => {
  await reset(); const g = await hook();
  const r = await lay.call("layerling_support_rib", { targetId: g, targetFace: "left", bundle: false }); console.log("RIB1", JSON.stringify(r).slice(0, 1500));
  for (const o of await objs()) console.log("OBJ", o.id, o.name, JSON.stringify(o.position), JSON.stringify(o.rotation), JSON.stringify(o.dimensions));
};
S["PROBE5"] = async () => { await reset(); const g = await hook(); await view("front", 0.5, NARROW); await select([g]); await ribbon("Support rib").click(); await sleep(1000); await lay.call("layerling_capture_image", { face: "front-left-bottom" }); await sleep(800); await page.screenshot({ path: path.join(SHOTS, "probe5.png") }); console.log("PANEL", (await panelText(RP)).slice(0, 300)); };
S["STL4"] = async () => {
  await reset(); const g = await hook();
  for (const o of await objs()) console.log("HOOK", o.id, o.name, JSON.stringify(o.position), JSON.stringify(o.rotation), JSON.stringify(o.dimensions), o.groupedCount);
  let r; try { r = await lay.call("layerling_support_rib", { targetId: g, ...RIBARGS }); console.log("RIB", r.height, r.angle, JSON.stringify(r.object.dimensions), "bridges", JSON.stringify(r.bridges)); } catch (e) { console.log("RIBERR", e.message); return; }
  const b = await last(); await tintRib(b);
  const dir = path.join(PROJ, "print"); fs.mkdirSync(dir, { recursive: true });
  const x = await lay.call("layerling_export_mesh", { format: "stl", path: path.join(dir, "hook-v2-with-support-rib.stl"), ids: [b] }); console.log("STL", JSON.stringify(x).slice(0, 300));
  for (const o of await objs()) console.log("OBJ", o.name, JSON.stringify(o.position), JSON.stringify(o.dimensions));
  for (const f of ["front", "front-left-top", "front-left-bottom"]) { await view(f, 0.6, WIDE); await page.screenshot({ path: path.join(SHOTS, "stl4-" + f + ".png") }); }
};
S["STL3"] = async () => {
  await reset(); const g = await hook();
  const r1 = await lay.call("layerling_support_rib", { targetId: g, targetFace: "left", bundle: false }); console.log("MID", r1.height, JSON.stringify(r1.object.position));
  // face line (from the probe): x = 21.8 - h; outward normal down-left
  const n = [-Math.SQRT1_2, -Math.SQRT1_2, 0];
  for (const z of [-6, 6]) {
    try { const r = await lay.call("layerling_support_rib", { targetId: g, point: [21.8 - 17.5, 17.5, z], normal: n, height: 30, thickness: 1.2, bundle: false }); console.log("RIB z", z, r.height, JSON.stringify(r.object.position), JSON.stringify(r.object.dimensions), "bridges", r.bridges?.length); }
    catch (e) { console.log("RIBERR z", z, e.message); }
  }
  const all = (await objs()).map((o) => o.id);
  const dir = path.join(PROJ, "print"); fs.mkdirSync(dir, { recursive: true });
  const r = await lay.call("layerling_export_mesh", { format: "stl", path: path.join(dir, "hook-with-3-support-ribs.stl"), ids: all }); console.log("STL", JSON.stringify(r).slice(0, 300));
  for (const o of await objs()) console.log("OBJ", o.name, JSON.stringify(o.position), JSON.stringify(o.dimensions));
  for (const f of ["front", "front-left-top", "left", "front-left-bottom"]) { await view(f, 0.6, WIDE); await page.screenshot({ path: path.join(SHOTS, "stl3-" + f + ".png") }); }
};
S["DBG2"] = async () => { await reset(); const r = await hookWithRib(); for (const f of ["front","front-right-top","left","front-left-top"]) { await view(f, 0.6, WIDE); await page.screenshot({ path: path.join(SHOTS, "dbg-" + f + ".png") }); } };
S["DBG"] = async () => { await reset(); const g = await hook(); const o = (await objs()).find((x) => x.id === g); console.log("HOOKPOS", JSON.stringify(o.position), JSON.stringify(o.rotation)); try { const r = await lay.call("layerling_support_rib", { targetId: g, ...RIBARGS }); console.log("RIBOK", r.object?.name); } catch (e) { console.log("RIBERR", e.message); } await lay.call("layerling_capture_image", { face: "front-left-bottom" }); await sleep(800); await page.screenshot({ path: path.join(SHOTS, "dbg.png") }); };
const want = process.argv.slice(2); const order = Object.keys(S);
for (const n of (want.length ? want : order)) { if (!S[n]) { console.log("no scene", n); continue; } try { await S[n](); } catch (e) { console.log("SCENE FAILED", n, e.message.split("\n")[0]); await page.screenshot({ path: path.join(SHOTS, "failed-" + fsafe(n) + ".png") }).catch(() => {}); try { await rec?.stop(path.join(SHOTS, "failed.mp4")); } catch {} } }
await browser.close(); lay.close();











