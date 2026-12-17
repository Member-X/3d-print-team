import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/jp"; fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const dump = async (tag) => {
  const t = await page.evaluate(() => [...document.querySelectorAll("button,label,select,h2,h3,legend,summary")].filter(e => e.offsetParent && e.getBoundingClientRect().x > 1300).map(e => e.tagName[0] + ":" + (e.getAttribute("aria-label") || e.textContent).trim().replace(/\s+/g, " ").slice(0, 60)).filter(Boolean));
  console.log("==", tag, JSON.stringify([...new Set(t)])); await page.screenshot({ path: `${SH}/${tag}.png` });
};
const sel = async (id) => { await lay.call("layerling_select_objects", { ids: [id] }); await sleep(700); };
await lay.call("layerling_create_shape", { kind: "box", name: "Sign", width: 200, depth: 60, height: 8 });
let id = (await objs()).at(-1).id; await sel(id); await dump("box-selected");
const top = await page.evaluate(() => [...document.querySelectorAll("button")].filter(e => e.offsetParent && e.getBoundingClientRect().y < 110).map(e => (e.getAttribute("aria-label")||e.title||e.textContent).trim()).filter(Boolean));
console.log("== ribbon", JSON.stringify(top));
const sp = page.getByRole("button", { name: /^Split/ }).filter({ visible: true });
console.log("split buttons", await sp.count(), await sp.allTextContents());
if (await sp.count()) { await sp.first().click(); await sleep(1500); await dump("split-open"); }
await page.keyboard.press("Escape"); await sleep(500);
await lay.call("layerling_create_shape", { kind: "thread", threadSize: "M12", height: 10, x: 150, settings: { threadRole: "nut" } });
id = (await objs()).at(-1).id; await sel(id); await dump("nut");
await lay.call("layerling_create_shape", { kind: "thread", threadSize: "M12", height: 50, x: -150, settings: { threadRole: "screw", threadHead: "hex" } });
id = (await objs()).at(-1).id; await sel(id); await dump("screw");
await lay.call("layerling_create_shape", { kind: "snapFit", x: 0, z: 100 }); id = (await objs()).at(-1).id; await sel(id); await dump("snap");
await lay.call("layerling_create_shape", { kind: "hirth", x: 100, z: 100, width: 50, depth: 50, height: 10 }); id = (await objs()).at(-1).id; await sel(id); await dump("hirth");
await lay.call("layerling_create_shape", { kind: "screwBoss", x: -100, z: 100, height: 30 }); id = (await objs()).at(-1).id; await sel(id); await dump("boss");
await lay.call("layerling_create_shape", { kind: "counterbore", x: -100, z: -100 }); id = (await objs()).at(-1).id; await sel(id); await dump("cbore");
await lay.call("layerling_create_shape", { kind: "polygon", sides: 6, hole: true, x: 100, z: -100 }); id = (await objs()).at(-1).id; await sel(id); await dump("poly");
await browser.close(); lay.close(); process.exit(0);
