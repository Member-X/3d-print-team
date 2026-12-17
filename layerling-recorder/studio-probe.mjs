// Probe: open a Short's Studio edit page in the signed-in studio-profile and screenshot it.
import { createRequire } from "node:module";
const { chromium } = createRequire("H:/ClaudeStuff/3d-print-team/growkaz-stickman-studio/package.json")("playwright");
const [, , videoId, outDir] = process.argv;
const ctx = await chromium.launchPersistentContext("D:/ClaudeWork/studio-profile", {
  channel: "chrome", headless: false, viewport: { width: 1400, height: 1000 },
  ignoreDefaultArgs: ["--enable-automation"], args: ["--no-first-run"],
});
const page = ctx.pages()[0] || await ctx.newPage();
await page.goto(`https://studio.youtube.com/video/${videoId}/edit`, { waitUntil: "domcontentloaded" });
await page.waitForTimeout(8000);
console.log("URL", page.url());
console.log("TITLE", await page.title());
await page.screenshot({ path: `${outDir}/studio-1.png` });
const hits = await page.evaluate(() => [...document.querySelectorAll("*")]
  .filter(e => e.childElementCount === 0 && /related video/i.test(e.textContent || ""))
  .map(e => e.tagName + "#" + e.id + "." + (e.className || "") + " :: " + e.textContent.trim().slice(0, 80)));
console.log("RELATED", JSON.stringify(hits.slice(0, 10)));
await ctx.close();
