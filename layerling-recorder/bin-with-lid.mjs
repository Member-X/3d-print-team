// Scene: storage bin with a fitted push-in lid, built through Layerling's real buttons.
// Usage: node bin-with-lid.mjs [16x9|9x16] [outDir]
import path from "node:path";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, caption, sleep } from "./lib.mjs";

const format = process.argv[2] || "16x9";
const outDir = process.argv[3] || "H:/ClaudeStuff/3d-print-team/video-scripts/_layerling-tests";
const size = format === "9x16" ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 };
const W = size.width, H = size.height;

const lay = new Layerling();
await lay.init();
const { browser, page } = await openEditor(lay, size);
const btn = (name) => page.getByRole("button", { name, exact: true });
const field = (re) => page.getByRole("textbox", { name: re }).first();

// --- off camera: a plain starting box ---
await lay.call("layerling_create_shape", { kind: "box", name: "Bin", width: 20, depth: 20, height: 20, color: "#3b82f6" });
await field(/^Width/).waitFor({ state: "visible", timeout: 15000 });
if (format === "9x16") { // narrow view: Layerling frames tight, so pull the camera back
  for (let i = 0; i < 4; i++) { await btn("Zoom out").click(); await sleep(250); }
}
await page.waitForTimeout(2500); // let the "added" notice fade

const rec = await startRecording(page, path.join(outDir, `frames-${format}`));
await sleep(1200);

// 1. size
await typeInto(page, field(/^Width/), 60, { label: "Width 60 mm" });
await typeInto(page, field(/^Length/), 40, { label: "Length 40 mm" });
await typeInto(page, field(/^Height/), 30, { label: "Height 30 mm" });
await sleep(600);

// 2. round the corners
await clickOn(page, btn("Fillet"), { label: "Fillet" });
await clickOn(page, btn("Vertical edges"), { label: "Pick the 4 corner edges" });
await typeInto(page, field(/^Radius/), 6, { label: "Radius 6 mm" });
await clickOn(page, btn("Apply"), { label: "Apply", after: 1400 });
const done = page.locator("button", { hasText: /^Done$/ }).filter({ visible: true });
if (await done.count()) await clickOn(page, done.first(), { after: 800 });

// 3. hollow it out
await clickOn(page, btn("Hollow").first(), { label: "Hollow" });
await pointAt(page, field(/^Wall thickness/), { label: "2 mm walls" });
await pointAt(page, btn("Top"), { label: "Open at the top", hold: 1100 });
await clickOn(page, btn("Hollow").last(), { label: "Hollow it", after: 2200 });

// 4. fitted lid
await clickOn(page, btn("Lid"), { label: "Lid" });
await pointAt(page, page.locator("button", { hasText: "Push in" }).first(), { label: "Push-in lid" });
await pointAt(page, page.locator("button", { hasText: "Normal 0.2" }).first(), { label: "0.2 mm gap per side", hold: 1600 });
await clickOn(page, page.locator("button", { hasText: "Make lid" }).last(), { label: "Make lid", after: 2200 });
if (format !== "9x16") await clickOn(page, btn("Home view"), { label: "Show everything", after: 1200 });

// 5. flip the lid over and drop it onto the bin
const objs = (await lay.call("layerling_list_objects")).objects;
const lid = objs.find((o) => /lid$/i.test(o.name));
await clickAt(page, W * 0.2, H * 0.9, { after: 300 }); // deselect so no handles follow the lid
await page.evaluate(() => window.__fc.quiet(true));
await lay.call("layerling_update_object", { id: lid.id, color: "#f97316" });
await sleep(700);
const x0 = lid.position.x, z0 = lid.position.z, LIFT = 45, SEAT = 26;
const tween = async (n, fn) => { for (let i = 1; i <= n; i++) { const t = i / n; await lay.call("layerling_update_object", { id: lid.id, ...fn(t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2) }); await sleep(25); } };
await tween(14, (e) => ({ elevation: LIFT * e }));
await tween(22, (e) => ({ rotationX: 180 * e }));
await tween(20, (e) => ({ x: x0 * (1 - e), z: z0 * (1 - e) }));
await tween(14, (e) => ({ elevation: LIFT + (SEAT - LIFT) * e }));
await sleep(500);
await clickAt(page, W * 0.2, H * 0.9, { after: 600 }); // in case the bridge selected it

