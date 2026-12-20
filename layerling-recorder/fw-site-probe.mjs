// fw-site-probe.mjs: can the headless recorder browser open each site for the first-week video? Screenshot + title per URL.
import { createRequire } from "node:module";
const require = createRequire("H:/ClaudeStuff/3d-print-team/growkaz-stickman-studio/package.json");
const { chromium } = require("playwright");
import fs from "fs";
const OUT = "H:/ClaudeStuff/3d-print-team/video-scripts/first-week-3d-printer/footage/probe/";
fs.mkdirSync(OUT, { recursive: true });
const urls = [
  ["makerworld", "https://makerworld.com/en"],
  ["printables", "https://www.printables.com/"],
  ["thingiverse", "https://www.thingiverse.com/"],
  ["thangs", "https://thangs.com/"],
  ["mw-cableclip", "https://makerworld.com/en/models/497349"],
];
const headed = process.argv.includes("--headed");
const browser = await chromium.launch({ channel: "chrome", headless: !headed });
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: "en-US" });
for (const [name, url] of urls) {
  const p = await ctx.newPage();
  let status = "?";
  try { const r = await p.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 }); status = r ? r.status() : "none"; await p.waitForTimeout(6000); }
  catch (e) { status = "ERR " + e.message.split("\n")[0]; }
  const title = await p.title().catch(() => "");
  await p.screenshot({ path: OUT + `${name}${headed ? "-headed" : ""}.png` }).catch(() => {});
  console.log(`${name}\t${status}\t${title}`);
  await p.close();
}
await browser.close();
