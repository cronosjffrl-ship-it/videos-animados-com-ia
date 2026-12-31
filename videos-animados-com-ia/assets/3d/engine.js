// Renderizador de maquete de papel e nanquim (three.js): sombra, contorno que treme, terreno cortado. Serve para qualquer cenário.
import * as T from '/node_modules/three/build/three.module.js';
export {T};
T.ColorManagement.enabled=false;
export const W=1080,H=1920;
const V=(a)=>({value:a});
export const U={uT:V(0),uBoil:V(0),uSag:V(0),uSagH:V(3),uSag2:V(0),uBump:V(0),uBumpW:V(1),uW:V(-.8),uFlow:V(0),uMud:V(0),uAmp:V(1),uClip:V(3.2),uSun:V(new T.Vector3(-.45,.8,.42).normalize()),uSh:V(null),uShM:V(new T.Matrix4()),uSky:V(new T.Color('#F3EBDD')),uGray:V(0),uCam:V(new T.Vector3()),tD:V(null),tC:V(null),tN:V(null),uRes:V(new T.Vector2(W,H)),uNF:V(new T.Vector2(.5,90)),uErode:V(0),uWetY:V(-9)};
const NOISE=`
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec2 vo(vec2 p){vec2 i=floor(p),f=fract(p);float m=9.,id=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y);vec2 o=vec2(h1(i+g),h1(i+g+7.7));vec2 r=g+o-f;float d=dot(r,r);if(d<m){m=d;id=h1(i+g+3.1);}}return vec2(sqrt(m),id);}`;
const VS=`
out vec3 vW;out vec3 vN;out vec3 vL;out vec2 vU;out vec4 vS;
uniform float uDef,uSag,uSag2,uSagH,uBump,uBumpW;uniform mat4 uShM;
void main(){vec4 w=modelMatrix*vec4(position,1.);
if(uDef>0.){float ax=abs(w.x);float k=ax<uSagH?1.-pow(w.x/uSagH,2.):-1.2*(ax-uSagH)/uSagH;w.y-=(uDef>2.5?uSag2:uSag)*k;if(uDef>1.5&&uDef<2.5)w.y+=uBump*exp(-w.x*w.x/(uBumpW*uBumpW));}
vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vL=position;vU=uv;vS=uShM*w;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;precision highp sampler2D;
in vec3 vW;in vec3 vN;in vec3 vL;in vec2 vU;in vec4 vS;
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
uniform vec3 uCol,uSun,uCam;uniform float uKind,uId,uEdge,uAxis,uSeed,uClip,uT,uGray,uW;uniform sampler2D uSh;
${NOISE}
float sh(){vec3 p=vS.xyz/vS.w*.5+.5;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)return 1.;float s=0.;vec2 t=vec2(1./2048.);for(int i=0;i<9;i++){vec2 o=vec2(float(i%3)-1.,float(i/3)-1.)*1.1;s+=step(p.z-.0028,texture(uSh,p.xy+o*t).r);}return smoothstep(.15,.85,s/9.);}
void main(){vec3 n=normalize(vN);
if(uKind>.5&&uKind<1.5||uKind>6.5&&uKind<7.5){n=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(n,uCam-vW)<0.)n=-n;}
vec3 c=uCol;float rough=1.;
if(uKind<.5){ // madeira
 float u=uAxis<.5?vL.x:(uAxis<1.5?vL.y:vL.z);vec2 q=uAxis<.5?vL.yz:(uAxis<1.5?vL.xz:vL.xy);vec3 an=abs(n);float v=q.x+q.y*1.03;
 float en=uAxis<.5?abs(vN.x):(uAxis<1.5?abs(vN.y):abs(vN.z));
 vec3 fd=vec3(0);
 float g=ns(vec2(u*1.1+uSeed*7.,v*17.+uSeed*13.+ns(vec2(u*1.7,v*3.)+uSeed)*3.));
 c*=1.-.17*smoothstep(.60,.70,g);c*=1.+.07*smoothstep(.36,.26,g);
 vec2 k=vec2(u*.62+uSeed*3.3,floor(v*2.+uSeed)*3.);float kn=h1(floor(k));if(kn>.72){vec2 kd=vec2(fract(k.x)-.5,(fract(v*2.+uSeed)-.5)*.9);float r=length(kd*vec2(1.6,1.));c*=1.-.32*smoothstep(.12,.09,r)+.0;c*=1.-.14*smoothstep(.02,.0,abs(r-.17)-.006);}
}else if(uKind<1.5){ // terreno
 float top=smoothstep(.50,.62,n.y+ns(vW.xz*3.)*.12);float hi=smoothstep(-.42,-.24,vW.y+ns(vW.xz*4.)*.16);
 vec3 gr=mix(vec3(.545,.745,.545),vec3(.60,.79,.58),step(.5,ns(vW.xz*.9)));
 vec2 b=vo(vW.xz*vec2(3.4,3.4));gr*=1.-.13*smoothstep(.17,.11,b.x)*step(.55,b.y);
 vec3 so=mix(vec3(.72,.50,.30),vec3(.64,.42,.25),step(.5,ns(vec2(vW.x*2.+vW.z*2.,vW.y*5.))));
 vec3 sa=mix(vec3(.86,.74,.54),vec3(.80,.66,.46),step(.52,ns(vW.xz*2.6)));vec2 pb=vo(vW.xz*2.2);sa*=1.-.16*smoothstep(.22,.18,pb.x)*step(.6,pb.y);
 so=mix(so,sa,smoothstep(-1.25,-1.6,vW.y));c=mix(so,gr,top*hi);
}else if(uKind<2.5){ // corte do solo: vU.y = profundidade abaixo da superficie
 float d=vU.y+(ns(vec2(vW.x*2.3,1.))-.5)*.22;c=vec3(.42,.60,.40);float a=step(.16*step(-.5,vU.x)-.2*step(vU.x,-.5),vU.y+(ns(vec2(vW.x*9.,3.))-.5)*.14);
 vec3 l=mix(vec3(.70,.47,.28),vec3(.60,.385,.225),step(.95,d));l=mix(l,vec3(.49,.30,.18),step(2.05,d));vec2 p=vo(vec2(vW.x,vW.y)*2.1);
 float pe=step(.62,p.y)*step(.16,d);l=mix(l,l*.72,pe*smoothstep(.27,.245,p.x));l=mix(l,mix(vec3(.80,.72,.62),l,.25),pe*smoothstep(.215,.195,p.x));c=mix(c,l,a);
}else if(uKind<3.5){ // pedra
 vec2 q=abs(n.y)>.5?vL.xz:(abs(n.x)>.5?vL.zy:vL.xy);float g=ns(q*3.+uSeed*9.);c*=mix(.93,1.06,step(.5,g));vec2 b=vo(q*4.+uSeed*5.);c*=1.-.16*smoothstep(.13,.08,b.x)*step(.5,b.y);
}else if(uKind<4.5){ // papel liso
 rough=0.;
}else if(uKind<5.5){ // copa
 c*=mix(.93,1.05,step(.5,ns(vL.xy*3.+vL.z*2.)));
}else if(uKind<6.5){ // tronco
 float g=ns(vec2(atan(vL.z,vL.x)*5.+uSeed,vL.y*1.6));c*=1.-.16*smoothstep(.55,.66,g);
}else{ // terra solta
 c*=mix(.86,1.05,step(.5,ns(vL.xy*5.+vL.z*4.)));}
if(uKind<3.5||uKind>4.5){float d=dot(n,uSun);float s=d>0.02?sh():0.;float t=n.y>.7?1.:(d>.45?.93:(d>0.02?.84:.70));t=mix(.66,t,s);
 vec3 dk=c*vec3(.60,.52,.56);c=mix(dk,c*1.03,clamp((t-.5)/.5,0.,1.));}
if(uW>-5.&&vW.y<uW+.10&&vW.y>uW-2.4&&uKind<3.5)c*=.86;
c=mix(c,c*vec3(.80,.86,.92),uGray*.75);
float ds=distance(uCam,vW);c=mix(c,mix(vec3(.953,.921,.867),vec3(.80,.835,.82),uGray),smoothstep(17.,46.,ds)*.5);
o0=vec4(c,1.);o1=vec4(n.xy*.5+.5,uId/255.,uEdge);}`;
const KIND={wood:0,ground:1,cut:2,stone:3,flat:4,leaf:5,trunk:6,clod:7};
let nid=1;export const nextId=()=>{nid=nid%236+1;return nid};
export function mat(color,kind='wood',o={}){return new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader:VS,fragmentShader:FS,side:o.side??T.FrontSide,uniforms:{...U,uCol:V(new T.Color(color)),uKind:V(KIND[kind]),uId:V(o.id??nextId()),uEdge:V(o.edge??1),uAxis:V(o.axis??0),uSeed:V(o.seed??Math.abs(Math.sin(nid*12.9))*9),uDef:V(o.def??0)}})}
const depthMat=(def=0)=>new T.ShaderMaterial({glslVersion:T.GLSL3,side:T.DoubleSide,vertexShader:VS,fragmentShader:'precision highp float;in vec3 vW;out vec4 o;void main(){o=vec4(1.);}',uniforms:{...U,uDef:V(def)}});
const DM=[depthMat(0),depthMat(1),depthMat(2),depthMat(3)];
export function makeRenderer(scale=1){
 const w=Math.round(W*scale),h=Math.round(H*scale);const r=new T.WebGLRenderer({antialias:false,alpha:false,preserveDrawingBuffer:true});r.outputColorSpace=T.LinearSRGBColorSpace;r.setPixelRatio(1);r.setSize(w,h,false);r.autoClear=false;U.uRes.value.set(w,h);
 const rt=new T.WebGLRenderTarget(w,h,{count:2,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:new T.DepthTexture(w,h,T.FloatType)});
 const srt=new T.WebGLRenderTarget(2048,2048,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:new T.DepthTexture(2048,2048,T.FloatType)});
 U.tC.value=rt.textures[0];U.tN.value=rt.textures[1];U.tD.value=rt.depthTexture;U.uSh.value=srt.depthTexture;
 const sc=new T.OrthographicCamera(-8.5,8.5,8.5,-8.5,1,50);
 const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const q=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({glslVersion:T.GLSL3,depthTest:false,depthWrite:false,vertexShader:'out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',uniforms:{...U,uScale:V(scale)},
 fragmentShader:`precision highp float;in vec2 u;out vec4 o;uniform sampler2D tC,tN,tD;uniform vec2 uRes;uniform float uBoil,uScale,uGray;uniform vec3 uSky;${NOISE}
 void main(){vec2 px=1./uRes;vec2 q=u*vec2(80.,142.);vec2 wb=(vec2(ns(q+uBoil*7.3),ns(q+uBoil*3.1+40.))-.5)*3.2*px*uScale;
 vec4 c=texture(tN,u+wb);vec4 col=texture(tC,u);float bg=step(c.b,.5/255.);
 float cen=texture(tN,u).b;vec3 base=cen<.5/255.?uSky:col.rgb;
 float e=0.;float back=0.;float r=2.7*uScale;
 for(int i=0;i<8;i++){float a=float(i)*.7854+.39;vec4 s=texture(tN,u+wb+vec2(cos(a),sin(a))*r*px);
  float df=step(.6/255.,abs(s.b-c.b));if(min(s.a+step(s.b,.002),c.a+step(c.b,.002))<.05)df=0.;
  float nd=(s.a>.9&&c.a>.9&&df<.5)?smoothstep(.16,.30,distance(s.rg,c.rg))*.8:0.;e+=max(df,nd);if(max(s.b,c.b)>237.5/255.)back=1.;}
 float l=smoothstep(.07,.36,e/8.);vec3 ink=mix(vec3(.18,.102,.063),vec3(.43,.47,.41),back);o=vec4(mix(base,ink,l*mix(.96,.55,back)),1.);}`}));qs.add(q);
 return{r,rt,srt,render(op,tr,cam,gl){
  sc.position.copy(U.uSun.value).multiplyScalar(22).add(new T.Vector3(0,0,-.5));sc.lookAt(0,0,-.5);sc.updateMatrixWorld();U.uShM.value.multiplyMatrices(sc.projectionMatrix,sc.matrixWorldInverse);U.uCam.value.copy(cam.position);
  // sombra
  const sw=[];op.traverse(m=>{if(m.isMesh){sw.push([m,m.material,m.visible]);if(m.userData.noShadow)m.visible=false;else m.material=DM[m.material.uniforms.uDef.value]}});
  if(op.userData.shadowSprites)for(const s of op.userData.shadowSprites){op.add(s)}
  r.setRenderTarget(srt);r.setClearColor(0,1);r.clear();r.render(op,sc);
  if(op.userData.shadowSprites)for(const s of op.userData.shadowSprites){op.remove(s)}
  for(const[m,a,v]of sw){m.material=a;m.visible=v}
  r.setRenderTarget(rt);r.setClearColor(0,0);r.clear();r.render(op,cam);
  r.setRenderTarget(null);r.clear();r.render(qs,qc);r.clearDepth();r.render(tr,cam);
 }}}
