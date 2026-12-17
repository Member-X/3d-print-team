// Probe the shape inspector + Hollow + Lid panel labels for the six shaped boxes.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sh";
fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const dump = async (sel, tag) => {
  const r = await page.evaluate((sel) => {
    const root = document.querySelector(sel); if (!root) return null;
    const vis = (e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
    const out = { labels: [], buttons: [], testids: [] };
    for (const e of root.querySelectorAll("label")) if (vis(e)) out.labels.push(e.textContent.trim().replace(/\s+/g, " ").slice(0, 60));
    for (const e of root.querySelectorAll("button, summary")) if (vis(e)) out.buttons.push((e.textContent.trim() || e.getAttribute("aria-label") || e.title || "").replace(/\s+/g, " ").slice(0, 40));
    for (const e of root.querySelectorAll("[data-testid]")) if (vis(e)) out.testids.push(e.getAttribute("data-testid"));
    return out;
  }, sel);
  console.log(`== ${tag}`); console.log(JSON.stringify(r));
};
const ribbon = (name) => page.locator(`button[title^="${name}"], button[aria-label^="${name}"]`).filter({ visible: true }).first();
for (const [kind, a] of [["polygon", { sides: 6, width: 130, depth: 150, height: 50 }], ["star", { width: 170, depth: 170, height: 40 }], ["heart", { width: 140, depth: 130, height: 40 }], ["slot", { width: 240, depth: 80, height: 40 }]]) {
  for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
  await lay.call("layerling_create_shape", { kind, ...a }); const id = await last();
  await lay.call("layerling_select_objects", { ids: [id] }); await sleep(800);
  await dump("aside.shape-inspector", `inspector ${kind}`);
  await page.screenshot({ path: `${SH}/insp-${kind}.png` });
}
// lid panel: hexagon polygon hollowed
for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
await lay.call("layerling_create_shape", { kind: "cylinder", width: 100, depth: 100, height: 60 });
await lay.call("layerling_hollow_object", { id: await last(), thickness: 2.4, timeoutMs: 60000 });
await lay.call("layerling_select_objects", { ids: [await last()] }); await sleep(500);
await ribbon("Lid").click(); await sleep(1500);
await dump(".lid-panel", "lid panel (cylinder, default)");
const lb = (re) => page.locator(".lid-panel button").filter({ hasText: re }).filter({ visible: true }).first();
await lb(/^\s*Bayonet\s*$/).click(); await sleep(1000);
await dump(".lid-panel", "lid panel bayonet"); await page.screenshot({ path: `${SH}/lid-bayonet.png`, fullPage: false });
await lb(/^\s*Push in\s*$/).click(); await sleep(800);
const ll = (re) => page.locator(".lid-panel label").filter({ hasText: re }).filter({ visible: true }).first();
await ll(/^\s*Hinge\s*$/).click(); await sleep(800);
await dump(".lid-panel", "lid panel push in + hinge"); await page.screenshot({ path: `${SH}/lid-hinge.png` });
// library names
await page.keyboard.press("Escape");
const lib = await page.evaluate(() => [...document.querySelectorAll("[data-testid], button, [role=button]")].map((e) => (e.getAttribute("aria-label") || e.title || "").trim()).filter((t) => /polygon|capsule|star|heart|cylinder|decorative|slot/i.test(t)).slice(0, 40));
console.log("== library"); console.log(JSON.stringify(lib));
await browser.close(); lay.close();
