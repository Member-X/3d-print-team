// Read-only look at the public layerling.com editor in a NORMAL window (focus mode off): gear, Workplane, Printer play, version.
import { createRequire } from "node:module";
const require = createRequire("H:/ClaudeStuff/3d-print-team/growkaz-stickman-studio/package.json");
const { chromium } = require("playwright");
const OUT = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/fitwhere";
const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=default", "--enable-gpu"] });
const page = await (await browser.newContext({ viewport: { width: 1080, height: 1920 }, screen: { width: 3000, height: 3000 } })).newPage();
await page.goto("https://layerling.com/?editor=1", { waitUntil: "domcontentloaded" }); await page.waitForTimeout(8000);
const gear = page.locator('button[aria-label="Workspace settings"]').filter({ visible: true }).first();
console.log("gear", JSON.stringify(await gear.boundingBox()));
console.log("version", await page.evaluate(() => (document.body.innerText.match(/v\d+\.\d+\.\d+/g) || []).join(",")));
await page.screenshot({ path: `${OUT}/live-normal.png` });
await gear.click(); await page.waitForTimeout(900);
await page.getByRole("button", { name: "Workplane", exact: true }).first().click(); await page.waitForTimeout(700);
await page.screenshot({ path: `${OUT}/live-workplane.png` });
for (const n of ["Printer play", "Test pin on a breakaway base", "Make fit test", "mm per side"]) console.log(n, await page.getByText(n, { exact: false }).count());
await browser.close();
