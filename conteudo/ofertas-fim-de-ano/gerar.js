// Carrossel "Ofertas de fim de ano" (28/12/2026) — gera 9 PNG 1080x1350 para o feed do Instagram.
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

.prod{background:linear-gradient(180deg,#FFF9E8,#F3E6C4);border-radius:30px;border:3px solid #D9B45A;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.55)}
.prod img{max-width:100%;max-height:100%;object-fit:contain}
.gd{color:#F2C14E}
.pr{display:flex;flex-direction:column;gap:12px;margin-top:22px}
.pr .r{display:flex;align-items:center;gap:18px;background:rgba(242,193,78,.09);border:2px solid rgba(242,193,78,.45);border-radius:22px;padding:12px 24px}
.pr .b{flex:none;width:170px;font-family:A;font-size:46px;line-height:1;color:#EAF4FB}.pr .b small{display:block;font-family:M;font-size:19px;letter-spacing:2px;color:#9FB3C8;margin-top:6px;font-weight:900}
.pr .c{flex:1;font-size:22px;color:#BFEFFF;letter-spacing:1px;text-transform:uppercase;font-weight:900}
.pr .v{text-align:right}.pr .v b{display:block;font-family:A;font-weight:400;font-size:60px;color:#F2C14E;line-height:1}.pr .v small{font-size:22px;color:#DCE8F2}
.tag{position:absolute;bottom:118px;left:72px;background:#F2C14E;color:#05101E;font-weight:900;font-size:24px;letter-spacing:2px;padding:10px 20px;border-radius:14px}
`;
const N=9;
const foot=i=>`<div class="foot"><span>@pexus_eng_sol</span><div class="dots">${Array.from({length:N},(_,k)=>'<i class="'+(k+1==i?'on':'')+'"></i>').join('')}</div><span>${i<N?'arraste →':''}</span></div>`;
const ph=(src,h,lb,style='')=>`<div class="ph" style="${h?'height:'+h+'px;':''}${style}"><img src="${F+src}" style="${lb&&lb.f?'filter:'+lb.f+';':''}${lb&&lb.p?'object-position:'+lb.p:''}">${lb&&lb.t?`<span class="lb">${lb.t}</span>`:''}</div>`;
const S=[
`<div style="position:absolute;left:0;right:0;top:150px;height:620px;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:8px;padding:8px;background:linear-gradient(180deg,#FFF9E8,#F3E6C4)">
${['tcl-hw.jpg','midea-eco.jpg','gree-gside.jpg','springer-lite.jpg'].map(f=>`<div style="display:flex;align-items:center;justify-content:center;overflow:hidden"><img src="${F+f}" style="max-width:100%;max-height:100%;object-fit:contain"></div>`).join('')}</div>
<div style="position:absolute;inset:0;background:linear-gradient(180deg,#000 0%,#000 11%,rgba(0,0,0,0) 13%,rgba(0,0,0,0) 46%,rgba(6,14,26,.96) 58%,#000 100%)"></div>
<div class="pad" style="justify-content:flex-end;padding-bottom:150px">
<img class="lg" src="${LOGO}" style="position:absolute;top:40px;left:52px;width:360px">
<p class="eb gd">Só até 30/12 · Entrega em até 5 dias úteis</p>
<h1 style="font-size:132px">OFERTAS DE<br><span class="gd">FIM DE ANO</span></h1>
<p style="font-size:33px;margin-top:16px;line-height:1.3;color:#DCE8F2">Ar-condicionado inverter a partir de <b class="gd">R$ 1.739</b> à vista</p>
<div class="chips"><span class="chip">TCL</span><span class="chip">Gree</span><span class="chip">Midea</span><span class="chip">Springer</span><span class="chip">Carrier</span></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:64px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:76px;margin-top:10px">TCL <span class="hl">BREEZEIN AI</span></h2>
<div class="prod" style="height:520px;margin-top:22px"><img src="${F}tcl-hw.jpg"></div>
<div class="pr"><div class="r"><span class="b">9.000<small>BTUs</small></span><span class="c">Só frio</span><span class="v"><b>R$ 1.896</b><small>à vista · ou 10x de R$ 219,90</small></span></div><div class="r"><span class="b">12.000<small>BTUs</small></span><span class="c">Só frio</span><span class="v"><b>R$ 2.199</b><small>à vista · ou 10x de R$ 229,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:64px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:76px;margin-top:10px">GREE <span class="hl">G-SIDE</span></h2>
<div class="prod" style="height:520px;margin-top:22px"><img src="${F}gree-gside.jpg"></div>
<div class="pr"><div class="r"><span class="b">9.000<small>BTUs</small></span><span class="c">Só frio</span><span class="v"><b>R$ 2.159</b><small>à vista · ou 10x de R$ 229,90</small></span></div><div class="r"><span class="b">9.000<small>BTUs</small></span><span class="c">Quente e frio</span><span class="v"><b>R$ 2.239</b><small>à vista · ou 10x de R$ 239,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:64px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:76px;margin-top:10px">GREE <span class="hl">G-TOP AUTO</span></h2>
<div class="prod" style="height:380px;margin-top:22px"><img src="${F}gree-gtop.jpg"></div>
<div class="pr"><div class="r"><span class="b">18.000<small>BTUs</small></span><span class="c">Quente e frio</span><span class="v"><b>R$ 3.599</b><small>à vista · ou 10x de R$ 379,90</small></span></div><div class="r"><span class="b">24.000<small>BTUs</small></span><span class="c">Quente e frio</span><span class="v"><b>R$ 4.559</b><small>à vista · ou 10x de R$ 499,90</small></span></div><div class="r"><span class="b">30.000<small>BTUs</small></span><span class="c">Quente e frio</span><span class="v"><b>R$ 6.659</b><small>à vista · ou 10x de R$ 719,90</small></span></div></div><p style="font-size:24px;margin-top:14px;color:#9FB3C8">* 30.000 BTUs com condensadora quadrada</p></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:64px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:76px;margin-top:10px">MIDEA <span class="hl">AI ECOMASTER</span></h2>
<div class="prod" style="height:250px;margin-top:22px"><img src="${F}midea-eco.jpg"></div>
<div class="pr"><div class="r"><span class="b">9.000<small>BTUs</small></span><span class="c">Só frio</span><span class="v"><b>R$ 2.049</b><small>à vista · ou 10x de R$ 219,90</small></span></div><div class="r"><span class="b">9.000<small>BTUs</small></span><span class="c">Quente e frio</span><span class="v"><b>R$ 2.299</b><small>à vista · ou 10x de R$ 242,90</small></span></div><div class="r"><span class="b">12.000<small>BTUs</small></span><span class="c">Quente e frio</span><span class="v"><b>R$ 2.689</b><small>à vista · ou 10x de R$ 284,90</small></span></div><div class="r"><span class="b">18.000<small>BTUs</small></span><span class="c">Quente e frio</span><span class="v"><b>R$ 3.699</b><small>à vista · ou 10x de R$ 379,90</small></span></div><div class="r"><span class="b">24.000<small>BTUs</small></span><span class="c">Quente e frio</span><span class="v"><b>R$ 4.699</b><small>à vista · ou 10x de R$ 499,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:64px"><p class="eb gd">Split Hi-Wall Inverter · 220 V</p>
<h2 style="font-size:76px;margin-top:10px">SPRINGER MIDEA <span class="hl">LITE E XTREME</span></h2>
<div class="prod" style="height:320px;margin-top:22px"><img src="${F}springer-lite.jpg"></div>
<div class="pr"><div class="r"><span class="b">9.000<small>BTUs</small></span><span class="c">Só frio · Lite</span><span class="v"><b>R$ 1.739</b><small>à vista · ou 10x de R$ 194,90</small></span></div><div class="r"><span class="b">12.000<small>BTUs</small></span><span class="c">Só frio · Lite</span><span class="v"><b>R$ 2.099</b><small>à vista · ou 10x de R$ 219,90</small></span></div><div class="r"><span class="b">22.000<small>BTUs</small></span><span class="c">Só frio · Lite</span><span class="v"><b>R$ 3.799</b><small>à vista · ou 10x de R$ 409,90</small></span></div><div class="r"><span class="b">30.000<small>BTUs</small></span><span class="c">Quente e frio · Xtreme Save Connect</span><span class="v"><b>R$ 6.529</b><small>à vista · ou 10x de R$ 688,60</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:64px"><p class="eb gd">Cassete K7 1 via Inverter · 220 V</p>
<h2 style="font-size:76px;margin-top:10px">CASSETE <span class="hl">K7 1 VIA</span></h2>
<div class="prod" style="height:320px;margin-top:22px"><img src="${F}tcl-k7.jpg"></div>
<div class="pr"><div class="r"><span class="b">12.000<small>BTUs</small></span><span class="c">Carrier · Quente e frio · R-32</span><span class="v"><b>R$ 5.059</b><small>à vista · ou 10x de R$ 522,90</small></span></div><div class="r"><span class="b">12.000<small>BTUs</small></span><span class="c">TCL · Quente e frio · R-32</span><span class="v"><b>R$ 5.299</b><small>à vista · ou 10x de R$ 559,90</small></span></div><div class="r"><span class="b">22.000<small>BTUs</small></span><span class="c">Gree G-Linea · Só frio</span><span class="v"><b>R$ 7.499</b><small>à vista · ou 10x de R$ 769,90</small></span></div><div class="r"><span class="b">24.000<small>BTUs</small></span><span class="c">TCL · Quente e frio · R-32</span><span class="v"><b>R$ 8.199</b><small>à vista · ou 10x de R$ 859,90</small></span></div></div></div>`,
`<span class="tag">VÁLIDO ATÉ 30/12 · FRETE NÃO INCLUSO</span><div class="pad" style="padding-top:64px"><p class="eb gd">Piso-teto Inverter · 220 V · R-32</p>
<h2 style="font-size:76px;margin-top:10px">TCL <span class="hl">PISO-TETO</span></h2>
<div class="prod" style="height:520px;margin-top:22px"><img src="${F}tcl-pt.jpg"></div>
<div class="pr"><div class="r"><span class="b">36.000<small>BTUs</small></span><span class="c">Só frio</span><span class="v"><b>R$ 6.899</b><small>à vista · ou 10x de R$ 739,90</small></span></div><div class="r"><span class="b">55.000<small>BTUs</small></span><span class="c">Só frio</span><span class="v"><b>R$ 9.099</b><small>à vista · ou 10x de R$ 959,90</small></span></div></div></div>`,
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
