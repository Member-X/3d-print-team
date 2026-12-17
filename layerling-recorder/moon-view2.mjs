import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const PF = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-star-lamp/print-files";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/moon";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1400, height: 1000 });
try {
  const ids = {};
  for (const [n, x] of [["star-shade", -100], ["moon-shade-pointed", 0], ["moon-shade", 100]]) {
    const r = await lay.call("layerling_import_file", { fileName: n + ".stl", base64: fs.readFileSync(`${PF}/${n}.stl`).toString("base64"), timeoutMs: 60000 });
    ids[n] = r.imported[0].id;
    await lay.call("layerling_update_object", { id: ids[n], x, z: 0, color: "#e2e8f0" });
  }
  for (const [n, id] of Object.entries(ids)) {
    const o = (await lay.call("layerling_show_overhangs", { angle: 45, ids: [id] })).objects[0];
    console.log("OV", n, o.overhangAreaMm2, o.steepestOverhangAngle);
  }
  await lay.call("layerling_select_objects", { ids: [] });
  await lay.call("layerling_show_overhangs", { enabled: true, angle: 45 });
  await lay.call("layerling_capture_image", { face: "front" });
  await page.getByRole("button", { name: "Home view", exact: true }).filter({ visible: true }).first().click().catch(() => {});
  await sleep(500);
  await lay.call("layerling_capture_image", { face: "front" });
  await sleep(1200);
  await page.screenshot({ path: `${SH}/compare.png` });
} catch (e) { console.error(e); }
await browser.close(); lay.close();
