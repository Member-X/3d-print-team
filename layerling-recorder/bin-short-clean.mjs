// Scene for the Short: the same bin + lid, but with Layerling's menus hidden (model fills the phone screen).
// Every edit goes through the AI connection; the times of each step go to <out>.marks.json for the edit.
// Usage: node bin-short-clean.mjs [outDir] [--dry]   (--dry stops before the zoom and saves a screenshot)
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, orbit, zoomAt, sleep } from "./lib.mjs";

const outDir = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : "H:/ClaudeStuff/3d-print-team/video-scripts/_layerling-tests";
const DRY = process.argv.includes("--dry");
const W = 1080, H = 1920;
const CORNER = { x: 850, y: 640 }; // top right of the cut after Home view (found with --dry)

const lay = new Layerling();
await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
await lay.call("layerling_focus_mode", { on: false });
await page.addStyleTag({ content: `
.fc-clean .layerling-editor > :not(.editor-body), .fc-clean .editor-body > :not(.workplane-stage), .fc-clean .workplane-stage > :not(.workplane-wrap),
.fc-clean .workplane-wrap > :not(.workplane-plane), .fc-clean .workplane-plane > :not(.three-workplane-host), .fc-clean .three-workplane-host > :not(canvas),
.fc-clean .editor-status, .fc-clean nextjs-portal, .fc-clean #fc-cursor, .fc-clean #fc-ring, .fc-clean #fc-label { display: none !important; }
.fc-clean .editor-body { position: fixed !important; inset: 0 !important; }` });
const homeView = () => page.evaluate(() => document.querySelector('button[aria-label="Home view"]')?.click());
const deselect = () => lay.call("layerling_select_objects", { ids: [] });
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const tween = async (id, n, fn) => { for (let i = 1; i <= n; i++) { await lay.call("layerling_update_object", { id, ...fn(ease(i / n)) }); await sleep(20); } };

// off camera: the starting cube
await lay.call("layerling_create_shape", { kind: "box", name: "Bin", width: 20, depth: 20, height: 20, color: "#3b82f6" });
let binId = (await lay.call("layerling_list_objects")).objects[0].id;
await deselect();
await page.evaluate(() => document.body.classList.add("fc-clean"));
await sleep(2500);

const rec = DRY ? null : await startRecording(page, path.join(outDir, "frames-short-clean"));
const t0 = Date.now();
const marks = {};
const mark = (name) => { marks[name] = +((Date.now() - t0) / 1000).toFixed(2); console.log(name, marks[name]); };
await sleep(800);

// 1. size: grow the cube to 60 x 40 x 30
mark("size");
await tween(binId, 24, (e) => ({ width: 20 + 40 * e, depth: 20 + 20 * e, height: 20 + 10 * e }));
await deselect();
mark("sizeDone");
await sleep(900);

// 2. round the corners
mark("fillet");
await lay.call("layerling_apply_edge_treatment", { id: binId, kind: "fillet", edgeIds: "vertical", amount: 6 });
binId = (await lay.call("layerling_list_objects")).objects[0].id;
await deselect();
mark("filletDone");
await sleep(1200);

// 3. hollow
mark("hollow");
await lay.call("layerling_hollow_object", { id: binId, thickness: 2, openings: "top" });
binId = (await lay.call("layerling_list_objects")).objects[0].id;
await deselect();
mark("hollowDone");
await orbit(page, { from: { x: W * 0.5, y: H * 0.8 }, dx: 0, dy: H * 0.05, ms: 1400 }); // tip down to look inside
await sleep(800);

// 4. lid: pull back so the new lid beside the bin is in view
mark("zoomOut");
await zoomAt(page, W * 0.5, H * 0.45, { ticks: -12, ms: 1000, cursor: false });
mark("lid");
await lay.call("layerling_make_lid", { ids: [binId], type: "plug", gap: 0.2 });
const objs = (await lay.call("layerling_list_objects")).objects;
const lid = objs.find((o) => /lid$/i.test(o.name));
binId = objs.find((o) => !/lid$/i.test(o.name)).id;
await deselect();
mark("lidDone");
await sleep(1500);

// 5. flip it over and drop it on
mark("flip");
await lay.call("layerling_update_object", { id: lid.id, color: "#f97316" });
await deselect();
const x0 = lid.position.x, z0 = lid.position.z, LIFT = 45, SEAT = 26;
await tween(lid.id, 12, (e) => ({ elevation: LIFT * e }));
await tween(lid.id, 18, (e) => ({ rotationX: 180 * e }));
await tween(lid.id, 16, (e) => ({ x: x0 * (1 - e), z: z0 * (1 - e) }));
await tween(lid.id, 12, (e) => ({ elevation: LIFT + (SEAT - LIFT) * e }));
await deselect();
mark("flipDone");
await zoomAt(page, W * 0.5, H * 0.45, { ticks: 12, ms: 1000, cursor: false });
await sleep(600);

// 6. see-through bin
mark("transparent");
await lay.call("layerling_update_object", { id: binId, transparent: true });
await deselect();
await sleep(700);
await orbit(page, { from: { x: W * 0.35, y: H * 0.8 }, dx: W * 0.3, dy: -H * 0.02, ms: 3200 });
mark("transparentDone");
await sleep(600);

// 7. cutaway
mark("section");
await lay.call("layerling_update_object", { id: binId, transparent: false });
await homeView();
await deselect();
await sleep(900);
await lay.call("layerling_set_section_view", { enabled: true, axis: "z", center: true, flipped: true, showPlane: false, cutFace: "hatch" });
await sleep(1200);
if (DRY) {
  await page.screenshot({ path: path.join(outDir, "short-clean-dry.png") });
  console.log("dry run: screenshot saved"); await browser.close(); lay.close(); process.exit(0);
}
mark("zoom");
await zoomAt(page, CORNER.x, CORNER.y, { ticks: 40, ms: 3600, cursor: false });
mark("zoomDone");
await sleep(5000);
mark("end");

const out = path.join(outDir, "bin-short-clean-9x16.mp4");
const info = await rec.stop(out);
fs.writeFileSync(out.replace(/\.mp4$/, ".marks.json"), JSON.stringify(marks, null, 2));
console.log(JSON.stringify({ out, ...info }));
await browser.close();
lay.close();
process.exit(0);
