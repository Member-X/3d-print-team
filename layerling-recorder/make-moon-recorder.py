"""Builds moon-lamp-long.mjs from lamp-long.mjs: v3 base scenes (drop hole, Hull channel, bumps) and moon scenes."""
import re
src = open('lamp-long.mjs', encoding='utf-8').read()
s = src


def rep(a, b, count=1):
    global s
    assert s.count(a) == count, f'{s.count(a)}x NOT FOUND: ' + a[:90]
    s = s.replace(a, b)


def cut(start, end, new):
    """replace from the line starting with `start` up to (not including) the line starting with `end`."""
    global s
    i = s.index(start); j = s.index(end, i)
    s = s[:i] + new + s[j:]


rep('// Footage for "Make a Star Lamp in Free Browser CAD" (star lamp Long, 16:9).',
    '// Footage for "Make a Moon Lamp in Free Browser CAD" (moon lamp Long, 16:9). Built from lamp-long.mjs by make-moon-recorder.py.')
rep('''  HULL1: "HULL THE CABLE SLIT 1", HULL2: "HULL THE CABLE SLIT 2", HULL3: "HULL THE CABLE SLIT 3", HULL4: "HULL THE CABLE SLIT 4",''',
    '''  HULL1: "HULL THE CABLE CHANNEL 1", HULL2: "HULL THE CABLE CHANNEL 2", HULL3: "HULL THE CABLE CHANNEL 3", HULL4: "HULL THE CABLE CHANNEL 4",''')
rep('''  STARS1: "STARS WITH PATTERN 1", STARS2: "STARS WITH PATTERN 2",''',
    '''  MOON1: "MOONS WITHOUT SUPPORTS 1", MOON2: "MOONS WITHOUT SUPPORTS 2", MOON3: "MOONS WITHOUT SUPPORTS 3", MOON4: "MOONS WITHOUT SUPPORTS 4", MOON5: "MOONS WITHOUT SUPPORTS 5",''')
rep('const BASEC = "#475569", LIGHTC = "#cbd5e1", SHADEC = "#f8fafc", STARC = "#facc15", HOLEC = "#94a3b8";',
    'const BASEC = "#475569", LIGHTC = "#cbd5e1", SHADEC = "#f8fafc", STARC = "#facc15", HOLEC = "#94a3b8", NUBC = "#22c55e", WALLC = "#e2e8f0";')

rep('  await clickAt(page, 297, 47, { label: "Shapes", hold: 400, after: 900 });',
    '''  const sb = page.locator('[data-group="shapes"] button, [data-group="shape"] button').filter({ visible: true }).first();
  if (await sb.count()) await clickOn(page, sb, { label: "Shapes", hold: 400, after: 900 });
  else await clickAt(page, 209, 47, { label: "Shapes", hold: 400, after: 900 });''')
