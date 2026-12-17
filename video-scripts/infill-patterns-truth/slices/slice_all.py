"""Slice a 40x40x20 mm block once per infill pattern with Bambu Studio's CLI (P2S, 0.20mm Standard, Generic PLA),
then pull each layer's sparse-infill and wall paths out of the G-code into paths/<pattern>.json for Remotion."""
import json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); EXE = r"C:\Program Files\Bambu Studio\bambu-studio.exe"
PATTERNS = sys.argv[1:] or ["zig-zag","alignedrectilinear","grid","triangles","tri-hexagon","honeycomb","cubic","adaptivecubic","gyroid","concentric","lightning","crosshatch"]
DENS = "20%"
def box(x,y,z):
    v=[(a,b,c) for a in(0,x) for b in(0,y) for c in(0,z)]; s="solid b\n"
    for q in [(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)]:
        for t in((q[0],q[1],q[2]),(q[0],q[2],q[3])):
            s+="facet normal 0 0 0\nouter loop\n"+"".join(f"vertex {v[i][0]} {v[i][1]} {v[i][2]}\n" for i in t)+"endloop\nendfacet\n"
    open(os.path.join(HERE,"block.stl"),"w").write(s+"endsolid b\n")
box(40,40,20)
base = json.load(open(os.path.join(HERE,"process.json"),encoding="utf8"))
os.makedirs(os.path.join(HERE,"paths"),exist_ok=True)
def parse(gc):
    layers=[]; cur=None; feat=""; x=y=0.0; z=0.0
    for ln in open(gc,encoding="utf8",errors="ignore"):
        if ln.startswith("; FEATURE:"): feat=ln.split(":",1)[1].strip(); continue
        if ln.startswith("; Z_HEIGHT:"): z=float(ln.split(":")[1]); cur={"z":z,"infill":[],"walls":[]}; layers.append(cur); continue
        if not ln.startswith(("G1","G0","G2","G3")): continue
        m=dict((k,float(v)) for k,v in re.findall(r"([XYE])(-?[\d.]+)",ln.split(";")[0]))
        nx,ny=m.get("X",x),m.get("Y",y)
        if cur is not None and m.get("E",0)>0 and ln.startswith("G1"):
            key="infill" if feat=="Sparse infill" else "walls" if "wall" in feat.lower() else None
            if key:
                L=cur[key]
                if L and L[-1][-1]==[round(x,2),round(y,2)]: L[-1].append([round(nx,2),round(ny,2)])
                else: L.append([[round(x,2),round(y,2)],[round(nx,2),round(ny,2)]])
        x,y=nx,ny
    return layers
for p in PATTERNS:
    d=dict(base); d["sparse_infill_pattern"]=p; d["sparse_infill_density"]=DENS
    pj=os.path.join(HERE,"process_tmp.json"); json.dump(d,open(pj,"w",encoding="utf8"))
    out=os.path.join(HERE,"out",p); os.makedirs(out,exist_ok=True)
    r=subprocess.run([EXE,"--arrange","1","--slice","0","--load-settings",os.path.join(HERE,"machine.json")+";"+pj,"--load-filaments",os.path.join(HERE,"filament.json"),"--outputdir",out,"--export-3mf",f"{p}.3mf",os.path.join(HERE,"block.stl")],capture_output=True)
    gc=os.path.join(out,"plate_1.gcode")
    if r.returncode!=0 or not os.path.exists(gc): print(f"FAIL {p} exit {r.returncode}"); continue
    L=parse(gc); n=sum(1 for l in L if l["infill"])
    json.dump({"pattern":p,"density":DENS,"slicer":"Bambu Studio CLI","printer":"P2S 0.4","layers":L},open(os.path.join(HERE,"paths",f"{p}.json"),"w"))
    print(f"OK {p}: {len(L)} layers, {n} with sparse infill",flush=True)
