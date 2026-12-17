import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/pot-shots";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
await lay.call("layerling_create_shape", { kind: "vase", name: "Pot", width: 100, depth: 100, height: 90, vase: { profile: "trichter", body: "hohl", wall: 2, bottom: 2.4, drainHoles: 5, drainDiameter: 6, floorSlope: 3 } });
const id = (await objs()).at(-1).id; await lay.call("layerling_select_objects", { ids: [id] }); await sleep(1000);
const insp = page.locator("aside.shape-inspector").filter({ visible: true }).first();
for (const t of ["Bottom and wall", "Print"]) { const h = insp.getByText(t, { exact: true }).first(); await h.scrollIntoViewIfNeeded(); await h.click(); await sleep(700); }
const html = await insp.getByText("Must hold water", { exact: true }).first().evaluate((el) => el.parentElement.parentElement.outerHTML.slice(0, 700));
console.log(html);
const sw = page.getByRole("switch", { name: "Must hold water" }); console.log("switch by role", await sw.count());
const lb = page.getByLabel("Must hold water"); console.log("by label", await lb.count());
const tgt = (await sw.count()) ? sw.first() : lb.first();
await tgt.scrollIntoViewIfNeeded(); await tgt.click({ force: true }); await sleep(2500);
const t = await insp.innerText(); console.log("NOTES:", t.split("\n").filter((l) => /contradict|Watertight|Slope limited/i.test(l)).join(" || "));
await page.screenshot({ path: `${SH}/probe2.png` });
await browser.close(); lay.close();
