// Preview: lamp base with the cable going UNDER the base instead of a slit up the back.
// Placeholder sizes until the button box / plug / cable are measured.
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/under";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 900 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const c = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const upd = (a) => lay.call("layerling_update_object", a);
const BASEC = "#27272a", CABLE = "#f1f5f9";
import fs from "fs";
const snap = async (face, name) => { await lay.call("layerling_select_objects", { ids: [] }).catch(() => {}); const r = await lay.call("layerling_capture_image", { face, clean: true, plate: false }); const j = JSON.stringify(r); const m = j.match(/"(?:data|base64|image)":"([A-Za-z0-9+\/=]{1000,})"/); if (m) fs.writeFileSync(`${SH}/${name}.png`, Buffer.from(m[1], "base64")); else { console.log("NOIMG", j.slice(0, 300)); await sleep(1200); await page.screenshot({ path: `${SH}/${name}.png` }); } };
try {
  const parts = [
    await c({ kind: "loft", name: "Foot", width: 110, depth: 110, height: 24, color: BASEC, loftBottomOutline: "round", loftTopOutline: "polygon", loftTopSides: 8, loftBottomWidth: 110, loftBottomDepth: 110, loftTopWidth: 82, loftTopDepth: 82, loftSmooth: 0.6 }),
    await c({ kind: "polygon", name: "Ledge", sides: 8, width: 82, depth: 82, height: 6, elevation: 24, color: BASEC }),
    await c({ kind: "polygon", name: "Seat", sides: 8, width: 76.6, depth: 76.6, height: 6, elevation: 30, color: BASEC }),
  ];
  await lay.call("layerling_group_objects", { ids: parts }); let base = await last();
  const light = await c({ kind: "cylinder", name: "Light", width: 59.5, depth: 59.5, height: 9, elevation: 27, color: "#e5e7eb" });
  await lay.call("layerling_cut_out", { partId: light, hostId: base, clearance: 0.4, timeoutMs: 60000 });
  base = (await objs()).find((o) => o.id !== light && o.dimensions.width > 100).id;
  // 1) drop hole in the pocket floor at the back, big enough for plug + button box (placeholder 16 x 23)
  const d1 = await c({ kind: "cylinder", width: 16, depth: 16, height: 42, elevation: -1, z: -17, hole: true });
  const d2 = await c({ kind: "cylinder", width: 16, depth: 16, height: 42, elevation: -1, z: -24, hole: true });
  await lay.call("layerling_hull_objects", { ids: [d1, d2] }); const drop = await last();
  // 2) channel on the underside, from the drop hole to the back edge (Hull of two round holes)
  const u1 = await c({ kind: "cylinder", width: 7, depth: 7, height: 7, elevation: -1, z: -20, hole: true });
  const u2 = await c({ kind: "cylinder", width: 7, depth: 7, height: 7, elevation: -1, z: -62, hole: true });
  await lay.call("layerling_hull_objects", { ids: [u1, u2] }); const chan = await last();
  await lay.call("layerling_group_objects", { ids: [base, drop, chan] }); base = await last();
  await upd({ id: base, name: "Base", color: BASEC });
  const pc = await lay.call("layerling_check_print", { ids: [base] }).catch((e) => ({ err: e.message }));
  console.log("CHECK", JSON.stringify(pc).slice(0, 400));
  // views without the light
  await upd({ id: light, hidden: true });
  await snap("top", "1-top");
  await snap("bottom", "2-bottom");
  await snap("back", "3-back");
  await snap("back-right-top", "4-back-corner");
  // cable path shown in a cut-away
  await upd({ id: light, hidden: false });
  await c({ kind: "cylinder", name: "Cable down", width: 3.5, depth: 3.5, height: 28, elevation: 3, z: -28, color: CABLE });
  await c({ kind: "cylinder", name: "Cable out", width: 3.5, depth: 3.5, height: 50, rotationX: 90, z: -53, elevation: 3.5 - 25, color: CABLE });
  console.log("SEC", JSON.stringify(await lay.call("layerling_set_section_view", { enabled: true, axis: "x", offset: 0.01, cutFace: "fill", showPlane: false })).slice(0,300)); await sleep(1500);
  await snap("left", "5-cutaway"); await snap("right", "5b-cutaway");
  await snap("back-left-top", "6-cutaway-corner"); await snap("back-right-top", "6b-cutaway-corner");
  await lay.call("layerling_set_section_view", { enabled: false });
} catch (e) { console.error(e); await page.screenshot({ path: `${SH}/err.png` }); }
await browser.close(); lay.close();
