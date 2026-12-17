// Builds the three test hooks for the wall-hook video and exports STLs.
// A = printed standing on its back (weak), B = printed on its side (strong), C = on its side + rounded corner + gusset.
import { Layerling, openEditor, sleep } from "./lib.mjs";
import { HOOK_SVG } from "./hook-profile.mjs";
const OUT = "H:/ClaudeStuff/3d-print-team/video-scripts/wall-hook-strength/test-hooks";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/hook";
const W = 12; // hook width (= extrusion height)
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1);
for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
const near = (a, b) => Math.abs(a - b) < 0.05;

async function makeHook(name, color, strong) {
  await lay.call("layerling_import_file", { fileName: "hook.svg", text: HOOK_SVG });
  const hook = await last();
  await lay.call("layerling_update_object", { id: hook.id, height: W, color, name: "Hook body", x: 10, z: -10 });
  await sleep(2500);
  const parts = [hook.id];
  if (strong) {
    const e = await lay.call("layerling_list_edges", { id: hook.id });
    const c = e.edges.find((g) => near(g.points[0], -6) && near(g.points[3], -6) && near(g.points[2], -2) && near(g.points[5], -2));
    await lay.call("layerling_apply_edge_treatment", { id: hook.id, kind: "fillet", edgeIds: [c.id], amount: 4, timeoutMs: 60000 });
    await lay.call("layerling_create_shape", { kind: "rib", ribStyle: "gusset", width: 20, height: 14, depth: W, rotationX: 90, x: 4, z: 9, color, name: "Gusset" });
    const gs = await last(); await lay.call("layerling_update_object", { id: gs.id, elevation: -1 }); parts.push(gs.id);
  }
  for (const z of [-15, -32]) {
    await lay.call("layerling_create_shape", { kind: "countersink", screwSize: "#6", height: 4.4, rotationZ: -90, x: -8.2, z, elevation: W / 2 - 3.545, name: "Screw hole" });
    const h = await last(); parts.push(h.id);
    console.log("hole", JSON.stringify(h.dimensions), h.hole, JSON.stringify(h.position));
  }
  const g = await lay.call("layerling_group_objects", { ids: parts, name });
  console.log("group", JSON.stringify(g).slice(0, 200));
  const grp = await last(); await lay.call("layerling_update_object", { id: grp.id, name }); return grp;
}
const A = await makeHook("Hook A (on its back)", "#ef4444", false);
const B = await makeHook("Hook B (on its side)", "#2563eb", false);
const C = await makeHook("Hook C (side + rib)", "#16a34a", true);
await lay.call("layerling_update_object", { id: A.id, rotationZ: 90 }); await sleep(800);
await lay.call("layerling_update_object", { id: A.id, x: -60, z: 0, elevation: 14 });
await lay.call("layerling_update_object", { id: B.id, x: 0, z: 0 });
await lay.call("layerling_update_object", { id: C.id, x: 55, z: 0 });
await sleep(1500);
console.log(JSON.stringify((await objs()).map((o) => [o.name, o.dimensions, o.position, o.rotation])));
for (const [o, f] of [[A, "hook-A-on-its-back"], [B, "hook-B-on-its-side"], [C, "hook-C-side-plus-rib"]]) {
  const r = await lay.call("layerling_export_mesh", { ids: [o.id], format: "stl", path: `${OUT}/${f}.stl`, timeoutMs: 60000 });
  const est = await lay.call("layerling_estimate_print", { ids: [o.id], material: "pla" });
  console.log(f, JSON.stringify(r).slice(0, 200), "grams~", est.estimate?.grams);
}
await lay.call("layerling_save_project").catch((e) => console.log("save", e.message.slice(0, 100)));
await page.getByRole("button", { name: "Home view", exact: true }).first().click().catch(() => {}); await sleep(1500);
await page.screenshot({ path: `${SHOTS}/5-three.png` });
await page.mouse.click(52, 118); await sleep(1500);
await lay.call("layerling_set_section_view", { enabled: true, axis: "y", center: true, showPlane: false, cutFace: "hatch" }); await sleep(2000);
await page.screenshot({ path: `${SHOTS}/6-section.png` });
await browser.close(); lay.close();
