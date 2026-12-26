// Set a Short's "Related video" in YouTube Studio, using the signed-in Chrome profile D:\ClaudeWork\studio-profile.
// Usage: node set-related.mjs <shortId> <relatedId> [shotDir] [--save] [--headless] [--channel "<channel name>"]
// --channel switches Studio to that channel first (e.g. "Jaxon's House") and switches back to
// TheLayersExplained-TV afterwards, so the scheduled Layers batches keep working.
// Without --save it stops before Save (dry run) and leaves Studio unchanged.
import { createRequire } from "node:module";
const { chromium } = createRequire("H:/ClaudeStuff/3d-print-team/growkaz-stickman-studio/package.json")("playwright");
const args = process.argv.slice(2);
const save = args.includes("--save");
const headless = args.includes("--headless");
const ci = args.indexOf("--channel");
const channel = ci >= 0 ? args[ci + 1] : null;
const [shortId, relatedId, shotDir = "."] = args.filter((a, i) => !a.startsWith("--") && !(ci >= 0 && i === ci + 1));
const HOME_CHANNEL = "TheLayersExplained-TV";
async function switchTo(page, name) {
  await page.goto("https://www.youtube.com/channel_switcher", { waitUntil: "domcontentloaded" });
  const item = page.locator("ytd-account-item-renderer", { hasText: name }).first();
  await item.waitFor({ timeout: 30000 });
  await item.click();
  await page.waitForTimeout(5000);
  console.log("CHANNEL", name);
}
const shot = (p, n) => p.screenshot({ path: `${shotDir}/related-${n}.png` });

import { execFileSync } from "node:child_process";
// Headless Chrome says "HeadlessChrome" and Studio refuses it, so send the normal Chrome user agent.
const ver = execFileSync("powershell", ["-NoProfile", "-Command", "(Get-Item \"C:/Program Files/Google/Chrome/Application/chrome.exe\").VersionInfo.ProductVersion"]).toString().trim();
const userAgent = `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${ver} Safari/537.36`;
const ctx = await chromium.launchPersistentContext("D:/ClaudeWork/studio-profile", {
  channel: "chrome", headless, ...(headless ? { userAgent } : {}), viewport: { width: 1400, height: 1000 },
  ignoreDefaultArgs: ["--enable-automation"], args: ["--no-first-run"],
});
const page = ctx.pages()[0] || await ctx.newPage();
try {
  if (channel) await switchTo(page, channel);
  await page.goto(`https://studio.youtube.com/video/${shortId}/edit`, { waitUntil: "domcontentloaded" });
  const trigger = page.locator("ytcp-dropdown-trigger", { hasText: "Related video" }).first();
  await trigger.waitFor({ timeout: 30000 });
  await trigger.scrollIntoViewIfNeeded();
  console.log("CURRENT", (await trigger.innerText()).replace(/\s+/g, " ").trim());
  await trigger.click();
  await page.waitForTimeout(2500);
  await shot(page, 1);
  // The picker dialog has a search box; search by video ID.
  const dialog = page.locator("tp-yt-paper-dialog:visible, ytcp-dialog:visible").last();
  const search = dialog.locator("input").first();
  await search.fill(relatedId);
  await search.press("Enter");
  await page.waitForTimeout(3000);
  await shot(page, 2);
  const items = dialog.locator("ytcp-entity-card, ytcp-video-pick-dialog-video-card, [role=listitem], .video-card");
  const n = await items.count();
  console.log("RESULTS", n);
  if (n < 1) throw new Error("no search result for " + relatedId);
  const label = (await items.first().innerText()).replace(/\s+/g, " ").trim();
  console.log("PICK", label.slice(0, 120));
  await items.first().click();
  await page.waitForTimeout(2000);
  console.log("NOW", (await trigger.innerText()).replace(/\s+/g, " ").trim());
  await shot(page, 3);
  if (save) {
    await page.locator("ytcp-button#save, #save").first().click();
    await page.waitForTimeout(4000);
    await shot(page, 4);
    console.log("SAVED");
  } else console.log("DRY_RUN: not saved");
} catch (e) {
  await shot(page, "error"); console.log("RELATED_FAILED:", e.message); process.exitCode = 1;
} finally {
  if (channel && channel !== HOME_CHANNEL) {
    try { await switchTo(page, HOME_CHANNEL); } catch (e) { console.log("SWITCH_BACK_FAILED:", e.message); process.exitCode = 1; }
  }
  await ctx.close();
}
