import { Layerling, openEditor, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
try {
  await lay.call("layerling_create_shape", { kind: "box", width: 30, depth: 30, height: 4 });
  const id = (await lay.call("layerling_list_objects")).objects.at(-1).id;
  await lay.call("layerling_select_objects", { ids: [id] }); await sleep(500);
  const hits = await page.evaluate(() => [...document.querySelectorAll("button")].filter((b) => /cookie/i.test((b.getAttribute("aria-label") || "") + (b.title || "") + b.innerText)).map((b) => [b.getAttribute("aria-label"), b.title, b.offsetParent !== null, b.closest("[data-group]")?.getAttribute("data-group"), JSON.stringify(b.getBoundingClientRect())]));
  console.log("HITS", JSON.stringify(hits));
} catch (e) { console.error(e); }
await browser.close(); lay.close();