rep('async function frame(out = 2, tilt = 0.06) {', '''/** Duplicate the selection with Ctrl+D (the Clipboard group is folded at this width). Returns the new ids. */
async function dup(label) {
  const before = new Set((await objs()).map((o) => o.id));
  await cap(label, 900);
  await page.mouse.move(W * 0.5, H * 0.5); await page.keyboard.press("Control+d"); await sleep(900);
  return (await objs()).filter((o) => !before.has(o.id)).map((o) => o.id);
}
async function frame(out = 2, tilt = 0.06) {''')
# ---------- state builders ----------
cut('async function sHoles()', 'async function baseId()', r'''const DROP = { kind: "roundedBox", name: "Drop hole", width: 17, depth: 16, height: 42, elevation: -1, x: 0.0001, z: -20.5, cornerFillet: 1.5, topBottomFillet: 0 };
const CH = { kind: "cylinder", width: 3.7, depth: 3.7, height: 5.2, elevation: -1, x: 0.0001 };
const NUBS = [[2.4, -38], [-2.4, -38], [2.4, -45], [-2.4, -45], [2.4, -52], [-2.4, -52]];
async function holeMk(a) { const id = await mk(a); await upd({ id, hole: true }); return id; }
async function sDrop() { await sPocket(); await holeMk(DROP); }
async function sChanHoles() { await sDrop(); await holeMk({ ...CH, name: "Channel 1", z: -20.5 }); await holeMk({ ...CH, name: "Channel 2", z: -62 }); }
async function sChannel() {
  await sChanHoles();
  await lay.call("layerling_hull_objects", { ids: [await byName("Channel 1"), await byName("Channel 2")] });
  const hull = await lastId();
  await lay.call("layerling_group_objects", { ids: [await baseId(), await byName("Drop hole"), hull], name: "Base" }); await nameBase();
}
async function addNubs() { const ids = []; for (const [x, z] of NUBS) ids.push(await mk({ kind: "cylinder", name: "Bump", width: 2, depth: 2, height: 1.4, elevation: 0, x, z, color: NUBC })); return ids; }
async function sBase() { await sChannel(); const ids = await addNubs(); await lay.call("layerling_group_objects", { ids: [await baseId(), ...ids], name: "Base" }); await nameBase(); }
const sSlit = sBase;
async function sTurned() { await sBase(); await upd({ id: await baseId(), rotation: 22.5 }); }
async function sShade() { await sTurned(); await mk(SHADE); }
// moon = 12 mm disc with a 21.6 mm round bite 9.6 mm off at 12.5 degrees (moon-shade.mjs); shade stands at elevation 30 here
const MD = 12, BR = 10.8, BD = 9.6, TILT = 12.5 * Math.PI / 180;
async function moonAt(x, el, z = 70, name = "Moon") {
  const cy = el + MD / 2;
  const t = await mk({ kind: "cylinder", name: "Disc", width: MD, depth: MD, height: 4, sides: 64, rotationX: 90, x, z, elevation: cy - 2, color: STARC });
  const b = await holeMk({ kind: "cylinder", name: "Bite", width: 2 * BR, depth: 2 * BR, height: 6, sides: 96, rotationX: 90, x: x + BD * Math.cos(TILT), z, elevation: cy + BD * Math.sin(TILT) - 3 });
  await lay.call("layerling_group_objects", { ids: [t, b], name }); const id = await lastId(); await upd({ id, name, color: STARC }); return id;
}
async function sMoons() {
  await sShade();
  const ids = [];
  for (let i = 0; i < 7; i++) ids.push(await moonAt(-4.5, 44 + 17 * i));
  for (let i = 0; i < 6; i++) ids.push(await moonAt(7.5, 52.5 + 17 * i));
  await lay.call("layerling_group_objects", { ids, name: "Moons" }); await upd({ id: await lastId(), name: "Moons", color: STARC });
}
const sStars = sMoons;
''')
rep('async function shadeId() { return (await objs()).find((o) => o.dimensions.height >= 139 && o.name !== "Stars")?.id; }',
    'async function shadeId() { return (await objs()).find((o) => o.dimensions.height >= 139 && o.name !== "Moons" && !o.hidden)?.id; }')

