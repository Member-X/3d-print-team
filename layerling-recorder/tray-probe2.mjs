import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/tray"; const IMG = "H:/ClaudeStuff/3d-print-team/video-scripts/holiday-snack-tray/images/christmas-tree-silhouette-black.png";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const btn = (n) => page.getByRole("button", { name: n, exact: true }).filter({ visible: true }).first();
const tab = (n) => page.getByRole("tab", { name: n, exact: true }).filter({ visible: true }).first();
const shot = (n) => page.screenshot({ path: `${SH}/p2-${n}.png` });
for (const o of (await lay.call("layerling_list_objects")).objects) await lay.call("layerling_delete_objects", { ids: [o.id] });
await tab("Sketch").click(); await sleep(1000); await btn("Extrude sketch").click(); await sleep(1500);
const [fc] = await Promise.all([page.waitForEvent("filechooser"), btn("Add Image").click()]); await fc.setFiles(IMG); await sleep(2500);
await page.keyboard.press("Control+l"); await sleep(800); await shot("locked");
console.log("after lock, width input enabled?", await page.evaluate(() => [...document.querySelectorAll("input")].filter(i => i.offsetParent && i.getBoundingClientRect().x > 1500).map(i => i.value + (i.disabled ? "(dis)" : "")).join(" | ")));
// list buttons in the right panel
console.log("panel buttons:", (await page.locator("button").filter({ visible: true }).evaluateAll(bs => bs.filter(b => b.getBoundingClientRect().x > 1550).map(b => (b.innerText || b.getAttribute("aria-label") || "").trim()).filter(Boolean))).join(" | "));
await page.getByRole("button", { name: /^Trace/ }).filter({ visible: true }).first().click(); await sleep(2500); await shot("trace");
console.log("trace panel text:", (await page.evaluate(() => { const els=[...document.querySelectorAll("body *")].filter(e=>e.children.length===0 && e.getBoundingClientRect().x>1550 && e.offsetParent); return els.map(e=>e.textContent.trim()).filter(Boolean).slice(0,80).join(" | "); })));
await btn("Apply").click(); await sleep(2500); await page.keyboard.press("Escape"); await sleep(400);
await page.getByRole("button", { name: /Finish sketch/i }).filter({ visible: true }).first().click(); await sleep(4000);
const id = (await lay.call("layerling_list_objects")).objects.at(-1).id; await lay.call("layerling_select_objects", { ids: [id] }); await sleep(800);
const hb = page.getByRole("button", { name: /Hollow/ }).filter({ visible: true });
console.log("hollow buttons:", await hb.evaluateAll(bs => bs.map(b => [(b.getAttribute("aria-label") || b.innerText).trim(), Math.round(b.getBoundingClientRect().x), Math.round(b.getBoundingClientRect().y)])));
await hb.first().click(); await sleep(2500); await shot("hollow-panel");
const txt = async () => page.evaluate(() => { const els=[...document.querySelectorAll("body *")].filter(e=>e.children.length===0 && e.offsetParent && e.getBoundingClientRect().x>1300 && e.getBoundingClientRect().y<1080); return els.map(e=>e.textContent.trim()).filter(Boolean).join(" | "); });
console.log("hollow panel:", await txt());
const dv = page.getByText("Dividers", { exact: true }).filter({ visible: true }).first();
console.log("dividers label?", await dv.count()); if (await dv.count()) { await dv.click(); await sleep(1500); await shot("hollow-dividers"); console.log("after dividers:", await txt()); }
console.log("inputs:", await page.evaluate(() => [...document.querySelectorAll("input")].filter(i => i.offsetParent && i.getBoundingClientRect().x > 1300).map(i => `${i.type}:${i.value}@${Math.round(i.getBoundingClientRect().x)},${Math.round(i.getBoundingClientRect().y)}`).join(" | ")));
await browser.close(); process.exit(0);
