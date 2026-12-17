// Probe for the stencil bridges + support rib video: build masters, run both tools, screenshot.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sr";
fs.mkdirSync(SHOTS, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const shot = async (n) => { await page.screenshot({ path: `${SHOTS}/${n}.png` }); console.log("SHOT", n); };
const clear = async () => { const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); };
const mode = process.argv[2] || "stencil";
await clear();
if (mode === "stencil") {
  const plate = await mk({ kind: "box", width: 130, depth: 50, height: 1.5, color: "#2f80c0" });
  const txt = await mk({ kind: "text", text: "BOOK", width: 110, depth: 34, height: 1.5, hole: true, font: process.argv[3] || "Sans" });
  await lay.call("layerling_group_objects", { ids: [plate, txt] }); const g = await last();
  await lay.call("layerling_capture_image", { face: "top" }); await sleep(800); await shot("stencil-before");
  const r = await lay.call("layerling_stencil_bridges", { ids: [g] }); console.log("BRIDGES", JSON.stringify({...r, object: undefined}));
  await lay.call("layerling_select_objects", { ids: [] });
  await lay.call("layerling_capture_image", { face: "top" }); await sleep(800); await shot("stencil-after");
  await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(800); await shot("stencil-after-3d");
} else {
  // J hook: stem + bottom + tip, then tilt onto one edge
  const C = "#e8873a";
  const a = await mk({ kind: "box", width: 8, depth: 20, height: 60, x: 0, color: C });
  const b = await mk({ kind: "box", width: 32, depth: 20, height: 8, x: 20, elevation: 52, color: C });
  const c = await mk({ kind: "box", width: 8, depth: 20, height: 20, x: 32, elevation: 52, color: C });
  await lay.call("layerling_group_objects", { ids: [a, b, c] }); const g = await last();
  await lay.call("layerling_update_object", { id: g, name: "Hook" });
  await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(800); await shot("hook-upright");
  const tilt = Number(process.argv[3] || 45);
  await lay.call("layerling_update_object", { id: g, rotationZ: tilt }); await sleep(600); await lay.call("layerling_select_objects", { ids: [g] }); await sleep(300); await page.locator('button[title^="Drop to workplane"], button[aria-label^="Drop to workplane"]').first().click().catch((e) => console.log("DROPBTN", e.message)); await sleep(800);
  const o = (await objs()).find((x) => x.id === g); console.log("HOOK", JSON.stringify(o).slice(0, 400));
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(800); await shot("hook-tilted");
  try { await lay.call("layerling_show_overhangs", { enabled: true }); await sleep(800); await shot("hook-overhang"); await lay.call("layerling_show_overhangs", { enabled: false }); } catch (e) { console.log("OVH", e.message); }
  const r = await lay.call("layerling_support_rib", { targetId: g, targetFace: process.argv[4] || "bottom" }).catch((e) => ({ err: e.message }));
  console.log("RIB", JSON.stringify(r).slice(0, 600));
  await lay.call("layerling_select_objects", { ids: [] });
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(800); await shot("hook-rib");
  await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(800); await shot("hook-rib-3d");
}
await browser.close(); lay.close();



