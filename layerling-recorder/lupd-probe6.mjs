import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUT = process.argv[2]; const W = 1920, H = 1080;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const vis = (sel) => page.evaluate((sel) => { const out = []; document.querySelectorAll(sel).forEach((e) => { if (!e.offsetParent) return; const s = (e.innerText || e.getAttribute("aria-label") || "").trim().replace(/\s+/g, " "); if (s && s.length < 80) out.push(e.tagName.toLowerCase() + ":" + s); }); return [...new Set(out)].join(" | "); }, sel);
const sel = async (id) => { await lay.call("layerling_select_objects", { ids: [id] }); await sleep(1200); };
await lay.call("layerling_create_shape", { kind: "cylinder", name: "Cyl", width: 80, depth: 80, height: 100 }); await sel((await objs()).at(-1).id);
await btn("Hollow").click(); await sleep(2000);
console.log("HOLLOW", (await vis("[role=dialog] label,[role=dialog] button,.hollow-panel label,.hollow-panel button, aside label, aside button")).slice(0, 3000));
const ow = page.getByText("Open wall", { exact: false }).filter({ visible: true }).first();
if (await ow.count()) { await ow.scrollIntoViewIfNeeded(); await sleep(500); await page.screenshot({ path: `${OUT}/p6-openwall.png` }); }
const vc = page.getByRole("button", { name: /Voronoi/ }).filter({ visible: true }).first();
if (await vc.count()) { await vc.click(); await sleep(1500); console.log("AFTER VORONOI", (await vis("aside label, aside button, [role=dialog] label,[role=dialog] button")).slice(0, 2500)); await page.screenshot({ path: `${OUT}/p6-voronoi.png` }); }
await page.keyboard.press("Escape"); await sleep(400); for (const b of ["Cancel"]) await btn(b).click().catch(() => {});
await lay.call("layerling_delete_objects", { ids: (await objs()).map((o) => o.id) });
// texture
await lay.call("layerling_create_shape", { kind: "cylinder", name: "Disc", width: 100, depth: 100, height: 8 }); await sel((await objs()).at(-1).id);
await btn("Surface texture").click(); await sleep(1500);
const pat = page.locator("button", { hasText: "Knurling" }).filter({ visible: true });
console.log("pattern buttons", await pat.count());
await pat.last().click().catch(() => {}); await sleep(1200); await page.screenshot({ path: `${OUT}/p6-patterns.png` });
console.log("PATTERNS", (await vis("[role=listbox] *, [role=menu] *, [role=dialog] button, .popover button")).slice(0, 2000));
console.log("ALLTEXT copy/paste:", await page.evaluate(() => [...document.querySelectorAll("button")].filter((b) => /copy|paste/i.test(b.innerText + (b.getAttribute("aria-label") || ""))).map((b) => (b.innerText || b.getAttribute("aria-label")).trim() + (b.offsetParent ? "" : "(hidden)")).join(" | ")));
// tool insert panel
await page.keyboard.press("Escape"); await sleep(500);
const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first();
if (await sb.count()) await sb.click(); else await page.mouse.click(209, 47); await sleep(1200);
await page.getByRole("button", { name: /^Tool insert/ }).filter({ visible: true }).first().click(); await sleep(2500);
console.log("TOOLINSERT", (await vis("label, button, h2, h3, select")).slice(0, 3000)); await page.screenshot({ path: `${OUT}/p6-toolinsert.png` });
await browser.close(); lay.close();
