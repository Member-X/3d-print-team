// Quick test for the print-in-place video: fish SVG -> flat body -> flexi links; screenshots only.
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/efbb693d-78ff-484c-84f9-665a7812ee52/scratchpad/pip";
import fs from "node:fs"; fs.mkdirSync(SHOTS, { recursive: true });

export const FISH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 70" width="160mm" height="70mm">
<path d="M 4 35 C 20 8, 62 2, 98 18 L 132 4 C 126 22, 126 48, 132 66 L 98 52 C 62 68, 20 62, 4 35 Z" fill="#000"/></svg>`;

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
const r = await lay.call("layerling_import_file", { fileName: "fish.svg", text: FISH_SVG });
console.log("import:", JSON.stringify(r).slice(0, 400));
let o = (await objs()).at(-1); console.log("obj:", JSON.stringify(o).slice(0, 300));
await lay.call("layerling_update_object", { id: o.id, height: 8, color: "#f97316", name: "Fish" });
await page.getByRole("button", { name: "Home view", exact: true }).first().click().catch(() => {}); await sleep(1200);
await page.screenshot({ path: `${SHOTS}/1-fish.png` });
const f = await lay.call("layerling_flexi_joints", { ids: [o.id] });
console.log("flexi:", JSON.stringify(f).slice(0, 500));
await sleep(1500); await page.screenshot({ path: `${SHOTS}/2-links.png` });
console.log("objects:", (await objs()).map((x) => `${x.name}:${x.kind ?? x.type}`).join(", "));
await lay.call("layerling_set_section_view", { enabled: true, axis: "x", center: true, flipped: true, showPlane: false, cutFace: "hatch" });
await sleep(1200); await page.screenshot({ path: `${SHOTS}/3-section.png` });
await browser.close(); lay.close();
