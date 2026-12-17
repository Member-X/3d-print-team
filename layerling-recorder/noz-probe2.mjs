// probe camera: home + zoom out + orbit around to the front; also the wave design
import fs from "node:fs";
import { Layerling, openEditor, orbit, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/noz-shots";
const W = 1920, H = 1080;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
await lay.call("layerling_open_project", { path: "H:/ClaudeStuff/3d-print-team/video-scripts/nozzle-04-vs-08/print-files/truss-phone-stand.lyl" });
await sleep(4000);
console.log("home btns", await btn("Home view").count(), await btn("Zoom out").count());
await btn("Home view").click(); await sleep(1200);
await page.screenshot({ path: SH + "/c0.png" });
for (let i = 0; i < 2; i++) { await btn("Zoom out").click(); await sleep(300); }
await page.screenshot({ path: SH + "/c1.png" });
await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.5, dy: 0, ms: 1500 });
await sleep(500); await page.screenshot({ path: SH + "/c2.png" });
console.log(JSON.stringify(await lay.call("layerling_saved_view", {})));
await browser.close(); lay.close();
