// Builds the droopy Christmas tree cookie cutter in Layerling from video-scripts/cookie-cutter-tree/print-files/tree.svg
// and exports tree-cutter.stl + tree-cutter.lyl. Defaults: wall 1.2, height 15, rim 4, rim height 2, cutting edge 0.4.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const PF = "H:/ClaudeStuff/3d-print-team/video-scripts/cookie-cutter-tree/print-files";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 1000 });
try {
  const imp = await lay.call("layerling_import_file", { fileName: "tree.svg", text: fs.readFileSync(`${PF}/tree.svg`, "utf8"), timeoutMs: 60000 });
  const id = imp.imported[0].id;
  console.log("IMPORTED", JSON.stringify(imp.imported[0]).slice(0, 300));
  const cc = await lay.call("layerling_cookie_cutter", { ids: [id], timeoutMs: 90000 });
  console.log("CUTTER", JSON.stringify(cc).slice(0, 600));
  const objs = (await lay.call("layerling_list_objects")).objects;
  console.log("OBJS", JSON.stringify(objs.map((o) => [o.name, o.kind, o.dimensions])));
  const pc = await lay.call("layerling_check_print", { ids: objs.map((o) => o.id) }).catch((e) => ({ err: e.message }));
  console.log("CHECK", JSON.stringify(pc).slice(0, 700));
  const est = await lay.call("layerling_estimate_print", {}).catch((e) => ({ err: e.message }));
  console.log("EST", JSON.stringify(est).slice(0, 400));
  console.log("EXPORT", JSON.stringify(await lay.call("layerling_export_mesh", { format: "stl", ids: objs.map((o) => o.id), path: `${PF}/tree-cutter.stl`, timeoutMs: 120000 })).slice(0, 300));
  await lay.call("layerling_save_project", { path: `${PF}/tree-cutter.lyl`, overwrite: true }).catch((e) => console.log("save", e.message));
  for (const f of ["top", "front-right-top"]) { await lay.call("layerling_capture_image", { face: f }); await sleep(1200); await page.screenshot({ path: `${SH}/cutter-${f}.png` }); }
} catch (e) { console.error(e); await page.screenshot({ path: `${SH}/cutter-err.png` }); }
await browser.close(); lay.close();
