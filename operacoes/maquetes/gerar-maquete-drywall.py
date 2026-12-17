import sys
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
src=sys.argv[1];out=sys.argv[2]
im=Image.open(src).convert('RGB');a=np.array(im).astype(float)
def samp(x,y,r=12): return a[y-r:y+r,x-r:x+r].reshape(-1,3).mean(0)
L=samp(300,1050);R=samp(1200,1050);T=samp(760,820)
print(L,R,T)
X0,X1,Y0,Y1=342,1148,848,1262
H,W=Y1-Y0,X1-X0
xs=np.linspace(0,1,W)[None,:,None];ys=np.linspace(0,1,H)[:,None,None]
Lb=L*1.05;Rb=L*0.95
base=Lb*(1-xs)+Rb*xs
base=base*(0.985+0.03*ys)
base[:14]*=np.linspace(0.9,1,14)[:,None,None]
base+=np.random.normal(0,1.6,base.shape)
a[Y0:Y1,X0:X1]=base
# aresta inferior do drywall (face de baixo levemente mais clara) e sombra
a[Y1:Y1+6,X0:X1]=np.clip(base[-1]*1.03,0,255)
for k in range(10):
    a[Y1+6+k,X0:X1]=a[Y1+6+k,X0:X1]*(0.86+0.014*k)
img=Image.fromarray(np.clip(a,0,255).astype('uint8'))
# varão da cortina logo abaixo do drywall
S=3;ov=Image.new('RGBA',(img.width*S,img.height*S),(0,0,0,0));d=ImageDraw.Draw(ov)
ry=(Y1+26)*S
d.rounded_rectangle([ (X0+20)*S, ry-7*S, (X1-14)*S, ry+7*S],radius=7*S,fill=(150,150,152,255))
d.rectangle([ (X0+20)*S, ry-7*S, (X1-14)*S, ry-3*S],fill=(205,205,208,255))
for bx in (X0+30,X1-26):
    d.rounded_rectangle([(bx-10)*S,(Y1+8)*S,(bx+10)*S,(ry+10*S)],radius=4*S,fill=(120,120,124,255))
for cx in range(880,1135,32):
    d.ellipse([(cx-11)*S,ry-12*S,(cx+11)*S,ry+12*S],outline=(110,110,114,255),width=4*S)
# evaporadora
ex0,ey0,ew,eh=470,985,560,190
sh=Image.new('RGBA',ov.size,(0,0,0,0));sd=ImageDraw.Draw(sh)
sd.rounded_rectangle([(ex0+8)*S,(ey0+14)*S,(ex0+ew+8)*S,(ey0+eh+16)*S],radius=26*S,fill=(0,0,0,70))
sh=sh.filter(ImageFilter.GaussianBlur(14*S))
ov=Image.alpha_composite(sh,ov);d=ImageDraw.Draw(ov)
d.rounded_rectangle([ex0*S,ey0*S,(ex0+ew)*S,(ey0+eh)*S],radius=24*S,fill=(246,247,248,255),outline=(205,207,210,255),width=2*S)
# brilho superior e faixa frontal
d.rounded_rectangle([(ex0+6)*S,(ey0+6)*S,(ex0+ew-6)*S,(ey0+60)*S],radius=20*S,fill=(252,252,253,255))
d.line([(ex0+14)*S,(ey0+128)*S,(ex0+ew-14)*S,(ey0+128)*S],fill=(214,216,220,255),width=2*S)
# saída de ar (aleta)
d.rounded_rectangle([(ex0+30)*S,(ey0+142)*S,(ex0+ew-30)*S,(ey0+176)*S],radius=12*S,fill=(58,62,68,255))
d.rounded_rectangle([(ex0+34)*S,(ey0+160)*S,(ex0+ew-34)*S,(ey0+174)*S],radius=7*S,fill=(232,234,236,255))
# display
d.rounded_rectangle([(ex0+ew-120)*S,(ey0+82)*S,(ex0+ew-56)*S,(ey0+108)*S],radius=6*S,fill=(238,240,242,255))
for i,ch in enumerate([(ex0+ew-110),(ex0+ew-86)]):
    d.text((ch*S,(ey0+80)*S),'',fill=(80,170,255,255))
d.ellipse([(ex0+ew-50)*S,(ey0+90)*S,(ex0+ew-42)*S,(ey0+98)*S],fill=(90,200,255,255))
ov=ov.resize(img.size,Image.LANCZOS)
img=Image.alpha_composite(img.convert('RGBA'),ov).convert('RGB')
# display digits "24"
dd=ImageDraw.Draw(img)
try:
    from PIL import ImageFont
    f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
    dd.text((ex0+ew-112,ey0+82),'24',font=f,fill=(70,160,240))
except Exception as e: print(e)
img.save(out,quality=93)
