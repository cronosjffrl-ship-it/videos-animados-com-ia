// ---------- VISUAIS. O teste sorteia um; no canal, escolha um, mude à vontade ou crie o seu ----------
// tinta: contorno e texto | linha: espessura do contorno (0 = sem) | cores: destaque | padrao: desenho do fundo
// vazio: formas quase só de contorno | brilho, pixel, reticula: acabamento da tela inteira | tremor, grao: jeito de feito à mão
window.ESTILOS={
 papel:{fonte:'fredoka',linha:0,sombra:1,grao:.10,padrao:'colinas',tintas:[['#F6E7CF','#EFCFA6','#3B2F3A',['#E4572E','#2E86AB','#F3A712','#5B8E5A']],['#D9EAF2','#A9CFE0','#23395B',['#F25F5C','#FFE066','#247BA0','#70C1B3']],['#F9DDE2','#F0B7C3','#4A2545',['#7D4E9E','#E8505B','#14B1AB','#F9D56E']]],leg:{cor:'#FFFFFF',borda:'#3B2F3A'}},
 neon:{fonte:'archivo-black',linha:1,contorno:'cor',vazio:.24,brilho:1,padrao:'horizonte',tintas:[['#0B0820','#1B1145','#F4F0FF',['#FF2E88','#19E3FF','#FFE94A','#8CFF5B']],['#04151F','#07304A','#EAFBFF',['#00F5D4','#F15BB5','#FEE440','#9B5DE5']],['#160A0A','#3A1020','#FFF1E8',['#FF6B35','#FFD23F','#3BCEAC','#EE4266']]],leg:{cor:'#FFFFFF',borda:'#05030F'}},
 pixel:{fonte:'press-start-2p',linha:1.6,pixel:9,padrao:'blocos',tintas:[['#5C94FC','#3E6FD8','#101018',['#F83800','#FCBC3C','#00A844','#F8F8F8']],['#1D2B53','#29366F','#0A0A14',['#FF004D','#FFEC27','#00E436','#FFF1E8']],['#9BBC0F','#8BAC0F','#0F380F',['#E8F5B0','#306230','#4E7A1E','#C8E05A']]],leg:{cor:'#FFFFFF',borda:'#101018',tam:62}},
 giz:{fonte:'patrick-hand',linha:1.1,vazio:.45,tremor:1,grao:.2,padrao:'rabiscos',tintas:[['#26443A','#20392F','#F3F1E4',['#FFD166','#F78DA7','#8ED1FC','#B5E48C']],['#2B2D33','#232429','#F3F1E4',['#8ED1FC','#FFD166','#FF9F80','#B5E48C']],['#23345C','#1C2A4C','#F3F1E4',['#FFD166','#9BE7C4','#FFB3C6','#BDB2FF']]],leg:{cor:'#F3F1E4',borda:'#14201B',tam:128}},
 pop:{fonte:'anton',linha:1.7,reticula:1,padrao:'raios',tintas:[['#FFD400','#FF9F00','#111111',['#E3170A','#0077FF','#FFFFFF','#00E08A']],['#FF5FA2','#FF87BC','#111111',['#FFE600','#00C2D1','#FFFFFF','#3D2BFF']],['#19C3E6','#6FDDF2','#111111',['#FF3B30','#FFE600','#FFFFFF','#7A2BF5']]],leg:{cor:'#FFFFFF',borda:'#111111',tam:128}},
 minimal:{fonte:'archivo-black',linha:0,padrao:'circulo',tintas:[['#F5F5F2','#E6E6DF','#1A1A1A',['#FF4B3E','#1A1A1A','#3D5AFE','#FFB400']],['#111418','#1E242B','#F5F5F2',['#C6FF3D','#F5F5F2','#5AB2FF','#FF7A59']],['#ECE4F7','#DCCDF0','#2A1A4A',['#6C2BD9','#FF6F91','#2A1A4A','#00A896']]],leg:{cor:'tinta',borda:'fundo'}},
 planta:{fonte:'space-mono',linha:.7,vazio:.2,padrao:'grade',tintas:[['#0F4C81','#0C3F6C','#EAF4FF',['#FFD166','#EAF4FF','#8BE0FF','#FF9E80']],['#F2EFE6','#E4DFCF','#1F3A5F',['#C8452E','#1F3A5F','#2E8B74','#D99A1C']],['#1E2A2F','#26353B','#D9F2E6',['#7CFFB2','#FFD166','#6EC6FF','#FF8A80']]],leg:{cor:'#FFFFFF',borda:'#10243A',tam:92}}
};
// luminosidade de uma cor, de 0 a 255
window.LUZ=h=>parseInt(h.slice(1,3),16)*.3+parseInt(h.slice(3,5),16)*.59+parseInt(h.slice(5,7),16)*.11;
window.ES=(()=>{const e=window.ESCOLHA||{},n=e.visual||'papel',s=ESTILOS[n],[fundo,fundo2,tinta,cores]=s.tintas[(e.tinta||0)%s.tintas.length];const v=x=>x==='tinta'?tinta:x==='fundo'?fundo:x;
 const cor=v(s.leg.cor),borda=v(s.leg.borda),dif=(a,b)=>Math.abs(LUZ(a)-LUZ(b)),viva=h=>{const q=[1,3,5].map(i=>parseInt(h.substr(i,2),16));return Math.max(...q)-Math.min(...q)>60};
 // palavra falada na hora: a cor viva que mais se destaca da borda da legenda
 const ativa=[...cores].filter(viva).sort((a,b)=>dif(b,borda)-dif(a,borda))[0]||cores[0];
 return{...s,nome:n,fundo,fundo2,tinta,cores,leg:{ativa,...s.leg,cor,borda},...(e.ajuste||{})}})();
{const f=new FontFace('Tela',`url(${ES.fonte}.woff2)`);document.fonts.add(f);window.FONTE=f.load()}
