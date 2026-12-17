// Stocking Short probe 4: build the finished stocking with MCP, assemble lid on box, test lid-lift update rate.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sg";
const LIDS = "H:/ClaudeStuff/3d-print-team/video-scripts/shaped-boxes-lids/samples/lids";
const W = 1080, H = 1920;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, scale: 1, screen: { width: 3000, height: 3000 } });
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
try {
  const r1 = await lay.call("layerling_import_file", { fileName: "stocking-body.svg", text: fs.readFileSync(`${LIDS}/stocking-body.svg`, "utf8") });
  console.log("IMPORT1", JSON.stringify(r1).slice(0, 400));
  const r2 = await lay.call("layerling_import_file", { fileName: "stocking-cuff.svg", text: fs.readFileSync(`${LIDS}/stocking-cuff.svg`, "utf8") });
  console.log("IMPORT2", JSON.stringify(r2).slice(0, 400));
  let o = await objs(); console.log("OBJ0", JSON.stringify(o[0]).slice(0, 600));
  const body = r1.imported[0].id, cuff = r2.imported[0].id;
  await lay.call("layerling_update_object", { id: body, color: "#dc2626" });
  await lay.call("layerling_update_object", { id: cuff, color: "#ffffff", x: 10 + 11.2, elevation: 4 });
  await lay.call("layerling_select_objects", { ids: [] });
  await lay.call("layerling_capture_image", { face: "top" }); await lay.call("layerling_saved_view", { frame: true }); await sleep(1200);
  for (let i = 0; i < 3; i++) { await page.locator('button[aria-label="Zoom out"]').first().click(); await sleep(250); }
  await sleep(600); await shot("31-top-corner-rule");
  o = await objs(); console.log("POS", JSON.stringify(o.map((q) => [q.name, q.position, q.dimensions.width, q.dimensions.depth])));
} catch (e) { console.log("ERR", e.message); }
await shot("30-mcp-import");
await browser.close(); lay.close(); process.exit(0);
