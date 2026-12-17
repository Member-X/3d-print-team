// Probe the Mold & die tool on v1.201: build the masters, open the panel, time make_mold for every kind, screenshot.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUT = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/moldprobe";
fs.mkdirSync(OUT, { recursive: true });
const W = 1920, H = 1080;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const shot = (n) => page.screenshot({ path: `${OUT}/${n}.png` });
const clear = async () => { const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); };
const log = (...a) => { console.log(...a); fs.appendFileSync(`${OUT}/log.txt`, a.map((x) => typeof x === "string" ? x : JSON.stringify(x)).join(" ") + "\n"); };
fs.writeFileSync(`${OUT}/log.txt`, "");

// pawn: base cylinder + tapered body + collar + ball, grouped
async function pawn(x = 0, z = 0) {
  const a = await mk({ kind: "cylinder", width: 30, depth: 30, height: 6, x, z, color: "#c9a26b" });
  const b = await mk({ kind: "cone", width: 22, depth: 22, height: 26, x, z, elevation: 5, color: "#c9a26b", settings: { topRadius: 4.5, baseRadius: 11 } });
  const c = await mk({ kind: "cylinder", width: 17, depth: 17, height: 3, x, z, elevation: 29, color: "#c9a26b" });
  const d = await mk({ kind: "sphere", width: 16, depth: 16, height: 16, x, z, elevation: 30, color: "#c9a26b" });
  await lay.call("layerling_group_objects", { ids: [a, b, c, d] }); const id = await last();
  await lay.call("layerling_update_object", { id, name: "Pawn" }); return id;
}
log("shape settings cone", JSON.stringify(await lay.call("layerling_shape_settings", { kind: "cone" })).slice(0, 600));
await clear();
const p = await pawn();
log("pawn", (await objs()).at(-1).dimensions);
await lay.call("layerling_select_objects", { ids: [p] }); await sleep(600);
// ribbon: Split & shape tab -> Mold & die
const tabs = await page.locator("button").filter({ visible: true }).evaluateAll((bs) => bs.map((b) => (b.getAttribute("title") || b.textContent || "").trim()).filter(Boolean).slice(0, 80));
log("buttons", tabs);
await shot("01-pawn");
for (const kind of ["twoPart", "box", "skin", "tray", "die"]) {
  const t = Date.now();
  try { const r = await lay.call("layerling_make_mold", { ids: [p], kind, timeoutMs: 90000 }); log(kind, ((Date.now() - t) / 1000).toFixed(1) + "s", JSON.stringify({ parts: r.parts?.length ?? r.objects?.length, notes: r.notes, warnings: r.warnings, dir: r.analysis?.direction, ratings: r.analysis?.ratings }).slice(0, 900)); }
  catch (e) { log(kind, "ERR", e.message.slice(0, 300)); }
  await lay.call("layerling_capture_image", { face: "front-right-top" }).catch(() => {}); await sleep(800); await shot("02-" + kind);
  const o = await objs(); await lay.call("layerling_delete_objects", { ids: o.filter((x) => x.id !== p).map((x) => x.id) });
}
await browser.close(); lay.close();

