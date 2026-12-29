// Cartão de visita PEXUS v4 (modelo escolhido pelo Pedro em 29/12/2026)
// 90x50 mm + 3 mm de sangria (96x56 mm). Pág. 1: logo. Pág. 2: contato + QR + fotos.
// Uso: node gerar.js  -> cartao-visita-pexus.pdf + preview-frente.png / preview-verso.png
const {chromium}=require('playwright');const fs=require('fs');
const D=__dirname;const FF='file://'+D+'/fonts/';const F2='file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/';
const U=f=>'file://'+D+'/'+f;
const LOGO='file://'+D+'/../camisa/logo_sem_slogan.png';
const qr=fs.readFileSync(D+'/qr.svg','utf8').replace(/<\?xml[^>]*>/,'').replace('<svg ','<svg x="0" y="0" width="11.4" height="11.4" ');
const BL='#2F7BFF';
const defs=`<defs>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".55"/></filter>
<filter id="glow2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter>
<linearGradient id="silver" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#D9DEE4"/><stop offset=".55" stop-color="#9AA4AF"/><stop offset="1" stop-color="#E8ECF0"/></linearGradient>
<linearGradient id="line" x1="0" x2="1"><stop offset="0" stop-color="${BL}" stop-opacity="0"/><stop offset=".2" stop-color="${BL}"/><stop offset=".5" stop-color="#8EC1FF"/><stop offset=".8" stop-color="${BL}"/><stop offset="1" stop-color="${BL}" stop-opacity="0"/></linearGradient>
<linearGradient id="lineL" x1="0" x2="1"><stop offset="0" stop-color="${BL}"/><stop offset=".7" stop-color="${BL}" stop-opacity=".8"/><stop offset="1" stop-color="${BL}" stop-opacity="0"/></linearGradient>
<linearGradient id="vig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
<clipPath id="ph"><polygon points="60.2,0 96,0 96,56 36.1,56"/></clipPath></defs>`;
const stone=`<image href="${U('pedra.jpg')}" x="0" y="0" width="96" height="56" preserveAspectRatio="none"/><rect width="96" height="56" fill="url(#vig)"/>`;
// faixa de canto com brilho azul (lado do logo)
const canto=(t)=>`<g transform="${t}">
<polygon points="0,12 12,0 17,0 0,17" fill="#1A2230" opacity=".9"/>
<polygon points="0,12.6 12.6,0 13.4,0 0,13.4" fill="${BL}" filter="url(#glow)"/>
<polygon points="0,12.75 12.75,0 13.1,0 0,13.1" fill="#CFE3FF"/>
<polygon points="0,17 17,0 17.25,0 0,17.25" fill="#AEB8C4" opacity=".8"/>
<polygon points="0,6 6,0 6.3,0 0,6.3" fill="#7F8A96" opacity=".6"/></g>`;
const svg=(b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 56" width="96mm" height="56mm" font-family="MS, Arial, sans-serif">${defs}${b}</svg>`;
const frente=svg(`${stone}
${canto('translate(0,0)')}${canto('translate(96,56) rotate(180)')}
<image href="${LOGO}" x="20.5" y="12.2" width="55" height="18.93"/>
<rect x="19" y="33.6" width="58" height=".32" fill="url(#line)"/><rect x="19" y="33.3" width="58" height=".9" fill="url(#line)" opacity=".5" filter="url(#glow)"/>
<text x="48" y="39.6" text-anchor="middle" font-size="2.75" font-style="italic" font-weight="400" fill="#E3E8EE">Inteligência Térmica e Conexão de Confiança.</text>`);
const verso=svg(`${stone}
<g clip-path="url(#ph)"><image href="${U('fotos-modelo.jpg')}" x="34.7" y="0" width="61.3" height="56" preserveAspectRatio="none"/></g>
<line x1="60.2" y1="0" x2="36.1" y2="56" stroke="${BL}" stroke-width="1.1" filter="url(#glow2)"/>
<line x1="60.2" y1="0" x2="36.1" y2="56" stroke="#9CC8FF" stroke-width=".35"/>
<line x1="61.2" y1="0" x2="37.1" y2="56" stroke="#C9D2DC" stroke-width=".18" opacity=".7"/>
<text x="9" y="15.2" font-size="5.6" font-weight="700" fill="url(#silver)" letter-spacing=".05">Pedro Abreu</text>
<text x="9" y="19.6" font-size="2.6" font-weight="400" fill="#D5DCE4">Engenheiro Mecânico</text>
<rect x="9" y="21.6" width="33" height=".32" fill="url(#lineL)"/><rect x="9" y="21.3" width="33" height=".9" fill="url(#lineL)" opacity=".5" filter="url(#glow)"/>
<g transform="translate(9,24.3)"><circle cx="2.1" cy="2.1" r="2.1" fill="#25D366"/><g transform="translate(.62,.62) scale(.123)"><path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2z" fill="none" stroke="#fff" stroke-width="1.9"/><path d="M8.8 8.2c.3-.7.6-.7 1-.7l.6.1c.2 0 .4.1.6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .7.6 1 1.4 1.8 2.4 2.4.3.2.5.2.7 0l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.3.4.5 0 .5-.2 1.4-1 1.8-.7.4-1.8.5-3.6-.3-2.2-1-3.7-3.1-4.1-3.8-.4-.6-.9-1.8-.5-3.4z" fill="#fff"/></g></g>
<text x="15" y="27.4" font-size="3.05" font-weight="500" fill="#F2F5F8">+55 (21) 99799-0386</text>
<rect x="15.6" y="30" width="15.2" height="15.2" rx="1.6" fill="none" stroke="${BL}" stroke-width=".9" filter="url(#glow)"/>
<rect x="15.6" y="30" width="15.2" height="15.2" rx="1.6" fill="#fff" stroke="#6FAEFF" stroke-width=".3"/>
<g transform="translate(17.5,31.9)">${qr}</g>
<text x="23.2" y="47.9" text-anchor="middle" font-size="1.4" font-weight="500" fill="#C9D2DC" letter-spacing=".22">ESCANEIE O QR CODE</text>
<text x="23.2" y="49.7" text-anchor="middle" font-size="1.4" font-weight="500" fill="#C9D2DC" letter-spacing=".22">E FALE COMIGO</text>
<rect x="8.6" y="48.1" width="3.4" height=".3" fill="${BL}"/><rect x="34.4" y="48.1" width="3.4" height=".3" fill="${BL}"/>`);
const css=`@font-face{font-family:MS;font-weight:400;src:url(${FF}montserrat-latin-400-normal.woff2)}
@font-face{font-family:MS;font-weight:400;font-style:italic;src:url(${FF}montserrat-latin-400-italic.woff2)}
@font-face{font-family:MS;font-weight:500;src:url(${FF}montserrat-latin-500-normal.woff2)}
@font-face{font-family:MS;font-weight:700;src:url(${F2}montserrat-latin-700-normal.woff2)}
@page{size:96mm 56mm;margin:0}*{margin:0}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:96mm;height:56mm;position:relative;overflow:hidden;page-break-after:always}.pg svg{display:block}
.guia .pg:after{content:'';position:absolute;inset:3mm;border:.2mm dashed #F29D38}`;
const page=(b,c='')=>`<html><head><meta charset="utf-8"><style>${css}</style></head><body class="${c}">${b}</body></html>`;
const pg=x=>`<div class="pg">${x}</div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
fs.writeFileSync(D+'/_t.html',page(pg(frente)+pg(verso)));await p.goto('file://'+D+'/_t.html');await p.waitForTimeout(800);
await p.pdf({path:D+'/cartao-visita-pexus.pdf',width:'96mm',height:'56mm',printBackground:true,preferCSSPageSize:true});
const pp=await b.newPage({viewport:{width:363,height:212},deviceScaleFactor:3});
for(const [n,h,c] of [['frente',frente,''],['verso',verso,''],['frente-guia',frente,'guia'],['verso-guia',verso,'guia']]){fs.writeFileSync(D+'/_t.html',page(pg(h),c));await pp.goto('file://'+D+'/_t.html');await pp.waitForTimeout(500);await pp.screenshot({path:D+'/preview-'+n+'.png'});}
fs.unlinkSync(D+'/_t.html');await b.close()})();
