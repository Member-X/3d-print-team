p = 'make-moon-recorder.py'
s = open(p, encoding='utf-8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a)
    s = s.replace(a, b)


# a framed front view of the test walls, and a cleanup that keeps only the lamp parts (Punch renames its result "Group")
rep('''const WALL = { kind: "box", width: 34, depth: 2, height: 34, color: WALLC };''',
    '''const WALL = { kind: "box", width: 34, depth: 2, height: 34, color: WALLC };
const KEEP = new Set(["Base", "Shade", "Light", "My moon", "Moons"]);
async function clearTests(keep = KEEP) { const x = (await objs()).filter((o) => !keep.has(o.name)); if (x.length) await lay.call("layerling_delete_objects", { ids: x.map((o) => o.id) }); }
async function wallView(ticks = 3) {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(150);
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(700);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.04, dy: H * 0.05, ms: 500 });
  if (ticks) await zoomAt(page, W * 0.45, H * 0.5, { ticks, ms: 700, cursor: false });
}''')
# MOON1: frame on the wall after the punch
rep('''  await overhangs(true);
  await zoomAt(page, W * 0.45, H * 0.5, { ticks: 4, ms: 900, cursor: false });
  await cap("Red: leaning more than 45° from straight up", 2600);''',
    '''  await wallView(2);
  await overhangs(true);
  await cap("Red: leaning more than 45° from straight up", 2600);''')
# MOON2: walls side by side, then frame all three
rep('''  await frame(3, 0.04);
  await cap("A flat stretch across the top of the hole", 2600);''',
    '''  await wallView(1);
  await cap("A flat stretch across the top of the hole", 2600);''')
# MOON3: clear every test object
rep('''  const old = (await objs()).filter((o) => /^Test wall|^Crescent/.test(o.name)); if (old.length) await lay.call("layerling_delete_objects", { ids: old.map((o) => o.id) });
  await selectIds([]); await frame(4, 0.04);''',
    '''  await clearTests();
  await selectIds([]); await frame(4, 0.04);''')
# MOON4: frame the wall
rep('''  await testPunch(m, w); await upd({ id: m, hidden: true });
  await overhangs(true);
  await zoomAt(page, W * 0.45, H * 0.5, { ticks: 5, ms: 900, cursor: false });''',
    '''  await testPunch(m, w); await upd({ id: m, hidden: true });
  await wallView(3);
  await overhangs(true);''')
# MOON5: the wall is now called "Group"
rep('''  await lay.call("layerling_delete_objects", { ids: [await byName("Test wall 4")] });''', '''  await clearTests();''')
open(p, 'w', encoding='utf-8').write(s)
print('patched')
