// Motor de animação das "Dicas PEXUS · Rio" — canvas 1080x1920, render(t) determinístico.
(()=>{
const W = 1080, H = 1920;
const C = { navy:'#0A1A2F', navy2:'#10284A', gelo:'#38D3FF', laranja:'#FF6B2C', amarelo:'#FFD23F', verde:'#3DFFA0', branco:'#FFFFFF', cinza:'#9FB3C8', logo:'#2F62A8', logo2:'#5B95DB', logo3:'#9CC2EE' };
const cv = document.getElementById('c'); const ctx = cv.getContext('2d');
const clamp = (x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const prog = (t,a,d)=>clamp((t-a)/d);
const easeOut = x=>1-Math.pow(1-x,3);
const backOut = x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}

function bg(t){
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,C.navy); g.addColorStop(1,C.navy2);
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(56,211,255,0.07)';
  for(let y=60;y<H;y+=60)for(let x=30;x<W;x+=60){ctx.beginPath();ctx.arc(x,y,2.2,0,Math.PI*2);ctx.fill()}
}
function waves(t,y0,alpha=0.35){
  for(let k=0;k<3;k++){
    ctx.beginPath(); const amp=18+k*8, y=y0+k*34, ph=t*(1.2+k*0.3)+k;
    for(let x=0;x<=W;x+=10){const yy=y+Math.sin(x/120+ph)*amp; x?ctx.lineTo(x,yy):ctx.moveTo(x,yy)}
    ctx.strokeStyle=`rgba(56,211,255,${alpha-k*0.09})`; ctx.lineWidth=5; ctx.stroke();
  }
}
function setFont(fam,size,weight){ctx.font = fam==='anton' ? `${size}px Anton` : `${weight||900} ${size}px Montserrat`;}
function fitSize(lines,fam,size,maxW,weight){
  let s=size; for(;s>30;s-=2){setFont(fam,s,weight); if(lines.every(l=>ctx.measureText(l.map?l.map(w=>w.w||w).join(' '):l).width<=maxW)) break} return s;
}
// palavras: [{w:'TEXTO', c:cor}] por linha; aparecem uma a uma com "pop"
function popWords(t,lines,{x=W/2,y,fam='anton',size=120,maxW=920,start=0,step=0.12,lh=1.05,align='center',color=C.branco,weight=900}){
  const L=lines.map(l=>l.map(w=>typeof w==='string'?{w,c:color}:w));
  const s=fitSize(L.map(l=>l.map(w=>w.w)),fam,size,maxW,weight); setFont(fam,s,weight);
  ctx.textBaseline='alphabetic'; let i=0;
  L.forEach((line,li)=>{
    const sp=ctx.measureText(' ').width; const ws=line.map(w=>ctx.measureText(w.w).width);
    const tot=ws.reduce((a,b)=>a+b,0)+sp*(line.length-1);
    let cx = align==='center'? x-tot/2 : x; const cy=y+li*s*lh;
    line.forEach((w,wi)=>{
      const p=prog(t,start+i*step,0.28); i++;
      if(p>0){ const sc=0.4+0.6*backOut(p);
        ctx.save(); ctx.globalAlpha=clamp(p*2); ctx.translate(cx+ws[wi]/2,cy-s*0.35); ctx.scale(sc,sc);
        ctx.fillStyle=w.c; ctx.textAlign='center'; ctx.fillText(w.w,0,s*0.35); ctx.restore(); }
      cx+=ws[wi]+sp;
    });
  });
  return {size:s, height:L.length*s*lh, words:i};
}
function wrap(text,fam,size,maxW,weight){setFont(fam,size,weight);const out=[];let cur='';for(const w of text.split(' ')){const tr=cur?cur+' '+w:w;if(ctx.measureText(tr).width>maxW&&cur){out.push(cur);cur=w}else cur=tr}if(cur)out.push(cur);return out}
function rrect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function chip(t,txt,x,y,{bgc=C.amarelo,fg=C.navy,size=40,start=0}={}){
  const p=easeOut(prog(t,start,0.35)); if(!p)return; setFont('m',size,900); const w=ctx.measureText(txt).width+size*1.1, h=size*1.7;
  ctx.save(); ctx.globalAlpha=p; ctx.translate(x,y+(1-p)*30); rrect(-w/2,-h/2,w,h,h/2); ctx.fillStyle=bgc; ctx.fill();
  ctx.fillStyle=fg; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,0,2); ctx.restore(); ctx.textBaseline='alphabetic';
}
function header(t,ep){
  setFont('m',34,900); ctx.fillStyle=C.gelo; ctx.textAlign='left'; ctx.fillText('DICAS PEXUS · RIO',80,300);
  chip(t,'#'+ep,W-150,288,{bgc:C.amarelo,size:34});
}
function progressBar(t,T){ctx.fillStyle='rgba(255,255,255,0.12)';ctx.fillRect(0,0,W,12);ctx.fillStyle=C.gelo;ctx.fillRect(0,0,W*clamp(t/T),12)}
function sceneAlpha(t,a,b,fade=0.35){return Math.min(easeOut(prog(t,a,fade)), 1-easeOut(prog(t,b-fade,fade)))}

