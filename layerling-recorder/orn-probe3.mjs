// Probe 3: Pattern tool, Circle layout fields; Cut out tool panel; cone rotation mapping.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUTD = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/orn-probe";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const btn = (n) => page.getByRole("button", { name: n, exact: true }).filter({ visible: true }).first();
const asides = async () => (await page.locator("aside").filter({ visible: true }).allInnerTexts()).map((t) => t.split("\n").map((s) => s.trim()).filter(Boolean).join(" | "));
const out = {};
await lay.call("layerling_create_shape", { kind: "box", width: 34, depth: 9, height: 6, x: 25 }); const bid = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [bid] }); await sleep(800);
await btn("Pattern").click(); await sleep(1000);
await page.locator("aside").filter({ hasText: "A row, grid or circle of copies" }).getByText("Circle", { exact: true }).first().click(); await sleep(800);
out.patternCircle = (await asides()).at(-1);
await page.screenshot({ path: `${OUTD}/pattern-circle.png` });
await btn("Cancel").click().catch(() => {}); await sleep(500);
// Cut out panel with a cone + tube
await lay.call("layerling_create_shape", { kind: "tube", width: 61, depth: 61, height: 6, bevel: 3.5 }); const tub = (await objs()).at(-1).id;
await lay.call("layerling_create_shape", { kind: "cone", width: 5, depth: 5, height: 2.5, baseRadius: 2.5, topRadius: 0, rotationZ: 90, x: 30.75, elevation: 1.75 }); const cone = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [cone, tub] }); await sleep(800);
await btn("Cut out").click(); await sleep(1200);
out.cutout = (await asides()).at(-1);
await page.screenshot({ path: `${OUTD}/cutout.png` });
await page.keyboard.press("Escape"); await sleep(400);
// how the UI shows the cone's rotation and position
await lay.call("layerling_select_objects", { ids: [cone] }); await sleep(800);
const insp = page.locator("aside.shape-inspector").filter({ visible: true }).first();
for (const t of ["Position", "Rotation"]) { const h = insp.getByText(t, { exact: true }).first(); await h.click().catch(() => {}); await sleep(400); }
out.coneInputs = await insp.evaluate((el) => [...el.querySelectorAll("input")].map((i) => {
  let lab = ""; let n = i; for (let k = 0; k < 4 && !lab; k++) { n = n.parentElement; lab = (n?.innerText || "").split("\n")[0]; }
  return lab + " = " + i.value;
}));
fs.writeFileSync(`${OUTD}/probe3.json`, JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1).slice(0, 4000));
await browser.close(); lay.close();
