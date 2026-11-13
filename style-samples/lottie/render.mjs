// node render.mjs [--check 45,150,230,330,450,560]  -> stills only; no args -> all 624 frames + MP4 with voiceover
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath, pathToFileURL } from 'url';
const require = createRequire('H:/ClaudeStuff/3d-print-team/growkaz-stickman-studio/package.json');
const { chromium } = require('playwright');
const dir = path.dirname(fileURLToPath(import.meta.url));
const ci = process.argv.indexOf('--check'); const check = ci > 0 ? process.argv[ci + 1].split(',').map(Number) : null;
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
await page.goto(pathToFileURL(path.join(dir, 'index.html')).href);
await page.waitForFunction(() => window.READY);
const out = path.join(dir, check ? 'check' : 'frames'); fs.mkdirSync(out, { recursive: true }); for (const f of fs.readdirSync(out)) fs.rmSync(path.join(out, f));
const list = check || [...Array(624).keys()];
const t0 = Date.now();
for (const f of list) {
  await page.evaluate((f) => window.setFrame(f), f);
  await page.screenshot({ path: path.join(out, (check ? 'c_' + f : String(f).padStart(4, '0')) + '.png') });
}
await browser.close();
console.log(list.length, 'frames in', ((Date.now() - t0) / 1000).toFixed(1), 's');
if (!check) {
  const wav = 'H:/ClaudeStuff/3d-print-team/video-scripts/food-safe-filaments/food-safe-filaments-voiceover.wav';
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', '30', '-i', path.join(out, '%04d.png'), '-ss', '111.2', '-t', '20.8', '-i', wav,
    '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-shortest', path.join(dir, 'Lottie_Icons_Sample.mp4')], { stdio: 'inherit' });
  console.log('MP4 done');
}
