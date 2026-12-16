// Carrossel "Serviços da semana" (14/12/2026) — gera 8 PNG 1080x1350 para o feed do Instagram.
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
.ph img{width:100%;height:100%;object-fit:cover;display:block}
.lb{position:absolute;left:18px;bottom:18px;background:rgba(6,14,26,.82);border:1.5px solid rgba(56,211,255,.45);color:#EAF4FB;font-size:24px;letter-spacing:2px;text-transform:uppercase;padding:10px 18px;border-radius:14px;font-weight:900}
.chips{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}
.chip{background:rgba(56,211,255,.10);border:2px solid rgba(56,211,255,.35);color:#BFEFFF;border-radius:40px;padding:8px 22px;font-size:26px;font-weight:900;letter-spacing:1px}
.chip.am{background:rgba(242,157,56,.14);border-color:rgba(242,157,56,.55);color:#F7C27D}
.ok{list-style:none;padding:0;margin-top:22px;display:flex;flex-direction:column;gap:12px}
.ok li{font-size:30px;line-height:1.25;display:flex;gap:16px;align-items:flex-start;color:#DCE8F2}
.ok li:before{content:'✓';flex:none;width:40px;height:40px;border-radius:20px;background:#3DFFA0;color:#05101E;font-weight:900;font-size:24px;display:flex;align-items:center;justify-content:center;margin-top:-2px}
.row{display:flex;gap:20px}
.card{background:rgba(56,211,255,.08);border:2px solid rgba(56,211,255,.25);border-radius:26px;padding:26px 30px;display:flex;gap:24px;align-items:center}
.num{font-family:A;font-size:58px;color:#38D3FF;min-width:58px;text-align:center}
.ct{font-size:36px;line-height:1.22}.ct small{display:block;font-size:26px;color:#9FB3C8;margin-top:6px}
`;
const N=8;
const foot=i=>`<div class="foot"><span>@pexus_eng_sol</span><div class="dots">${Array.from({length:N},(_,k)=>'<i class="'+(k+1==i?'on':'')+'"></i>').join('')}</div><span>${i<N?'arraste →':''}</span></div>`;
const ph=(src,h,lb,style='')=>`<div class="ph" style="height:${h}px;${style}"><img src="${F+src}" style="${lb&&lb.f?'filter:'+lb.f:''}">${lb&&lb.t?`<span class="lb">${lb.t}</span>`:''}</div>`;
const S=[
// 1 — capa
`<div style="position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:6px">
${['elgin-sala.jpg','area-tecnica.jpg','midea12-suite.jpg','tcl-evap.jpg'].map(f=>`<img src="${F+f}" style="width:100%;height:100%;object-fit:cover">`).join('')}</div>
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.80) 0%,rgba(6,14,26,.45) 22%,rgba(6,14,26,.55) 35%,rgba(6,14,26,.96) 62%,#000 100%)"></div>
<div class="pad" style="justify-content:flex-end;padding-bottom:150px">
<img class="lg" src="${LOGO}" style="position:absolute;top:56px;left:52px;width:420px">
<p class="eb">Região dos Lagos · dezembro</p>
<h1>SERVIÇOS<br>DA <span class="hl">SEMANA</span></h1>
<p style="font-size:40px;margin-top:22px;line-height:1.3;color:#DCE8F2"><b class="am">5 ar-condicionados instalados</b><br>em 3 residências</p>
<div class="chips"><span class="chip">Elgin</span><span class="chip">Samsung</span><span class="chip">Midea</span><span class="chip">TCL</span><span class="chip">Inverter · R-32</span></div></div>`,
// 2 — sala Elgin 24k
`<div class="pad">${ph('elgin-sala.jpg',820,{t:'Sala'},'')}
<p class="eb" style="margin-top:30px">Instalação 1 de 5</p><h2>ELGIN <span class="hl">INVERTER</span> 24.000 BTUs</h2>
<ul class="ok"><li>Evaporadora nivelada e centralizada na parede</li><li>Acabamento limpo, sem tubulação aparente</li></ul></div>`,
// 3 — suíte Midea 12k
`<div class="pad">${ph('midea12-suite.jpg',740,{t:'Suíte'},'')}
<p class="eb" style="margin-top:30px">Instalação 2 de 5</p><h2>MIDEA <span class="hl">INVERTER</span> 12.000 BTUs</h2>
<ul class="ok"><li>Posicionada para distribuir o ar no quarto todo</li><li>Testada no modo refrigeração antes da entrega</li></ul></div>`,
// 4 — área técnica
`<div class="pad"><div class="row">${ph('area-tecnica.jpg',800,{t:'Samsung + Elgin'},'flex:1')}${ph('midea12-cond.jpg',800,{t:'Midea'},'flex:1')}</div>
<p class="eb" style="margin-top:30px">Mesma casa · área técnica</p><h2>3 CONDENSADORAS<br><span class="hl">ORGANIZADAS</span></h2>
<ul class="ok"><li>Samsung 9.000 · Elgin 24.000 · Midea 12.000</li><li>Suportes firmes, nivelados e com espaço para ventilar</li></ul></div>`,
// 5 — TCL 12k
`<div class="pad">${ph('tcl-evap.jpg',420,{t:'Evaporadora'})}${ph('tcl-cond.jpg',420,{t:'Condensadora',f:'brightness(1.25) contrast(1.05)'},'margin-top:18px')}
<p class="eb" style="margin-top:28px">Instalação 4 de 5</p><h2>TCL <span class="hl">INVERTER</span> 12.000 BTUs</h2>
<ul class="ok"><li>Pressão e corrente medidas na partida</li><li>Tubulação isolada e protegida até a condensadora</li></ul></div>`,
// 6 — Midea 9k
`<div class="pad"><div class="row">${ph('midea9-evap.jpg',800,{t:'Evaporadora'},'flex:1')}${ph('midea9-cond.jpg',800,{t:'Condensadora'},'flex:1')}</div>
<p class="eb" style="margin-top:30px">Instalação 5 de 5</p><h2 style="font-size:76px">MIDEA <span class="hl">AIRVOLUTION</span><br>9.000 BTUs</h2>
<ul class="ok"><li>Condensadora em suporte reforçado na parede externa</li></ul></div>`,
// 7 — checklist
`<div class="pad" style="padding-top:110px"><p class="eb">Em todas as instalações</p><h2 style="font-size:96px">O QUE NÃO<br>PODE <span class="hl">FALTAR</span></h2>
<div style="display:flex;flex-direction:column;gap:18px;margin-top:44px">
<div class="card"><span class="num">1</span><p class="ct">Vácuo abaixo de 500 mícrons<small>Tira o ar e a umidade da tubulação</small></p></div>
<div class="card"><span class="num">2</span><p class="ct">Teste de vazamento<small>Antes de liberar o gás</small></p></div>
<div class="card"><span class="num">3</span><p class="ct">Medição de pressão e corrente<small>Conferido com instrumento, não no olho</small></p></div>
<div class="card"><span class="num">4</span><p class="ct">Garantia de 90 dias por escrito<small>Serviço feito por engenheiro mecânico</small></p></div></div></div>`,
// 8 — CTA
`<div class="pad" style="justify-content:space-between;padding-bottom:150px;padding-top:110px"><div><p class="eb">Fale com a gente</p><h1 style="font-size:118px">O PRÓXIMO<br>PODE SER O <span class="hl">SEU</span></h1>
<p style="font-size:38px;color:#9FB3C8;margin-top:26px;line-height:1.35">Instalação, limpeza e manutenção de ar-condicionado.</p></div>
<div style="background:#38D3FF;color:#05101E;border-radius:34px;padding:40px 46px"><p style="font-size:32px;font-weight:900;letter-spacing:3px">ORÇAMENTO PELO WHATSAPP</p><p style="font-family:A;font-size:108px;line-height:1.05">(21) 99799-0386</p><p style="font-size:30px;margin-top:8px">Eng. Mecânico Pedro Abreu</p></div>
<div style="display:flex;align-items:center;justify-content:space-between"><img class="lg" src="${LOGO}" style="width:420px;margin-left:-14px"><p style="font-size:30px;color:#F29D38;font-weight:900;text-align:right">Pix ou cartão<br>em até 5x</p></div></div>`];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(let i=0;i<S.length;i++){fs.writeFileSync(OUT+'/_t.html','<html><head><meta charset="utf-8"><style>'+css+'</style></head><body><div class="bg"></div>'+S[i]+foot(i+1)+'</body></html>');
await p.goto('file://'+OUT+'/_t.html');await p.waitForTimeout(600);await p.screenshot({path:OUT+'/servicos-semana-'+(i+1)+'.png'});}
fs.unlinkSync(OUT+'/_t.html');await b.close()})();