// ícones
function iconCheck(x,y,r,p){ctx.save();ctx.translate(x,y);ctx.scale(backOut(p),backOut(p));ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fillStyle=C.verde;ctx.fill();ctx.beginPath();ctx.moveTo(-r*0.45,0);ctx.lineTo(-r*0.1,r*0.35);ctx.lineTo(r*0.5,-r*0.35);ctx.strokeStyle=C.navy;ctx.lineWidth=r*0.22;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();ctx.restore()}
function iconWarn(x,y,r,p){ctx.save();ctx.translate(x,y);ctx.scale(backOut(p),backOut(p));ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(r*0.95,r*0.75);ctx.lineTo(-r*0.95,r*0.75);ctx.closePath();ctx.fillStyle=C.laranja;ctx.lineJoin='round';ctx.fill();ctx.fillStyle=C.navy;setFont('m',r*1.1,900);ctx.textAlign='center';ctx.fillText('!',0,r*0.62);ctx.restore()}
function numBadge(x,y,r,n,p,col){ctx.save();ctx.translate(x,y);ctx.scale(backOut(p),backOut(p));ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fillStyle=col;ctx.fill();setFont('anton',r*1.25);ctx.fillStyle=C.navy;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(n,0,3);ctx.restore();ctx.textBaseline='alphabetic'}

