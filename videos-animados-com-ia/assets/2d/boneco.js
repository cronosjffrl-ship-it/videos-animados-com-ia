// ---------- APRESENTADOR (opcional) e figurantes. Um boneco só, montado por peças ----------
// boneco(c,{d:desenho,...}): pés em y=300, topo da cabeça perto de y=-330. O desenho do canal fica em escolha.js (ESCOLHA.quem).
// desenho: {forma:'gato|robo|coruja|monstro|pessoa|vaso', cor, cor2, roupa, cabelo:0 a 4, corCabelo, olhos:1 a 3, oculos:1}
const PELES=['#F2C9A1','#D9A06F','#A86F45','#7A4A2C','#54331F'],CABELOS=['#2B1B14','#5A3420','#B5651D','#E0B04A','#8C8C94','#C0392B'];
function sorteiaQuem(semente,forma){const r=rng(semente),q=a=>a[Math.floor(r()*a.length)];forma=forma||q(['gato','robo','coruja','monstro','pessoa','vaso']);const cor={gato:['#F29E4C','#6B7280','#F4E9DA','#3E3A47'],robo:['#B8C4D6','#F2B632','#7FD1C7','#E4572E'],coruja:['#8E6BBF','#4F86C6','#C97B4A','#5E8C61'],monstro:['#7ED957','#FF6FA3','#5BC0EB','#B983FF'],pessoa:PELES,vaso:['#D9734E','#4AA3A2','#E9C46A','#9A6FB0']}[forma];
 return{forma,cor:q(cor),cor2:q(['#FFE8B8','#F7F3EA','#FFD6A5','#D7F0E8']),roupa:q(['#E4572E','#2E86AB','#F3A712','#5B8E5A','#7D4E9E','#E8505B']),cabelo:Math.floor(r()*5),corCabelo:q(CABELOS),olhos:forma==='monstro'?1+Math.floor(r()*3):2,oculos:forma==='pessoa'&&r()<.35?1:0}}
