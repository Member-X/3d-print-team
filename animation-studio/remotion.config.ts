import { Config } from '@remotion/cli/config';
// three.js needs a real graphics backend in the headless browser ("angle" uses the graphics card through DirectX).
Config.setChromiumOpenGlRenderer('angle');
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
