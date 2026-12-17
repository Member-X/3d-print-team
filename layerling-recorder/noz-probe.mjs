// probe: open the truss design, open Print check, dump the panel's controls + screenshots
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/noz-shots";
fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
await lay.call("layerling_open_project", { path: "H:/ClaudeStuff/3d-print-team/video-scripts/nozzle-04-vs-08/print-files/truss-phone-stand.lyl" });
await sleep(4000);
await page.screenshot({ path: SH + "/p0.png" });
const b = page.getByRole("button", { name: "Print check", exact: true }).filter({ visible: true }).first();
console.log("print check buttons", await b.count());
await b.click(); await sleep(5000);
await page.screenshot({ path: SH + "/p1.png" });
const txt = await page.evaluate(() => {
  const out = [];
  document.querySelectorAll("select,input,button").forEach((e) => {
    const r = e.getBoundingClientRect(); if (r.width === 0) return;
    const lab = e.closest("label")?.innerText || e.getAttribute("aria-label") || e.innerText || "";
    if (/nozzle|0\.4|0\.8|check|thin/i.test(lab + (e.value || ""))) out.push(`${e.tagName} [${lab.trim().slice(0, 60)}] val=${e.value} @${Math.round(r.x)},${Math.round(r.y)}`);
  });
  return out.join("\n");
});
console.log(txt);
console.log((await lay.call("layerling_list_objects")).objects.map((o) => o.name + " " + o.id).join("\n"));
await browser.close(); lay.close();
