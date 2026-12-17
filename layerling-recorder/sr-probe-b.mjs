// Probe: where do the BOOK stencil's bridges and islands sit? (top view screenshot + numbers)
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sr";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const p = await mk({ kind: "box", width: 130, depth: 50, height: 1.2, color: "#2f80c0" });
const t = await mk({ kind: "text", text: "BOOK", width: 110, depth: 34, height: 1.2, hole: true, font: "Sans" });
await lay.call("layerling_group_objects", { ids: [p, t] }); const g = await last();
// islands
const sep = await mk({ kind: "box", width: 1, depth: 1, height: 1 }); await lay.call("layerling_delete_objects", { ids: [sep] });
const r = await lay.call("layerling_stencil_bridges", { ids: [g] }); console.log("BRIDGES", JSON.stringify(r).slice(0, 400));
const b = await last(); await lay.call("layerling_open_group", { id: b }); await sleep(600);
for (const o of await objs()) console.log(o.name, o.kind ?? "", JSON.stringify(o.position), JSON.stringify(o.dimensions), JSON.stringify(o.rotation ?? {}));
await lay.call("layerling_close_group", {}); await sleep(500);
await lay.call("layerling_capture_image", { face: "top" }); await sleep(800);
await page.screenshot({ path: SHOTS + "/probe-b-top.png" });
// islands' outlines: separate a copy
const g2 = await (async () => { const p2 = await mk({ kind: "box", width: 130, depth: 50, height: 1.2 }); const t2 = await mk({ kind: "text", text: "BOOK", width: 110, depth: 34, height: 1.2, hole: true, font: "Sans" }); await lay.call("layerling_group_objects", { ids: [p2, t2] }); return last(); })();
await lay.call("layerling_separate_parts", { id: g2 });
for (const o of (await objs()).filter((o) => o.dimensions.width < 40)) console.log("ISLAND", JSON.stringify(o.position), JSON.stringify(o.dimensions));
await browser.close(); process.exit(0);
