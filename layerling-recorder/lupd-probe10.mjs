import { Layerling, openEditor, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
await lay.call("layerling_create_shape", { kind: "cylinder", name: "Disc", width: 100, depth: 100, height: 8 });
await lay.call("layerling_select_objects", { ids: [(await objs()).at(-1).id] }); await sleep(1200);
await page.getByRole("button", { name: "Surface texture", exact: true }).filter({ visible: true }).first().click(); await sleep(1500);
const f = async () => page.evaluate(() => [...document.querySelectorAll("*")].filter((e) => e.children.length === 0 && /Top smooth|More|Less/.test(e.textContent)).map((e) => `${e.tagName}.${e.className}|${e.textContent.trim().slice(0,40)}|vis=${!!e.offsetParent}`).join("\n"));
console.log("BEFORE\n" + await f());
const mo = page.locator("button", { hasText: /^\s*More\s*$/ }).filter({ visible: true }).first(); console.log("more count", await mo.count());
if (await mo.count()) { await mo.click(); await sleep(1000); console.log("AFTER\n" + await f()); }
await browser.close(); lay.close();
