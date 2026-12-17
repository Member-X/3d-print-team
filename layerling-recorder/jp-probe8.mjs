import { execFileSync } from "node:child_process";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/jp";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const clear = async () => { const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map(x => x.id) }); };
const B = (n) => page.getByRole("button", { name: n, exact: true }).filter({ visible: true }).first();
const selOpts = () => page.evaluate(() => [...document.querySelectorAll("select")].filter(s => s.offsetParent).map(s => ({ v: s.value, o: [...s.options].map(o => o.text).slice(0, 40) })));
// counterbore + polygon select options
await lay.call("layerling_create_shape", { kind: "counterbore", height: 9 }); await lay.call("layerling_select_objects", { ids: [await last()] }); await sleep(900);
console.log("CB", JSON.stringify(await selOpts()).slice(0, 900));
await clear(); await lay.call("layerling_create_shape", { kind: "polygon", sides: 6, hole: true, width: 12, depth: 12, height: 5 }); await lay.call("layerling_select_objects", { ids: [await last()] }); await sleep(900);
console.log("PG", JSON.stringify(await selOpts()).slice(0, 900));
// thick sign dowels
await clear(); await lay.call("layerling_create_shape", { kind: "roundedBox", width: 320, depth: 60, height: 20, settings: { cornerFillet: 4 } }); let id = await last();
await lay.call("layerling_select_objects", { ids: [id] }); await sleep(500);
await B("Split").click(); await sleep(1200); await B("X").click(); await sleep(700); await B("Dowels").click(); await sleep(1800);
console.log("SIGN", JSON.stringify(await page.evaluate(() => [...document.querySelectorAll("span,p")].filter(e => e.offsetParent && /fits|Room for/i.test(e.textContent)).map(e => e.textContent.trim()).slice(0, 2))));
await lay.call("layerling_capture_image", { face: "right" }); await sleep(900); await page.screenshot({ path: `${SH}/p8-sign-right.png` });
await lay.call("layerling_capture_image", { face: "top" }); await sleep(900); await page.screenshot({ path: `${SH}/p8-sign-top.png` });
await B("Cancel").click().catch(() => {}); await sleep(500);
// section of bracket from front
await clear();
await lay.call("layerling_create_shape", { kind: "box", width: 60, depth: 30, height: 8, color: "#3b82f6" }); const a = await last();
await lay.call("layerling_create_shape", { kind: "box", width: 8, depth: 30, height: 60, x: -26, color: "#3b82f6" }); const b = await last();
await lay.call("layerling_create_shape", { kind: "counterbore", screwSize: "M5", height: 9, x: 12 }); const c = await last();
await lay.call("layerling_create_shape", { kind: "polygon", nut: "M5", hole: true, sides: 6, x: 12, elevation: -0.5 }); const n = await last();
await lay.call("layerling_group_objects", { ids: [a, b, c, n] });
await lay.call("layerling_set_section_view", { enabled: true, axis: "z", position: 0 }); await lay.call("layerling_capture_image", { face: "front" }); await sleep(900);
for (let i = 0; i < 4; i++) { await page.mouse.move(800, 560); await page.mouse.wheel(0, -120); await sleep(80); } await sleep(700);
await page.screenshot({ path: `${SH}/p8-sec-front.png` });
await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(900); await page.screenshot({ path: `${SH}/p8-sec-frt.png` });
await lay.call("layerling_set_section_view", { enabled: false });
await browser.close(); lay.close(); process.exit(0);