// condensadora com corrosão
function condensadora(t,cx,cy,s,{rust=0,salt=0}={}){
  ctx.save(); ctx.translate(cx,cy); ctx.scale(s,s);
  const w=520,h=380;
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(0,h/2+18,w*0.5,22,0,0,7); ctx.fill();
  rrect(-w/2,-h/2,w,h,22); ctx.fillStyle='#DDE6EE'; ctx.fill();
  // aletas lado direito
  for(let i=0;i<16;i++){const x=w/2-150+i*8.5; ctx.fillStyle='#AEBFCE'; ctx.fillRect(x,-h/2+40,3.5,h-80)}
  // ventilador
  ctx.save(); ctx.translate(-70,0);
  ctx.beginPath(); ctx.arc(0,0,140,0,7); ctx.fillStyle='#22364F'; ctx.fill();
  ctx.save(); ctx.rotate(t*6); ctx.fillStyle='#5E7A96'; for(let k=0;k<3;k++){ctx.rotate(Math.PI*2/3); ctx.beginPath(); ctx.ellipse(0,-62,34,62,0.4,0,7); ctx.fill()} ctx.restore();
  ctx.strokeStyle='#C7D3DE'; ctx.lineWidth=5; for(let r=40;r<=140;r+=25){ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke()}
  ctx.beginPath(); ctx.moveTo(-140,0); ctx.lineTo(140,0); ctx.moveTo(0,-140); ctx.lineTo(0,140); ctx.stroke();
  ctx.restore();
  // ferrugem
  if(rust>0){ for(let i=0;i<46;i++){ const px=(rnd(i)-0.5)*w*0.92, py=(rnd(i+99)-0.5)*h*0.9, th=rnd(i+7);
      if(th<rust){ const a=clamp((rust-th)*4); const r=10+rnd(i+3)*26;
        const g=ctx.createRadialGradient(px,py,0,px,py,r); g.addColorStop(0,`rgba(176,74,22,${0.95*a})`); g.addColorStop(0.6,`rgba(214,110,40,${0.6*a})`); g.addColorStop(1,'rgba(214,110,40,0)');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(px,py,r,0,7); ctx.fill(); } } }
  ctx.restore();
  // sal vindo do mar (esquerda)
  if(salt>0){ for(let i=0;i<60;i++){ const sp=0.35+rnd(i)*0.5; const ph=(t*sp+rnd(i+5))%1; const x=cx-560+ph*900*s; const y=cy-180*s+rnd(i+11)*380*s+Math.sin(t*2+i)*12;
      ctx.fillStyle=`rgba(255,255,255,${0.75*salt*(1-ph)})`; ctx.beginPath(); ctx.arc(x,y,4+rnd(i+2)*5,0,7); ctx.fill(); } }
}
// logo plana (hexágono + floco + X)
function logo(cx,cy,size,p=1){
  ctx.save(); ctx.translate(cx,cy); const s=size/100*backOut(p); ctx.scale(s,s); ctx.translate(-50,-50);
  const hex=[[50,4],[90,27],[90,73],[50,96],[10,73],[10,27]];
  ctx.beginPath(); hex.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.closePath(); ctx.strokeStyle=C.logo; ctx.lineWidth=7; ctx.lineJoin='round'; ctx.stroke();
  ctx.strokeStyle=C.logo2; ctx.lineWidth=5; ctx.lineCap='round';
  for(let k=0;k<6;k++){ctx.save();ctx.translate(50,50);ctx.rotate(k*Math.PI/3);ctx.translate(-50,-50);ctx.beginPath();
    ctx.moveTo(50,50);ctx.lineTo(50,20);ctx.moveTo(50,31);ctx.lineTo(42,23);ctx.moveTo(50,31);ctx.lineTo(58,23);ctx.moveTo(50,41);ctx.lineTo(44.5,35.5);ctx.moveTo(50,41);ctx.lineTo(55.5,35.5);ctx.stroke();ctx.restore()}
  ctx.save(); const inner=[[50,9],[85.5,29.5],[85.5,70.5],[50,91],[14.5,70.5],[14.5,29.5]]; ctx.beginPath(); inner.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.closePath(); ctx.clip();
  ctx.lineCap='butt'; ctx.beginPath(); ctx.moveTo(84,6); ctx.lineTo(16,94); ctx.strokeStyle=C.logo2; ctx.lineWidth=13; ctx.stroke(); ctx.strokeStyle=C.logo3; ctx.lineWidth=4; ctx.stroke(); ctx.restore();
  ctx.restore();
}
function endCard(t,a){
  const p=prog(t,a,0.5);
  logo(W/2,760,300,p);
  ctx.globalAlpha=easeOut(prog(t,a+0.3,0.4));
  setFont('m',150,900); ctx.fillStyle=C.branco; ctx.textAlign='center'; ctx.fillText('PEXUS',W/2,1060);
  setFont('m',40,700); ctx.fillStyle=C.logo3; ctx.fillText('ENGENHARIA & SOLUÇÕES',W/2,1125);
  ctx.globalAlpha=1;
  chip(t,'Siga @pexus_eng_sol',W/2,1290,{bgc:C.gelo,size:52,start:a+0.6});
  ctx.globalAlpha=easeOut(prog(t,a+0.9,0.4)); setFont('m',40,700); ctx.fillStyle=C.cinza; ctx.fillText('Uma dica nova do Rio toda semana',W/2,1420); ctx.globalAlpha=1;
}
window.ENGINE={W,H,C,ctx,clamp,prog,easeOut,backOut,bg,waves,popWords,wrap,setFont,rrect,chip,header,progressBar,sceneAlpha,iconCheck,iconWarn,numBadge,condensadora,logo,endCard};
})();
