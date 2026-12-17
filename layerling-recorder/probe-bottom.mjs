import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/lamp-shots";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
try {
  await lay.call("layerling_create_shape", { kind: "cylinder", width: 12, depth: 12, height: 4 });
  const id = (await lay.call("layerling_list_objects")).objects.at(-1).id;
  await lay.call("layerling_select_objects", { ids: [id] }); await sleep(500);
  const cands = await page.getByRole("button", { name: "Pattern", exact: true }).evaluateAll((els) => els.map((e) => [e.className, e.closest("[data-group]")?.getAttribute("data-group"), e.offsetParent !== null]));
  console.log(JSON.stringify(cands));
  const b = page.locator(".toolbar-section").getByRole("button", { name: "Pattern", exact: true }).filter({ visible: true }).first();
  console.log("count", await b.count());
  await b.click(); await sleep(1500);
  console.log(JSON.stringify(await page.evaluate(() => [...document.querySelectorAll("aside, [role=dialog], .panel")].filter((e) => e.offsetParent).map((e) => e.tagName + ":" + e.className.slice(0, 60) + ":" + e.innerText.slice(0, 120)))));
  await page.screenshot({ path: `${SH}/probe-a.png` });
} catch (e) { console.error(e); }
await browser.close(); lay.close();
