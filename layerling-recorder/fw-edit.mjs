// "Your First Week" extra footage for 5:12-5:28 (16:9):
//   importstl: File > Import, our own cable clip STL comes in (made here first, never a downloaded model).
//   editclip:  the imported clip gets a screw hole, a second slot and a name on top.
// Usage (from layerling-recorder/): node fw-edit.mjs [makestl] [importstl] [editclip]
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/first-week-3d-printer";
const OUT = path.join(PROJ, "footage", "layerling"); fs.mkdirSync(OUT, { recursive: true });
const STL = path.join(OUT, "cable-clip.stl").replace(/\\/g, "/");
const W = 1920, H = 1080;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, screen: { width: 3000, height: 3000 } });
const call = (n, a = {}) => lay.call(n, a);
const objs = async () => (await call("layerling_list_objects")).objects;
const idOf = (r) => r?.id ?? r?.object?.id ?? r?.imported?.[0]?.id;
const fc = (fn, arg) => page.evaluate(fn, arg);
await page.addStyleTag({ content: `.transform-overlay{display:none!important}` });
await page.evaluate(() => setInterval(() => { for (const e of document.querySelectorAll("div,span,p,button")) { const t = (e.textContent || "").trim(); if (e.children.length < 6 && t.length < 90 && (/by MCP/.test(t) || /^MCP /.test(t) || /^Update available/.test(t) || /into \d+ bodies/.test(t) || /^Imported/.test(t))) { (e.closest("[role=status]") || e.parentElement || e).style.visibility = "hidden"; } } }, 120));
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
const importClip = async () => { const r = await call("layerling_import_file", { fileName: "cable-clip.stl", base64: fs.readFileSync(STL).toString("base64"), color: "#e0a030", timeoutMs: 60000 }); const id = idOf(r); await call("layerling_update_object", { id, x: 0, z: 0 }); const o = (await objs()).find((x) => x.id === id); console.log("  clip", JSON.stringify([o?.position, o?.dimensions])); return id; };

const SCENES = {
  async probe() {
    await reset();
    const clip = await importClip();
    const h = idOf(await call("layerling_create_shape", { kind: "cylinder", width: 4, depth: 4, height: 30, x: -10, z: 0, hole: true }));
    for (const o of await objs()) console.log(" ", o.name, JSON.stringify(o.position), JSON.stringify(o.dimensions), JSON.stringify(o.rotation ?? null));
    for (const face of ["top", "front"]) { await view(face); await zoomTo(14); await page.screenshot({ path: `C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/rev3/probe-${face}.png` }); }
    await reset();
  },
  async makestl() {
    await reset();
    const a = idOf(await call("layerling_create_shape", { kind: "box", width: 30, depth: 20, height: 15 }));
    const s = idOf(await call("layerling_create_shape", { kind: "box", width: 40, depth: 5, height: 11, elevation: 6, hole: true }));
    await call("layerling_group_objects", { ids: [a, s] });
    const r = await call("layerling_export_mesh", { path: STL, format: "stl", overwrite: true });
    console.log("STL", JSON.stringify(r).slice(0, 200));
    await reset();
  },
  async importstl() {
    await reset();
    // frame with the clip in place, then clear so the take starts empty
    await importClip(); await view(); await zoomTo(22); await reset();
    await start("importstl");
    await cap("A downloaded model, saved as an STL file", 1600);
    await clickOn(page, ribbon("File"), { label: "File", hold: 500, after: 800 });
    const imp = page.locator('button[title^="Import"]').filter({ visible: true }).first();
    if (await imp.count()) await clickOn(page, imp, { label: "Import", hold: 500, after: 2200 });
    else console.log("  no Import entry found");
    for (let i = 0; i < 3; i++) { await page.keyboard.press("Escape"); await sleep(200); }
    const id = await importClip(); await sleep(400);
    console.log("  imported", id);
    await cap("cable-clip.stl, ready to change", 2200);
    await drift(2600, 50); await sleep(500);
    await stop("importstl");
  },
  async editclip() {
    await reset();
    const clip = await importClip(); await view(); await zoomTo(15);
    await start("editclip");
    await sleep(600);
    await cap("Add a hole for a screw", 1000);
    const h = idOf(await call("layerling_create_shape", { kind: "cylinder", width: 4, depth: 4, height: 30, x: -8, z: 6, hole: true })); await sleep(1200);
    await cap("Cut a slot", 1000);
    const sl = idOf(await call("layerling_create_shape", { kind: "box", width: 5, depth: 30, height: 6, x: 9, elevation: 0, hole: true })); await sleep(1200);
    await cap("Put your name on it", 1000);
    const tx = idOf(await call("layerling_create_shape", { kind: "text", text: "MINE", width: 22, depth: 6, height: 1.2, elevation: 15, z: -6, color: "#2f6fdd" })); await sleep(1200);
    console.log("  ids", clip, h, sl, tx);
    await select([clip, h, sl]);
    await clickOn(page, ribbon("Group"), { label: "Group", hold: 600, after: 1200 });
    await select([]); await cap("Your own version", 1600); await drift(2600, 50); await sleep(400);
    await stop("editclip");
  },
};
for (const n of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SCENES)) await SCENES[n]();
await browser.close(); process.exit(0);
