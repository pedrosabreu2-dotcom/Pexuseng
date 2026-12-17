import sys
import numpy as np
from PIL import Image,ImageFilter
SRC='/root/.claude/uploads/1fab2901-0bf6-5b3c-beee-80028299e62e/9c5c80d8-image.jpg'
EV='/home/user/Pexuseng/conteudo/servicos-semana-14-dez/fotos/midea12-suite.jpg'
out=sys.argv[1]
im=Image.open(SRC).convert('RGB');A=np.array(im).astype(float)
X0,X1,Y0,Y1=388,1150,852,1262   # vão da janela: teto -> barra horizontal
def smooth1d(v,k=31):
    pad=k//2;vp=np.pad(v,((pad,pad),(0,0)),mode='edge')
    ker=np.ones(k)/k
    return np.stack([np.convolve(vp[:,c],ker,mode='valid') for c in range(3)],1)
def med(arr): return np.median(arr,axis=1)
top=smooth1d(med(A[Y0-6:Y0-2,X0:X1].transpose(1,0,2)))            # linha do teto
left=smooth1d(med(A[Y0:Y1,X0-6:X0-2]))                             # parede esquerda
right=smooth1d(med(A[Y0:Y1,X1+3:X1+7]))                            # parede direita
H,W=Y1-Y0,X1-X0
bot=np.linspace(left[-1],right[-1],W)
u=np.linspace(0,1,W)[None,:,None];v=np.linspace(0,1,H)[:,None,None]
T=top[None];B=bot[None];L=left[:,None];R=right[:,None]
c00,c10,c01,c11=top[0],top[-1],bot[0],bot[-1]
P=(1-v)*T+v*B+(1-u)*L+u*R-((1-u)*(1-v)*c00+u*(1-v)*c10+(1-u)*v*c01+u*v*c11)
# "pintado de branco": puxa um pouco para o branco sem perder a luz do ambiente
yy,xx=np.mgrid[0:H,0:W]
dist=np.minimum(np.minimum(xx,W-1-xx),yy).astype(float)
w=np.clip(dist/90,0,1);w=(w*w*(3-2*w))[:,:,None]
P*=(1.0+0.05*w+0.02*v)
P+=np.random.normal(0,2.0,P.shape)
A[Y0:Y1,X0:X1]=P
# juntas de canto (teto e paredes) bem suaves
for k,f in enumerate([0.94,0.97,0.99]):
    A[Y0+k,X0:X1]*=f
    A[Y0:Y1,X0+k]*=f
# face inferior do drywall (vista de baixo) + sombra no caixilho
und=7
A[Y1:Y1+und,X0:X1]=np.clip(A[Y1-1,X0:X1]*1.06,0,255)
A[Y1+und-1,X0:X1]*=0.88
for k in range(6):
    A[Y1+und+k,X0:X1]*=0.88+0.02*k
img=Image.fromarray(np.clip(A,0,255).astype('uint8'))
# trilho original da cortina, reaproveitado embaixo do drywall
rail=im.crop((X0,884,X1,914))
img.paste(rail,(X0,Y1+und+2))
# ---- evaporadora (foto real) ----
ev=Image.open(EV).convert('RGB').crop((908,228,1332,420));E=np.array(ev).astype(float)
m=((E[:,:,2]-E[:,:,0])>-2)&(E.mean(2)>60) | (E.mean(2)<70)
mask=np.zeros(m.shape)
rows=np.where(m.sum(1)>m.shape[1]*0.5)[0]
for y in range(rows.min(),rows.max()+1):
    xs=np.where(m[y])[0]
    if len(xs)>m.shape[1]*0.4: mask[y,max(xs.min(),4):min(xs.max()+1,m.shape[1]-4)]=1
mk=Image.fromarray((mask*255).astype('uint8')).filter(ImageFilter.MinFilter(7)).filter(ImageFilter.GaussianBlur(1.6))
# balanço de branco: corpo da evaporadora -> branco quente da cena
body=E[30:100,60:360].reshape(-1,3).mean(0)
target=np.array([236,234,226.])
E=np.clip(E*(target/body),0,255)
ev=Image.fromarray(E.astype('uint8'))
sc=540/ev.width;nw,nh=int(ev.width*sc),int(ev.height*sc)
ev=ev.resize((nw,nh),Image.LANCZOS);mk=mk.resize((nw,nh),Image.LANCZOS)
ex=(X0+X1)//2-nw//2-10;ey=Y0+112
# sombra de contato
sh=Image.new('L',img.size,0);shm=mk.point(lambda p:int(p*0.55))
sh.paste(shm,(ex+6,ey+12));sh=sh.filter(ImageFilter.GaussianBlur(16))
dark=Image.new('RGB',img.size,(70,66,58))
img=Image.composite(dark,img,sh.point(lambda p:int(p*0.6)))
img.paste(ev,(ex,ey),mk)
img.save(out,quality=94)
print(ex,ey,nw,nh)
