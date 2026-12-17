p = 'make-moon-recorder.py'
s = open(p, encoding='utf-8').read()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a)
    s = s.replace(a, b)


# the group inspector of a moon has its own "Pattern" mode button: use the toolbar one
rep('''  await clickOn(page, btn("Pattern"), { label: "Pattern", after: 1000 });
  const pn = panel("A row, grid or circle of copies");
  await type(after(pn, "Count (with original)", "input"), 7, "7 moons");''',
    '''  await clickOn(page, page.locator(".toolbar-section").getByRole("button", { name: "Pattern", exact: true }).filter({ visible: true }).first(), { label: "Pattern", after: 1000 });
  const pn = panel("A row, grid or circle of copies");
  await type(after(pn, "Count (with original)", "input"), 7, "7 moons");''')
rep('  await wallView(2);\n  await overhangs(true);\n  await cap("Red: leaning', '  await wallView(7);\n  await overhangs(true);\n  await cap("Red: leaning')
rep('  await wallView(1);\n  await cap("A flat stretch', '  await wallView(4);\n  await cap("A flat stretch')
rep('  await wallView(3);\n  await overhangs(true);', '  await wallView(7);\n  await overhangs(true);')
open(p, 'w', encoding='utf-8').write(s)
print('patched')
