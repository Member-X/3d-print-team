// Probe the Layerling 1.191 Lid panel: screenshots + the visible controls' names, for newlids-long.mjs.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/newlid";
fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const o0 = await objs(); if (o0.length) await lay.call("layerling_delete_objects", { ids: o0.map((x) => x.id) });
await lay.call("layerling_create_shape", { kind: "roundedBox", name: "Box", width: 80, depth: 60, height: 50, color: "#3b82f6" });
let id = (await objs()).at(-1).id;
await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top" });
id = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [id] }); await sleep(500);
await page.getByRole("button", { name: "Lid", exact: true }).filter({ visible: true }).first().click(); await sleep(2500);
await page.screenshot({ path: `${SH}/1-panel.png` });
const dump = async (tag) => {
  const items = await page.evaluate(() => {
    const out = []; const panel = document.querySelector('[class*="lid" i]') || document.body;
    for (const el of document.querySelectorAll("button, label, input, select, [role=slider], [role=radio], [role=tab]")) {
      const r = el.getBoundingClientRect(); if (r.width === 0 || r.x < 1300) continue;
      out.push(`${el.tagName}${el.type ? "[" + el.type + "]" : ""} "${(el.getAttribute("aria-label") || el.textContent || el.value || "").trim().slice(0, 60)}" @${Math.round(r.x)},${Math.round(r.y)}`);
    }
    return out;
  });
  fs.writeFileSync(`${SH}/${tag}.txt`, items.join("\n")); console.log(tag, items.length, "controls");
};
await dump("1-controls");
// scroll the panel down and dump again
await page.mouse.move(1700, 700); for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 400); await sleep(200); }
await page.screenshot({ path: `${SH}/2-scrolled.png` }); await dump("2-controls");
for (let i = 0; i < 6; i++) { await page.mouse.wheel(0, 400); await sleep(200); }
await page.screenshot({ path: `${SH}/3-scrolled.png` }); await dump("3-controls");
await browser.close(); process.exit(0);
