p = 'make-moon-recorder.py'
s = open(p, encoding='utf-8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a)
    s = s.replace(a, b)


# hide the workplane while looking up into the test holes; bring it back afterwards
rep('''async function wallView(ticks = 0) {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(150);''',
    '''async function wallView(ticks = 0) {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(150);
  await lay.call("layerling_show_workplane", { visible: false });''')
rep('''  await overhangs(false);
  await clearTests();
  await selectIds([]); await frame(4, 0.04);''',
    '''  await overhangs(false);
  await lay.call("layerling_show_workplane", { visible: true });
  await clearTests();
  await selectIds([]); await frame(4, 0.04);''')
rep('''  await finish({ drift: false });
  await overhangs(false);
};''', '''  await finish({ drift: false });
  await overhangs(false);
  await lay.call("layerling_show_workplane", { visible: true });
};''')
# frame() clears the selection: select the moon after framing
rep('''  await selectIds([m]); await frame(5);
  await start("MOON5");''', '''  await frame(5); await selectIds([m]);
  await start("MOON5");''')
open(p, 'w', encoding='utf-8').write(s)
print('patched')
