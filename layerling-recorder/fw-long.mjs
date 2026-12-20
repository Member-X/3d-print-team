// Footage for "Your First Week With a 3D Printer" (Layerling, 16:9). Two short clips used inside Remotion beats:
//   designtool: a box, a second box stacked on top, a cylinder set to Hole, Group cuts it.
//   cableclip:  a box, a slot set to Hole, Group = cable clip, File > Export, then a short test piece split off.
// Usage (from layerling-recorder/): node fw-long.mjs [designtool] [cableclip]
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/first-week-3d-printer";
const OUT = path.join(PROJ, "footage", "layerling"); fs.mkdirSync(OUT, { recursive: true });
const W = 1920, H = 1080;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, screen: { width: 3000, height: 3000 } });
const call = (n, a = {}) => lay.call(n, a);
const objs = async () => (await call("layerling_list_objects")).objects;
const idOf = (r) => r?.id ?? r?.object?.id;
const fc = (fn, arg) => page.evaluate(fn, arg);
await page.addStyleTag({ content: `.transform-overlay{display:none!important}` });
// hide the "added by MCP" / update toasts so only the design shows
await page.evaluate(() => setInterval(() => { for (const e of document.querySelectorAll("div,span,p,button")) { const t = (e.textContent || "").trim(); if (e.children.length < 6 && t.length < 90 && (/by MCP/.test(t) || /^MCP /.test(t) || /^Update available/.test(t) || /into \d+ bodies/.test(t))) { (e.closest("[role=status]") || e.parentElement || e).style.visibility = "hidden"; } } }, 120));
const select = async (ids) => { await call("layerling_select_objects", { ids }); await sleep(400); };
const ribbon = (name) => page.locator(`button[title^="${name}"], button[aria-label^="${name}"]`).filter({ visible: true }).first();
const lab = (t, x = W * 0.42, y = H * 0.88) => fc(([t, x, y]) => t ? window.__fc?.label(t, { x, y, width: 0, height: 0 }) : window.__fc?.label(null), [t, x, y]);
const cap = async (t, ms = 1800) => { await lab(t); await sleep(ms); await lab(null); };
async function reset() {
  for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(100); }
  const o = await objs(); if (o.length) await call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await fc(() => { window.__fc?.ring(null); window.__fc?.label(null); }); await sleep(300);
}
async function view(face = "front-right-top") { await call("layerling_capture_image", { face }); await sleep(400); }
async function zoomTo(ticks) { await zoomAt(page, W * 0.42, H * 0.55, { ticks, ms: 500, cursor: false }); await sleep(200); }
let rec = null;
async function start(name) { rec = await startRecording(page, path.join(OUT, "frames", name)); await sleep(300); }
async function stop(name) { await fc(() => { window.__fc?.ring(null); window.__fc?.label(null); }); const info = await rec.stop(path.join(OUT, `${name}.mp4`), { tail: 0.4 }); fs.rmSync(path.join(OUT, "frames", name), { recursive: true, force: true }); console.log(`CLIP ${name} ${info.seconds.toFixed(1)}s`); }
const drift = async (ms, dx = 60) => orbit(page, { from: { x: W * 0.3, y: H * 0.9 }, dx, ms });

const SCENES = {
  async designtool() {
    await reset();
    // frame the finished shapes first, then clear them so the take starts empty with the camera already right
    await call("layerling_create_shape", { kind: "box", width: 60, depth: 40, height: 20 }); await call("layerling_create_shape", { kind: "box", width: 30, depth: 40, height: 20, elevation: 20, x: -15 });
    await view(); await sleep(400); await zoomAt(page, W * 0.42, H * 0.55, { ticks: -5, ms: 300, cursor: false }); await reset();
    await start("designtool");
    await cap("Start with a box", 1200);
    const a = idOf(await call("layerling_create_shape", { kind: "box", width: 60, depth: 40, height: 20, color: "#2f8fdd" })); await sleep(900);
    await cap("Stack a second box on top", 1000);
    const b = idOf(await call("layerling_create_shape", { kind: "box", width: 30, depth: 40, height: 20, elevation: 20, x: -15, color: "#2f8fdd" })); await sleep(900);
    await cap("Add a cylinder and set it to Hole", 1000);
    const c = idOf(await call("layerling_create_shape", { kind: "cylinder", width: 16, depth: 16, height: 60, x: 15, z: 0, hole: true })); await sleep(1200);
    await select([a, b, c]);
    await clickOn(page, ribbon("Group"), { label: "Group: the hole cuts through", hold: 700, after: 1500 });
    await select([]); await drift(2500); await sleep(600);
    await stop("designtool");
  },
  async cableclip() {
    await reset(); await view(); await zoomTo(22);
    await start("cableclip");
    await cap("A box: 30 × 20 × 15 mm", 1400);
    const a = idOf(await call("layerling_create_shape", { kind: "box", width: 30, depth: 20, height: 15, color: "#e0a030" })); await sleep(1000);
    await cap("A slot for the cable, set to Hole", 1200);
    const s = idOf(await call("layerling_create_shape", { kind: "box", width: 40, depth: 5, height: 11, elevation: 6, hole: true })); await sleep(1400);
    await select([a, s]);
    await clickOn(page, ribbon("Group"), { label: "Group", hold: 600, after: 1200 });
    await select([]); await cap("A cable clip", 1600); await drift(2200, 50);
    // export: open File and point at the Export entry
    const file = ribbon("File");
    await clickOn(page, file, { label: "File", hold: 500, after: 900 });
    const exp = page.locator('button[title^="Export"]').filter({ visible: true }).first();
    if (await exp.count()) { await clickOn(page, exp, { label: "Export", hold: 500, after: 1200 }); await lab("Save it as STL or 3MF for your slicer", W * 0.3, H * 0.9); await sleep(2600); await lab(null); }
    else console.log("  no Export entry found");
    for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(250); }
    await sleep(400);
    // test piece: a 6 mm section through the slot, moved to the side
    await cap("Test piece: a short section through the slot", 900);
    const g = (await objs()).at(-1).id;
    await call("layerling_split_objects", { ids: [g], axis: "x", position: 9, timeoutMs: 60000 }); await sleep(800);
    const parts = await objs(); const small = parts.reduce((m, o) => (o.dimensions.width < m.dimensions.width ? o : m));
    console.log("  parts", JSON.stringify(parts.map((o) => [o.name, o.dimensions.width, o.position.x])));
    await call("layerling_update_object", { id: small.id, x: small.position.x + 16 }); await sleep(1200);
    await lab("Prints in minutes"); await drift(2500, -50); await lab(null);
    await stop("cableclip");
  },
};
for (const n of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SCENES)) await SCENES[n]();
await browser.close(); process.exit(0);
