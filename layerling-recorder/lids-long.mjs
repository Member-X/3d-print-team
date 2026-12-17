// Footage for "Every Kind of Lid" (Long, 16:9): one clip per voice section, real Layerling buttons + fake cursor.
// Usage: node lids-long.mjs [SCENE ...]   (no names = all scenes). Clips go to video-scripts/layerling-bin-with-lid/long-footage/.
// Each clip runs at least as long as its voice section (slow camera drift at the end); Remotion fits it exactly.
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, caption, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-bin-with-lid";
const OUT = path.join(PROJ, "long-footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/efbb693d-78ff-484c-84f9-665a7812ee52/scratchpad/long";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;

// section lengths (voice start to next voice start)
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, "layerling-lids-long-voiceover.sections.json"), "utf8"));
const SLOT = {};
sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? 561.4) - s; });

const lay = new Layerling();
await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const txt = (t) => page.locator("button", { hasText: t }).filter({ visible: true }).first();
const lbl = (t) => page.locator("label", { hasText: t }).filter({ visible: true }).first();
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const fc = (fn, arg) => page.evaluate(fn, arg);
/** Move/change an object without leaving it selected (no side panel or handles on camera). */
const upd = (a) => lay.call("layerling_update_object", a);
await page.addStyleTag({ content: `.transform-overlay{display:none!important} body.fc-noinsp aside.shape-inspector{visibility:hidden!important}` });
const inspector = (on) => page.evaluate((on) => document.body.classList.toggle("fc-noinsp", !on), on);
const cursor = (on) => page.evaluate((on) => { document.getElementById("fc-cursor").style.display = on ? "" : "none"; }, on);

// ---------- scene helpers ----------
async function reset() {
  await closeSettings(false);
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(120); }
  for (const name of ["Close lid", "Close"]) { const b = page.getByRole("button", { name, exact: true }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); }
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await lay.call("layerling_printer_play", { clear: true }).catch(() => {});
  await fc(() => { window.__fc.quiet(true); window.__fc.ring(null); window.__fc.label(null); }); await cursor(true); await inspector(false);
  await sleep(400);
}
async function bin({ w = 60, d = 40, h = 30, fillet = 6, x = 0, z = 0, name = "Bin", color = "#3b82f6" } = {}) {
  await lay.call("layerling_create_shape", { kind: "box", name, width: w, depth: d, height: h, x, z, color });
  let id = (await objs()).at(-1).id;
  if (fillet) { await lay.call("layerling_apply_edge_treatment", { id, kind: "fillet", edgeIds: "vertical", amount: fillet }); id = (await objs()).at(-1).id; }
  await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top" });
  return (await objs()).find((o) => o.name === name && !/lid/i.test(o.name))?.id ?? (await objs()).at(-1).id;
}
async function jar({ x = 0, z = 0, name = "Jar", color = "#14b8a6", dia = 50, h = 40 } = {}) {
  await lay.call("layerling_create_shape", { kind: "cylinder", name, width: dia, depth: dia, height: h, x, z, color });
  const id = (await objs()).at(-1).id;
  await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top" });
  return (await objs()).at(-1).id;
}
const closeLid = async () => { const b = page.getByRole("button", { name: "Close lid", exact: true }).filter({ visible: true }); if (await b.count()) await b.first().click({ timeout: 2000 }).catch(() => {}); };
const mark = (m) => console.log(`  ${m} @${((Date.now() - t0) / 1000).toFixed(1)}s`);
const select = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(350); };
const deselect = () => clickAt(page, W * 0.22, H * 0.93, { after: 300 });
const home = async (show = false) => { if (show) await clickOn(page, btn("Home view"), { after: 900 }); else { await btn("Home view").click(); await sleep(900); } };
const newest = async (before) => (await objs()).filter((o) => !before.has(o.id));
const ids = async () => new Set((await objs()).map((o) => o.id));

