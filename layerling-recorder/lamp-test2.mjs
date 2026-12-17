// do the loft failures from the script still happen? hexagon box, polygon->round with a wall, twist
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/lamp-probe";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const shot = (n) => page.screenshot({ path: `${SH}/${n}.png` });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const c = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
const L = { kind: "loft", height: 100, loftWall: 2, loftBottomOutline: "polygon", loftBottomSides: 6 };
async function tryCut(name, a, x) {
  const id = await c({ ...L, ...a, name, x });
  const cyl = await c({ kind: "cylinder", name: "c" + name, width: 10, depth: 10, height: 10, x, z: 0, elevation: 50 });
  try { await lay.call("layerling_cut_out", { partId: cyl, hostId: id, timeoutMs: 30000 }); console.log(name, "CUT OK"); }
  catch (e) { console.log(name, "CUT FAIL:", e.message.slice(0, 200)); }
  try { const p = await lay.call("layerling_check_print", { ids: [id] }); console.log(name, "CHECK", JSON.stringify(p).slice(0, 300)); } catch (e) { console.log(name, "check err", e.message.slice(0, 150)); }
}
try {
  await tryCut("hexbox", { width: 80, depth: 69.3, loftTopOutline: "polygon", loftTopSides: 6, loftBottomWidth: 80, loftBottomDepth: 69.3, loftTopWidth: 66, loftTopDepth: 57.2 }, -150);
  await tryCut("hexround", { width: 80, depth: 80, loftTopOutline: "round", loftBottomWidth: 80, loftBottomDepth: 80, loftTopWidth: 60, loftTopDepth: 60 }, 0);
  await tryCut("octtwist", { width: 82, depth: 82, loftBottomSides: 8, loftTopOutline: "polygon", loftTopSides: 8, loftBottomWidth: 82, loftBottomDepth: 82, loftTopWidth: 66, loftTopDepth: 66, loftTwist: 45 }, 150);
  await tryCut("octok", { width: 82, depth: 82, loftBottomSides: 8, loftTopOutline: "polygon", loftTopSides: 8, loftBottomWidth: 82, loftBottomDepth: 82, loftTopWidth: 66, loftTopDepth: 66 }, 300);
  await sleep(1500); await shot("f-all");
  // UI path: try Cut out panel on a fresh hexbox to see the on-screen error text
  const id = await c({ ...L, name: "hex2", width: 80, depth: 69.3, loftTopOutline: "polygon", loftTopSides: 6, loftBottomWidth: 80, loftBottomDepth: 69.3, loftTopWidth: 66, loftTopDepth: 57.2, x: -150, z: 150 });
  const cyl = await c({ kind: "cylinder", name: "cut2", width: 10, depth: 10, height: 10, x: -150, z: 150, elevation: 50 });
  await lay.call("layerling_select_objects", { ids: [cyl, id] }); await sleep(600);
  await btn("Cut out").click(); await sleep(1000);
  await page.getByRole("button", { name: "Cut out", exact: true }).filter({ visible: true }).last().click(); await sleep(4000);
  await shot("f-ui");
  console.log("UI TEXT:", (await page.locator("body").innerText()).split("\n").filter((l) => l.length > 8 && /cut|could|mesh|fail|clean/i.test(l)).slice(0, 6).join(" | "));
} catch (e) { console.error(e); await shot("f-err"); }
await browser.close(); lay.close();
