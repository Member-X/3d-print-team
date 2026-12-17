// Clean 9:16 footage (menus hidden) for the two extra Shorts: Section view (S2_*) and Fit test (S3_*).
// Usage: node shorts-extra.mjs [SCENE ...] [--dry]   --dry = screenshots only, no recording.
import fs from "node:fs";
import path from "node:path";
import { Layerling, openEditor, startRecording, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-bin-with-lid";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/efbb693d-78ff-484c-84f9-665a7812ee52/scratchpad/shorts";
fs.mkdirSync(SHOTS, { recursive: true });
const DRY = process.argv.includes("--dry");
const W = 1080, H = 1920;
const ORANGE = "#f97316";

const slots = (file) => { const j = JSON.parse(fs.readFileSync(file, "utf8")); return j.sections.map(([s], i) => (j.sections[i + 1]?.[0] ?? j.end + 1.2) - s); };
const S2 = slots(`${PROJ}/short2-section-view/layerling-section-view-short-voiceover.sections.json`);
const S3 = slots(`${PROJ}/short3-fit-test/layerling-fit-test-short-voiceover.sections.json`);

const lay = new Layerling();
await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
await page.addStyleTag({ content: `
.fc-clean .layerling-editor > :not(.editor-body), .fc-clean .editor-body > :not(.workplane-stage), .fc-clean .workplane-stage > :not(.workplane-wrap),
.fc-clean .workplane-wrap > :not(.workplane-plane), .fc-clean .workplane-plane > :not(.three-workplane-host), .fc-clean .three-workplane-host > :not(canvas),
.fc-clean .editor-status, .fc-clean nextjs-portal, .fc-clean #fc-cursor, .fc-clean #fc-ring, .fc-clean #fc-label { display: none !important; }
.fc-clean .editor-body { position: fixed !important; inset: 0 !important; }` });
await page.evaluate(() => document.body.classList.add("fc-clean"));
const press = (label) => page.evaluate((l) => document.querySelector(`button[aria-label="${l}"]`)?.click(), label);
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const desel = () => lay.call("layerling_select_objects", { ids: [] });
const upd = (a) => lay.call("layerling_update_object", a);
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const tween = async (id, n, fn, ms = 20) => { for (let i = 1; i <= n; i++) { await upd({ id, ...fn(ease(i / n), i / n) }); await sleep(ms); } };
const sec = (o) => lay.call("layerling_set_section_view", o);
const zoom = (x, y, ticks, ms = 1500) => zoomAt(page, x, y, { ticks, ms, cursor: false });

async function reset() {
  await sec({ enabled: false }).catch(() => {});
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await lay.call("layerling_printer_play", { clear: true }).catch(() => {});
  await press("Home view"); await sleep(500);
}
async function bin({ x = 0, z = 0, name = "Bin", color = "#3b82f6", fillet = 6 } = {}) {
  await lay.call("layerling_create_shape", { kind: "box", name, width: 60, depth: 40, height: 30, x, z, color });
  let id = (await objs()).at(-1).id;
  if (fillet) { await lay.call("layerling_apply_edge_treatment", { id, kind: "fillet", edgeIds: "vertical", amount: fillet }); id = (await objs()).at(-1).id; }
  await lay.call("layerling_hollow_object", { id, thickness: 2, openings: "top" });
  return (await objs()).at(-1).id;
}
/** Bin with its push-in lid set on top. */
async function binWithLid(opts = {}) {
  const b = await bin(opts);
  await lay.call("layerling_make_lid", { ids: [b], type: "plug", ...(opts.lid || {}) });
  const lid = (await objs()).find((o) => o.name === `${opts.name ?? "Bin"} lid`);
  await upd({ id: lid.id, color: ORANGE, rotationX: 180, x: opts.x ?? 0, z: opts.z ?? 0, elevation: 30 - (lid.dimensions.height - (opts.lid?.thickness ?? 2)) });
  await desel();
  return { b, lid };
}
async function frame(outTicks = 3) { await press("Home view"); await sleep(700); for (let i = 0; i < outTicks; i++) { await press("Zoom out"); await sleep(200); } await sleep(500); }

let rec = null, t0 = 0, cur = "", curDir = "";
async function start(dir, name) {
  cur = name; curDir = `${PROJ}/${dir}/footage`; fs.mkdirSync(curDir, { recursive: true });
  if (!DRY) rec = await startRecording(page, path.join(curDir, "frames", name));
  t0 = Date.now(); await sleep(300);
}
async function finish(target, { drift = true } = {}) {
  await shot(cur);
  if (DRY) return;
  let dir = 1;
  while ((Date.now() - t0) / 1000 < target + 0.3) {
    const left = target + 0.3 - (Date.now() - t0) / 1000;
    if (drift && left > 1.2) { const ms = Math.min(3000, left * 1000); await orbit(page, { from: { x: W * 0.5, y: H * 0.8 }, dx: dir * 40 * (ms / 3000), ms }); dir = -dir; }
    else await sleep(Math.max(50, left * 1000));
  }
  const info = await rec.stop(path.join(curDir, `${cur}.mp4`), { tail: 0.4 });
  fs.rmSync(path.join(curDir, "frames", cur), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(14)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
}
const CORNER = { x: 850, y: 640 }; // top right of the cut after Home view (from bin-short-clean.mjs)
const cut = (o = {}) => sec({ enabled: true, axis: "z", center: true, flipped: true, showPlane: false, cutFace: "hatch", ...o });

const SC = {};
// ---------- Short 2: Section view ----------
SC.S2_HOOK = async () => {
  await binWithLid(); await frame(1);
  await start("short2-section-view", "S2_HOOK");
  await sleep(800);
  await sec({ enabled: true, axis: "z", offset: -19, flipped: true, showPlane: true, cutFace: "hatch" });
  for (let i = 1; i <= 30; i++) { await sec({ offset: -19 + 19 * ease(i / 30) }); await sleep(30); }
  await finish(S2[0]);
};
SC.S2_ON = async () => {
  await binWithLid(); await frame(1);
  await start("short2-section-view", "S2_ON");
  await sleep(1500);
  await sec({ enabled: true, axis: "z", center: true, flipped: true, showPlane: true, cutFace: "hatch" });
  await finish(S2[1]);
};
SC.S2_PICK = async () => {
  await binWithLid(); await frame(1);
  await sec({ enabled: true, axis: "z", center: true, flipped: true, showPlane: true, cutFace: "hatch" });
  await start("short2-section-view", "S2_PICK");
  for (let i = 1; i <= 20; i++) { await sec({ offset: -12 * ease(i / 20) }); await sleep(30); }
  for (let i = 1; i <= 26; i++) { await sec({ offset: -12 + 22 * ease(i / 26) }); await sleep(30); }
  for (let i = 1; i <= 16; i++) { await sec({ offset: 10 - 10 * ease(i / 16) }); await sleep(30); }
  await finish(S2[2], { drift: false });
};
SC.S2_HIDE = async () => {
  await binWithLid(); await frame(1);
  await sec({ enabled: true, axis: "z", center: true, flipped: true, showPlane: true, cutFace: "hatch" });
  await start("short2-section-view", "S2_HIDE");
  await sleep(1300);
  await sec({ showPlane: false });
  await finish(S2[3]);
};
SC.S2_ZOOM = async () => {
  await binWithLid(); await frame(0); await cut();
  await start("short2-section-view", "S2_ZOOM");
  await sleep(600);
  await zoom(CORNER.x, CORNER.y, 36, 3200);
  await finish(S2[4], { drift: false });
};
SC.S2_JAR = async () => {
  await lay.call("layerling_create_shape", { kind: "cylinder", name: "Jar", width: 50, depth: 50, height: 40, color: "#14b8a6" });
  let j = (await objs()).at(-1).id;
  await lay.call("layerling_hollow_object", { id: j, thickness: 2, openings: "top" }); j = (await objs()).at(-1).id;
  await lay.call("layerling_make_lid", { ids: [j], type: "screw" });
  const lid = (await objs()).find((o) => o.name === "Jar lid"), J = (await objs()).find((o) => o.id === j) ?? (await objs()).find((o) => o.name === "Jar");
  await upd({ id: lid.id, color: ORANGE, rotationX: 180, x: J.position.x, z: J.position.z, elevation: J.dimensions.height - (lid.dimensions.height - 2) });
  await desel(); await frame(0); await cut();
  await start("short2-section-view", "S2_JAR");
  await zoom(W * 0.72, H * 0.4, 14, 1800);
  await finish(S2[5] / 2 + 0.5, { drift: false });
};
SC.S2_HINGE = async () => {
  await binWithLid({ lid: { hinge: true } }); await frame(0);
  await sec({ enabled: true, axis: "x", center: true, flipped: false, showPlane: false, cutFace: "hatch" });
  await press("Right view"); await sleep(800);
  await start("short2-section-view", "S2_HINGE");
  await zoom(W * 0.3, H * 0.42, 10, 1800);
  await finish(S2[5] / 2 + 0.5, { drift: false });
};
SC.S2_CLOSE = async () => {
  await binWithLid(); await frame(1); await cut();
  await start("short2-section-view", "S2_CLOSE");
  await orbit(page, { from: { x: W * 0.4, y: H * 0.8 }, dx: 160, dy: -20, ms: 5000 });
  await finish(S2[6], { drift: false });
};

// ---------- Short 3: Fit test ----------
SC.S3_HOOK = async () => {
  const b = await bin();
  await lay.call("layerling_make_lid", { ids: [b], type: "plug" });
  const lid = (await objs()).find((o) => o.name === "Bin lid");
  await upd({ id: lid.id, color: ORANGE, rotationX: 180, x: 0, z: 0, elevation: 60 }); await desel();
  await frame(2);
  await start("short3-fit-test", "S3_HOOK");
  await tween(lid.id, 14, (e, t) => ({ elevation: 60 - 30 * t * t }), 15);
  await tween(lid.id, 14, (e, t) => ({ rotationZ: Math.sin(t * Math.PI * 3) * 3 * (1 - t) }), 15);
  await sleep(500);
  await tween(lid.id, 10, (e) => ({ elevation: 30 + 30 * e }), 15);
  await tween(lid.id, 6, (e) => ({ width: 60 - 8 * e, depth: 40 - 8 * e }), 15);
  await tween(lid.id, 16, (e, t) => ({ elevation: 60 - 56 * t * t, rotationZ: 7 * t }), 15);
  await desel();
  await finish(S3[0], { drift: false });
};
SC.S3_GAP = async () => {
  await binWithLid(); await frame(0); await cut();
  await start("short3-fit-test", "S3_GAP");
  await sleep(400);
  await zoom(CORNER.x, CORNER.y, 36, 3200);
  await finish(S3[1], { drift: false });
};
SC.S3_FIT = async () => {
  await lay.call("layerling_printer_play", { makeFitTest: true, pinBase: false }); await desel();
  await press("Top view"); await sleep(900);
  for (let i = 0; i < 2; i++) { await press("Zoom out"); await sleep(200); }
  const fit = await objs();
  await lay.call("layerling_delete_objects", { ids: fit.map((o) => o.id) }); await sleep(600);
  await start("short3-fit-test", "S3_FIT");
  await sleep(700);
  await lay.call("layerling_printer_play", { makeFitTest: true, pinBase: false }); await desel();
  await sleep(1800);
  await zoom(W * 0.35, H * 0.5, 8, 2500);
  await finish(S3[2]);
};
SC.S3_READ = async () => {
  await lay.call("layerling_printer_play", { makeFitTest: true, pinBase: false }); await desel();
  await press("Top view"); await sleep(900);
  await zoom(W * 0.35, H * 0.5, 8, 800);
  await start("short3-fit-test", "S3_READ");
  await finish(S3[3], { drift: false });
};
SC.S3_USE = async () => {
  const b = await bin(); await desel(); await frame(2);
  await start("short3-fit-test", "S3_USE");
  await sleep(500);
  await lay.call("layerling_make_lid", { ids: [b], type: "plug" });
  const lid = (await objs()).find((o) => o.name === "Bin lid"); await desel();
  await upd({ id: lid.id, color: ORANGE }); await desel();
  await sleep(600);
  const x0 = lid.position.x;
  await tween(lid.id, 8, (e) => ({ elevation: 45 * e }));
  await tween(lid.id, 10, (e) => ({ rotationX: 180 * e }));
  await tween(lid.id, 10, (e) => ({ x: x0 * (1 - e) }));
  await tween(lid.id, 8, (e) => ({ elevation: 45 - 19 * e }));
  await desel();
  await finish(S3[4], { drift: false });
};
SC.S3_CLOSE = async () => {
  await lay.call("layerling_printer_play", { makeFitTest: true, pinBase: false });
  await binWithLid({ z: 70 }); await desel(); await frame(2);
  await start("short3-fit-test", "S3_CLOSE");
  await orbit(page, { from: { x: W * 0.4, y: H * 0.8 }, dx: 160, dy: -20, ms: 4500 });
  await finish(S3[5], { drift: false });
};

const want = process.argv.slice(2).filter((a) => !a.startsWith("--"));
for (const name of want.length ? want : Object.keys(SC)) {
  try { await reset(); await SC[name](); }
  catch (e) { console.log(`FAIL ${name}: ${String(e.message || e).split("\n")[0]}`); await shot(`fail-${name}`); try { await rec?.stop(path.join(curDir, `${name}.mp4`)); } catch {} }
  rec = null;
}
await browser.close(); lay.close(); process.exit(0);
