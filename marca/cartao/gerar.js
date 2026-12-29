// Cartão de visita PEXUS — 90x50 mm + 3 mm de sangria (96x56 mm), frente e verso, PDF vetorial para gráfica.
// Uso: node gerar.js  -> cartao-visita-pexus.pdf + previews PNG
const {chromium}=require('playwright');const fs=require('fs');
const D=__dirname;const FONTS='file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/';
const L='file://'+D+'/../camisa/logo_completo.png';const SY='file://'+D+'/simbolo-original.png';
const qr=fs.readFileSync(D+'/qr.svg','utf8');
const css=`@font-face{font-family:M;font-weight:700;src:url(${FONTS}montserrat-latin-700-normal.woff2)}
@font-face{font-family:M;font-weight:900;src:url(${FONTS}montserrat-latin-900-normal.woff2)}
@page{size:96mm 56mm;margin:0}*{margin:0;box-sizing:border-box}
body{font-family:M,Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:96mm;height:56mm;position:relative;overflow:hidden;page-break-after:always;background:radial-gradient(ellipse at 50% 120%,#13325C 0%,#07111F 55%,#000 85%)}
.f .lg{position:absolute;left:50%;top:50%;width:72mm;transform:translate(-50%,-52%)}
.f .gl{position:absolute;left:50%;top:50%;width:80mm;height:30mm;transform:translate(-50%,-50%);background:radial-gradient(ellipse,rgba(91,149,219,.22),rgba(91,149,219,0) 70%)}
.met{background:linear-gradient(180deg,#FFFFFF 0%,#C9CFD6 45%,#8A96A3 55%,#E3E8EE 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.ln{position:absolute;left:0;right:0;bottom:5.5mm;height:.4mm;background:linear-gradient(90deg,rgba(91,149,219,0),#5B95DB 30%,#9CC2EE 50%,#5B95DB 70%,rgba(91,149,219,0))}
.v .wm{position:absolute;right:-9mm;bottom:-10mm;width:42mm;opacity:.10}
.v .tx{position:absolute;left:9mm;top:8.5mm;width:52mm}
.v h1{font-size:4.9mm;font-weight:900;letter-spacing:.1mm}
.v .cg{font-size:2.35mm;color:#9CC2EE;margin-top:1.1mm;font-weight:700;letter-spacing:.15mm}
.v .ct{margin-top:4.2mm;display:flex;flex-direction:column;gap:1.7mm;font-size:2.8mm;font-weight:700;color:#E3E8EE}
.v .ct b{color:#5B95DB;font-weight:900;display:inline-block;width:23mm;font-size:2.15mm;letter-spacing:.2mm}
.v .sv{position:absolute;left:9mm;right:9mm;bottom:7mm;font-size:2mm;color:#9FB3C8;font-weight:700;border-top:.25mm solid rgba(91,149,219,.45);padding-top:1.8mm}
.v .qr{position:absolute;right:7.5mm;top:8.5mm;width:24mm;text-align:center}
.v .qr .bx{background:#fff;border-radius:1.6mm;padding:1.4mm;width:22.5mm;margin:0 auto;border:.35mm solid #5B95DB}
.v .qr svg{width:100%;height:auto;display:block}
.v .qr p{font-size:1.85mm;color:#9CC2EE;font-weight:900;margin-top:1.3mm;letter-spacing:.1mm}
.guia .pg:after{content:'';position:absolute;inset:3mm;border:.2mm dashed #F29D38;pointer-events:none}`;
const frente=`<div class="pg f"><div class="gl"></div><img class="lg" src="${L}"><div class="ln"></div></div>`;
const verso=`<div class="pg v"><img class="wm" src="${SY}"><div class="tx"><h1 class="met">Eng. Pedro Abreu</h1><p class="cg">ENGENHEIRO MECÂNICO</p>
<div class="ct"><span><b>WHATSAPP</b>(21) 99799-0386</span><span><b>INSTAGRAM</b>@pexus_eng_sol</span><span><b>ATENDIMENTO</b>Rio de Janeiro</span></div></div>
<div class="qr"><div class="bx">${qr}</div><p>FALE NO WHATSAPP</p></div>
<p class="sv">Instalação · Higienização · Manutenção · PMOC · Projetos · Refrigeração</p><div class="ln"></div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const page=(body,cls='')=>`<html><head><meta charset="utf-8"><style>${css}</style></head><body class="${cls}">${body}</body></html>`;
fs.writeFileSync(D+'/_t.html',page(frente+verso));await p.goto('file://'+D+'/_t.html');await p.waitForTimeout(500);
await p.pdf({path:D+'/cartao-visita-pexus.pdf',width:'96mm',height:'56mm',printBackground:true,preferCSSPageSize:true});
const pp=await b.newPage({viewport:{width:363,height:212},deviceScaleFactor:3});
for(const [n,h,c] of [['frente',frente,''],['verso',verso,''],['frente-guia',frente,'guia'],['verso-guia',verso,'guia']]){fs.writeFileSync(D+'/_t.html',page(h,c));await pp.goto('file://'+D+'/_t.html');await pp.waitForTimeout(400);await pp.screenshot({path:D+'/preview-'+n+'.png'});}
fs.unlinkSync(D+'/_t.html');await b.close()})();
