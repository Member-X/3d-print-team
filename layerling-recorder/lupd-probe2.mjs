import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUT = process.argv[2];
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 1000 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const shot = async (n, face, outs = 2) => { await lay.call("layerling_select_objects", { ids: [] }).catch(()=>{}); await lay.call("layerling_capture_image", { face }).catch(() => {}); await sleep(600); await btn("Home view").click().catch(()=>{}); await sleep(600); if (face) { await lay.call("layerling_capture_image", { face }).catch(() => {}); } for (let i=0;i<outs;i++){ await btn("Zoom out").click().catch(()=>{}); await sleep(250);} await sleep(1200); await page.screenshot({ path: `${OUT}/${n}.png` }); };
await lay.call("layerling_create_shape", { kind: "skadis", name: "Board", settings: { skadisPart: "board" } });
const board = (await objs()).at(-1); console.log("board pos", JSON.stringify(board.position), JSON.stringify(board.dimensions));
// one J hook placed in front, check side
await lay.call("layerling_create_shape", { kind: "skadis", name: "J", x: 0, z: 30, elevation: 100, settings: { skadisPart: "hook", skadisHookStyle: "j" } });
const h = (await objs()).at(-1); console.log("hook", JSON.stringify(h.position), JSON.stringify(h.dimensions), JSON.stringify(h.settings));
await shot("side-left", "left", 1);
await shot("front", "front", 1);
await shot("top", "top", 1);
await browser.close(); lay.close();