# ---------- HULL scenes ----------
cut('S.HULL1 = async', 'S.TURN1 = async', r'''async function bottomView() {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(200);
  await lay.call("layerling_show_workplane", { visible: false });
  await lay.call("layerling_capture_image", { face: "back-right-bottom" }); await sleep(900);
}
const workplane = () => lay.call("layerling_show_workplane", { visible: true });
S.HULL1 = async () => {
  await frame(2, 0.18);
  await start("HULL1");
  await cap("The plug and the button box go down through the base", 2000);
  const id = await place("Rounded Box", { x: W * 0.62, y: H * 0.75 }, "Rounded Box");
  await upd({ id, ...DROP }); await upd({ id, hole: true }); await selectIds([id]);
  await cap("Button box 15.8 × 14.7, plug 14.3", 2200);
  await cap("Hole 17 × 16, rounded corners, at the back of the pocket", 2600);
  await cap("About 1 mm to spare. Measure your own kit", 2000);
  await shot("hull1");
  await finish();
};
S.HULL2 = async () => {
  await selectIds([]);
  await frame(2, 0.18);
  await start("HULL2");
  const a = await place("Cylinder", { x: W * 0.62, y: H * 0.78 });
  await upd({ id: a, name: "Channel 1", ...CH, z: -20.5 }); await upd({ id: a, hole: true }); await selectIds([a]);
  await cap("Hole 3.7 across, 4.2 tall, on the workplane, in the drop hole", 2800);
  const d = await dup("Duplicate (Ctrl+D)");
  const b = d.length ? d[0] : await holeMk({ ...CH, name: "Channel 2", z: -62 });
  await upd({ id: b, name: "Channel 2", z: -62, x: 0.0001 }); await selectIds([b]);
  await cap("A second one at the back edge", 2200);
  await shot("hull2");
  await finish();
};
S.HULL3 = async () => {
  await selectIds([await byName("Channel 1"), await byName("Channel 2")]);
  await start("HULL3");
  await clickOn(page, btn("Hull"), { label: "Hull", after: 1800 });
  await cap("A slot with round ends, still a hole", 2200);
  const h = await lastId();
  await selectIds([await baseId(), await byName("Drop hole"), h]);
  await clickOn(page, btn("Group"), { label: "Group with the base", after: 1800 });
  await nameBase(); await selectIds([]);
  await inspector(false); await cursor(false);
  await bottomView();
  await cap("A channel from the drop hole out to the back", 2800);
  await shot("hull3");
  await finish();
  await workplane(); await inspector(true); await cursor(true);
};
S.HULL4 = async () => {
  await inspector(false); await cursor(false);
  await bottomView();
  await zoomAt(page, W * 0.58, H * 0.44, { ticks: 9, ms: 1200, cursor: false });
  await cursor(true); await inspector(true);
  await start("HULL4");
  await cap("An open channel: the cable can drop out", 2200);
  const first = await place("Cylinder", { x: W * 0.5, y: H * 0.5 });
  await upd({ id: first, name: "Bump", width: 2, depth: 2, height: 1.4, elevation: 0, x: NUBS[0][0], z: NUBS[0][1], color: NUBC }); await selectIds([first]);
  await cap("Bumps 2 mm wide, 1.4 tall", 2000);
  const ids = [first];
  for (const [x, z] of NUBS.slice(1)) { ids.push(await mk({ kind: "cylinder", name: "Bump", width: 2, depth: 2, height: 1.4, elevation: 0, x, z, color: NUBC })); await sleep(250); }
  await cap("Three pairs, 2.8 mm apart: a 3 mm cable clicks in", 2800);
  await selectIds([await baseId(), ...ids]);
  await clickOn(page, btn("Group"), { label: "Group them in last, so the holes don't cut them", hold: 1400, after: 1500 });
  await nameBase(); await selectIds([]);
  await shot("hull4");
  await finish();
  await workplane();
};
''')

