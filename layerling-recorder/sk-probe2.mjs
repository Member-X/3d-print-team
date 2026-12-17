// Probe 2: fillet flow, star menu, finish + inspector fields, revolve view, stroke window, smoothness.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/skp"; fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const shot = (n) => page.screenshot({ path: `${SH}/${n}.png` });
const tab = (n) => page.getByRole("tab", { name: n, exact: true }).filter({ visible: true }).first();
const S = 4.94, OX = 960, OY = 586; const P = (x, y) => [OX + x * S, OY - y * S];
const texts = () => page.evaluate(() => [...document.querySelectorAll("aside.shape-inspector label, aside.shape-inspector button, aside.shape-inspector summary, aside.shape-inspector h3")].filter((b) => b.offsetParent !== null).map((b) => (b.innerText || b.getAttribute("aria-label") || "").trim().slice(0, 30)).filter(Boolean));
try {
  const o = (await lay.call("layerling_list_objects")).objects; if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await tab("Sketch").click(); await sleep(1000); await btn("Extrude sketch").click(); await sleep(1200);
  await btn("Line").click(); const [sx, sy] = P(-40, -11); await page.mouse.click(sx, sy); await sleep(200);
  for (const [L, A] of [[90, 0], [6, 90], [30, 180], [70, 65], [15, 180], [70, 245], [15, 180], [10, 90], [5, 180], [10, 270], [25, 180]]) { await page.keyboard.type(String(L)); await page.keyboard.press("Tab"); await page.keyboard.type(String(A)); await page.keyboard.press("Enter"); await sleep(200); }
  await page.mouse.click(sx, sy); await sleep(500);
  await btn("Select").click(); await sleep(300);
  // click inner corner behind back rest at (-10,-5)
  const [cx, cy] = P(-10, -5); await page.mouse.click(cx, cy); await sleep(600); await shot("10-corner");
  await btn("Fillet corner").click().catch(async () => { await page.getByText("Fillet", { exact: true }).filter({ visible: true }).first().click(); }); await sleep(600); await shot("11-fillet");
  console.log("INPUTS", JSON.stringify(await page.evaluate(() => [...document.querySelectorAll("input")].filter((i) => i.offsetParent !== null).map((i) => { const r = i.getBoundingClientRect(); return [i.type, i.value, i.getAttribute("aria-label"), Math.round(r.x), Math.round(r.y)]; }))));
  await page.keyboard.press("Escape"); await sleep(300);
  await btn("Add sketch shape").click(); await sleep(700); await shot("12-shapes");
  await page.keyboard.press("Escape"); await sleep(300);
  await btn("Finish sketch").click(); await sleep(2500); await shot("13-finished");
  console.log("INSPECTOR", JSON.stringify(await texts()));
  // revolve
  await tab("Sketch").click(); await sleep(1000); await btn("Revolve sketch").click(); await sleep(1500); await shot("14-revolve");
  await btn("Stroke").click(); await sleep(800); await shot("15-stroke");
  console.log("INPUTS2", JSON.stringify(await page.evaluate(() => [...document.querySelectorAll("input,label")].filter((i) => i.offsetParent !== null).map((i) => { const r = i.getBoundingClientRect(); return [i.tagName, i.type || "", (i.innerText || i.value || "").slice(0, 30), Math.round(r.x), Math.round(r.y)]; }))));
} catch (e) { console.error(e); await shot("err2"); }
await browser.close(); lay.close(); process.exit(0);
