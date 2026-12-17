import fs from "node:fs";
import { Layerling, openEditor, clickAt, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/lamp-probe";
fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const shot = (n) => page.screenshot({ path: `${SH}/${n}.png` });
try {
  await page.mouse.click(297, 47); await sleep(1200); await shot("1-library");
  const names = await page.getByRole("button").filter({ visible: true }).evaluateAll((b) => b.map((x) => (x.getAttribute("aria-label") || x.innerText || "").trim().slice(0, 40)).filter(Boolean));
  console.log("BUTTONS", JSON.stringify(names));
  const lo = page.getByRole("button", { name: /^Loft/ }).filter({ visible: true }).first();
  console.log("loft count", await lo.count());
  await lo.click(); await sleep(800); await page.mouse.click(800, 650); await sleep(2000);
  await shot("2-loft");
  const txt = await page.locator("aside.shape-inspector").filter({ visible: true }).first().innerText();
  console.log("INSPECTOR\n" + txt);
  const o = (await lay.call("layerling_list_objects")).objects; console.log(JSON.stringify(o).slice(0, 1500));
} catch (e) { console.error(e); await shot("err"); }
await browser.close(); lay.close();
