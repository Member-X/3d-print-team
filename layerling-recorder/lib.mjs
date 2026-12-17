// Layerling recorder kit: fake cursor + highlight ring + labels, frame-accurate recording
// (Chrome DevTools screencast -> ffmpeg), and a client for Layerling's MCP bridge.
import { createRequire } from "node:module";
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const require = createRequire("H:/ClaudeStuff/3d-print-team/growkaz-stickman-studio/package.json");
const { chromium } = require("playwright");

export const LAYERLING_URL = "http://127.0.0.1:3000";
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- MCP bridge client (one long-lived server process) ----------
export class Layerling {
  constructor() {
    this.proc = spawn("node", ["C:\\Users\\steve\\layerling\\scripts\\layerling-mcp-server.mjs"], {
      stdio: ["pipe", "pipe", "inherit"],
      env: { ...process.env, LAYERLING_MCP_OPEN_EDITOR: "0" },
    });
    this.buf = ""; this.waiting = new Map(); this.id = 1; this.editor = {};
    this.proc.stdout.on("data", (d) => {
      this.buf += d; let i;
      while ((i = this.buf.indexOf("\n")) >= 0) {
        const line = this.buf.slice(0, i).trim(); this.buf = this.buf.slice(i + 1);
        if (!line) continue; const m = JSON.parse(line); this.waiting.get(m.id)?.(m); this.waiting.delete(m.id);
      }
    });
  }
  rpc(method, params) {
    const id = this.id++;
    return new Promise((r) => { this.waiting.set(id, r); this.proc.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n"); });
  }
  async init() {
    await this.rpc("initialize", { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "recorder", version: "1" } });
    this.proc.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  }
  async call(name, args = {}) {
    const res = await this.rpc("tools/call", { name, arguments: { ...this.editor, ...args } });
    const text = res.result?.content?.map((c) => c.text).join("\n") ?? "";
    if (res.error || res.result?.isError) throw new Error(`${name}: ${text || JSON.stringify(res.error)}`);
    try { return JSON.parse(text); } catch { return text; }
  }
  async editors() { return (await this.call("layerling_list_editors")).editors || []; }
  close() { this.proc.kill(); }
}

// ---------- browser + recording ----------
/** Demo default (user, 2026-12-06): a 256 x 256 mm workplane, the size of a common printer bed. */
export const DEMO_WORKSPACE = { width: 256, depth: 256, sizePreset: "256 x 256 mm" };
/**
 * Videos must show the current layerling.com (user, 2026-12-13). Refuses to record when the local copy is behind
 * origin/main; run update-layerling.ps1 first. LAYERLING_ALLOW_STALE=1 skips the check (e.g. offline).
 */
export function assertLayerlingCurrent() {
  if (process.env.LAYERLING_ALLOW_STALE === "1") return;
  const git = (...a) => execFileSync("git", ["-C", "C:/Users/steve/layerling", ...a], { encoding: "utf8" }).trim();
  try { git("fetch", "--quiet", "--tags", "origin"); } catch { console.log("WARN could not reach GitHub to check the Layerling version"); return; }
  const behind = Number(git("rev-list", "--count", "HEAD..origin/main"));
  if (behind > 0) throw new Error(`Local Layerling is ${behind} commits behind layerling.com: run layerling-recorder/update-layerling.ps1 first`);
  console.log(`LAYERLING ${git("describe", "--tags", "HEAD")} (current)`);
}

export async function openEditor(lay, { width, height, workspace = DEMO_WORKSPACE, scale = 1, screen = null }) {
  assertLayerlingCurrent();
  const before = new Set((await lay.editors()).map((e) => e.editorId));
  const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=default", "--enable-gpu"] });
  // scale > 1 = bigger UI for phone-sized Shorts (viewport in CSS px; screenshots/screencast come out width*scale wide).
  // screen larger than the viewport = a normal window, so Layerling does not switch to focus mode (lib/focusMode.ts).
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, ...(screen ? { screen } : {}) });
  if (workspace) await context.addInitScript((ws) => { try { localStorage.setItem("layerling.workspaceDefault.global", JSON.stringify({ workspace: ws })); } catch {} }, workspace);
  const page = await context.newPage();
  await page.goto(`${LAYERLING_URL}/?editor=1`);
  // match the editor by the project in OUR page's URL: after a server restart the user's own tabs re-register too,
  // so "new since before" alone can pick one of theirs (2026-12-16)
  let mine;
  for (let i = 0; i < 60 && !mine; i++) {
    await sleep(500);
    const proj = new URL(page.url()).searchParams.get("project");
    const fresh = (await lay.editors()).filter((e) => !before.has(e.editorId));
    mine = proj ? fresh.find((e) => e.projectId === proj) : null;
  }
  if (!mine) throw new Error("new editor never registered with the bridge");
  lay.editor = { editorId: mine.editorId };
  await page.waitForTimeout(1500);
  await installOverlay(page);
  return { browser, page };
}