# ---------- MOON scenes (replace STARS) ----------
cut('S.STARS1 = async', 'S.PUNCH1 = async', r'''async function overhangs(on) {
  const trig = page.locator(".visibility-menu-trigger").filter({ visible: true }).first();
  if (await trig.count()) {
    await clickOn(page, trig, { label: "Visibility menu", hold: 500, after: 600 });
    const item = page.getByRole("menuitemcheckbox").filter({ hasText: /Show overhangs/ }).first();
    if (await item.count()) { await clickOn(page, item, { label: on ? "Show overhangs" : "", hold: on ? 900 : 200, after: 900 }); return; }
    await page.keyboard.press("Escape");
  }
  await lay.call("layerling_show_overhangs", { enabled: on, angle: 45 }); await sleep(800);
}
const WALL = { kind: "box", width: 34, depth: 2, height: 34, color: WALLC };
const KEEP = new Set(["Base", "Shade", "Light", "My moon", "Moons"]);
async function clearTests(keep = KEEP) { const x = (await objs()).filter((o) => !keep.has(o.name)); if (x.length) await lay.call("layerling_delete_objects", { ids: x.map((o) => o.id) }); }
/** front view, framed on the test walls (everything that isn't a lamp part) */
async function centerOn(ids) {
  await lay.call("layerling_select_objects", { ids }); await sleep(250);
  await page.getByRole("button", { name: "Center view on selection", exact: true }).first().click({ force: true }).catch(() => {});
  await sleep(800);
}
async function wallView(ticks = 0) {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(150);
  await lay.call("layerling_show_workplane", { visible: false });
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(600);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.05, dy: -H * 0.07, ms: 400 });
  const ids = (await objs()).filter((o) => !KEEP.has(o.name) && !o.hidden).map((o) => o.id);
  await lay.call("layerling_select_objects", { ids }); await sleep(250);
  await page.getByRole("button", { name: "Center view on selection", exact: true }).first().click({ force: true }).catch(() => {});
  await sleep(900); await lay.call("layerling_select_objects", { ids: [] }); await sleep(300);
}
async function testPunch(cutter, wall) { await lay.call("layerling_punch", { punchId: cutter, targetId: wall, direction: "y", timeoutMs: 60000 }); await sleep(600); }
S.MOON1 = async () => {
  await upd({ id: await shadeId(), hidden: true }); await upd({ id: await baseId(), hidden: true });
  await selectIds([]); await frame(3, 0.04);
  await start("MOON1");
  const w = await place("Box", { x: W * 0.42, y: H * 0.62 }, "Box: a test wall");
  await upd({ id: w, name: "Test wall 1", ...WALL, x: -40, z: 0.0001 }); await selectIds([w]);
  await cap("A test wall, 2 mm thick", 1600);
  const c = await place("Crescent", { x: W * 0.62, y: H * 0.7 }, "Crescent from the library");
  await upd({ id: c, name: "Crescent", width: 14, depth: 14, height: 6, rotationX: 90, x: -40, z: -12, elevation: 10, color: STARC }); await selectIds([c, w]);
  await clickOn(page, btn("Punch"), { label: "Punch", after: 900 });
  const pn = panel("Punch an outline through a body");
  await clickOn(page, pn.locator("button").filter({ hasText: /^\s*Y\s*$/ }).first(), { label: "Y", after: 400 });
  await clickOn(page, lastBtn("Punch"), { label: "Punch", after: 2000 });
  await upd({ id: c, hidden: true }); await selectIds([]);
  await wallView(7);
  await overhangs(true);
  await cap("Red: leaning more than 45° from straight up", 2600);
  await shot("moon1");
  await finish({ drift: false });
};
S.MOON2 = async () => {
  await start("MOON2");
  await cap("Every hole in a standing wall has a top edge", 2600);
  const c = await byName("Crescent");
  for (const [i, r] of [[2, 25], [3, -30]].entries()) {
    const w = await mk({ ...WALL, name: `Test wall ${r[0]}`, x: -40 + 40 * (i + 1), z: 0.0001 });
    await upd({ id: c, hidden: false, x: -40 + 40 * (i + 1), rotation: 0.0001, rotationX: 90, rotationY: r[1] }).catch(() => {});
    await testPunch(c, w); await upd({ id: c, hidden: true });
    await cap(i ? "Another tilt: still red" : "Turned: still red", 1800);
  }
  await wallView(4);
  await cap("A flat stretch across the top of the hole", 2600);
  await shot("moon2");
  await finish({ drift: false });
};
S.MOON3 = async () => {
  await overhangs(false);
  await lay.call("layerling_show_workplane", { visible: true });
  await clearTests();
  await selectIds([]); await frame(4, 0.04);
  await start("MOON3");
  const t = await place("Cylinder", { x: W * 0.45, y: H * 0.65 }, "Cylinder, 12 mm");
  await upd({ id: t, name: "Disc", width: 12, depth: 12, height: 4, sides: 64, rotationX: 90, x: 0.0001, z: -12, elevation: 14, color: STARC });
  await cursor(false); await lay.call("layerling_capture_image", { face: "front" }); await sleep(500);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.05, dy: H * 0.04, ms: 400 });
  await centerOn([t]); await zoomAt(page, W * 0.42, H * 0.5, { ticks: -25, ms: 600, cursor: false }).catch(() => {}); await cursor(true); await selectIds([t]);
  await cap("Stand it up, facing front", 2000);
  const b = await place("Cylinder", { x: W * 0.62, y: H * 0.72 }, "Bigger cylinder, 21.6 mm");
  await upd({ id: b, name: "Bite", width: 21.6, depth: 21.6, height: 6, sides: 96, rotationX: 90, x: 0.0001, z: -12, elevation: 13 }); await upd({ id: b, hole: true }); await selectIds([b]);
  await cap("Set it to Hole", 1800);
  await upd({ id: b, x: BD * Math.cos(TILT), elevation: 20 + BD * Math.sin(TILT) - 3 }); await sleep(700);
  await cap("9.4 right, 2.1 up", 2000);
  await selectIds([t, b]);
  await clickOn(page, btn("Group"), { label: "Group: a crescent", after: 1500 });
  await upd({ id: await lastId(), name: "My moon", color: STARC });
  await shot("moon3");
  await finish();
};
S.MOON4 = async () => {
  const m = await byName("My moon");
  const w = await mk({ ...WALL, name: "Test wall 4", x: 0.0001, z: 0.0001 });
  await selectIds([]);
  await start("MOON4");
  await testPunch(m, w); await upd({ id: m, hidden: true });
  await wallView(7);
  await overhangs(true);
  await cap("Only a sliver of red: about 4 mm of top edge", 3200);
  await cap("Short enough for the printer to bridge", 2400);
  await cap("Round holes: Layerling's Teardrop hole shape", 2800);
  await shot("moon4");
  await finish({ drift: false });
  await overhangs(false);
  await lay.call("layerling_show_workplane", { visible: true });
};
S.MOON5 = async () => {
  const m = await byName("My moon");
  await clearTests();
  await upd({ id: await shadeId(), hidden: false }).catch(() => {});
  for (const o of await objs()) if (o.hidden && o.name !== "Light" && o.name !== "My moon" && o.name !== "Moons") await upd({ id: o.id, hidden: false });
  await upd({ id: m, hidden: false, x: -4.5, z: 70, elevation: 44 + MD / 2 - 2 }); // group origin: disc bottom
  const mo = (await objs()).find((o) => o.id === m); const dz = 44 - (mo.position.elevation ?? 44); if (Math.abs(dz) > 0.05) await upd({ id: m, elevation: mo.position.elevation + dz });
  await frame(5); await selectIds([m]);
  await start("MOON5");
  await clickOn(page, page.locator(".toolbar-section").getByRole("button", { name: "Pattern", exact: true }).filter({ visible: true }).first(), { label: "Pattern", after: 1000 });
  const pn = page.getByText("A row, grid or circle of copies").first().locator("xpath=ancestor::*[.//button[normalize-space()='Create']][1]");
  await type(after(pn, "Count (with original)", "input"), 7, "7 moons");
  await type(after(pn, "Spacing X", "input"), 0, "");
  await type(after(pn, "Spacing Y", "input"), 0, "");
  await type(after(pn, "Spacing Z (height)", "input"), 17, "17 mm apart, going up");
  await clickOn(page, pn.getByRole("button", { name: "Create", exact: true }).first(), { label: "Create", after: 1500 });
  // Pattern makes one group of 7 moons (the column)
  const LAMP = new Set(["Base", "Light", "Shade"]);
  const isMoon = (o) => !LAMP.has(o.name) && !o.hidden;
  await sleep(800);
  const col = (await objs()).filter(isMoon);
  console.log("AFTER PATTERN", col.length, JSON.stringify(col.map((o) => [o.name, o.groupedCount, o.position])));
  await selectIds(col.map((o) => o.id));
  const d = await dup("Copy the column (Ctrl+D)");
  let copies = (await objs()).filter((o) => isMoon(o) && !col.find((c) => c.id === o.id));
  for (const c of copies) await upd({ id: c.id, x: c.position.x + 12, elevation: c.position.elevation + 8.5 });
  await sleep(500); await cap("12 across, 8.5 up", 1400);
  // take the copied column apart so its top moon can go
  if (copies.length === 1 && copies[0].groupedCount > 1) { await lay.call("layerling_ungroup_objects", { ids: [copies[0].id] }); await sleep(600); }
  copies = (await objs()).filter((o) => isMoon(o) && !col.find((c) => c.id === o.id));
  console.log("COPIES", copies.length, JSON.stringify(copies.map((o) => [o.name, o.groupedCount, o.position.elevation])));
  const top = copies.sort((a, b) => (b.position.elevation + b.dimensions.height) - (a.position.elevation + a.dimensions.height))[0];
  if (top && copies.length > 1) {
    await selectIds([top.id]); await cap("Delete its top moon", 900);
    await page.mouse.move(W * 0.5, H * 0.5); await page.keyboard.press("Delete"); await sleep(700);
    if ((await objs()).find((o) => o.id === top.id)) await lay.call("layerling_delete_objects", { ids: [top.id] });
  }
  const all = (await objs()).filter(isMoon);
  await selectIds(all.map((o) => o.id));
  await clickOn(page, btn("Group"), { label: `Group: ${all.length} moons`, after: 1200 });
  await upd({ id: await lastId(), name: "Moons", color: STARC });
  await shot("moon5");
  await finish();
};
''')

