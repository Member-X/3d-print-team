// Stocking Short probe 2: Import SVG via the UI, finish sketch, find height field, Hollow + Lid controls.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sg";
const SVG = "H:/ClaudeStuff/3d-print-team/video-scripts/shaped-boxes-lids/samples/lids/stocking-body.svg";
fs.mkdirSync(SHOTS, { recursive: true });
const W = 1080, H = 1920;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, scale: 1, screen: { width: 3000, height: 3000 } });
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const btn = (name) => page.locator(`button[title^="${name}"], button[aria-label^="${name}"]`).filter({ visible: true }).first();
const txt = (re) => page.locator("button").filter({ hasText: re }).filter({ visible: true }).first();
const log = async (tag) => console.log(tag, JSON.stringify((await page.locator("button, label").filter({ visible: true }).evaluateAll((els) => els.map((e) => (e.getAttribute("aria-label") || e.getAttribute("title") || e.textContent || "").trim().slice(0, 40)))).filter(Boolean)));
try {
  await btn("Sketch").click(); await sleep(1200);
  await txt(/^\s*Extrude sketch\s*$/).click(); await sleep(1500);
  await btn("Import SVG").click(); await sleep(600); await shot("09-svg-menu");
  const item = page.locator("button, [role=menuitem]").filter({ hasText: /^\s*Import SVG\s*$/ }).filter({ visible: true }).last();
  console.log("menu item box", JSON.stringify(await item.boundingBox()));
  const [fc] = await Promise.all([page.waitForEvent("filechooser", { timeout: 8000 }), item.click()]);
  await fc.setFiles(SVG); await sleep(2500); await shot("10-svg-imported"); await log("AFTER IMPORT");
  await btn("Finish sketch").click(); await sleep(2500); await shot("11-finished"); await log("AFTER FINISH");
  console.log("OBJS", JSON.stringify((await lay.call("layerling_list_objects")).objects.map((o) => [o.id, o.name, o.kind, o.width, o.depth, o.height])));
} catch (e) { console.log("ERR", e.message); await shot("19-error"); await log("AT ERROR"); }
await browser.close(); lay.close(); process.exit(0);
