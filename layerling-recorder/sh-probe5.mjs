// Triangle lid split recipe + heart magnets in the Lid panel (does ticking magnets raise the thickness?).
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
import { builders } from "./sh-builds.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sh";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const B = builders(lay);
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const clear = async () => { for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] }); };
const show = (o) => console.log(JSON.stringify(o.map((x) => [x.id.slice(0, 6), x.name, x.size ?? x.dimensions, x.position])).slice(0, 1500));
// --- triangle
await clear(); await B.all("tri");
let o = await objs(); show(o);
const lidId = o.find((x) => /lid/.test(x.name)).id;
const sc = await lay.call("layerling_read_scene", {}); fs.writeFileSync(`${SH}/tri-scene.json`, typeof sc === "string" ? sc : JSON.stringify(sc, null, 1));
const tryS = async (a) => { try { const r = await lay.call("layerling_split_objects", a); console.log("split ok", JSON.stringify(a), String(typeof r === "string" ? r : JSON.stringify(r)).slice(0, 300)); } catch (e) { console.log("split FAIL", JSON.stringify(a), e.message.slice(0, 300)); } };
await tryS({ ids: [lidId], axis: "x", position: 190 });
o = await objs(); show(o);
const halves = o.filter((x) => /lid/.test(x.name));
// left half (smaller x) gets the left arm, right half the right arm
halves.sort((a, b) => (a.position?.x ?? 0) - (b.position?.x ?? 0));
await tryS({ ids: [halves[0].id], axis: "y", rotationZ: 30, position: -73.35 });
await tryS({ ids: [halves[1].id], axis: "y", rotationZ: -30, position: -73.35 });
o = await objs(); show(o);
await lay.call("layerling_select_objects", { ids: [] });
await lay.call("layerling_capture_image", { face: "top" }); await sleep(1200);
await page.screenshot({ path: `${SH}/tri-split-top.png` });
// --- heart: panel magnets
await clear(); const hb = await B.heartBody(); const hh = await B.heartHollow(hb);
await lay.call("layerling_select_objects", { ids: [hh] }); await sleep(500);
await page.locator(`button[title^="Lid"], button[aria-label^="Lid"]`).filter({ visible: true }).first().click(); await sleep(1500);
const tv = page.locator(".lid-panel label").filter({ hasText: /Lid thickness/ }).locator("input").first();
console.log("thickness before", await tv.inputValue());
await page.locator(".lid-panel label").filter({ hasText: /^\s*Magnets in the corners/ }).first().click(); await sleep(1000);
console.log("thickness after magnets", await tv.inputValue());
console.log("labels", JSON.stringify(await page.evaluate(() => [...document.querySelectorAll(".lid-panel label")].filter((e) => e.getBoundingClientRect().height > 0).map((e) => e.textContent.trim().replace(/\s+/g, " ").slice(0, 40)))));
await page.screenshot({ path: `${SH}/heart-magnets-panel.png` });
const mk = page.locator(".lid-panel button").filter({ hasText: /^\s*Make lid\s*$/ }).first();
console.log("make enabled", await mk.isEnabled());
await mk.click(); await sleep(4000);
o = await objs(); show(o);
await lay.call("layerling_select_objects", { ids: [] });
await lay.call("layerling_capture_image", { face: "top" }); await sleep(1200);
await page.screenshot({ path: `${SH}/heart-top.png` });
await browser.close(); lay.close();
