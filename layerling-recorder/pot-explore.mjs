// Explore the Vase UI for the plant pot video: screenshots of the library, the inspector sections and accessories.
import fs from "node:fs";
import { Layerling, openEditor, sleep } from "./lib.mjs";
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/951bef6d-5aa4-4da4-a290-2612e73d8792/scratchpad/pot-explore";
fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H });
const shot = (n) => page.screenshot({ path: `${SHOTS}/${n}.png` });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
try {
  const o = await objs(); if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await sleep(500); await shot("01-empty");
  await page.mouse.click(297, 47); await sleep(1200); await shot("01b-library");
  const v = page.getByRole("button", { name: /^Vase/ }).filter({ visible: true });
  console.log("vase buttons", await v.count());
  const any = page.getByText("Vase", { exact: true }).filter({ visible: true });
  console.log("vase text", await any.count());
  if (await v.count()) { await v.first().click(); await sleep(1500); }
  else if (await any.count()) { await any.first().click(); await sleep(1500); }
  await page.mouse.click(960, 640); await sleep(3000);
  await shot("02-after-click");
  let ob = await objs(); console.log("objects", ob.map((x) => `${x.id} ${x.name} ${x.kind ?? ""}`));
  if (ob.length) {
    await lay.call("layerling_select_objects", { ids: [ob[0].id] }); await sleep(800);
    await shot("03-selected");
    const insp = page.locator("aside.shape-inspector").filter({ visible: true }).first();
    console.log("inspector", await insp.count());
    const txt = await insp.innerText().catch(() => "");
    fs.writeFileSync(`${SHOTS}/inspector.txt`, txt);
    const heads = await insp.locator("button, summary, h3, h4, .inspector-section-title").allInnerTexts().catch(() => []);
    fs.writeFileSync(`${SHOTS}/heads.txt`, heads.join("\n"));
    await lay.call("layerling_update_object", { id: ob[0].id, width: 100, depth: 100, height: 90, vase: { profile: "trichter", body: "hohl", wall: 2, bottom: 2.4, drainHoles: 5, drainDiameter: 6, floorSlope: 3, saucerMode: "schale" } });
    await sleep(2500);
    for (const t of ["Bottom and wall", "Accessories", "Print"]) {
      const h = insp.getByText(t, { exact: true }).first();
      await h.scrollIntoViewIfNeeded(); await h.click(); await sleep(900);
    }
    fs.writeFileSync(`${SHOTS}/inspector2.txt`, await insp.innerText());
    const sel = await insp.locator("select").evaluateAll((els) => els.map((e) => (e.closest("label,div")?.innerText || "").split(String.fromCharCode(10))[0] + " = " + e.value));
    fs.writeFileSync(`${SHOTS}/selects.txt`, sel.join(String.fromCharCode(10)));
    for (const t of ["Bottom and wall", "Accessories", "Print"]) { const h = insp.getByText(t, { exact: true }).first(); await h.scrollIntoViewIfNeeded(); await sleep(400); await shot("sec-" + t.replace(/ /g, "_")); }
    const box = await insp.boundingBox(); console.log("insp box", box);
    const sh = await insp.evaluate((el) => [el.scrollHeight, el.clientHeight]); console.log("scroll", sh);
  }
} catch (e) { console.error(e); await shot("error"); }
await browser.close(); lay.close();
