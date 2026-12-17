// node stills.mjs <CompositionId> <outDir> <sec> [sec ...]  - bundle once, render several stills (half size)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const [id, out, ...secs] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const comp = await selectComposition({ serveUrl, id, inputProps: { withAudio: false } });
for (const s of secs) {
  const frame = Math.min(comp.durationInFrames - 1, Math.round(parseFloat(s) * comp.fps));
  await renderStill({ composition: comp, serveUrl, output: path.join(out, `s${String(s).padStart(5, '0')}.jpg`), frame, imageFormat: 'jpeg', scale: 0.5, inputProps: { withAudio: false }, timeoutInMilliseconds: 120000 });
  console.log('still', s);
}
