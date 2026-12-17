import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/moon";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 900 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const c = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const res = [];
try {
  const tests = [];
  for (const th of [3, 4.5]) for (const r of [0, 25, 45, -25, -45]) tests.push([th, r]);
  for (const [i, [th, r]] of tests.entries()) {
    const x = -110 + (i % 5) * 26, el = i < 5 ? 0 : 30;
    const w = await c({ kind: "box", name: `W${th}_${r}`, width: 20, depth: 2, height: 20, x, z: 0, elevation: el });
    const m = await c({ kind: "crescent", name: "M", width: 10, depth: 10, height: 4, crescentThickness: th, crescentTipFillet: 0.5, rotationX: 270, rotation: r, x, z: 10, elevation: el + 5 });
    await lay.call("layerling_punch", { punchId: m, targetId: w, direction: "y", timeoutMs: 30000 }).catch((e) => console.log("fail", th, r, e.message.slice(0, 100)));
    await lay.call("layerling_update_object", { id: m, hidden: true });
    res.push([th, r]);
  }
  const ov = await lay.call("layerling_show_overhangs", { enabled: true, angle: 45 });
  ov.objects.forEach((o, i) => console.log(res[i], o.overhangAreaMm2, o.steepestOverhangAngle));
  await lay.call("layerling_capture_image", { face: "front" });
  await sleep(800); await page.screenshot({ path: `${SH}/front2.png` });
} catch (e) { console.error(e); }
await browser.close(); lay.close();
