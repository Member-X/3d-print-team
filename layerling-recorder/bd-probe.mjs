// Probe the Hollow panel (dividers, scoops, pockets) for the box-dividers video.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/bd";
fs.mkdirSync(SHOTS, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const dump = async (sel) => page.evaluate((sel) => {
  const root = document.querySelector(sel); if (!root) return "NO " + sel;
  const out = [];
  for (const e of root.querySelectorAll("button,input,select,summary,label,[data-testid]")) {
    const r = e.getBoundingClientRect(); if (!r.width) continue;
    out.push(`${e.tagName.toLowerCase()}${e.dataset.testid ? "#" + e.dataset.testid : ""}${e.type ? "[" + e.type + "]" : ""} "${(e.getAttribute("aria-label") || e.title || e.textContent || e.value || "").trim().replace(/\s+/g, " ").slice(0, 60)}" @${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  return out.join("\n");
}, sel);
await lay.call("layerling_create_shape", { kind: "box", width: 180, depth: 120, height: 50, color: "#2f80c0" });
const id = (await lay.call("layerling_list_objects")).objects.at(-1).id;
await lay.call("layerling_select_objects", { ids: [id] }); await sleep(600);
const ribbonBtns = await page.evaluate(() => [...document.querySelectorAll("button[title],button[aria-label]")].filter((b) => b.getBoundingClientRect().y < 90 && b.getBoundingClientRect().width).map((b) => b.title || b.getAttribute("aria-label")).join(" | "));
console.log("RIBBON:", ribbonBtns);
const hollow = page.locator('button[title^="Hollow"], button[aria-label^="Hollow"]').filter({ visible: true }).first();
await hollow.click(); await sleep(1500); await shot("01-hollow");
const panelSel = await page.evaluate(() => { const d = document.querySelector("[data-testid=shell-extras]"); let p = d; while (p && p.parentElement && !/panel/i.test(p.className)) p = p.parentElement; return p ? "." + [...p.classList].join(".") : "NONE"; });
console.log("PANEL:", panelSel);
console.log(await dump(panelSel));
await page.locator("[data-testid=shell-extras] summary").click(); await sleep(800); await shot("02-extras");
console.log("---- extras open\n" + await dump("[data-testid=shell-extras]"));
const div = page.locator("[data-testid=shell-extras] button, [data-testid=shell-extras] label").filter({ hasText: /^\s*Dividers\s*$/ }).first();
if (await div.count()) { await div.click(); await sleep(1500); await shot("03-dividers"); console.log("---- dividers on\n" + await dump(panelSel)); } else console.log("NO Dividers button");
await browser.close(); lay.close();
