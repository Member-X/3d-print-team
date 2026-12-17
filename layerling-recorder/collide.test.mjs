// node collide.test.mjs — checks collide.mjs against the stacking-box moves (old bad paths must flag, fixed paths must not).
import { checkMove } from "./collide.mjs";
const AX = -63, BX = 63;
const A = { id: "A", name: "Box A", position: { x: AX, z: 0, elevation: 0 }, dimensions: { width: 120, depth: 91.6, height: 45 } };
const B = (x, e) => ({ id: "B", name: "Box B", position: { x, z: 0, elevation: e }, dimensions: { width: 120, depth: 91.6, height: 30 } });
const lid = (x, z, e) => ({ id: "L", name: "Box B lid", position: { x, z, elevation: e }, dimensions: { width: 120, depth: 91.6, height: 15.9 } });
let fails = 0;
const t = (name, objs, id, d, expectHit) => {
  const hits = checkMove(objs, id, d); const ok = (hits.length > 0) === expectHit; if (!ok) fails++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}: ${hits.length ? hits.map((h) => `${h.otherName} ${h.depth} mm`).join(", ") : "clear"}`);
};
// stack them up
t("old: B slides sideways into A", [A, B(BX, 0)], "B", { x: AX - BX }, true);
t("new: B lifts 60", [A, B(BX, 0)], "B", { e: 60 }, false);
t("new: B carried over at 60", [A, B(BX, 60)], "B", { x: AX - BX }, false);
t("new: B drops to 41 (foot nests 4 mm)", [A, B(AX, 60)], "B", { e: -19 }, false);
// lid
t("old: lid slides sideways through stack", [A, B(AX, 41), lid(67, 0, 0)], "L", { x: AX - 67 }, true);
t("new: lid lifts to 100", [A, B(AX, 41), lid(67, 0, 0)], "L", { e: 100 }, false);
t("new: lid carried at 100", [A, B(AX, 41), lid(67, 0, 100)], "L", { x: AX - 67 }, false);
t("new: lid lowered to 67 (plug nests)", [A, B(AX, 41), lid(AX, 0, 100)], "L", { e: -33 }, false);
// check and print
t("old: lid diagonal down to the plate", [A, B(AX, 41), lid(AX, 0, 107)], "L", { x: 63 - AX, z: 60, e: -107 }, true);
t("old: B diagonal off the stack", [A, B(AX, 41)], "B", { x: 126, z: -60, e: -41 }, true);
t("new: B up 45, across, down", [A, B(AX, 86)], "B", { x: 126, z: -60 }, false);
console.log(fails ? `${fails} FAILED` : "all passed"); process.exit(fails ? 1 : 0);
