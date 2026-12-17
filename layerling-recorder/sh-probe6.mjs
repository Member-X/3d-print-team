// Triangle lid: 3 cuts + group the front halves; Split panel fields; Group button title.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
import { builders } from "./sh-builds.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sh";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const B = builders(lay);
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const show = (o) => console.log(JSON.stringify(o.map((x) => [x.name, Math.round(x.position.x), Math.round(x.position.z), Math.round(x.dimensions?.width ?? x.size?.width ?? 0)])));
for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
await B.all("tri");
let o = await objs(); const lidId = o.find((x) => /lid/.test(x.name)).id;
// Split panel on the lid
await lay.call("layerling_select_objects", { ids: [lidId] }); await sleep(500);
const sp = page.locator(`button[title^="Split"], button[aria-label^="Split"]`).filter({ visible: true }).first();
console.log("split title", await sp.getAttribute("title"), await sp.getAttribute("aria-label"));
await sp.click(); await sleep(1500);
console.log("split inputs", JSON.stringify(await page.evaluate(() => [...document.querySelectorAll("input")].filter((e) => e.getBoundingClientRect().height > 0).map((e) => [e.closest("label")?.textContent.trim().replace(/\s+/g, " ").slice(0, 40) ?? e.getAttribute("aria-label") ?? e.placeholder, e.type, e.value]))));
await page.screenshot({ path: `${SH}/split-panel.png` });
await page.getByRole("button", { name: "Cancel split" }).filter({ visible: true }).first().click().catch(() => {}); await sleep(600);
// cuts
await lay.call("layerling_split_objects", { ids: [lidId], axis: "x", position: 190 });
o = (await objs()).filter((x) => /lid/.test(x.name)).sort((a, b) => a.position.x - b.position.x);
await lay.call("layerling_split_objects", { ids: [o[0].id], axis: "y", rotationZ: -30, position: -73.35 });
await lay.call("layerling_split_objects", { ids: [o[1].id], axis: "y", rotationZ: 30, position: 116.65 });
o = await objs(); show(o);
const front = o.filter((x) => /lid/.test(x.name)).sort((a, b) => b.position.z - a.position.z).slice(0, 2);
console.log("front", front.map((x) => x.name));
await lay.call("layerling_select_objects", { ids: [] });
const grp = page.locator(`button[title^="Group"], button[aria-label^="Group"]`).filter({ visible: true });
console.log("group btns", await grp.count(), JSON.stringify(await grp.evaluateAll((es) => es.map((e) => e.title || e.getAttribute("aria-label")))));
await lay.call("layerling_select_objects", { ids: front.map((x) => x.id) }); await sleep(500);
await grp.first().click(); await sleep(2000);
o = await objs(); show(o);
await lay.call("layerling_select_objects", { ids: [] });
await lay.call("layerling_capture_image", { face: "top" }); await sleep(800);
// zoom out to see both
for (let i = 0; i < 6; i++) { await page.mouse.move(960, 600); await page.mouse.wheel(0, 300); await sleep(120); }
await sleep(600); await page.screenshot({ path: `${SH}/tri-lids-top.png` });
await browser.close(); lay.close();
