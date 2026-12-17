// Read-only: list the tools in the Split & Shape ribbon group on live layerling.com (normal window, nothing saved).
import { createRequire } from "node:module";
const require = createRequire("H:/ClaudeStuff/3d-print-team/growkaz-stickman-studio/package.json");
const { chromium } = require("playwright");
const OUT = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/fitwhere";
const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=default", "--enable-gpu"] });
const page = await (await browser.newContext({ viewport: { width: 1920, height: 1080 }, screen: { width: 3000, height: 3000 } })).newPage();
await page.goto("https://layerling.com/?editor=1", { waitUntil: "domcontentloaded" }); await page.waitForTimeout(8000);
const sec = page.locator('.toolbar-section[data-group="splitShape"]').first();
const list = async () => sec.locator("button").evaluateAll((bs) => bs.map((b) => (b.getAttribute("aria-label") || b.title || b.textContent || "").trim()).filter(Boolean));
console.log("RIBBON", JSON.stringify(await list()));
await sec.screenshot({ path: `${OUT}/split-ribbon.png` });
// open its dropdown / overflow if any
const more = sec.locator('button[aria-haspopup], button[aria-expanded]').first();
if (await more.count()) { await more.click(); await page.waitForTimeout(800);
  const menu = await page.locator('[role="menu"], [role="dialog"], .ribbon-flyout, .toolbar-flyout').filter({ visible: true }).first();
  console.log("MENU", JSON.stringify(await menu.locator("button,[role=menuitem]").evaluateAll((bs) => bs.map((b) => (b.getAttribute("aria-label") || b.title || b.textContent || "").trim().replace(/\s+/g, " ")).filter(Boolean))));
  await page.screenshot({ path: `${OUT}/split-menu.png` }); }
await browser.close();
