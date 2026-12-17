import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/lamp-probe";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
await lay.call("layerling_create_shape", { kind: "loft", name: "Hex", height: 140, loftWall: 2, width: 82, depth: 71, loftBottomOutline: "polygon", loftBottomSides: 6, loftTopOutline: "polygon", loftTopSides: 6, loftBottomWidth: 82, loftBottomDepth: 71, loftTopWidth: 66, loftTopDepth: 57.2 });
const hex = (await objs()).at(-1).id;
await lay.call("layerling_create_shape", { kind: "star", name: "S", width: 8, depth: 8, height: 4, rotationX: 270, z: 70, elevation: 70 });
const s = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [s, hex] }); await sleep(600);
await page.getByRole("button", { name: "Punch", exact: true }).filter({ visible: true }).first().click(); await sleep(800);
await page.getByRole("button", { name: "Punch", exact: true }).filter({ visible: true }).last().click();
for (let i = 0; i < 25; i++) {
  const r = await page.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => e.children.length === 0 && /Could not/.test(e.textContent)).map((e) => { const b = e.getBoundingClientRect(); const cs = getComputedStyle(e.closest("[class]")); return [e.textContent.slice(0, 90), Math.round(b.x), Math.round(b.y), Math.round(b.width), e.closest("[class]").className.slice(0, 60), cs.opacity]; }));
  console.log(i * 200, JSON.stringify(r));
  if (i === 3) await page.screenshot({ path: `${SH}/err-toast.png` });
  await sleep(200);
}
await browser.close(); lay.close();
