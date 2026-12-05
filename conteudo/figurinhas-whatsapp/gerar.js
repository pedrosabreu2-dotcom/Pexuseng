const {chromium}=require('playwright');const fs=require('fs');
const F='file:///home/user/Pexuseng/conteudo/dicas-rio/fonts/',D='file://'+__dirname+'/';
const I={ /* ícones 24x24 traço */
snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M4 10.5l3.4-.4L6 7M20 13.5l-3.4.4L18 17M4 13.5l3.4.4L6 17M20 10.5l-3.4-.4L18 7"/>',
clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.8 2.3"/>',
clip:'<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2.8h6V4M8.5 10h7M8.5 14h7M8.5 18h4"/>',
calc:'<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><rect x="8" y="5.5" width="8" height="4" rx="1"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01"/>',
plane:'<path d="M21.5 2.5L10.5 13.5M21.5 2.5l-7 19-4-8-8-4 19-7z"/>',
cal:'<rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M8.5 15.5l2.5 2.5 4.5-5"/>',
van:'<path d="M2 16.5V7.5a1.5 1.5 0 0 1 1.5-1.5H14v10.5M14 9.5h4l3.5 4v3H14"/><circle cx="7" cy="17.5" r="2.2"/><circle cx="17.5" cy="17.5" r="2.2"/>',
check:'<circle cx="12" cy="12" r="9.5"/><path d="M7.5 12.5l3 3 6-6.5"/>',
ac:'<rect x="2.5" y="4" width="19" height="8" rx="2"/><path d="M5.5 9.5h13M7 15.5c0 1.5-1 2-1 3.5M12 15.5c0 1.5-1 2-1 3.5M17 15.5c0 1.5-1 2-1 3.5"/>',
money:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M5.5 9.5v.01M18.5 14.5v.01"/>',
heart:'<path d="M12 20.5s-8.5-5.2-8.5-11a4.6 4.6 0 0 1 8.5-2.5 4.6 4.6 0 0 1 8.5 2.5c0 5.8-8.5 11-8.5 11z"/>',
phone:'<path d="M5 3h3.5l1.8 4.6-2.3 1.6a12 12 0 0 0 6.8 6.8l1.6-2.3L21 15.5V19a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3 5.2 2 2 0 0 1 5 3z"/>',
cam:'<rect x="3" y="3" width="18" height="18" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><path d="M17.3 6.7h.01"/>',
spark:'<path d="M12 2.5l2 6.5 6.5 2-6.5 2-2 6.5-2-6.5-6.5-2 6.5-2zM19 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
chat:'<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.2A8.5 8.5 0 1 1 20.5 11.5z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>'};
const N='#0A1A2F',G='#38D3FF',O='#FF6B2C',Y='#FFD23F',V='#3DFFA0',W='#ffffff';
const S=[
 {f:'01-bem-vindo',bg:N,fg:G,logo:'sym',t:['BEM-VINDO!'],s:'à PEXUS Engenharia',rot:-4},
 {f:'02-ola',bg:G,fg:N,ic:'chat',t:['OLÁ!'],s:'Como posso ajudar?',rot:3},
 {f:'03-um-momento',bg:Y,fg:N,ic:'clock',t:['SÓ UM','MOMENTO'],s:'já te respondo',rot:-3},
 {f:'04-orcamento-sem-compromisso',bg:O,fg:W,ic:'clip',t:['ORÇAMENTO'],s:'sem compromisso',rot:-4},
 {f:'05-preparando-orcamento',bg:N,fg:Y,ic:'calc',t:['PREPARANDO','SEU ORÇAMENTO'],rot:3,sm:1},
 {f:'06-orcamento-enviado',bg:V,fg:N,ic:'plane',t:['ORÇAMENTO','ENVIADO!'],rot:-3},
 {f:'07-agendado',bg:G,fg:N,ic:'cal',t:['AGENDADO!'],s:'até lá!',rot:4},
 {f:'08-a-caminho',bg:O,fg:W,ic:'van',t:['A CAMINHO!'],s:'equipe PEXUS',rot:-4},
 {f:'09-servico-concluido',bg:V,fg:N,ic:'check',t:['SERVIÇO','CONCLUÍDO'],rot:3},
 {f:'10-ar-gelando',bg:N,fg:G,ic:'ac',t:['AR','GELANDO!'],rot:-3,snow:1},
 {f:'11-pagamento',bg:Y,fg:N,ic:'money',t:['PIX COM','DESCONTO'],s:'ou 5x sem juros',rot:3},
 {f:'12-obrigado',bg:N,fg:W,ic:'heart',icc:O,t:['OBRIGADO!'],s:'pela preferência',rot:-4},
 {f:'13-contato',bg:N,fg:W,logo:'full',t:['(21) 99799-0386'],s:'chama no WhatsApp',rot:-3,phone:1},
 {f:'14-siga',bg:O,fg:W,ic:'cam',t:['SIGA'],s:'@pexus_eng_sol',rot:4,big:1},
 {f:'15-engenharia',bg:G,fg:N,logo:'sym',t:['INSTALAÇÃO','COM ENGENHARIA'],rot:-3,sm:1},
 {f:'16-higienizacao',bg:V,fg:N,ic:'spark',t:['HIGIENIZAÇÃO','EM DIA'],rot:3,sm:1}];