/** Click Make lid and wait until the new parts exist. Returns the new objects. */
async function makeLidUI(label = "Make lid") {
  const before = await ids();
  await clickOn(page, page.locator("button", { hasText: "Make lid" }).filter({ visible: true }).last(), { label, after: 300 });
  for (let i = 0; i < 240; i++) { await sleep(250); const n = await newest(before); if (n.length && !(await page.locator("text=Making the lid").count())) { await sleep(600); return n; } }
  throw new Error("lid never appeared");
}
/** Open the Lid tool on a body (selected by the bridge, clicked on the ribbon). */
async function openLid(binId, label = "Lid") { await select([binId]); await clickOn(page, btn("Lid"), { label, after: 700 }); }

/** Flip a lid over and set it on its body. seat = elevation of the flipped lid's bottom. */
async function flipOn(lid, target, seat, { n = 14, lift = 20 } = {}) {
  const tf = Date.now();
  const x0 = lid.position.x, z0 = lid.position.z, tx = target.position.x, tz = target.position.z;
  const tween = async (k, fn) => { for (let i = 1; i <= k; i++) { const t = i / k; await upd({ id: lid.id, ...fn(t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) }); await sleep(20); } };
  const top = seat + lift;
  await tween(n, (e) => ({ elevation: top * e }));
  await tween(n + 4, (e) => ({ rotationX: 180 * e }));
  await tween(n, (e) => ({ x: x0 + (tx - x0) * e, z: z0 + (tz - z0) * e }));
  await tween(n, (e) => ({ elevation: top + (seat - top) * e }));
  console.log("  flipOn", ((Date.now() - tf) / 1000).toFixed(1) + "s");
}
const lidOf = async (bodyName) => (await objs()).find((o) => o.name === `${bodyName} lid`);
const byName = async (n) => (await objs()).find((o) => o.name === n);

/** Cut the scene open front to back (back half kept), plane hidden, hatched faces. */
const section = (on = true, extra = {}) => lay.call("layerling_set_section_view", on ? { enabled: true, axis: "z", center: true, flipped: true, showPlane: false, cutFace: "hatch", ...extra } : { enabled: false });

/** Zoom toward a point with the mouse wheel, no cursor. */
const zoom = (x, y, ticks, ms = 1600) => zoomAt(page, x, y, { ticks, ms, cursor: false });

/** Look at the selection from close up. */
async function focus(idsList, zoomTicks = 0) {
  await select(idsList);
  await btn("Center view on selection").click(); await sleep(900);
  if (zoomTicks) await zoom(W * 0.45, H * 0.5, zoomTicks, 1200);
  await select([]);
}

