// Probe 6: does "Minimize settings" keep the panel small while MCP updates re-select the object?
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sg";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1080, height: 1920, scale: 1, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
await lay.call("layerling_create_shape", { kind: "box", width: 60, depth: 60, height: 20, color: "#b91c1c" });
const id = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [id] }); await sleep(600);
const min = page.locator('button[aria-label^="Minimize settings"], button[title^="Minimize settings"]').filter({ visible: true }).first();
console.log("min count", await min.count());
await min.click(); await sleep(600);
await lay.call("layerling_select_objects", { ids: [] }); await sleep(400);
for (let i = 0; i < 5; i++) { await lay.call("layerling_update_object", { id, elevation: i * 5 }); }
await sleep(500);
const info = await page.evaluate(() => {
  const h = [...document.querySelectorAll("*")].find((e) => e.textContent.trim() === "Properties" && e.getBoundingClientRect().x > 700);
  const out = []; let e = h;
  while (e && e !== document.body) { const r = e.getBoundingClientRect(); out.push([e.tagName, e.className?.toString().slice(0, 60), Math.round(r.x), Math.round(r.width), Math.round(r.height)]); e = e.parentElement; }
  return out;
});
console.log(JSON.stringify(info));
await page.screenshot({ path: `${SHOTS}/60-minimized.png` });
await browser.close(); lay.close(); process.exit(0);
