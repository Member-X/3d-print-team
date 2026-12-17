import { Layerling, openEditor, sleep } from "./lib.mjs";
import { HOOK_SVG } from "./hook-profile.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/hook";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
await lay.call("layerling_import_file", { fileName: "hook.svg", text: HOOK_SVG });
let hook = (await objs()).at(-1);
await lay.call("layerling_update_object", { id: hook.id, height: 10, color: "#2563eb", name: "Hook" });
await sleep(2500);
const e = await lay.call("layerling_list_edges", { id: hook.id });
const near = (a, b) => Math.abs(a - b) < 0.05;
const corner = e.edges.find((g) => near(g.points[0], -6) && near(g.points[3], -6) && near(g.points[2], -2) && near(g.points[5], -2));
for (let i = 0; i < 3; i++) { try { console.log("fillet:", JSON.stringify(await lay.call("layerling_apply_edge_treatment", { id: hook.id, kind: "fillet", edgeIds: [corner.id], amount: 4, timeoutMs: 60000 })).slice(0, 200)); break; } catch (err) { console.log("FILLET ERR", err.message.slice(0, 200)); await sleep(3000); } }
for (const [rx, ry, col] of [[-90, 0, "#f97316"], [90, 0, "#16a34a"], [-90, 180, "#a855f7"]]) {
  await lay.call("layerling_create_shape", { kind: "rib", ribStyle: "gusset", width: 20, height: 14, depth: 10, rotationX: rx, rotation: ry, x: 4, z: 9, color: col, name: `G ${rx} ${ry}` });
}
await page.mouse.click(52, 118); await sleep(2000); // view cube TOP
await page.screenshot({ path: `${SHOTS}/3-top.png` });
console.log(JSON.stringify((await objs()).map(o=>[o.name,o.rotation,o.position])));
await browser.close(); lay.close();
