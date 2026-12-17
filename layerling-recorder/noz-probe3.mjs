// probe: does capture_image(face) move the live camera? and zoomAt toward the groove ladder
import { Layerling, openEditor, zoomAt, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/noz-shots";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
await lay.call("layerling_open_project", { path: "H:/ClaudeStuff/3d-print-team/video-scripts/nozzle-04-vs-08/print-files/truss-phone-stand.lyl" });
await sleep(4000);
await lay.call("layerling_capture_image", { face: "left-front" });
await sleep(1000); await page.screenshot({ path: SH + "/q1.png" });
await lay.call("layerling_capture_image", { face: "right" });
await sleep(1000); await page.screenshot({ path: SH + "/q2.png" });
await browser.close(); lay.close();
