import { Config } from '@remotion/cli/config';
// three.js needs a real graphics backend in the headless browser ("angle" uses the graphics card through DirectX).
Config.setChromiumOpenGlRenderer('angle');
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
// Render temp files (bundle copy, frames) go to F: (NVMe) instead of C:\...\Temp. Without F:, the normal Temp is used.
try {
  require('fs').mkdirSync('F:\\RenderTemp', { recursive: true });
  process.env.TEMP = process.env.TMP = 'F:\\RenderTemp';
} catch {}
