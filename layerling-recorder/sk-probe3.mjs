// Probe 3: Taper / Twist & Lean UI on a star, revolve vase + Smoothness/Pitch, Hollow, Export, mode badge menu.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/skp"; fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const shot = (n) => page.screenshot({ path: `${SH}/${n}.png` });
const tab = (n) => page.getByRole("tab", { name: n, exact: true }).filter({ visible: true }).first();
const S = 4.94, OX = 960, OY = 586; const P = (x, y) => [OX + x * S, OY - y * S];
const insp = () => page.evaluate(() => [...document.querySelectorAll("aside.shape-inspector *")].filter((b) => b.offsetParent !== null && b.children.length === 0 && (b.innerText || b.value)).map((b) => { const r = b.getBoundingClientRect(); return `${b.tagName}:${(b.innerText || b.value || "").trim().slice(0, 25)}@${Math.round(r.x)},${Math.round(r.y)}`; }));
try {
  const o = (await lay.call("layerling_list_objects")).objects; if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await tab("Sketch").click(); await sleep(1000); await btn("Extrude sketch").click(); await sleep(1200);
  await btn("Add sketch shape").click(); await sleep(600); await page.getByText("Star", { exact: true }).filter({ visible: true }).first().click(); await sleep(800);
  await btn("Finish sketch").click(); await sleep(2500);
  const taper = page.locator("aside.shape-inspector").getByText("Taper", { exact: true }).first(); await taper.click(); await sleep(800);
  const tw = page.locator("aside.shape-inspector").getByText("Twist & Lean", { exact: true }).first(); await tw.click(); await sleep(800);
  await shot("20-taper"); console.log("INSP1", JSON.stringify(await insp()));
  // export button
  console.log("EXPORT", await page.getByRole("button", { name: /Export/ }).filter({ visible: true }).count());
  // revolve vase
  await tab("Sketch").click(); await sleep(1000); await btn("Revolve sketch").click(); await sleep(1500);
  await btn("Line").click(); let [x, y] = P(0, 0); await page.mouse.click(x, y); await sleep(150); [x, y] = P(-28, 0); await page.mouse.click(x, y); await sleep(150);
  await btn("Smooth Curve").click(); await sleep(200);
  for (const p of [[-22, 15], [-33, 40], [-14, 70], [-17, 80]]) { [x, y] = P(...p); await page.mouse.click(x, y); await sleep(150); }
  await btn("Line").click(); await sleep(200); [x, y] = P(0, 80); await page.mouse.click(x, y); await sleep(150); [x, y] = P(0, 0); await page.mouse.click(x, y); await sleep(1200);
  await shot("21-vase-sketch");
  await page.locator("button", { hasText: "Revolve sketch" }).filter({ visible: true }).first().click().catch(() => {}); await sleep(600); await shot("22-badge-menu"); await page.keyboard.press("Escape"); await sleep(300);
  await btn("Finish revolve").click(); await sleep(3000); await shot("23-vase");
  console.log("INSP2", JSON.stringify(await insp()));
  console.log("HOLLOW", await page.getByRole("button", { name: /Hollow/ }).filter({ visible: true }).count());
} catch (e) { console.error(e); await shot("err3"); }
await browser.close(); lay.close(); process.exit(0);
