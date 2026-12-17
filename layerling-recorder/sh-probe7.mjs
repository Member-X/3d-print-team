// Library buttons for the six shapes + inspector size fields -> object dims.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sh";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first();
console.log("shapes btn", await sb.count());
await sb.click(); await sleep(1200);
const names = await page.evaluate(() => [...document.querySelectorAll("button")].filter((e) => e.getBoundingClientRect().height > 0).map((e) => (e.getAttribute("aria-label") || e.title || e.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40)));
console.log("lib", JSON.stringify(names.filter((n) => /polygon|cylinder|heart|capsule|star|decor|roof|outline/i.test(n))));
const heads = await page.evaluate(() => [...document.querySelectorAll("h2,h3,h4,summary,[role=heading],.library-section-title, [class*=section] > [class*=title]")].filter((e) => e.getBoundingClientRect().height > 0).map((e) => e.textContent.trim().slice(0, 40)));
console.log("heads", JSON.stringify(heads));
await page.screenshot({ path: `${SH}/library.png` });
await page.keyboard.press("Escape"); await sleep(300);
const insp = page.locator("aside.shape-inspector").filter({ visible: true }).first();
const ifield = (re) => insp.locator("label").filter({ hasText: re }).locator("input[type=text], input:not([type])").first();
for (const [kind, a] of [["polygon", { sides: 6 }], ["slot", {}], ["star", {}], ["heart", {}], ["cylinder", {}]]) {
  for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
  await lay.call("layerling_create_shape", { kind, ...a }); const id = (await objs()).at(-1).id;
  await lay.call("layerling_select_objects", { ids: [id] }); await sleep(700);
  const labs = await insp.locator("label").evaluateAll((es) => es.map((e) => e.textContent.trim().replace(/\s+/g, " ").slice(0, 30)));
  const tryF = async (re, v) => { const f = ifield(re); if (!(await f.count())) return `no ${re}`; await f.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(String(v)); await page.keyboard.press("Enter"); await sleep(500); return "ok"; };
  const r = [];
  r.push(await tryF(/^\s*Length/, 111)); r.push(await tryF(/^\s*Width/, 77)); r.push(await tryF(/^\s*Height/, 33)); r.push(await tryF(/^\s*Outer dimension/, 150)); r.push(await tryF(/^\s*Diameter/, 100));
  const o = (await objs()).at(-1);
  console.log(kind, JSON.stringify(labs.slice(0, 12)), r.join(","), JSON.stringify(o.dimensions ?? o.size));
}
await browser.close(); lay.close();
