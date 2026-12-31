// ---------- O cenário em 3D. Troque as peças da parte EXEMPLO; mantenha o resto ----------
// Unidades: 1 = 1 metro. Chão em y=0, terreno cortado na frente em z=ZF.
import {T,U,W,H,mat,makeRenderer,spriteMat} from './engine.js';
const {sin,cos,PI}=Math,CS=.0029; // CS: metros por unidade de desenho do apresentador
const R=makeRenderer(1),op=new T.Scene(),tr=new T.Scene(),cam=new T.PerspectiveCamera(30,W/H,.3,120);
// peças: mat(cor,tipo) com tipo wood, stone, flat, leaf, trunk, ground, cut
const box=(w,h,d,m,nx=1)=>new T.Mesh(new T.BoxGeometry(w,h,d,nx),m),cyl=(a,b,h,m,n=24)=>new T.Mesh(new T.CylinderGeometry(a,b,h,n),m),add=(p,m,x=0,y=0,z=0)=>{m.position.set(x,y,z);p.add(m);return m};
const ZF=1.5;
add(op,box(16,.02,9,mat('#8FBF85','ground',{edge:.5})),0,-.01,ZF-4.5);
{const g=new T.PlaneGeometry(16,4),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,1,2-p.getY(i));const m=add(op,new T.Mesh(g,mat('#A8703F','cut',{edge:.5})),0,-2,ZF+.02);m.userData.noShadow=1}
for(const[x,z,s]of[[-2.6,-2.6,.7],[2.7,-3.2,.9],[.6,-4.4,.6]]){add(op,cyl(.09,.13,1.5,mat('#8A5230','trunk')),x,.75,z);add(op,new T.Mesh(new T.IcosahedronGeometry(s,2),mat('#6FAE73','leaf')),x,1.5+s*.6,z)}
// ----- EXEMPLO: a tábua que entorta deitada e aguenta de pé -----
for(const x of[-1.25,1.25])add(op,box(.42,.7,.7,mat('#BFB4A4','stone')),x,.35,0);
const deitada=add(op,box(3,.07,.42,mat('#D29A55','wood',{def:1}),40),0,.735,0),emPe=add(op,box(3,.42,.07,mat('#D29A55','wood')),0,.91,0);
// ----- fim do EXEMPLO -----
// apresentador: desenho 2D dentro do 3D, sempre virado para a câmera
const cc=document.createElement('canvas');cc.width=1100;cc.height=1100;const cx=cc.getContext('2d'),tex=new T.CanvasTexture(cc);tex.premultiplyAlpha=true;tex.colorSpace=T.NoColorSpace;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;
const plano=()=>new T.PlaneGeometry(1100*CS,1100*CS).translate(0,(300-(-250+300))*CS,0); // a tela vai de y=-500 a 600; os pés ficam em y=300
const heroi=new T.Mesh(plano(),spriteMat(tex));tr.add(heroi);
const sombra=new T.Mesh(plano(),new T.ShaderMaterial({glslVersion:T.GLSL3,side:T.DoubleSide,vertexShader:'out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision highp float;in vec2 u;out vec4 o;uniform sampler2D tex;void main(){if(texture(tex,u).a<.5)discard;o=vec4(1.);}',uniforms:{tex:{value:tex}}}));
const v=new T.Vector3();
window.M3={canvas:R.r.domElement,
 // onde um ponto do 3D cai na tela, para prender desenho 2D em cima dele
 tela(x,y,z){v.set(x,y,z).project(cam);return[(v.x*.5+.5)*W,(.5-v.y*.5)*H]},
 desenha(S){U.uT.value=S.t;U.uBoil.value=Math.floor(S.t*6)%64;U.uW.value=-9;U.uClip.value=ZF;U.uSky.value.set(S.ceu||'#F3EBDD');
  const C=S.cam,a=C.giro||0,b=C.alto||0;cam.position.set(C.x+C.d*sin(a)*cos(b),C.y+C.d*sin(b),C.d*cos(a)*cos(b));cam.up.set(0,1,0);cam.lookAt(C.x,C.y,0);cam.setViewOffset(W,H,0,150,W,H);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  // EXEMPLO: estado das peças
  U.uSag.value=S.entorta||0;U.uSagH.value=1.25;deitada.visible=!S.emPe;emPe.visible=!!S.emPe;
  const c=S.heroi;heroi.visible=!!c;op.userData.shadowSprites=c?[sombra]:[];
  if(c){cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,1100,1100);cx.setTransform(1,0,0,1,550,500);CR.boneco(cx,{t:S.t,...c.pose});tex.needsUpdate=true;for(const m of[heroi,sombra]){m.position.set(c.x,c.y,c.z||0);m.rotation.set(0,a,0);m.scale.setScalar(c.s||1);m.updateMatrixWorld(true)}heroi.material.uniforms.uBias.value=c.frente??.3}
  U.uNF.value.set(cam.near,cam.far);R.render(op,tr,cam)}};
