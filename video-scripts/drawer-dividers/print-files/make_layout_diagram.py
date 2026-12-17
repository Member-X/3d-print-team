"""make_layout_diagram.py - draws the r03 drawer layout to scale (top view, drawer front at the bottom) as layout-r03.html.
Numbers come from drawer-set-r03.lyl. Render to PNG with a browser screenshot."""
S = 1.55          # px per mm
OX, OY = 330, 175  # page position of the drawer's back-left inside corner
DW, DD = 483, 495  # drawer inside
SET_X0, SET_Z0 = -239.5, -245.5  # set coords of the back-left corner (2 mm play each side)

def X(x): return OX + (x - SET_X0 + 2) * S
def Y(z): return OY + (z - SET_Z0 + 2) * S
def rect(x0, z0, x1, z1, fill, stroke="#33424d", sw=1.5, rx=0, op=1):
    return f'<rect x="{X(x0):.1f}" y="{Y(z0):.1f}" width="{(x1-x0)*S:.1f}" height="{(z1-z0)*S:.1f}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" opacity="{op}"/>'
def bowtie(cx, cz, w=20, n=8, half=10, fill="none", rot=False):
    # bow tie across a seam: wide ends away from the seam
    pts = [(-half, -w/2), (0, -n/2), (half, -w/2), (half, w/2), (0, n/2), (-half, w/2)]
    if rot: pts = [(b, a) for a, b in pts]
    p = " ".join(f"{X(cx+a):.1f},{Y(cz+b):.1f}" for a, b in pts)
    return f'<polygon points="{p}" fill="{fill}" stroke="#7a5c00" stroke-width="1.6" stroke-dasharray="4 3"/>'
def text(x, z, s, size=15, anchor="middle", weight=600, fill="#1f2a33", dy=0):
    return f'<text x="{X(x):.1f}" y="{Y(z)+dy:.1f}" font-size="{size}" text-anchor="{anchor}" font-weight="{weight}" fill="{fill}">{s}</text>'

o = []
# drawer
o.append(f'<rect x="{OX-8}" y="{OY-8}" width="{DW*S+16}" height="{DD*S+16}" rx="6" fill="#c9a77c" stroke="#8a6a44" stroke-width="2"/>')
o.append(f'<rect x="{OX}" y="{OY}" width="{DW*S}" height="{DD*S}" fill="#efe6d8" stroke="#8a6a44" stroke-width="1.5"/>')
# free corner
o.append(rect(60.5, -245.5, 239.5, 75.5, "url(#hatch)", "#9aa3a8", 1.2, op=1))
o.append(text(150, -95, "FREE", 20, fill="#5d6870"))
o.append(text(150, -95, "room for a 3rd tray later", 13, weight=400, fill="#5d6870", dy=22))
o.append(text(150, -95, "179 × 321 mm", 13, weight=400, fill="#5d6870", dy=40))
# knife block halves
for x0 in (-239.5, -89.5):
    o.append(rect(x0, -245.5, x0 + 150, -45.5, "#5b7f95"))
slots = [(-224.5, 7), (-194.5, 4), (-164.5, 4), (-134.5, 4), (-104.5, 4), (-74.5, 4), (-44.5, 4), (-14.5, 4), (15.5, 4), (45.5, 4)]
lengths = [250, 310, 300, 290, 290, 280, 280, 225, 220, 220]  # sheathed knife in the 7 mm slot 1
for (sx, w), L in zip(slots, lengths):
    o.append(rect(sx - w/2, -241.5, sx + w/2, -45.5, "#2e4656", "#2e4656", 0.5))
    tip_end = -241.5 + L
    o.append(rect(sx - 11, -45.5, sx + 11, tip_end, "#3b2a20", "#1c130e", 1, rx=6))   # handle
o.append(text(-164.5, -180, "KNIFE BLOCK", 22, fill="#ffffff"))
o.append(text(-164.5, -180, "2 halves joined · blades point back", 13, weight=400, fill="#e8f0f5", dy=22))
o.append(text(-30, 60, "knife handles stick out here", 13, anchor="start", weight=500, fill="#3b2a20"))
# J1 keys
for z in (-210, -80): o.append(bowtie(-89.5, z))
# trays
for x0 in (-239.5, 0):
    o.append(rect(x0, 75.5, x0 + 239.5, 245.5, "#7a9a6b", "#3f5a36", 1.8, rx=5))
    for r in range(3):
        z0 = 77.5 + r * 56
        o.append(rect(x0 + 2, z0, x0 + 237.5, z0 + 54, "#98b78a", "#5d7a52", 0.8, rx=3))
        o.append(rect(x0 + 2, z0 + 44, x0 + 237.5, z0 + 54, "#b5cfa9", "none", 0, rx=3))  # finger scoop at the front of each row
