// ---------- legenda palavra por palavra + desenho do quadro. Raramente precisa mexer aqui ----------
const OPT={y:1590,tam:112,grandes:[],...ES.leg,...(window.LEGENDA||{})};
const CH=[];{let cur=null;const PREP=/^(o|a|os|as|de|do|da|dos|das|no|na|e|é|em|um|uma|que|pra|não|lá|foi|pelo|pela|pro|meu|minha|seu|sua|nem|só|por|tá)$/i;const big=l=>OPT.grandes.includes(l);
WD.forEach((w,i)=>{const p=WD[i-1],len=cur?cur.txt.length+1+w.w.length:0;if(!cur||cur.ws[0].l!==w.l||/[.,!?:]$/.test(p.w)||len>15||(cur.ws.length>=3&&!PREP.test(p.w)))CH.push(cur={s:w.s,ws:[w],txt:w.w});else{cur.ws.push(w);cur.txt+=' '+w.w}});
for(let i=0;i<CH.length-1;i++){const q=CH[i],r=CH[i+1];if(q.ws.length>1&&!big(q.ws[0].l)&&q.ws[0].l===r.ws[0].l&&PREP.test(q.ws[q.ws.length-1].w)&&r.txt.length+q.ws[q.ws.length-1].w.length<17){const w=q.ws.pop();r.ws.unshift(w);r.txt=w.w+' '+r.txt;q.txt=q.ws.map(x=>x.w).join(' ')}}}
CH.forEach((q,i)=>{q.a=q.ws[0].a-.03;const nx=CH[i+1];q.b=Math.min(q.ws[q.ws.length-1].b+.35,nx?nx.ws[0].a-.03:DUR+1,DUR)});
// a legenda não atravessa corte de cena
for(const C of SHOTS.map(s=>s[0]).slice(1))CH.forEach((q,i)=>{const p=CH[i-1];if(C>q.a&&C-q.a<.2){if(p&&p.b>q.a-.06)p.b=C;q.a=C}if(C>q.a+.12&&C<q.b&&q.b-C<.36)q.b=C});
function caption(c,t){const q=CH.find(q=>t>=q.a&&t<q.b);if(!q)return;c.save();const G=OPT.grandes.includes(q.ws[0].l);let fz=G?190:OPT.tam;c.font=fz+'px Tela';c.textAlign='left';c.textBaseline='alphabetic';let sp=c.measureText(' ').width*1.05,ws=q.ws.map(w=>c.measureText(w.w).width),tw=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);if(tw>900){const k0=900/tw;fz*=k0;c.font=fz+'px Tela';sp*=k0;ws=ws.map(w=>w*k0);tw=900}
 const p=E.back(inv(q.a,q.a+.16,t));c.translate(W/2,OPT.y);c.scale(lerp(.86,1,p),lerp(.86,1,p));let x=-tw/2;
 q.ws.forEach((w,i)=>{const on=t>=w.a-.02,act=on&&t<(q.ws[i+1]?q.ws[i+1].a-.02:1e9),up=on?Math.sin(inv(w.a-.02,w.a+.16,t)*PI)*8:0;c.lineJoin='round';c.strokeStyle=OPT.borda;c.lineWidth=fz*.25;c.strokeText(w.w,x,-up);c.fillStyle=act&&!G?OPT.ativa:OPT.cor;c.fillText(w.w,x,-up);x+=ws[i]+sp});c.restore()}
let GR,PX,GL,RT;
function acaba(c,t){ // acabamento de cada visual
 if(ES.pixel){const w=Math.round(W/ES.pixel),h=Math.round(H/ES.pixel);PX=PX||cv(w,h);const x=PX.getContext('2d');x.drawImage(STG,0,0,w,h);c.imageSmoothingEnabled=false;c.drawImage(PX,0,0,W,H);c.imageSmoothingEnabled=true;return}
 c.drawImage(STG,0,0);
 if(ES.tremor){c.filter='url(#boil'+(Math.floor(t*6+1e-6)%4)+')';c.drawImage(STG,0,0);c.filter='none'}
 if(ES.brilho){GL=GL||cv(270,480);const x=GL.getContext('2d');x.clearRect(0,0,270,480);x.filter='blur(7px)';x.drawImage(STG,0,0,270,480);x.filter='none';c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.75;c.drawImage(GL,0,0,W,H);c.restore()}
 if(ES.reticula){if(!RT){RT=cv(W,H);const x=RT.getContext('2d');x.fillStyle='#000';for(let j=0;j<H/18;j++)for(let i=0;i<W/18;i++){const r=1+4.4*Math.max(0,(j*18/H-.35));x.beginPath();x.arc(i*18+(j%2)*9,j*18,r,0,TAU);x.fill()}}c.save();c.globalAlpha=.13;c.drawImage(RT,0,0);c.restore()}}
const STG=cv(W,H),sctx=STG.getContext('2d');
const shotAt=t=>{let f=SHOTS[0];for(const s of SHOTS)if(t>=s[0]-1e-6)f=s;return f};
// o: {nocap: sem legenda, capa: desenha X.capa}
function renderAt(t,o={}){const c=window.ctx,s=sctx;s.setTransform(1,0,0,1,0,0);s.globalAlpha=1;s.globalCompositeOperation='source-over';s.fillStyle='#FF00FF';s.fillRect(0,0,W,H); // rosa-choque = buraco no cenário
 const f=o.capa?[0,X.capa]:shotAt(t);f[1](s,t,t-f[0]);s.setTransform(1,0,0,1,0,0);
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';acaba(c,t);
 if(ES.grao){if(!GR)GR=grainTile();c.save();c.globalCompositeOperation='overlay';c.globalAlpha=ES.grao;const fr=Math.floor(t*12+1e-6),ox=(fr*173)%512,oy=(fr*311)%512;const pt=renderAt.p||(renderAt.p=c.createPattern(GR,'repeat'));c.translate(-ox,-oy);c.fillStyle=pt;c.fillRect(0,0,W+512,H+512);c.restore()}
 if(!o.nocap&&!o.capa)caption(c,t)}
(async()=>{await window.PRONTO3D;await window.FONTE;const k=document.getElementById('cv');k.width=W;k.height=H;window.ctx=k.getContext('2d',{willReadFrequently:true});window.ready=1})();
