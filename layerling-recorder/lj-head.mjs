// Footage for the January Layerling update video (Long 16:9). Built on sh-long.mjs.
// Usage (from layerling-recorder/): node lj-long.mjs [SCENE ...]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { Layerling, openEditor, startRecording, clickOn, clickAt, typeInto, pointAt, orbit, zoomAt, sleep } from "./lib.mjs";

const PROJ = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-updates-jan";
const OUT = path.join(PROJ, "footage");
const SHOTS = "C:/Users/steve/AppData/Local/Temp/claude/s/732482030742/scratchpad/lj";
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(SHOTS, { recursive: true });
const W = 1920, H = 1080;
const VB = "layerling-updates-jan-voiceover";
const sj = JSON.parse(fs.readFileSync(path.join(PROJ, VB + ".sections.json"), "utf8"));
const SLOT = {}; sj.sections.forEach(([n, s], i) => { SLOT[n] = (sj.sections[i + 1]?.[1] ?? sj.total) - s; });
const SEC0 = {}; sj.sections.forEach(([n, s]) => { SEC0[n] = s; });
const PAUSES = [];
const inner = (s0, t) => PAUSES.filter(([at]) => at > s0 + 0.01 && at <= s0 + t + 1e-6).reduce((a, [, p]) => a + p, 0);

const lay = new Layerling(); await lay.init();
const { browser, page } = await openEditor(lay, { width: W, height: H, screen: { width: 3000, height: 3000 } });
const objs = async () => (await lay.call("layerling_list_objects")).objects;
const last = async () => (await objs()).at(-1).id;
const upd = (a) => lay.call("layerling_update_object", a);
const fc = (fn, arg) => page.evaluate(fn, arg);
await page.addStyleTag({ content: `.transform-overlay{display:none!important}` });
await page.evaluate(() => setInterval(() => { for (const e of document.querySelectorAll("div,span,p,button")) { const t = (e.textContent || "").trim(); if (e.children.length < 4 && t.length < 90 && (/^MCP /.test(t) || /^Update available/.test(t) || /updated by MCP/.test(t))) { (e.closest("[role=status]") || e).style.visibility = "hidden"; } } }, 150));
const cursor = (on) => page.evaluate((on) => { const c = document.getElementById("fc-cursor"); if (c) c.style.display = on ? "" : "none"; }, on);
const select = async (ids) => { await lay.call("layerling_select_objects", { ids }); await sleep(400); };

