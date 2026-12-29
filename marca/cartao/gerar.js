// Cartão de visita PEXUS — 90x50 mm + 3 mm de sangria (96x56 mm), frente e verso, PDF vetorial para gráfica.
// Uso: node gerar.js  -> cartao-visita-pexus.pdf + previews PNG
const {chromium}=require('playwright');const fs=require('fs');
const D=__dirname;const FONTS='file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/';
const logo=fs.readFileSync(D+'/../logo-pexus-negativo.svg','utf8').replace('<rect width="380" height="100" fill="#0F2340"/>','').replace(/Montserrat, Arial/g,'M, Arial');
const qr=fs.readFileSync(D+'/qr.svg','utf8');
const css=`@font-face{font-family:M;font-weight:700;src:url(${FONTS}montserrat-latin-700-normal.woff2)}
@font-face{font-family:M;font-weight:900;src:url(${FONTS}montserrat-latin-900-normal.woff2)}
@page{size:96mm 56mm;margin:0}*{margin:0;box-sizing:border-box}
body{font-family:M,Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:96mm;height:56mm;position:relative;overflow:hidden;page-break-after:always}
.f{background:#0F2340}
.f .lg{position:absolute;left:14mm;top:15mm;width:68mm}.f .lg svg{width:100%;height:auto;display:block}
.f .sl{position:absolute;left:0;right:0;top:36.5mm;text-align:center;color:#C9CFD6;font-size:2.55mm;font-weight:700;letter-spacing:.15mm}
.f .ln{position:absolute;left:0;height:.35mm;background:#5B95DB;opacity:.35}
.v{background:#fff;color:#13202D}
.v .bar{position:absolute;left:0;top:0;bottom:0;width:6.5mm;background:#2F62A8}
.v .bar i{position:absolute;right:0;top:0;bottom:0;width:1mm;background:#5B95DB}
.v .tx{position:absolute;left:11.5mm;top:9mm;width:50mm}
.v h1{font-size:4.6mm;font-weight:900;color:#0F2340;letter-spacing:.05mm}
.v .cg{font-size:2.35mm;color:#5B6B7A;margin-top:1mm;font-weight:700}
.v .ct{margin-top:4.2mm;display:flex;flex-direction:column;gap:1.6mm;font-size:2.75mm;font-weight:700;color:#13202D}
.v .ct b{color:#2F62A8;font-weight:900;display:inline-block;width:23mm;font-size:2.2mm;letter-spacing:.2mm}
.v .sv{position:absolute;left:11.5mm;right:5mm;bottom:7.5mm;font-size:2mm;color:#5B6B7A;font-weight:700;border-top:.25mm solid #DCE3EA;padding-top:1.8mm}
.v .qr{position:absolute;right:7mm;top:10mm;width:24mm;text-align:center}
.v .qr svg{width:22mm;height:22mm;display:block;margin:0 auto}
.v .qr p{font-size:1.9mm;color:#2F62A8;font-weight:900;margin-top:1.2mm;letter-spacing:.1mm}
.guia .pg:after{content:'';position:absolute;inset:3mm;border:.2mm dashed #F29D38;pointer-events:none}`;
const frente=`<div class="pg f"><div class="ln" style="bottom:12mm;width:96mm"></div><div class="ln" style="bottom:9.5mm;width:70mm"></div><div class="ln" style="bottom:7mm;width:46mm"></div>
<div class="lg">${logo}</div><p class="sl">Refrigeração e Climatização</p></div>`;
const verso=`<div class="pg v"><div class="bar"><i></i></div><div class="tx"><h1>Eng. Pedro Abreu</h1><p class="cg">Engenheiro Mecânico</p>
<div class="ct"><span><b>WHATSAPP</b>(21) 99799-0386</span><span><b>INSTAGRAM</b>@pexus_eng_sol</span><span><b>ATENDIMENTO</b>Rio de Janeiro</span></div></div>
<div class="qr">${qr}<p>FALE NO WHATSAPP</p></div>
<p class="sv">Instalação · Higienização · Manutenção · PMOC · Projetos · Refrigeração</p></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const page=(body,cls='')=>`<html><head><meta charset="utf-8"><style>${css}</style></head><body class="${cls}">${body}</body></html>`;
fs.writeFileSync(D+'/_t.html',page(frente+verso));await p.goto('file://'+D+'/_t.html');await p.waitForTimeout(500);
await p.pdf({path:D+'/cartao-visita-pexus.pdf',width:'96mm',height:'56mm',printBackground:true,preferCSSPageSize:true});
const pp=await b.newPage({viewport:{width:363,height:212},deviceScaleFactor:3});
for(const [n,h,c] of [['frente',frente,''],['verso',verso,''],['frente-guia',frente,'guia'],['verso-guia',verso,'guia']]){fs.writeFileSync(D+'/_t.html',page(h,c));await pp.goto('file://'+D+'/_t.html');await pp.waitForTimeout(400);await pp.screenshot({path:D+'/preview-'+n+'.png'});}
fs.unlinkSync(D+'/_t.html');await b.close()})();
