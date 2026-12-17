// Probe 5: does hollow_object on an already-hollowed box replace its settings (pockets) cleanly?
import { Layerling, openEditor, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
await lay.call("layerling_create_shape", { kind: "box", width: 110, depth: 70, height: 30, color: "#8e44ad" });
let id = (await objs()).at(-1).id;
const r = (cx, cz, w, d) => [[cx - w / 2, cz - d / 2], [cx + w / 2, cz - d / 2], [cx + w / 2, cz + d / 2], [cx - w / 2, cz + d / 2]].map(([x, z]) => ({ x, z }));
await lay.call("layerling_hollow_object", { id, thickness: 2, pockets: [{ points: r(13, 12, 18.6, 8.6), depth: 20 }] });
let o = await objs(); console.log("after 1:", o.map((x) => `${x.id} ${x.name ?? ""} ${JSON.stringify(x.size ?? x.dimensions ?? "")}`));
id = o.at(-1).id;
await lay.call("layerling_hollow_object", { id, thickness: 2, pockets: [{ points: r(13, 12, 18.6, 8.6), depth: 20 }, { points: r(40, 12, 18.6, 8.6), depth: 20 }] });
o = await objs(); console.log("after 2:", o.map((x) => `${x.id} ${x.name ?? ""}`));
await lay.call("layerling_capture_image", { face: "top" }); await sleep(800);
await page.screenshot({ path: "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/bd/30-rehollow.png" });
// does the Hollow panel show the pockets when opened on it?
await lay.call("layerling_select_objects", { ids: [o.at(-1).id] }); await sleep(400);
await page.locator(`button[title^="Hollow"]`).filter({ visible: true }).first().click(); await sleep(1500);
const ex = page.locator("[data-testid=shell-extras]").first(); if (!(await ex.evaluate((d) => d.open))) { await ex.locator("summary").click(); await sleep(500); }
console.log("pocket text:", (await page.locator("[data-testid=shell-pockets]").first().innerText().catch(() => "none")).replace(/\s+/g, " ").slice(0, 300));
await browser.close(); lay.close();
