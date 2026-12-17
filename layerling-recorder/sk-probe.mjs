// Probe the sketch editor: buttons, origin position, typed lengths.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/skp"; fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const shot = (n) => page.screenshot({ path: `${SH}/${n}.png` });
const visButtons = () => page.evaluate(() => [...document.querySelectorAll("button")].filter((b) => b.offsetParent !== null).map((b) => { const r = b.getBoundingClientRect(); return `${(b.getAttribute("aria-label") || b.innerText || b.title || "").trim().slice(0, 40)} @${Math.round(r.x)},${Math.round(r.y)}`; }).filter((s) => !s.startsWith(" @")));
try {
  const o = (await lay.call("layerling_list_objects")).objects; if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await page.getByRole("tab", { name: "Sketch", exact: true }).filter({ visible: true }).first().click(); await sleep(1200);
  await shot("01-sketchtab");
  await btn("Extrude sketch").click(); await sleep(1500);
  await shot("02-extrude");
  console.log("BUTTONS", JSON.stringify(await visButtons()));
  await btn("Line").click(); await sleep(300);
  // origin: guess screen centre of the sheet; find via svg/canvas
  const info = await page.evaluate(() => { const c = document.querySelector(".sketch-workspace svg, svg.sketch-canvas, .sketch-canvas"); const r = c?.getBoundingClientRect(); return c ? { cls: c.getAttribute("class"), tag: c.tagName, r: [r.x, r.y, r.width, r.height] } : null; });
  console.log("CANVAS", JSON.stringify(info));
  await page.mouse.click(760, 640); await sleep(300);
  for (const [L, A] of [[90, 0], [6, 90], [30, 180], [70, 65], [15, 180], [70, 245], [15, 180], [10, 90], [5, 180], [10, 270], [25, 180]]) {
    await page.keyboard.type(String(L), { delay: 60 }); await sleep(150); await page.keyboard.press("Tab"); await page.keyboard.type(String(A), { delay: 60 }); await sleep(150); await page.keyboard.press("Enter"); await sleep(350);
    if (L === 70 && A === 65) await shot("03-typing");
  }
  await shot("04-open");
  await page.mouse.click(760, 640); await sleep(800);
  await shot("05-closed");
  await btn("Select").click(); await sleep(300);
  console.log("BUTTONS2", JSON.stringify(await visButtons()));
} catch (e) { console.error(e); await shot("err"); }
await browser.close(); lay.close(); process.exit(0);
