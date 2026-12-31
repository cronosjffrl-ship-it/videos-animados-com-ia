// ---------- EXEMPLO: "Por que o copo gelado sua". Troque tudo daqui para baixo pelo seu vídeo ----------
// Cada cena é uma função (c = contexto, t = tempo do vídeo, u = tempo desde o corte).
// la('a1') = início da fala; lb('a1') = fim; wd('a1','suando') = instante em que a palavra é dita.
const X={},A=la;
window.LEGENDA={grandes:[]};
const heroi=(c,x,y,s,t,o={})=>T(c,x,y,o.rr||0,s,()=>CR.capi(c,{blink:auto(t),breath:.5+.5*Math.sin(t*2.4),mouth:talk('C',t),ear:.12*Math.sin(t*1.7),t,...o}));
const sala=(c,t)=>{vgrad(c,-300,-300,1700,1700,[[0,'#F7D9A0'],[1,'#F3B878']]);
 fs(c,rr(610,170,360,430,14),'#8FD3EA',12);c.fillStyle='#FFE27A';c.fill(circ(850,300,58));ln(c,[[790,170],[790,600]],10);ln(c,[[610,385],[970,385]],10);
 fs(c,rr(-300,1240,1700,900,0),'#B5764A',10);for(let i=0;i<4;i++)ln(c,[[-300,1370+i*150],[1400,1370+i*150]],5,'rgba(46,26,16,.28)')};
const gota=(c,x,y,r)=>{if(r<2)return;fs(c,P2(`M${x},${y-r*1.7} C${x+r*.3},${y-r*.9} ${x+r},${y-r*.3} ${x+r},${y+r*.2} A${r},${r} 0 1 1 ${x-r},${y+r*.2} C${x-r},${y-r*.3} ${x-r*.3},${y-r*.9} ${x},${y-r*1.7}Z`),'#BFEAF7',Math.min(6,r*.35))};
const PT=(()=>{const r=rng(4),o=[];for(let i=0;i<22;i++)o.push([-118+r()*236,-330+r()*300,9+r()*13,r()]);return o})();
const copo=(c,x,y,s,t,o={})=>T(c,x,y,o.r||0,s,()=>{c.fillStyle='rgba(46,26,16,.25)';c.fill(ell(0,8,175,24));
 const v=P2('M-150,-400 L150,-400 L122,0 Q0,18 -122,0Z');fs(c,v,'#E4F6FB',10);inn(c,v,()=>{c.fillStyle='#4FB3D9';c.fillRect(-170,-310,340,340);ln(c,[[-170,-310],[170,-310]],8,'#FFFDF4');
  for(const[gx,gy,q]of[[-62,-268,.2],[46,-282,-.3],[-8,-196,.5]])T(c,gx,gy+5*Math.sin(t*2+gx),q,1,()=>fs(c,rr(-40,-40,80,80,12),'#F4FCFF',6));c.fillStyle='rgba(255,255,255,.55)';c.fill(rr(-116,-380,22,340,11))});fs(c,v,null,10);
 const g=o.gotas??0;PT.forEach(([a,b,r,q],i)=>{const n=k(g,q*.6,q*.6+.4,E.back),d=q>.55?((t*.35+q*3)%1)*70*g:0;gota(c,a,b+d,r*n)})});
// 1. o estranho já está acontecendo no quadro 0
const SU=wd('a1','suando')-.06;
X.a1=(c,t,u)=>{const z=k(t,SU,SU+.25);cam(c,540,960,lerp(1.02,1.1,z)+.012*t,()=>{sala(c,t);
 heroi(c,275,955,.95,t,{look:.8,lookY:.3,eye:t>SU?'choc':'curioso',head:.05*Math.sin(t*5),aR:CR.armTo(1,205,40)});
 copo(c,745,1300,1.22,t,{gotas:lerp(.45,1,k(t,0,1.2)),r:.02*Math.sin(t*22)*(t>SU?1:.3)});})};
// 2. a pista falsa: não vazou
const DE=wd('a2','dentro')-.1;
X.a2=(c,t,u)=>{cam(c,540,960,1.04+.03*u,()=>{sala(c,t);copo(c,540,1330,1.75,t,{gotas:1});const v=k(t,DE,DE+.2,E.back);if(v>.02)T(c,540,960,0,v,()=>{ln(c,[[-190,-190],[190,190]],74);ln(c,[[190,-190],[-190,190]],74);ln(c,[[-190,-190],[190,190]],48,'#D9483B');ln(c,[[190,-190],[-190,190]],48,'#D9483B')})})};
// 3. a resposta acontece na imagem
X.b1=(c,t,u)=>{const L0=wd('b1','vidro')-.35,V=wd('b1','gota')-.12;cam(c,540,960,1.0+.02*u,()=>{sala(c,t);const g=k(t,V,V+.35);copo(c,770,1330,1.5,t,{gotas:g});
 for(let i=0;i<7;i++){const q=k(t,L0+i*.05-.5,L0+i*.05+.35,E.sio),x=lerp(-60+i*46,610,q),y=lerp(420+i*70,850+i*62,q)+16*Math.sin(t*4+i),h=1-k(t,V,V+.25);if(h>.02)T(c,x,y,0,h,()=>{fs(c,circ(0,0,36),'#FFFDF4',7);c.fillStyle=OUT;c.fill(circ(-11,-5,5));c.fill(circ(13,-5,5));sd(c,'M-9,10 Q1,18 11,10',5)})}
 heroi(c,205,1215,.72,t,{look:.8,lookY:-.2,eye:g>.5?'rindo':'curioso'})})};
// capa: a promessa do vídeo, grande, tudo entre y=300 e y=1620
X.capa=(c)=>{const t=1.7;sala(c,t);heroi(c,285,1090,1.05,t,{look:.7,eye:'choc',mouth:'choc'});copo(c,760,1420,1.45,t,{gotas:1});txt(c,'POR QUE ELE',540,440,140,'#FFFDF4','center',{out:36});txt(c,'SUA?',540,640,230,'#F2C95A','center',{out:44})};
// lista de cortes: [instante, cena]. O corte vem um pouco ANTES da fala.
const SHOTS=[[0,X.a1],[A('a2')-.12,X.a2],[A('b1')-.14,X.b1]];