# ---------- PUNCH scenes: stars -> moons ----------
for a, b in [('await byName("Stars")', 'await byName("Moons")'), ('"The stars stay"', '"The moons stay"'),
             ('"The back face got stars too"', '"The back face got moons too"'), ('"Turn the stars, Punch"', '"Turn the moons, Punch"'),
             ('"Hide the stars"', '"Hide the moons"')]:
    s = s.replace(a, b)
rep('  if (await ok.count()) await point(ok, "No broken surfaces", 1800);',
    '  if (await ok.count()) await point(ok, "No broken surfaces", 1800);\n  await cap("A little red at each moon top: short enough to bridge", 2600);')

# loft-limit tests used a star; use a plain round test hole instead
rep('s = await byName("Test star");', 's = await byName("Test cutter");')
s = s.replace('{ kind: "star", name: "Test star", width: 8, depth: 8, height: 4, rotationX: 270, z: 70, elevation: 70, color: STARC }',
              '{ kind: "cylinder", name: "Test cutter", width: 8, depth: 8, height: 4, rotationX: 90, z: 70, elevation: 70, color: STARC }')
rep('if (!(await byName("Test star")))', 'if (!(await byName("Test cutter")))')

# EXPORT: moons
rep('''  await reset(); await sStars(); await upd({ id: await byName("Light"), hidden: true }).catch(() => {});
  await lay.call("layerling_punch", { punchId: await byName("Moons"), targetId: await shadeId(), direction: "y", timeoutMs: 60000 });
  await upd({ id: await byName("Moons"), hidden: true });''',
    '''  await reset(); await sMoons(); await upd({ id: await byName("Light"), hidden: true }).catch(() => {});
  await punchAll();''')
