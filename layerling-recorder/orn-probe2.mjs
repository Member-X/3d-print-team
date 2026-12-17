// Probe 2: open the folded inspector sections and the Pattern tool, dump their labels.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUTD = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/orn-probe";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
const out = {};
async function openAll(names) {
  for (const t of names) {
    const h = insp().getByText(t, { exact: true }).first();
    if (await h.count()) { await h.evaluate((e) => e.scrollIntoView({ block: "center" })); await h.click().catch(() => {}); await sleep(500); }
  }
}
async function probe(n, a, sections) {
  const o0 = await objs(); if (o0.length) await lay.call("layerling_delete_objects", { ids: o0.map((x) => x.id) });
  await lay.call("layerling_create_shape", a); const id = (await objs()).at(-1).id;
  await lay.call("layerling_select_objects", { ids: [id] }); await sleep(1000);
  await openAll(sections);
  out[n] = (await insp().innerText()).split("\n").map((s) => s.trim()).filter(Boolean);
  await page.screenshot({ path: `${OUTD}/${n}-open.png`, fullPage: false });
  return id;
}
await probe("star", { kind: "star", width: 46, depth: 46, height: 62, starPoints: 7 }, ["Taper", "Twist & Lean", "Rotation", "Position"]);
await probe("box", { kind: "box", width: 34, depth: 9, height: 6 }, ["Narrow Along", "Slope Along"]);
const tid = await probe("text", { kind: "text", text: "Jaxon", width: 30, depth: 8, height: 1.2 }, ["Wrap around a cylinder"]);
// Pattern tool with a box selected
const o0 = await objs(); if (o0.length) await lay.call("layerling_delete_objects", { ids: o0.map((x) => x.id) });
await lay.call("layerling_create_shape", { kind: "box", width: 34, depth: 9, height: 6, x: 25 }); const bid = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [bid] }); await sleep(800);
await page.getByRole("button", { name: "Pattern", exact: true }).filter({ visible: true }).first().click(); await sleep(1200);
out.patternAll = (await page.locator("aside").filter({ visible: true }).allInnerTexts()).map((t) => t.split("\n").map((s) => s.trim()).filter(Boolean));
await page.screenshot({ path: `${OUTD}/pattern.png` });
// Add shape panel
await page.keyboard.press("Escape"); await sleep(400);
await page.getByRole("button", { name: "Add shape", exact: true }).filter({ visible: true }).first().click(); await sleep(1200);
out.addShape = await page.$$eval("button", (bs) => bs.filter((b) => b.offsetParent).map((b) => (b.getAttribute("aria-label") || b.innerText || "").trim()).filter(Boolean).slice(0, 400));
await page.screenshot({ path: `${OUTD}/addshape.png` });
fs.writeFileSync(`${OUTD}/probe2.json`, JSON.stringify(out, null, 1));
console.log("PROBE2_OK");
await browser.close(); lay.close();
