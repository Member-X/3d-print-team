// Probe 4: shaped pocket controls, split lid + labels inputs, slide-in lid controls.
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/bd";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const dump = async (sel, re) => page.evaluate(([sel, re]) => {
  const root = document.querySelector(sel); if (!root) return "NO " + sel;
  const R = re ? new RegExp(re) : null;
  return [...root.querySelectorAll("button,input,select,option,summary,label,[data-testid]")].filter((e) => e.getBoundingClientRect().width).map((e) => `${e.tagName.toLowerCase()}${e.dataset.testid ? "#" + e.dataset.testid : ""}${e.type ? "[" + e.type + "]" : ""}${e.getAttribute("aria-pressed") === "true" || e.checked || e.selected ? "*" : ""} "${(e.getAttribute("aria-label") || e.title || e.textContent || e.value || "").trim().replace(/\s+/g, " ").slice(0, 70)}" val=${e.value ?? ""}`).filter((s) => !R || R.test(s)).join("\n");
}, [sel, re ?? null]);
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const ribbon = (n) => page.locator(`button[title^="${n}"], button[aria-label^="${n}"]`).filter({ visible: true }).first();
const HP = ".shell-panel:not(.lid-panel)", LP = ".lid-panel";
// --- battery: split + labels
await lay.call("layerling_create_shape", { kind: "box", width: 124, depth: 100, height: 65, color: "#2fae6a" });
let id = (await objs()).at(-1).id;
await lay.call("layerling_hollow_object", { id, thickness: 2, dividerWalls: [{ dir: "z", at: 32.6, from: 0, to: 96 }, { dir: "z", at: 57.8, from: 0, to: 96 }, { dir: "z", at: 89, from: 0, to: 96 }] });
id = (await objs()).at(-1).id; await lay.call("layerling_select_objects", { ids: [id] }); await sleep(500);
await ribbon("Lid").click(); await sleep(1500);
await page.locator("[data-testid=lid-split-each]").click(); await sleep(1200);
await page.locator("[data-testid=lid-label-side-outside]").click(); await sleep(1200);
console.log("==== split+labels\n" + await dump("[data-testid=lid-labels]"));
console.log("---- split block\n" + await dump("[data-testid=lid-split]"));
await shot("20-labels");
await page.locator(`${LP} button`).filter({ hasText: /Cancel/ }).last().click().catch(() => {}); await sleep(600);
await lay.call("layerling_delete_objects", { ids: (await objs()).map((o) => o.id) });
// --- toy: slide-in
await lay.call("layerling_create_shape", { kind: "box", width: 180, depth: 120, height: 50, color: "#2f80c0" });
id = (await objs()).at(-1).id;
await lay.call("layerling_hollow_object", { id, thickness: 2, dividersX: 2, dividersZ: 1, dividerThickness: 2, dividerHeight: 24 });
id = (await objs()).at(-1).id; await lay.call("layerling_select_objects", { ids: [id] }); await sleep(500);
await ribbon("Lid").click(); await sleep(1500);
await page.locator(`${LP} button`).filter({ hasText: /^\s*Slide-in\s*$/ }).first().click(); await sleep(1200);
console.log("==== slide-in\n" + await dump(LP, "Slide|slide|Front|Back|Click|Finger|notch|Pull|None|Make lid|preview"));
await shot("21-slide");
await page.locator(`${LP} button`).filter({ hasText: /Cancel/ }).last().click().catch(() => {}); await sleep(600);
await lay.call("layerling_delete_objects", { ids: (await objs()).map((o) => o.id) });
// --- USB: shaped pocket
await lay.call("layerling_create_shape", { kind: "box", width: 110, depth: 70, height: 30, color: "#8e44ad" });
const st = (await objs()).at(-1).id;
await lay.call("layerling_hollow_object", { id: st, thickness: 2 });
const stand = (await objs()).at(-1).id;
await lay.call("layerling_create_shape", { kind: "box", width: 18, depth: 8, height: 45, x: -30, z: -15, elevation: 30, color: "#e74c3c" });
const stick = (await objs()).at(-1).id; await lay.call("layerling_update_object", { id: stick, name: "USB stick" });
await lay.call("layerling_select_objects", { ids: [stand] }); await sleep(500);
await ribbon("Hollow").click(); await sleep(1500);
const ex = page.locator("[data-testid=shell-extras]"); if (!(await ex.evaluate((d) => d.open))) { await ex.locator("summary").click(); await sleep(600); }
console.log("==== pockets before\n" + await dump("[data-testid=shell-pockets]"));
const sel = page.locator("[data-testid=shell-pockets] select").first();
if (await sel.count()) { const opts = await sel.locator("option").allTextContents(); console.log("options", opts); await sel.selectOption({ label: opts.find((o) => /USB/.test(o)) ?? opts.at(-1) }); await sleep(800); }
const mk = page.locator("[data-testid=shell-pockets] button").filter({ hasText: /Shaped pocket for this part/ }).first();
if (await mk.count()) { await mk.click(); await sleep(2500); }
console.log("==== pockets after\n" + await dump("[data-testid=shell-pockets]"));
await shot("22-pocket");
await browser.close(); lay.close();
