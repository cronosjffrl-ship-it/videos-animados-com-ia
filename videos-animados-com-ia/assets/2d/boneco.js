window.CR=(()=>{// Apresentador articulado + passarinho, em Canvas 2D. Pés em y=300, topo da cabeça em y=-340. As cores vêm de personagem.js.
const C={OUT:'#2E1A10',FUR:'#A9703F',FURS:'#7E4E28',FURL:'#C99462',MUZ:'#D9B088',NOSE:'#3A2314',HOOD:'#3FA796',HOODS:'#2A7568',HOODL:'#8FD9CB',HOODW:'#348C7E',BOOK:'#D9483B',PINK:'#F08A8A',LETRA:'',...(window.PERSONAGEM||{})};
const P=s=>new Path2D(s);
const HEAD=P("M-150,-205 C-152,-300 -92,-338 0,-338 C92,-338 152,-300 150,-205 L141,-62 C136,-8 82,12 0,12 C-82,12 -136,-8 -141,-62 Z");
const MUZP=P("M-120,-118 C-120,-182 120,-182 120,-118 L113,-42 C106,0 60,8 0,8 C-60,8 -106,0 -113,-42Z");
const BODY=P("M-118,8 C-150,80 -165,190 -150,232 C-100,256 100,256 150,232 C165,190 150,80 118,8 Z");
const SH1=P("M50,0 C110,80 120,180 100,260 L200,260 L200,0Z"),SH2=P("M-150,240 Q0,215 150,240 L150,270 L-150,270Z"),PK=P("M-70,150 Q0,165 70,150 L66,212 Q0,224 -66,212Z");
const COLL=P("M-120,4 C-90,48 90,48 120,4 C110,-14 -110,-14 -120,4Z"),STR=P("M-26,40 L-30,98 M26,40 L30,98");
const HSH=P("M60,-360 C140,-300 150,-120 110,30 L200,30 L200,-360Z"),HLI=P("M-120,-300 C-90,-325 -40,-330 -10,-325"),MSH=P("M70,-160 C125,-120 110,-30 60,10 L140,10 L140,-160Z");
const TUFT=P("M-18,-336 Q-8,-366 4,-338 Q14,-360 24,-334"),NOSEP=P("M-66,-160 C-66,-178 66,-178 66,-160 C66,-128 36,-116 0,-116 C-36,-116 -66,-128 -66,-160Z");
const NSTR=P("M-36,-156 L-20,-140 M36,-156 L20,-140"),NHI=P("M-40,-166 Q-20,-172 -4,-168");
let g;
const st=(w=6,c=C.OUT)=>{g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.lineCap='round'};
const fs=(p,f,w=6,c)=>{if(f){g.fillStyle=f;g.fill(p)}if(w){st(w,c);g.stroke(p)}};
const el=(x,y,a,b,f,w=0)=>{g.beginPath();g.ellipse(x,y,a,b,0,0,7);if(f){g.fillStyle=f;g.fill()}if(w){st(w);g.stroke()}};
const ln=(pts,w,c)=>{g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);st(w,c);g.stroke()};
function eyes(k,bl,lx,ly){
 for(const s of[-1,1]){const x=80*s;
  if(bl>.85&&k!=='rindo'){fs(P(`M${x-26},-228 Q${x},-216 ${x+26},-228`),null,6);continue}
  if(k==='boa'){el(x,-232,23,27,C.OUT);el(x+8+lx*5,-226+ly*4,7,7,'#fff');const c=P(`M${x-30},-264 L${x+30},-264 L${x+30},${-236+bl*22} Q${x},${-246+bl*24} ${x-30},${-236+bl*22}Z`);g.fillStyle=C.FUR;g.fill(c);fs(P(`M${x-28},${-236+bl*22} Q${x},${-247+bl*24} ${x+28},${-236+bl*22}`),null,5)}
  else if(k==='choc'){el(x,-236,30,36,'#fff',5);el(x+lx*12,-232+ly*12,9,9,C.OUT);fs(P(`M${x-26},-290 Q${x},-305 ${x+26},-292`),null,6)}
  else if(k==='rindo'){fs(P(`M${x-26},-226 Q${x},-262 ${x+26},-226`),null,9)}
  else if(k==='curioso'){el(x,-234,22,s<0?27:22,C.OUT);el(x+9*Math.sign(lx||1),-246+ly*8,7,7,'#fff');fs(P(s<0?`M${x-26},-282 Q${x},-298 ${x+24},-282`:`M${x-24},-268 L${x+26},-272`),null,6)}
  else if(k==='fecha'){fs(P(`M${x-26},-228 Q${x},-216 ${x+26},-228`),null,6)}
 }}
function mouth(k){
 if(typeof k==='number'){if(k<.12){k='boa'}else{const w=16+k*13,h=7+k*22;fs(P('M0,-108 L0,-90'),null,4.5);g.save();g.beginPath();g.ellipse(0,-88+h,w,h,0,0,7);g.fillStyle='#5A1E24';g.fill();g.clip();g.fillStyle=C.PINK;g.beginPath();g.ellipse(0,-86+h*2,w*.8,h*.55,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(-10,-92,20,13);g.restore();g.beginPath();g.ellipse(0,-88+h,w,h,0,0,7);st(5);g.stroke();return}}
 if(k==='boa')fs(P("M0,-108 L0,-84 M-26,-80 Q-13,-70 0,-84 Q13,-70 26,-80"),null,4.5);
 else if(k==='choc'){fs(P("M0,-108 L0,-92"),null,4.5);el(0,-62,20,24,'#5A1E24',5);g.beginPath();g.rect(-11,-88,22,14);g.fillStyle='#fff';g.fill();st(3);g.stroke()}
 else if(k==='rindo'){fs(P("M0,-108 L0,-92 M-38,-88 Q0,-92 38,-88 Q32,-30 0,-28 Q-32,-30 -38,-88Z"),'#5A1E24',5);fs(P("M-18,-46 Q0,-58 18,-46 Q10,-32 0,-32 Q-10,-32 -18,-46Z"),C.PINK,0);g.beginPath();g.rect(-11,-90,22,13);g.fillStyle='#fff';g.fill();st(3);g.stroke()}
 else if(k==='curioso')fs(P("M0,-108 L0,-86 M-8,-80 Q10,-86 24,-76"),null,4.5);
 else if(k==='o'){fs(P("M0,-108 L0,-90"),null,4.5);el(0,-74,9,10,'#5A1E24',4)}
 else if(k==='cheio')fs(P('M0,-108 L0,-90 M-17,-80 Q-8,-90 0,-82 Q8,-90 17,-80'),null,5);
 else if(k==='reto')fs(P("M0,-108 L0,-84 M-20,-78 L20,-78"),null,4.5);
}
function bochecha(ch,L,t,m){const p=s=>{const w=1+.05*m*Math.sin(t*17+s);return[s*(92+58*ch)+L*16,-74+4*ch,(48+84*ch)*w,(52+68*ch)/w]};
 for(const s of[-1,1]){const[x,y,a,b]=p(s);el(x,y,a,b,C.MUZ,7)}
 g.fillStyle=C.MUZ;g.beginPath();g.ellipse(L*16,-84,112+40*ch,64+18*ch,0,0,7);g.fill();
 for(const s of[-1,1]){const[x,y,a,b]=p(s);const n=Math.round(ch*5);for(let i=0;i<n;i++){const q=i*2.3+.5,X=x+s*8+Math.cos(q)*a*.45,Y=y+Math.sin(q)*b*.42;st(5,'rgba(120,80,44,.45)');g.beginPath();g.arc(X,Y,20+5*ch,-2.4,.4);g.stroke()}
  g.globalAlpha=.5;el(x+s*a*.2,y-b*.52,22,11,C.PINK);g.globalAlpha=1}}
// bem-te-vi: olhando para a direita, pés em (0,14)
function bird(ctx,o={}){const g0=g;g=ctx;const {fly=null,step=0,bob=0,beak=0,face=1}=o;g.save();g.scale(face,1);
 if(fly!==null){const f=Math.sin(fly);g.rotate(-.12);
  fs(P(`M20,-34 C0,${-40-70*f} -50,${-46-96*f} -78,${-34-84*f} C-60,${-28-40*f} -36,-18 -16,-20Z`),'#5E3F24',4)}
 fs(P("M-38,-10 L-66,6 L-40,8Z"),'#6B4A2A',4);
 if(fly===null){const a=Math.sin(step)*9;ln([[-6,4],[-6+a,16]],4);ln([[8,4],[8-a,16]],4)}
 el(0,-22,40,30,'#F4D23A',5);
 if(fly===null)fs(P("M-36,-30 C-30,-60 20,-62 32,-34 C10,-26 -10,-22 -36,-30Z"),'#7A5534',4);else fs(P("M-36,-30 C-30,-52 10,-56 26,-44 C10,-32 -10,-26 -36,-30Z"),'#7A5534',4);
 g.save();g.translate(bob*8,-Math.abs(bob)*3);
 if(beak){fs(P("M42,-56 L64,-62 L44,-50Z"),'#222',3);fs(P("M42,-50 L62,-42 L42,-45Z"),'#222',3)}else fs(P("M42,-54 L62,-50 L42,-46Z"),'#222',3);
 el(22,-52,22,22,'#1E1E1E',4);fs(P("M6,-62 Q24,-72 40,-60"),null,6,'#fff');fs(P("M8,-44 Q26,-36 40,-44"),null,5,'#fff');el(27,-53,3.5,3.5,'#fff');g.restore();
 if(fly!==null){const f=Math.sin(fly);fs(P(`M14,-30 C-6,${-30-60*f} -34,${-34-100*f} -58,${-20-104*f} C-50,${-14-50*f} -34,-8 -14,-12Z`),'#8A6440',4)}
 g.restore();g=g0}
// braço: ombro -> cotovelo -> mão; a,b em radianos (0 = para baixo, + = para fora)
function arm(s,a,b,wet,hold){const sx=112*s,sy=52,L1=64,L2=62;const ex=sx+Math.sin(a)*L1*s,ey=sy+Math.cos(a)*L1,hx=ex+Math.sin(a+b)*L2*s,hy=ey+Math.cos(a+b)*L2;
 const p=P(`M${sx-14*s},${sy-6} Q${ex},${ey} ${hx},${hy}`);
 st(62);g.stroke(p);st(50,wet?C.HOODW:C.HOOD);g.stroke(p);
 if(hold)hold(hx,hy,a+b);
 const dx=Math.sin(a+b)*s,dy=Math.cos(a+b);g.save();g.translate(hx+dx*14,hy+dy*14);el(0,0,25,23,C.HOODL,5.5);g.restore();return[hx,hy]}
const book=(x,y,r=-.2)=>{g.save();g.translate(x,y);g.rotate(r);g.beginPath();g.roundRect(-38,-48,80,96,8);fs(P("M-38,-40 q0,-8 8,-8 h64 q8,0 8,8 v80 q0,8 -8,8 h-64 q-8,0 -8,-8Z"),C.BOOK,6);fs(P("M-38,-48 h14 v96 h-14Z"),'#A8302A',4);fs(P("M-8,-20 L28,-20 M-8,0 L22,0"),null,5,'rgba(255,255,255,.8)');g.restore()};
// o: {look,lookY,head,eye,mouth,blink,aL:[a,b],aR:[a,b],pose,step,wet,bird,book,lean,ear,squash}
function capi(ctx,o={}){g=ctx;const d={look:0,lookY:0,head:0,headY:0,eye:'boa',mouth:'boa',blink:0,aL:[.35,-.25],aR:[.35,-.25],pose:'stand',step:0,stride:0,wet:0,bird:0,birdO:{},book:0,ear:0,breath:0,front:0};o={...d,...o};
 const {look,lookY}=o,wet=o.wet,sit=o.pose==='sit',hang=o.pose==='hang';g.save();
 const by=sit?58:0;
 // pernas
 if(!sit){for(const s of[-1,1]){const ph=o.step+(s>0?Math.PI:0),lift=Math.max(0,Math.sin(ph))*22*o.stride,sw=Math.cos(ph)*20*o.stride,fx=88*s+sw*.6+(hang?s*-14:0),fy=292-lift+(hang?14:0);
   ln([[80*s,230],[82*s+sw*.4,282-lift]],64);ln([[80*s,230],[82*s+sw*.4,282-lift]],52,C.FUR);el(fx,fy,46,20,C.FURS,6);ln([[fx-10*1,fy-2],[fx-10,fy-11]],3.5);ln([[fx+9,fy-2],[fx+9,fy-11]],3.5)}}
 g.save();g.translate(0,by-o.breath*3);
 // corpo
 g.fillStyle=wet?C.HOODW:C.HOOD;g.fill(BODY);g.save();g.clip(BODY);g.globalAlpha=.7;g.fillStyle=wet?C.HOODS:C.HOODS;g.fill(SH1);g.globalAlpha=1;g.fill(SH2);if(wet){g.globalAlpha=.55*wet;g.fillStyle=C.HOODS;g.fill(P("M-170,140 Q-120,120 -80,150 Q-30,128 10,152 Q60,126 100,150 Q140,130 170,146 L170,270 L-170,270Z"));g.globalAlpha=1}
 if(!C.UNI){g.globalAlpha=.6;fs(PK,C.HOODS,4);g.globalAlpha=1}g.restore();fs(BODY,null,7);
 if(C.UNI){fs(P('M0,40 L0,240'),null,4);for(const y of[80,130,180])for(const q of[-30,30])el(q,y,9,9,'#F2B92E',4)}else{fs(STR,null,5,'#fff');el(-30,102,6,6,'#fff',3);el(30,102,6,6,'#fff',3);
 if(C.LETRA){g.save();g.translate(-62,118);el(0,0,20,20,'#fff',4);g.fillStyle=C.OUT;g.font='28px "Lilita One"';g.textAlign='center';g.fillText(C.LETRA,0,10);g.restore();}}
 fs(COLL,wet?C.HOOD:C.HOODL,6);
 g.restore();
 if(sit){for(const s of[-1,1]){ln([[70*s,262],[104*s,286]],62);ln([[70*s,262],[104*s,286]],50,C.FUR);el(118*s,292,38,34,C.FURS,6);el(118*s,298,20,15,'#9A6438');for(const k of[-15,0,15])el(118*s+k,272,5.5,6,'#9A6438')}}
 const arms=()=>{g.save();g.translate(0,by-o.breath*3);arm(-1,...o.aL,wet,o.holdL);arm(1,...o.aR,wet,o.holdR||(o.book?(x,y)=>book(x-6,y-6):null));g.restore()};
 if(!o.front)arms();
 // cabeça
 g.save();g.translate(0,by-o.breath*4+o.headY);g.rotate(o.head);
 const L=look;
 for(const s of[-1,1])for(const y of[-150,-120])fs(P(`M${s*150},${y} l${s*16},6 l${-s*14},8`),C.FUR,4);
 for(const s of[-1,1]){g.save();g.translate(118*s-L*10,-312);g.rotate((s>0?1:-1)*o.ear*.5);el(0,0,24,20,C.FUR,6);el(0,2,11,9,C.FURS);g.restore()}
 g.fillStyle=C.FUR;g.fill(HEAD);g.save();g.clip(HEAD);g.globalAlpha=.55;g.fillStyle=C.FURS;g.fill(HSH);g.globalAlpha=.7;fs(HLI,null,10,C.FURL);g.globalAlpha=1;
 g.save();g.translate(L*20,lookY*8);g.fillStyle=C.MUZ;g.fill(MUZP);g.clip(MUZP);g.globalAlpha=.5;g.fillStyle='#B88A62';g.fill(MSH);g.restore();g.globalAlpha=.6;el(-112+L*26,-178+lookY*11,20,11,C.PINK);el(112+L*26,-178+lookY*11,20,11,C.PINK);g.globalAlpha=1;
 if(wet){g.globalAlpha=.35*wet;fs(P("M-96,-330 L-104,-286 M-40,-336 L-44,-300 M60,-334 L70,-292"),null,9,C.FURS);g.globalAlpha=1}
 if(o.win)o.win(g);g.restore();fs(HEAD,null,7);
 g.save();g.translate(-L*6,0);fs(TUFT,C.FUR,5);g.restore();
 if(o.ch>0)bochecha(o.ch,L,o.t||0,o.mast||0);
 g.save();g.translate(L*34,lookY*14);fs(NOSEP,C.NOSE,0);fs(NSTR,null,9,'#120804');fs(NHI,null,5,'rgba(255,255,255,.35)');mouth(o.mouth);g.restore();
 g.save();g.translate(L*26,lookY*11+(o.eyeDy||0));eyes(o.eye,o.blink,L,lookY);g.restore();
 if(o.bird){g.save();g.translate(-48+(o.birdX||0)-L*6,-338+(o.birdY||0));bird(g,o.birdO);g.restore()}
 g.restore();
 if(o.front)arms();
 if(wet>.2&&!o.nodrip){g.fillStyle='#8FD3DA';for(let i=0;i<7;i++){const ph=((o.t||0)*.9+i*.37)%1,x=[-128,-70,-20,46,104,136,-104][i],y0=[210,236,240,240,232,120,-10][i];const y=y0+by+ph*ph*120;if(y<300){g.globalAlpha=(1-ph)*wet;g.beginPath();g.ellipse(x,y,5,9,0,0,7);g.fill();st(2.5);g.stroke()}}g.globalAlpha=1}
 g.restore()}

// braço por alvo: devolve [ombro,cotovelo] para a mão chegar em (tx,ty) no espaço do corpo
function armTo(sd,tx,ty,bend=1){const sx=112*sd,sy=52,L1=64,L2=76;let dx=(tx-sx)*sd,dy=ty-sy,d=Math.hypot(dx,dy)||.01;d=Math.min(d,L1+L2-1);const base=Math.atan2(dx,dy),A=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d)))),B=Math.acos(Math.max(-1,Math.min(1,(L1*L1+L2*L2-d*d)/(2*L1*L2))));return[base+bend*A,-bend*(Math.PI-B)]}
return{capi,bird,C,armTo}})();