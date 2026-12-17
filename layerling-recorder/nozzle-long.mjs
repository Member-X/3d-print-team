// Footage for "0.4 vs 0.8 Nozzle" Long: tours of the two finished stands in Layerling (wave + truss),
// the parts the script talks about highlighted, Check clearance, and Print check at 0.4 / 0.8.
// Usage: node nozzle-long.mjs [SCENE ...]   (no names = all). Clips -> video-scripts/nozzle-04-vs-08/footage
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, orbit, caption, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/nozzle-04-vs-08";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/noz-shots";
for (const d of [OUT, SHOTS]) fs.mkdirSync(d, { recursive: true });
const W = 1920, H = 1080;
const TRUSS = PROJ + "/print-files/truss-phone-stand.lyl", WAVE = PROJ + "/print-files/sound-wave-phone-stand.lyl";

const FR = { f: [4, 0.03, 0] };
const GZ = { x: 912, y: 778, n: 20 };
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const upd = (a) => lay.call("layerling_update_object", a);
const selectIds = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(500); };
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const fc = (fn, arg) => page.evaluate(fn, arg);
const cap = (t, hold = 2600) => caption(page, t, { x: W * 0.30, y: H * 0.88, hold });
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
await page.addStyleTag({ content: `.transform-overlay{display:none!important} .editor-status{display:none!important}` });

let loaded = "";
async function load(file) {
  if (loaded === file) return;
  await lay.call("layerling_open_project", { path: file }); await sleep(4000); loaded = file;
}
async function frame(out = 3, tilt = 0.04, turn = 0) {
  await selectIds([]); await cursor(false);
  await btn("Home view").click().catch(() => {}); await sleep(900);
  for (let i = 0; i < out; i++) { await btn("Zoom out").click(); await sleep(280); }
  if (tilt || turn) await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * turn, dy: H * tilt, ms: 500 });
  await cursor(true);
}
async function cam(face, out = 1, tilt = 0, turn = 0) {
  await cursor(false);
  await lay.call("layerling_capture_image", { face }); await sleep(700);
  for (let i = 0; i < out; i++) { await btn("Zoom out").click(); await sleep(280); }
  if (tilt || turn) await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * turn, dy: H * tilt, ms: 500 });
  await cursor(true);
}
async function showThin() {
  const all = page.getByRole("button", { name: /Show/ }).filter({ visible: true });
  let best = null, by = 1e9;
  for (let i = 0; i < await all.count(); i++) { const b = await all.nth(i).boundingBox(); if (b && b.x > W * 0.78 && b.y < by) { by = b.y; best = all.nth(i); } }
  if (best) await clickOn(page, best, { label: "Show thin walls", after: 1500 });
}
async function quiet() { await fc(() => { window.__fc?.quiet(true); window.__fc?.ring(null); window.__fc?.label(null); }); }
const byName = (list, re) => list.filter((o) => re.test(o.name || ""));
async function hidePhone(h = true) {
  for (const o of byName(await objs(), /phone|plug|cable/i)) await upd({ id: o.id, hidden: h }).catch(() => {});
  await sleep(600);
}
let gid = null;
async function openStand() {
  const g = (await objs()).find((o) => o.name === "Group");
  const r = await lay.call("layerling_open_group", { id: g.id }); gid = g.id; await sleep(1200);
  return r.objects ?? (await objs());
}
const OLD = new Map();
async function hl(list, color = "#ff7a00") {
  await unhl();
  for (const o of list) { OLD.set(o.id, o.color); await upd({ id: o.id, color }).catch(() => {}); }
  await sleep(500);
}
async function unhl() { for (const [id, c] of OLD) await upd({ id, color: c }).catch(() => {}); OLD.clear(); await sleep(300); }
async function closeStand() { await unhl(); await lay.call("layerling_close_group", {}).catch(() => {}); await sleep(1500); }

