// Dump MCP schemas the shaped-boxes video needs.
import { Layerling } from "./lib.mjs";
const lay = new Layerling(); await lay.init();
const list = (await lay.rpc("tools/list", {})).result.tools;
for (const t of list) {
  if (!/create_shape|make_lid|hollow_object|shape_settings|split_objects|group_objects/.test(t.name)) continue;
  console.log("=====", t.name);
  console.log(JSON.stringify(t.inputSchema ?? t.input_schema, null, 0));
}
lay.close();
