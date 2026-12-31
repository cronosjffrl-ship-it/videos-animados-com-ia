# Motor 2D

Cada quadro é uma função do tempo, desenhada em Canvas: `renderAt(t)`. Nada depende do quadro anterior, então dá para conferir qualquer instante e filmar em paralelo. A tela tem 1080 × 1920.

## Arquivos de `web/`
| Arquivo | Para quê | Mexer? |
|---|---|---|
| `cena.js` | as cenas, a capa e a lista de cortes | sempre |
| `personagem.js` | cores e emblema do apresentador | uma vez |
| `boneco.js` | apresentador articulado e passarinho | pouco |
| `figurantes.js` | outros personagens, `cid()` | pouco |
| `lib.js`, `base.js` | desenho, tempo, câmera | não |
| `motor.js` | legenda e acabamento | não |
| `cues.js` | tempos, escrito por `tempo.py` | nunca |

## Uma cena
```js
X.a2=(c,t,u)=>{ cam(c,540,960,1.0+.03*u,()=>{ sala(c,t); copo(c,540,1330,1.75,t); }) };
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

## Apresentador: `CR.capi(c,{...})`
Pés em y=300, cabeça em y=-340. Opções: `look` e `lookY` (-1 a 1), `head` (giro), `eye` (boa, choc, rindo, curioso, fecha), `mouth` (boa, choc, rindo, curioso, o, reto ou número), `blink`, `aL`/`aR` [ombro, cotovelo] em radianos, `pose` (stand, sit), `step`+`stride` (andar), `wet`, `bird` (0 ou 1), `front` (braços na frente do rosto), `holdR`/`holdL` (função que desenha o objeto na mão).
- `CR.armTo(1,x,y)` devolve o ângulo para a mão direita alcançar um ponto; `-1` é a esquerda.
- `mouth:talk('C',t)` mexe a boca com a voz. `blink:auto(t)` pisca sozinho.
- Vire o rosto com `look`. Espelhar o corpo inverte o emblema.

## Figurantes: `cid(c,x,y,escala,{...})`
Origem no chão, entre os pés. `fur top pants skirt hair` (tufo, grisalho, coque, franja, boina, touca, festa, torto), `hc` (cor do cabelo), `kid:1`, `jaleco`, `avental`, `glasses`, `eye` (aberto, feliz, choc, triste, bravo, sono, fecha), `mouth` (boa, sorriso, triste, o, reto), `aL`/`aR` [x, y] da mão, `step`+`stride`, `pose` (sit, busto).

## Legenda
`window.LEGENDA={y:1590,tam:112,cor:'#F4F2EA',ativa:'#F2C95A',grandes:['g1']}`; `grandes` são falas de uma palavra em letra enorme. Número dito por extenso vira algarismo com `"numeros"` em `seq.json`.

## Comandos
`tempo.py --mudo`, `quadros.js`, `mixar.py`, `filmar.js`. Mudou `falas.json` ou `seq.json`: rode `tempo.py` de novo. No nosso teste, sem placa de vídeo, 10 s de vídeo filmaram em 26 s com 3 processos (`node filmar.js out/video.mp4 3`).