for z in (104.5, 216.5): o.append(bowtie(0, z, fill="none"))
o.append(text(-119.75, 165, "CUTLERY TRAY LEFT", 18, fill="#1f3318"))
o.append(text(119.75, 165, "CUTLERY TRAY RIGHT", 18, fill="#1f3318"))
for xc in (-119.75, 119.75):
    o.append(text(xc, 165, "239.5 × 170 mm · 3 rows, forks and spoons lie sideways", 12, weight=400, fill="#1f3318", dy=18))
# dimensions
def dim_h(x0, x1, z, label):
    y = Y(z)
    return (f'<line x1="{X(x0)}" y1="{y}" x2="{X(x1)}" y2="{y}" stroke="#444" stroke-width="1" marker-start="url(#a)" marker-end="url(#a)"/>'
            f'<text x="{(X(x0)+X(x1))/2}" y="{y-6}" font-size="13" text-anchor="middle" fill="#333">{label}</text>')
def dim_v(x, z0, z1, label):
    xx = X(x)
    return (f'<line x1="{xx}" y1="{Y(z0)}" x2="{xx}" y2="{Y(z1)}" stroke="#444" stroke-width="1" marker-start="url(#a)" marker-end="url(#a)"/>'
            f'<text x="{xx+8}" y="{(Y(z0)+Y(z1))/2+4}" font-size="13" fill="#333">{label}</text>')
o.append(dim_h(-241.5, 241.5, -256, "drawer inside 19\" (483 mm)"))
o.append(dim_v(250, -247.5, 247.5, "19½\" (495 mm)"))
o.append(f'<line x1="{X(-250)}" y1="{Y(-45.5)}" x2="{X(-250)}" y2="{Y(75.5)}" stroke="#444" stroke-width="1" marker-start="url(#a)" marker-end="url(#a)"/><text x="{X(-250)-8}" y="{(Y(-45.5)+Y(75.5))/2+4}" font-size="13" text-anchor="end" fill="#333">121 mm clear</text><text x="{X(-250)-8}" y="{(Y(-45.5)+Y(75.5))/2+22}" font-size="13" text-anchor="end" fill="#333">for handles</text>')
# legend + title
leg_y = Y(247.5) + 50
o.append(f'<text x="{OX}" y="{OY-78}" font-size="26" font-weight="700" fill="#1f2a33">Drawer layout r04 (top view)</text>')
o.append(f'<text x="{OX}" y="{OY-54}" font-size="14" fill="#4a5560">Drawn to scale. Drawer front (the side you pull) is at the bottom.</text>')
o.append(f'<polygon points="{OX},{leg_y} {OX+12},{leg_y+6} {OX+24},{leg_y} {OX+24},{leg_y+18} {OX+12},{leg_y+12} {OX},{leg_y+18}" fill="none" stroke="#7a5c00" stroke-dasharray="4 3"/>')
o.append(f'<text x="{OX+34}" y="{leg_y+14}" font-size="14" fill="#1f2a33">bow-tie key (4 in all, dashed = underneath): flat 6 mm keys in pockets cut into the bottom. 2 join the knife block halves, 2 join the trays.</text>')
o.append(f'<text x="{OX+34}" y="{leg_y+42}" font-size="14" fill="#1f2a33">nothing inside the trays: the drawer floor holds the keys in place</text>')
o.append(f'<rect x="{OX}" y="{leg_y+56}" width="24" height="14" fill="#b5cfa9"/><text x="{OX+34}" y="{leg_y+68}" font-size="14" fill="#1f2a33">finger scoop at the front of each row</text>')
o.append(f'<text x="{X(0)}" y="{leg_y+108}" font-size="20" text-anchor="middle" font-weight="700" fill="#8a6a44">▼ DRAWER FRONT (handle side) ▼</text>')

W = int(OX * 2 + DW * S); H = int(leg_y + 140)
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" font-family="Segoe UI, Arial, sans-serif">
<defs><marker id="a" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#444"/></marker>
<pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#e7e3dc"/><line x1="0" y1="0" x2="0" y2="10" stroke="#cfc9bf" stroke-width="4"/></pattern></defs>
<rect width="100%" height="100%" fill="#fbf8f3"/>
{"".join(o)}
</svg>'''
open(__file__.replace("make_layout_diagram.py", "layout-r04.html"), "w", encoding="utf8").write(f"<!doctype html><html><body style='margin:0'>{svg}</body></html>")
print("SIZE", W, H)
