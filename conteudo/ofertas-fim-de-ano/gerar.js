// Carrossel "Ofertas de fim de ano" (28/12/2026) — gera 13 PNG 1080x1350 para o feed do Instagram.
// Uso: node gerar.js   (Playwright pré-instalado)
const {chromium}=require('playwright');const fs=require('fs');
const OUT=__dirname;const F='file://'+OUT+'/fotos/';const FONTS='file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/';
const LOGO='file:///home/user/Pexuseng/conteudo/carrossel-institucional/_logo.png';
const css=`@font-face{font-family:A;src:url(${FONTS}anton.woff2)}
@font-face{font-family:M;font-weight:900;src:url(${FONTS}montserrat-latin-900-normal.woff2)}
@font-face{font-family:M;font-weight:700;src:url(${FONTS}montserrat-latin-700-normal.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;background:#000;color:#EAF4FB;font-family:M;font-weight:700;overflow:hidden;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 115%,#0F2A4D 0%,#060E1A 55%,#000 80%)}
.pad{position:absolute;inset:0;padding:80px 72px;display:flex;flex-direction:column}
.eb{font-weight:900;font-size:28px;letter-spacing:5px;color:#38D3FF;text-transform:uppercase}
h1{font-family:A;font-weight:400;font-size:128px;line-height:1.02;margin-top:18px}
h2{font-family:A;font-weight:400;font-size:84px;line-height:1.04;margin-top:14px}
.hl{color:#38D3FF}.am{color:#F29D38}
.foot{position:absolute;left:72px;right:72px;bottom:56px;display:flex;justify-content:space-between;align-items:center;font-size:26px;color:#9FB3C8}
.dots{display:flex;gap:10px}.dots i{width:13px;height:13px;border-radius:7px;background:#2A3B52;display:block}.dots i.on{background:#38D3FF;width:38px}
.ph{position:relative;border-radius:30px;overflow:hidden;border:2px solid rgba(56,211,255,.30);box-shadow:0 24px 60px rgba(0,0,0,.55)}
.lg{mix-blend-mode:lighten}
.mdl{list-style:none;padding:0;margin-top:20px;display:flex;flex-direction:column;gap:12px}
.mdl li{display:flex;gap:18px;align-items:center;background:rgba(56,211,255,.07);border:2px solid rgba(56,211,255,.22);border-radius:20px;padding:14px 22px}
.mdl .loc{flex:none;width:200px;font-size:22px;letter-spacing:2px;text-transform:uppercase;color:#38D3FF;font-weight:900}
.mdl .m{font-size:29px;line-height:1.2;color:#EAF4FB}.mdl .m small{display:block;font-size:22px;color:#9FB3C8;letter-spacing:1px;margin-top:4px}
.grid{display:grid;gap:12px}
.ph img{width:100%;height:100%;object-fit:cover;display:block}
.lb{position:absolute;left:18px;bottom:18px;background:rgba(6,14,26,.82);border:1.5px solid rgba(56,211,255,.45);color:#EAF4FB;font-size:24px;letter-spacing:2px;text-transform:uppercase;padding:10px 18px;border-radius:14px;font-weight:900}
.chips{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}
.chip{background:rgba(56,211,255,.10);border:2px solid rgba(56,211,255,.35);color:#BFEFFF;border-radius:40px;padding:8px 22px;font-size:26px;font-weight:900;letter-spacing:1px}
.chip.am{background:rgba(242,157,56,.14);border-color:rgba(242,157,56,.55);color:#F7C27D}
.ok{list-style:none;padding:0;margin-top:22px;display:flex;flex-direction:column;gap:12px}
.ok li{font-size:32px;line-height:1.25;display:flex;gap:16px;align-items:flex-start;color:#DCE8F2}
.ok li:before{content:'✓';flex:none;width:40px;height:40px;border-radius:20px;background:#3DFFA0;color:#05101E;font-weight:900;font-size:24px;display:flex;align-items:center;justify-content:center;margin-top:-2px}
.row{display:flex;gap:20px}
.card{background:rgba(56,211,255,.08);border:2px solid rgba(56,211,255,.25);border-radius:26px;padding:26px 30px;display:flex;gap:24px;align-items:center}
.num{font-family:A;font-size:58px;color:#38D3FF;min-width:58px;text-align:center}
.ct{font-size:36px;line-height:1.22}.ct small{display:block;font-size:26px;color:#9FB3C8;margin-top:6px}

.prod{position:relative;background:radial-gradient(ellipse at 50% 55%,#FFFFFF 0%,#FFF6DA 45%,#E9C877 100%);border-radius:34px;border:4px solid #F2C14E;display:flex;align-items:center;justify-content:center;overflow:visible;box-shadow:0 0 70px rgba(242,193,78,.45),0 24px 60px rgba(0,0,0,.6)}
.prod img{max-width:96%;max-height:96%;object-fit:contain;border-radius:28px}
.burst{position:absolute;top:-34px;right:-22px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE79A,#F2C14E 55%,#C98B1E);color:#3A1F00;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-12deg);box-shadow:0 10px 30px rgba(0,0,0,.5);border:5px solid #fff;font-family:A;font-size:44px;line-height:.95;text-align:center}
.burst small{font-family:M;font-weight:900;font-size:18px;letter-spacing:1px}
.gd{color:#F2C14E}
.pr{display:flex;flex-direction:column;gap:14px;margin-top:26px}
.pr .r{display:flex;align-items:center;gap:20px;background:linear-gradient(90deg,rgba(242,193,78,.16),rgba(242,193,78,.05));border:3px solid rgba(242,193,78,.7);border-radius:26px;padding:14px 28px;min-height:150px}
.pr .b{flex:none;font-family:A;font-size:64px;line-height:1;color:#fff}.pr .b small{display:block;font-family:M;font-size:22px;letter-spacing:1px;color:#BFEFFF;margin-top:8px;font-weight:900;text-transform:uppercase}
.pr .v{margin-left:auto;text-align:right}.pr .v b{display:block;font-family:A;font-weight:400;font-size:100px;color:#F2C14E;line-height:.95;text-shadow:0 0 24px rgba(242,193,78,.35)}.pr .v b i{font-style:normal;font-size:46px;margin-right:6px}.pr .v small{font-size:26px;color:#fff;font-weight:900}
.tag{position:absolute;bottom:118px;left:72px;right:72px;text-align:center;background:#F2C14E;color:#05101E;font-weight:900;font-size:21px;letter-spacing:1px;padding:12px 16px;border-radius:14px;white-space:nowrap}
`;
const N=13;
const foot=i=>`<div class="foot"><span>@pexus_eng_sol</span><div class="dots">${Array.from({length:N},(_,k)=>'<i class="'+(k+1==i?'on':'')+'"></i>').join('')}</div><span>${i<N?'arraste →':''}</span></div>`;
const ph=(src,h,lb,style='')=>`<div class="ph" style="${h?'height:'+h+'px;':''}${style}"><img src="${F+src}" style="${lb&&lb.f?'filter:'+lb.f+';':''}${lb&&lb.p?'object-position:'+lb.p:''}">${lb&&lb.t?`<span class="lb">${lb.t}</span>`:''}</div>`;
const S=[
`<div style="position:absolute;left:30px;right:30px;top:140px;height:560px;border-radius:34px;border:4px solid #F2C14E;box-shadow:0 0 80px rgba(242,193,78,.5);display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:6px;padding:10px;background:radial-gradient(ellipse at 50% 50%,#FFFFFF 0%,#FFF6DA 50%,#E9C877 100%)">
${['tcl-hw.jpg','midea-eco.jpg','gree-gside.jpg','springer-lite.jpg'].map(f=>`<div style="display:flex;align-items:center;justify-content:center;overflow:hidden;border-radius:22px"><img src="${F+f}" style="max-width:100%;max-height:100%;object-fit:contain"></div>`).join('')}</div>
<div class="burst" style="top:96px;right:24px;width:250px;height:250px;font-size:30px">A PARTIR DE<span style="font-size:62px;line-height:1">R$ 1.739</span><small>À VISTA</small></div>
<div class="pad" style="justify-content:flex-end;padding-bottom:140px">
<img class="lg" src="${LOGO}" style="position:absolute;top:36px;left:52px;width:340px">
<p class="eb gd" style="font-size:30px">Só até 30/12 · em até 10x</p>
<h1 style="font-size:140px;line-height:.98">OFERTAS DE<br><span class="gd">FIM DE ANO</span></h1>
<div class="chips"><span class="chip">TCL</span><span class="chip">Gree</span><span class="chip">Midea</span><span class="chip">Springer</span><span class="chip">Carrier</span></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:80px;margin-top:8px">TCL <span class="hl">BREEZEIN AI</span></h2>
<div class="prod" style="height:540px;margin-top:40px"><img src="${F}tcl-hw.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">9.000 BTUs<small>Só frio</small></span><span class="v"><b><i>R$</i>1.896</b><small>à vista · ou 10x de R$ 219,90</small></span></div><div class="r"><span class="b">12.000 BTUs<small>Só frio</small></span><span class="v"><b><i>R$</i>2.199</b><small>à vista · ou 10x de R$ 229,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:80px;margin-top:8px">GREE <span class="hl">G-SIDE</span></h2>
<div class="prod" style="height:540px;margin-top:40px"><img src="${F}gree-gside.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">9.000 BTUs<small>Só frio</small></span><span class="v"><b><i>R$</i>2.159</b><small>à vista · ou 10x de R$ 229,90</small></span></div><div class="r"><span class="b">9.000 BTUs<small>Quente e frio</small></span><span class="v"><b><i>R$</i>2.239</b><small>à vista · ou 10x de R$ 239,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:80px;margin-top:8px">GREE <span class="hl">G-TOP AUTO</span></h2>
<div class="prod" style="height:380px;margin-top:40px"><img src="${F}gree-gtop.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">18.000 BTUs<small>Quente e frio</small></span><span class="v"><b><i>R$</i>3.599</b><small>à vista · ou 10x de R$ 379,90</small></span></div><div class="r"><span class="b">24.000 BTUs<small>Quente e frio</small></span><span class="v"><b><i>R$</i>4.559</b><small>à vista · ou 10x de R$ 499,90</small></span></div><div class="r"><span class="b">30.000 BTUs<small>Quente e frio · cond. quadrada</small></span><span class="v"><b><i>R$</i>6.659</b><small>à vista · ou 10x de R$ 719,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:80px;margin-top:8px">MIDEA <span class="hl">AI ECOMASTER</span></h2>
<div class="prod" style="height:380px;margin-top:40px"><img src="${F}midea-eco.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">9.000 BTUs<small>Só frio</small></span><span class="v"><b><i>R$</i>2.049</b><small>à vista · ou 10x de R$ 219,90</small></span></div><div class="r"><span class="b">9.000 BTUs<small>Quente e frio</small></span><span class="v"><b><i>R$</i>2.299</b><small>à vista · ou 10x de R$ 242,90</small></span></div><div class="r"><span class="b">12.000 BTUs<small>Quente e frio</small></span><span class="v"><b><i>R$</i>2.689</b><small>à vista · ou 10x de R$ 284,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:80px;margin-top:8px">MIDEA <span class="hl">AI ECOMASTER</span></h2>
<div class="prod" style="height:540px;margin-top:40px"><img src="${F}midea-eco.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">18.000 BTUs<small>Quente e frio</small></span><span class="v"><b><i>R$</i>3.699</b><small>à vista · ou 10x de R$ 379,90</small></span></div><div class="r"><span class="b">24.000 BTUs<small>Quente e frio</small></span><span class="v"><b><i>R$</i>4.699</b><small>à vista · ou 10x de R$ 499,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:80px;margin-top:8px">SPRINGER MIDEA <span class="hl">LITE</span></h2>
<div class="prod" style="height:380px;margin-top:40px"><img src="${F}springer-lite.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">9.000 BTUs<small>Só frio</small></span><span class="v"><b><i>R$</i>1.739</b><small>à vista · ou 10x de R$ 194,90</small></span></div><div class="r"><span class="b">12.000 BTUs<small>Só frio</small></span><span class="v"><b><i>R$</i>2.099</b><small>à vista · ou 10x de R$ 219,90</small></span></div><div class="r"><span class="b">22.000 BTUs<small>Só frio</small></span><span class="v"><b><i>R$</i>3.799</b><small>à vista · ou 10x de R$ 409,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:80px;margin-top:8px">SPRINGER <span class="hl">XTREME SAVE</span></h2>
<div class="prod" style="height:680px;margin-top:40px"><img src="${F}springer-xtreme.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">30.000 BTUs<small>Quente e frio · Connect (Wi-Fi)</small></span><span class="v"><b><i>R$</i>6.529</b><small>à vista · ou 10x de R$ 688,60</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Cassete K7 1 via Inverter · 220 V · R-32</p>
<h2 style="font-size:80px;margin-top:8px">CARRIER <span class="hl">K7 1 VIA</span></h2>
<div class="prod" style="height:680px;margin-top:40px"><img src="${F}carrier-k7.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">12.000 BTUs<small>Quente e frio</small></span><span class="v"><b><i>R$</i>5.059</b><small>à vista · ou 10x de R$ 522,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Cassete K7 1 via Inverter · 220 V · R-32</p>
<h2 style="font-size:80px;margin-top:8px">TCL <span class="hl">K7 1 VIA</span></h2>
<div class="prod" style="height:540px;margin-top:40px"><img src="${F}tcl-k7.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">12.000 BTUs<small>Quente e frio</small></span><span class="v"><b><i>R$</i>5.299</b><small>à vista · ou 10x de R$ 559,90</small></span></div><div class="r"><span class="b">24.000 BTUs<small>Quente e frio</small></span><span class="v"><b><i>R$</i>8.199</b><small>à vista · ou 10x de R$ 859,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Cassete K7 1 via Inverter · 220 V</p>
<h2 style="font-size:80px;margin-top:8px">GREE <span class="hl">G-LINEA K7</span></h2>
<div class="prod" style="height:680px;margin-top:40px"><img src="${F}gree-k7.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">22.000 BTUs<small>Só frio</small></span><span class="v"><b><i>R$</i>7.499</b><small>à vista · ou 10x de R$ 769,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · ENTREGA EM ATÉ 5 DIAS ÚTEIS · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:60px"><p class="eb gd">Piso-teto Inverter · 220 V · R-32</p>
<h2 style="font-size:80px;margin-top:8px">TCL <span class="hl">PISO-TETO</span></h2>
<div class="prod" style="height:540px;margin-top:40px"><img src="${F}tcl-pt.jpg"><div class="burst">OFERTA<small>FIM DE ANO</small></div></div>
<div class="pr"><div class="r"><span class="b">36.000 BTUs<small>Só frio</small></span><span class="v"><b><i>R$</i>6.899</b><small>à vista · ou 10x de R$ 739,90</small></span></div><div class="r"><span class="b">55.000 BTUs<small>Só frio</small></span><span class="v"><b><i>R$</i>9.099</b><small>à vista · ou 10x de R$ 959,90</small></span></div></div></div>`,
`<div class="pad" style="padding-top:90px;padding-bottom:140px;justify-content:space-between"><div><p class="eb gd">Condições da oferta</p><h2 style="font-size:88px">GARANTA O SEU<br><span class="gd">ATÉ 30/12</span></h2>
<ul class="ok" style="margin-top:34px;gap:20px"><li>Entrega em até 5 dias úteis</li><li>Frete não incluso: consulte o valor para o seu bairro</li><li>À vista ou em até 10x</li><li>Instalação completa pela PEXUS, com garantia de 90 dias (orçamento à parte)</li></ul></div>
<div style="background:#38D3FF;color:#05101E;border-radius:34px;padding:36px 44px"><p style="font-size:30px;font-weight:900;letter-spacing:3px">PEÇA PELO WHATSAPP</p><p style="font-family:A;font-size:104px;line-height:1.05">(21) 99799-0386</p><p style="font-size:26px;margin-top:6px">Preços válidos até 30/12 ou enquanto durar o estoque</p></div>
<img class="lg" src="${LOGO}" style="width:400px;margin-left:-14px;align-self:flex-start"></div>`];
const STORY=process.argv.includes('--story');const H=STORY?1920:1350;
const wrap=(i)=>STORY?`<div class="bg"></div>${(i>0&&i<S.length-1)?`<img class="lg" src="${LOGO}" style="position:absolute;top:120px;left:50%;transform:translateX(-50%);width:420px">`:""}<div style="position:absolute;left:0;top:285px;width:1080px;height:1350px;overflow:hidden">${S[i]}${foot(i+1).replace('arraste →','toque →')}</div><p style="position:absolute;bottom:150px;width:100%;text-align:center;font-size:34px;color:#38D3FF;font-weight:900;letter-spacing:2px">WhatsApp (21) 99799-0386</p>`:`<div class="bg"></div>${S[i]}${foot(i+1)}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:H}});
if(STORY)fs.mkdirSync(OUT+'/story',{recursive:true});
for(let i=0;i<S.length;i++){fs.writeFileSync(OUT+'/_t.html','<html><head><meta charset="utf-8"><style>'+css+(STORY?'body{height:1920px}':'')+'</style></head><body>'+wrap(i)+'</body></html>');
await p.goto('file://'+OUT+'/_t.html');await p.waitForTimeout(600);await p.screenshot({path:STORY?OUT+'/story/story-'+(i+1)+'.png':OUT+'/ofertas-'+(i+1)+'.png'});}
fs.unlinkSync(OUT+'/_t.html');await b.close()})();
