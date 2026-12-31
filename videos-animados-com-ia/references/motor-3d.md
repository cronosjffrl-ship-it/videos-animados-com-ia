# Motor 3D

Maquete com traço de nanquim, com o apresentador em 2D dentro dela, se houver (`heroi` é opcional). Bom para construção, cozinha e tudo que quebra. Dá mais trabalho que o 2D: comece pelo 2D se for o primeiro vídeo. Roda sem placa de vídeo.

O 3D é uma camada: `tres(c, estado)` desenha a maquete na tela, e por cima vale tudo do [motor 2D](motor-2d.md), inclusive legenda, texto e câmera. As ferramentas são as mesmas.

- `web/engine.js`: renderizador. Não mexer.
- `web/mundo3d.js`: cenário e peças. Troque o que está entre os comentários EXEMPLO, aqui e dentro de `desenha`.
- `web/cena.js`: cenas; cada uma devolve o estado das peças naquele instante.

## Peças
`add(op, box(largura,altura,fundo,mat('#D29A55','wood')), x,y,z)`, também `cyl(raio1,raio2,altura,mat)`. Tipos de material: `wood stone flat leaf trunk ground cut`. Chão em y=0, 1 unidade = 1 metro. Tudo que muda na história entra no estado e é aplicado em `desenha(S)`.

Para entortar uma peça: `mat(cor,'wood',{def:1})`, geometria dividida em 40 partes e `S.entorta`.

Para prender um desenho 2D numa peça: `const [x,y]=M3.tela(px,py,pz)`.

## Câmera
`cam:{x,y,d,giro,alto}`: alvo, distância e ângulos. Num vídeo vertical, 11 a 14 unidades de distância mostram só 3 a 4 de largura: enquadre uma coisa por vez. Devagar durante a fala, rápida no desastre.

## Volta no tempo
Como cada cena é função do tempo, rebobinar é chamar a mesma cena com o tempo ao contrário: `X.erro(c, fim-(t-inicio)*3, ...)`. Mude o visual de cada volta.

## Antes de filmar
`node piscada.js`: só siga com 0 instantes. Se acusar, duas faces estão no mesmo plano; afaste uma 0,02 ou mude a espessura. Folha pequena não mostra esse defeito.
