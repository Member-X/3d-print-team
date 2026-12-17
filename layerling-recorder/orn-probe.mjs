// Probe: dump inspector labels for the shapes the ornament video uses, and the visible toolbar buttons.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUTD = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/orn-probe";
fs.mkdirSync(OUTD, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const out = {};
out.buttons = await page.$$eval("button", (bs) => bs.filter((b) => b.offsetParent).map((b) => (b.getAttribute("aria-label") || b.innerText || "").trim()).filter(Boolean));
await page.screenshot({ path: `${OUTD}/empty.png` });
const shapes = [
  ["star", { kind: "star", width: 46, depth: 46, height: 62, starPoints: 7 }],
  ["box", { kind: "box", width: 34, depth: 9, height: 6 }],
  ["polygon", { kind: "polygon", sides: 6, width: 30, depth: 30, height: 6.5 }],
  ["text", { kind: "text", text: "Jaxon", width: 30, depth: 8, height: 1.2 }],
  ["tube", { kind: "tube", width: 70, depth: 70, height: 6, bevel: 3.5 }],
  ["cone", { kind: "cone", width: 5, depth: 5, height: 2.5, baseRadius: 2.5, topRadius: 0 }],
];
for (const [n, a] of shapes) {
  const o0 = await objs(); if (o0.length) await lay.call("layerling_delete_objects", { ids: o0.map((x) => x.id) });
  await lay.call("layerling_create_shape", a); const id = (await objs()).at(-1).id;
  await lay.call("layerling_select_objects", { ids: [id] }); await sleep(1200);
  const insp = page.locator("aside.shape-inspector").filter({ visible: true }).first();
  // open every collapsed section so all labels show
  const txt = await insp.evaluate((el) => {
    el.querySelectorAll("details:not([open])").forEach((d) => d.setAttribute("open", ""));
    return el.innerText;
  }).catch((e) => "ERR " + e.message);
  await sleep(500);
  const txt2 = await insp.innerText().catch(() => txt);
  out[n] = txt2.split("\n").map((s) => s.trim()).filter(Boolean);
  out[n + "_buttons"] = await insp.evaluate((el) => [...el.querySelectorAll("button")].map((b) => (b.getAttribute("aria-label") || b.innerText || "").trim()).filter(Boolean)).catch(() => []);
  await page.screenshot({ path: `${OUTD}/${n}.png` });
}
// right-click / ribbon tools with a text selected
out.ribbonAfterText = await page.$$eval("button", (bs) => bs.filter((b) => b.offsetParent).map((b) => (b.getAttribute("aria-label") || b.innerText || "").trim()).filter(Boolean));
fs.writeFileSync(`${OUTD}/probe.json`, JSON.stringify(out, null, 1));
console.log("PROBE_OK");
await browser.close(); lay.close();
