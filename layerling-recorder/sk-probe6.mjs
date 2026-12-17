import { Layerling, openEditor, sleep } from "./lib.mjs";
const SH = "C:/Users/steve/.claude/jobs/1c97ff31/tmp/skp";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1920, height: 1080 });
const btn = (name) => page.getByRole("button", { name, exact: true }).filter({ visible: true }).first();
try {
  const o = (await lay.call("layerling_list_objects")).objects; if (o.length) await lay.call("layerling_delete_objects", { ids: o.map((x) => x.id) });
  await page.getByRole("tab", { name: "Sketch", exact: true }).filter({ visible: true }).first().click(); await sleep(1000); await btn("Extrude sketch").click(); await sleep(1500);
  console.log(JSON.stringify(await page.evaluate(() => { const e = document.elementFromPoint(955, 145); const out = []; let n = e; for (let i = 0; i < 4 && n; i++) { out.push([n.tagName, n.getAttribute("role"), n.getAttribute("aria-label"), n.className.toString().slice(0, 50), (n.innerText || "").slice(0, 30)]); n = n.parentElement; } return out; })));
  await page.mouse.click(955, 145); await sleep(800); await page.screenshot({ path: `${SH}/40-badge.png` });
  console.log(JSON.stringify(await page.evaluate(() => [...document.querySelectorAll("[role=menuitem],[role=option],li,button")].filter((b) => b.offsetParent !== null && /revolve|extrude|sweep/i.test(b.innerText || "")).map((b) => { const r = b.getBoundingClientRect(); return [b.tagName, b.getAttribute("role"), b.innerText.trim().slice(0, 30), Math.round(r.x), Math.round(r.y)]; }))));
} catch (e) { console.error(e); }
await browser.close(); lay.close(); process.exit(0);
