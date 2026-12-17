import json,os,sys
from PIL import Image,ImageDraw,ImageFont
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
F=lambda s: ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf",s)
def band(name):
    L=json.load(open(name)); res=[]
    for l in L:
        z=round(l["z"],2)
        if z>17.4: break
        wx=141.86-(z-0.6); pts=[]
        for f,a,b,c,e in l["segs"]:
            n=max(1,int(max(abs(c-a),abs(e-b))/0.04))
            seg=[]
            for i in range(n+1):
                x=a+(c-a)*i/n; y=b+(e-b)*i/n
                if 127.7<y<128.3: seg.append(x)
            if not seg: continue
            br = z>1.0 and any(wx+0.2<x<wx+0.45 for x in seg)
            lo,hi=min(seg),max(seg)
            if br: pts.append((wx-0.6,wx+0.75,"B",True)); continue
            if lo<wx+0.3: pts.append((lo,min(hi,wx+0.3),"R",False))
            if hi>wx+0.3: pts.append((max(lo,wx+0.3),hi,"P" if "infill" not in f.lower() else "PI",False))
        res.append((z,pts))
    return res
A=band("layers.json"); B=band("layers2.json")
W,H=1920,1080; PW=900; k=46; X0=125.0; Z0=0; PH=17.4*k
def col(f,br):
    if br: return (255,236,60)
    return {"R":(47,174,106),"P":(232,135,58),"PI":(150,85,45)}.get(f,(120,120,120))
def panel(img,d,data,n,ox,oy,title,note):
    d.rounded_rectangle([ox-10,oy-10,ox+PW+10,oy+PH+10],18,fill=(30,34,41))
    for z,pts in data[:n]:
        top=z==data[n-1][0]
        for x0,x1,f,br in pts:
            px0=ox+(x0-X0)*k-0.21*k; px1=ox+(x1-X0)*k+0.21*k
            if px1<ox or px0>ox+PW: continue
            px0=max(px0,ox); px1=min(px1,ox+PW)
            pz=oy+PH-(z-Z0)*k
            c=col(f,br)
            if br: d.rectangle([px0,pz-3,px1,pz+0.2*k+2],fill=c)
            else: d.rectangle([px0,pz,px1,pz+0.2*k-1],fill=c)
    for z,pts in data[:n]:
        if any(br for *_,br in pts):
            wx=141.86-(z-0.6); cx=ox+(wx+0.35-X0)*k; cy=oy+PH-z*k
            d.ellipse([cx-38,cy-38,cx+38,cy+38],outline=(255,236,60),width=5)
    for t,x,zz in (("RIB",127.2,4.0),("PART",138.5,14.5)):
        if data[n-1][0]<zz: continue
        d.text((ox+(x-X0)*k,oy+PH-zz*k),t,font=F(40),fill=(255,255,255),stroke_width=4,stroke_fill=(20,22,28))
    z=data[n-1][0]; pz=oy+PH-z*k
    d.line([ox-10,pz,ox+PW+10,pz],fill=(255,255,255),width=2)
    tw=d.textlength(title,font=F(34)); d.text((ox+PW/2-tw/2,oy+PH+24),title,font=F(34),fill=(255,255,255))
    tw=d.textlength(note,font=F(30)); d.text((ox+PW/2-tw/2,oy+PH+68),note,font=F(30),fill=(60,220,120) if "PRINT" in note else (255,110,100))
N=min(len(A),len(B)); fps=30; build=7*fps; hold=5*fps
for fr in range(build+hold):
    n=max(1,min(N,int(N*fr/build)+1))
    img=Image.new("RGB",(W,H),(38,43,51)); d=ImageDraw.Draw(img)
    full = n>=N
    panel(img,d,A,n,40,40,"WALL GENERATOR: CLASSIC (BAMBU DEFAULT)","NO BRIDGES IN THE SLICE" if full else "")
    panel(img,d,B,n,980,40,"WALL GENERATOR: ARACHNE","EVERY BRIDGE PRINTS" if full else "")
    z=A[n-1][0]; s=f"LAYER {n} · {z:.1f} MM"; tw=d.textlength(s,font=F(28))
    d.rounded_rectangle([W/2-tw/2-16,46,W/2+tw/2+16,92],12,fill=(20,22,28)); d.text((W/2-tw/2,50),s,font=F(28),fill=(255,255,255))
    s2="SIDE CUT THROUGH THE SLICED FILE · BAMBU STUDIO · 0.20 MM LAYERS · 0.4 MM NOZZLE"; tw=d.textlength(s2,font=F(26)); d.text((W/2-tw/2,1010),s2,font=F(26),fill=(170,178,190))
    img.save(f"{OUT}/f{fr:04d}.png")
print("frames",build+hold,"N",N)