// ---------- recording ----------
let rec = null, t0 = 0, cur = "";
async function start(name) { cur = name; rec = await startRecording(page, path.join(OUT, "frames", name)); t0 = Date.now(); await sleep(400); }
/** Gentle camera drift until the clip is at least `target` seconds, then save it. */
async function finish(target = SLOT[cur], { drift = true } = {}) {
  await fc(() => { window.__fc.ring(null); window.__fc.label(null); });
  let dir = 1;
  while ((Date.now() - t0) / 1000 < target + 0.3) {
    const left = target + 0.3 - (Date.now() - t0) / 1000;
    if (drift && left > 1.2) {
      const ms = Math.min(3500, left * 1000);
      await orbit(page, { from: { x: W * 0.62, y: H * 0.86 }, dx: dir * W * 0.035 * (ms / 3500), dy: 0, ms });
      dir = -dir;
    } else await sleep(Math.max(50, left * 1000));
  }
  const out = path.join(OUT, `${cur}.mp4`);
  const info = await rec.stop(out, { tail: 0.4 });
  fs.rmSync(path.join(OUT, "frames", cur), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(16)} ${info.seconds.toFixed(1)}s  (slot ${(target).toFixed(1)}s)`);
}

// ---------- scenes ----------
const S = {};
const ORANGE = "#f97316";

S.HOOK = async () => {
  const b = await bin({});
  await lay.call("layerling_make_lid", { ids: [b], type: "plug" });
  const lid = await lidOf("Bin"); const B = await byName("Bin");
  await lay.call("layerling_update_object", { id: lid.id, color: ORANGE, rotationX: 180, x: 0, z: 0, elevation: 60 });
  await select([]); await home(); await zoom(W * 0.5, H * 0.55, 6, 600);
  await fc(() => window.__fc.quiet(true)); await cursor(false);
  await start("HOOK");
  const up = (k, fn) => (async () => { for (let i = 1; i <= k; i++) { const t = i / k; await upd({ id: lid.id, ...fn(t, t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) }); await sleep(18); } })();
  // too tight: lands on the rim and stops there, wobbles
  await up(16, (t) => ({ elevation: 60 - 30 * t * t }));
  await up(6, (t) => ({ elevation: 30 + Math.sin(Math.PI * t) * 1.5 }));
  await up(16, (t) => ({ rotationZ: Math.sin(t * Math.PI * 3) * 3 * (1 - t) }));
  await sleep(1300);
  // too loose: lift, shrink, and it drops straight through
  await up(12, (t, e) => ({ elevation: 30 + 30 * e }));
  await up(8, (t, e) => ({ width: 60 - 8 * e, depth: 40 - 8 * e }));
  await sleep(200);
  await up(20, (t) => ({ elevation: 60 - 56 * t * t, rotationZ: 7 * t }));
  await sleep(1200);
  await finish();
};

async function lineup() {
  // a row of bins and jars with their lids on, for the intro, the two questions, the cheat sheet and the outro
  const items = [
    { name: "Push-in", type: "plug", color: "#3b82f6" },
    { name: "Over the top", type: "cap", color: "#8b5cf6" },
    { name: "Both sides", type: "both", color: "#0ea5e9" },
    { name: "Click bumps", type: "plug", color: "#22c55e", opts: { clickBumps: true } },
    { name: "Magnets", type: "plug", color: "#ec4899", opts: { magnets: true, thickness: 2.8 } },
    { name: "Slide-in", type: "slide", color: "#eab308", fillet: 0 },
    { name: "Screw on", type: "screw", jar: true, color: "#14b8a6" },
    { name: "Bayonet", type: "bayonet", jar: true, color: "#6366f1" },
  ];
  let x = -((items.length - 1) * 80) / 2;
  for (const it of items) {
    const id = it.jar ? await jar({ x, z: 0, name: it.name, color: it.color, dia: 46 }) : await bin({ x, name: it.name, color: it.color, fillet: it.fillet ?? 6 });
    await lay.call("layerling_make_lid", { ids: [id], type: it.type, ...(it.opts || {}) });
    const lid = await lidOf(it.name), body = await byName(it.name);
    const t = lid.dimensions.height;
    const top = body.dimensions.height;
    const seat = it.type === "slide" ? top - t : top - (t - (it.opts?.magnets ? 2.8 : 2));
    await lay.call("layerling_update_object", { id: lid.id, color: ORANGE, rotationX: 180, x: body.position.x, z: body.position.z, elevation: seat });
    x += 80;
  }
  await select([]); await home();
}
S.LINEUP = async () => {
  await lineup();
  await fc(() => window.__fc.quiet(true)); await cursor(false);
  for (let i = 0; i < 2; i++) { await btn("Zoom out").click(); await sleep(300); }
  await shot("lineup");
  await start("LINEUP");
  await orbit(page, { from: { x: W * 0.4, y: H * 0.9 }, dx: W * 0.12, dy: 0, ms: 14000 });
  await orbit(page, { from: { x: W * 0.52, y: H * 0.9 }, dx: -W * 0.22, dy: -H * 0.02, ms: 22000 });
  await orbit(page, { from: { x: W * 0.3, y: H * 0.9 }, dx: W * 0.1, dy: H * 0.02, ms: 14000 });
  await finish(50, { drift: false });
};

S["WHY GAPS VARY"] = async () => {
  const b = await bin({}); await select([]); await home();
  await start("WHY GAPS VARY");
  await clickAt(page, 960, 700, { label: "Select the bin", hold: 400, after: 500 });
  if ((await lay.editors()).find((e) => e.editorId === lay.editor.editorId)?.selectedCount !== 1) await select([b]);
  await clickOn(page, btn("Lid"), { label: "Lid", after: 900 });
  await pointAt(page, txt("Normal 0.2"), { label: "0.2 mm: a good start", hold: 2200 });
  await pointAt(page, lbl("Gap per side"), { label: "Gap per side", hold: 2200 });
  await pointAt(page, txt("Tight 0.1"), { label: "Every printer differs", hold: 1600 });
  await finish();
};

async function openPrinterPlay() {
  await clickOn(page, btn("Workspace settings"), { label: "Settings", after: 800 });
  await clickOn(page, page.getByRole("button", { name: /Workplane/ }).filter({ visible: true }).first(), { label: "Workplane", after: 700 });
  const pp = page.locator("text=Printer play").filter({ visible: true }).first();
  await pp.scrollIntoViewIfNeeded(); await sleep(500);
  return pp;
}
async function settingsX() {
  return page.evaluate(() => {
    const h = [...document.querySelectorAll("*")].find((e) => e.childElementCount === 0 && e.textContent.trim() === "Workspace settings" && e.offsetParent);
    if (!h) return null;
    const hb = h.getBoundingClientRect();
    const bs = [...document.querySelectorAll("button")].filter((b) => { const r = b.getBoundingClientRect(); return r.width && Math.abs(r.y + r.height / 2 - (hb.y + hb.height / 2)) < 20 && r.x > hb.x + 300; });
    const b = bs.sort((a, c) => c.getBoundingClientRect().x - a.getBoundingClientRect().x)[0];
    if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
}
const closeSettings = async (show = true) => { const p = await settingsX(); if (!p) return; if (show) await clickAt(page, p.x, p.y, { after: 600 }); else { await page.mouse.click(p.x, p.y); await sleep(500); } };

S["FIT TEST"] = async () => {
  await select([]); await home();
  await start("FIT TEST");
  const pp = await openPrinterPlay();
  await pointAt(page, pp, { label: "Printer play", hold: 1800 });
  const printerSel = page.locator("[role=dialog] select").filter({ visible: true });
  if (await printerSel.count()) await pointAt(page, printerSel.first(), { label: "Pick your printer first", hold: 2200 });
  const before = await ids();
  await clickOn(page, txt("Make fit test"), { label: "Make fit test", after: 1500 });
  if (await page.locator("text=Workspace settings").filter({ visible: true }).count()) await closeSettings();
  for (let i = 0; i < 40 && !(await newest(before)).length; i++) await sleep(250);
  await sleep(800);
  await clickOn(page, btn("Top view"), { label: "Look from above", after: 1000 });
  const fit = await newest(before);
  await focus(fit.map((o) => o.id));
  await zoom(W * 0.42, H * 0.5, 6, 1500);
  await shot("fittest");
  await finish();
};

S["BREAKAWAY BASE"] = async () => {
  await select([]); await home();
  await start("BREAKAWAY BASE");
  await openPrinterPlay();
  const cb = lbl("Test pin on a breakaway base");
  await clickOn(page, cb, { label: "Breakaway base", hold: 500, after: 600 });
  const before = await ids();
  await clickOn(page, txt("Make fit test"), { label: "Make fit test", hold: 300, after: 1000 });
  if (await page.locator("text=Workspace settings").filter({ visible: true }).count()) await closeSettings();
  for (let i = 0; i < 40 && !(await newest(before)).length; i++) await sleep(250);
  const fit = await newest(before);
  const pin = fit.find((o) => /pin/i.test(o.name)) ?? fit.at(-1);
  await focus([pin.id], 4);
  await shot("breakaway");
  await finish();
  // leave the box unticked for later scenes
  await openPrinterPlay(); if (await lbl("Test pin on a breakaway base").locator("input").isChecked().catch(() => false)) await lbl("Test pin on a breakaway base").click(); await closeSettings();
};

S["READ THE TEST"] = async () => {
  await lay.call("layerling_printer_play", { makeFitTest: true, pinBase: false });
  const plate = (await objs()).find((o) => /plate/i.test(o.name)) ?? (await objs())[0];
  await btn("Top view").click(); await sleep(800);
  await focus([plate.id], 4);
  await shot("readtest");
  await start("READ THE TEST");
  await cursor(false); await sleep(9000); await cursor(true); // the highlight moving along the holes is drawn in the edit
  const pp = await openPrinterPlay();
  await clickOn(page, page.locator("button", { hasText: /^0\.15$/ }).filter({ visible: true }).first(), { label: "Your number: 0.15", hold: 900, after: 1200 });
  await pointAt(page, page.locator("text=New lids").filter({ visible: true }).first(), { label: "New lids start from it", hold: 2500 }).catch(() => {});
  await shot("readtest2");
  await closeSettings();
  await finish();
  await lay.call("layerling_printer_play", { clear: true });
};

S["TIGHT OR LOOSE"] = async () => {
  const b = await bin({}); await select([]); await home();
  await start("TIGHT OR LOOSE");
  await openLid(b);
  await clickOn(page, txt("Tight 0.1"), { label: "Tight 0.1: stays put", hold: 900, after: 1500 });
  await clickOn(page, txt("Normal 0.2"), { label: "Normal 0.2", hold: 900, after: 1500 });
  await clickOn(page, txt("Loose 0.3"), { label: "Loose 0.3: off all day", hold: 900, after: 1500 });
  await pointAt(page, lbl("Gap per side"), { label: "Or nudge the number", hold: 2500 });
  await clickOn(page, txt("Normal 0.2"), { hold: 300, after: 500 });
  await finish();
};

/** Make a lid of one kind on camera, set it on the body, then cut it open. */
async function lidKind(scene, kindLabel, { type, bodyOpts = {}, seatFn, sectionCut = true, extra, label } = {}) {
  const b = bodyOpts.jar ? await jar(bodyOpts) : await bin(bodyOpts);
  await select([]); await home();
  await start(scene);
  await openLid(b);
  await clickOn(page, txt(kindLabel), { label: label ?? kindLabel, hold: 800, after: 900 });
  if (extra) await extra();
  mark("before make");
  const made = await makeLidUI();
  mark("made");
  await closeLid();
  mark("closed");
  await deselect();
  mark("deselected");
  const lid = made.find((o) => / lid$/.test(o.name)) ?? made[0];
  const body = (await objs()).find((o) => o.id === b) ?? (await objs()).find((o) => !/lid|grooves|tether|clip|pin/i.test(o.name));
  await lay.call("layerling_update_object", { id: lid.id, color: ORANGE });
  await select([]);
  return { lid, body, b };
}

S["OVER THE TOP"] = async () => {
  const { lid, body } = await lidKind("OVER THE TOP", "Over the top");
  await flipOn(lid, body, 30 - (lid.dimensions.height - 2), { n: 9 });
  await section(); await sleep(600);
  await zoom(W * 0.5, H * 0.45, 8, 1500);
  await shot("overtop");
  await finish();
};
S["BOTH SIDES"] = async () => {
  const { lid, body } = await lidKind("BOTH SIDES", "Both sides");
  await flipOn(lid, body, 30 - (lid.dimensions.height - 2), { n: 7 });
  await section(); await sleep(500);
  await zoom(W * 0.5, H * 0.45, 8, 1200);
  await shot("bothsides");
  await finish();
};
S.FLAT = async () => {
  await lidKind("FLAT", "Flat");
  await shot("flat");
  await finish();
};
S["SLIDE-IN"] = async () => {
  const { lid, body } = await lidKind("SLIDE-IN", "Slide-in", { bodyOpts: { fillet: 0 } });
  // turn it over and slide it in through the cut-down wall
  const L = (await objs()).find((o) => o.id === lid.id);
  await shot("slide-made");
  const top = body.dimensions.height - L.dimensions.height;
  const tw = async (k, fn) => { for (let i = 1; i <= k; i++) { const t = i / k, e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; await upd({ id: lid.id, ...fn(e) }); await sleep(20); } };
  const x0 = L.position.x, z0 = L.position.z;
  await tw(8, (e) => ({ elevation: (top + 20) * e }));
  await tw(10, (e) => ({ rotationX: 180 * e }));
  await tw(10, (e) => ({ x: x0 + (body.position.x - x0) * e, z: z0 + (body.position.z + 70 - z0) * e }));
  await tw(8, (e) => ({ elevation: top + 20 - 20 * e }));
  await tw(26, (e) => ({ z: body.position.z + 70 - 70 * e }));
  await shot("slide-in");
  await finish();
};

S["KEEP IT SHUT"] = async () => {
  const { lid, b } = await lidKind("KEEP IT SHUT", "Push in", {
    label: "Push in",
    extra: async () => {
      await clickOn(page, lbl("Click bumps"), { label: "Click bumps", hold: 900, after: 900 });
      const h = page.getByRole("textbox", { name: /Bump height/i }).filter({ visible: true });
      if (await h.count()) await pointAt(page, h.first(), { label: "Bump height 0.2 to 0.8 mm", hold: 1800 });
    },
  });
  await focus([lid.id], 6);
  await shot("bumps");
  await sleep(1500);
  await focus([b], 3);
  await finish();
};

S.HANDLE_TAB = async () => {
  const { lid } = await lidKind("HANDLE_TAB", "Push in", { label: "Push in", extra: () => clickOn(page, txt("Pull tab"), { label: "Pull tab", hold: 900, after: 700 }) });
  await focus([lid.id], 4); await shot("tab");
  await finish(SLOT.HANDLE / 2 + 1);
};
S.HANDLE_NOTCH = async () => {
  const { b } = await lidKind("HANDLE_NOTCH", "Push in", { label: "Push in", extra: () => clickOn(page, txt("Finger notch"), { label: "Finger notch", hold: 900, after: 700 }) });
  await focus([b], 4); await shot("notch");
  await finish(SLOT.HANDLE / 2 + 1);
};

S.MAGNETS = async () => {
  const { lid, b } = await lidKind("MAGNETS", "Push in", {
    label: "Push in",
    extra: async () => {
      await clickOn(page, lbl("Magnets in the corners"), { label: "Magnets in the corners", hold: 900, after: 900 });
      const m = page.getByRole("combobox").filter({ visible: true });
      if (await m.count()) await pointAt(page, m.last(), { label: "Pick your magnet size", hold: 2200 });
      await shot("magnet-panel");
    },
  });
  const binNow = (await objs()).find((o) => o.name === "Bin");
  await lay.call("layerling_update_object", { id: binNow.id, transparent: true }); await select([]);
  await focus([binNow.id], 3);
  await shot("magnets");
  await finish();
};

S["MAGNET TIPS"] = async () => {
  const b = await bin({}); await select([]); await home();
  await start("MAGNET TIPS");
  await openLid(b);
  await clickOn(page, lbl("Magnets in the corners"), { label: "Magnets in the corners", hold: 500, after: 800 });
  const g = page.getByRole("textbox", { name: /Play round the magnet/i }).filter({ visible: true });
  if (await g.count()) { await g.first().scrollIntoViewIfNeeded(); await pointAt(page, g.first(), { label: "0.1 mm: press fit", hold: 2600 }); }
  await shot("magnet-tips");
  const made = await makeLidUI();
  await closeLid();
  const lid = made.find((o) => / lid$/.test(o.name)) ?? made[0];
  await lay.call("layerling_update_object", { id: lid.id, color: ORANGE });
  await focus([lid.id], 5);
  await finish();
};

S.HINGE = async () => {
  const { lid, b } = await lidKind("HINGE", "Push in", {
    label: "Push in",
    extra: async () => {
      await clickOn(page, lbl("Hinge"), { label: "Hinge", hold: 900, after: 900 });
      const pin = page.getByRole("textbox", { name: /Pin diameter/i }).filter({ visible: true });
      if (await pin.count()) { await pin.first().scrollIntoViewIfNeeded(); await pointAt(page, pin.first(), { label: "1.75 mm: a piece of filament", hold: 2600 }); }
      const pp = lbl("Print the pin too");
      if (await pp.count()) { await pp.scrollIntoViewIfNeeded(); await pointAt(page, pp, { label: "Or print a 3 mm pin", hold: 2200 }); }
      await shot("hinge-panel");
    },
  });
  await focus([b], 2);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.85 }, dx: W * 0.18, dy: H * 0.04, ms: 3000 });
  await shot("hinge");
  await finish();
};

S["HINGE TYPES"] = async () => {
  const b = await bin({}); await select([]); await home();
  await start("HINGE TYPES");
  await openLid(b);
  await clickOn(page, lbl("Hinge"), { label: "Hinge", hold: 500, after: 800 });
  for (const [t, l] of [["Outside", "Outside: opens all the way"], ["Flush", "Flush: about 140°"], ["Pivot pins", "Pivot pins: about 95°"]]) {
    const bt = txt(t); await bt.scrollIntoViewIfNeeded();
    await clickOn(page, bt, { label: l, hold: 1000, after: 2600 });
  }
  await shot("hinge-types");
  await clickOn(page, txt("Flush"), { label: "Flush", hold: 500, after: 600 });
  const made = await makeLidUI();
  await closeLid();
  await deselect();
  const lid = made.find((o) => / lid$/.test(o.name)) ?? made[0];
  await lay.call("layerling_update_object", { id: lid.id, color: ORANGE });
  await focus([b], 2);
  await shot("hinge-flush");
  await finish();
};

S.LATCHES = async () => {
  const { b } = await lidKind("LATCHES", "Push in", {
    label: "Push in",
    extra: async () => {
      await clickOn(page, lbl("Hinge"), { label: "Hinge", hold: 600, after: 700 });
      const l = page.getByRole("textbox", { name: /^Latches/ }).filter({ visible: true });
      await l.first().scrollIntoViewIfNeeded();
      await typeInto(page, l.first(), 1, { label: "Latches: 1" });
      await shot("latch-panel");
    },
  });
  await home();
  await zoom(W * 0.5, H * 0.55, 4, 1200);
  await shot("latches");
  await finish();
};

S["ROUND JARS"] = async () => {
  await select([]); await home();
  await start("ROUND JARS");
  await lay.call("layerling_create_shape", { kind: "cylinder", name: "Jar", width: 50, depth: 50, height: 40, color: "#14b8a6" });
  await sleep(1200);
  const j = (await objs()).at(-1).id; await select([j]);
  await clickOn(page, btn("Hollow").first(), { label: "Hollow", after: 900 });
  const top = page.getByRole("button", { name: "Top", exact: true }).filter({ visible: true });
  if (await top.count()) await pointAt(page, top.first(), { label: "Open at the top", hold: 1000 });
  await clickOn(page, page.getByRole("button", { name: "Hollow", exact: true }).filter({ visible: true }).last(), { label: "Hollow it", after: 2500 });
  const jarId = (await objs()).at(-1).id;
  await openLid(jarId);
  await clickOn(page, txt("Screw on"), { label: "Screw on", hold: 900, after: 1000 });
  await pointAt(page, txt("Screw in"), { label: "Screw in: a threaded plug", hold: 1800 });
  const std = page.getByRole("combobox").filter({ visible: true });
  if (await std.count()) { await std.first().scrollIntoViewIfNeeded(); await pointAt(page, std.first(), { label: "Bottle and jar presets", hold: 2200 }); }
  await shot("jar-panel");
  await makeLidUI();
  await closeLid();
  await deselect();
  await section(); await sleep(600);
  await zoom(W * 0.5, H * 0.45, 6, 1300);
  await shot("jar-cut");
  await finish();
};

S.BAYONET = async () => {
  const { lid, body } = await lidKind("BAYONET", "Bayonet", { bodyOpts: { jar: true } });
  const B = (await objs()).find((o) => o.id === body.id) ?? body;
  const seat = B.dimensions.height - (lid.dimensions.height - 2);
  await flipOn(lid, B, seat + 3, { n: 7 });
  const tw = async (k, fn) => { for (let i = 1; i <= k; i++) { const t = i / k, e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; await upd({ id: lid.id, ...fn(e) }); await sleep(25); } };
  await tw(8, (e) => ({ elevation: seat + 3 - 3 * e }));
  await tw(14, (e) => ({ rotation: -30 * e }));
  await shot("bayonet");
  await finish();
};

S["FLIP-TOP"] = async () => {
  const { lid } = await lidKind("FLIP-TOP", "Screw on", { bodyOpts: { jar: true }, extra: async () => { const f = lbl("Flip-top"); await f.scrollIntoViewIfNeeded(); await clickOn(page, f, { label: "Flip-top", hold: 900, after: 900 }); } });
  await focus([lid.id], 4);
  await shot("fliptop");
  await finish();
};
S.TETHER = async () => {
  await lidKind("TETHER", "Screw on", { bodyOpts: { jar: true }, extra: async () => { const f = lbl("Tether"); await f.scrollIntoViewIfNeeded(); await clickOn(page, f, { label: "Tether", hold: 900, after: 900 }); } });
  await home(); await zoom(W * 0.55, H * 0.5, 4, 1200);
  await shot("tether");
  await finish();
};

S["PRINT CHECK"] = async () => {
  const b = await bin({});
  await lay.call("layerling_make_lid", { ids: [b], type: "plug" });
  const lid = await lidOf("Bin"); const x0 = lid.position.x;
  await lay.call("layerling_update_object", { id: lid.id, color: ORANGE, rotationX: 180, x: 0, z: 0, elevation: 26 });
  await select([]); await home();
  await start("PRINT CHECK");
  // put the lid back beside the bin, flat side down
  const tw = async (k, fn) => { for (let i = 1; i <= k; i++) { const t = i / k, e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; await upd({ id: lid.id, ...fn(e) }); await sleep(20); } };
  await tw(10, (e) => ({ elevation: 26 + 24 * e }));
  await tw(12, (e) => ({ x: x0 * e }));
  await tw(12, (e) => ({ rotationX: 180 - 180 * e }));
  await tw(10, (e) => ({ elevation: 50 - 50 * e }));
  await deselect();
  await clickOn(page, btn("Print check"), { label: "Print check", after: 2500 });
  await shot("printcheck");
  await finish(undefined, { drift: false });
};

S["PRINTING TIPS"] = async () => {
  const b = await bin({});
  await select([]); await home();
  await start("PRINTING TIPS");
  const file = page.getByRole("button", { name: /^File/ }).filter({ visible: true }).first();
  await clickOn(page, file, { label: "Export", after: 900 });
  await shot("file-menu");
  await sleep(1500);
  await page.keyboard.press("Escape"); await sleep(400);
  await openLid(b);
  const g = page.getByRole("textbox", { name: /Gap per side/i }).filter({ visible: true }).first();
  await typeInto(page, g, "0.25", { label: "Tight? Try 0.25" });
  await shot("gap025");
  await finish();
};

// ---------- run ----------
const want = process.argv.slice(2);
const order = ["HOOK", "LINEUP", "WHY GAPS VARY", "FIT TEST", "BREAKAWAY BASE", "READ THE TEST", "TIGHT OR LOOSE", "OVER THE TOP", "BOTH SIDES", "FLAT", "SLIDE-IN",
  "KEEP IT SHUT", "HANDLE_TAB", "HANDLE_NOTCH", "MAGNETS", "MAGNET TIPS", "HINGE", "HINGE TYPES", "LATCHES", "ROUND JARS", "BAYONET", "FLIP-TOP", "TETHER", "PRINT CHECK", "PRINTING TIPS"];
for (const name of want.length ? want : order) {
  try { await reset(); await S[name](); }
  catch (e) { console.log(`FAIL ${name}: ${String(e.message || e).split("\n")[0]}`); await shot(`fail-${name}`); try { await rec?.stop(path.join(OUT, `${name}.mp4`)); } catch {} }
  rec = null;
}
await browser.close(); lay.close(); process.exit(0);
