// Probe for the stocking Short: portrait editor, find the Sketch entry + Import SVG, screenshot each step.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sg";
fs.mkdirSync(SHOTS, { recursive: true });
const W = 1080, H = 1920;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, scale: 1, screen: { width: 3000, height: 3000 } });
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const btns = async (filter) => (await page.locator("button").filter({ visible: true }).evaluateAll((els) => els.map((e) => (e.getAttribute("aria-label") || e.getAttribute("title") || e.textContent || "").trim().slice(0, 50)))).filter((t) => t && (!filter || filter.test(t)));
await shot("01-start");
console.log("BUTTONS", JSON.stringify(await btns()));
const sk = page.locator('button[title^="Sketch"], button[aria-label^="Sketch"]').filter({ visible: true }).first();
console.log("sketch btn count", await sk.count());
if (await sk.count()) { await sk.click(); await sleep(1500); await shot("02-sketch"); console.log("AFTER SKETCH", JSON.stringify(await btns())); }
const ex = page.locator("button").filter({ hasText: /^\s*Extrude sketch\s*$/ }).filter({ visible: true }).first();
if (await ex.count()) { await ex.click(); await sleep(1800); await shot("03-extrude-sketch"); console.log("AFTER EXTRUDE", JSON.stringify(await btns())); }
const imp = page.locator("button").filter({ hasText: /Import SVG/ }).filter({ visible: true }).first();
console.log("import svg count", await imp.count(), await page.locator('[title*="SVG"], [aria-label*="SVG"]').count());
await browser.close(); lay.close(); process.exit(0);
