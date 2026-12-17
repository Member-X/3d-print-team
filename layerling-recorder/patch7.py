p = 'make-moon-recorder.py'
s = open(p, encoding='utf-8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a)
    s = s.replace(a, b)


# Pattern panel is no longer an <aside>: find the box that holds the subtitle and the Create button
rep('''  const pn = panel("A row, grid or circle of copies");
  await type(after(pn, "Count (with original)", "input"), 7, "7 moons");''',
    '''  const pn = page.getByText("A row, grid or circle of copies").first().locator("xpath=ancestor::*[.//button[normalize-space()='Create']][1]");
  await type(after(pn, "Count (with original)", "input"), 7, "7 moons");''')
# look slightly up into the holes so the red on their top edge shows
rep('''  await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.03, dy: H * 0.04, ms: 400 });
  const ids = (await objs()).filter((o) => !KEEP.has(o.name) && !o.hidden).map((o) => o.id);''',
    '''  await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.05, dy: -H * 0.07, ms: 400 });
  const ids = (await objs()).filter((o) => !KEEP.has(o.name) && !o.hidden).map((o) => o.id);''')
rep('''async function wallView(ticks = 0) {''', '''async function centerOn(ids) {
  await lay.call("layerling_select_objects", { ids }); await sleep(250);
  await page.getByRole("button", { name: "Center view on selection", exact: true }).first().click({ force: true }).catch(() => {});
  await sleep(800);
}
async function wallView(ticks = 0) {''')
# MOON3: frame the first disc so the moon build is big on screen
rep('''  await upd({ id: t, name: "Disc", width: 12, depth: 12, height: 4, sides: 64, rotationX: 90, x: 0.0001, z: -12, elevation: 14, color: STARC }); await selectIds([t]);
  await cap("Stand it up, facing front", 2000);''',
    '''  await upd({ id: t, name: "Disc", width: 12, depth: 12, height: 4, sides: 64, rotationX: 90, x: 0.0001, z: -12, elevation: 14, color: STARC });
  await cursor(false); await lay.call("layerling_capture_image", { face: "front" }); await sleep(500);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.05, dy: H * 0.04, ms: 400 });
  await centerOn([t]); await zoomAt(page, W * 0.42, H * 0.5, { ticks: -25, ms: 600, cursor: false }).catch(() => {}); await cursor(true); await selectIds([t]);
  await cap("Stand it up, facing front", 2000);''')
open(p, 'w', encoding='utf-8').write(s)
print('patched')
