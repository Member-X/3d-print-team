// Probe for the stacking box video: dump Hollow panel (Stackable, grip, dividers), Lid panel, Latch inspector controls.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/sb"; fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
async function dump(tag) {
  const d = await page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.x > 1300; };
    const out = [];
    for (const e of document.querySelectorAll("button,label,input,select,h2,h3,h4,summary,[role=switch],[aria-pressed]")) {
      if (!vis(e)) continue; const r = e.getBoundingClientRect();
      out.push(`${e.tagName.toLowerCase()}${e.getAttribute("aria-pressed") != null ? "[pressed=" + e.getAttribute("aria-pressed") + "]" : ""}${e.type ? "(" + e.type + ")" : ""} y${Math.round(r.y)} "${(e.innerText || e.value || e.getAttribute("aria-label") || e.title || "").replace(/\s+/g, " ").slice(0, 60)}"`);
    }
    return out;
  });
  fs.writeFileSync(`${SHOTS}/${tag}.txt`, d.join("\n")); console.log(`== ${tag} (${d.length})`); console.log(d.slice(0, 120).join("\n"));
}
const btnExact = (n) => page.getByRole("button", { name: n, exact: true }).filter({ visible: true });
await lay.call("layerling_create_shape", { kind: "box", name: "Box A", width: 120, depth: 80, height: 45, color: "#2f7fd1" });
const id = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [id] }); await sleep(600);
await btnExact("Hollow").first().click(); await sleep(2000); await shot("p-hollow"); await dump("hollow");
const st = page.getByRole("button", { name: /Stackable/ }).filter({ visible: true }).first();
if (await st.count()) { await st.scrollIntoViewIfNeeded(); await st.click(); await sleep(1500); await shot("p-stack"); await dump("stack"); } else console.log("NO Stackable button");
const gr = page.getByText(/Grip recess/).filter({ visible: true }).first(); if (await gr.count()) { await gr.scrollIntoViewIfNeeded(); await gr.click(); await sleep(1200); await dump("grip"); }
const dv = page.getByRole("button", { name: "Dividers", exact: true }).filter({ visible: true }).first(); if (await dv.count()) { await dv.scrollIntoViewIfNeeded(); await dv.click(); await sleep(1200); await shot("p-div"); await dump("dividers"); } else console.log("NO Dividers button");
await page.keyboard.press("Escape"); await sleep(500);
await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top" }); const hid = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [hid] }); await sleep(600);
await btnExact("Lid").first().click(); await sleep(2500); await shot("p-lid"); await dump("lid");
await page.keyboard.press("Escape"); await sleep(500);
await lay.call("layerling_create_shape", { kind: "latch", name: "Latch", x: 120, z: 0 }); const lid = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [lid] }); await sleep(1200); await shot("p-latch"); await dump("latch");
await lay.call("layerling_select_objects", { ids: [hid] }); await sleep(900); await dump("inspector-box");
await browser.close(); lay.close(); process.exit(0);
