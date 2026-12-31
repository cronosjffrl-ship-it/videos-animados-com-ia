// ---------- VÍDEO DE TESTE. Serve só para provar que tudo funciona: para um vídeo de verdade, apague e escreva as suas cenas ----------
// Assunto, visual e apresentador vêm de escolha.js, sorteados por novo.py. Cada cena é uma função (c = contexto, t = tempo, u = tempo desde o corte).
const X={},A=la,TM=ESCOLHA.tema,TD=TM.dados,LD=ESCOLHA.semente%2?1:-1,CY=QUEM?690:800; // LD: lado do apresentador
// NX, NM: centro e largura do texto, para o apresentador não tapar; EI: tamanho do objeto principal
const NX=QUEM?540+LD*125:540,NM=QUEM?600:820,EI=QUEM?1.8:2.05;
const chega=(t,a,d=.28)=>k(t,a,a+d,E.back);
const ponto=(ref,f)=>{if(!ref)return f;const[l,w,n]=ref.split(':');return w?wd(l,w,+n||0):la(l)};
const larg=(c,s,tam)=>{c.save();c.font=tam+'px Tela';const w=c.measureText(s).width;c.restore();return w};
const alto=(c,tam)=>{c.save();c.font=tam+'px Tela';const h=c.measureText('H').actualBoundingBoxAscent;c.restore();return h}; // altura da maiúscula, para centrar
const cabe=(c,s,tam,max)=>Math.min(tam,tam*max/larg(c,s,tam)); // maior tamanho de letra que cabe na largura
const sobre=cor=>ES.vazio?ES.tinta:LUZ(cor)>150?'#17131F':'#FFFFFF'; // texto legível em cima de uma cor
const rotulo=(c,s,x,y,tam,q,cor=ES.cores[0],max=820)=>{if(q<.02||!s)return;const w=larg(c,s,tam),e=Math.min(1,max/w);T(c,x,y,-.03*LD,q*e,()=>{fs(c,rr(-w/2-36,-tam*.92,w+72,tam*1.32,ES.pixel?0:18),cor,7);txt(c,s,0,alto(c,tam)/2-tam*.26,tam,sobre(cor))})};
const quemFala=(c,t,o={})=>apresenta(c,LD>0?205:W-205,1470,.72,t,{look:.8*LD,lookY:-.5,...o});
const poses=[()=>({aL:[.4,-.3],aR:[.4,-.3]}),t=>LD>0?{aR:CR.armTo(1,190,-90+10*Math.sin(t*7))}:{aL:CR.armTo(-1,-190,-90+10*Math.sin(t*7))},t=>({aL:[2.2+.2*Math.sin(t*9),.4],aR:[2.2-.2*Math.sin(t*9),.4]})];
const lista=[0,1,2,3,4,5,6,7];
const F={
 // uma coisa que na verdade é outra
 revela(){const V=ponto(TM.vira,A('b1')+.3);return[
  (c,t,u)=>{cam(c,540,960,1.06-.04*k(t,0,2.5),()=>{fundo(c,t);icone(c,TD.antes,540,CY+14*Math.sin(t*3),EI*lerp(.9,1,chega(t,-.1,.35)),t,.07*Math.sin(t*4));rotulo(c,TD.nomeAntes,NX,CY+430,104,chega(t,.3),ES.cores[0],NM);quemFala(c,t,{eye:'curioso',...poses[1](t)})},.01*LD)},
  (c,t,u)=>{const q=k(t,V-.12,V+.1,E.i),g=chega(t,V+.02,.32),[sx,sy]=shake(t,V,.4,26);cam(c,540-sx,960-sy,1+.10*g,()=>{fundo(c,t);if(q<1)icone(c,TD.antes,540,CY,EI*(1-q),t,q*3*LD);if(g>.01){lista.forEach(i=>T(c,540,CY,i*PI/4+.2,1,()=>{const r=k(t,V,V+.45,E.o);c.globalAlpha=1-r;ln(c,[[0,-260-r*220],[0,-330-r*300]],20,ES.cores[i%ES.cores.length]);c.globalAlpha=1}));icone(c,TD.depois,540,CY,EI*g,t,.05*Math.sin(t*5))}rotulo(c,TD.nomeDepois,NX,CY+430,104,chega(t,V+.12),ES.cores[1],NM);quemFala(c,t,{eye:t>V?'choc':'curioso',...poses[t>V?2:0](t)})})},
  (c,t,u)=>{cam(c,540,960,1+.03*u,()=>{fundo(c,t);const r=rng(9);for(let i=0;i<9;i++){const x=110+r()*860,v=300+r()*240,y=((r()*1500+u*v)%1700)-160;icone(c,TD.depois,x,y,.34+r()*.26,t,u*(r()-.5)*3)}icone(c,TD.depois,540,CY,1.7+.06*Math.sin(t*6),t);quemFala(c,t,{eye:'rindo',...poses[2](t)})})}]},
 // duas grandezas lado a lado
 compara(){const[p,q]=TD.itens,M=Math.max(p.valor,q.valor),I=[p,q].map(o=>ponto(o.em,A('b1')+.2));const num=o=>(o.texto||String(o.valor));return[
  (c,t,u)=>{cam(c,540,960,1.05-.03*k(t,0,2.5),()=>{fundo(c,t);const b=Math.abs(Math.sin(t*5))*26;icone(c,p.icone,QUEM?540-LD*230:290,CY-170-b,1.32*chega(t,-.14,.3),t,-.06);icone(c,q.icone,QUEM?540+LD*230:790,CY+130-26+b,1.32*chega(t,-.1,.3),t,.06);txt(c,'×',540,CY+70,210*chega(t,.15),ES.cores[0],'center',{out:ES.linha?26:0,oc:ES.fundo});quemFala(c,t,{eye:'curioso',...poses[1](t)})},.012*LD)},
  (c,t,u)=>{cam(c,540,960,1+.012*u,()=>{fundo(c,t);const by=QUEM?1130:1330,hm=QUEM?560:700;[p,q].forEach((o,i)=>{const x=(QUEM?(LD>0?600:190):330)+i*(QUEM?290:420),g=k(t,I[i]-.4,I[i]+.1,E.o),h=Math.max(16,hm*o.valor/M*g);fs(c,rr(x-95,by-h,190,h,ES.pixel?0:14),ES.cores[i],8);icone(c,o.icone,x,by-h-120,.66+.1*Math.sin(clamp(g)*PI),t);if(g>.02)txt(c,g<.98&&!o.texto?String(Math.round(o.valor*g)):num(o),x,by-h/2+30,cabe(c,num(o),86,160),sobre(ES.cores[i]));txt(c,o.nome,x,by+74,cabe(c,o.nome,54,QUEM?265:390),OUT)});ln(c,[[QUEM?(LD>0?460:50):140,by],[QUEM?(LD>0?1030:620):940,by]],12);quemFala(c,t,{eye:t>I[1]?'choc':'boa',...poses[t>I[1]?2:0](t)})})},
  (c,t,u)=>{cam(c,540,960,1+.03*u,()=>{fundo(c,t);const g=p.valor>=q.valor?p:q;for(let i=0;i<10;i++)T(c,540,CY,i*TAU/10+t*.4,1,()=>ln(c,[[0,-380],[0,-440-20*Math.sin(t*8+i)]],18,ES.cores[i%ES.cores.length]));icone(c,g.icone,540,CY,EI*lerp(.85,1,chega(t,A('c1')-.1)),t,.05*Math.sin(t*4));rotulo(c,TD.final||g.nome,NX,CY+430,110,chega(t,A('c1')+.15),ES.cores[1],NM);quemFala(c,t,{eye:'rindo',...poses[2](t)})})}]},
 // um número que cresce
 conta(){const N=ponto(TM.vira,A('b1')+.6),n0=A('b1')+.05;const fmt=v=>(TD.antesDoNumero||'')+Math.round(v).toLocaleString('pt-BR');const pilha=(c,q,t)=>{const n=Math.round(q*28);for(let i=0;i<n;i++){const x=150+(i%7)*130,y=1330-Math.floor(i/7)*118;icone(c,TD.icone,x,y-70*(1-clamp(q*28-i)),.36,0)}};return[
  (c,t,u)=>{cam(c,540,960,1.06-.03*k(t,0,2.5),()=>{fundo(c,t);icone(c,TD.icone,540,CY-90,1.7*lerp(.9,1,chega(t,-.1,.3)),t,.05*Math.sin(t*4));rotulo(c,fmt(TD.de),NX,CY+360,150,chega(t,.25),ES.cores[0],NM);quemFala(c,t,{eye:'boa',...poses[0](t)})},.01*LD)},
  (c,t,u)=>{const q=k(t,n0,N+.15,E.sio);cam(c,540,960,1+.05*q,()=>{fundo(c,t);pilha(c,q,t);const s=fmt(lerp(TD.de,TD.ate,q));txt(c,s,540,560,cabe(c,s,300,860)*(1+.16*chega(t,N,.2)*(1-k(t,N+.2,N+.5))),ES.cores[0],'center',{out:ES.linha?34:0,oc:ES.vazio?ES.fundo:OUT})})},
  (c,t,u)=>{cam(c,540,960,1+.03*u,()=>{fundo(c,t);const s=fmt(TD.ate);for(let i=0;i<12;i++)T(c,540,CY-40,i*TAU/12+t*.5,1,()=>icone(c,TD.icone,0,-430,.3,t));txt(c,s,540,CY+40,cabe(c,s,290,860),ES.cores[0],'center',{out:ES.linha?34:0,oc:ES.vazio?ES.fundo:OUT});rotulo(c,TD.final,NX,CY+230,84,chega(t,A('c1')+.1),ES.cores[1],NM);quemFala(c,t,{eye:'rindo',...poses[2](t)})})}]},
 // distância no tempo: três marcos numa linha
 linha(){const P=TD.pontos,ys=y=>lerp(330,1330,y),I=P.map(o=>ponto(o.em,A('b1')));const eixo=(c,t,q)=>{ln(c,[[540,300],[540,lerp(300,1390,q)]],16);};return[
  (c,t,u)=>{cam(c,540,960,1.05-.03*k(t,0,3),()=>{fundo(c,t);icone(c,P[1].icone,NX,CY,(QUEM?1.7:2.1)*lerp(.92,1,chega(t,-.1,.3)),t,.03*Math.sin(t*3));icone(c,P[2].icone,860,CY-330+16*Math.sin(t*4),.8*chega(t,.5),t,.2);icone(c,P[0].icone,220,CY-330,.8*chega(t,.8),t);quemFala(c,t,{eye:'curioso',...poses[1](t)})},.01*LD)},
  (c,t,u)=>{cam(c,540,960,1+.012*u,()=>{fundo(c,t);eixo(c,t,1);P.forEach((o,i)=>{const g=chega(t,i===1?A('b1')-.1:I[i]-.1),y=ys(o.y),s=i%2?-1:1;if(g<.02)return;fs(c,circ(540,y,24*g),ES.cores[i%ES.cores.length],7);icone(c,o.icone,540-s*245,y,.78*g,t);txt(c,o.nome,540+s*52,y-4,58*g,OUT,s>0?'left':'right');txt(c,o.data,540+s*52,y+58,44*g,ES.vazio||ES.cores[0]===OUT?OUT:ES.cores[0],s>0?'left':'right')});})},
  (c,t,u)=>{const q=k(t,A('c1')-.05,A('c1')+.6);cam(c,540,960,1+.02*u,()=>{fundo(c,t);eixo(c,t,1);const m=ys(P[1].y);ln(c,[[540,m],[540,lerp(m,ys(P[2].y),q)]],46,ES.cores[1]);ln(c,[[540,m],[540,lerp(m,ys(P[0].y),q)]],46,ES.cores[0]);P.forEach((o,i)=>{const y=ys(o.y),s=i%2?-1:1;icone(c,o.icone,540-s*245,y,.78,t);});rotulo(c,TD.faixa[1],LD>0?790:300,(ys(P[0].y)+m)/2+20,62,chega(t,A('c1')+.4),ES.cores[0]);rotulo(c,TD.faixa[0],LD>0?790:300,(ys(P[2].y)+m)/2+20,62,chega(t,A('c1')+.2),ES.cores[1])})}]}
};
[X.a1,X.b1,X.c1]=F[TM.formato]();
X.capa=c=>{const t=A('b1')-.2;X.a1(c,Math.max(.9,t*.8),1);rotulo(c,TM.capa,540,330,140,1,ES.cores[1])};
// lista de cortes: [instante, cena]. O corte vem um pouco ANTES da fala.
const SHOTS=[[0,X.a1],[A('b1')-.13,X.b1],[A('c1')-.13,X.c1]];
