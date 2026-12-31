// ---------- EXEMPLO em 3D: "a mesma tábua, deitada e de pé". Troque pelo seu vídeo ----------
// O 3D é uma camada: três() desenha a maquete, e por cima dela vale tudo do motor 2D (txt, ln, fs...).
const X={},A=la;window.LEGENDA={y:1500,cor:'#FFF6E2',ativa:'#F2B92E'};
const tres=(c,S)=>{M3.desenha(S);c.drawImage(M3.canvas,0,0,W,H)};
const pose=(t,o={})=>({blink:auto(t),breath:.5+.5*Math.sin(t*2.4),mouth:talk('C',t),ear:.12*Math.sin(t*1.7),...o});
const EN=wd('a1','entortou')-.1;
X.a1=(c,t,u)=>{const q=k(t,EN-.25,EN+.1,E.i)+.12*Math.sin((t-EN)*22)*Math.exp(-(t-EN)*5)*(t>EN+.1),s=.10+.34*q;
 tres(c,{t,cam:{x:0,y:1.05,d:lerp(8.6,7.8,k(t,EN-.3,EN+.2)),giro:-.22+.03*t,alto:.16},entorta:s,heroi:{x:0,y:.77-s,s:.8,pose:pose(t,{eye:t>EN?'choc':'boa',look:.3*Math.sin(t*2),aL:t>EN?[1.7,.3]:[.5,-.3],aR:t>EN?[1.7,.3]:[.5,-.3]})}});
 if(t>EN){const[x,y]=M3.tela(0,.35,.3);txt(c,'DEITADA',x,y+130,120*k(t,EN,EN+.18,E.back),'#D9483B','center',{out:30,oc:'#FFF6E2'})}};
X.b1=(c,t,u)=>{const P=wd('b1','pé')-.1,y=1.12,pulo=t>P?Math.abs(Math.sin((t-P)*7))*.28*Math.exp(-(t-P)*1.1):0;
 tres(c,{t,cam:{x:0,y:1.25,d:8.2,giro:.2-.03*u,alto:.14},emPe:1,heroi:{x:0,y:y+pulo,s:.8,pose:pose(t,{eye:'rindo',aL:[1.2+pulo*3,.4],aR:[1.2+pulo*3,.4]})}});
 if(t>P){const[x,y0]=M3.tela(0,.35,.3);txt(c,'DE PÉ',x,y0+130,130*k(t,P,P+.18,E.back),'#2E7D4F','center',{out:30,oc:'#FFF6E2'})}};
X.capa=(c)=>{const t=1;tres(c,{t,cam:{x:0,y:1.3,d:7.4,giro:-.2,alto:.14},entorta:.4,heroi:{x:0,y:.37,s:.95,pose:{eye:'choc',mouth:'choc',aL:[1.7,.3],aR:[1.7,.3]}}});txt(c,'VAI QUEBRAR?',540,470,140,'#F2B92E','center',{out:40})};
const SHOTS=[[0,X.a1],[A('b1')-.12,X.b1]];
