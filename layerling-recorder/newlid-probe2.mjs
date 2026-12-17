// Probe 2: Latches = 1 (tiles), then each tile's options; Hinge on (snap-in). Screens + control dumps.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/newlid";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const o0 = await objs(); if (o0.length) await lay.call("layerling_delete_objects", { ids: o0.map((x) => x.id) });
await lay.call("layerling_create_shape", { kind: "roundedBox", name: "Box", width: 80, depth: 60, height: 50, color: "#3b82f6" });
let id = (await objs()).at(-1).id; await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top" }); id = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [id] }); await sleep(500);
await page.getByRole("button", { name: "Lid", exact: true }).filter({ visible: true }).first().click(); await sleep(2500);
const dump = async (tag) => {
  const items = await page.evaluate(() => [...document.querySelectorAll("button, label, input, [title]")].filter((el) => { const r = el.getBoundingClientRect(); return r.width && r.x > 1560 && r.y > 60 && r.y < 1060; })
    .map((el) => `${el.tagName}${el.type ? "[" + el.type + "]" : ""} "${(el.getAttribute("aria-label") || el.getAttribute("title") || el.textContent || el.value || "").trim().slice(0, 50)}" @${Math.round(el.getBoundingClientRect().x)},${Math.round(el.getBoundingClientRect().y)}`));
  fs.writeFileSync(`${SH}/${tag}.txt`, [...new Set(items)].join("\n"));
};
const latch = page.locator("label", { hasText: /^Latches/ }).filter({ visible: true }).first();
await latch.scrollIntoViewIfNeeded(); await sleep(400);
const inp = page.locator("input[type=text]").filter({ visible: true });
// the Latches text field sits right of its label
const lb = await latch.boundingBox();
for (let i = 0; i < await inp.count(); i++) { const b = await inp.nth(i).boundingBox(); if (b && Math.abs(b.y - lb.y) < 12) { await inp.nth(i).fill("1"); await inp.nth(i).press("Enter"); break; } }
await sleep(2500); await latch.scrollIntoViewIfNeeded(); await page.mouse.move(1700, 600); await page.mouse.wheel(0, 250); await sleep(600);
await page.screenshot({ path: `${SH}/4-latch-tiles.png` }); await dump("4-controls");
for (const t of ["Hook clasps", "Draw latches"]) {
  const tile = page.locator("button", { hasText: t }).filter({ visible: true }).first();
  if (await tile.count()) { await tile.click(); await sleep(3000); await page.screenshot({ path: `${SH}/5-${t}.png` }); await dump(`5-${t}`); }
  else console.log("no tile", t);
}
// hinge
const hinge = page.locator("label", { hasText: /^Hinge$/ }).filter({ visible: true }).first();
await hinge.scrollIntoViewIfNeeded(); await hinge.click(); await sleep(2500); await hinge.scrollIntoViewIfNeeded(); await page.mouse.wheel(0, 200); await sleep(500);
await page.screenshot({ path: `${SH}/6-hinge.png` }); await dump("6-hinge");
await browser.close(); process.exit(0);
