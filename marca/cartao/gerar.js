// Cartão de visita PEXUS v3 — 90x50 mm + 3 mm de sangria (96x56 mm), frente e verso, PDF para gráfica.
// Estilo: painéis em chevron (azul-marinho + branco), faixa âmbar e desenho técnico (blueprint) do split.
// Uso: node gerar.js  -> cartao-visita-pexus.pdf + preview-frente.png / preview-verso.png
const {chromium}=require('playwright');const fs=require('fs');
const D=__dirname;const FONTS='file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/';
const L='file://'+D+'/../camisa/logo_completo.png';
const qr=fs.readFileSync(D+'/qr.svg','utf8').replace(/<\?xml[^>]*>/,'').replace('<svg ','<svg x="0" y="0" width="11" height="11" ');
const NV='#0F2340',NV2='#163056',AM='#F29D38',AZ='#2F62A8',LN='#7E9CC4';
// grade de papel milimetrado
const grid=(x0,x1,y0,y1,st,c)=>{let g='';for(let x=x0;x<=x1;x+=st)g+=`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}"/>`;for(let y=y0;y<=y1;y+=st)g+=`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/>`;return `<g stroke="${c}" stroke-width=".08">${g}</g>`};
const arrow=(x1,y1,x2,y2,t,tx,ty,rot=0)=>`<g stroke="${LN}" stroke-width=".12" fill="${LN}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><path d="M${x1} ${y1} l.5 .25 v-.5z" transform="rotate(${Math.atan2(y2-y1,x2-x1)*180/Math.PI} ${x1} ${y1})"/><path d="M${x2} ${y2} l-.5 .25 v-.5z" transform="rotate(${Math.atan2(y2-y1,x2-x1)*180/Math.PI} ${x2} ${y2})"/></g><text x="${tx}" y="${ty}" font-size="1.25" fill="${LN}" font-weight="700" transform="rotate(${rot} ${tx} ${ty})" text-anchor="middle">${t}</text>`;
// desenho técnico: evaporadora + condensadora + linhas frigoríficas
const sistema=`<g fill="none" stroke="${AZ}" stroke-width=".22" stroke-linejoin="round" stroke-linecap="round">
<!-- parede/teto -->
<path d="M66 8.5H92" stroke="${LN}" stroke-width=".15" stroke-dasharray=".8 .5"/>
<!-- evaporadora -->
<rect x="69" y="11.5" width="20" height="6.2" rx="1.4"/>
<path d="M69.6 15.6H88.4M70.4 16.6H87.6"/><path d="M70 13.2H80" stroke="${LN}" stroke-width=".12"/>
<rect x="84.6" y="12.6" width="2.6" height="1.2" rx=".3" stroke-width=".15"/>
<path d="M72 18.6 q2 1.6 4 0 M77 18.6 q2 1.6 4 0 M82 18.6 q2 1.6 4 0" stroke="${LN}" stroke-width=".14"/>
<!-- linhas frigoríficas -->
<path d="M89 14.2 H90.6 V31.5 H87.5"/><path d="M89 15.2 H91.6 V32.5 H87.5"/>
<!-- condensadora isométrica -->
<path d="M70.5 30 L84.5 30 L87.5 28 L73.5 28 Z"/>
<path d="M70.5 30 V45 H84.5 V30 M84.5 45 L87.5 43 V28"/>
<circle cx="77.5" cy="37.5" r="5.4"/><circle cx="77.5" cy="37.5" r="4.4" stroke-width=".12"/>
<circle cx="77.5" cy="37.5" r="3.2" stroke-width=".1"/><circle cx="77.5" cy="37.5" r="1.9" stroke-width=".1"/>
<circle cx="77.5" cy="37.5" r=".7" fill="${AZ}"/>
<path d="M77.5 37.5 q2.4 -2 3.4 -.6 M77.5 37.5 q-2.2 2.2 -3.4 .6 M77.5 37.5 q.6 -3 -1 -3.4 M77.5 37.5 q-.4 3 1.2 3.3" stroke-width=".14"/>
<path d="M85.2 31 L86.8 30 V42 L85.2 43 Z" stroke-width=".12"/>
<path d="M70 46.6 H85.5 M72 45 v1.6 M83 45 v1.6" stroke="${LN}" stroke-width=".14"/>
</g>
${arrow(69,22.4,89,22.4,'≈ 80 cm',79,21.8)}
${arrow(67.4,8.5,67.4,11.5,'15 cm',66.6,10,-90)}
<text x="69" y="49.6" font-size="1.1" fill="${LN}" font-weight="700" letter-spacing=".12">SPLIT HI-WALL · INSTALAÇÃO</text>`;
// condensadora em perspectiva para o verso
const cond=`<g fill="none" stroke="${AZ}" stroke-width=".22" stroke-linejoin="round" stroke-linecap="round">
<path d="M7 19 L23 19 L28 15.5 L12 15.5 Z"/><path d="M7 19 V40 H23 V19 M23 40 L28 36.5 V15.5"/>
<circle cx="15" cy="29.5" r="6.4"/><circle cx="15" cy="29.5" r="5.2" stroke-width=".12"/><circle cx="15" cy="29.5" r="3.8" stroke-width=".1"/><circle cx="15" cy="29.5" r="2.4" stroke-width=".1"/><circle cx="15" cy="29.5" r=".8" fill="${AZ}"/>
<path d="M15 29.5 q3 -2.4 4 -.6 M15 29.5 q-2.8 2.6 -4 .6 M15 29.5 q.8 -3.6 -1.2 -4 M15 29.5 q-.6 3.6 1.4 4" stroke-width=".14"/>
<path d="M23.8 22 L27.2 19.6 V34 L23.8 36.4 Z" stroke-width=".12"/>
<path d="M28 20 H31 M28 21.2 H31" stroke-width=".18"/>
<path d="M6 42 H24" stroke="${LN}" stroke-width=".14"/></g>
${arrow(7,44,23,44,'R-32 · INVERTER',15,46.2)}`;
// ícones (24x24 -> escala)
const ic={
wa:`<path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2z" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M8.8 8.2c.3-.7.6-.7 1-.7l.6.1c.2 0 .4.1.6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .7.6 1 1.4 1.8 2.4 2.4.3.2.5.2.7 0l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.3.4.5 0 .5-.2 1.4-1 1.8-.7.4-1.8.5-3.6-.3-2.2-1-3.7-3.1-4.1-3.8-.4-.6-.9-1.8-.5-3.4z" fill="#fff"/>`,
ig:`<rect x="4" y="4" width="16" height="16" rx="4.6" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="12" cy="12" r="3.8" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="16.9" cy="7.1" r="1.2" fill="#fff"/>`,
pin:`<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" fill="none" stroke="#fff" stroke-width="1.9"/><circle cx="12" cy="10" r="2.4" fill="#fff"/>`,
eng:`<path d="M5 15.5a7 7 0 0 1 14 0z" fill="none" stroke="#fff" stroke-width="1.9"/><path d="M3.5 15.5h17v2.5h-17z" fill="#fff"/><path d="M12 8.5v-3" stroke="#fff" stroke-width="1.9"/>`};
const row=(y,k,t,sep=true)=>`<g transform="translate(45,${y})"><circle cx="1.9" cy="0" r="1.9" fill="${AM}"/><g transform="translate(.55,-1.35) scale(.112)">${ic[k]}</g><text x="5.2" y=".85" font-size="2.35" fill="#fff" font-weight="700">${t}</text>${sep?`<line x1="5.2" y1="3.1" x2="30" y2="3.1" stroke="#5B7BA6" stroke-width=".1"/>`:''}</g>`;
const svg=(b)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 96 56" width="96mm" height="56mm" font-family="M, Arial, sans-serif">${b}</svg>`;
const frente=svg(`<rect width="96" height="56" fill="#fff"/>
${grid(60,96,0,56,2,'#EAF0F7')}
<g transform="translate(-2.4,.6)">${sistema}</g>
<polygon points="0,0 52,0 64,28 52,56 0,56" fill="${NV}"/>
<polygon points="0,0 44,0 56,28 44,56 0,56" fill="${NV2}" opacity=".55"/>
<polygon points="0,0 36,0 48,28 36,56 0,56" fill="${NV}" opacity=".9"/>
<polygon points="52,0 55,0 67,28 55,56 52,56 64,28" fill="${AM}"/>
<polygon points="56.2,0 56.9,0 68.9,28 56.9,56 56.2,56 68.2,28" fill="${NV}"/>
<image href="${L}" x="6.5" y="12" width="44" height="18.86"/>
<line x1="7" y1="36.6" x2="13" y2="36.6" stroke="${AM}" stroke-width=".45"/>
<text x="7" y="40.6" font-size="2.15" fill="#fff" font-weight="900" letter-spacing=".32">REFRIGERAÇÃO E CLIMATIZAÇÃO</text>
<text x="7" y="44.2" font-size="1.85" fill="#9CC2EE" font-weight="700" letter-spacing=".2">Residencial · Comercial · PMOC</text>`);
const verso=svg(`<rect width="96" height="56" fill="${NV}"/>
<polygon points="58,0 96,0 96,56 58,56 70,28" fill="${NV2}" opacity=".6"/>
<polygon points="74,0 96,0 96,56 74,56 86,28" fill="${NV2}" opacity=".5"/>
${grid(0,40,0,56,2,'#EAF0F7').replace('<g ','<g clip-path="url(#cw)" ')}
<defs><clipPath id="cw"><polygon points="0,0 30,0 42,28 30,56 0,56"/></clipPath></defs>
<polygon points="0,0 30,0 42,28 30,56 0,56" fill="#fff" opacity=".0"/>
<g clip-path="url(#cw)"><rect width="42" height="56" fill="#fff"/>${grid(0,42,0,56,2,'#EAF0F7')}${cond}</g>
<polygon points="30,0 33,0 45,28 33,56 30,56 42,28" fill="${AM}"/>
<text x="47" y="12.4" font-size="3.85" fill="#fff" font-weight="900">Eng. Pedro Abreu</text>
<text x="47" y="16.4" font-size="1.85" fill="${AM}" font-weight="900" letter-spacing=".42">ENGENHEIRO MECÂNICO</text>
<line x1="47" y1="18.6" x2="53" y2="18.6" stroke="${AM}" stroke-width=".4"/>
${row(25,'wa','(21) 99799-0386')}${row(32,'ig','@pexus_eng_sol')}${row(39,'pin','Rio de Janeiro · RJ',false)}
<rect x="76.4" y="32.4" width="13" height="13" rx="1" fill="#fff"/>
<g transform="translate(77.4,33.4)">${qr}</g>
<text x="82.9" y="48" font-size="1.25" fill="#9CC2EE" font-weight="900" text-anchor="middle" letter-spacing=".15">WHATSAPP</text>
<image href="${L}" x="46.6" y="43" width="14" height="6" opacity=".9"/>`);
const css=`@font-face{font-family:M;font-weight:700;src:url(${FONTS}montserrat-latin-700-normal.woff2)}
@font-face{font-family:M;font-weight:900;src:url(${FONTS}montserrat-latin-900-normal.woff2)}
@page{size:96mm 56mm;margin:0}*{margin:0}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
.pg{width:96mm;height:56mm;position:relative;overflow:hidden;page-break-after:always}.pg svg{display:block}
.guia .pg:after{content:'';position:absolute;inset:3mm;border:.2mm dashed #F29D38}`;
const page=(b,c='')=>`<html><head><meta charset="utf-8"><style>${css}</style></head><body class="${c}">${b}</body></html>`;
const pg=x=>`<div class="pg">${x}</div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();
fs.writeFileSync(D+'/_t.html',page(pg(frente)+pg(verso)));await p.goto('file://'+D+'/_t.html');await p.waitForTimeout(600);
await p.pdf({path:D+'/cartao-visita-pexus.pdf',width:'96mm',height:'56mm',printBackground:true,preferCSSPageSize:true});
const pp=await b.newPage({viewport:{width:363,height:212},deviceScaleFactor:3});
for(const [n,h,c] of [['frente',frente,''],['verso',verso,''],['frente-guia',frente,'guia'],['verso-guia',verso,'guia']]){fs.writeFileSync(D+'/_t.html',page(pg(h),c));await pp.goto('file://'+D+'/_t.html');await pp.waitForTimeout(400);await pp.screenshot({path:D+'/preview-'+n+'.png'});}
fs.unlinkSync(D+'/_t.html');await b.close()})();
