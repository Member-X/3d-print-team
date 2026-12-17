// Finished shaped-box builders (MCP), shared by the probe and sh-long.mjs.
export const COL = { hex: "#8b5cf6", round: "#10b981", heart: "#ec4899", cap: "#0ea5e9", star: "#eab308", tri: "#ef4444" };
export function builders(lay) {
  const objs = async () => (await lay.call("layerling_list_objects")).objects;
  const last = async () => (await objs()).at(-1).id;
  const mk = async (a) => { await lay.call("layerling_create_shape", a); return last(); };
  const hol = async (id, a) => { await lay.call("layerling_hollow_object", { id, timeoutMs: 60000, ...a }); return last(); };
  const lid = (id, a) => lay.call("layerling_make_lid", { ids: [id], centreOnPlate: false, timeoutMs: 90000, ...a });
  const B = {};
  B.hexBody = () => mk({ kind: "polygon", sides: 6, width: 130, depth: 150, height: 50, color: COL.hex, name: "Hexagon box" });
  B.hexHollow = (id) => hol(id, { thickness: 2, dividersX: 2, dividersZ: 1, dividerThickness: 1.6, dividerHeight: 38 });
  B.hexLid = (id) => lid(id, { type: "plug", hinge: true, hingeSide: "left", hingePin: 3, hingePrintPin: true, latches: 1, latchStyle: "clip" });
  B.roundBody = () => mk({ kind: "cylinder", width: 100, depth: 100, height: 60, color: COL.round, name: "Round twist box" });
  B.roundHollow = (id) => hol(id, { thickness: 2.4 });
  B.roundLid = (id) => lid(id, { type: "bayonet", flipTop: true, flipTopOpening: 20 });
  B.heartBody = () => mk({ kind: "heart", width: 140, depth: 130, height: 40, color: COL.heart, name: "Heart box" });
  B.heartHollow = (id) => hol(id, { thickness: 2.4, dividersX: 1, dividersZ: 0 });
  B.heartLid = (id) => lid(id, { type: "plug", thickness: 2.8, magnets: true, labelSide: "outside", labels: ["HIS", "HERS"] });
  B.capBody = () => mk({ kind: "slot", width: 240, depth: 80, height: 40, color: COL.cap, name: "Pencil capsule" });
  B.capHollow = (id) => hol(id, { thickness: 2, dividerWalls: [{ dir: "x", at: 38, from: 0, to: 236 }], dividerHeight: 25 });
  B.capLid = (id) => lid(id, { type: "plug", hinge: true, hingeSide: "back", hingePin: 3, hingePrintPin: true, latches: 1, latchStyle: "hook" });
  B.starBody = () => mk({ kind: "star", width: 170, depth: 170, height: 40, color: COL.star, name: "Star box", settings: { starInnerSize: 55, starOuterFillet: 8, starInnerFillet: 6 } });
  B.starHollow = (id) => hol(id, { thickness: 2, dividersX: 1, dividersZ: 1, dividerHeight: 30 });
  B.starLid = (id) => lid(id, { type: "cap", clickBumps: true });
  B.triBody = () => mk({ kind: "polygon", sides: 3, width: 180, depth: 156, height: 40, color: COL.tri, name: "Triangle box" });
  B.triWalls = [{ dir: "z", at: 88, from: 0, to: 51 }, { dir: "x", at: 51, from: 88, to: 140, slant: 30 }, { dir: "x", at: 81, from: 36, to: 88, slant: -30 }];
  B.triHollow = (id) => hol(id, { thickness: 2, dividerWalls: B.triWalls });
  B.triLid = (id) => lid(id, { type: "plug" });
  /** Cut a triangle lid into 3 along the walls (Split tool) and group the two halves at the point. */
  B.triSplit = async (lidId) => {
    let L = (await objs()).find((o) => o.id === lidId); const lx = L.position.x;
    if (Math.abs(L.position.z) > 0.5) { await lay.call("layerling_update_object", { id: lidId, z: 0 }); }
    await lay.call("layerling_split_objects", { ids: [lidId], axis: "x", position: lx });
    let h = (await objs()).filter((o) => / lid/.test(o.name)).sort((a, b) => a.position.x - b.position.x);
    await lay.call("layerling_split_objects", { ids: [h[0].id], axis: "y", rotationZ: -30, position: -0.5 * lx + 21.65 });
    await lay.call("layerling_split_objects", { ids: [h[1].id], axis: "y", rotationZ: 30, position: 0.5 * lx + 21.65 });
    const tip = (await objs()).filter((o) => / lid/.test(o.name)).sort((a, b) => a.position.z - b.position.z).slice(0, 2);
    return tip.map((o) => o.id);
  };
  B.all = async (key, { lidOn = true } = {}) => {
    const b = await B[key + "Body"](); const h = await B[key + "Hollow"](b); if (lidOn) { await B[key + "Lid"](h); if (key === "tri") { const L = (await objs()).find((o) => / lid/.test(o.name)); const tip = await B.triSplit(L.id); await lay.call("layerling_group_objects", { ids: tip }); } } return h;
  };
  return B;
}
