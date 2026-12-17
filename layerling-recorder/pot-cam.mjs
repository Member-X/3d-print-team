import { Layerling, openEditor, zoomAt, orbit, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/pot-shots";
const W = 1920, H = 1080;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const o = (await lay.call("layerling_list_objects")).objects; if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
await lay.call("layerling_create_shape", { kind: "vase", name: "Pot", width: 100, depth: 100, height: 90, color: "#c2410c", vase: { profile: "trichter", body: "hohl", wall: 2, bottom: 2.4, drainHoles: 5, drainDiameter: 6, floorSlope: 3 } });
await sleep(2000);
const names = await page.getByRole("button").evaluateAll((b) => b.map((x) => x.getAttribute("aria-label") || x.title).filter(Boolean));
console.log(names.filter((n) => /view|zoom|fit|home|print|check/i.test(n)).join(" | "));
await page.getByRole("button", { name: "Home view", exact: true }).first().click(); await sleep(1200);
await page.screenshot({ path: `${SH}/cam-home.png` });
for (const k of [2, 2, 2]) { for (let i = 0; i < k; i++) { await page.getByRole("button", { name: "Zoom out", exact: true }).first().click(); await sleep(500); } await page.screenshot({ path: `${SH}/camz-${Date.now() % 1000}.png` }); }
await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: 0, dy: H * 0.12, ms: 600 }); await sleep(600); await page.screenshot({ path: `${SH}/camz-tilt.png` });
await browser.close(); lay.close();
