// Carrossel "Marcas que a PEXUS instala" (28/12/2026) — gera 7 PNG 1080x1350 para o feed do Instagram.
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
`;
const N=7;
const foot=i=>`<div class="foot"><span>@pexus_eng_sol</span><div class="dots">${Array.from({length:N},(_,k)=>'<i class="'+(k+1==i?'on':'')+'"></i>').join('')}</div><span>${i<N?'arraste →':''}</span></div>`;
const ph=(src,h,lb,style='')=>`<div class="ph" style="${h?'height:'+h+'px;':''}${style}"><img src="${F+src}" style="${lb&&lb.f?'filter:'+lb.f+';':''}${lb&&lb.p?'object-position:'+lb.p:''}">${lb&&lb.t?`<span class="lb">${lb.t}</span>`:''}</div>`;
const S=[
// 1 capa
`<div style="position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:6px">
${['lg.jpg','area-tecnica.jpg','midea22.jpg','elgin-sala.jpg','tcl-evap.jpg','midea12-suite.jpg'].map(f=>`<img src="${F+f}" style="width:100%;height:100%;object-fit:cover">`).join('')}</div>
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.80) 0%,rgba(6,14,26,.35) 20%,rgba(6,14,26,.55) 38%,rgba(6,14,26,.96) 62%,#000 100%)"></div>
<div class="pad" style="justify-content:flex-end;padding-bottom:150px">
<img class="lg" src="${LOGO}" style="position:absolute;top:56px;left:52px;width:420px">
<p class="eb">Marcas que a PEXUS instala</p>
<h1 style="font-size:116px">AS MELHORES<br>MARCAS, <span class="hl">BEM</span><br><span class="hl">INSTALADAS</span></h1>
<div class="chips"><span class="chip">LG</span><span class="chip">Samsung</span><span class="chip">Midea</span><span class="chip">Elgin</span><span class="chip">TCL</span></div></div>`,
`<div class="pad" style="padding-top:64px"><p class="eb">Marca 1</p>
<div class="grid" style="grid-template-columns:1fr;grid-template-rows:760px;margin-top:18px">${ph('lg.jpg',0,{t:'Instalado pela PEXUS',p:'50% 28%'})}</div>
<h2 style="font-size:96px;margin-top:26px">LG <span class="hl">DUAL INVERTER</span></h2>
<ul class="mdl"><li><span class="loc">Instalamos</span><span class="m">LG Dual Inverter Voice 12.000 BTUs<small>Inverter · R-32 · 220 V</small></span></li></ul>
<div class="chips"><span class="chip">Inverter</span><span class="chip">Comando de voz</span><span class="chip">R-32</span></div></div>`,
`<div class="pad" style="padding-top:64px"><p class="eb">Marca 2</p>
<div class="grid" style="grid-template-columns:1fr;grid-template-rows:760px;margin-top:18px">${ph('area-tecnica.jpg',0,{t:'Instalado pela PEXUS',p:'50% 30%'})}</div>
<h2 style="font-size:96px;margin-top:26px">SAMSUNG <span class="hl">WINDFREE</span></h2>
<ul class="mdl"><li><span class="loc">Instalamos</span><span class="m">Samsung WindFree 9.000 BTUs<small>Resfria sem vento direto no corpo</small></span></li></ul>
<div class="chips"><span class="chip">Inverter</span><span class="chip">Sem vento direto</span><span class="chip">R-32</span></div></div>`,
`<div class="pad" style="padding-top:64px"><p class="eb">Marca 3</p>
<div class="grid" style="grid-template-columns:1fr;grid-template-rows:760px;margin-top:18px">${ph('midea22.jpg',0,{t:'Instalado pela PEXUS',p:'50% 22%'})}</div>
<h2 style="font-size:96px;margin-top:26px">MIDEA <span class="hl">AI INVERTER</span></h2>
<ul class="mdl"><li><span class="loc">Instalamos</span><span class="m">Midea AI AirVolution 22.000 · Inverter Lite 12.000 · AirVolution 9.000<small>Do quarto à sala grande</small></span></li></ul>
<div class="chips"><span class="chip">Inverter</span><span class="chip">9 a 22 mil BTUs</span><span class="chip">R-32</span></div></div>`,
`<div class="pad" style="padding-top:64px"><p class="eb">Marca 4</p>
<div class="grid" style="grid-template-columns:1fr;grid-template-rows:760px;margin-top:18px">${ph('elgin-sala.jpg',0,{t:'Instalado pela PEXUS',p:'50% 25%'})}</div>
<h2 style="font-size:96px;margin-top:26px">ELGIN <span class="hl">ECO INVERTER</span></h2>
<ul class="mdl"><li><span class="loc">Instalamos</span><span class="m">Elgin Eco Inverter III 24.000 BTUs<small>Para salas e ambientes grandes</small></span></li></ul>
<div class="chips"><span class="chip">Inverter</span><span class="chip">Wi-Fi em alguns modelos</span><span class="chip">R-32</span></div></div>`,
`<div class="pad" style="padding-top:64px"><p class="eb">Marca 5</p>
<div class="grid" style="grid-template-columns:1fr;grid-template-rows:760px;margin-top:18px">${ph('tcl-evap.jpg',0,{t:'Instalado pela PEXUS',p:'50% 40%'})}</div>
<h2 style="font-size:96px;margin-top:26px">TCL <span class="hl">BREEZEIN AI</span></h2>
<ul class="mdl"><li><span class="loc">Instalamos</span><span class="m">TCL BreezeIN AI 12.000 BTUs<small>Ótimo custo-benefício</small></span></li></ul>
<div class="chips"><span class="chip">Inverter</span><span class="chip">Custo-benefício</span><span class="chip">R-32</span></div></div>`,
// 7 CTA
`<div class="pad" style="padding-top:90px;padding-bottom:140px;justify-content:space-between"><div><p class="eb">Qualquer marca, mesmo padrão</p><h2 style="font-size:88px">A MARCA IMPORTA.<br>A <span class="hl">INSTALAÇÃO</span> MAIS.</h2>
<ul class="ok" style="margin-top:34px;gap:20px"><li>Ajuda para escolher a marca e os BTUs certos</li><li>Vácuo medido com vacuômetro</li><li>Teste de vazamento com nitrogênio</li><li>Garantia de 90 dias por escrito</li></ul></div>
<div style="background:#38D3FF;color:#05101E;border-radius:34px;padding:36px 44px"><p style="font-size:30px;font-weight:900;letter-spacing:3px">ORÇAMENTO PELO WHATSAPP</p><p style="font-family:A;font-size:104px;line-height:1.05">(21) 99799-0386</p><p style="font-size:28px;margin-top:6px">Eng. Mecânico Pedro Abreu · Pix ou cartão em até 5x</p></div>
<img class="lg" src="${LOGO}" style="width:400px;margin-left:-14px;align-self:flex-start"></div>`];
const STORY=process.argv.includes('--story');const H=STORY?1920:1350;
const wrap=(i)=>STORY?`<div class="bg"></div>${(i>0&&i<S.length-1)?`<img class="lg" src="${LOGO}" style="position:absolute;top:120px;left:50%;transform:translateX(-50%);width:420px">`:""}<div style="position:absolute;left:0;top:285px;width:1080px;height:1350px;overflow:hidden">${S[i]}${foot(i+1).replace('arraste →','toque →')}</div><p style="position:absolute;bottom:150px;width:100%;text-align:center;font-size:34px;color:#38D3FF;font-weight:900;letter-spacing:2px">WhatsApp (21) 99799-0386</p>`:`<div class="bg"></div>${S[i]}${foot(i+1)}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:H}});
if(STORY)fs.mkdirSync(OUT+'/story',{recursive:true});
for(let i=0;i<S.length;i++){fs.writeFileSync(OUT+'/_t.html','<html><head><meta charset="utf-8"><style>'+css+(STORY?'body{height:1920px}':'')+'</style></head><body>'+wrap(i)+'</body></html>');
await p.goto('file://'+OUT+'/_t.html');await p.waitForTimeout(600);await p.screenshot({path:STORY?OUT+'/story/story-'+(i+1)+'.png':OUT+'/marcas-'+(i+1)+'.png'});}
fs.unlinkSync(OUT+'/_t.html');await b.close()})();
