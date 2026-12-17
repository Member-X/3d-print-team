// Wall hook video: build the test hook profile, find the inner-corner edge. Screenshots only.
import { Layerling, openEditor, sleep } from "./lib.mjs";
import fs from "node:fs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/hook"; fs.mkdirSync(SHOTS, { recursive: true });
// profile in mm, y up; converted to SVG (y down) below
const P = [[0,0],[4,0],[4,18],[30,18],[40,28],[37.2,30.8],[28.4,22],[4,22],[4,60],[0,60]];
export const HOOK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 60" width="40mm" height="60mm"><path d="M ${P.map(([x,y])=>`${x} ${60-y}`).join(" L ")} Z" fill="#000"/></svg>`;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
for (const o of await objs()) await lay.call("layerling_delete_objects", { ids: [o.id] });
await lay.call("layerling_import_file", { fileName: "hook.svg", text: HOOK_SVG });
let o = (await objs()).at(-1);
await lay.call("layerling_update_object", { id: o.id, height: 10, color: "#2563eb", name: "Hook" });
console.log("obj:", JSON.stringify((await objs()).at(-1)).slice(0, 600));
const e = await lay.call("layerling_list_edges", { id: o.id });
console.log("edges:", JSON.stringify(e).slice(0, 3000));
await page.getByRole("button", { name: "Home view", exact: true }).first().click().catch(() => {}); await sleep(1500);
await page.screenshot({ path: `${SHOTS}/1-hook.png` });
await browser.close(); lay.close();
