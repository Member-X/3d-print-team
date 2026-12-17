import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/moon";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 900 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const c = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const T = [{}, { rotationX: 90 }, { rotationX: 270 }, { rotationX: 90, rotation: 180 }, { rotationX: 90, rotationZ: 180 }, { rotationZ: 90 }];
try {
  const ids = [];
  for (const [i, a] of T.entries()) {
    const x = -80 + i * 30;
    const w = await c({ kind: "box", width: 20, depth: 2, height: 20, x, z: 0 });
    const t = await c({ kind: "teardrop", width: 8, depth: 8, height: 4, x, z: 10, elevation: 5, ...a });
    const o = (await objs()).find((q) => q.id === t); console.log(i, JSON.stringify(a), JSON.stringify(o.dimensions), JSON.stringify(o.position));
    await lay.call("layerling_punch", { punchId: t, targetId: w, direction: "y", timeoutMs: 30000 }).catch((e) => console.log("fail", i, e.message.slice(0, 100)));
    await lay.call("layerling_update_object", { id: t, hidden: true });
    ids.push((await objs()).filter((q) => !q.hidden).at(-1).id);
  }
  for (const [i, id] of ids.entries()) { const o = (await lay.call("layerling_show_overhangs", { angle: 45, ids: [id] })).objects[0]; console.log("OV", i, o.overhangAreaMm2, o.steepestOverhangAngle); }
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(800); await page.screenshot({ path: `${SH}/tear5.png`, clip: { x: 0, y: 250, width: 1280, height: 300 } });
} catch (e) { console.error(e); }
await browser.close(); lay.close();
