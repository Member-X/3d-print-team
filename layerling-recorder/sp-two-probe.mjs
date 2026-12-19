import { Layerling, openEditor, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const { browser } = await openEditor(lay, { width: 1600, height: 900 });
const call = (n, a = {}) => lay.call(n, a);
const objs = async () => (await call("layerling_list_objects")).objects;
for (const o of await objs()) await call("layerling_delete_objects", { ids: [o.id] });
const c = await call("layerling_create_shape", { kind: "text", text: "2", width: 280, depth: 400, height: 30, textStretch: true });
const id = c.id ?? c.object?.id;
let o = (await objs()).find((x) => x.id === id); console.log("stretch flag at create:", o.textStretch);
if (!o.textStretch) { const u = await call("layerling_update_object", { id, textStretch: true }).catch((e) => ({ err: e.message })); console.log("update:", JSON.stringify(u).slice(0, 200)); o = (await objs()).find((x) => x.id === id); console.log("stretch flag now:", o.textStretch); }
const m = await call("layerling_measurements", { ids: [id] }).catch((e) => ({ err: e.message })); console.log("measure:", JSON.stringify(m).slice(0, 400));
const r = await call("layerling_split_objects", { ids: [id], fitPrinter: true, bedWidth: 256, bedDepth: 256, bedHeight: 256, dryRun: true });
console.log("pieces x:", r.objects?.map((p) => p.position.x.toFixed(1)).join(", "));
for (const o of await objs()) await call("layerling_delete_objects", { ids: [o.id] });
await browser.close(); lay.close();