// 6. make the bin see-through to check how the lid's lip sits inside the walls
const bin = objs.find((o) => o.name === "Bin");
const binSpot = format === "9x16" ? { x: 540, y: 1030 } : { x: 960, y: 700 }; // lower wall of the bin on screen
await clickAt(page, binSpot.x, binSpot.y, { label: "Select the bin", hold: 700, after: 700 });
const sel = (await lay.editors()).find((e) => e.editorId === lay.editor.editorId);
if (!sel || sel.selectedCount !== 1) await lay.call("layerling_select_objects", { ids: [bin.id] }); // missed: select it directly
await sleep(400);
await clickOn(page, page.locator("label", { hasText: "Transparent" }).first(), { label: "Transparent: check the fit", hold: 900, after: 1500 });
await clickAt(page, W * 0.2, H * 0.9, { after: 900 });

// 7. move in close and low so the lid's lip shows through the clear wall
await clickOn(page, btn("Zoom in"), { label: "Zoom in", after: 500 });
await clickOn(page, btn("Zoom in"), { after: 500 });
if (format === "9x16") await clickOn(page, btn("Zoom in"), { after: 500 });
await orbit(page, { from: { x: W * 0.4, y: H * 0.8 }, dx: W * 0.1, dy: -H * 0.045, ms: 2200 });
await sleep(1500);
await orbit(page, { from: { x: W * 0.5, y: H * 0.75 }, dx: -W * 0.16, ms: 3400 });
await sleep(1800);

// 8. cutaway: slice the front half off and zoom in on the lip in the wall
await page.evaluate(() => window.__fc.quiet(true));
await clickOn(page, btn("Home view"), { label: "Home view", after: 1000 });
if (format === "16x9") {
  await clickAt(page, binSpot.x, binSpot.y, { label: "Select the bin", hold: 500, after: 600 });
  await clickOn(page, page.locator("label", { hasText: "Transparent" }).first(), { label: "Transparent off", hold: 600, after: 900 });
} else {
  await lay.call("layerling_select_objects", { ids: [bin.id] });
  await sleep(300);
  await clickOn(page, page.locator("label", { hasText: "Transparent" }).first(), { label: "Transparent off", hold: 600, after: 900 });
}
await clickAt(page, W * 0.2, H * 0.9, { after: 600 });
await clickOn(page, btn("Section view"), { label: "Section view", after: 1200 });
await clickOn(page, page.locator("button", { hasText: /^Y$/ }).filter({ visible: true }).first(), { label: "Cut front to back", after: 1000 });
await clickOn(page, page.locator(".section-flip-btn").first(), { label: "Flip: keep the back half", after: 1200 });
await clickOn(page, page.locator("label", { hasText: "Show cutting plane" }).first(), { label: "Hide the plane", after: 1400 });
const corner = format === "9x16" ? { x: 760, y: 900 } : { x: 1138, y: 428 }; // top right of the cut, where the lip sits in the wall
await zoomAt(page, corner.x, corner.y, { ticks: 36, ms: 3200 });
await sleep(400);
await caption(page, "Lip inside the wall, 0.2 mm gap", { x: corner.x - 260, y: corner.y + 180, hold: 3500 });
await sleep(1200);

const out = path.join(outDir, `bin-with-lid-${format}.mp4`);
const info = await rec.stop(out);
console.log(JSON.stringify({ out, ...info }));
await browser.close();
lay.close();
process.exit(0);