// ---------- ui ----------
const ribbon = (name) => page.locator(`button[title^="${name}"], button[aria-label^="${name}"]`).filter({ visible: true }).first();
const HP = ".shell-panel:not(.lid-panel)", LP = ".lid-panel";
const tid = (t) => page.locator(`[data-testid="${t}"]`).filter({ visible: true }).first();
const hbtn = (re) => page.locator(`${HP} button`).filter({ hasText: re }).filter({ visible: true }).first();
const lbtn = (re) => page.locator(`${LP} button`).filter({ hasText: re }).filter({ visible: true }).first();
const llabel = (re) => page.locator(`${LP} label`).filter({ hasText: re }).filter({ visible: true }).first();
const hfield = (re) => page.locator(`${HP} label`).filter({ hasText: re }).filter({ visible: true }).locator("input[type=text], input:not([type])").first();
const lfield = (re) => page.locator(`${LP} label`).filter({ hasText: re }).filter({ visible: true }).locator("input[type=text], input:not([type])").first();
const insp = () => page.locator("aside.shape-inspector").filter({ visible: true }).first();
const ifield = (re) => insp().locator("label").filter({ hasText: re }).locator("input[type=text], input:not([type])").first();
const ilabel = (re) => insp().locator("label").filter({ hasText: re }).first();
async function press(loc, label, after = 500) { await loc.waitFor({ state: "visible", timeout: 2500 }).catch((e) => console.log(`  MISS ${label}: ${e.message.split("\n")[0]}`)); if (await loc.isVisible().catch(() => false)) await clickOn(page, loc, { label, after, hold: label ? 450 : 200 }); }
async function point(loc, label, hold = 1100) { if (!(await loc.isVisible().catch(() => false))) return console.log(`  MISS ${label}`); await loc.scrollIntoViewIfNeeded().catch(() => {}); await pointAt(page, loc, { label, hold }).catch((e) => console.log(`  MISS ${label}: ${e.message.split("\n")[0]}`)); }
async function field(loc, value, label, after = 400) { if (!(await loc.isVisible().catch(() => false))) return console.log(`  MISS ${label}`); await typeInto(page, loc, String(value), { label, after: Math.min(after, 400), delay: 50, hold: 250 }); }
async function quiet(loc, value) { await loc.scrollIntoViewIfNeeded(); await loc.click({ clickCount: 3 }); await page.keyboard.press("Control+A"); await page.keyboard.type(String(value)); await page.keyboard.press("Enter"); await sleep(250); }
async function closePanels() { for (const n of ["Close lid", "Cancel hollowing", "Cancel split"]) { const b = page.getByRole("button", { name: n }).filter({ visible: true }); if (await b.count()) await b.first().click().catch(() => {}); } await sleep(300); }
const pw = async (ms) => { rec?.pause(); await sleep(ms); rec?.resume(); };
// ---------- recording + narration sync ----------
let rec = null, t0 = 0, cur = "", marks = [], after = 0;
const clk = () => (Date.now() - t0) / 1000 - (rec?.pausedSeconds?.() ?? 0);
const fsafe = (n) => n.replace(/[^A-Za-z0-9 ,.-]+/g, "_");
async function start(name) {
  cur = name; marks = []; after = 0; rec = await startRecording(page, path.join(OUT, "frames", fsafe(name))); t0 = Date.now();
  let depth = 0; const p0 = rec.pause.bind(rec), r0 = rec.resume.bind(rec);
  rec.pause = () => { if (depth++ === 0) p0(); }; rec.resume = () => { if (depth > 0 && --depth === 0) r0(); };
  await sleep(300);
}
async function finish(target = SLOT[cur] + inner(SEC0[cur], SLOT[cur] - 0.05)) {
  await fc(() => { window.__fc?.ring(null); window.__fc?.label(null); });
  let dir = 1;
  while (clk() < target + 0.3) {
    const left = target + 0.3 - clk();
    if (left > 1.2) { const ms = Math.min(3500, left * 1000); await orbit(page, { from: { x: W * 0.35, y: H * 0.9 }, dx: dir * W * 0.03 * (ms / 3500), ms }); dir = -dir; }
    else await sleep(Math.max(50, left * 1000));
  }
  const out = path.join(OUT, `${fsafe(cur)}.mp4`); const info = await rec.stop(out, { tail: 0.4 });
  fs.writeFileSync(path.join(OUT, `${fsafe(cur)}.marks.json`), JSON.stringify({ slot: target, marks }, null, 1));
  fs.rmSync(path.join(OUT, "frames", fsafe(cur)), { recursive: true, force: true });
  console.log(`CLIP ${cur.padEnd(28)} ${info.seconds.toFixed(1)}s  (slot ${target.toFixed(1)}s)`);
}
const SRT = fs.readFileSync(path.join(PROJ, VB + ".srt"), "utf8").trim().split(/\r?\n\r?\n/).map((b) => {
  const L = b.split(/\r?\n/); const g = L[1].match(/(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)/).slice(1).map(Number);
  return { s: g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000, e: g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000, text: L.slice(2).join(" ") };
});
async function say(phrase, lead = 0.3) {
  const s0 = SEC0[cur], end = s0 + SLOT[cur]; const low = phrase.toLowerCase(); let hit = null;
  for (const c of SRT) {
    if (c.e < s0 + after - 0.05 || c.s > end) continue;
    const i = c.text.toLowerCase().indexOf(low); if (i < 0) continue;
    const t = c.s + (c.e - c.s) * (i / Math.max(1, c.text.length)) - s0; if (t + 0.05 < after) continue; hit = t; break;
  }
  if (hit == null) { console.log(`  no phrase "${phrase}" in ${cur}`); return; }
  after = hit; const target = Math.max(0, hit - lead); const wait = target + inner(s0, target); const now = clk();
  if (wait > now) await sleep((wait - now) * 1000); else if (now - wait > 0.4) console.log(`  LATE "${phrase}" by ${(now - wait).toFixed(1)}s`);
  marks.push({ phrase, target: +target.toFixed(2), actual: +(clk()).toFixed(2) });
}
const lab = (t, x = W * 0.3, y = H * 0.86) => fc(([t, x, y]) => t ? window.__fc?.label(t, { x, y, width: 0, height: 0 }) : window.__fc?.label(null), [t, x, y]);
const cap = async (t, ms = 1800) => { await lab(t); await sleep(ms); await lab(null); };

