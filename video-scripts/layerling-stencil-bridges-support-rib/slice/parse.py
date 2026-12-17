import re,sys,json,collections
gc=sys.argv[1]; layers=[]; cur=None; feat=""; x=y=0.0
for ln in open(gc,encoding="utf8",errors="ignore"):
    if ln.startswith("; FEATURE:"): feat=ln.split(":",1)[1].strip(); continue
    if ln.startswith("; Z_HEIGHT:"): cur={"z":float(ln.split(":")[1]),"segs":[]}; layers.append(cur); continue
    if not ln.startswith(("G1","G0")): continue
    m=dict((k,float(v)) for k,v in re.findall(r"([XYE])(-?[\d.]+)",ln.split(";")[0]))
    nx,ny=m.get("X",x),m.get("Y",y)
    if cur is not None and m.get("E",0)>0 and ln.startswith("G1"): cur["segs"].append([feat,round(x,2),round(y,2),round(nx,2),round(ny,2)])
    x,y=nx,ny
print("layers",len(layers),"maxz",layers[-1]["z"])
c=collections.Counter(s[0] for l in layers for s in l["segs"]); print(c)
xs=[v for l in layers for s in l["segs"] for v in (s[1],s[3])]; ys=[v for l in layers for s in l["segs"] for v in (s[2],s[4])]
print("x",min(xs),max(xs),"y",min(ys),max(ys))
for l in layers[:25]: print(l["z"], len(l["segs"]), collections.Counter(s[0] for s in l["segs"]).most_common(4))
json.dump(layers,open(sys.argv[2],"w"))
