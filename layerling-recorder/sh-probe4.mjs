// Build all six finished boxes by MCP and screenshot each; list the objects each lid makes.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
import { builders } from "./sh-builds.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sh";
fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const B = builders(lay);
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const want = process.argv.slice(2);
for (const k of (want.length ? want : ["hex", "round", "heart", "cap", "star", "tri"])) {
  for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
  try { await B.all(k); } catch (e) { console.log("BUILD FAILED", k, e.message.split("\n")[0]); }
  const o = await objs(); console.log(k, JSON.stringify(o.map((x) => [x.name, x.kind, x.position ?? x.x])).slice(0, 600));
  await lay.call("layerling_select_objects", { ids: [] });
  await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(1200);
  await page.screenshot({ path: `${SH}/fin-${k}.png` });
}
await browser.close(); lay.close();