const TRF=`uniform sampler2D tD;uniform vec2 uRes,uNF;float lin(float d){float z=d*2.-1.;return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x));}`;
export function spriteMat(tex){return new T.ShaderMaterial({glslVersion:T.GLSL3,transparent:true,depthWrite:true,depthTest:true,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{...U,tex:V(tex),uBias:V(.35),uA:V(1),uTone:V(0)},vertexShader:'out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`precision highp float;precision highp sampler2D;in vec2 u;out vec4 o;uniform sampler2D tex;uniform float uBias,uA,uGray,uTone;${TRF}
 void main(){vec4 c=texture(tex,u);if(c.a<.02)discard;float d=lin(texture(tD,gl_FragCoord.xy/uRes).r);if(lin(gl_FragCoord.z)-uBias>d)discard;if(c.a<.4)gl_FragDepth=1.;else gl_FragDepth=gl_FragCoord.z;c.rgb*=mix(vec3(1.),vec3(.84,.89,.94),uGray*.8);o=c*uA;}`})}
export function waterMats(){
 const vs=(front)=>`out vec3 p;out float tp;uniform float uClip,uW,uT,uAmp;attribute float top;attribute float gy;out float vg;float wv(vec2 q){return uAmp*.028*(sin(q.x*2.3+uT*2.2)+sin(q.y*2.9+uT*2.7+q.x*1.3)+.7*sin(q.x*5.1-uT*3.3+q.y));}
 void main(){vec3 q=position;${front?'q.z=uClip+.004;tp=top;vg=gy;if(top>.5)q.y=uW+wv(q.xz);':'q.z=mix(-15.,uClip,uv.y);q.y=uW+wv(q.xz);tp=0.;'}p=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`;
 const s=new T.ShaderMaterial({glslVersion:T.GLSL3,transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{...U},vertexShader:vs(false).replace('attribute float top;attribute float gy;out float vg;',''),fragmentShader:`precision highp float;precision highp sampler2D;in vec3 p;out vec4 o;uniform float uT,uFlow,uMud,uW,uGray;uniform vec3 uCam;${TRF}${NOISE}
 void main(){float d=lin(texture(tD,gl_FragCoord.xy/uRes).r),z=lin(gl_FragCoord.z);if(z>d)discard;vec3 v=normalize(p-uCam);float dy=(d-z)*max(.12,-v.y);
 vec3 c=mix(vec3(.46,.78,.78),vec3(.27,.63,.68),smoothstep(.15,1.1,dy));
 float s=ns(vec2(p.x*2.6+ns(p.xz*.8)*1.5,(p.z+uFlow)*.62));float s2=ns(vec2(p.x*4.4+7.,(p.z+uFlow*1.25)*.9+3.));
 c=mix(c,c*.90,step(.62,s2));c=mix(c,vec3(.86,.955,.93),smoothstep(.012,.0,abs(s-.60)-.011)*.85);
 float fo=(.07+.07*ns(vec2(p.x*5.+uT*.8,p.z*5.-uT)))*mix(1.,.22,smoothstep(-.3,-.06,uW));vec3 fm=vec3(.975,.965,.93);
 c=mix(c,mix(vec3(.74,.57,.37),vec3(.80,.66,.46),step(.62,s2)),uMud*.85);
 float a=.88;if(dy<fo){c=fm;a=1.;}else if(dy<fo+.035){c=vec3(.18,.35,.38);a=.75;}
 c*=mix(vec3(1.),vec3(.80,.86,.92),uGray*.8);o=vec4(c,a);}`});
 const f=new T.ShaderMaterial({glslVersion:T.GLSL3,transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{...U},vertexShader:vs(true),fragmentShader:`precision highp float;precision highp sampler2D;in vec3 p;in float tp;in float vg;out vec4 o;uniform float uT,uMud,uW,uAmp,uGray;${TRF}${NOISE}
 float wv(vec2 q){return uAmp*.028*(sin(q.x*2.3+uT*2.2)+sin(q.y*2.9+uT*2.7+q.x*1.3)+.7*sin(q.x*5.1-uT*3.3+q.y));}
 void main(){float d=lin(texture(tD,gl_FragCoord.xy/uRes).r),z=lin(gl_FragCoord.z);if(z>d+.02||p.y<vg)discard;float k=uW+wv(p.xz)-p.y;
 vec3 c=mix(vec3(.30,.66,.71),vec3(.16,.45,.54),smoothstep(.0,2.2,k));float s=ns(vec2(p.x*1.4-uT*.35,p.y*4.));c=mix(c,c*1.10,step(.6,s));c=mix(c,vec3(.55,.42,.28),uMud*.7);float a=.62;
 if(k<.045){c=vec3(.18,.102,.063);a=1.;}else if(k<.115){c=vec3(.95,.97,.93);a=.95;}
 c*=mix(vec3(1.),vec3(.80,.86,.92),uGray*.8);o=vec4(c,a);}`});
 return{s,f}}
