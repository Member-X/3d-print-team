import { Layerling, openEditor, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first();
if (await sb.count()) await sb.click(); else await page.mouse.click(209, 47); await sleep(1200);
const ti = page.getByRole("button", { name: /^Tool insert/ }).filter({ visible: true }).first(); await ti.scrollIntoViewIfNeeded(); await ti.click(); await sleep(2500);
const names = await page.evaluate(() => [...document.querySelectorAll("button")].filter((b) => b.offsetParent && /Gridfinity|Box or drawer|Round|Straight|Make insert|Takes a pocket|Close Tool/.test(b.innerText + (b.getAttribute("aria-label")||""))).map((b) => JSON.stringify([b.innerText.trim().replace(/\s+/g, " "), b.getAttribute("aria-label"), b.title, b.getBoundingClientRect().x|0, b.getBoundingClientRect().y|0])).join(" ## "));
console.log(names);
await browser.close(); lay.close();
