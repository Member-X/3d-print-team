import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/skp";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const shot = (n) => page.screenshot({ path: `${SH}/${n}.png` });
const tab = (n) => page.getByRole("tab", { name: n, exact: true }).filter({ visible: true }).first();
const S = 4.94, OX = 960, OY = 586; const P = (x, y) => [OX + x * S, OY - y * S];
const dump = (tag) => page.evaluate(() => [...document.querySelectorAll("input, [class*=pill], [class*=Pill]")].filter((i) => i.offsetParent !== null).map((i) => { const r = i.getBoundingClientRect(); return [i.tagName, i.className.toString().slice(0, 30), (i.value || i.innerText || "").slice(0, 15), Math.round(r.x), Math.round(r.y)]; })).then((r) => console.log(tag, JSON.stringify(r)));
try {
  const o = (await lay.call("layerling_list_objects")).objects; if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await tab("Sketch").click(); await sleep(1000); await btn("Extrude sketch").click(); await sleep(1200);
  await btn("Line").click(); const [sx, sy] = P(-40, -11); await page.mouse.click(sx, sy);
  for (const [L, A] of [[90, 0], [6, 90], [30, 180], [70, 65], [15, 180], [70, 245], [15, 180], [10, 90], [5, 180], [10, 270], [25, 180]]) { await page.keyboard.type(String(L)); await page.keyboard.press("Tab"); await page.keyboard.type(String(A)); await page.keyboard.press("Enter"); await sleep(150); }
  await page.mouse.click(sx, sy); await sleep(400); await btn("Select").click(); await sleep(300);
  await btn("Add sketch shape").click(); await sleep(600);
  const tile = page.getByText("Circle", { exact: true }).filter({ visible: true }).first(); const tb = await tile.boundingBox();
  const [tx, ty] = P(23.1, 17.7);
  await page.mouse.move(tb.x + 10, tb.y + 10); await page.mouse.down(); await page.mouse.move(tx, ty, { steps: 30 }); await page.mouse.up(); await sleep(900);
  await page.mouse.click(tx, ty); await sleep(800); await shot("31-sel"); await dump("SEL"); const t = await page.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => e.offsetParent !== null && e.children.length === 0 && /^\s*20(\.00)?\s*(mm)?\s*$/.test(e.innerText || "")).map((e) => { const r = e.getBoundingClientRect(); return [e.tagName, e.className.toString().slice(0,40), e.innerText, Math.round(r.x), Math.round(r.y)]; })); console.log("PILLS", JSON.stringify(t));
} catch (e) { console.error(e); await shot("err4"); }
await browser.close(); lay.close(); process.exit(0);

