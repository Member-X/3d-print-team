// Probe the Mold & die PANEL: open it on a pawn, list its controls (text + boxes), screenshot while scrolling.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUT = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/moldprobe";
const W = 1920, H = 1080;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const a = await mk({ kind: "cylinder", width: 30, depth: 30, height: 6, color: "#c9a26b" });
const b = await mk({ kind: "cone", width: 22, depth: 22, height: 26, elevation: 5, color: "#c9a26b", settings: { topRadius: 4.5, baseRadius: 11 } });
const c = await mk({ kind: "cylinder", width: 17, depth: 17, height: 3, elevation: 29, color: "#c9a26b" });
const d = await mk({ kind: "sphere", width: 16, depth: 16, height: 16, elevation: 30, color: "#c9a26b" });
await lay.call("layerling_group_objects", { ids: [a, b, c, d] }); const p = await last();
await lay.call("layerling_select_objects", { ids: [p] }); await sleep(700);
const mb = page.locator('button[title^="Mold"], button[aria-label^="Mold"]').filter({ visible: true }).first();
console.log("mold button count", await mb.count(), await mb.getAttribute("title").catch(() => null), JSON.stringify(await mb.boundingBox().catch(() => null)));
await mb.click(); await sleep(2500);
await page.screenshot({ path: `${OUT}/10-panel.png` });
// the panel: the scrollable column on the right
const items = await page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll("button, label, input, select, h2, h3, summary, [role=radio], [role=switch]")) {
    const r = el.getBoundingClientRect(); if (r.x < 1300 || r.width === 0) continue;
    const t = (el.getAttribute("aria-label") || el.getAttribute("title") || el.textContent || el.value || "").trim().replace(/\s+/g, " ").slice(0, 60);
    out.push(`${el.tagName.toLowerCase()} ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)} ${t}`);
  }
  return out;
});
fs.writeFileSync(`${OUT}/panel-items.txt`, items.join("\n"));
console.log(items.length, "items");
// scroll the panel down in steps for screenshots
const sc = await page.evaluate(() => { const els = [...document.querySelectorAll("*")].filter((e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.x > 1300 && e.scrollHeight > e.clientHeight + 40 && /(auto|scroll)/.test(s.overflowY); }); return els.map((e) => [e.className.toString().slice(0, 60), e.scrollHeight, e.clientHeight]); });
console.log("scrollers", JSON.stringify(sc));
for (let i = 1; i <= 6; i++) {
  await page.evaluate((i) => { const els = [...document.querySelectorAll("*")].filter((e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.x > 1300 && e.scrollHeight > e.clientHeight + 40 && /(auto|scroll)/.test(s.overflowY); }); const e = els.sort((a, b) => b.scrollHeight - a.scrollHeight)[0]; if (e) e.scrollTop = i * 800; }, i);
  await sleep(500); await page.screenshot({ path: `${OUT}/11-panel-${i}.png`, clip: { x: 1300, y: 60, width: 620, height: 1020 } });
}
await browser.close(); lay.close();
