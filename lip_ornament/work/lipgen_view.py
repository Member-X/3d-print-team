import bpy, math, mathutils

def v3d():
    for win in bpy.context.window_manager.windows:
        for a in win.screen.areas:
            if a.type == 'VIEW_3D':
                return win, a, [r for r in a.regions if r.type == 'WINDOW'][0], a.spaces.active
    raise RuntimeError("no VIEW_3D")

def setup_shading(xray=False, matcap=False):
    win, a, r, sp = v3d()
    sp.shading.type = 'SOLID'
    sp.shading.color_type = 'MATERIAL'
    sp.shading.light = 'MATCAP' if matcap else 'STUDIO'
    sp.shading.show_xray = xray
    sp.shading.show_cavity = False
    sp.overlay.show_overlays = False
    sp.show_gizmo = False
    sp.show_region_header = False
    sp.show_region_toolbar = False
    sp.show_region_ui = False
    sp.clip_start = 0.5; sp.clip_end = 5000

def look(rot_euler_deg, center, dist, ortho=True):
    """rot_euler_deg: view rotation. Front view (looking along +Y) = (90,0,0)."""
    win, a, r, sp = v3d()
    rv = sp.region_3d
    rv.view_perspective = 'ORTHO' if ortho else 'PERSP'
    rv.view_rotation = mathutils.Euler([math.radians(x) for x in rot_euler_deg], 'XYZ').to_quaternion()
    rv.view_location = mathutils.Vector(center)
    rv.view_distance = dist

def shot(path):
    win, a, r, sp = v3d()
    with bpy.context.temp_override(window=win, screen=win.screen, area=a, region=r):
        bpy.ops.wm.redraw_timer(type='DRAW_WIN_SWAP', iterations=1)
    with bpy.context.temp_override(window=win, screen=win.screen, area=a, region=r):
        bpy.ops.screen.screenshot_area(filepath=path)
    return path

def only_visible(names):
    for ob in bpy.data.objects:
        vis = ob.name in names
        ob.hide_set(not vis); ob.hide_viewport = not vis
