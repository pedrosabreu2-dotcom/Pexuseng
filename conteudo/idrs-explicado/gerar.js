// Carrossel "O que é IDRS" (28/12/2026) — gera 7 PNG 1080x1350 para o feed do Instagram.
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
.big{font-family:A;font-weight:400;line-height:.9}
.bar{height:74px;border-radius:18px;display:flex;align-items:center;padding:0 26px;font-family:A;font-size:44px;color:#05101E}
.cmp{display:flex;flex-direction:column;gap:22px;margin-top:40px}
.cmp .l{font-size:30px;font-weight:900;letter-spacing:2px;margin-bottom:10px;text-transform:uppercase}
.box{background:rgba(56,211,255,.08);border:2px solid rgba(56,211,255,.28);border-radius:30px;padding:34px 38px}
.ence{background:#fff;color:#111;border-radius:22px;padding:26px 30px;font-family:M;border:5px solid #111;width:560px}
.ence .t{font-weight:900;font-size:30px;border-bottom:3px solid #111;padding-bottom:10px;margin-bottom:14px}
.ence .k{display:flex;justify-content:space-between;font-size:28px;padding:8px 0;font-weight:700}
.ence .k.hi{background:#FFE27A;margin:0 -14px;padding:10px 14px;border-radius:10px;font-weight:900;outline:4px solid #F29D38}
.ence .cls div{height:34px;margin:5px 0;color:#fff;font-weight:900;font-size:24px;padding-left:12px;display:flex;align-items:center}
`;
const N=7;
const foot=i=>`<div class="foot"><span>@pexus_eng_sol</span><div class="dots">${Array.from({length:N},(_,k)=>'<i class="'+(k+1==i?'on':'')+'"></i>').join('')}</div><span>${i<N?'arraste →':''}</span></div>`;
const ph=(src,h,lb,style='')=>`<div class="ph" style="${h?'height:'+h+'px;':''}${style}"><img src="${F+src}" style="${lb&&lb.f?'filter:'+lb.f+';':''}${lb&&lb.p?'object-position:'+lb.p:''}">${lb&&lb.t?`<span class="lb">${lb.t}</span>`:''}</div>`;
const S=[
`<div class="pad" style="padding-bottom:150px">
<img class="lg" src="${LOGO}" style="width:340px;margin-left:-14px">
<p class="eb" style="margin-top:70px">Antes de comprar seu ar-condicionado</p>
<h1 style="font-size:150px;line-height:.98">O QUE É<br><span class="hl">IDRS?</span></h1>
<p style="font-size:40px;line-height:1.3;margin-top:30px;color:#DCE8F2">É o <b style="color:#F2C14E">"km por litro"</b> do ar-condicionado. E quase ninguém olha para ele na hora da compra.</p>
<div style="margin-top:auto;display:flex;align-items:center;gap:26px" class="box"><span class="big" style="font-size:120px;color:#3DFFA0">↑</span><span style="font-size:40px;line-height:1.25">Quanto <b style="color:#3DFFA0">MAIOR</b> o IDRS,<br>mais econômico o aparelho</span></div></div>`,
`<div class="pad"><p class="eb">Entenda a sigla</p>
<h2>ÍNDICE DE DESEMPENHO DE <span class="hl">RESFRIAMENTO SAZONAL</span></h2>
<p style="font-size:38px;line-height:1.35;margin-top:36px;color:#DCE8F2">Mostra quanto <b style="color:#38D3FF">frio</b> o aparelho entrega para cada <b style="color:#F2C14E">1 de energia</b> que ele gasta.</p>
<div class="box" style="margin-top:44px"><p style="font-size:34px;line-height:1.35"><b class="hl">"Sazonal"</b> porque é medido no uso real do ano inteiro: dias quentes, dias amenos e o aparelho trabalhando em baixa rotação, como acontece com o inverter na maior parte do tempo.</p></div>
<p style="font-size:28px;color:#9FB3C8;margin-top:30px">Desde 2023, o Inmetro usa o IDRS para classificar os aparelhos.</p></div>`,
`<div class="pad"><p class="eb">Na prática</p>
<h2>COM 1 KWH DE ENERGIA, <span class="hl">QUANTO FRIO SAI?</span></h2>
<div class="cmp">
<div><p class="l" style="color:#F29D38">Aparelho com IDRS 6,0</p><div class="bar" style="width:72%;background:#F29D38">6 kWh de frio</div></div>
<div><p class="l" style="color:#3DFFA0">Aparelho com IDRS 8,0</p><div class="bar" style="width:96%;background:#3DFFA0">8 kWh de frio</div></div></div>
<p style="font-size:38px;line-height:1.35;margin-top:50px">Mesma energia, <b style="color:#3DFFA0">mais frio</b>. Ou seja: para gelar o mesmo ambiente, o de IDRS maior <b style="color:#3DFFA0">gasta menos</b>.</p></div>`,
`<div class="pad"><p class="eb">E na conta de luz?</p>
<h2>IDRS 8 GASTA ATÉ <span style="color:#3DFFA0">25% MENOS</span> QUE IDRS 6</h2>
<div class="row" style="margin-top:50px;gap:24px">
<div class="box" style="flex:1;text-align:center;border-color:rgba(242,157,56,.6);background:rgba(242,157,56,.08)"><p style="font-size:28px;font-weight:900;letter-spacing:2px;color:#F29D38">IDRS 6,0</p><p class="big" style="font-size:130px;margin-top:14px">R$ 100</p><p style="font-size:26px;color:#9FB3C8;margin-top:8px">por mês</p></div>
<div class="box" style="flex:1;text-align:center;border-color:rgba(61,255,160,.6);background:rgba(61,255,160,.08)"><p style="font-size:28px;font-weight:900;letter-spacing:2px;color:#3DFFA0">IDRS 8,0</p><p class="big" style="font-size:130px;margin-top:14px;color:#3DFFA0">R$ 75</p><p style="font-size:26px;color:#9FB3C8;margin-top:8px">por mês</p></div></div>
<p style="font-size:36px;line-height:1.35;margin-top:44px">Em 10 anos de uso, essa diferença pode pagar <b style="color:#F2C14E">boa parte do próprio aparelho</b>.</p>
<p style="font-size:24px;color:#9FB3C8;margin-top:24px">* Exemplo ilustrativo, mesmas condições de uso. O valor real depende do ambiente, das horas de uso e da tarifa.</p></div>`,
`<div class="pad"><p class="eb">Cuidado com o selo</p>
<h2>"SELO A" <span class="am">NÃO BASTA</span></h2>
<p style="font-size:34px;line-height:1.35;margin-top:24px;color:#DCE8F2">Hoje quase todo split inverter é classe A. O que separa um do outro é o <b class="hl">número do IDRS</b>, que fica na etiqueta do Inmetro.</p>
<div style="display:flex;gap:34px;align-items:center;margin-top:40px">
<div class="ence"><p class="t">ENERGIA · Condicionador de ar</p>
<div class="cls"><div style="width:42%;background:#0A8F3C">A</div><div style="width:52%;background:#59B947">B</div><div style="width:62%;background:#C9D82B">C</div></div>
<div class="k"><span>Capacidade</span><span>12.000 BTU/h</span></div>
<div class="k hi"><span>IDRS (Wh/Wh)</span><span>7,6</span></div>
<div class="k"><span>Consumo</span><span>kWh/ano</span></div></div>
<div style="flex:1;font-size:32px;line-height:1.3"><span class="big" style="font-size:90px;color:#F29D38">←</span><br>Procure esta linha e <b style="color:#F2C14E">compare os números</b> entre os modelos.</div></div></div>`,
`<div class="pad"><p class="eb">Dica de engenheiro</p>
<h2>A INSTALAÇÃO DECIDE SE O <span class="hl">IDRS VALE NA SUA CASA</span></h2>
<p style="font-size:32px;line-height:1.35;margin-top:22px;color:#DCE8F2">O IDRS da etiqueta é medido em laboratório. Instalação malfeita derruba a eficiência e aumenta a conta:</p>
<ul class="ok" style="gap:18px;margin-top:30px"><li>Vácuo bem feito na tubulação</li><li>Carga de gás correta</li><li>Tubulação com isolamento e no comprimento certo</li><li>Condensadora em local ventilado, sem sol forte direto</li><li>BTUs dimensionados para o ambiente</li><li>Limpeza e manutenção em dia</li></ul></div>`,
`<div class="pad" style="padding-top:90px;padding-bottom:140px;justify-content:space-between"><div><p class="eb">Resumindo</p><h2 style="font-size:88px">IDRS MAIOR =<br><span style="color:#3DFFA0">CONTA MENOR</span></h2>
<p style="font-size:36px;line-height:1.35;margin-top:30px;color:#DCE8F2">Na dúvida de qual aparelho escolher, a PEXUS te ajuda a comparar e dimensionar o modelo certo para o seu ambiente, e faz a instalação que mantém essa economia.</p></div>
<div style="background:#38D3FF;color:#05101E;border-radius:34px;padding:36px 44px"><p style="font-size:30px;font-weight:900;letter-spacing:3px">FALE COM UM ENGENHEIRO</p><p style="font-family:A;font-size:104px;line-height:1.05">(21) 99799-0386</p><p style="font-size:26px;margin-top:6px">Orçamento de instalação, manutenção e PMOC</p></div>
<img class="lg" src="${LOGO}" style="width:400px;margin-left:-14px;align-self:flex-start"></div>`];
const STORY=process.argv.includes('--story');const H=STORY?1920:1350;
const wrap=(i)=>STORY?`<div class="bg"></div>${(i>0&&i<S.length-1)?`<img class="lg" src="${LOGO}" style="position:absolute;top:120px;left:50%;transform:translateX(-50%);width:420px">`:""}<div style="position:absolute;left:0;top:285px;width:1080px;height:1350px;overflow:hidden">${S[i]}${foot(i+1).replace('arraste →','toque →')}</div><p style="position:absolute;bottom:150px;width:100%;text-align:center;font-size:34px;color:#38D3FF;font-weight:900;letter-spacing:2px">WhatsApp (21) 99799-0386</p>`:`<div class="bg"></div>${S[i]}${foot(i+1)}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:H}});
if(STORY)fs.mkdirSync(OUT+'/story',{recursive:true});
for(let i=0;i<S.length;i++){fs.writeFileSync(OUT+'/_t.html','<html><head><meta charset="utf-8"><style>'+css+(STORY?'body{height:1920px}':'')+'</style></head><body>'+wrap(i)+'</body></html>');
await p.goto('file://'+OUT+'/_t.html');await p.waitForTimeout(600);await p.screenshot({path:STORY?OUT+'/story/story-'+(i+1)+'.png':OUT+'/idrs-'+(i+1)+'.png'});}
fs.unlinkSync(OUT+'/_t.html');await b.close()})();
