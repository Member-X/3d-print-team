import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/jp";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const shot = async (n) => { await sleep(900); await page.screenshot({ path: `${SH}/p4-${n}.png` }); };
const cam = async (face) => { await lay.call("layerling_capture_image", { face }); await sleep(700); };
// workplane size check
await lay.call("layerling_create_shape", { kind: "box", width: 300, depth: 60, height: 8 }); await cam("top"); await shot("top300");
const ws = await page.evaluate(() => localStorage.getItem("layerling.workspaceDefault.global")); console.log("WS", ws);
// dowel split preview from different views
let id = (await objs()).at(-1).id; await lay.call("layerling_select_objects", { ids: [id] }); await sleep(500);
await page.getByRole("button", { name: "Split", exact: true }).filter({ visible: true }).first().click(); await sleep(1200);
await page.getByRole("button", { name: "X", exact: true }).filter({ visible: true }).first().click(); await sleep(800);
await page.getByRole("button", { name: "Dowels", exact: true }).filter({ visible: true }).first().click(); await sleep(1500);
for (const f of ["right", "right-top", "front-right-top", "left-top"]) { await cam(f); await shot("dowel-" + f); }
await page.keyboard.press("Escape"); await sleep(500);
// thread insert
await lay.call("layerling_delete_objects", { ids: (await objs()).map(o => o.id) });
await lay.call("layerling_create_shape", { kind: "roundedBox", width: 40, depth: 40, height: 20 }); id = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [id] }); await cam("front-right-top"); await sleep(500);
const r = await lay.call("layerling_thread_insert", { id, size: "M3" }).catch(e => String(e)); console.log("TI", JSON.stringify(r).slice(0, 600)); await shot("ti");
// snap fit
await lay.call("layerling_delete_objects", { ids: (await objs()).map(o => o.id) });
await lay.call("layerling_create_shape", { kind: "snapFit" }); await cam("front-right-top"); await shot("snap"); console.log("SNAP", JSON.stringify((await objs()).map(o => [o.name, o.dimensions])));
await browser.close(); lay.close(); process.exit(0);
