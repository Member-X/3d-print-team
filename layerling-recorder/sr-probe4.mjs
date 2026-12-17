// Probe: separate + lift stencil; rib error messages on tilted boxes (click the middle of the model).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sr";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const shot = async (n) => { await page.screenshot({ path: `${SHOTS}/${n}.png` }); console.log("SHOT", n); };
const clear = async () => { for (let i = 0; i < 3; i++) await page.keyboard.press("Escape"); const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); await sleep(300); };
const sel = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };
const box = async () => { const f = path.join(SHOTS, "_b.png"); await page.screenshot({ path: f }); return JSON.parse(execFileSync("python", ["objbox.py", f, 80, 140, 1500, 1010].map(String)).toString().trim() || "null"); };
const step = process.argv[2] || "lift";
if (step === "lift") {
  await clear();
  const p = await mk({ kind: "box", width: 130, depth: 50, height: 1.2, color: "#2f80c0" });
  const t = await mk({ kind: "text", text: "BOOK", width: 110, depth: 34, height: 1.2, hole: true, font: "Sans" });
  await lay.call("layerling_group_objects", { ids: [p, t] }); const g = await last();
  const r = await lay.call("layerling_separate_parts", { id: g }); const o = await objs();
  console.log("SEP", o.map((x) => `${x.name}:${x.dimensions.width.toFixed(0)}x${x.dimensions.depth.toFixed(0)}`).join(" "));
  const plate = o.reduce((a, b) => (a.dimensions.width > b.dimensions.width ? a : b));
  for (const x of o) if (x.id !== plate.id) await lay.call("layerling_update_object", { id: x.id, color: "#e8873a" });
  await sel([]); await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(600);
  const t0 = Date.now(); for (let e = 0; e <= 30; e += 2) await lay.call("layerling_update_object", { id: plate.id, elevation: e }); console.log("LIFT ms", Date.now() - t0);
  await sleep(500); await shot("lift");
} else {
  // tilted box errors: angle = rotationZ, view per case
  await clear();
  const ang = Number(process.argv[3]); const view = process.argv[4]; const elev = Number(process.argv[5] || 0);
  const b = await mk({ kind: "box", width: 50, depth: 30, height: 6, color: "#e8873a" });
  await lay.call("layerling_update_object", { id: b, rotationZ: ang }); await sel([b]);
  await page.locator('button[title^="Drop to workplane"]').first().click(); await sleep(600);
  if (elev) { await lay.call("layerling_update_object", { id: b, elevation: elev }); await sleep(300); }
  await sel([b]); await page.locator('button[title^="Support rib"]').filter({ visible: true }).first().click(); await sleep(1000);
  await lay.call("layerling_capture_image", { face: view }); await sleep(800);
  const bb = await box(); console.log("BOX", JSON.stringify(bb));
  const x = bb ? Math.round((bb[0] + bb[2]) / 2) : 960, y = bb ? Math.round((bb[1] + bb[3]) / 2) : 540;
  await page.mouse.click(x, y); await sleep(1500); await shot(`err-${ang}-${elev}`);
  const txt = (await page.locator(".support-rib-panel").innerText().catch(() => "")).replace(/\s+/g, " ").slice(0, 300);
  const toast = await page.evaluate(() => [...document.querySelectorAll("[role=status],.toast,.editor-toast")].map((e) => e.textContent.trim()).join(" | "));
  console.log("CLICK", x, y, "PANEL", txt, "TOAST", toast.slice(0, 200));
}
await browser.close(); lay.close();

