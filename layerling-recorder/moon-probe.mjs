import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/moon";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 900 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const c = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
try {
  const rots = [0, 90, 180, 270, 45, 135];
  const walls = [];
  for (const [i, r] of rots.entries()) {
    const x = -75 + i * 30;
    const w = await c({ kind: "box", name: "W" + r, width: 24, depth: 2, height: 24, x, z: 0 });
    const m = await c({ kind: "crescent", name: "M" + r, width: 12, depth: 12, height: 4, rotationX: 270, rotationZ: r, x, z: 10, elevation: 6, color: "#facc15" });
    const o = (await objs()).find((q) => q.id === m); console.log("moon", r, JSON.stringify([o.dimensions, o.rotation, o.position]));
    try { await lay.call("layerling_punch", { punchId: m, targetId: w, direction: "y", timeoutMs: 30000 }); } catch (e) { console.log("punch fail", r, e.message.slice(0, 120)); }
    await lay.call("layerling_update_object", { id: m, hidden: true });
    walls.push([r, (await objs()).find((q) => q.name === "W" + r)?.id ?? (await last())]);
  }
  const ov = await lay.call("layerling_show_overhangs", { enabled: true, angle: 45 });
  console.log(JSON.stringify(ov).slice(0, 1500));
  const img = await lay.call("layerling_capture_image", { face: "front" });
  console.log(Object.keys(img));
  await page.screenshot({ path: `${SH}/front.png` });
} catch (e) { console.error(e); }
await browser.close(); lay.close();
