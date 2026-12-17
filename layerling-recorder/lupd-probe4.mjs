import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
import { Layerling, openEditor, sleep, zoomAt } from "./lib.mjs";
const OUT = process.argv[2]; const SHOTS = OUT; const W = 1600, H = 1000;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
async function frameObj({ fill = 0.6 } = {}) {
  const RX0 = 80, RY0 = 130, RX1 = (await insp().isVisible().catch(() => false)) ? W - 330 : W - 30, RY1 = H - 60;
  const cx = (RX0 + RX1) / 2, cy = (RY0 + RY1) / 2;
  const box = async () => { const f = path.join(SHOTS, "_frame.png"); await page.screenshot({ path: f }); return JSON.parse(execFileSync("python", ["objbox.py", f, RX0, RY0, RX1, RY1].map(String)).toString().trim()); };
  const touches = (b) => b[0] <= RX0 + 6 || b[1] <= RY0 + 6 || b[2] >= RX1 - 6 || b[3] >= RY1 - 6;
  let b = await box();
  for (let k = 0; k < 8 && b && touches(b); k++) { await zoomAt(page, cx, cy, { ticks: -6, ms: 300, cursor: false }); await sleep(100); b = await box(); }
  if (!b) return console.log("no model");
  const bx = (b[0] + b[2]) / 2, by = (b[1] + b[3]) / 2;
  await page.mouse.move(bx, by); await page.mouse.down({ button: "middle" }); await page.mouse.move(cx, cy, { steps: 20 }); await page.mouse.up({ button: "middle" }); await sleep(250); b = await box();
  const size = (q) => Math.max((q[2] - q[0]) / (RX1 - RX0), (q[3] - q[1]) / (RY1 - RY0));
  const s0 = size(b); const dir = s0 > fill ? -1 : 1;
  await zoomAt(page, cx, cy, { ticks: dir, ms: 60, cursor: false }); await sleep(200); const b2 = await box();
  const per = Math.log(size(b2) / s0); if (!isFinite(per) || Math.abs(per) < 0.005) return;
  const n = Math.round(Math.log(fill / size(b2)) / per); if (n > 0) await zoomAt(page, cx, cy, { ticks: dir * Math.min(n, 30), ms: 300, cursor: false }); await sleep(400);
}
const shot = async (n, face) => { await lay.call("layerling_select_objects", { ids: [] }).catch(() => {}); await lay.call("layerling_capture_image", { face }); await sleep(800); await frameObj(); await page.screenshot({ path: `${OUT}/${n}.png` }); };
const SIGN = Number(process.argv[3] ?? 1);
await lay.call("layerling_create_shape", { kind: "skadis", name: "Board", settings: { skadisPart: "board" } });
const styles = ["j", "double", "fork", "shelf", "pins"];
for (const [i, s] of styles.entries()) await lay.call("layerling_create_shape", { kind: "skadis", name: s, x: -80 + i * 40, z: SIGN * 24.7, elevation: 140 - 30.7, settings: { skadisPart: "hook", skadisHookStyle: s } });
await shot("b-front-right", "front-right-top"); await shot("b-left", "left");
await browser.close(); lay.close();
