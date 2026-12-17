import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/jp";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
await lay.call("layerling_create_shape", { kind: "box", width: 300, depth: 90, height: 40, color: "#3b82f6" });
await lay.call("layerling_capture_image", { face: "top" }); await sleep(800);
for (let i = 0; i < 6; i++) { await page.mouse.move(800, 560); await page.mouse.wheel(0, 120); await sleep(80); }
await sleep(800); await page.screenshot({ path: `${SH}/p6-top.png` });
await browser.close(); lay.close(); process.exit(0);
