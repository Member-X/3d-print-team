"""Real side profiles of the sliced dome: for each layer, its top Z and the outer-wall radius, from Bambu's G-code.
Writes animation-studio/src/layerheight/profiles.json  { "0.28": [[zTop, r], ...], ... }"""
import json, math, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = 'H:/ClaudeStuff/3d-print-team/animation-studio/src/layerheight/profiles.json'
res = {}
for lh in ['0.28', '0.2', '0.12', '0.08']:
    gc = os.path.join(HERE, 'out', f'dome_{lh}', 'plate_1.gcode')
    layers, cur, feat, x, y = [], None, '', 0.0, 0.0
    for ln in open(gc, encoding='utf8', errors='ignore'):
        if ln.startswith('; FEATURE:'): feat = ln.split(':', 1)[1].strip(); continue
        if ln.startswith('; Z_HEIGHT:'): cur = {'z': float(ln.split(':')[1]), 'pts': []}; layers.append(cur); continue
        if not ln.startswith(('G1', 'G0', 'G2', 'G3')): continue
        m = dict((k, float(v)) for k, v in re.findall(r'([XYE])(-?[\d.]+)', ln.split(';')[0]))
        nx, ny = m.get('X', x), m.get('Y', y)
        if cur is not None and m.get('E', 0) > 0 and 'wall' in feat.lower(): cur['pts'].append((nx, ny))
        x, y = nx, ny
    allp = [p for L in layers[:3] for p in L['pts']]
    cx = (min(p[0] for p in allp) + max(p[0] for p in allp)) / 2; cy = (min(p[1] for p in allp) + max(p[1] for p in allp)) / 2
    prof = [[round(L['z'], 3), round(max(math.hypot(p[0] - cx, p[1] - cy) for p in L['pts']), 3)] for L in layers if L['pts']]
    res[lh] = prof
    print(lh, len(prof), 'layers, top', prof[-1])
os.makedirs(os.path.dirname(OUT), exist_ok=True)
json.dump(res, open(OUT, 'w'))
