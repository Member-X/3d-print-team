// Probe for the Layerling updates video: tool insert from the user's photo, hook styles, board.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUT = process.argv[2];
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1600, height: 1000 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const snap = async (name, face = "front-right-top") => { await sleep(1500); await page.screenshot({ path: `${OUT}/${name}.png` }); };
const clear = async () => { const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); };
// 1. tool insert
try {
  const b64 = fs.readFileSync("H:/ClaudeStuff/3d-print-team/video-scripts/layerling-updates-dec/assets/tools-on-letter.jpg").toString("base64");
  const r = await lay.call("layerling_create_tool_insert", { base64: b64, fileName: "tools.jpg", paper: "letter", pocketDepth: 15 });
  console.log("INSERT", JSON.stringify(r).slice(0, 600));
  await lay.call("layerling_capture_image", { face: "top" }).catch(() => {}); await snap("insert-top");
  await lay.call("layerling_capture_image", { face: "front-right-top" }).catch(() => {}); await snap("insert-3d");
} catch (e) { console.log("INSERT FAIL", e.message.slice(0, 400)); }
await clear();
// 2. hooks of each style + board
try {
  await lay.call("layerling_create_shape", { kind: "skadis", name: "Board", settings: { skadisPart: "board" } });
  let o = await objs(); console.log("BOARD", JSON.stringify(o.at(-1)).slice(0, 500));
  const styles = ["j", "double", "fork", "shelf", "pins"];
  for (const [i, s] of styles.entries()) {
    await lay.call("layerling_create_shape", { kind: "skadis", name: "Hook " + s, x: -100 + i * 50, z: 80, settings: { skadisPart: "hook", skadisHookStyle: s } });
  }
  o = await objs(); for (const x of o) console.log("OBJ", x.name, JSON.stringify(x).slice(0, 300));
  await lay.call("layerling_capture_image", { face: "front-right-top" }).catch(() => {}); await snap("hooks-3d");
  await lay.call("layerling_capture_image", { face: "front" }).catch(() => {}); await snap("hooks-front");
} catch (e) { console.log("HOOK FAIL", e.message.slice(0, 400)); }
await browser.close(); lay.close();
