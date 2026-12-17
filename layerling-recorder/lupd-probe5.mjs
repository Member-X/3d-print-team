import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUT = process.argv[2]; const W = 1920, H = 1080;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const clear = async () => { const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); await sleep(300); };
const dump = async (tag) => {
  const t = await page.evaluate(() => { const a = document.querySelector("aside.shape-inspector") || document.body; const out = []; a.querySelectorAll("label,button,select,h3,h4,summary,[role=switch],[role=tab]").forEach((e) => { if (e.offsetParent === null) return; const s = (e.innerText || e.getAttribute("aria-label") || "").trim().replace(/\s+/g, " "); if (s && s.length < 70) out.push(e.tagName.toLowerCase() + ":" + s); }); return [...new Set(out)].join(" | "); });
  console.log("=== " + tag + "\n" + t.slice(0, 2500)); await page.screenshot({ path: `${OUT}/p5-${tag}.png` });
};
const sel = async (id) => { await lay.call("layerling_select_objects", { ids: [id] }); await sleep(1200); };
// shape library listing
const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first();
if (await sb.count()) await sb.click(); else await page.mouse.click(209, 47); await sleep(1200);
const lib = await page.evaluate(() => [...document.querySelectorAll("button,h3,h4,[role=heading]")].filter((e) => e.offsetParent && /Wall|Nordic|Tool insert|Gridfinity/i.test(e.innerText)).map((e) => e.tagName + ":" + e.innerText.trim().replace(/\s+/g, " ").slice(0, 50)));
console.log("LIB", lib.join(" | ")); await page.screenshot({ path: `${OUT}/p5-library.png` }); await page.keyboard.press("Escape"); await sleep(500);
await lay.call("layerling_create_shape", { kind: "skadis", name: "Hook", settings: { skadisPart: "hook", skadisHookStyle: "j" } }); await sel((await objs()).at(-1).id); await dump("hook");
await clear(); await lay.call("layerling_create_shape", { kind: "skadis", name: "Board", settings: { skadisPart: "board" } }); await sel((await objs()).at(-1).id); await dump("board");
await clear(); await lay.call("layerling_create_shape", { kind: "skadis", name: "Box", settings: { skadisPart: "bin" } }); await sel((await objs()).at(-1).id); await dump("bin");
await clear(); await lay.call("layerling_create_shape", { kind: "cylinder", name: "Cyl", width: 80, depth: 80, height: 100 }); await sel((await objs()).at(-1).id); await dump("cyl");
await btn("Hollow").click().catch((e) => console.log("no Hollow btn")); await sleep(2000); await dump("hollow");
await page.keyboard.press("Escape"); await clear();
await lay.call("layerling_create_shape", { kind: "torus", name: "Tor" }); await sel((await objs()).at(-1).id); await dump("torus");
await clear(); await lay.call("layerling_create_shape", { kind: "box", name: "Box" }); await sel((await objs()).at(-1).id); await dump("box");
await clear(); await lay.call("layerling_create_shape", { kind: "cylinder", name: "Disc", width: 100, depth: 100, height: 8 }); await sel((await objs()).at(-1).id);
await btn("Surface texture").click().catch(() => console.log("no Surface texture btn")); await sleep(2000); await dump("texture");
await browser.close(); lay.close();
