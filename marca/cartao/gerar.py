# Cartão de visita PEXUS — arquivo de impressão feito a partir do modelo escolhido pelo Pedro (29/12/2026).
# Fonte: imagem do modelo (uploads). Troca o QR ilustrativo pelo QR real do WhatsApp, amplia 3x,
# alonga só faixas de fundo para padronizar a altura, e adiciona 3 mm de sangria.
# Uso: python3 gerar.py modelo-escolhido.png
import sys, io, segno
from PIL import Image, ImageOps, ImageFilter, ImageDraw
src=Image.open(sys.argv[1]).convert('RGB')
def bands(im,spec):
    # spec: lista de (y0,y1,nova_altura) em ordem; o resto fica igual
    parts=[];y=0
    for y0,y1,n in spec:
        parts.append(im.crop((0,y,im.width,y0)));parts.append(im.crop((0,y0,im.width,y1)).resize((im.width,n),Image.LANCZOS));y=y1
    parts.append(im.crop((0,y,im.width,im.height)))
    h=sum(p.height for p in parts);o=Image.new('RGB',(im.width,h));yy=0
    for p in parts: o.paste(p,(0,yy));yy+=p.height
    return o
top=src.crop((259,34,1278,502))   # contato (471 px)
bot=src.crop((259,531,1278,969))  # logo (441 px)
top=bands(top,[(450,468,34)])                 # mais respiro abaixo do texto do QR
H=top.height
extra=H-bot.height;a=extra//2
bot=bands(bot,[(0,80,80+a),(383,438,55+extra-a)])
S=3
up=lambda im: im.resize((im.width*S,im.height*S),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.5,50,2))
top,bot=up(top),up(bot)
q=segno.make('https://wa.me/5521997990386?text=Ol%C3%A1%2C%20vim%20pelo%20cart%C3%A3o',error='m')
buf=io.BytesIO();q.save(buf,kind='png',scale=20,border=2,dark='#0B1220',light='#FFFFFF');buf.seek(0)
x0,y0,x1,y1=[v*S for v in (439-259,294-34,569-259,421-34)]
side=min(x1-x0,y1-y0);qi=Image.open(buf).convert('RGB').resize((side,side),Image.NEAREST)
m=Image.new('L',(side,side),0);ImageDraw.Draw(m).rounded_rectangle((0,0,side-1,side-1),radius=side//14,fill=255)
top.paste(qi,((x0+x1)//2-side//2,(y0+y1)//2-side//2),m)
pxmm=top.width/90;bl=round(3*pxmm)
def bleed(im):
    w,h=im.size;o=Image.new('RGB',(w+2*bl,h+2*bl));o.paste(im,(bl,bl))
    o.paste(ImageOps.mirror(im.crop((0,0,bl,h))),(0,bl));o.paste(ImageOps.mirror(im.crop((w-bl,0,w,h))),(w+bl,bl))
    o.paste(ImageOps.flip(o.crop((0,bl,w+2*bl,2*bl))),(0,0));o.paste(ImageOps.flip(o.crop((0,h,w+2*bl,h+bl))),(0,h+bl))
    return o
F,V=bleed(bot),bleed(top)
print('corte: 90 x %.1f mm | arquivo: %.1f x %.1f mm | %d dpi'%(top.height/pxmm,F.width/pxmm,F.height/pxmm,pxmm*25.4))
F.save('cartao-visita-pexus.pdf',save_all=True,append_images=[V],resolution=pxmm*25.4)
for n,im in (('frente',F),('verso',V)):
    p=im.crop((bl,bl,im.width-bl,im.height-bl));p.thumbnail((1400,1400));p.save(f'preview-{n}.png')
    g=im.copy();ImageDraw.Draw(g).rectangle((bl,bl,im.width-bl,im.height-bl),outline=(242,157,56),width=6);g.thumbnail((1100,1100));g.save(f'/tmp/claude-0/s/079330293583/scratchpad/g-{n}.png')
