import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/moon";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 900 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const c = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const tests = [["star", 0, 0]];
for (const th of [2.5, 3.5]) for (const r of [-75, -60, -45, -30, 30, 45, 60, 75, 90, 180]) tests.push(["moon", th, r]);
try {
  const ids = [];
  for (const [i, [k, th, r]] of tests.entries()) {
    const x = -200 + i * 22;
    const w = await c({ kind: "box", name: `W${i}`, width: 18, depth: 2, height: 18, x, z: 0 });
    const m = k === "star"
      ? await c({ kind: "star", width: 8, depth: 8, height: 4, starPoints: 5, starInnerSize: 3.8, rotationX: 270, x, z: 10, elevation: 5 })
      : await c({ kind: "crescent", width: 10, depth: 10, height: 4, crescentThickness: th, crescentTipFillet: 0.3, rotationX: 270, rotation: r, x, z: 10, elevation: 4 });
    await lay.call("layerling_punch", { punchId: m, targetId: w, direction: "y", timeoutMs: 30000 }).catch((e) => console.log("fail", i, e.message.slice(0, 100)));
    await lay.call("layerling_update_object", { id: m, hidden: true });
    ids.push((await objs()).filter((o) => !o.hidden).at(-1).id);
  }
  for (const [i, id] of ids.entries()) {
    const ov = await lay.call("layerling_show_overhangs", { enabled: true, angle: 45, ids: [id] });
    const o = ov.objects[0]; console.log(JSON.stringify(tests[i]), o?.name, o?.overhangAreaMm2, o?.steepestOverhangAngle);
  }
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(800); await page.screenshot({ path: `${SH}/front3.png` });
} catch (e) { console.error(e); }
await browser.close(); lay.close();