const QUEM=(q=>typeof q==='string'?sorteiaQuem(ESCOLHA.semente||1,q):q||null)((window.ESCOLHA||{}).quem);
const CR=(()=>{
const L1=64,L2=62;
function olhos(c,o,d){const n=d.olhos||2,g=d.forma==='coruja'?1.5:d.forma==='monstro'?1.25:1,xs=n===1?[0]:n===3?[-82,0,82]:[-62*(g>1.3?1.05:1),62*(g>1.3?1.05:1)];
 xs.forEach((x,i)=>{const s=x<0?-1:1,y=-190-(n===3&&!i?0:n===3&&i===1?34:0),R=(n===1?44:27)*g,k=o.eye;
  if(d.forma==='robo'){const h=o.blink>.6||k==='fecha'?6:k==='choc'?54:36;fs(c,rr(x-24,y-h/2,48,h,k==='rindo'?20:8),'#6EF3FF',5);if(k==='bravo')ln(c,[[x-28,y-40+14*s],[x+28,y-40-14*s]],9);return}
  if(k==='rindo'){sd(c,`M${x-R},${y+8} Q${x},${y-R*1.1} ${x+R},${y+8}`,10);return}
  if(o.blink>.6||k==='fecha'){sd(c,`M${x-R},${y} Q${x},${y+13} ${x+R},${y}`,9);return}
  const z=k==='choc'?1.28:1;fs(c,circ(x,y,R*z),'#FFFFFF',6);c.fillStyle=ES.vazio?ES.tinta:'#1C1622';c.fill(circ(x+o.look*R*.35,y+o.lookY*R*.35,R*(k==='choc'?.34:.52)));if(k!=='choc'&&!ES.vazio){c.fillStyle='#fff';c.fill(circ(x+o.look*R*.35+R*.18,y+o.lookY*R*.35-R*.2,R*.16))}
  if(k==='bravo')ln(c,[[x-R,y-R*1.35+10*s],[x+R,y-R*1.35-10*s]],10);if(k==='triste')ln(c,[[x-R,y-R*1.35-9*s],[x+R,y-R*1.35+9*s]],10);if(k==='curioso'&&i===0)sd(c,`M${x-R},${y-R*1.4} Q${x},${y-R*1.95} ${x+R},${y-R*1.45}`,9)});
 if(d.oculos){for(const x of[-62,62])fs(c,circ(x,-190,42),null,9/Math.max(.5,ES.linha));sd(c,'M-20,-192 Q0,-204 20,-192',8)}}
function boca(c,k,d){const y=d.forma==='gato'?-112:-104,F='#7A1F2E';if(typeof k==='number'){if(k<.12)k='boa';else{const w=20+k*12,h=6+k*24;if(d.forma==='coruja'){c.save();c.translate(0,-146);fs(c,px(`M-20,0 L20,0 L0,${-30}Z`),'#F3A712',5);fs(c,px(`M-16,${h*.5} L16,${h*.5} L0,${h*.5+22}Z`),'#D98A0B',5);c.restore();return}fs(c,d.forma==='robo'?rr(-w,y-h*.4,2*w,h+6,5):ell(0,y+h*.4,w,h),F,5);return}}
 if(d.forma==='coruja'){fs(c,px('M-20,-168 L20,-168 L0,-128Z'),'#F3A712',5);return}
 if(d.forma==='robo'){const on=k==='choc'||k==='o';fs(c,rr(-40,y-(on?16:6),80,on?34:14,6),F,5);return}
 if(k==='rindo'||k==='sorriso')fs(c,px(`M-42,${y-12} Q0,${y-4} 42,${y-12} Q34,${y+40} 0,${y+40} Q-34,${y+40} -42,${y-12}Z`),F,6);else if(k==='choc'||k==='o')fs(c,ell(0,y+8,k==='o'?13:22,k==='o'?15:28),F,6);else if(k==='triste')sd(c,`M-28,${y+14} Q0,${y-14} 28,${y+14}`,9);else if(k==='reto')sd(c,`M-24,${y} H24`,9);else sd(c,`M-30,${y-6} Q0,${y+20} 30,${y-6}`,9)}
function cabeca(c,o,d){const f=d.forma,A=d.cor,B=d.cor2;
 if(f==='gato'){for(const s of[-1,1]){fs(c,poly([[s*140,-215],[s*122,-345],[s*34,-300]],1),A,7);c.fillStyle=cheio('#F4A6B0');c.fill(poly([[s*118,-250],[s*110,-315],[s*66,-288]],1))}fs(c,ell(0,-180,156,136),A,7);c.fillStyle=cheio(B);c.fill(ell(o.look*16,-118,72,48));if(d.cabelo%2)for(const x of[-34,0,34])ln(c,[[x,-312+Math.abs(x)*.12],[x*.8,-272]],10,mix(A,'#2A1A30',.4));for(const s of[-1,1])for(const y of[0,20])ln(c,[[s*92,-128+y],[s*176,-140+y*1.7]],4);fs(c,px('M-15,-146 L15,-146 L0,-128Z'),'#E77C8E',4)}
 else if(f==='robo'){ln(c,[[0,-300],[0,-352]],9);fs(c,circ(0,-364,18),d.roupa,6);for(const s of[-1,1])fs(c,rr(s*150-20,-222,40,76,10),d.roupa,6);fs(c,rr(-146,-306,292,256,38),A,7);fs(c,rr(-112,-264,224,180,26),ES.vazio?ES.fundo:'#1F2A3D',5)}
 else if(f==='coruja'){for(const s of[-1,1])fs(c,poly([[s*138,-240],[s*128,-352],[s*44,-306]],1),A,7);fs(c,ell(0,-180,154,140),A,7);for(const s of[-1,1])fs(c,circ(s*64,-190,62),B,4)}
 else if(f==='monstro'){for(const s of[-1,1])fs(c,px(`M${s*56},-300 Q${s*70},-366 ${s*112},-372 Q${s*120},-320 ${s*104},-276Z`),B,6)}
 else if(f==='pessoa'){const h=d.corCabelo,q=d.cabelo;if(q===1)fs(c,rr(-152,-310,304,300,120),h,6);if(q===2)fs(c,circ(0,-338,52),h,6);if(q===3)for(let i=0;i<9;i++){const a=PI+i*PI/8;fs(c,circ(Math.cos(a)*120,-210+Math.sin(a)*112,52),h,5)}for(const s of[-1,1])fs(c,circ(s*132,-176,26),A,6);fs(c,px('M-132,-206 C-132,-320 132,-320 132,-206 L126,-140 C118,-66 60,-40 0,-40 C-60,-40 -118,-66 -126,-140Z'),A,7);
  if(q===0)fs(c,px('M-138,-196 C-150,-340 150,-340 138,-196 L118,-236 Q20,-228 -40,-268 Q-70,-226 -138,-196Z'),h,6);else if(q===1||q===2)fs(c,px('M-138,-190 C-150,-336 150,-336 138,-190 Q100,-262 0,-262 Q-100,-262 -138,-190Z'),h,6);else if(q===4)fs(c,px('M-146,-232 C-140,-352 140,-352 146,-232 L196,-222 Q190,-206 146,-208 L-146,-208Z'),d.roupa,6)}
 else{for(const[a,l]of[[-.95,120],[-.45,160],[0,185],[.45,160],[.95,120]])T(c,0,-262,a+.05*Math.sin(o.t*2+a*4),1,()=>fs(c,px(`M0,20 C-44,${-l*.35} -26,${-l*.8} 0,${-l} C26,${-l*.8} 44,${-l*.35} 0,20Z`),'#4FA35B',6));fs(c,px('M-128,-262 L128,-262 L108,-40 L-108,-40Z'),A,7);fs(c,rr(-148,-292,296,52,12),A,7)}
 T(c,o.look*(f==='robo'?10:22),o.lookY*9,0,1,()=>{olhos(c,o,d);boca(c,o.mouth,d)})}
function corpo(c,o,d,sit){const f=d.forma,A=d.cor;
 if(!sit)for(const s of[-1,1]){const ph=o.step+(s>0?PI:0),up=Math.max(0,Math.sin(ph))*24*o.stride,x=56*s+Math.cos(ph)*24*o.stride;if(f==='coruja'){tubo(c,[[50*s,150],[x,280-up]],20,'#F3A712');fs(c,ell(x,288-up,34,14),'#F3A712',6);continue}tubo(c,[[54*s,190],[x,276-up]],f==='robo'?30:46,f==='pessoa'?mix(d.roupa,'#1C1A33',.55):f==='robo'?mix(A,'#30343F',.35):A);fs(c,rr(x-36,272-up,76,28,13),f==='pessoa'?'#3A3342':mix(A,'#2A1A30',.3),6)}
 else for(const s of[-1,1]){tubo(c,[[50*s,200],[112*s,270]],46,f==='pessoa'?mix(d.roupa,'#1C1A33',.55):A);fs(c,ell(122*s,276,30,26),mix(A,'#2A1A30',.3),6)}
 if(f==='gato')tubo(c,px(`M96,196 C190,200 ${190+20*Math.sin(o.t*2.2)},110 ${158+26*Math.sin(o.t*2.2)},56`),26,A);
 if(f==='pessoa'){fs(c,px('M-98,-22 Q0,-52 98,-22 L112,214 Q0,232 -112,214Z'),d.roupa,7);fs(c,px('M-34,-48 Q0,-4 34,-48 L30,-62 L-30,-62Z'),A,5);if(d.cabelo%2)for(const y of[70,120])ln(c,[[-100-y*.05,y],[100+y*.05,y]],16,d.cor2)}
 else if(f==='robo'){fs(c,rr(-108,-34,216,238,30),A,7);fs(c,rr(-64,20,128,84,12),d.cor2,5);[0,1,2].forEach(i=>fs(c,circ(-34+34*i,62,11),['#E4572E','#F3A712','#3BB273'][i],3));ln(c,[[-60,140],[60,140]],7)}
 else if(f==='monstro'){fs(c,px('M-150,-160 C-160,-330 160,-330 150,-160 C176,40 176,170 140,214 Q104,186 70,214 Q36,188 0,214 Q-36,188 -70,214 Q-104,186 -140,214 C-176,170 -176,40 -150,-160Z'),A,7);c.fillStyle=cheio(mix(A,'#2A1A30',.2));for(const[x,y,r]of[[-100,60,18],[96,20,14],[70,140,22],[-70,150,13]])c.fill(circ(x,y,r))}
 else if(f==='vaso'){fs(c,px('M-92,-46 L92,-46 L100,206 Q0,226 -100,206Z'),d.roupa,7);for(const s of[-1,1])ln(c,[[62*s,-46],[58*s,40]],14,d.cor2)}
 else{fs(c,px('M-104,-50 C-150,70 -138,200 -84,218 Q0,236 84,218 C138,200 150,70 104,-50Z'),A,7);c.fillStyle=cheio(d.cor2);c.fill(ell(0,112,72,88));if(f==='gato')fs(c,px('M-92,-52 Q0,-14 92,-52 L84,-14 Q0,24 -84,-14Z'),d.roupa,6);else for(const[x,y]of[[-26,70],[26,70],[0,104],[-30,136],[30,136]])sd(c,`M${x-14},${y} Q${x},${y+16} ${x+14},${y}`,5)}}
function braco(c,s,[a,b],d,hold){const sx=100*s,sy=6,ex=sx+Math.sin(a)*L1*s,ey=sy+Math.cos(a)*L1,hx=ex+Math.sin(a+b)*L2*s,hy=ey+Math.cos(a+b)*L2,f=d.forma,cor=f==='pessoa'?d.roupa:d.cor;
 if(f==='coruja'){fs(c,px(`M${sx},${sy-18} Q${ex+34*s},${ey} ${hx},${hy} Q${ex-26*s},${ey+30} ${sx-22*s},${sy+30}Z`),mix(cor,'#2A1A30',.25),6);hold&&hold(c,hx,hy);return}
 tubo(c,px(`M${sx-10*s},${sy} Q${ex},${ey} ${hx},${hy}`),f==='robo'?26:40,f==='vaso'?'#4FA35B':cor);hold&&hold(c,hx,hy);fs(c,circ(hx,hy,24),f==='pessoa'?d.cor:f==='robo'?d.roupa:f==='vaso'?'#4FA35B':mix(cor,'#FFFFFF',.25),6)}
// o: {look,lookY,head,eye,mouth,blink,aL,aR,pose:'sit',step,stride,front,holdL,holdR,breath,t,d}
function boneco(c,o={}){o={look:0,lookY:0,head:0,eye:'boa',mouth:'boa',blink:0,aL:[.35,-.2],aR:[.35,-.2],pose:'stand',step:0,stride:0,breath:0,t:0,...o};const d=o.d||QUEM||sorteiaQuem(1),sit=o.pose==='sit';
 T(c,0,sit?30:0,0,1,()=>{const bs=()=>{braco(c,-1,o.aL,d,o.holdL);braco(c,1,o.aR,d,o.holdR)};
 corpo(c,o,d,sit);if(!o.front)bs();T(c,0,-o.breath*4,o.head,1,()=>cabeca(c,o,d));if(o.front)bs()})}
// devolve [ombro,cotovelo] para a mão chegar em (tx,ty), no espaço do boneco; sd: 1 direita, -1 esquerda
function armTo(sd,tx,ty,bend=1){const dx=(tx-100*sd)*sd,dy=ty-6,D=Math.min(Math.hypot(dx,dy)||.01,L1+L2-1),base=Math.atan2(dx,dy),A=Math.acos(clamp((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),B=Math.acos(clamp((L1*L1+L2*L2-D*D)/(2*L1*L2),-1,1));return[base+bend*A,-bend*(PI-B)]}
return{boneco,armTo}})();
// apresentador vivo: respira, pisca e mexe a boca com a narração. (x,y) = chão entre os pés. Sem apresentador escolhido, não desenha nada
const apresenta=(c,x,y,s,t,o={})=>{if(!QUEM)return;T(c,x,y-300*s,o.giro||0,s,()=>CR.boneco(c,{blink:auto(t),breath:.5+.5*Math.sin(t*2.4),mouth:talk('C',t),t,...o}))};
// figurante: uma pessoa diferente por semente (ou outra forma)
const figurante=(c,x,y,s,semente,o={})=>T(c,x,y-300*s,0,s,()=>CR.boneco(c,{d:sorteiaQuem(semente,o.forma||'pessoa'),...o}));
