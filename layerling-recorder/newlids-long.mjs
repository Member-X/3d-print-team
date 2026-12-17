// Footage for "New Ways to Close a 3D Printed Box" (Layerling 1.191 lid update, Long 16:9).
// One clip per voice section, real Layerling buttons + fake cursor. Usage: node newlids-long.mjs [SCENE ...]
// Clips -> video-scripts/layerling-new-lid-features/footage/<SCENE>.mp4 (Remotion fits each to its section).
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, caption, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-new-lid-features";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/newlid";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, "layerling-new-lid-features-voiceover.sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const txt = (t) => page.locator("button", { hasText: t }).filter({ visible: true }).first();
const lbl = (t) => page.locator("label", { hasText: t }).filter({ visible: true }).first();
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
  for (const name of ["Cancel", "Close lid"]) { const b = page.getByRole("button", { name, exact: true }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); }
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
async function start(name) { cur = name; rec = await startRecording(page, path.join(OUT, "frames", fsafe(name))); t0 = Date.now(); await sleep(300); }
async function finish(target = SLOT[cur]) {
  await fc(() => { window.__fc?.ring(null); window.__fc?.label(null); });
  let dir = 1;
  while ((Date.now() - t0) / 1000 < target + 0.3) {
    const left = target + 0.3 - (Date.now() - t0) / 1000;
    if (left > 1.2) { const ms = Math.min(3500, left * 1000); await orbit(page, { from: { x: W * 0.45, y: H * 0.88 }, dx: dir * W * 0.03 * (ms / 3500), ms }); dir = -dir; }
    else await sleep(Math.max(50, left * 1000));
  }
  const out = path.join(OUT, `${fsafe(cur)}.mp4`); const info = await rec.stop(out, { tail: 0.4 });
  fs.rmSync(path.join(OUT, "frames", fsafe(cur)), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(32)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
}

// ---------- shared setups ----------
const LINE = [["Slider box", { latches: 1, latchStyle: "slider" }, BLUE], ["Bolt box", { latches: 1, latchStyle: "bolt" }, ORANGE], ["Snap box", { latches: 1, latchStyle: "snap" }, TEAL],
  ["Turn box", { latches: 1, latchStyle: "turn" }, PURPLE], ["Draw box", { latches: 1, latchStyle: "draw" }, "#ef4444"], ["Hook box", { latches: 1, latchStyle: "hook" }, "#eab308"]];
/** A row of finished boxes, each with a different new latch; each lid lies behind its box, loose parts in front. */
async function lineup(list = LINE, gap = 115) {
  const x0 = -((list.length - 1) * gap) / 2;
  for (let i = 0; i < list.length; i++) {
    const [name, opt, color] = list[i];
    const id = await box({ name, x: x0 + i * gap, z: 0, color, w: 80, d: 60, h: 50 });
    try {
      await lay.call("layerling_make_lid", { ids: [id], type: "plug", centreOnPlate: false, ...opt });
      const all = await objs(); const lid = all.find((o) => o.name === `${name} lid`);
      if (lid) await upd({ id: lid.id, x: x0 + i * gap, z: -85 });
      for (const o of all.filter((o) => o.name.startsWith(name) && o.name !== name && o.name !== `${name} lid` && o.position && Math.abs(o.position.z) < 200 && !/body/i.test(o.name))) {
        // loose printed parts (sliders, clips) go in front of their box
        await upd({ id: o.id, x: x0 + i * gap, z: 55 }).catch(() => {});
      }
    } catch (e) { console.log("  lid failed", name, String(e).slice(0, 120)); }
  }
  await select([]); await home();
}

// ---------- scenes ----------
const S = {};
S.HOOK = async () => {
  await lineup([LINE[4], ["Hinge box", { hinge: true, hingeSnap: true }, BLUE], LINE[5]], 140);
  await view("front-right-top", 1); await cursor(false);
  await start("HOOK"); await orbit(page, { from: { x: W * 0.45, y: H * 0.8 }, dx: W * 0.18, ms: 7000 }); await zoom(W * 0.5, H * 0.5, 2, 2500); await finish();
};
S.LINEUP = async () => { // used for SETUP, RE-HOOK, WHICH ONE and OUTRO
  await lineup(); await view("front-right-top", 2); await cursor(false);
  await start("LINEUP"); await orbit(page, { from: { x: W * 0.3, y: H * 0.8 }, dx: W * 0.3, ms: 14000 }); await zoom(W * 0.5, H * 0.55, 2, 3000);
  await orbit(page, { from: { x: W * 0.6, y: H * 0.8 }, dx: -W * 0.3, ms: 14000 }); await finish(sj.sections.find((s) => s[0] === "WHICH ONE") ? 45 : 40);
};
S["THE BOX AND THE PREVIEW"] = async () => {
  await select([]); await home(); await cursor(true);
  await start("THE BOX AND THE PREVIEW");
  const id = await box({}); await select([id]); await sleep(1500);
  await clickOn(page, btn("Lid"), { label: "Lid", after: 2600 });
  await kind("Over the top"); await kind("Push in");
  await show(lbl("Show a preview beside the box")); await pointAt(page, lbl("Show a preview beside the box"), { label: "Show a preview beside the box", hold: 2200 });
  await finish();
};
async function latchPanel() { const id = await box({}); await openLidQuiet(id); await field("Latches", 1, "Latches: 1"); return id; }
S["LATCHES: THE PICTURE TILES"] = async () => {
  const id = await box({}); await openLidQuiet(id); await cursor(true);
  await start("LATCHES: THE PICTURE TILES");
  await kind("Push in"); await field("Latches", 1, "Latches: 1");
  for (const t of ["Clips", "Sliders", "Bolts", "Snap hooks", "Draw latches", "Turn buttons", "Hook clasps"]) await tile(t, 1300);
  await finish();
};
const zoomLatch = async (ticks = 4) => { await zoom(W * 0.36, H * 0.38, ticks, 1600); };
S["CLIPS, NOW PRINTED ON THE LID"] = async () => {
  await latchPanel(); await cursor(true);
  await start("CLIPS, NOW PRINTED ON THE LID");
  await tile("Clips"); await tick("Print the clips on the lid", 2600); await zoomLatch(); await finish();
};
S["SLIDERS AND BOLTS"] = async () => {
  await latchPanel(); await cursor(true);
  await start("SLIDERS AND BOLTS");
  await tile("Sliders"); await zoomLatch(); await sleep(6000);
  await zoom(W * 0.36, H * 0.38, -4, 1600); await tile("Bolts"); await zoomLatch(); await finish();
};
S["SNAP HOOKS"] = async () => {
  await latchPanel(); await cursor(true);
  await start("SNAP HOOKS"); await tile("Snap hooks"); await zoomLatch();
  await pointAt(page, await show(lbl("Undercut")), { label: "Undercut", hold: 2200 }); await finish();
};
S["A LATCH ON ANYTHING"] = async () => {
  await select([]); await home(); await cursor(true);
  await start("A LATCH ON ANYTHING");
  await caption(page, "Shape library › Enclosure parts › Latch", { x: W * 0.32, y: H * 0.88, hold: 2600 });
  await lay.call("layerling_create_shape", { kind: "latch", name: "Latch", x: 0, z: 0, color: ORANGE }); await sleep(1500);
  const L = (await objs()).at(-1); await select([L.id]); await zoom(W * 0.45, H * 0.5, 3, 1600);
  const sp = page.getByRole("button", { name: /Separate Parts/i }).filter({ visible: true }).first();
  if (await sp.count()) await clickOn(page, sp, { label: "Separate Parts", after: 2500 }); else console.log("  no Separate Parts button");
  await select([]); await finish();
};
S["TURN BUTTONS"] = async () => {
  await latchPanel(); await cursor(true);
  await start("TURN BUTTONS"); await tile("Turn buttons"); await zoomLatch();
  await pointAt(page, await show(lbl("Button length")), { label: "Button length", hold: 2200 }); await finish();
};
S["DRAW LATCHES"] = async () => {
  await latchPanel(); await cursor(true);
  await start("DRAW LATCHES"); await tile("Draw latches"); await zoomLatch(4);
  await pointAt(page, await show(lbl("Clamp")), { label: "Clamp", hold: 2400 }); await finish();
};
S["HOOK CLASPS"] = async () => {
  await latchPanel(); await cursor(true);
  await start("HOOK CLASPS"); await tile("Hook clasps"); await zoomLatch(8); await finish();
};
S["A HINGE THAT CLICKS ON"] = async () => {
  const id = await box({}); await openLidQuiet(id); await view("back-right-top", 1); await cursor(true);
  await start("A HINGE THAT CLICKS ON");
  await tick("Hinge", 2400);
  await tick("Snap-in hinge", 2600); await zoom(W * 0.4, H * 0.42, 5, 1600); await sleep(9000);
  await zoom(W * 0.4, H * 0.42, -5, 1600); await kind("Over the top"); await sleep(5000);
  await finish();
};
S["MAGNETS IN TWO CORNERS"] = async () => {
  const id = await box({}); await openLidQuiet(id); await view("top-front", 1); await cursor(true);
  await start("MAGNETS IN TWO CORNERS");
  await tick("Hinge", 1800); await tick("Magnets in the corners", 2600); await tick("Only the two corners opposite the hinge", 3000); await finish();
};
S["A SCREW JAR THAT CLOSES FLUSH"] = async () => {
  const id = await jar({}); await openLidQuiet(id); await view("front-right-top", 2); await cursor(true);
  await start("A SCREW JAR THAT CLOSES FLUSH");
  await kind("Screw on"); await tick("Body flush with the cap", 3200); await finish();
};
S["A SLIDING LID ON A SLOPE"] = async () => {
  let id;
  try { id = await box({ settings: { slopeEnd: 20 } }); } catch (e) { console.log("  slope box failed", String(e).slice(0, 160)); id = await box({}); }
  await openLidQuiet(id); await view("front-right-top", 1); await cursor(true);
  await start("A SLIDING LID ON A SLOPE"); await kind("Slide-in"); await sleep(1500); await finish();
};
S["PRINT CHECK AND PRINTING"] = async () => {
  const id = await box({ x: 60, z: 40 }); await openLidQuiet(id); await cursor(true);
  await start("PRINT CHECK AND PRINTING");
  await tick("Hinge", 1800);
  await clickOn(page, page.locator("button", { hasText: "Make lid" }).filter({ visible: true }).last(), { label: "Make lid", after: 6000 });
  await select([]); await zoom(W * 0.45, H * 0.5, -3, 1800);
  const pc = page.getByRole("button", { name: /Print check/i }).filter({ visible: true }).first();
  if (await pc.count()) await clickOn(page, pc, { label: "Print check", after: 5000 }); else console.log("  no Print check button");
  await finish();
};

const want = process.argv.slice(2); const names = want.length ? want : Object.keys(S);
for (const n of names) {
  if (!S[n]) { console.log("no scene", n); continue; }
  console.log("SCENE", n); await reset();
  try { await S[n](); } catch (e) { console.log("  FAILED", n, String(e).slice(0, 300)); try { await rec?.stop(path.join(OUT, `${n}.failed.mp4`)); } catch {} }
  await page.screenshot({ path: `${SHOTS}/end-${n.replace(/[^A-Za-z]/g, "_")}.png` });
}
await browser.close(); lay.close(); process.exit(0);
