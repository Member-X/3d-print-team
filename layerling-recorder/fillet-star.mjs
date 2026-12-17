import { Layerling, openEditor, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const btn = (n) => page.getByRole("button", { name: n, exact: true }).filter({ visible: true }).first();
const tab = (n) => page.getByRole("tab", { name: n, exact: true }).filter({ visible: true }).first();
for (const o of (await lay.call("layerling_list_objects")).objects) await lay.call("layerling_delete_objects", { ids: [o.id] });
await tab("Sketch").click(); await sleep(1000); await btn("Extrude sketch").click(); await sleep(1500);
await btn("Add sketch shape").click(); await sleep(500); await page.getByText(process.argv[2] || "Star", { exact: true }).filter({ visible: true }).first().click(); await sleep(600);
await page.getByRole("button", { name: /Finish sketch/i }).filter({ visible: true }).first().click(); await sleep(3500);
const id = (await lay.call("layerling_list_objects")).objects.at(-1).id; await lay.call("layerling_update_object", { id, height: 25 }); await sleep(1200);
try { const r = await lay.call("layerling_apply_edge_treatment", { id, kind: "fillet", edgeIds: "top", amount: 1, timeoutMs: 60000 }); console.log("top OK", JSON.stringify(r).slice(0, 150)); } catch (e) { console.log("top ERR", String(e).slice(0, 250)); }
try { await lay.call("layerling_hollow_object", { id, thickness: 2.4, openings: "top", timeoutMs: 60000 }); console.log("hollow OK"); } catch (e) { console.log("hollow ERR", String(e).slice(0, 200)); }
await browser.close(); lay.close(); process.exit(0);
