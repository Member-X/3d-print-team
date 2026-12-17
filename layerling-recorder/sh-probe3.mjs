// Probe: shape library names, latch Kind, flip-top opening, by-hand wall plan handles, Split panel.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sh";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const vis = (sel) => page.evaluate((sel) => [...document.querySelectorAll(sel)].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; }).map((e) => (e.getAttribute("aria-label") || e.title || e.textContent || "").trim().replace(/\s+/g, " ").slice(0, 50)), sel);
// ribbon
console.log("== ribbon", JSON.stringify((await vis("header button, nav button, [role=toolbar] button")).slice(0, 80)));
await page.screenshot({ path: `${SH}/editor.png` });
// library: try the Shapes button
const shapesBtn = page.locator('button[title^="Shapes"], button[aria-label^="Shapes"], button:has-text("Shapes")').filter({ visible: true }).first();
if (await shapesBtn.count()) { await shapesBtn.click(); await sleep(1200); await page.screenshot({ path: `${SH}/library.png` }); }
const libNames = await page.evaluate(() => [...document.querySelectorAll("[data-shape], [data-kind], [data-testid^=shape], [data-testid*=library] *")].map((e) => (e.getAttribute("data-shape") || e.getAttribute("data-kind") || e.getAttribute("aria-label") || e.title || e.textContent || "").trim()).filter((t) => t && t.length < 40));
console.log("== library", JSON.stringify([...new Set(libNames)].slice(0, 200)));
await page.keyboard.press("Escape"); await sleep(300);
// latches kind + flip-top
for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
await lay.call("layerling_create_shape", { kind: "cylinder", width: 100, depth: 100, height: 60 });
await lay.call("layerling_hollow_object", { id: await last(), thickness: 2.4, timeoutMs: 60000 });
await lay.call("layerling_select_objects", { ids: [await last()] }); await sleep(500);
const ribbon = (name) => page.locator(`button[title^="${name}"], button[aria-label^="${name}"]`).filter({ visible: true }).first();
await ribbon("Lid").click(); await sleep(1500);
const lb = (re) => page.locator(".lid-panel button").filter({ hasText: re }).filter({ visible: true }).first();
const ll = (re) => page.locator(".lid-panel label").filter({ hasText: re }).filter({ visible: true }).first();
await lb(/^\s*Bayonet\s*$/).click(); await sleep(800); await ll(/^\s*Flip-top/).click(); await sleep(800);
console.log("== bayonet+flip", JSON.stringify(await vis(".lid-panel label")));
await lb(/^\s*Push in\s*$/).click(); await sleep(800);
const lat = page.locator(".lid-panel label").filter({ hasText: /^\s*Latches/ }).locator("input").first();
await lat.click({ clickCount: 3 }); await page.keyboard.type("1"); await page.keyboard.press("Enter"); await sleep(800);
console.log("== latches=1", JSON.stringify(await vis(".lid-panel label")), JSON.stringify(await vis(".lid-panel button")));
await page.screenshot({ path: `${SH}/lid-latch.png` });
await lb(/^\s*Cancel\s*$/).click().catch(() => {}); await sleep(500);
// hollow by hand on a triangle
for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
await lay.call("layerling_create_shape", { kind: "polygon", sides: 3, width: 180, depth: 156, height: 40 }); const tri = await last();
await lay.call("layerling_select_objects", { ids: [tri] }); await sleep(500);
await ribbon("Hollow").click(); await sleep(1200);
const d = page.locator("[data-testid=shell-extras]").first(); if (!(await d.evaluate((e) => e.open))) { await d.locator("summary").click(); await sleep(500); }
await page.locator(".shell-panel:not(.lid-panel) button").filter({ hasText: /^\s*Dividers\s*$/ }).first().click(); await sleep(1000);
await page.locator("[data-testid=shell-dividers-manual]").first().click(); await sleep(800);
await page.locator("[data-testid=shell-walls-clear]").first().click(); await sleep(500);
console.log("== walls testids", JSON.stringify(await page.evaluate(() => [...new Set([...document.querySelectorAll("[data-testid^=shell-walls]")].map((e) => e.getAttribute("data-testid")))])));
await page.locator("[data-testid=shell-walls-add-across]").first().click(); await sleep(600);
console.log("== wall fields", JSON.stringify(await vis(".shell-panel:not(.lid-panel) label")));
console.log("== plan handles", JSON.stringify(await page.evaluate(() => [...document.querySelectorAll("[data-testid=shell-walls-plan] *")].map((e) => e.getAttribute("data-testid") || e.getAttribute("class") || e.tagName).filter(Boolean).slice(0, 60))));
await page.screenshot({ path: `${SH}/walls-plan.png` });
// split panel
await page.keyboard.press("Escape"); await sleep(300);
await page.getByRole("button", { name: "Cancel hollowing" }).filter({ visible: true }).first().click().catch(() => {}); await sleep(400);
await lay.call("layerling_select_objects", { ids: [tri] }); await sleep(400);
const sp = ribbon("Split"); console.log("== split btn", await sp.count());
if (await sp.count()) { await sp.click(); await sleep(1200); console.log("== split panel", JSON.stringify(await vis("aside label, [class*=split] label")), JSON.stringify((await vis("aside button, [class*=split] button")).slice(0, 60))); await page.screenshot({ path: `${SH}/split.png` }); }
await browser.close(); lay.close();
