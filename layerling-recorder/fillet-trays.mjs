// Rebuild the snack trays with rounded edges: node fillet-trays.mjs <tree|gb> <topR> <bottom> <rimR>
import path from "node:path";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/holiday-snack-tray";
const [which = "tree", topR = "1.5", bottom = "1", rimR = "0.6"] = process.argv.slice(2);
const T = which === "tree" ? { img: "images/christmas-tree-silhouette-black.png", w: 180, div: { dividersZ: 2, dividersX: 0 }, out: "tree-tray" } : { img: "images/gingerbread-man-ai.png", w: 170, div: {}, out: "gingerbread-tray" };
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const btn = (n) => page.getByRole("button", { name: n, exact: true }).filter({ visible: true }).first();
const tab = (n) => page.getByRole("tab", { name: n, exact: true }).filter({ visible: true }).first();
const call = async (n, a) => { try { const r = await lay.call(n, a); return r; } catch (e) { console.log("  ERR", n, String(e).slice(0, 300)); return null; } };
for (const o of (await lay.call("layerling_list_objects")).objects) await lay.call("layerling_delete_objects", { ids: [o.id] });
await tab("Sketch").click(); await sleep(1000); await btn("Extrude sketch").click(); await sleep(1500);
const [fc] = await Promise.all([page.waitForEvent("filechooser"), btn("Add Image").click()]); await fc.setFiles(path.join(PROJ, T.img)); await sleep(2500);
const lb = await page.getByText("Width", { exact: true }).filter({ visible: true }).first().boundingBox();
const tag = await page.evaluate((cy) => { for (const i of document.querySelectorAll("input")) { const b = i.getBoundingClientRect(); if (i.offsetParent && i.type === "text" && b.y + b.height / 2 > cy && b.y < cy + 45 && b.x > 1500) { i.setAttribute("data-w", "1"); return true; } } return false; }, lb.y + lb.height / 2);
await page.locator("input[data-w]").fill(String(T.w)); await page.locator("input[data-w]").press("Enter"); await sleep(800);
await page.getByRole("button", { name: /^Trace/ }).filter({ visible: true }).first().click(); await sleep(2500);
{ const PTS = process.env.PTS; if (PTS) { const l = await page.getByText("Points", { exact: true }).filter({ visible: true }).first().boundingBox();
    await page.evaluate((cy) => { for (const i of document.querySelectorAll("input")) { const b = i.getBoundingClientRect(); if (i.offsetParent && i.type === "text" && b.y + b.height / 2 > cy - 16 && b.y < cy + 45 && b.x > 1500) { i.setAttribute("data-pt", "1"); return; } } }, l.y + l.height / 2);
    await page.locator("input[data-pt]").fill(PTS); await page.locator("input[data-pt]").press("Enter"); await sleep(2000); } }
{ const CF = process.env.CF; if (CF) { const l = await page.getByText("Corner from", { exact: true }).filter({ visible: true }).first().boundingBox();
  const ok = await page.evaluate((cy) => { for (const i of document.querySelectorAll("input")) { const b = i.getBoundingClientRect(); if (i.offsetParent && i.type === "text" && b.y + b.height / 2 > cy - 16 && b.y < cy + 45 && b.x > 1500) { i.setAttribute("data-cf", "1"); return i.value; } } return null; }, l.y + l.height / 2);
  console.log("corner from was", ok); await page.locator("input[data-cf]").fill(CF); await page.locator("input[data-cf]").press("Enter"); await sleep(2000);
  console.log("now", await page.locator("input[data-cf]").inputValue()); } }
await btn("Apply").click(); await sleep(2500); await page.keyboard.press("Escape"); await sleep(400);
const SR = process.env.SR ?? "2";
if (SR !== "0") { await btn("Select").click().catch((e) => console.log("  no Select", String(e).slice(0, 80))); await sleep(300);
  await page.mouse.move(700, 560); await page.keyboard.press("Control+a"); await sleep(600);
  const fb = btn("Fillet corner"); console.log("fillet corner btn", await fb.count(), await fb.isEnabled().catch(() => "?"));
  await fb.click().catch((e) => console.log("  fillet click", String(e).slice(0, 120))); await sleep(500);
  await page.keyboard.press("Control+a"); await page.keyboard.type(SR); await page.keyboard.press("Enter"); await sleep(2500);
  await page.screenshot({ path: "C:/Users/steve/.claude/jobs/1c97ff31/tmp/sketch-fillet.png" }); await page.keyboard.press("Escape"); await sleep(400); }
await page.getByRole("button", { name: /Finish sketch/i }).filter({ visible: true }).first().click(); await sleep(4000);
const id = (await lay.call("layerling_list_objects")).objects.at(-1).id;
await lay.call("layerling_update_object", { id, height: 25 }); await sleep(1500);
if (process.env.PROBE) { for (const e of ["top", "bottom"]) { const r = await call("layerling_apply_edge_treatment", { id, kind: "fillet", edgeIds: e, amount: "largest", maxAmount: 3, timeoutMs: 120000 }); console.log("LARGEST", e, r ? r.amount ?? JSON.stringify(r).slice(0, 200) : "none"); }
  const c = await page.getByText(/\d+ points · corners/).count(); await browser.close(); lay.close(); process.exit(0); }
const R = Number(topR), RR = Number(rimR);
const off = async (d, shrink, tag) => { const r = await call("layerling_offset_object", { id, distance: d, shrink, edges: "round", timeoutMs: 120000 }); console.log(tag, r ? JSON.stringify(r).slice(0, 160) : "FAILED"); await sleep(1500); return r; };
await off(R, true, "shrink"); await off(R, false, "grow");
console.log("hollow", JSON.stringify(await call("layerling_hollow_object", { id, thickness: 2.4, openings: "top", ...T.div, timeoutMs: 90000 }))?.slice(0, 160));
await sleep(2500);
if (RR > 0) { await off(RR, true, "rim shrink"); await off(RR, false, "rim grow"); }
await sleep(1500);
const o = (await lay.call("layerling_list_objects")).objects.at(-1); console.log("size", o.width, o.depth, o.height);
console.log("check", JSON.stringify(await call("layerling_check_print", { ids: [id] }))?.slice(0, 400));
await lay.call("layerling_capture_image", { face: "front-right-top" }); await sleep(1200);
await page.screenshot({ path: `C:/Users/steve/.claude/jobs/1c97ff31/tmp/fillet-${which}.png` });
console.log("export", JSON.stringify(await call("layerling_export_mesh", { format: "stl", ids: [id], path: `${PROJ}/models/${T.out}-rounded.stl`, timeoutMs: 60000 })));
await browser.close(); lay.close(); process.exit(0);
