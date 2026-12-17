// Probe 2: printer options, footer element, fit test framing for the "Where's the fit test" Short.
import { Layerling, openEditor, sleep } from "./lib.mjs";
const OUT = "C:/Users/steve/AppData/Local/Temp/claude/231bb4ad4a36b687/1c97ff31-355f-4cfd-ba8d-438e2d5c4b2f/scratchpad/fitwhere";
const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: 1080, height: 1920, screen: { width: 3000, height: 3000 } });
const sel = page.locator(".workspace-select select").first();
await page.locator('button[aria-label="Workspace settings"]').click(); await sleep(700);
await page.getByRole("button", { name: "Workplane", exact: true }).click(); await sleep(600);
const printerSel = page.locator("select").filter({ has: page.locator('option:has-text("No printer")') }).first();
const opts = await printerSel.locator("option").allTextContents();
console.log("PRINTERS", opts.length, JSON.stringify(opts.filter((o) => /bambu|prusa|creality|P2S|A1/i.test(o)).slice(0, 30)));
console.log("FOOTER", await page.evaluate(() => { const e = [...document.querySelectorAll("*")].find((x) => x.children.length < 3 && /Update available/.test(x.textContent || "")); let p = e; const chain = []; for (let i = 0; i < 4 && p; i++) { chain.push(p.tagName + "." + (p.className || "").toString().replace(/\s+/g, ".")); p = p.parentElement; } return chain; }));
await page.locator('button[aria-label="Close"]').first().click().catch(() => page.keyboard.press("Escape")); await sleep(500);
await lay.call("layerling_printer_play", { makeFitTest: true, pinBase: true }); await sleep(800);
await lay.call("layerling_select_objects", { ids: [] });
const o = (await lay.call("layerling_list_objects")).objects; console.log("OBJS", JSON.stringify(o.map((x) => [x.name, x.position, x.dimensions])));
await page.evaluate(() => document.querySelector('button[aria-label="Top view"]')?.click()); await sleep(900);
await page.screenshot({ path: `${OUT}/q1-top.png` });
await browser.close(); lay.close(); process.exit(0);
