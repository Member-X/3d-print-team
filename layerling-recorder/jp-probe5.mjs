import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/jp";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const cam = async (face) => { await lay.call("layerling_capture_image", { face }); await sleep(700); };
await lay.call("layerling_create_shape", { kind: "box", width: 40, depth: 40, height: 20 }); let id = (await objs()).at(-1).id;
await lay.call("layerling_align_objects", { ids: [id], axis: "x", target: "center", anchorId: "plate" });
await lay.call("layerling_align_objects", { ids: [id], axis: "z", target: "center", anchorId: "plate" });
console.log("CENTER", JSON.stringify((await objs()).at(-1).position));
await lay.call("layerling_select_objects", { ids: [id] }); await cam("front-right-top");
for (let i = 0; i < 12; i++) { await page.mouse.move(700, 600); await page.mouse.wheel(0, -120); await sleep(60); }
await sleep(600);
const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first(); if (await sb.count()) await sb.click(); else await page.mouse.click(209, 47); await sleep(900);
const b = page.getByRole("button", { name: /^Thread insert/ }).filter({ visible: true }).first(); await b.scrollIntoViewIfNeeded(); await b.click(); await sleep(1500);
await page.screenshot({ path: `${SH}/p5-a.png` });
const bb = JSON.parse(execFileSync("python", ["objbox.py", `${SH}/p5-a.png`, 80, 130, 1440, 1020].map(String)).toString().trim() || "null"); console.log("BB", bb);
if (bb) { await page.mouse.click((bb[0] + bb[2]) / 2, bb[1] + (bb[3] - bb[1]) * 0.3); await sleep(1500); await page.screenshot({ path: `${SH}/p5-b.png` });
  await page.mouse.click(bb[0] + 12, bb[1] + (bb[3] - bb[1]) * 0.3); await sleep(1500); await page.screenshot({ path: `${SH}/p5-c.png` }); }
const t = await page.evaluate(() => [...document.querySelectorAll("button,p,span,label")].filter(e => e.offsetParent && e.children.length < 2).map(e => e.textContent.trim()).filter(s => s.length > 3 && s.length < 140));
console.log("TI", JSON.stringify([...new Set(t)].filter(s => /insert|Make|hole|wall|green|red|Done|M3|spot/i.test(s))).slice(0, 1500));
await page.keyboard.press("Escape"); await sleep(300); await page.keyboard.press("Escape");
await lay.call("layerling_delete_objects", { ids: (await objs()).map(o => o.id) });
await lay.call("layerling_create_shape", { kind: "snapFit" }); id = (await objs()).at(-1).id; await lay.call("layerling_select_objects", { ids: [id] }); await sleep(600);
await page.getByRole("button", { name: "Separate Parts" }).filter({ visible: true }).first().click(); await sleep(1500);
console.log("SNAP", JSON.stringify((await objs()).map(o => [o.name, o.position, o.dimensions])));
await browser.close(); lay.close(); process.exit(0);
