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
await page.mouse.click(52, 118); await sleep(1500);
for (const [rx, ry] of [[-90, 0], [90, 0], [90, 180]]) {
  await lay.call("layerling_create_shape", { kind: "rib", ribStyle: "gusset", width: 20, height: 14, depth: 10, rotationX: rx, rotation: ry, x: 4, z: 9, color: "#f97316", name: "G" });
  await sleep(1500); await page.screenshot({ path: `${SHOTS}/4-${rx}_${ry}.png`, clip: { x: 800, y: 450, width: 450, height: 330 } });
  await lay.call("layerling_delete_objects", { ids: [(await objs()).at(-1).id] });
}
await browser.close(); lay.close();
