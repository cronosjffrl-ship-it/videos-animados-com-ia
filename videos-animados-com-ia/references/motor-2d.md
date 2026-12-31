# Motor 2D

Cada quadro é uma função do tempo, desenhada em Canvas: `renderAt(t)`. Nada depende do quadro anterior, então dá para conferir qualquer instante e filmar em paralelo. A tela tem 1080 × 1920.

## Arquivos de `web/`
| Arquivo | Para quê | Mexer? |
|---|---|---|
| `cena.js` | as cenas, a capa e a lista de cortes | sempre |
| `escolha.js` | visual, paleta, quem apresenta e o tema do teste | uma vez |
| `estilo.js` | os visuais prontos | para criar o seu |
| `boneco.js` | apresentador montável e figurantes | pouco |
| `icones.js` | objetos prontos e `fundo(c,t)` | acrescentar os seus |
| `lib.js`, `base.js` | desenho, tempo, câmera | não |
| `motor.js` | legenda e acabamento | não |
| `cues.js` | tempos, escrito por `tempo.py` | nunca |

## Uma cena
```js
X.a2=(c,t,u)=>{ cam(c,540,960,1.0+.03*u,()=>{ fundo(c,t); icone(c,'grao',540,800,2,t); }) };
const SHOTS=[[0,X.a1],[la('a2')-.12,X.a2]];
```
`c` é o contexto, `t` o tempo do vídeo, `u` o tempo desde o corte. Sempre declare `SHOTS` e `X.capa`. Prenda tudo à fala, nunca a um número solto: assim a cena continua certa quando a voz de verdade chega.

- `la('a1')`, `lb('a1')`: início e fim da fala. `wd('a1','suando',0)`: instante da palavra.
- `k(t,a,b,E.io)`: vai de 0 a 1 entre `a` e `b`. Curvas: `E.lin E.sio E.io E.o E.i E.back E.el`. `kf(t,[[t0,v0],[t1,v1]])`: vários pontos.
- `lerp clamp inv rng(semente)`: não use `Math.random`, porque o desenho muda a cada quadro.
- `cam(c,cx,cy,zoom,fn,giro)`: câmera. `shake(t,inicio,duração,força)`: tremor.
- `T(c,x,y,giro,escala,fn)`: desenha em outro lugar.
- `fs(c,forma,cor,contorno)`: preenche e contorna. Formas: `rr(x,y,w,h,r) circ ell cap blob poly P2('M...')`. `ln(c,pontos,largura,cor)`, `sd(c,'M...',largura,cor)`, `inn(c,forma,fn)`: recorte.
- `txt(c,'TEXTO',x,y,tamanho,cor,'center',{out:30})`, `vgrad`, `box`, `estrelas`.

Os arquivos dividem o mesmo espaço de nomes. Não crie função com nome já usado (`k`, `T`, `E`, `W`, `H`, `A`, `box`, `cam`...).

`web/cena.js` vem com o vídeo de teste. Para um vídeo de verdade, apague tudo e escreva as suas cenas, com cenários próprios: os quatro formatos do teste repetidos cansam.

## Cores do visual
`ES.fundo ES.fundo2 ES.tinta ES.cores[0..3]`. Use essas cores nas suas cenas e a mudança de visual vale para tudo. `OUT` é a cor do contorno. `fs` e `tubo` já obedecem ao visual: sem contorno no papel, só contorno no neon.

## Apresentador: `apresenta(c,x,y,escala,t,{...})`
(x,y) é o chão entre os pés. Pisca, respira e mexe a boca com a voz sozinho. **Se `quem` for `null` em `escolha.js`, não desenha nada**, e a mesma cena serve sem mascote. Formas: gato, robo, coruja, monstro, pessoa, vaso. Para fixar o desenho, ponha o objeto inteiro em `quem`; para criar outro, acrescente uma forma em `cabeca` e `corpo`.

Opções: `look` e `lookY` (-1 a 1), `head` (giro), `eye` (boa, choc, rindo, curioso, bravo, triste, fecha), `mouth` (boa, choc, rindo, triste, o, reto ou número), `aL`/`aR` [ombro, cotovelo] em radianos, `pose:'sit'`, `step`+`stride` (andar), `front` (braços na frente do rosto), `holdR`/`holdL` (função que desenha o objeto na mão). `CR.armTo(1,x,y)` devolve o ângulo para a mão direita alcançar um ponto, com os pés em y=300; `-1` é a esquerda.

## Figurantes: `figurante(c,x,y,escala,semente,{...})`
Uma pessoa diferente por semente, com as mesmas opções. `{forma:'robo'}` troca a forma.

## Legenda
As cores vêm do visual. Para mudar: `window.LEGENDA={y:1590,tam:112,cor:'#FFFFFF',ativa:'#FFD400',grandes:['g1']}`; `grandes` são falas de uma palavra em letra enorme. Número dito por extenso vira algarismo com `"numeros"` em `seq.json`.

## Comandos
`tempo.py --mudo`, `quadros.js`, `mixar.py`, `filmar.js`. Mudou `falas.json` ou `seq.json`: rode `tempo.py` de novo. No nosso teste, sem placa de vídeo, 10 s de vídeo filmaram em 26 s com 3 processos (`node filmar.js out/video.mp4 3`).