const html=s=>`<!doctype html><meta charset=utf8><style>
@font-face{font-family:A;src:url(${F}anton.woff2)}@font-face{font-family:M;font-weight:700;src:url(${F}montserrat-latin-700-normal.woff2)}@font-face{font-family:M;font-weight:900;src:url(${F}montserrat-latin-900-normal.woff2)}
html,body{margin:0;background:transparent}#s{width:512px;height:512px;display:grid;place-items:center}
.b{transform:rotate(${s.rot}deg);background:${s.bg};color:${s.fg};border:12px solid #fff;border-radius:44px;padding:26px 26px 30px;box-shadow:0 8px 0 rgba(0,0,0,.28),0 0 0 3px rgba(0,0,0,.08);display:flex;flex-direction:column;align-items:center;gap:8px;max-width:440px;text-align:center}
svg{width:${s.big?130:100}px;height:${s.big?130:100}px;fill:none;stroke:${s.icc||s.fg};stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}
h1{font:400 ${s.phone?52:s.sm?56:s.t.join('').length>9?70:86}px/0.98 A,Impact,sans-serif;margin:0;letter-spacing:.01em;white-space:nowrap}
p{font:900 ${s.f==='14-siga'?36:30}px/1.1 M,sans-serif;margin:4px 0 0}
img.sym{width:${s.f==='15-engenharia'?100:126}px}img.full{width:360px}
.tel{display:flex;align-items:center;gap:8px;font:900 27px M,sans-serif;margin-top:8px;padding:6px 16px;border-radius:999px;background:${s.fg};color:${s.bg};white-space:nowrap}.tel svg{width:26px;height:26px;stroke:${s.bg};stroke-width:2.6}
</style><div id=s><div class=b>
${s.logo==='sym'?`<img class=sym src="${D}sym.png">`:s.logo==='full'?`<img class=full src="${D}logo.png">`:`<svg viewBox="0 0 24 24">${I[s.ic]}</svg>`}
<h1>${s.t.join('<br>')}</h1>${s.s?`<p>${s.s}</p>`:''}${s.phone?'':`<div class=tel><svg viewBox="0 0 24 24">${I.phone}</svg>(21) 99799-0386</div>`}</div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:512,height:512}});fs.mkdirSync('png',{recursive:true});
for(const s of S){fs.writeFileSync('t.html',html(s));await p.goto(D+'t.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(100);
 const fit=await p.$eval('.b',e=>{const r=e.getBoundingClientRect();return r.width<=500&&r.height<=500});if(!fit)console.log('NAO CABE',s.f);
 await p.screenshot({path:`png/${s.f}.png`,omitBackground:true})}
await b.close()})();
