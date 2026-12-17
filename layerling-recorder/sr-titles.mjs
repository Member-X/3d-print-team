import { Layerling, openEditor, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const t = await page.evaluate(() => [...document.querySelectorAll("button[title],button[aria-label]")].filter(b => b.getBoundingClientRect().y < 120).map(b => (b.getAttribute("title")||b.getAttribute("aria-label")).split("\n")[0].slice(0,40)));
console.log(t.join(" | "));
await browser.close(); lay.close();
