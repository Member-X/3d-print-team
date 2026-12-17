p = 'make-moon-recorder.py'
s = open(p, encoding='utf-8').read()
a = '''  await clickOn(page, btn("Duplicate"), { label: "Duplicate", after: 800 });
  const b = await lastId();
  await upd({ id: b, name: "Channel 2", z: -62, x: 0.0001 }); await selectIds([b]);'''
b = '''  const d = await dup("Duplicate (Ctrl+D)");
  const b = d.length ? d[0] : await holeMk({ ...CH, name: "Channel 2", z: -62 });
  await upd({ id: b, name: "Channel 2", z: -62, x: 0.0001 }); await selectIds([b]);'''
assert s.count(a) == 1
s = s.replace(a, b)
a = '''  await clickOn(page, btn("Duplicate"), { label: "Copy the column", after: 700 });
  const copies = (await objs()).filter((o) => isMoon(o) && !col.find((c) => c.id === o.id));
  for (const c of copies) await upd({ id: c.id, x: c.position.x + 12, elevation: c.position.elevation + 8.5 });'''
b = '''  const d = await dup("Copy the column (Ctrl+D)");
  let copies = (await objs()).filter((o) => isMoon(o) && !col.find((c) => c.id === o.id));
  if (d.length) { for (const c of copies) await upd({ id: c.id, x: c.position.x + 12, elevation: c.position.elevation + 8.5 }); }
  else { for (let i = 0; i < 7; i++) await moonAt(7.5, 52.5 + 17 * i); }
  copies = (await objs()).filter((o) => isMoon(o) && !col.find((c) => c.id === o.id));'''
assert s.count(a) == 1
s = s.replace(a, b)
for x, y in [('Button box 15.8 × 14.7, plug 14.3", 2600', 'Button box 15.8 × 14.7, plug 14.3", 2200'),
             ('at the back of the pocket", 3000', 'at the back of the pocket", 2600'),
             ('Measure your own kit", 2600', 'Measure your own kit", 2000'),
             ('go down through the base", 2600', 'go down through the base", 2000')]:
    assert s.count(x) == 1, x
    s = s.replace(x, y)
open(p, 'w', encoding='utf-8').write(s)
print('patched')
