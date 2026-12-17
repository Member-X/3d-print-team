// Probe 3: Lid panel on a 4-lane battery box (split, hinge, printed pin, labels), via MCP hollow, UI lid.
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/bd";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const L = ".lid-panel";
const dump = async (sel) => page.evaluate((sel) => {
  const root = document.querySelector(sel); if (!root) return "NO " + sel;
  return [...root.querySelectorAll("button,input,select,summary,label,details,[data-testid]")].map((e) => {
    const r = e.getBoundingClientRect();
    return `${r.width ? "" : "(hidden) "}${e.tagName.toLowerCase()}${e.dataset.testid ? "#" + e.dataset.testid : ""}${e.type ? "[" + e.type + "]" : ""}${e.getAttribute("aria-pressed") === "true" || e.checked ? "*" : ""} "${(e.getAttribute("aria-label") || e.title || e.textContent || e.value || "").trim().replace(/\s+/g, " ").slice(0, 70)}"`;
  }).join("\n");
}, sel);
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const ribbon = (n) => page.locator(`button[title^="${n}"], button[aria-label^="${n}"]`).filter({ visible: true }).first();
const lbtn = (re) => page.locator(`${L} button, ${L} label`).filter({ hasText: re }).first();
await lay.call("layerling_create_shape", { kind: "box", width: 124, depth: 100, height: 65, color: "#2fae6a" });
const id = (await objs()).at(-1).id;
await lay.call("layerling_hollow_object", { id, thickness: 2, dividerWalls: [{ dir: "x", at: 32.6 }, { dir: "x", at: 57.8 }, { dir: "x", at: 89 }] });
const box = (await objs()).at(-1).id;
await lay.call("layerling_select_objects", { ids: [box] }); await sleep(500);
await ribbon("Lid").click(); await sleep(1500);
console.log("==== LID (all)\n" + await dump(L));
for (const re of [/^\s*Hinge\s*$/, /Split the lid/, /Labels for the compartments/]) {
  const b = lbtn(re); if (await b.count()) { await b.scrollIntoViewIfNeeded(); await b.click().catch((e) => console.log("click fail", re, e.message.split("\n")[0])); await sleep(1200); console.log(`==== after ${re}\n` + await dump(L)); } else console.log("NOT FOUND", re);
}
await shot("12-lid-opts");
await browser.close(); lay.close();
