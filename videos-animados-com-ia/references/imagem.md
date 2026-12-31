# Imagem

## Estilo
Escolha com a pessoa, pensando no nicho e em quem assiste, e mantenha o mesmo em todos os vídeos. Os visuais prontos em `web/estilo.js`: **papel** (recorte, macio), **neon** (escuro, com brilho), **pixel** (jogo antigo), **giz** (quadro de aula), **pop** (quadrinho, cores fortes), **minimal** (chapado, muito espaço), **planta** (desenho técnico). Cada um tem 3 paletas (`tinta` 0, 1 ou 2) e aceita mudança: `ajuste:{linha:1.5,cores:[...]}` em `escolha.js`. Para um visual novo, copie um e mude os campos.

- Troque mais do que a cor: contorno, textura, fundo e fonte juntos é que fazem um canal ser reconhecido.
- Evite a cara de pacote pronto: cartão só com número e texto, ícone parado no meio, tudo centralizado.
- Fonte nova: um arquivo `.woff2` de licença livre em `web/`, com o nome dela no campo `fonte`.

## Quem apresenta
Pode ser ninguém. Vídeo de objeto, mapa, comida ou número funciona só com voz e imagem. Se houver apresentador, use sempre o mesmo e deixe os figurantes no mesmo traço. Não desenhe personagem protegido por direito autoral nem use imagem de filme.

## Conferir antes de filmar tudo
- Mão encosta no que segura. Corda e linha presas nas duas pontas. Pés no chão.
- Braço que entra em cena continua até a borda do quadro. Ninguém cortado ao meio.
- Mesma roupa e pose no plano aberto e no close.
- Nada aparece do nada, atravessa o chão ou some no corte. Personagem anda, não desliza.
- Número na tela igual ao falado. Selo de erro só quando a fala diz o erro.
- Texto inteiro na tela, a 60 px das laterais, fora do rosto e da legenda. Nada importante embaixo da legenda.
- Cheiro e fumaça transparentes. Opacos, parecem outra coisa.
- Nunca pisque a tela inteira mais de 3 vezes por segundo: pode provocar crise em quem tem epilepsia.
- Em 3D, `node piscada.js` com 0 instantes: peças que se cruzam precisam de espessuras diferentes, no mínimo 0,02.

## Como olhar
- Folha de quadros a cada 0,5 s para o conjunto; a cada 0,15 s em volta de cada corte.
- Um quadro em tamanho cheio por cena: `node quadros.js out/q.jpg 1 3.2`.
- `python saltos.py out/video.mp4` acha quadro solto e salto fora dos cortes.

## Gastar menos
Teste com poucos quadros, filme inteiro só no fim. Reaproveite cenários entre vídeos, mudando a história e a piada.
