// ---------- figurantes: cid(c,x,y,escala,opções). Capivaras de roupa, adultas ou crianças ----------
// origem no chão entre os pés; altura do adulto ~650. Braços por alvo (coordenadas do boneco).
const P2=d=>new Path2D(d);
const CIDP={head:P2("M-150,-205 C-152,-300 -92,-338 0,-338 C92,-338 152,-300 150,-205 L141,-62 C136,-8 82,12 0,12 C-82,12 -136,-8 -141,-62 Z"),muz:P2("M-120,-118 C-120,-182 120,-182 120,-118 L113,-42 C106,0 60,8 0,8 C-60,8 -106,0 -113,-42Z"),sh:P2("M60,-360 C140,-300 150,-120 110,30 L200,30 L200,-360Z"),nose:P2("M-62,-160 C-62,-177 62,-177 62,-160 C62,-130 34,-118 0,-118 C-34,-118 -62,-130 -62,-160Z"),
 body:P2("M-78,-398 C-104,-330 -112,-220 -104,-128 C-70,-112 70,-112 104,-128 C112,-220 104,-330 78,-398 C40,-416 -40,-416 -78,-398Z"),bsh:P2("M34,-420 C78,-330 84,-210 60,-110 L160,-110 L160,-420Z")};
const FURSET=['#A9703F','#8A5630','#C08A55','#7A4A30','#B98052','#96683F'];
const TOPS=['#4C7FC0','#D9483B','#22B3A6','#8C6BB0','#E98A4A','#5A9C68','#D98A7E','#F2B92E','#34639C'];
function cEyes(c,k,bl,lx,ly,fur){for(const s of[-1,1]){const x=78*s,y=-230;
 if(k==='feliz'){sd(c,`M${x-25},${y+6} Q${x},${y-32} ${x+25},${y+6}`,9);continue}
 if(bl>.6||k==='fecha'){fs(c,P2(`M${x-25},${y+2} Q${x},${y+15} ${x+25},${y+2}`),null,7);continue}
 if(k==='choc'){fs(c,ell(x,y-4,30,35),'#fff',6);c.fillStyle=LO;c.fill(circ(x+lx*11,y+ly*11,10));fs(c,P2(`M${x-26},${y-56} Q${x},${y-70} ${x+26},${y-56}`),null,7);continue}
 c.fillStyle=LO;c.fill(ell(x,y,22,26));c.fillStyle='#fff';c.fill(circ(x+7+lx*6,y-7+ly*6,7.5));
 const q=k==='triste'||k==='preocupada'?-s*10:k==='bravo'?s*12:0;fs(c,P2(`M${x-25},${y-42+q} Q${x},${y-52} ${x+25},${y-42-q}`),null,7);
 if(k==='triste'||k==='sono'){const h=k==='sono'?26:17;c.save();c.beginPath();c.rect(x-32,y-40,64,h+6);c.clip();c.fillStyle=fur;c.fill(ell(x,y,26,30));c.restore();fs(c,P2(`M${x-25},${y-32+h} Q${x},${y-40+h} ${x+25},${y-32+h}`),null,6)}}}
function cMouth(c,k){if(typeof k==='number'){if(k<.12)k='boa';else{const w=16+k*14,h=7+k*22,p=ell(0,-86+h,w,h);c.fillStyle='#5A1E24';c.fill(p);inn(c,p,()=>{c.fillStyle='#F08A8A';c.fill(ell(0,-84+h*2,w*.8,h*.55));c.fillStyle='#fff';c.fillRect(-10,-92,20,13)});fs(c,p,null,5);return}}
 if(k==='sorriso'){const p=px('M-38,-92 Q0,-96 38,-92 Q32,-34 0,-32 Q-32,-34 -38,-92Z');fs(c,p,'#5A1E24',5);c.fillStyle='#fff';c.fillRect(-11,-92,22,13);c.fillStyle='#F08A8A';c.fill(ell(0,-46,18,9))}
 else if(k==='triste')sd(c,'M0,-116 V-98 M-26,-72 Q0,-96 26,-72',6);else if(k==='o'){fs(c,ell(0,-78,12,14),'#5A1E24',5)}else if(k==='reto')sd(c,'M0,-116 V-88 M-22,-82 H22',6);else sd(c,'M0,-116 V-88 M-26,-84 Q-13,-74 0,-88 Q13,-74 26,-84',6)}
