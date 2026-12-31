// ---------- base ----------
const W=1080,H=1920,OUT=ES.tinta;
const PI=Math.PI,TAU=PI*2;
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, inv=(a,b,x)=>clamp((x-a)/(b-a));
const E={lin:t=>t,io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,sio:t=>.5-.5*Math.cos(PI*t),o:t=>1-Math.pow(1-t,3),i:t=>t*t*t,
 back:t=>1+2.70158*Math.pow(t-1,3)+1.70158*Math.pow(t-1,2),
 el:t=>t<=0?0:t>=1?1:Math.pow(2,-10*t)*Math.sin((t*10-.75)*TAU/3)+1};
const k=(t,a,b,e=E.io)=>e(inv(a,b,t));
function kf(t,ks){if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<=ks[i][0]){const e=ks[i][2]||E.sio;return lerp(ks[i-1][1],ks[i][1],e((t-ks[i-1][0])/(ks[i][0]-ks[i-1][0])))}return ks[ks.length-1][1]}
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const _pc={};const px=d=>_pc[d]||(_pc[d]=new Path2D(d));
const circ=(x,y,r)=>{const p=new Path2D();p.arc(x,y,r,0,TAU);return p};
const ell=(x,y,a,b,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,TAU);return p};
function cap(x1,y1,r1,x2,y2,r2){const p=new Path2D(),dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy);if(d<=Math.abs(r1-r2)+.01)return r1>r2?circ(x1,y1,r1):circ(x2,y2,r2);
 const a=Math.atan2(dy,dx),b=Math.acos((r1-r2)/d);p.arc(x1,y1,r1,a+b,a-b+TAU);p.arc(x2,y2,r2,a-b,a+b);p.closePath();return p}
function ik(x1,y1,x2,y2,a,b,s=1){let dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy)||.01;const m=a+b-.5;if(d>m){x2=x1+dx/d*m;y2=y1+dy/d*m;dx=x2-x1;dy=y2-y1;d=m}
 const A=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1)),t=Math.atan2(dy,dx)+s*A;return[x1+Math.cos(t)*a,y1+Math.sin(t)*a,x2,y2]}
function spline(pts,closed=false,n=10){const out=[],N=pts.length,g=i=>closed?pts[(i+N)%N]:pts[clamp(i,0,N-1)];const m=closed?N:N-1;
 for(let i=0;i<m;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;out.push([0,1].map(c=>.5*(2*p1[c]+(p2[c]-p0[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t2+(3*p1[c]-p0[c]-3*p2[c]+p3[c])*t3)))}}
 out.push(g(closed?N:N-1).slice());return out}
function resample(pts,n){const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const T=L[L.length-1]||1,o=[];let j=0;
 for(let i=0;i<n;i++){const s=T*i/(n-1);while(j<L.length-2&&L[j+1]<s)j++;const u=(s-L[j])/((L[j+1]-L[j])||1);o.push([lerp(pts[j][0],pts[j+1][0],u),lerp(pts[j][1],pts[j+1][1],u)])}return o}
function poly(pts,closed){const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));if(closed)p.closePath();return p}
const blob=(pts,n=8)=>poly(spline(pts,true,n),true);
// cor de preenchimento conforme o visual: nos visuais de contorno, a forma fica quase vazia, mas tapa o que está atrás
const cheio=f=>ES.vazio&&/^#.{6}$/.test(f)&&f!==ES.fundo?mix(ES.fundo,f,ES.vazio):f;
const borda=(f,s)=>ES.contorno==='cor'&&f&&s===OUT&&/^#.{6}$/.test(f)&&f!==ES.fundo?f:s;
function fs(c,p,f,w=6,s=OUT){s=borda(f,s);w*=ES.linha;if(f){c.save();if(ES.sombra&&/^#/.test(f)){c.shadowColor='rgba(30,20,40,.30)';c.shadowBlur=14;c.shadowOffsetY=9}c.fillStyle=cheio(f);c.fill(p);c.restore()}if(w){c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(p)}}
// braço, perna, cabo: linha grossa com contorno
function tubo(c,p,w,f){if(!(p instanceof Path2D))p=poly(p);c.lineJoin=c.lineCap='round';if(ES.linha){c.strokeStyle=borda(f,OUT);c.lineWidth=w+12*ES.linha;c.stroke(p)}c.strokeStyle=cheio(f);c.lineWidth=w;c.stroke(p)}
function ln(c,pts,w=5,s=OUT){c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(poly(pts))}
function sd(c,d,w=5,s=OUT){c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(px(d))}
function inn(c,p,fn){c.save();c.clip(p);fn();c.restore()}
function T(c,x,y,r,s,fn){c.save();c.translate(x,y);if(r)c.rotate(r);if(s!==1)Array.isArray(s)?c.scale(s[0],s[1]):c.scale(s,s);fn();c.restore()}
function cv(w,h){const a=document.createElement('canvas');a.width=w;a.height=h;return a}
function mix(a,b,t){const h=x=>[1,3,5].map(i=>parseInt(x.substr(i,2),16));const p=h(a),q=h(b);return'#'+p.map((v,i)=>Math.round(lerp(v,q[i],t)).toString(16).padStart(2,'0')).join('')}

// ---------- texturas ----------
function grainTile(){const g=cv(512,512),x=g.getContext('2d'),d=x.createImageData(512,512),r=rng(7);for(let i=0;i<d.data.length;i+=4){const v=128+(r()-.5)*120;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);return g}
