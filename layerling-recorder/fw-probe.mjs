// fw-probe.mjs: what does the File button open in the current Layerling? List new visible controls + screenshot.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/fw";
fs.mkdirSync(SHOTS, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
await sleep(1000);
await lay.call("layerling_create_shape", { kind: "box", width: 30, depth: 20, height: 15 });
const vis = () => page.evaluate(() => [...document.querySelectorAll("button,[role=menuitem],a")].filter((b) => b.offsetParent).map((b) => (b.getAttribute("title") || b.getAttribute("aria-label") || b.textContent || "").trim().slice(0, 50)).filter(Boolean));
const before = new Set(await vis());
await page.locator('button[title^="File"]').first().click(); await sleep(1200);
console.log(JSON.stringify((await vis()).filter((t) => !before.has(t))));
await page.screenshot({ path: SHOTS + "/file.png" });
await browser.close(); process.exit(0);
