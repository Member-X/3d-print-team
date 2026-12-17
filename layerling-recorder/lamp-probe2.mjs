import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/lamp-probe";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const shot = (n) => page.screenshot({ path: `${SH}/${n}.png` });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const dump = async (t) => console.log(`=== ${t}\n` + (await page.locator("aside").filter({ visible: true }).allInnerTexts()).join("\n---\n").slice(0, 2500));
try {
  await lay.call("layerling_create_shape", { kind: "loft", name: "Base loft", width: 110, depth: 110, height: 24 });
  let id = (await objs()).at(-1).id;
  await lay.call("layerling_select_objects", { ids: [id] }); await sleep(800);
  const sel = insp().locator(`xpath=.//*[normalize-space(text())="Top Outline"]/following::select[1]`).first();
  await sel.selectOption({ label: "Polygon" }); await sleep(1000);
  await dump("loft polygon top"); await shot("3-poly");
  // star
  await lay.call("layerling_create_shape", { kind: "star", name: "Star", width: 8, depth: 8, height: 2, position: { x: 100, z: 0 } });
  const sid = (await objs()).at(-1).id; await lay.call("layerling_select_objects", { ids: [sid] }); await sleep(800);
  await dump("star");
  await btn("Pattern").click(); await sleep(1200); await dump("pattern"); await shot("4-pattern");
  await page.keyboard.press("Escape"); await sleep(500);
  // cylinder + loft -> cut out panel
  await lay.call("layerling_create_shape", { kind: "cylinder", name: "Light", width: 59.5, depth: 59.5, height: 9, position: { x: 0, z: 0, elevation: 18 } });
  const cid = (await objs()).at(-1).id;
  await lay.call("layerling_select_objects", { ids: [cid, id] }); await sleep(800);
  await btn("Cut out").click(); await sleep(1200); await dump("cutout"); await shot("5-cutout");
  await page.keyboard.press("Escape"); await sleep(500);
  await lay.call("layerling_select_objects", { ids: [sid, id] }); await sleep(800);
  await btn("Punch").click(); await sleep(1200); await dump("punch"); await shot("6-punch");
  await page.keyboard.press("Escape"); await sleep(500);
  await btn("Hull").click().catch(()=>{}); await sleep(1200); await dump("hull"); await shot("7-hull");
  console.log("OBJS", (await objs()).map(o=>o.name).join(", "));
} catch (e) { console.error(e); await shot("err"); }
await browser.close(); lay.close();
