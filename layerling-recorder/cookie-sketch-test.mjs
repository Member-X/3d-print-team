// Test: sketch the tree outline in Layerling's sketch editor with Smooth Curve clicks along the real outline points.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/lamp-shots";
const PTS = JSON.parse(fs.readFileSync("H:/ClaudeStuff/3d-print-team/video-scripts/cookie-cutter-tree/print-files/tree_points.json", "utf8"));
const STEP = +(process.argv[2] ?? 4);
// resample along the outline every STEP mm
function resample(p, step) {
  const out = [p[0]]; let acc = 0;
  for (let i = 1; i < p.length; i++) { const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); acc += d; if (acc >= step) { out.push(p[i]); acc = 0; } }
  return out;
}
const pts = resample(PTS, STEP);
const S = +(process.argv[3] ?? 8.30), CX = 960, CY = 585, MX = 30, MY = 49.5;
const scr = ([x, y]) => [CX + (x - MX) * S, CY + (y - MY) * S];
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const btn = (n) => page.getByRole("button", { name: n, exact: true }).filter({ visible: true }).first();
try {
  await page.getByRole("tab", { name: "Sketch", exact: true }).filter({ visible: true }).first().click(); await sleep(1500);
  await btn("Extrude sketch").click(); await sleep(1800);
  for (let i = 0; i < +(process.argv[4] ?? 2); i++) { await btn("Zoom in").click(); await sleep(700); }
  await btn("Smooth Curve").click(); await sleep(500);
  console.log("points", pts.length);
  for (const p of pts) { const [x, y] = scr(p); await page.mouse.click(x, y); await sleep(70); }
  const [x0, y0] = scr(pts[0]); await page.mouse.click(x0, y0); await sleep(800);
  await page.screenshot({ path: `${SH}/sk3.png` });
  await btn("Finish sketch").click(); await sleep(2500);
  await page.screenshot({ path: `${SH}/sk4.png` });
  const o = (await lay.call("layerling_list_objects")).objects;
  console.log("OBJS", JSON.stringify(o.map((q) => [q.name, q.kind, q.dimensions])));
} catch (e) { console.error(e); await page.screenshot({ path: `${SH}/sk-err.png` }); }
await browser.close(); lay.close();