export async function startRecording(page, framesDir, { maxWidth, maxHeight } = {}) {
  fs.rmSync(framesDir, { recursive: true, force: true }); fs.mkdirSync(framesDir, { recursive: true });
  const cdp = await page.context().newCDPSession(page);
  const frames = []; let stopped = false, paused = false, pausedAt = 0, shift = 0, lastRaw = 0, stopAt = Infinity;
  // Keep or drop a frame by when it was CAPTURED (metadata.timestamp, epoch seconds), not when it arrived: while the
  // page is busy (a lid being computed inside a cut) frames arrive late, and judging them on arrival let paused-time
  // frames in and drifted the picture ~2 s behind the voice (2026-12-17).
  const windows = [];                                   // [start, end] of each pause, epoch seconds
  const inPause = (t) => (paused && t >= pausedAt) || windows.some(([a, b]) => t >= a && t <= b);
  const shiftAt = (t) => windows.reduce((s, [a, b]) => s + (b <= t ? b - a : 0), 0);
  cdp.on("Page.screencastFrame", (f) => {
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
    const raw = f.metadata.timestamp;
    if (stopped || raw > stopAt || inPause(raw) || raw <= lastRaw) return;
    lastRaw = raw;
    const file = path.join(framesDir, `f${String(frames.length).padStart(6, "0")}.jpg`);
    fs.writeFileSync(file, Buffer.from(f.data, "base64"));
    frames.push({ file, t: raw - shiftAt(raw) });
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, everyNthFrame: 1, ...(maxWidth ? { maxWidth, maxHeight } : {}) });
  return {
    /** Pause: nothing is recorded until resume(), and the gap is cut out (a hard cut). pausedSeconds() lets callers fix their clocks. */
    pause() { if (!paused) { paused = true; pausedAt = Date.now() / 1000; } },
    resume() { if (paused) { const end = Date.now() / 1000; shift += end - pausedAt; windows.push([pausedAt, end]); paused = false; } },
    pausedSeconds() { return shift + (paused ? Date.now() / 1000 - pausedAt : 0); },
    async stop(outMp4, { tail = 1.5 } = {}) {
      stopAt = Date.now() / 1000;
      await new Promise((r) => setTimeout(r, 400));    // let late frames captured before stop() arrive
      stopped = true;
      await cdp.send("Page.stopScreencast");
      const lines = ["ffconcat version 1.0"];
      frames.forEach((fr, i) => {
        const next = frames[i + 1]?.t ?? fr.t + tail;
        lines.push(`file '${fr.file.replace(/\\/g, "/")}'`, `duration ${Math.max(0.001, next - fr.t).toFixed(4)}`);
      });
      lines.push(`file '${frames.at(-1).file.replace(/\\/g, "/")}'`);
      const list = path.join(framesDir, "list.ffconcat");
      fs.writeFileSync(list, lines.join("\n"));
      execFileSync("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list,
        "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-movflags", "+faststart", outMp4]);
      return { frames: frames.length, seconds: frames.at(-1).t - frames[0].t + tail };
    },
  };
}

