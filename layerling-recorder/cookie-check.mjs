import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const PF = "H:/ClaudeStuff/3d-print-team/video-scripts/cookie-cutter-tree/print-files";
const lay = new Layerling(); await lay.init();
const { browser } = await openEditor(lay, { width: 1600, height: 1000 });
try {
  const r = await lay.call("layerling_import_file", { fileName: "tree-cutter-sketched.stl", base64: fs.readFileSync(`${PF}/tree-cutter-sketched.stl`).toString("base64"), timeoutMs: 60000 });
  const id = r.imported[0].id;
  const pc = await lay.call("layerling_check_print", { ids: [id] });
  const { thinWalls, overhangs, floating, smallContact, openMesh, warnings } = pc;
  console.log(JSON.stringify({ warnings, thin: thinWalls && { thinnestMm: thinWalls.thinnestMm, areaMm2: thinWalls.areaMm2, n: thinWalls.places?.length }, overhangs: overhangs && { steepest: overhangs.steepestAngle ?? overhangs.steepest, areaMm2: overhangs.areaMm2 }, floating: floating?.count ?? floating, smallContact: smallContact?.ok ?? smallContact, openMesh: openMesh?.ok ?? openMesh }).slice(0, 900));
  console.log(Object.keys(pc).join(","));
} catch (e) { console.error(e); }
await browser.close(); lay.close();
