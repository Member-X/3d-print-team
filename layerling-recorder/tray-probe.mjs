// Probe: trace a picture in sketch mode -> body -> hollow. node tray-probe.mjs <png> <mode: dark|object> <tag>
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const [IMG, MODE = "dark", TAG = "t"] = process.argv.slice(2);
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/tray"; fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const btn = (n) => page.getByRole("button", { name: n, exact: true }).filter({ visible: true }).first();
const tab = (n) => page.getByRole("tab", { name: n, exact: true }).filter({ visible: true }).first();
const shot = (n) => page.screenshot({ path: `${SH}/${TAG}-${n}.png` });
const t0 = Date.now(); const T = (m) => console.log(((Date.now() - t0) / 1000).toFixed(1), m);
for (const o of (await lay.call("layerling_list_objects")).objects) await lay.call("layerling_delete_objects", { ids: [o.id] });
await tab("Sketch").click(); await sleep(1000); await btn("Extrude sketch").click(); await sleep(1500); await shot("01-sketch");
const [fc] = await Promise.all([page.waitForEvent("filechooser", { timeout: 8000 }), btn("Add Image").click()]);
await fc.setFiles(IMG); await sleep(2500); T("image added");
{ const lb = await page.getByText("Width", { exact: true }).filter({ visible: true }).first().boundingBox();
  const tag = await page.evaluate((cy) => { for (const i of document.querySelectorAll("input")) { const b = i.getBoundingClientRect(); if (i.offsetParent && b.y > cy && b.y < cy + 40 && b.x > 1500) { i.setAttribute("data-w","1"); return 1; } } return 0; }, lb.y);
  const w = page.locator('input[data-w="1"]'); await w.fill(process.env.WMM || "180"); await w.press("Enter"); await sleep(1500); }
await shot("02-image");
const tr = page.getByRole("button", { name: /^Trace/ }).filter({ visible: true }).first();
console.log("trace buttons", await page.getByRole("button", { name: /Trace/ }).filter({ visible: true }).allInnerTexts());
await tr.click(); await sleep(2500); T("trace open"); await shot("03-trace");
if (MODE === "object") { const o = page.getByText("Object", { exact: true }).filter({ visible: true }).first(); await o.click().catch(e => console.log("no Object", e.message)); await sleep(2500); await shot("04-object"); }
console.log("panel text:", (await page.locator("body").innerText()).match(/\d+ points · corners: \d+/g));
await btn("Apply").click().catch(e => console.log("no Apply", e.message)); await sleep(2500); T("applied"); await shot("05-applied");
await page.keyboard.press("Escape"); await sleep(500);
const fin = page.getByRole("button", { name: /Finish sketch/i }).filter({ visible: true }).first(); await fin.click().catch(e => console.log("no finish", e.message)); await sleep(4000); T("finished");
await shot("06-body"); const objs = (await lay.call("layerling_list_objects")).objects; console.log(JSON.stringify(objs.map(o => ({ id: o.id, name: o.name, type: o.type, size: o.size ?? o.dimensions }))));
const id = objs.at(-1).id; await lay.call("layerling_update_object", { id, height: 25 }).catch(e=>console.log("h",e.message)); await sleep(2500);
T("hollow start"); const hr = await lay.call("layerling_hollow_object", { id, thickness: 2.4, openings: "top", ...(process.env.DIVZ ? { dividersZ: +process.env.DIVZ } : {}), ...(process.env.DIVX ? { dividersX: +process.env.DIVX } : {}) }).catch(e => ({ err: e.message })); T("hollow done " + JSON.stringify(hr).slice(0, 300));
await sleep(3000); await lay.call("layerling_capture_image", { face: process.env.FACE || "front-right-top" }).catch(()=>{}); await sleep(1500); await shot("07-hollow");
console.log(JSON.stringify((await lay.call("layerling_list_objects")).objects.map(o => ({ name: o.name, size: o.size }))));
if (process.env.EXPORT) console.log("export", JSON.stringify(await lay.call("layerling_export_mesh", { format: "stl", path: process.env.EXPORT })).slice(0,200));
const ck = await lay.call("layerling_check_print", { ids: [id] }).catch(e => ({ err: e.message })); console.log("check", JSON.stringify(ck).slice(0, 600));
await browser.close(); process.exit(0);
