p = 'make-moon-recorder.py'
s = open(p, encoding='utf-8').read()
a = '''async function bottomView() {
  if (await btn("Bottom view").count()) { await btn("Bottom view").click().catch(() => {}); await sleep(900); }
  else await orbit(page, { from: { x: W * 0.4, y: H * 0.3 }, dx: 0, dy: -H * 0.55, ms: 1500 });
}'''
b = '''async function bottomView() {
  await lay.call("layerling_select_objects", { ids: [] }); await sleep(200);
  await lay.call("layerling_capture_image", { face: "back-right-bottom" }); await sleep(900);
}'''
assert s.count(a) == 1
s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s)
print('patched')
