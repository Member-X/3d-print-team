import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const call = (n, a = {}) => lay.call(n, a);
const objs = async () => (await call("layerling_list_objects")).objects;
const idOf = (r) => r?.id ?? r?.object?.id;
const upd = (a) => call("layerling_update_object", a);
const COL = { pen: "#2f8fdd", lid: "#e0a030", sign: "#3a7d44", two: "#d94f8a", box: "#c8423a", jar: "#e6b422", grip: "#5d6d7e", die: "#c0392b" };
for (const o of await objs()) await call("layerling_delete_objects", { ids: [o.id] });
const B = {
  async grip() {
    const r = idOf(await call("layerling_create_shape", { kind: "cylinder", width: 40, depth: 40, height: 15, color: COL.grip }));
    const k = idOf(await call("layerling_create_shape", { kind: "knurl", width: 40, depth: 40, height: 80, elevation: 15, color: COL.grip, settings: { knurlPattern: "diamond", knurlDepth: 1.2, knurlCount: 20, knurlChamfer: 0 } }));
    const g = await call("layerling_group_objects", { ids: [r, k] }); return idOf(g) ?? last();
  },
};
const OUTF = "H:/ClaudeStuff/3d-print-team/video-scripts/split-deep-dive/models/grip-layerling.stl";
const g = await B.grip();
console.log("export", JSON.stringify(await call("layerling_export_mesh", { ids: [g], format: "stl", path: OUTF, overwrite: true })).slice(0, 300));
for (const o of await objs()) await call("layerling_delete_objects", { ids: [o.id] });
const im = await call("layerling_import_file", { fileName: "grip.stl", base64: fs.readFileSync(OUTF).toString("base64"), color: COL.grip, timeoutMs: 90000 });
const id = idOf(im) ?? (await objs()).at(-1).id; console.log("imported", JSON.stringify((await objs()).map(o => [o.name, o.kind, o.dimensions, o.position])));
const ms = (z) => call("layerling_measure_section", { axis: "z", offset: z, from: { x: -25, z: 0, elevation: z }, to: { x: 25, z: 0, elevation: z }, snapRadius: 4 }).then(r => r.distance?.toFixed(2)).catch(e => "err " + e.message.slice(0, 80));
console.log("before: d@10", await ms(10), "d@25", await ms(25), "d@50", await ms(50));
const r = await call("layerling_split_objects", { ids: [id], axis: "z", position: 8, stretch: 30, stretchFill: "replace", timeoutMs: 60000 });
console.log("replace", JSON.stringify(r).slice(0, 250));
console.log("after: d@10", await ms(10), "d@25", await ms(25), "d@35", await ms(35), "d@50", await ms(50), JSON.stringify((await objs()).map(o => o.dimensions)));
await call("layerling_select_objects", { ids: [] }); await call("layerling_capture_image", { face: "front" }); await sleep(800);
await page.screenshot({ path: "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/rp-merged.png" });
for (const o of await objs()) await call("layerling_delete_objects", { ids: [o.id] });
await browser.close(); lay.close();
