import { Layerling, openEditor, sleep } from "./lib.mjs";
import { HOOK_SVG } from "./hook-profile.mjs";
import fs from "node:fs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/hook";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const shot = async (n) => { await sleep(1500); await page.screenshot({ path: `${SHOTS}/${n}.png` }); };
for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
await lay.call("layerling_import_file", { fileName: "hook.svg", text: HOOK_SVG });
let hook = (await objs()).at(-1);
await lay.call("layerling_update_object", { id: hook.id, height: 10, color: "#2563eb", name: "Hook" });
const e = await lay.call("layerling_list_edges", { id: hook.id });
const near = (a, b) => Math.abs(a - b) < 0.05;
const corner = e.edges.find((g) => near(g.points[0], -6) && near(g.points[3], -6) && near(g.points[2], -2) && near(g.points[5], -2));
console.log("corner edge", corner?.id);
try { console.log("fillet:", JSON.stringify(await lay.call("layerling_apply_edge_treatment", { id: hook.id, kind: "fillet", edgeIds: [corner.id], amount: 4 })).slice(0, 300)); } catch (err) { console.log("FILLET ERR", err.message.slice(0, 300)); }
for (const rx of [90, -90]) {
  const r = await lay.call("layerling_create_shape", { kind: "rib", ribStyle: "gusset", width: 20, height: 14, depth: 10, rotationX: rx, x: 4, z: 9, color: "#f97316", name: `Gusset ${rx}` });
  console.log("rib", rx, JSON.stringify((await objs()).at(-1).dimensions), JSON.stringify((await objs()).at(-1).position));
  await lay.call("layerling_set_section_view", { enabled: false }).catch(() => {});
  await page.getByRole("button", { name: "Home view", exact: true }).first().click().catch(() => {});
  await shot(`2-rib${rx}`);
  if (rx === 90) await lay.call("layerling_delete_objects", { ids: [(await objs()).at(-1).id] });
}
await browser.close(); lay.close();
