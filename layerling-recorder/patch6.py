p = 'make-moon-recorder.py'
s = open(p, encoding='utf-8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a)
    s = s.replace(a, b)


rep('''async function wallView(ticks = 3) {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(150);
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(700);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.04, dy: H * 0.05, ms: 500 });
  if (ticks) await zoomAt(page, W * 0.45, H * 0.5, { ticks, ms: 700, cursor: false });
}''', '''/** front view, framed on the test walls (everything that isn't a lamp part) */
async function wallView(ticks = 0) {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(150);
  await lay.call("layerling_capture_image", { face: "front" }); await sleep(600);
  await orbit(page, { from: { x: W * 0.4, y: H * 0.6 }, dx: W * 0.03, dy: H * 0.04, ms: 400 });
  const ids = (await objs()).filter((o) => !KEEP.has(o.name) && !o.hidden).map((o) => o.id);
  await lay.call("layerling_select_objects", { ids }); await sleep(250);
  await page.getByRole("button", { name: "Center view on selection", exact: true }).first().click({ force: true }).catch(() => {});
  await sleep(900); await lay.call("layerling_select_objects", { ids: [] }); await sleep(300);
}''')
open(p, 'w', encoding='utf-8').write(s)
print('patched')