let rec = null, cur = "";
async function start(name) { cur = name; rec = await startRecording(page, path.join(OUT, "frames", name)); await sleep(300); }
async function finish(hold = 1.2) {
  await fc(() => { window.__fc?.ring(null); window.__fc?.label(null); });
  await sleep(hold * 1000);
  const info = await rec.stop(path.join(OUT, `${cur}.mp4`), { tail: 0.4 });
  fs.rmSync(path.join(OUT, "frames", cur), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(8)} ${info.seconds.toFixed(1)}s`);
}

const SC = {};
// ---------- the truss, all round, with the phone (hook / promise) ----------
SC.TRUSS0 = async () => {
  await load(TRUSS); await closeStand(); await hidePhone(false); await quiet();
  await frame(4, 0.04);
  await start("TRUSS0");
  await orbit(page, { from: { x: W * 0.2, y: H * 0.7 }, dx: W * 1.0, dy: 0, ms: 14000 });
  await shot("truss0"); await finish(0.6);
};
// ---------- the wave stand ----------
SC.WAVE0 = async () => {
  await load(WAVE); await quiet();
  await hidePhone(true);
  await frame(3, 0.04);
  await start("WAVE0");
  await orbit(page, { from: { x: W * 0.2, y: H * 0.7 }, dx: W * 1.0, dy: 0, ms: 14000 });
  await shot("wave0"); await finish(0.6);
};
SC.WAVE1 = async () => {
  await load(WAVE); await frame(3, 0.03, 0.25);
  await start("WAVE1");
  await cap("One wide panel, made with a Loft", 2600);
  await lay.call("layerling_set_section_view", { enabled: true, axis: "x", offset: 0 }).catch((e) => console.log("section", e.message));
  await sleep(800);
  await cap("Cut in half: nine sections give it the wave", 3200);
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  await frame(2, 0.06, -0.05);
  await cap("25 slots with Pattern: 24 ribs, each about 1.4 mm thick", 3400);
  await zoomAt(page, W * 0.5, H * 0.35, { ticks: 8, ms: 1500, cursor: false });
  await sleep(1200);
  await shot("wave1"); await finish();
};
SC.WAVE2 = async () => {
  await load(WAVE); await frame(3, 0.03);
  await start("WAVE2");
  await clickOn(page, btn("Print check"), { label: "Print check", after: 3500 });
  await clickOn(page, btn("0.80"), { label: "Nozzle 0.80", after: 3500 });
  await showThin();
  await cap("Set to 0.8: almost every rib is flagged", 3600);
  await shot("wave2"); await finish(1.5);
  await page.keyboard.press("Escape").catch(() => {});
  await btn("Close").click().catch(() => {});
};
// ---------- the truss parts ----------
SC.TRUSS1 = async () => {
  await load(TRUSS); await closeStand(); await hidePhone(true); await quiet();
  await frame(4, 0.04);
  await start("TRUSS1");
  await cap("Two side frames joined by cross bars, every bar about 7 mm", 3200);
  await orbit(page, { from: { x: W * 0.3, y: H * 0.7 }, dx: W * 0.25, dy: 0, ms: 5000 });
  await shot("truss1"); await finish(0.8);
};
SC.TRUSS2 = async () => {
  await load(TRUSS); await hidePhone(true); FR.f = ["right", 2, 0.03, 0.02];
  const parts = await openStand(); await cam(...FR.f);
  await start("TRUSS2");
  const rails = byName(parts, /^Lean rail/);
  await hl(rails);
  await cap("The lean rails: a box with its top shifted back, 22° from upright", 3600);
  await hl(byName(parts, /^Diagonal/));
  await cap("The diagonals: same trick", 2600);
  await hl(byName(parts, /^Seat [LR]$/));
  await cap("Two seats, with a gap for the charging plug", 2800);
  await unhl();
  await shot("truss2"); await finish();
  await closeStand();
};
SC.TRUSS3 = async () => {
  await load(TRUSS); await hidePhone(true); FR.f = ["right", 1, 0.02, 0.03];
  const parts = await openStand(); await cam(...FR.f);
  await start("TRUSS3");
  await hl(byName(parts, /Seat wedge|Seat web|pocket/i));
  await cap("Each seat sits on a solid 45° wedge", 3000);
  await cam("back", 1, 0.03, 0.03);
  await hl(byName(parts, /gusset|connector/i));
  await cap("Sloped corners under the bars: pointed arches, no bridges", 3400);
  await unhl();
  await cap("So the whole stand prints without supports", 2600);
  await shot("truss3"); await finish();
  await closeStand();
};
SC.TRUSS4 = async () => {
  await load(TRUSS); await hidePhone(true); FR.f = ["front", 0, 0.03, 0];
  const parts = await openStand(); await cam(...FR.f);
  await start("TRUSS4");
  await zoomAt(page, W * 0.5, H * 0.66, { ticks: 8, ms: 1200, cursor: false });
  await hl(byName(parts, /^Text 0\.[48]/));
  await cap('Raised "0.4" and "0.8" on the lip, about 7 mm tall', 3000);
  await unhl();
  await selectIds([]);
  await cam("right", 0, 0, 0);
  await shot("grooves-at");
  await zoomAt(page, GZ.x, GZ.y, { ticks: GZ.n, ms: 2200, cursor: false });
  await cap("Grooves on each base rail: 0.4 · 0.6 · 0.8 · 1.0 · 1.2 · 1.6 mm", 4000);
  await shot("truss4"); await finish();
  await closeStand();
};
SC.PHONE1 = async () => {
  await load(TRUSS); await closeStand(); await hidePhone(false); await frame(3, 0.03);
  await start("PHONE1");
  await cap("A Pixel-sized phone in a case, and a 22 mm USB-C plug", 3000);
  await clickOn(page, btn("Check clearance"), { label: "Check clearance", after: 4000 });
  await shot("phone1a");
  await cap("No unwanted overlaps around the seats and rails", 3000);
  await page.keyboard.press("Escape").catch(() => {});
  await btn("Close").click().catch(() => {});
  await orbit(page, { from: { x: W * 0.3, y: H * 0.7 }, dx: W * 0.45, dy: 0, ms: 5000 });
  await selectIds(byName(await objs(), /Cable/).map((o) => o.id));
  await cap("The cable runs out the back through small arches", 3200);
  await unhl();
  await shot("phone1"); await finish();
};
SC.PCHK = async () => {
  await load(TRUSS); await closeStand(); await hidePhone(true); await frame(3, 0.03);
  await start("PCHK");
  await clickOn(page, btn("Print check"), { label: "Print check", after: 3000 });
  await clickOn(page, btn("0.40"), { label: "Nozzle 0.40", after: 3000 });
  await cap("Nozzle 0.4: no thin-wall warnings", 3000);
  await shot("pchk04");
  await clickOn(page, btn("0.80"), { label: "Nozzle 0.80", after: 3500 });
  await showThin();
  await cap("Nozzle 0.8: only the lettering and the narrowest grooves", 3600);
  await shot("pchk08"); await finish(1.5);
  await btn("Close").click().catch(() => {});
};

const want = process.argv.slice(2);
const order = ["TRUSS0", "WAVE0", "WAVE1", "WAVE2", "TRUSS1", "TRUSS2", "TRUSS3", "TRUSS4", "PHONE1", "PCHK"];
for (const n of order) {
  if (want.length && !want.includes(n)) continue;
  try { await SC[n](); } catch (e) { console.log("FAIL", n, e.message); await shot("fail-" + n).catch(() => {}); }
}
await browser.close(); lay.close();