const maskP=px('M-112,-150 Q0,-182 112,-150 Q122,-60 74,-20 Q0,8 -74,-20 Q-122,-60 -112,-150Z');
function hairDo(c,k,col){if(!k||k==='tufo'){fs(c,px('M-18,-334 Q-8,-366 4,-338 Q14,-360 24,-334'),col,6);return}
 if(k==='grisalho'){fs(c,px('M-122,-268 C-140,-340 -60,-376 0,-360 C60,-376 140,-340 122,-268 C90,-306 40,-312 0,-300 C-40,-312 -90,-306 -122,-268Z'),'#EFE7DA',6)}
 else if(k==='coque'){fs(c,circ(0,-368,44),col,6);fs(c,px('M-126,-258 C-140,-340 -60,-362 0,-356 C60,-362 140,-340 126,-258 C96,-310 40,-318 0,-316 C-40,-318 -96,-310 -126,-258Z'),col,6)}
 else if(k==='franja'){fs(c,px('M-132,-236 C-150,-342 -60,-368 0,-360 C60,-368 150,-342 132,-236 L108,-262 L84,-236 L54,-264 L26,-238 L-4,-266 L-34,-238 L-62,-264 L-90,-238 L-110,-262Z'),col,6)}
 else if(k==='boina'){fs(c,px('M-140,-286 C-160,-372 90,-396 146,-300 C150,-280 120,-274 92,-280 L-120,-272Z'),col,6);sd(c,'M-126,-280 Q0,-306 120,-288',5)}
 else if(k==='touca'){fs(c,px('M-136,-262 C-146,-366 146,-366 136,-262 Q0,-300 -136,-262Z'),col,6);sd(c,'M-128,-276 Q0,-314 128,-276',5)}
 else if(k==='festa'){fs(c,px('M-54,-316 L6,-440 L60,-312 Q0,-296 -54,-316Z'),col,6);fs(c,circ(6,-444,15),'#FFF6E2',5)}
 else if(k==='torto'){fs(c,px('M-12,-352 C-70,-366 -146,-340 -140,-262 L-136,-206 L-118,-176 L-104,-214 L-88,-186 L-72,-226 L-54,-204 L-44,-262 L-20,-292Z'),col,6);c.save();c.strokeStyle=col;c.lineWidth=6;c.lineCap='round';for(const[x,y]of[[2,-322],[20,-300],[24,-330],[42,-312],[46,-336],[10,-346],[62,-306]]){c.beginPath();c.moveTo(x,y);c.lineTo(x+3,y-12);c.stroke()}c.restore();fs(c,px('M66,-332 L60,-392 L84,-352 L98,-404 L108,-346 L140,-372 L132,-316 L142,-276 L112,-300 L92,-290Z'),col,6)}}
