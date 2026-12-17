// Load the exported moon shade STL into a clean editor and screenshot it from a few angles.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const STL = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-star-lamp/print-files/moon-shade.stl";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/moon";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1200, height: 1200 });
try {
  const r = await lay.call("layerling_import_file", { fileName: "moon-shade.stl", base64: fs.readFileSync(STL).toString("base64"), timeoutMs: 60000 });
  console.log("IMPORT", JSON.stringify(r).slice(0, 200));
  await lay.call("layerling_select_objects", { ids: [] });
  for (const f of ["front", "front-right", "right", "back-left-top", "top"]) {
    await lay.call("layerling_capture_image", { face: f });
    await sleep(600);
    await page.getByRole("button", { name: "Home view", exact: true }).filter({ visible: true }).first().click().catch(() => {});
    await lay.call("layerling_capture_image", { face: f });
    await sleep(1200);
    await page.screenshot({ path: `${SH}/v-${f}.png`, clip: { x: 150, y: 120, width: 900, height: 1000 } });
  }
} catch (e) { console.error(e); }
await browser.close();
lay.close();
