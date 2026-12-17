import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/moon";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 900 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const c = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
try {
  for (const [i, a] of [{}, { rotationX: 270 }, { rotationX: 90 }].entries()) {
    const id = await c({ kind: "teardrop", width: 8, depth: 8, height: 4, x: -30 + i * 30, elevation: 0, ...a });
    const o = (await objs()).find((q) => q.id === id); console.log(JSON.stringify(a), JSON.stringify([o.dimensions, o.rotation]));
  }
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(800); await page.screenshot({ path: `${SH}/tear-front.png` });
  await lay.call("layerling_capture_image", { face: "top" }); await sleep(800); await page.screenshot({ path: `${SH}/tear-top.png` });
} catch (e) { console.error(e); }
await browser.close(); lay.close();
