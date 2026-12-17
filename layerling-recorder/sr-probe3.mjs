// UI probes: stencil panel, engraved message, unreachable, rerun, export DXF, patties, print analysis.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/sr";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
const shot = async (n) => { await page.screenshot({ path: `${SHOTS}/${n}.png` }); console.log("SHOT", n); };
const clear = async () => { for (let i = 0; i < 3; i++) await page.keyboard.press("Escape"); const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) }); await sleep(300); };
const sel = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };
const panelText = async (cls) => (await page.locator(cls).first().innerText().catch(() => "")).replace(/\s+/g, " ").slice(0, 400);
const plate = async (text = "BOOK", engraved = false, w = 110) => {
  const p = await mk({ kind: "box", width: 130, depth: 50, height: 1.5, color: "#2f80c0" });
  const t = await mk({ kind: "text", text, width: w, depth: 34 * w / 110, height: engraved ? 0.8 : 1.5, elevation: engraved ? 0.7 : 0, hole: true, font: "Sans" });
  await lay.call("layerling_group_objects", { ids: [p, t] }); const g = await last(); await lay.call("layerling_update_object", { id: g, name: "Stencil" }); return g;
};
const step = process.argv[2] || "all";
const stencilBtn = () => page.locator('button[title^="Stencil bridges"], button[aria-label^="Stencil bridges"]').filter({ visible: true }).first();

if (step === "all" || step === "panel") {
  await clear(); const g = await plate(); await lay.call("layerling_capture_image", { face: "top" }); await sel([g]);
  await stencilBtn().click(); await sleep(1500); await shot("st-panel"); console.log("PANEL", await panelText(".stencil-bridge-panel"));
  await page.keyboard.press("Escape"); await sleep(300);
  // right-click on the plate
  await sel([g]); await page.mouse.click(700, 720, { button: "right" }); await sleep(800); await shot("st-rightclick");
  const items = await page.locator('[role="menuitem"], .context-menu button').allInnerTexts().catch(() => []); console.log("MENU", items.filter((x) => /stencil/i.test(x)).join("|"), items.length);
  await page.keyboard.press("Escape"); await sleep(300);
  await page.keyboard.press("Control+k"); await sleep(600); await page.keyboard.type("stencil", { delay: 60 }); await sleep(800); await shot("st-ctrlk"); await page.keyboard.press("Escape"); await sleep(300);
}
if (step === "all" || step === "engraved") {
  await clear(); const g = await plate("BOOK", true); await sel([g]); await stencilBtn().click(); await sleep(1500); await shot("st-engraved"); console.log("ENGRAVED", await panelText(".stencil-bridge-panel"));
  await page.keyboard.press("Escape");
}
if (step === "all" || step === "narrow") {
  await clear(); const g = await plate(process.argv[3] || "BOOK", false, Number(process.argv[4] || 110)); await sel([g]); await stencilBtn().click(); await sleep(1200);
  const inp = page.locator(".stencil-bridge-panel label", { hasText: "Bridge width" }).locator("input").first();
  console.log("WIDTHINPUT", await inp.count());
  await inp.click({ clickCount: 3 }); await page.keyboard.type(process.argv[5] || "5"); await page.keyboard.press("Enter"); await sleep(1500);
  await shot("st-narrow"); console.log("NARROW", await panelText(".stencil-bridge-panel"));
  await page.keyboard.press("Escape");
}
if (step === "all" || step === "rerun") {
  await clear(); const g = await plate("BOOK"); await lay.call("layerling_stencil_bridges", { ids: [g] }); const g2 = await last();
  await sel([g2]); await stencilBtn().click(); await sleep(1500); await shot("st-rerun"); console.log("RERUN", await panelText(".stencil-bridge-panel"));
  await page.keyboard.press("Escape");
  const grp = (await objs()).at(-1); console.log("CHILDREN", JSON.stringify(grp.children?.map((c) => [c.id.slice(-8), c.name, c.kind])));
}
if (step === "all" || step === "export") {
  await clear(); const g = await plate("BOOK"); await sel([g]);
  const ex = page.locator('button[title^="Export"], button[aria-label^="Export"]').filter({ visible: true }).first(); console.log("EXPORTBTN", await ex.count());
  await page.keyboard.press("Control+e"); await sleep(1500); await shot("st-export");
  const dxf = page.locator(".export-format-slider [role=radio], .export-format-slider button", { hasText: /DXF/ }).first(); console.log("DXF", await dxf.count());
  if (await dxf.count()) { await dxf.click(); await sleep(800); await shot("st-export-dxf"); }
  await page.keyboard.press("Escape"); await sleep(300);
}
if (step === "all" || step === "patties") {
  await clear(); const id = await mk({ kind: "patties", color: "#2f80c0", settings: { mode: "stencil" } }); await sel([]);
  await lay.call("layerling_capture_image", { face: "top" }); await sleep(800); await shot("st-patties");
  const o = (await objs()).at(-1); console.log("PATTIES", JSON.stringify(o.dimensions), JSON.stringify(o.settings ?? {}).slice(0, 300));
}
if (step === "all" || step === "analysis") {
  await clear(); const C = "#e8873a";
  const a = await mk({ kind: "box", width: 8, depth: 20, height: 50, x: 0, color: C });
  const b = await mk({ kind: "box", width: 30, depth: 20, height: 8, x: 19, elevation: 42, color: C });
  const c = await mk({ kind: "box", width: 8, depth: 20, height: 16, x: 30, elevation: 42, color: C });
  await lay.call("layerling_group_objects", { ids: [a, b, c] }); const g = await last(); await sel([g]);
  const pa = page.locator('button[title^="Print analysis"], button[aria-label^="Print analysis"]').filter({ visible: true }).first(); console.log("PABTN", await pa.count());
  await pa.click(); await sleep(4000); await shot("pa-panel");
  const btns = await page.getByRole("button", { name: /Support rib/ }).allInnerTexts(); console.log("PA RIB BUTTONS", btns.length, btns.join("|"));
  const body = await page.locator("body").innerText(); const i = body.indexOf("Area without support"); console.log("PA", i >= 0 ? body.slice(i, i + 300).replace(/\s+/g, " ") : "no finding");
}
await browser.close(); lay.close();

