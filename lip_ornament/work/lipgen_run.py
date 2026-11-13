# Pipeline driver. Each step stores its results in bpy.app.driver_namespace['LIP'] and saves the .blend.
import bpy, importlib, numpy as np, time
import lipgen_2d as L, lipgen_teeth as T, lipgen_body as Bd, lipgen_mesh as M, lipgen_shells as SHm
import lipgen_feat as FT, lipgen_inserts as I

WORK = r"H:\ClaudeStuff\3d-print-team\lip_ornament\work"

def ns():
    return bpy.app.driver_namespace.setdefault("LIP", {})

def reload_all():
    for m in (L, T, Bd, M, SHm, FT, I):
        importlib.reload(m)

def coll(name):
    return bpy.data.collections[name]

def mat(name, rgba):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.diffuse_color = rgba
    return m

def step_2d(u_cap):
    N = ns(); L.P['u_cap'] = u_cap
    poly, mouthr2 = L.build_outline(); N['poly'] = poly; N['mouthr2'] = mouthr2
    wp, info, edges = L.build_window(mouthr2, T); N['window'] = wp; N['win_info'] = info
    F = L.fit_front(L.build_fields(poly, wp, edges)); N['F'] = F
    np.save(WORK + r"\outline_poly.npy", poly); np.save(WORK + r"\window_poly.npy", wp)
    sel = np.abs(poly[:, 0] - u_cap) < 0.5
    v_np = float(poly[sel, 1].min())
    N['cap'] = dict(u=u_cap, X=u_cap - 57.15, Z_np=91.4 - v_np, Z_seat=91.4 - v_np - 1.0)
    return dict(v_np=v_np, tip_r=L.tip_radius(poly), AU=F['AU'], AL=F['AL'], win=info)

def step_body():
    N = ns(); F = N['F']
    vs = 0.25; Ys = np.arange(-34.0, 18.0 + 1e-6, vs)
    B = Bd.body_field(F, Ys); origin = (float(F['X'][0]), float(Ys[0]), float(F['Z'][0]))
    G = dict(vs=vs, Ys=Ys, origin=origin, shape=B.shape); N['grid3'] = G
    pts, tris, quads = M.field_to_polys(B, vs, origin); del B
    ob = M.make_object("BODY", pts, tris, quads, coll('WORK')); M.fix_orientation(ob); ob.hide_viewport = True
    st = M.mesh_stats(ob)
    D = M.levelset_dense(ob, vs, origin, G['shape'], half_width_mm=9.0)
    D = SHm.blur3(D, 2.0).astype(np.float32)
    N['D3'] = SHm.outer_mods(D, G, N['cap'])
    return st

def ledge_pegs(sdw_target=2.6):
    N = ns(); F = N['F']; sdW = F['sdW']; X = F['X']; Z = F['Z']
    def ledge_peg(u, side):
        ix = np.argmin(np.abs(X - (u - 57.15))); col = sdW[ix]
        cand = np.nonzero(np.abs(col - sdw_target) < 0.13)[0]
        iz = cand.max() if side == 'top' else cand.min()
        return (float(X[ix]), float(Z[iz]))
    N['lpegs'] = {"upper": [ledge_peg(45, 'top'), ledge_peg(84, 'top')], "lower": [ledge_peg(38, 'bot'), ledge_peg(80, 'bot')]}
    return N['lpegs']

def step_shells(peg_specs=((9.0, 61.0), (40.0, 10.0), (80.0, 2.0), (107.0, 8.0), (63.0, 91.0))):
    N = ns(); F = N['F']; G = N['grid3']; cap = N['cap']
    pegs = SHm.peg_positions(F, list(peg_specs)); N['pegs'] = pegs
    sdW = F['sdW']
    ledge_pegs(2.0)
    Ff, Fb = SHm.shell_fields(N['D3'], G, F, cap, pegs, N['lpegs']['upper'] + N['lpegs']['lower'], sdW.astype(np.float32))
    res = {}
    fu = mat("Fuchsia", (0.85, 0.02, 0.3, 1))
    for name, fld in (("FRONT_raw", Ff), ("BACK_raw", Fb)):
        pts, tris, quads = M.field_to_polys(fld, G['vs'], G['origin'])
        ob = M.make_object(name, pts, tris, quads, coll('WORK')); M.fix_orientation(ob)
        M.drop_small_pieces(ob); ob.data.materials.append(fu); ob.hide_viewport = True
        res[name] = M.mesh_stats(ob)
    return res

