import { Layerling, sleep } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const s = await lay.call("layerling_shape_settings", { kind: "box" });
console.log(JSON.stringify(s).slice(0, 3000));
const l = await lay.call("layerling_shape_settings", { kind: "latch" });
console.log(JSON.stringify(l).slice(0, 1500));
lay.close(); process.exit(0);
