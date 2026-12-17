import json,sys,os,math
from PIL import Image,ImageDraw
L=json.load(open(sys.argv[1])); out=sys.argv[2]; mode=sys.argv[3]
COL={"Outer wall":(255,138,31),"Inner wall":(255,210,74),"Sparse infill":(176,48,58),"Internal solid infill":(196,68,138),"Top surface":(232,68,58),"Bottom surface":(108,124,255),"Brim":(63,174,106),"Floating vertical shell":(255,138,31),"Gap infill":(240,240,240)}
CX,CY=133,128
def frame(n,path,azim=-60,elev=25,scale=14,cz=10,shift=(0,0),hi=False,W=1920,H=1080):
    S=2; img=Image.new("RGB",(W*S,H*S),(38,43,51)); d=ImageDraw.Draw(img)
    a=math.radians(azim); e=math.radians(elev); ca,sa,ce,se=math.cos(a),math.sin(a),math.cos(e),math.sin(e)
    def P(x,y,z):
        x-=CX; y-=CY; z-=cz
        rx=x*ca-y*sa; ry=x*sa+y*ca
        sx=rx; sy=-(z*ce - ry*se)
        return ((W/2+shift[0]+sx*scale)*S,(H/2+shift[1]+sy*scale)*S), ry
    for i,l in enumerate(L[:n]):
        z=l["z"]; top=i==n-1
        items=[]
        for f,x0,y0,x1,y1 in l["segs"]:
            p0,d0=P(x0,y0,z); p1,d1=P(x1,y1,z); items.append((-(d0+d1),p0,p1,COL.get(f,(150,150,150))))
        items.sort(key=lambda t:t[0])
        for _,p0,p1,c in items:
            if not top: c=tuple(int(v*0.78) for v in c)
            d.line([p0,p1],fill=c,width=int(max(2,0.42*scale)*S/1.2) if top else int(max(2,0.42*scale)*S/1.2))
    img=img.resize((W,H),Image.LANCZOS); img.save(path)
if mode=="test":
    for a in (-60,30,120,210): frame(100,os.path.join(out,f"t{a}.png"),azim=a)
