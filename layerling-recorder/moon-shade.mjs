// Moon shade: same octagon loft as the star shade, with slim crescent moons punched through all 8 faces.
// Each moon = teardrop (pointed top, no ceiling flatter than 45 degrees) with a round bite taken out of its right side.
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUT = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-star-lamp/print-files";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/moon";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 900 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const c = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const upd = (a) => lay.call("layerling_update_object", a);
const SHADE = { kind: "loft", name: "Shade", width: 82, depth: 82, height: 140, elevation: 0, rotation: 22.5, color: "#f8fafc", loftBottomOutline: "polygon", loftTopOutline: "polygon", loftBottomSides: 8, loftTopSides: 8, loftBottomWidth: 82, loftBottomDepth: 82, loftTopWidth: 66, loftTopDepth: 66, loftWall: 2 };
// Round crescent: a 12 mm disc with a 21.6 mm round bite, 40% thick, tilted 12.5 degrees (smallest flat top edge found).
const DIA = 12, BR = 10.8, BD = 9.6, TILT = 12.5 * Math.PI / 180, LEN = 4;
async function moon(x, el) {
  const cy = el + DIA / 2;  // centre height of the disc
  const t = await c({ kind: "cylinder", width: DIA, depth: DIA, height: LEN, sides: 64, rotationX: 90, x, z: 70, elevation: cy - LEN / 2 });
  const b = await c({ kind: "cylinder", width: 2 * BR, depth: 2 * BR, height: 6, sides: 96, rotationX: 90, x: x + BD * Math.cos(TILT), z: 70, elevation: cy + BD * Math.sin(TILT) - 3, hole: true });
  await lay.call("layerling_group_objects", { ids: [t, b] });
  return last();
}
try {
  await c(SHADE);
  const ids = [];
  for (let i = 0; i < 7; i++) ids.push(await moon(-4.5, 14 + 17 * i));
  for (let i = 0; i < 6; i++) ids.push(await moon(7.5, 22.5 + 17 * i));
  await lay.call("layerling_group_objects", { ids });
  const moons = await last();
  await upd({ id: moons, name: "Moons", color: "#facc15" });
  let o = (await objs()).find((q) => q.id === moons);
  console.log("MOONS", JSON.stringify([o.dimensions, o.position]));
  const sid = async () => (await objs()).find((q) => q.dimensions.height >= 139 && q.id !== moons).id;
  const P = async (dir) => lay.call("layerling_punch", { punchId: moons, targetId: await sid(), direction: dir, timeoutMs: 90000 });
  await P("y");
  await upd({ id: moons, rotation: 90, x: 70, z: 0.0001 });
  await P("x");
  { const sh0 = await sid(); const s0 = (await objs()).find((q) => q.id === sh0); console.log("ROT before turn", JSON.stringify(s0.rotation)); await upd({ id: s0.id, rotation: (s0.rotation?.y ?? 0) + 45 }); await lay.call("layerling_capture_image", { face: "top" }); await sleep(800); await page.screenshot({ path: `${SH}/mid-top.png` }); }
  await P("x");
  await upd({ id: moons, rotation: 0.0001, x: 0.0001, z: 70 });
  await P("y");
  await upd({ id: moons, hidden: true });
  const fin = await sid();
  o = (await objs()).find((q) => q.id === fin);
  console.log("SHADE", JSON.stringify([o.name, o.dimensions, o.position, o.rotation]));
  const ov = await lay.call("layerling_show_overhangs", { enabled: true, angle: 45, ids: [fin] });
  console.log("OV", JSON.stringify(ov.objects));
  const pc = await lay.call("layerling_check_print", { ids: [fin] }).catch((e) => ({ err: e.message }));
  console.log("CHECK", JSON.stringify(pc).slice(0, 600));
  const ex = await lay.call("layerling_export_mesh", { format: "stl", ids: [fin], path: `${OUT}/moon-shade.stl`, timeoutMs: 120000 });
  console.log("EXPORT", JSON.stringify(ex));
  await lay.call("layerling_save_project", { path: `${OUT}/moon-shade.lyl`, overwrite: true }).then((r) => console.log("SAVED", JSON.stringify(r).slice(0, 200))).catch((e) => console.log("save err", e.message.slice(0, 200)));
  await lay.call("layerling_show_overhangs", { enabled: false });
  for (const f of ["front", "front-right-top"]) {
    await lay.call("layerling_capture_image", { face: f });
    await sleep(1200);
    await page.screenshot({ path: `${SH}/shade-${f}.png` });
  }
} catch (e) {
  console.error(e);
  await page.screenshot({ path: `${SH}/shade-err.png` });
}
await browser.close();
lay.close();