// ---------- fake cursor / highlight overlay ----------
async function installOverlay(page) {
  await page.evaluate(() => {
    const css = document.createElement("style");
    css.id = "fc-style";
    css.textContent = `
      nextjs-portal{display:none!important}
      body.fc-quiet .editor-status{opacity:0!important}
      #fc-cursor{position:fixed;left:0;top:0;width:46px;height:46px;z-index:2147483647;pointer-events:none;
        filter:drop-shadow(0 4px 5px rgba(0,0,0,.45));transition:transform .08s}
      #fc-cursor.down{transform:scale(.82)}
      .fc-ripple{position:fixed;z-index:2147483646;pointer-events:none;border-radius:50%;border:5px solid #ff7a00;
        width:24px;height:24px;margin:-12px 0 0 -12px;animation:fcr .65s ease-out forwards}
      @keyframes fcr{to{transform:scale(4.2);opacity:0}}
      #fc-ring{position:fixed;z-index:2147483645;pointer-events:none;border:4px solid #ff7a00;border-radius:10px;opacity:0;
        box-shadow:0 0 0 4px rgba(255,122,0,.25),0 0 24px 6px rgba(255,122,0,.55);
        transition:opacity .25s,left .3s,top .3s,width .3s,height .3s;animation:fcp 1.1s ease-in-out infinite}
      @keyframes fcp{50%{box-shadow:0 0 0 8px rgba(255,122,0,.15),0 0 34px 12px rgba(255,122,0,.4)}}
      #fc-label{position:fixed;z-index:2147483647;pointer-events:none;background:#111827;color:#fff;
        font:700 26px/1.2 "Segoe UI",system-ui,sans-serif;padding:12px 20px;border-radius:12px;opacity:0;white-space:nowrap;
        box-shadow:0 8px 22px rgba(0,0,0,.35);border-left:6px solid #ff7a00;transition:opacity .25s}`;
    document.head.appendChild(css);
    const cur = document.createElement("div");
    cur.id = "fc-cursor";
    cur.innerHTML = `<svg viewBox="0 0 24 24" width="46" height="46"><path d="M3 2 L3 19.5 L7.6 15.4 L10.6 22 L13.6 20.7 L10.7 14.2 L17 14.2 Z"
      fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
    const ring = document.createElement("div"); ring.id = "fc-ring";
    const label = document.createElement("div"); label.id = "fc-label";
    document.body.append(ring, label, cur);
    const st = { x: innerWidth * 0.5, y: innerHeight * 0.6 };
    const place = () => { cur.style.left = st.x - 7 + "px"; cur.style.top = st.y - 4 + "px"; };
    place();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    window.__fc = {
      pos: () => ({ ...st }),
      set(x, y) { st.x = x; st.y = y; place(); },
      move(x, y, ms) {
        const sx = st.x, sy = st.y, t0 = performance.now();
        // slight arc so the path looks hand-made
        const bend = Math.min(80, Math.hypot(x - sx, y - sy) * 0.12);
        return new Promise((done) => {
          const step = (now) => {
            const t = Math.min(1, (now - t0) / ms), e = ease(t);
            st.x = sx + (x - sx) * e; st.y = sy + (y - sy) * e - Math.sin(Math.PI * e) * bend; place();
            t < 1 ? requestAnimationFrame(step) : done();
          };
          requestAnimationFrame(step);
        });
      },
      press(down) { cur.classList.toggle("down", down); },
      ripple(x, y) { const r = document.createElement("div"); r.className = "fc-ripple"; r.style.left = x + "px"; r.style.top = y + "px"; document.body.appendChild(r); setTimeout(() => r.remove(), 700); },
      ring(b) {
        if (!b) { ring.style.opacity = 0; return; }
        const p = 6; Object.assign(ring.style, { left: b.x - p + "px", top: b.y - p + "px", width: b.width + 2 * p + "px", height: b.height + 2 * p + "px", opacity: 1 });
      },
      label(text, b) {
        if (!text) { label.style.opacity = 0; return; }
        label.textContent = text; label.style.opacity = 1;
        const w = label.offsetWidth, h = label.offsetHeight, gap = 22;
        let x, y;
        if (b.y < 90) { x = b.x + b.width / 2 - w / 2; y = b.y + b.height + gap + 8; }       // ribbon: below
        else if (b.x > innerWidth * 0.6) { x = b.x - w - gap - 10; y = b.y + b.height / 2 - h / 2; } // side panel: left
        else { x = b.x + b.width + gap; y = b.y + b.height / 2 - h / 2; }
        label.style.left = Math.max(12, Math.min(innerWidth - w - 12, x)) + "px";
        label.style.top = Math.max(12, Math.min(innerHeight - h - 12, y)) + "px";
      },
      quiet(on) { document.body.classList.toggle("fc-quiet", on); },
    };
  });
}

// ---------- high-level actions ----------
async function glideTo(page, x, y) {
  const p = await page.evaluate(() => window.__fc.pos());
  const ms = Math.round(Math.min(1100, Math.max(450, Math.hypot(x - p.x, y - p.y) * 0.9)));
  await page.evaluate(([x, y, ms]) => window.__fc.move(x, y, ms), [x, y, ms]);
  await page.mouse.move(x, y);
}

/** Glide to an element, ring it, show a label, then really click it. */
async function reachable(page, locator) {
  let b = await locator.boundingBox();
  const vh = page.viewportSize().height;
  if (b && (b.y + b.height > vh - 130 || b.y < 60) && b.x > page.viewportSize().width * 0.6) { // in a side panel, under its pinned footer: scroll it to the middle
    await locator.evaluate((e) => e.scrollIntoView({ block: "center" })); await page.waitForTimeout(350); b = await locator.boundingBox();
  }
  return b;
}
export async function clickOn(page, locator, { label, hold = 700, after = 600, keepRing = false, clicks = 1 } = {}) {
  await locator.waitFor({ state: "visible" });
  const b = await reachable(page, locator);
  const x = b.x + b.width / 2, y = b.y + b.height / 2;
  await page.evaluate((b) => window.__fc.ring(b), b);
  await glideTo(page, x, y);
  if (label) await page.evaluate(([t, b]) => window.__fc.label(t, b), [label, b]);
  await page.waitForTimeout(hold);
  await page.evaluate(([x, y]) => { window.__fc.press(true); window.__fc.ripple(x, y); }, [x, y]);
  await page.mouse.click(x, y, { clickCount: clicks });
  await page.waitForTimeout(120);
  await page.evaluate(() => window.__fc.press(false));
  await page.waitForTimeout(after);
  if (!keepRing) await page.evaluate(() => { window.__fc.ring(null); window.__fc.label(null); });
}

/** Glide to a screen point and click it (no ring). */
export async function clickAt(page, x, y, { after = 500, label, hold = 250, labelDy = 0 } = {}) {
  await glideTo(page, x, y);
  if (label) await page.evaluate(([t, x, y, labelDy]) => window.__fc.label(t, { x: x + (labelDy ? -10 : 20), y: y + labelDy, width: 0, height: 0 }), [label, x, y, labelDy]);
  await page.waitForTimeout(hold);
  await page.evaluate(([x, y]) => { window.__fc.press(true); window.__fc.ripple(x, y); }, [x, y]);
  await page.mouse.click(x, y);
  await page.waitForTimeout(120);
  await page.evaluate(() => window.__fc.press(false));
  await page.waitForTimeout(after);
  if (label) await page.evaluate(() => window.__fc.label(null));
}

/** Click a number field, select it, and type a value visibly. */
export async function typeInto(page, locator, value, { label, after = 700, hold = 500, delay = 160 } = {}) {
  await clickOn(page, locator, { label, hold, after: 150, keepRing: true, clicks: 3 });
  await page.keyboard.press("Control+A");
  await page.keyboard.type(String(value), { delay });
  await page.waitForTimeout(Math.min(250, delay + 60));
  await page.keyboard.press("Enter");
  await page.waitForTimeout(after);
  await page.evaluate(() => { window.__fc.ring(null); window.__fc.label(null); });
}

/** Ring + label an element without clicking (to point something out). */
export async function pointAt(page, locator, { label, hold = 1400 } = {}) {
  const b = await reachable(page, locator);
  await page.evaluate((b) => window.__fc.ring(b), b);
  await glideTo(page, b.x + b.width / 2, b.y + b.height / 2);
  if (label) await page.evaluate(([t, b]) => window.__fc.label(t, b), [label, b]);
  await page.waitForTimeout(hold);
  await page.evaluate(() => { window.__fc.ring(null); window.__fc.label(null); });
}

/** Right-drag to orbit the camera, with the fake cursor following. */
export async function orbit(page, { from, dx, dy = 0, ms = 2500 }) {
  await glideTo(page, from.x, from.y);
  await page.waitForTimeout(200);
  await page.mouse.down({ button: "right" });
  const steps = Math.round(ms / 33);
  for (let i = 1; i <= steps; i++) {
    const t = i / steps, e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const x = from.x + dx * e, y = from.y + dy * e;
    await page.evaluate(([x, y]) => window.__fc.set(x, y), [x, y]);
    await page.mouse.move(x, y);
    await page.waitForTimeout(16);
  }
  await page.mouse.up({ button: "right" });
}

/** Show just a label in a fixed spot (e.g. a caption), no ring. */
export async function caption(page, text, { x, y, hold = 1500 } = {}) {
  await page.evaluate(([t, x, y]) => window.__fc.label(t, { x, y, width: 0, height: 0 }), [text, x, y]);
  await page.waitForTimeout(hold);
  await page.evaluate(() => window.__fc.label(null));
}

/** Smooth mouse-wheel zoom toward a screen point (Layerling zooms toward the cursor). ticks > 0 zooms in. */
export async function zoomAt(page, x, y, { ticks = 30, delta = 60, ms = 2000, cursor = true } = {}) {
  if (cursor) await glideTo(page, x, y); else await page.mouse.move(x, y);
  await page.waitForTimeout(150);
  const n = Math.abs(ticks), wait = Math.max(10, ms / n);
  for (let i = 0; i < n; i++) { await page.mouse.wheel(0, ticks > 0 ? -delta : delta); await page.waitForTimeout(wait); }
}
