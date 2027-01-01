// Post "Agenda aberta 2027" (01/01/2027) — feed 1080x1350 e story 1080x1920.
// Uso: node gerar.js   (Playwright pré-instalado)
const {chromium}=require('playwright');const fs=require('fs');
const OUT=__dirname;const FONTS='file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/';
const LOGO='file:///home/user/Pexuseng/marca/camisa/logo_sem_slogan.png';const FOTO='file://'+OUT+'/foto.jpg';
const css=(H)=>`@font-face{font-family:A;src:url(${FONTS}anton.woff2)}
@font-face{font-family:M;font-weight:900;src:url(${FONTS}montserrat-latin-900-normal.woff2)}
@font-face{font-family:M;font-weight:700;src:url(${FONTS}montserrat-latin-700-normal.woff2)}
*{box-sizing:border-box;margin:0}
body{width:1080px;height:${H}px;background:#000;color:#EAF4FB;font-family:M;font-weight:700;overflow:hidden;position:relative}
.foto{position:absolute;left:0;right:0;top:0;height:${H*0.5}px;background:url(${FOTO}) center/cover}
.foto:after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.6) 0%,rgba(0,0,0,.2) 30%,rgba(0,0,0,.55) 70%,#000 100%)}
.bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 110%,#0F2A4D 0%,rgba(6,14,26,0) 60%)}
.pad{position:absolute;inset:0;padding:60px 72px;display:flex;flex-direction:column;align-items:center;text-align:center}
.logo{width:430px;filter:drop-shadow(0 6px 20px rgba(0,0,0,.8))}
.sp{flex:1}
.tag{display:inline-block;background:#F29D38;color:#05101E;font-weight:900;font-size:30px;letter-spacing:6px;padding:12px 30px;border-radius:40px}
h1{font-family:A;font-weight:400;font-size:${H>1500?200:176}px;line-height:.95;margin-top:22px;text-shadow:0 8px 30px rgba(0,0,0,.8)}
h1 span{color:#38D3FF}
.sub{font-size:36px;line-height:1.3;color:#DCE8F2;margin-top:20px}
.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:30px}
.chip{background:rgba(56,211,255,.10);border:2px solid rgba(56,211,255,.40);color:#BFEFFF;border-radius:40px;padding:10px 24px;font-size:27px;font-weight:900}
.cta{margin-top:36px;display:flex;align-items:center;gap:20px;background:#25D366;color:#04140A;border-radius:60px;padding:20px 44px;font-weight:900;font-size:46px;box-shadow:0 14px 40px rgba(37,211,102,.35)}
.cta svg{width:54px;height:54px}
.mini{margin-top:20px;font-size:26px;color:#9FB3C8;letter-spacing:1px}`;
const wa=`<svg viewBox="0 0 32 32"><path fill="#04140A" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.5.7 4.8 2 6.8L3 29l6.8-2.2c1.9 1 4 1.6 6.2 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-2 0-3.9-.6-5.6-1.6l-.4-.2-4 1.3 1.3-3.9-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.8C5.3 9.8 10.1 5 16 5s10.7 4.8 10.7 10.7S21.9 26.2 16 26.2zm5.9-8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1c-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2s0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.1-1.2 2.8 1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>`;
const html=(H)=>`<html><head><style>${css(H)}</style></head><body><div class="foto"></div><div class="bg"></div><div class="pad">
<img class="logo" src="${LOGO}"><div class="sp"></div>
<div class="tag">2027 CHEGOU</div>
<h1>AGENDA<br><span>ABERTA</span></h1>
<div class="sub">Já estamos agendando os serviços de janeiro.<br>Garanta seu horário antes do pico do verão.</div>
<div class="chips"><div class="chip">Instalação de split</div><div class="chip">Limpeza e higienização</div><div class="chip">Manutenção e conserto</div><div class="chip">Carga de gás</div><div class="chip">Geladeira e freezer</div><div class="chip">PMOC para empresas</div><div class="chip">Consultoria técnica</div><div class="chip">Visita técnica</div></div>
<div class="cta">${wa}(21) 99799-0386</div>
<div class="mini">Chame no WhatsApp e marque seu serviço • @pexus_eng_sol</div>
${H>1500?'<div style="height:140px"></div>':''}</div></body></html>`;
(async()=>{const b=await chromium.launch();
for(const [n,H] of [['feed',1350],['story',1920]]){const p=await b.newPage({viewport:{width:1080,height:H}});
const f=OUT+'/_'+n+'.html';fs.writeFileSync(f,html(H));await p.goto('file://'+f);await p.waitForTimeout(600);
await p.screenshot({path:OUT+'/agenda-aberta-'+n+'.png'});fs.unlinkSync(f);}
await b.close();})();