rep('// ---------- run ----------', '''async function punchAll() {
  const m = await byName("Moons"); const P = (d) => lay.call("layerling_punch", { punchId: m, targetId: (async () => 0) && undefined, direction: d });
  const go = async (d) => lay.call("layerling_punch", { punchId: m, targetId: await shadeId(), direction: d, timeoutMs: 90000 });
  await go("y"); await upd({ id: m, rotation: 90, x: 70, z: 0.0001 }); await go("x");
  const sh = await shadeId(); await upd({ id: sh, rotation: 67.5 }); await go("x");
  await upd({ id: m, rotation: 0.0001, x: 0.0001, z: 70 }); await go("y"); await upd({ id: m, hidden: true });
}
// ---------- run ----------''')

# NEED map
cut('const NEED = {', 'const PREV =', r'''const NEED = { LOFT2: async () => { await mk({ kind: "loft", name: "Foot", color: BASEC }); }, LOFT3: sFoot, SEAT1: sFoot, SEAT2: async () => { await sFoot(); await mk({ kind: "polygon", name: "Ledge", sides: 8, width: 82, depth: 82, height: 6, elevation: 24, color: BASEC }); }, SEAT3: sSeat, CUT1: sSeat, CUT2: sGrouped, CUT3: sGrouped, CUT4: sPocket,
  HULL1: sPocket, HULL2: sDrop, HULL3: sChanHoles, HULL4: sChannel, TURN1: sBase, TURN2: sTurned, SHADE1: sTurned,
  SHADE2: async () => { await sTurned(); await mk({ ...SHADE, loftWall: 0, x: 120, elevation: 0, rotation: 0.0001 }); },
  SHADE3: async () => { await sTurned(); await mk({ ...SHADE, x: 120, elevation: 0, rotation: 0.0001 }); },
  MOON1: sShade, MOON3: sShade,
  MOON5: async () => { await sShade(); const t = await mk({ kind: "cylinder", name: "Disc", width: 12, depth: 12, height: 4, sides: 64, rotationX: 90, x: 0.0001, z: -12, elevation: 14, color: STARC }); const b = await holeMk({ kind: "cylinder", name: "Bite", width: 21.6, depth: 21.6, height: 6, sides: 96, rotationX: 90, x: BD * Math.cos(TILT), z: -12, elevation: 20 + BD * Math.sin(TILT) - 3 }); await lay.call("layerling_group_objects", { ids: [t, b], name: "My moon" }); await upd({ id: await lastId(), name: "My moon", color: STARC }); await mk({ ...WALL, name: "Test wall 4", x: 0.0001, z: 0.0001 }); },
  PUNCH1: sMoons, PUNCH2: async () => { await sMoons(); await lay.call("layerling_punch", { punchId: await byName("Moons"), targetId: await shadeId(), direction: "y", timeoutMs: 60000 }); },
  PUNCH3: async () => { await NEED.PUNCH2(); }, PUNCH4: async () => { await sMoons(); await punchAll(); await upd({ id: await byName("Moons"), hidden: false }); },
  LIM2: async () => { await mk({ ...HEX, x: -110 }); await mk({ ...ROUND, x: 0.0001 }); await mk({ ...TWIST, x: 110 }); await frame(5, 0.05); },
  LIM3: async () => { await NEED.LIM2(); await mk({ kind: "cylinder", name: "Test cutter", width: 8, depth: 8, height: 4, rotationX: 90, z: 70, elevation: 70, color: STARC }); }, LIM5: sShade };
''')
rep('''await frame(name.startsWith("S") || name.startsWith("P") || name.startsWith("L") && name !== "LOFT2" && name !== "LOFT3" ? 4 : 2);''',
    '''await frame(name.startsWith("S") || name.startsWith("P") || name.startsWith("M") || name.startsWith("L") && name !== "LOFT2" && name !== "LOFT3" ? 4 : 2);''')
open('moon-lamp-long.mjs', 'w', encoding='utf-8').write(s)
print('ok', len(s.splitlines()), 'lines; leftover Star refs:', len(re.findall(r'\bStars?\b', s)))
