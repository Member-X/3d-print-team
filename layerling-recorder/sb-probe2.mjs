// Probe 2: open stacking-box-v2.lyl, list objects (name, id, position, rotation, size), screenshot.
import { Layerling, openEditor, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
await lay.call("layerling_open_project", { path: "H:/ClaudeStuff/3d-print-team/video-scripts/stacking-box-tutorial/print-files/stacking-box-v2.lyl" });
await sleep(4000);
const o = (await lay.call("layerling_list_objects")).objects;
for (const q of o) console.log(q.name, "|", q.id, "|", JSON.stringify(q.position), JSON.stringify(q.rotation), JSON.stringify(q.dimensions));
await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(800);
await page.screenshot({ path: "C:/Users/steve/.claude/jobs/1c97ff31/tmp/sb/v2.png" });
await browser.close(); lay.close(); process.exit(0);