function cid(c,x,y,s,o={}){const fur=o.fur||FURSET[0],fd=mix(fur,'#2E1A10',.32),fl=mix(fur,'#FFE2B8',.45),top=o.top||TOPS[0],td=mix(top,'#1E1430',.3),L=o.look||0,Y=o.lookY||0,K=o.kid?1.3:1,sit=o.pose==='sit',bust=o.pose==='busto';
 T(c,x,y,o.rot||0,[s*(o.sx||1)*(o.kid?.62:1),s*(o.sy||1)*(o.kid?.62:1)],()=>{
 if(!o.noshadow&&!sit&&!bust){c.fillStyle=o.shc||'rgba(40,40,70,.28)';c.fill(ell(0,4,130,14))}
 if(o.back)o.back(c);
 if(!sit&&!bust)for(const q of[-1,1]){const ph=(o.step||0)+(q>0?PI:0),st=o.stride||0,lift=Math.max(0,Math.sin(ph))*26*st,sw=Math.cos(ph)*30*st*(L<0?-1:1),fx=48*q+sw,fy=-12-lift;ln(c,[[48*q,-150],[fx,fy-8]],56);ln(c,[[48*q,-150],[fx,fy-8]],44,o.skirt?fur:(o.pants||'#4A4E6B'));fs(c,ell(fx+L*8,fy,36,17),o.shoe||fd,6)}
 const br=(o.breath||0)*3;c.save();c.translate(0,-br);
 c.fillStyle=top;c.fill(CIDP.body);inn(c,CIDP.body,()=>{c.globalAlpha=.7;c.fillStyle=td;c.fill(CIDP.bsh);c.globalAlpha=1;if(!o.skirt&&!o.jaleco){c.fillStyle=o.pants||'#4A4E6B';c.fillRect(-130,-172,260,70);ln(c,[[-120,-172],[120,-172]],6)}if(o.faixa){c.fillStyle=o.faixa;c.fillRect(-130,-300,260,34);c.fillRect(-130,-246,260,34)}});fs(c,CIDP.body,null,7);
 if(o.jaleco){fs(c,px('M-84,-398 C-116,-320 -126,-180 -120,-92 L-14,-88 L-6,-300 L-34,-402Z M84,-398 C116,-320 126,-180 120,-92 L14,-88 L6,-300 L34,-402Z'),'#FBF7EC',6);c.fillStyle='rgba(120,120,150,.22)';c.fill(px('M70,-398 C108,-320 120,-180 116,-94 L76,-90Z'));sd(c,'M-88,-190 h44 v46 h-44 M88,-190 h-44 v46 h44',4)}
 if(o.avental){fs(c,px('M-54,-392 L54,-392 L62,-280 L98,-262 L104,-110 Q0,-92 -104,-110 L-98,-262 L-62,-280Z'),o.avental,6)}
 if(o.skirt)fs(c,px('M-104,-196 L104,-196 L132,-70 Q0,-46 -132,-70Z'),o.skirt,7);
 if(o.bag)for(const q of[-1,1])sd(c,`M${56*q},-396 C${72*q},-350 ${74*q},-300 ${84*q},-260`,18),sd(c,`M${56*q},-396 C${72*q},-350 ${74*q},-300 ${84*q},-260`,9,o.bag);
 const sl=o.jaleco?'#FBF7EC':top;
 const arm=(q,tg,hold)=>{const sx=84*q,sy=-364,L1=84,L2=84;let[tx,ty]=tg;const[ex,ey,hx,hy]=ik(sx,sy,tx,ty,L1,L2,o.bend?o.bend[q>0?1:0]:(q>0?-1:1));const p=new Path2D();p.moveTo(sx-8*q,sy);p.quadraticCurveTo(ex,ey,hx,hy);c.lineCap='round';c.strokeStyle=LO;c.lineWidth=54;c.stroke(p);c.strokeStyle=sl;c.lineWidth=42;c.stroke(p);if(hold)hold(c,hx,hy);fs(c,ell(hx,hy,24,22),o.luva||fl,6)};
 const arms=()=>{o.under&&o.under(c);arm(-1,o.aL||[-122,-206],o.holdL);arm(1,o.aR||[122,-206],o.holdR);o.over&&o.over(c)};
 if(!o.front)arms();
 c.save();c.translate(0,-404+(o.headY||0)-br*.5);c.rotate(o.head||0);c.scale(.74*K,.74*K);
 for(const q of[-1,1]){T(c,118*q-L*10,-312,q*(o.ear||0)*.5,1,()=>{fs(c,ell(0,0,25,21),fur,7);c.fillStyle=fd;c.fill(ell(0,2,11,9))})}
 c.fillStyle=fur;c.fill(CIDP.head);inn(c,CIDP.head,()=>{c.globalAlpha=.55;c.fillStyle=fd;c.fill(CIDP.sh);c.globalAlpha=1;T(c,L*22,Y*9,0,1,()=>{c.fillStyle=o.muz||mix(fur,'#FFE2B8',.55);c.fill(CIDP.muz)});c.globalAlpha=.5;c.fillStyle='#F08A8A';for(const q of[-1,1])c.fill(ell(112*q+L*26,-176+Y*10,20,11));c.globalAlpha=1;if(o.febre){vgrad(c,-160,-345,320,230,[[0,'rgba(224,70,50,'+(.5*o.febre).toFixed(3)+')'],[.45,'rgba(224,70,50,'+(.36*o.febre).toFixed(3)+')'],[1,'rgba(224,70,50,0)']])}});
 fs(c,CIDP.head,null,8);T(c,-L*6,0,0,1,()=>hairDo(c,o.hair,o.hc||fd));
 T(c,L*36,Y*15,0,1,()=>{fs(c,CIDP.nose,'#3A2314',0);sd(c,'M-38,-166 Q-20,-172 -4,-168',5,'rgba(255,255,255,.35)');if(!o.mask)cMouth(c,o.mouth??'boa')});
 T(c,L*27,Y*12,0,1,()=>{cEyes(c,o.eye||'aberto',o.blink||0,L,Y,fur);if(o.glasses){for(const q of[-1,1])fs(c,circ(78*q,-228,46),'rgba(255,255,255,.18)',8,o.glasses);sd(c,'M-32,-232 Q0,-244 32,-232',8,o.glasses)}});
 if(o.mask){T(c,L*26,Y*12+(o.maskY||0),0,1,()=>{sd(c,`M-110,-140 L${-148-L*26},-190 M110,-140 L${148-L*26},-190 M-92,-40 L${-140-L*26},-70 M92,-40 L${140-L*26},-70`,6);fs(c,maskP,o.mask,7);for(const v of[-122,-88,-54])sd(c,`M-88,${v} Q0,${v-14} 88,${v}`,4,'rgba(46,26,16,.35)')})}
 o.face&&o.face(c);c.restore();
 if(o.front)arms();c.restore();o.extra&&o.extra(c)})}
