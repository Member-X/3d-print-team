import json, glob, os
from PIL import Image, ImageDraw
files=sorted(glob.glob("paths/*.json")); S=300; cols=4; rows=(len(files)+cols-1)//cols
img=Image.new("RGB",(cols*S,rows*(S+30)),(16,24,48)); d=ImageDraw.Draw(img)
for i,f in enumerate(files):
    J=json.load(open(f)); L=[l for l in J["layers"] if l["infill"]]; lay=L[len(L)//2]
    pts=[p for s in lay["walls"]+lay["infill"] for p in s]; xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
    x0,y0,sc=min(xs),min(ys),(S-30)/max(max(xs)-min(xs),max(ys)-min(ys))
    ox,oy=(i%cols)*S+15,(i//cols)*(S+30)+15
    T=lambda p:(ox+(p[0]-x0)*sc, oy+(S-30)-(p[1]-y0)*sc)
    for s in lay["walls"]: d.line([T(p) for p in s],fill=(90,110,150),width=2)
    for s in lay["infill"]: d.line([T(p) for p in s],fill=(255,190,60),width=2)
    d.text((ox,oy+S-22),f'{J["pattern"]}  z={lay["z"]}',fill=(230,230,230))
img.save("contact_sheet.png"); print(img.size)
