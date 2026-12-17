import { Layerling, openEditor, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1280, height: 720 });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const L = { kind: "loft", height: 100, loftWall: 2, loftBottomOutline: "polygon", loftBottomSides: 6 };
const cases = { octok: { width: 82, depth: 82, loftBottomSides: 8, loftTopOutline: "polygon", loftTopSides: 8, loftBottomWidth: 82, loftBottomDepth: 82, loftTopWidth: 66, loftTopDepth: 66 }, octok22: { width: 82, depth: 82, rotation: 22.5, loftBottomSides: 8, loftTopOutline: "polygon", loftTopSides: 8, loftBottomWidth: 82, loftBottomDepth: 82, loftTopWidth: 66, loftTopDepth: 66 },
  _x: null,
  hexbox: { width: 80, depth: 69.3, loftTopOutline: "polygon", loftTopSides: 6, loftBottomWidth: 80, loftBottomDepth: 69.3, loftTopWidth: 66, loftTopDepth: 57.2 },
  hexround: { width: 80, depth: 80, loftTopOutline: "round", loftBottomWidth: 80, loftBottomDepth: 80, loftTopWidth: 60, loftTopDepth: 60 },
  octround: { width: 82, depth: 82, loftBottomSides: 8, loftTopOutline: "round", loftBottomWidth: 82, loftBottomDepth: 82, loftTopWidth: 66, loftTopDepth: 66 },
  octtwist: { width: 82, depth: 82, loftBottomSides: 8, loftTopOutline: "polygon", loftTopSides: 8, loftBottomWidth: 82, loftBottomDepth: 82, loftTopWidth: 66, loftTopDepth: 66, loftTwist: 45 },
};
let x = -300;
for (const [n, a] of Object.entries(cases)) { if (!a || !n.startsWith("octok")) continue;
  await lay.call("layerling_create_shape", { ...L, ...a, name: n, x: x += 150 });
  const id = (await objs()).at(-1).id; await sleep(800);
  const p = await lay.call("layerling_check_print", { ids: [id] });
  // punch a star through the wall, as the shade needs
  await lay.call("layerling_create_shape", { kind: "star", name: "s" + n, width: 8, depth: 8, height: 4, rotationX: 270, x, z: 70, elevation: 50 });
  const sid = (await objs()).at(-1).id;
  let pr; try { await lay.call("layerling_punch", { punchId: sid, targetId: id, direction: "y", timeoutMs: 30000 }); pr = "PUNCH OK"; } catch (e) { pr = "PUNCH FAIL " + e.message.slice(0, 120); }
  const o = (await objs()).find((q) => q.name === n || (q.kind !== "star" && Math.abs(q.position.x - x) < 1 && q.id !== sid));
  let p2 = "-"; try { p2 = JSON.stringify((await lay.call("layerling_check_print", { ids: [o.id] })).openMeshes); } catch (e) { p2 = e.message.slice(0, 80); }
  console.log(n, "open:", JSON.stringify(p.openMeshes), "|", pr, "| after punch open:", p2);
}
await browser.close(); lay.close();
