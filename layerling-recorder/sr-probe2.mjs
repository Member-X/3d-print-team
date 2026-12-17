// UI flow probe: Support rib via the ribbon + clicking the lower face from below.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sr";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const shot = async (n) => { await page.screenshot({ path: `${SHOTS}/${n}.png` }); console.log("SHOT", n); };
const o0 = await objs(); if (o0.length) await lay.call("layerling_delete_objects", { ids: o0.map((x) => x.id) });
const C = "#e8873a";
const a = await mk({ kind: "box", width: 8, depth: 20, height: 50, x: 0, color: C });
const b = await mk({ kind: "box", width: 30, depth: 20, height: 8, x: 19, elevation: 42, color: C });
const c = await mk({ kind: "box", width: 8, depth: 20, height: 16, x: 30, elevation: 42, color: C });
await lay.call("layerling_group_objects", { ids: [a, b, c] }); const g = await last();
await lay.call("layerling_update_object", { id: g, name: "Hook", rotationZ: 45 }); await sleep(500);
await lay.call("layerling_select_objects", { ids: [g] }); await sleep(300);
await page.locator('button[title^="Drop to workplane"], button[aria-label^="Drop to workplane"]').first().click(); await sleep(800);
const rb = page.locator('button[title^="Support rib"], button[aria-label^="Support rib"]').filter({ visible: true }).first();
console.log("RIBBTN", await rb.count()); await rb.click(); await sleep(1200);
const view = process.argv[2] || "front-left-bottom";
await lay.call("layerling_capture_image", { face: view }); await sleep(900);
await shot("ui-rib-view");
const x = Number(process.argv[3] || 0), y = Number(process.argv[4] || 0);
if (x) {
  await page.mouse.click(x, y); await sleep(1500); await shot("ui-rib-picked");
  const txt = await page.locator(".support-rib-panel").innerText().catch(() => "");
  console.log("PANEL", txt.replace(/\s+/g, " ").slice(0, 500));
  const cr = page.locator(".support-rib-panel button", { hasText: /^Create$/ }).first();
  if (await cr.count()) { await cr.click(); await sleep(2000); }
  await lay.call("layerling_select_objects", { ids: [] });
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(800); await shot("ui-rib-made");
  console.log("OBJS", (await objs()).map((o) => o.name).join(","));
}
await browser.close(); lay.close();
