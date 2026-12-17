// Probe 2: By hand walls, the Lid panel (split, hinge, printed pin, labels) and Shaped pocket.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/bd";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const dump = async (sel, from = 0) => page.evaluate(([sel, from]) => {
  const root = document.querySelector(sel); if (!root) return "NO " + sel;
  const out = [];
  for (const e of root.querySelectorAll("button,input,select,summary,label,[data-testid]")) {
    const r = e.getBoundingClientRect(); if (!r.width) continue;
    out.push(`${e.tagName.toLowerCase()}${e.dataset.testid ? "#" + e.dataset.testid : ""}${e.type ? "[" + e.type + "]" : ""}${e.getAttribute("aria-pressed") === "true" || e.checked ? "*" : ""} "${(e.getAttribute("aria-label") || e.title || e.textContent || e.value || "").trim().replace(/\s+/g, " ").slice(0, 70)}"`);
  }
  return out.slice(from).join("\n");
}, [sel, from]);
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const ribbon = (n) => page.locator(`button[title^="${n}"], button[aria-label^="${n}"]`).filter({ visible: true }).first();
const P = ".shell-panel";
const btn = (re, root = P) => page.locator(`${root} button`).filter({ hasText: re }).filter({ visible: true }).first();

// battery box: by hand
await lay.call("layerling_create_shape", { kind: "box", width: 124, depth: 100, height: 65, color: "#2fae6a" });
const id = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [id] }); await sleep(500);
await ribbon("Hollow").click(); await sleep(1200);
await page.locator("[data-testid=shell-extras] summary").click(); await sleep(500);
await btn(/^\s*Dividers\s*$/).click(); await sleep(1200);
await page.locator("[data-testid=shell-dividers-manual]").click(); await sleep(1200);
await btn(/Remove all walls/).click(); await sleep(800);
await btn(/^\s*Wall along\s*$/).click(); await sleep(1000);
console.log("---- BY HAND, one wall along\n" + await dump("[data-testid=shell-extras]"));
await shot("10-byhand");
// apply hollow
await page.locator(`${P} button`).filter({ hasText: /^\s*Hollow\s*$/ }).last().click(); await sleep(2500);
const box = (await objs()).at(-1).id; console.log("after hollow", (await objs()).map((o) => o.name + ":" + o.id).join(", "));
await lay.call("layerling_select_objects", { ids: [box] }); await sleep(500);
await ribbon("Lid").click(); await sleep(1500);
const lidSel = await page.evaluate(() => { const h = [...document.querySelectorAll("h1,h2,h3,div,span")].find((e) => e.textContent.trim() === "Lid" && e.children.length === 0); let p = h; while (p && p.parentElement && !/panel/i.test(p.className)) p = p.parentElement; return p ? "." + [...p.classList].join(".") : "NONE"; });
console.log("LID PANEL:", lidSel);
console.log(await dump(lidSel));
await shot("11-lid");
await browser.close(); lay.close();
