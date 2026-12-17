import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/moon";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 900 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const c = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
try {
  const ids = [];
  for (const [i, d] of [4, 4.5, 5].entries()) {
    const x = -24 + i * 24, el = 5;
    const w = await c({ kind: "box", width: 20, depth: 2, height: 20, x, z: 0 });
    const t = await c({ kind: "teardrop", width: 8, depth: 4, height: 10.5, x, z: 0, elevation: el });
    const b = await c({ kind: "cylinder", width: 12, depth: 12, height: 6, rotationX: 90, x: x + d, z: 0, elevation: el + 4 - 3, hole: true });
    const ob = (await objs()).find((q) => q.id === b); console.log("bite", JSON.stringify([ob.dimensions, ob.position]));
    await lay.call("layerling_group_objects", { ids: [t, b] }); const m = await last();
    const om = (await objs()).find((q) => q.id === m); console.log("moon", JSON.stringify([om.dimensions, om.position]));
    await lay.call("layerling_punch", { punchId: m, targetId: w, direction: "y", timeoutMs: 30000 }).catch((e) => console.log("fail", i, e.message.slice(0, 100)));
    await lay.call("layerling_update_object", { id: m, hidden: true });
    ids.push((await objs()).filter((q) => !q.hidden).at(-1).id);
  }
  for (const [i, id] of ids.entries()) { const o = (await lay.call("layerling_show_overhangs", { angle: 45, ids: [id] })).objects[0]; console.log("OV", i, o.overhangAreaMm2, o.steepestOverhangAngle); }
  await lay.call("layerling_show_overhangs", { enabled: true, angle: 45 });
  await lay.call("layerling_capture_image", { face: "front" }); for (let k = 0; k < 4; k++) await page.mouse.wheel(0, -300).catch(()=>{}); await sleep(800); await page.screenshot({ path: `${SH}/moon7.png`, clip: { x: 0, y: 80, width: 1280, height: 600 } });
} catch (e) { console.error(e); }
await browser.close(); lay.close();
