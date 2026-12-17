import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/jp";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const cam = async (face) => { await lay.call("layerling_capture_image", { face }); await sleep(800); };
const B = (n) => page.getByRole("button", { name: n, exact: true }).filter({ visible: true }).first();
async function test(tag, make, axis, conn, faces) {
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map(x => x.id) });
  await page.keyboard.press("Escape"); await sleep(300);
  await make(); const id = (await objs()).at(-1).id; await lay.call("layerling_select_objects", { ids: [id] }); await sleep(500);
  await B("Split").click(); await sleep(1200); await B(axis).click(); await sleep(700); await B(conn).click(); await sleep(1800);
  const msg = await page.evaluate(() => [...document.querySelectorAll("span,p")].filter(e => e.offsetParent && /fits|Room for|left out|placed/i.test(e.textContent)).map(e => e.textContent.trim()).slice(0, 3)); console.log(tag, JSON.stringify(msg));
  for (const f of faces) { await cam(f); await page.screenshot({ path: `${SH}/p7-${tag}-${f}.png` }); }
  await B("Cancel").click().catch(() => {}); await sleep(500);
}
await test("sign", () => lay.call("layerling_create_shape", { kind: "box", width: 300, depth: 60, height: 10 }), "X", "Dowels", ["front-right-top", "right-top", "right"]);
await test("org", () => lay.call("layerling_create_shape", { kind: "box", width: 300, depth: 90, height: 40 }), "X", "Dovetail", ["front-right-top", "right"]);
await test("cup", async () => { await lay.call("layerling_create_shape", { kind: "cylinder", width: 90, depth: 90, height: 300 }); const id = (await objs()).at(-1).id; await lay.call("layerling_hollow_object", { id, thickness: 3, openings: "top" }); }, "Z", "Lip", ["front-right-top", "top"]);
await test("fig", () => lay.call("layerling_create_shape", { kind: "cylinder", width: 60, depth: 60, height: 80 }), "Z", "Magnets", ["front-right-top", "top"]);
await browser.close(); lay.close(); process.exit(0);
