// Carrossel "Tubulação embutida 22k" (23/12/2026) — gera 6 PNG 1080x1350 para o feed do Instagram.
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
const N=6;
const foot=i=>`<div class="foot"><span>@pexus_eng_sol</span><div class="dots">${Array.from({length:N},(_,k)=>'<i class="'+(k+1==i?'on':'')+'"></i>').join('')}</div><span>${i<N?'arraste →':''}</span></div>`;
const ph=(src,h,lb,style='')=>`<div class="ph" style="${h?'height:'+h+'px;':''}${style}"><img src="${F+src}" style="${lb&&lb.f?'filter:'+lb.f+';':''}${lb&&lb.p?'object-position:'+lb.p:''}">${lb&&lb.t?`<span class="lb">${lb.t}</span>`:''}</div>`;
const S=[
// 1 — capa antes/depois
`<div style="position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:6px">
<div style="position:relative;overflow:hidden"><img src="${F}rasgo.jpg" style="width:100%;height:100%;object-fit:cover;object-position:30% 45%"><span class="lb" style="top:250px;bottom:auto;left:24px;font-size:30px">Durante</span></div>
<div style="position:relative;overflow:hidden"><img src="${F}depois-2.jpg" style="width:100%;height:100%;object-fit:cover;object-position:50% 20%"><span class="lb" style="top:250px;bottom:auto;left:24px;font-size:30px;background:#38D3FF;color:#05101E">Depois</span></div></div>
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.78) 0%,rgba(6,14,26,.0) 20%,rgba(6,14,26,.0) 45%,rgba(6,14,26,.92) 68%,#000 100%)"></div>
<div class="pad" style="justify-content:flex-end;padding-bottom:150px">
<img class="lg" src="${LOGO}" style="position:absolute;top:56px;left:52px;width:400px">
<p class="eb">Tubulação embutida · Rio de Janeiro</p>
<h1 style="font-size:112px">NENHUM CANO<br><span class="hl">À VISTA.</span></h1>
<p style="font-size:38px;margin-top:20px;line-height:1.3;color:#DCE8F2">Split <b class="am">Midea AI AirVolution 22.000 BTUs</b> com tubulação dentro da parede</p></div>`,
// 2 — rasgo
`<div class="pad" style="padding-top:64px"><p class="eb">Passo 1 · Embutir</p>
<h2 style="font-size:76px">RASGO NA PAREDE E<br><span class="hl">TUBULAÇÃO POR DENTRO</span></h2>
<div class="grid" style="grid-template-columns:1fr 1fr;grid-template-rows:720px;margin-top:28px">
${ph('rasgo.jpg',0,{t:'Rasgo aberto',p:'40% 45%'})}${ph('placa-rasgo.jpg',0,{t:'Placa nivelada',p:'40% 35%'})}</div>
<p style="font-size:32px;margin-top:24px;line-height:1.35;color:#C9D8E6">Tubulação de cobre isolada, cabo e dreno embutidos até o terraço. Placa da evaporadora no nível.</p></div>`,
// 3 — vácuo
`<div class="pad" style="padding-top:64px"><p class="eb">Passo 2 · Condensadora</p>
<h2 style="font-size:76px">VÁCUO COM<br><span class="hl">VACUÔMETRO DIGITAL</span></h2>
<div class="grid" style="grid-template-columns:1fr;grid-template-rows:700px;margin-top:26px">${ph('vacuo.jpg',0,{t:'Bomba de vácuo + vacuômetro',p:'50% 50%'})}</div>
<ul class="ok" style="margin-top:28px"><li>Teste de estanqueidade com nitrogênio</li><li>Vácuo medido em mícrons, não "no olho"</li><li>Suporte e fixação da condensadora no terraço</li></ul></div>`,
// 4 — fechamento + funcionando
`<div class="pad" style="padding-top:64px"><p class="eb">Passo 3 · Fechamento</p>
<h2 style="font-size:76px">RASGO FECHADO,<br><span class="hl">AR FUNCIONANDO</span></h2>
<div class="grid" style="grid-template-columns:1fr 1fr;grid-template-rows:760px;margin-top:26px">
${ph('fechado-1.jpg',0,{t:'Reboco',p:'50% 40%'})}${ph('fechado-2.jpg',0,{t:'Em operação',p:'50% 40%'})}</div>
<p style="font-size:32px;margin-top:24px;line-height:1.35;color:#C9D8E6">Partida, teste de temperatura e corrente. Parede pronta para a pintura.</p></div>`,
// 5 — resultado
`<div class="pad" style="padding-top:64px"><p class="eb">Resultado</p>
<div class="grid" style="grid-template-columns:1fr;grid-template-rows:820px;margin-top:18px">${ph('depois-1.jpg',0,{t:'Pronto',p:'50% 25%'})}</div>
<h2 style="font-size:74px;margin-top:26px">MIDEA <span class="hl">AI AIRVOLUTION</span><br>22.000 BTUs</h2>
<div class="chips"><span class="chip">Tubulação embutida</span><span class="chip">Inverter · R-32</span><span class="chip am">Parede limpa</span></div></div>`,
// 6 — CTA
`<div class="pad" style="padding-top:90px;padding-bottom:140px;justify-content:space-between"><div><p class="eb">Instalação completa</p><h2 style="font-size:88px">ACABAMENTO<br>QUE <span class="hl">NÃO APARECE</span></h2>
<ul class="ok" style="margin-top:34px;gap:20px"><li>Tubulação embutida ou com canaleta</li><li>Teste de estanqueidade com nitrogênio</li><li>Vácuo medido com vacuômetro</li><li>Garantia de 90 dias por escrito</li></ul></div>
<div style="background:#38D3FF;color:#05101E;border-radius:34px;padding:36px 44px"><p style="font-size:30px;font-weight:900;letter-spacing:3px">ORÇAMENTO PELO WHATSAPP</p><p style="font-family:A;font-size:104px;line-height:1.05">(21) 99799-0386</p><p style="font-size:28px;margin-top:6px">Eng. Mecânico Pedro Abreu · Pix ou cartão em até 5x</p></div>
<img class="lg" src="${LOGO}" style="width:400px;margin-left:-14px;align-self:flex-start"></div>`];
const STORY=process.argv.includes('--story');const H=STORY?1920:1350;
const wrap=(i)=>STORY?`<div class="bg"></div>${(i>0&&i<S.length-1)?`<img class="lg" src="${LOGO}" style="position:absolute;top:120px;left:50%;transform:translateX(-50%);width:420px">`:""}<div style="position:absolute;left:0;top:285px;width:1080px;height:1350px;overflow:hidden">${S[i]}${foot(i+1).replace('arraste →','toque →')}</div><p style="position:absolute;bottom:150px;width:100%;text-align:center;font-size:34px;color:#38D3FF;font-weight:900;letter-spacing:2px">WhatsApp (21) 99799-0386</p>`:`<div class="bg"></div>${S[i]}${foot(i+1)}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:H}});
if(STORY)fs.mkdirSync(OUT+'/story',{recursive:true});
for(let i=0;i<S.length;i++){fs.writeFileSync(OUT+'/_t.html','<html><head><meta charset="utf-8"><style>'+css+(STORY?'body{height:1920px}':'')+'</style></head><body>'+wrap(i)+'</body></html>');
await p.goto('file://'+OUT+'/_t.html');await p.waitForTimeout(600);await p.screenshot({path:STORY?OUT+'/story/story-'+(i+1)+'.png':OUT+'/embutida-22k-'+(i+1)+'.png'});}
fs.unlinkSync(OUT+'/_t.html');await b.close()})();
