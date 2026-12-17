p = 'make-moon-recorder.py'
s = open(p, encoding='utf-8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a)
    s = s.replace(a, b)


rep('''  await lay.call("layerling_capture_image", { face: "back-right-bottom" }); await sleep(900);
}''', '''  await lay.call("layerling_show_workplane", { visible: false });
  await lay.call("layerling_capture_image", { face: "back-right-bottom" }); await sleep(900);
}
const workplane = () => lay.call("layerling_show_workplane", { visible: true });''')
rep('''  await shot("hull3");
  await finish();
  await inspector(true); await cursor(true);''', '''  await shot("hull3");
  await finish();
  await workplane(); await inspector(true); await cursor(true);''')
rep('''  await shot("hull4");
  await finish();''', '''  await shot("hull4");
  await finish();
  await workplane();''')
open(p, 'w', encoding='utf-8').write(s)
print('patched')