// ---------- camera ----------
async function frameObj({ fill = 0.55, ms = 1500, region = [80, 1500] } = {}) {
  const [RX0, RX1] = region, RY0 = 140, RY1 = H - 70; const cx = (RX0 + RX1) / 2, cy = (RY0 + RY1) / 2;
  const boxOf = async () => { const f = path.join(SHOTS, "_frame.png"); await page.screenshot({ path: f }); return JSON.parse(execFileSync("python", ["objbox.py", f, RX0, RY0, RX1, RY1].map(String)).toString().trim() || "null"); };
  const touches = (b) => b[0] <= RX0 + 6 || b[1] <= RY0 + 6 || b[2] >= RX1 - 6 || b[3] >= RY1 - 6;
  const pan = async (ax, ay, bx, by, steps) => { await page.mouse.move(ax, ay); await page.mouse.down({ button: "middle" }); await page.mouse.move(bx, by, { steps }); await page.mouse.up({ button: "middle" }); await sleep(200); };
  let b = await boxOf();
  for (let k = 0; k < 8 && b && touches(b); k++) { await zoomAt(page, cx, cy, { ticks: -6, ms: 350, cursor: false }); await sleep(100); b = await boxOf(); }
  if (!b) return console.log("  frameObj: no model");
  { const bx = (b[0] + b[2]) / 2, by = (b[1] + b[3]) / 2; if (Math.hypot(bx - cx, by - cy) > 12) { await pan(bx, by, cx, cy, Math.round(ms / 25)); b = await boxOf(); } }
  if (!b) return;
  const size = (q) => Math.max((q[2] - q[0]) / (RX1 - RX0), (q[3] - q[1]) / (RY1 - RY0));
  for (let round = 0; round < 5; round++) {
    const s0 = size(b); if (Math.abs(Math.log(s0 / fill)) < 0.08) break;
    const dir = s0 > fill ? -1 : 1;
    await zoomAt(page, cx, cy, { ticks: dir * 2, ms: 80, cursor: false }); await sleep(150); const b2 = await boxOf(); if (!b2) return;
    const per = Math.log(size(b2) / s0) / 2; if (!isFinite(per) || Math.abs(per) < 0.003) break;
    const n = Math.round(Math.log(fill / size(b2)) / per);
    if (n > 0) await zoomAt(page, cx, cy, { ticks: dir * Math.min(n, 60), ms: round === 0 ? ms : 250, cursor: false });
    await sleep(200); b = await boxOf(); if (!b) return;
    const mx = (b[0] + b[2]) / 2, my = (b[1] + b[3]) / 2;
    if (Math.hypot(mx - cx, my - cy) > 20) { await pan(mx, my, cx, cy, 8); b = await boxOf(); if (!b) return; }
  }
  await sleep(250);
}
const NARROW = [80, 1500], WIDE = [80, W - 80];
const TILT = Number(process.env.TILT ?? 120);
async function view(face = "front-right-top", fill = 0.55, region = NARROW, ms = 300) { await lay.call("layerling_capture_image", { face }); await sleep(500); await frameObj({ fill, ms, region }); }
async function reframe(fill = 0.6, region = NARROW) { rec?.pause(); await frameObj({ fill, ms: 200, region }); rec?.resume(); }
async function turnTo(face, fill = 0.6, region = NARROW) { rec?.pause(); await view(face, fill, region); rec?.resume(); }
async function tiltUp(ms = 1300) { await orbit(page, { from: { x: W * 0.35, y: H * 0.85 }, dx: 0, dy: TILT, ms }); }
