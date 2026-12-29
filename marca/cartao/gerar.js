// Cartão de visita PEXUS — 90x50 mm + 3 mm de sangria (96x56 mm), frente e verso, PDF vetorial para gráfica.
// Uso: node gerar.js  -> cartao-visita-pexus.pdf + previews PNG
const {chromium}=require('playwright');const fs=require('fs');
const D=__dirname;const FONTS='file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/';
const L='file://'+D+'/../camisa/logo_completo.png';const FT='file://'+D+'/foto-ambiente.jpg';
const qr=fs.readFileSync(D+'/qr.svg','utf8');
const C='#3AA8DC';
const css=`@font-face{font-family:M;font-weight:700;src:url(${FONTS}montserrat-latin-700-normal.woff2)}
@font-face{font-family:M;font-weight:900;src:url(${FONTS}montserrat-latin-900-normal.woff2)}
@page{size:96mm 56mm;margin:0}*{margin:0;box-sizing:border-box}
body{font-family:M,Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:96mm;height:56mm;position:relative;overflow:hidden;page-break-after:always}
.f{background:#0F2340}
.f .ft{position:absolute;inset:0;background:url(${FT}) center/cover}
.f .gr{position:absolute;inset:0;background:linear-gradient(90deg,#0B1B33 0%,#0F2340 34%,rgba(15,35,64,.75) 50%,rgba(15,35,64,.15) 75%,rgba(15,35,64,0) 100%)}
.f .lg{position:absolute;left:8mm;top:7mm;width:36mm}
.f h1{position:absolute;left:8mm;top:25mm;font-size:4.8mm;line-height:1.08;font-weight:900;color:#fff;letter-spacing:-.05mm}
.f h1 span{color:${C}}
.f .sub{position:absolute;left:8mm;top:37.5mm;font-size:2.05mm;line-height:1.35;color:#C9D6E3;font-weight:700}
.pill{position:absolute;background:#fff;color:#0F2340;border-radius:5mm;padding:1mm 2.4mm 1mm 1.8mm;font-size:1.85mm;font-weight:900;display:flex;align-items:center;gap:1.1mm;box-shadow:0 .6mm 1.6mm rgba(0,0,0,.25);white-space:nowrap}
.pill i{width:1.5mm;height:1.5mm;border-radius:50%;background:${C};border:.35mm solid #CFEAF6;display:block}
.th{position:absolute;right:7mm;bottom:8mm;width:15mm;height:15mm;border-radius:50%;background:#fff;box-shadow:0 .8mm 2mm rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center}
.th div{width:12mm;height:12mm;border-radius:50%;border:1.2mm solid ${C};border-right-color:#0F2340;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#0F2340}
.th b{font-size:3.7mm;font-weight:900;line-height:1}.th small{font-size:1mm;letter-spacing:.1mm;color:#5B6B7A;margin-top:.3mm}
.v{background:#fff;color:#0F2340}
.v .tp{position:absolute;left:8mm;top:7.5mm;border:.3mm solid #D5DEE8;border-radius:3mm;padding:.8mm 2.2mm;font-size:1.6mm;font-weight:900;letter-spacing:.35mm;color:#0F2340;display:flex;align-items:center;gap:1.2mm}
.v .tp:before{content:'';width:2.6mm;height:.4mm;background:${C};display:block}
.v h1{position:absolute;left:8mm;top:14mm;font-size:5mm;font-weight:900;letter-spacing:-.05mm}
.v .cg{position:absolute;left:8mm;top:20.6mm;font-size:2.3mm;font-weight:700;color:${C}}
.v .ct{position:absolute;left:8mm;top:26.5mm;width:56mm;display:flex;flex-direction:column;gap:1.4mm;font-size:2.5mm;font-weight:700;color:#13202D}
.v .ct b{display:inline-block;width:17mm;font-size:1.75mm;letter-spacing:.25mm;color:#7A8A9A;font-weight:900}
.v .bt{position:absolute;left:8mm;bottom:7mm;background:${C};color:#fff;border-radius:5mm;padding:1.5mm 3.4mm;font-size:2.3mm;font-weight:900;box-shadow:0 .7mm 1.8mm rgba(58,168,220,.45)}
.v .qr{position:absolute;right:8mm;top:9mm;width:24mm;text-align:center}
.v .qr .bx{background:#fff;border-radius:2mm;padding:1.6mm;border:.3mm solid #D5DEE8;box-shadow:0 .6mm 1.8mm rgba(15,35,64,.12)}
.v .qr svg{width:100%;height:auto;display:block}
.v .qr p{font-size:1.65mm;color:#7A8A9A;font-weight:900;margin-top:1.4mm;letter-spacing:.2mm}
.v .ft2{position:absolute;right:0;bottom:0;left:0;height:1.2mm;background:linear-gradient(90deg,#0F2340,${C})}
.guia .pg:after{content:'';position:absolute;inset:3mm;border:.2mm dashed #F29D38;pointer-events:none}`;
const frente=`<div class="pg f"><div class="ft"></div><div class="gr"></div>
<img class="lg" src="${L}">
<h1>Conforto térmico<br>com <span>engenharia.</span></h1>
<p class="sub">Refrigeração e Climatização<br>Rio de Janeiro</p>
<div class="th"><div><small>CONFORTO</small><b>22°</b></div></div>
<div class="pill" style="right:24mm;bottom:15mm"><i></i>Engenheiro responsável</div><div class="pill" style="right:24mm;bottom:9mm"><i></i>Garantia na instalação</div></div>`;
const verso=`<div class="pg v"><p class="tp">ESPECIALISTA EM CLIMATIZAÇÃO</p>
<h1>Eng. Pedro Abreu</h1><p class="cg">Engenheiro Mecânico</p>
<div class="ct"><span><b>WHATSAPP</b>(21) 99799-0386</span><span><b>INSTAGRAM</b>@pexus_eng_sol</span><span><b>SERVIÇOS</b>Instalação · Limpeza · PMOC</span></div>
<div class="bt">Agende pelo WhatsApp →</div>
<div class="qr"><div class="bx">${qr}</div><p>APONTE A CÂMERA</p></div><div class="ft2"></div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const page=(body,cls='')=>`<html><head><meta charset="utf-8"><style>${css}</style></head><body class="${cls}">${body}</body></html>`;
fs.writeFileSync(D+'/_t.html',page(frente+verso));await p.goto('file://'+D+'/_t.html');await p.waitForTimeout(500);
await p.pdf({path:D+'/cartao-visita-pexus.pdf',width:'96mm',height:'56mm',printBackground:true,preferCSSPageSize:true});
const pp=await b.newPage({viewport:{width:363,height:212},deviceScaleFactor:3});
for(const [n,h,c] of [['frente',frente,''],['verso',verso,''],['frente-guia',frente,'guia'],['verso-guia',verso,'guia']]){fs.writeFileSync(D+'/_t.html',page(h,c));await pp.goto('file://'+D+'/_t.html');await pp.waitForTimeout(400);await pp.screenshot({path:D+'/preview-'+n+'.png'});}
fs.unlinkSync(D+'/_t.html');await b.close()})();