def step_shell_features():
    N = ns(); cap = N['cap']; f = FT.FIT; c = coll('WORK')
    Ylr = SHm.SH['Y_lr']
    mes = [FT.revolve_y("p", FT.peg_profile(f['shell_peg_d'] / 2, -1.0, f['shell_peg_h'], f['shell_peg_chamfer']), px, pz) for (px, pz) in N['pegs']]
    mes += [FT.revolve_y("lp", FT.peg_profile(f['ins_peg_d'] / 2, Ylr - 1.0, Ylr + f['ins_peg_h'], f['ins_peg_chamfer']), px, pz)
            for (px, pz) in N['lpegs']['upper'] + N['lpegs']['lower']]
    add = FT.join_meshes("CUT_front_add", mes, c)
    sub = FT.join_meshes("CUT_back_sockets", [FT.revolve_y("s", FT.socket_profile(f['shell_sock_d'] / 2, 0.0, f['shell_sock_depth'], f['sock_mouth_chamfer'], +1), px, pz) for (px, pz) in N['pegs']], c)
    dpoly = FT.diamond_poly(f['cap_flats'], f['cap_trunc_flat'], extra=(f['cap_sock_flats'] - f['cap_flats']) / 2)
    dia = FT.join_meshes("CUT_cap_socket", [FT.prism_z("d", dpoly, cap['X'], 0.0, cap['Z_seat'] - f['cap_sock_depth'], cap['Z_seat'] + 4.0)], c)
    for o in (add, sub, dia): o.hide_viewport = True
    fr = bpy.data.objects['FRONT_raw']; bk = bpy.data.objects['BACK_raw']
    f1 = FT.boolean(fr, add, 'UNION', "FRONT_tmp", c)
    f2 = FT.boolean(f1, dia, 'DIFFERENCE', "FRONT_SHELL", c); bpy.data.objects.remove(f1, do_unlink=True)
    b1 = FT.boolean(bk, sub, 'DIFFERENCE', "BACK_tmp", c)
    b2 = FT.boolean(b1, dia, 'DIFFERENCE', "BACK_SHELL", c); bpy.data.objects.remove(b1, do_unlink=True)
    res = {}
    for o in (f2, b2):
        for p in o.data.polygons: p.use_smooth = True
        res[o.name] = M.mesh_stats(o)
    return res

def step_prep_inserts():
    N = ns(); N['P2'] = I.prep2d(N['window'])
    return True

def step_insert(jaw):
    N = ns(); P2 = N['P2']
    pegs = N['lpegs']['upper'] if jaw == 'U' else N['lpegs']['lower']
    fld = I.insert_field(P2, jaw, pegs)
    origin = (float(P2['X'][0]), float(P2['Y'][0]), float(P2['Z'][0]))
    pts, tris, quads = M.field_to_polys(fld, I.INS['vs'], origin); del fld
    name = "UPPER_raw" if jaw == 'U' else "LOWER_raw"
    ob = M.make_object(name, pts, tris, quads, coll('WORK')); M.fix_orientation(ob)
    dropped = M.drop_small_pieces(ob, 200)
    ob.data.materials.append(mat("White", (0.95, 0.95, 0.93, 1)) if jaw == 'U' else mat("Gold", (0.85, 0.6, 0.1, 1)))
    for p in ob.data.polygons: p.use_smooth = True
    st = M.mesh_stats(ob); st['dropped'] = dropped
    return st
