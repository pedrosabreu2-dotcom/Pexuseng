const {chromium}=require('playwright');const fs=require('fs');
const OUT='/home/user/Pexuseng/conteudo/carrossel-institucional';
const css=`@font-face{font-family:A;src:url(file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/anton.woff2)}
@font-face{font-family:M;font-weight:900;src:url(file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/montserrat-latin-900-normal.woff2)}
@font-face{font-family:M;font-weight:700;src:url(file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/montserrat-latin-700-normal.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;background:#000;color:#EAF4FB;font-family:M;font-weight:700;overflow:hidden;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 115%,#0F2A4D 0%,#060E1A 55%,#000 80%)}
.pad{position:absolute;inset:0;padding:96px 88px;display:flex;flex-direction:column}
.eb{font-weight:900;font-size:30px;letter-spacing:5px;color:#38D3FF;text-transform:uppercase}
h1{font-family:A;font-weight:400;font-size:132px;line-height:1.02;margin-top:24px}
h2{font-family:A;font-weight:400;font-size:104px;line-height:1.04;margin-top:20px}
.hl{color:#38D3FF}.or{color:#FF6B2C}
.foot{position:absolute;left:88px;right:88px;bottom:70px;display:flex;justify-content:space-between;align-items:center;font-size:28px;color:#9FB3C8}
.dots{display:flex;gap:10px}.dots i{width:14px;height:14px;border-radius:7px;background:#2A3B52;display:block}.dots i.on{background:#38D3FF;width:40px}
.card{background:rgba(56,211,255,.08);border:2px solid rgba(56,211,255,.25);border-radius:28px;padding:30px 34px;display:flex;gap:26px;align-items:center}
.num{font-family:A;font-size:64px;color:#38D3FF;min-width:62px;text-align:center}
.ct{font-size:38px;line-height:1.25;color:#EAF4FB}.ct small{display:block;font-size:28px;color:#9FB3C8;margin-top:6px;font-weight:700}
.list{display:flex;flex-direction:column;gap:22px;margin-top:56px}
.tight h2{font-size:90px}.tight .list{margin-top:34px;gap:16px}.tight .card{padding:22px 30px}.tight .ct{font-size:34px}.tight .ct small{font-size:26px}.tight .num{font-size:56px}
img{mix-blend-mode:lighten}
.chk{width:56px;height:56px;border-radius:28px;background:#3DFFA0;flex:none;display:flex;align-items:center;justify-content:center;color:#05101E;font-weight:900;font-size:34px}
`;
const foot=(i)=>`<div class="foot"><span>@pexus_eng_sol</span><div class="dots">${[1,2,3,4,5,6,7].map(k=>'<i class="'+(k==i?'on':'')+'"></i>').join('')}</div><span>${i<7?'arraste →':''}</span></div>`;
const S=[
`<div class="pad" style="justify-content:space-between;padding-bottom:170px"><img src="file:///home/user/Pexuseng/conteudo/carrossel-institucional/_logo.png" style="width:640px;align-self:flex-start;margin-left:-20px"><div><p class="eb">Refrigeração e climatização</p><h1>SEU AR-<br>CONDICIONADO<br>INSTALADO COM<br><span class="hl">ENGENHARIA</span></h1><p style="font-size:38px;color:#9FB3C8;margin-top:28px;line-height:1.35">Conheça a PEXUS e veja por que isso faz diferença na sua conta de luz.</p></div></div>`,
`<div class="pad tight"><p class="eb">O que a PEXUS faz</p><h2>SOLUÇÕES PARA<br>O <span class="hl">FRIO</span> CERTO</h2><div class="list">
<div class="card"><span class="num">01</span><p class="ct">Instalação de split<small>9.000 a 60.000 BTU, com vácuo e teste de vazamento</small></p></div>
<div class="card"><span class="num">02</span><p class="ct">Manutenção e higienização<small>Limpeza completa da evaporadora e da condensadora</small></p></div>
<div class="card"><span class="num">03</span><p class="ct">Conserto e carga de gás<small>Diagnóstico com medição, não no chute</small></p></div>
<div class="card"><span class="num">04</span><p class="ct">Refrigeração comercial<small>Câmaras frias, freezers e geladeiras</small></p></div>
<div class="card"><span class="num">05</span><p class="ct">PMOC para empresas<small>Plano de manutenção exigido por lei</small></p></div></div></div>`,
`<div class="pad"><p class="eb">A diferença</p><h2>POR QUE UM<br><span class="hl">ENGENHEIRO?</span></h2><div class="list">
<div class="card"><span class="chk">✓</span><p class="ct">BTU calculado para o seu ambiente<small>Nem pequeno demais, nem grande demais</small></p></div>
<div class="card"><span class="chk">✓</span><p class="ct">Parte elétrica avaliada<small>Fundamental em prédio antigo</small></p></div>
<div class="card"><span class="chk">✓</span><p class="ct">Medição de pressão, corrente e temperatura<small>Tudo conferido antes de entregar</small></p></div>
<div class="card"><span class="chk">✓</span><p class="ct">Garantia de 90 dias por escrito<small>Serviço com responsabilidade</small></p></div></div></div>`,
`<div class="pad tight"><p class="eb">Instalação do jeito certo</p><h2>O QUE A GENTE<br>FAZ <span class="hl">EM CADA</span><br>INSTALAÇÃO</h2><div class="list">
<div class="card"><span class="num">1</span><p class="ct">Fixação firme das unidades</p></div>
<div class="card"><span class="num">2</span><p class="ct">Flangeamento da tubulação de cobre</p></div>
<div class="card"><span class="num">3</span><p class="ct"><b class="hl">Vácuo</b> no sistema (tira ar e umidade)</p></div>
<div class="card"><span class="num">4</span><p class="ct">Teste de vazamento</p></div>
<div class="card"><span class="num">5</span><p class="ct">Teste de funcionamento e acabamento</p></div></div></div>`,
`<div class="pad" style="justify-content:center"><p class="eb">Atenção</p><h1 style="font-size:120px">AR ECONÔMICO<br><span class="or">MAL INSTALADO</span><br>GASTA IGUAL<br>A UM RUIM</h1><p style="font-size:40px;color:#9FB3C8;margin-top:40px;line-height:1.35">Sem vácuo, com BTU errado ou com vazamento, o compressor força, a conta sobe e o aparelho dura menos.</p></div>`,
`<div class="pad"><p class="eb">Facilidade</p><h2>PAGAMENTO<br>DO SEU <span class="hl">JEITO</span></h2><div class="list" style="margin-top:70px;gap:30px">
<div class="card" style="padding:44px 40px"><span class="chk" style="background:#38D3FF">$</span><p class="ct" style="font-size:44px">Pix com desconto</p></div>
<div class="card" style="padding:44px 40px"><span class="chk" style="background:#FFD23F">5x</span><p class="ct" style="font-size:44px">Cartão em até 5x sem juros</p></div>
<div class="card" style="padding:44px 40px"><span class="chk">✓</span><p class="ct" style="font-size:44px">Orçamento sem compromisso</p></div></div></div>`,
`<div class="pad" style="justify-content:space-between;padding-bottom:150px"><div><p class="eb">Fale com a gente</p><h1 style="font-size:124px">PEÇA SEU<br><span class="hl">ORÇAMENTO</span></h1></div>
<div style="background:#38D3FF;color:#05101E;border-radius:36px;padding:44px 48px"><p style="font-size:34px;font-weight:900;letter-spacing:3px">WHATSAPP</p><p style="font-family:A;font-size:110px;line-height:1.05">(21) 99799-0386</p><p style="font-size:32px;margin-top:8px">Eng. Mecânico Pedro Abreu · Rio de Janeiro</p></div>
<div style="display:flex;align-items:center;justify-content:space-between"><img src="file:///home/user/Pexuseng/conteudo/carrossel-institucional/_logo.png" style="width:440px;margin-left:-14px"><p style="font-size:32px;color:#FFD23F;font-weight:900;text-align:right">Salve e mande<br>para quem precisa ✓</p></div></div>`];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(let i=0;i<S.length;i++){fs.writeFileSync(OUT+'/_t.html','<html><head><style>'+css+'</style></head><body><div class="bg"></div>'+S[i]+foot(i+1)+'</body></html>');
await p.goto('file://'+OUT+'/_t.html');await p.waitForTimeout(500);await p.screenshot({path:OUT+'/pexus-carrossel-'+(i+1)+'.png'});}
fs.unlinkSync(OUT+'/_t.html');await b.close()})();
