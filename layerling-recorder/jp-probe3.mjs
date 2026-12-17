import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/jp";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first();
if (await sb.count()) await sb.click(); else await page.mouse.click(209, 47); await sleep(1200);
const lib = await page.evaluate(() => [...document.querySelectorAll("button,h3,h4,summary,div")].filter(e => e.offsetParent && e.children.length < 2 && e.textContent.trim().length < 40).map(e => e.tagName[0]+":"+e.textContent.trim()).filter(s=>s.length>2));
console.log("LIB", JSON.stringify([...new Set(lib)]).slice(0, 4000));
await page.screenshot({ path: `${SH}/lib.png` });
await page.keyboard.press("Escape"); await sleep(400);
try { const r = await lay.call("layerling_create_shape", { kind: "text", text: "WORKSHOP", height: 8 }); console.log("TEXT", JSON.stringify(r).slice(0, 400)); } catch (e) { console.log("TEXTERR", String(e).slice(0, 400)); }
await lay.call("layerling_create_shape", { kind: "box", name: "B", width: 60, depth: 60, height: 30, x: 100 }); const id = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [id] }); await sleep(700);
const all = await page.evaluate(() => [...document.querySelectorAll("button")].map(e => (e.getAttribute("aria-label")||e.title||e.textContent).trim()).filter(s => /magnet|insert|thread/i.test(s)));
console.log("BTN", JSON.stringify([...new Set(all)]));
await browser.close(); lay.close(); process.exit(0);
