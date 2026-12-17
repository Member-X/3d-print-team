import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/jp"; fs.mkdirSync(SH, { recursive: true });
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const dump = async (tag) => {
  const t = await page.evaluate(() => [...document.querySelectorAll("button,label,select,p,span")].filter(e => e.offsetParent && e.getBoundingClientRect().x > 1300 && e.children.length < 3).map(e => e.tagName[0] + ":" + (e.getAttribute("aria-label") || e.textContent).trim().replace(/\s+/g, " ").slice(0, 90)).filter(s => s.length > 2));
  const a = [...new Set(t)]; const i = a.findIndex(s => s.includes("Cancel split")); console.log("==", tag, JSON.stringify(a.slice(Math.max(0, i))));
  await page.screenshot({ path: `${SH}/${tag}.png` });
};
const sel = async (id) => { await lay.call("layerling_select_objects", { ids: [id] }); await sleep(700); };
await lay.call("layerling_create_shape", { kind: "box", name: "Sign", width: 200, depth: 60, height: 8 });
let id = (await objs()).at(-1).id; await sel(id);
await page.getByRole("button", { name: "Split", exact: true }).filter({ visible: true }).first().click(); await sleep(1500);
for (const c of ["Dowels", "Plugs", "Dovetail", "Lip", "Magnets"]) {
  await page.getByRole("button", { name: c, exact: true }).filter({ visible: true }).first().click(); await sleep(1500); await dump("conn-" + c);
}
await browser.close(); lay.close(); process.exit(0);
