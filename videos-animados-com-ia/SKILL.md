---
name: videos-animados-com-ia
description: Cria vídeos animados narrados do zero, em Shorts e TikTok verticais, do tema ao arquivo pronto para postar. Cobre roteiro com gancho, voz na ElevenLabs, animação 2D ou maquete 3D feita em código, legenda palavra por palavra, efeitos sonoros, capa, título e tags. Use sempre que a pessoa quiser fazer um vídeo com IA, um Short, um TikTok, um canal animado de qualquer nicho, com ou sem mascote, ou pedir para melhorar roteiro, abertura, retenção, som ou capa de um vídeo desses, mesmo sem citar a skill.
---

# Vídeos animados com IA

Este é um método para qualquer nicho e qualquer visual, aprendido num canal brasileiro feito com o Claude: tudo é desenhado em código (sem gerador de imagem), narrado por voz de IA e montado na máquina em que você está rodando, que pode ser a nuvem do Claude. Sai um MP4 vertical de 1080 × 1920, com legenda e som.

Fale em português do Brasil simples, a não ser que a pessoa use outro idioma. Muita gente que chega aqui nunca programou: diga o que vai fazer e o que ela precisa fazer, sem jargão.

## Onde rodar

**Trabalhe na sua própria máquina na nuvem**, a da sessão: ela tem terminal, e tudo aqui funciona nela. Não peça o computador da pessoa, nem para conectar um, nem para ela instalar programas. Se um comando falhar, mostre o erro real e tente outro caminho na nuvem.

- **Arquivos somem quando a máquina é reciclada.** Entregue o que ficou pronto na conversa, na mesma hora. Se existir `/mnt/project-files/`, guarde lá a pasta do vídeo, sem `node_modules`. Se a sessão tiver um repositório da pessoa, pergunte antes de salvar nele.
- **Chat comum:** serve se a execução de código estiver ligada. A rede é mais restrita, então teste cada etapa em vez de supor.
- **Sem nenhum terminal:** faça a parte de roteiro, capa e título, e explique como abrir uma sessão na nuvem (claude.ai/code ou a aba Code do aplicativo, em plano pago).
- **Sessão que já roda no computador da pessoa:** funciona também, mas peça o ok antes de instalar qualquer coisa.

## Começar

1. **Crie a pasta do vídeo**, fora da pasta da skill: `python3 <pasta da skill>/scripts/novo.py teste` (ou com `--motor 3d`). Ela já vem com um vídeo de teste curto, com assunto, visual e apresentador sorteados. Se a pessoa já disse o nicho dela, faça o teste nesse nicho: [teste.md](references/teste.md).
2. **Confira o que falta**, dentro da pasta: `python preparar.py`. Não muda nada, só lista.
3. **Instale.** Na nuvem: `python3 preparar.py --nuvem`, sem perguntar; ele põe Playwright, three, numpy, pillow e, se faltar, o ffmpeg, e usa o Chrome que já existe. No computador da pessoa: mostre a lista, peça o ok e rode `python preparar.py --instalar`; ffmpeg e Node ela instala com o comando que o script mostra.
4. **Prove que funciona** com o exemplo, sem gastar nada: `python tempo.py --mudo`, `python efeitos.py`, `python mixar.py`, `node quadros.js out/folha.jpg 5 0:10:1`. Olhe a imagem.
5. **Voz:** a pessoa usa a conta e a chave dela da ElevenLabs. Na nuvem, a chave vai em um segredo de rede do ambiente (passos em [voz-e-som.md](references/voz-e-som.md)); no computador, na variável de ambiente `ELEVENLABS_API_KEY`. Nunca peça para colar a chave na conversa nem a escreva em arquivo. Sem conta, dá para fazer tudo em rascunho mudo e gravar depois.

No Windows pode ser `py` em vez de `python`; no Mac e no Linux, `python3`.

## Antes do primeiro vídeo

Combine com a pessoa, numa rodada só de perguntas: qual é o nicho, que visual ela quer, se alguém apresenta (mascote, pessoa, objeto ou ninguém), qual voz e onde vai postar. Nada disso tem padrão: **não puxe o canal dela para o estilo do teste, dos exemplos destas referências nem do canal que originou o método.** Sem apresentador é uma escolha tão boa quanto com.

O visual e o apresentador ficam em `web/escolha.js`: são 7 visuais em `web/estilo.js`, com 3 paletas cada, e um boneco montável em `web/boneco.js`. São pontos de partida. Um canal que usa a peça pronta sem mudar fica parecido com outros, então ajuste cores, fonte e formas, ou desenhe do zero. Guarde as decisões em `canal.md`, copie o mesmo `escolha.js` para cada vídeo e leia esse arquivo nos próximos.

## O caminho de um vídeo

Faça nesta ordem. O que é caro (voz, filmagem inteira) só entra depois que o barato foi aprovado.

| Etapa | O que fazer | Ler antes |
|---|---|---|
| 1. Tema | uma ideia que cabe numa frase, com 2 fontes confiáveis | [temas.md](references/temas.md) |
| 2. Roteiro | tabela tempo, fala e imagem; 3 aberturas e escolher uma | [prender-o-publico.md](references/prender-o-publico.md), [formatos.md](references/formatos.md) |
| 3. Julgar o roteiro | dois olhares: erros e interesse | [juizes.md](references/juizes.md) |
| 4. Rascunho mudo | `falas.json`, `seq.json`, `tempo.py --mudo`, cenas em `web/cena.js`, folha de quadros | [motor-2d.md](references/motor-2d.md) ou [motor-3d.md](references/motor-3d.md) |
| 5. Voz | `voz.py` mostra o custo; com o ok, `voz.py --gravar`; depois `tempo.py` | [voz-e-som.md](references/voz-e-som.md) |
| 6. Som | `som.json`, `mixar.py` | [voz-e-som.md](references/voz-e-som.md) |
| 7. Conferir | folha de quadros com o tempo real, lista de defeitos de imagem | [imagem.md](references/imagem.md) |
| 8. Filmar | `node filmar.js out/video.mp4`, `python saltos.py out/video.mp4` | |
| 9. Julgar o vídeo | os mesmos dois olhares, consertar, filmar de novo | [juizes.md](references/juizes.md) |
| 10. Entregar | `video.mp4`, `capa.jpg` (`node quadros.js out/capa.jpg capa`) e `postagem.md` | [capa-titulo-tags.md](references/capa-titulo-tags.md) |

Quem posta é a pessoa. Depois de no ar, espere 36 horas e use [resultados.md](references/resultados.md).

## O que mais importa

Se só der para lembrar de cinco coisas:

1. **A imagem estranha já está acontecendo no primeiro quadro**, e uma frase explica a ideia a quem nunca ouviu falar do assunto.
2. **Cada frase tem a sua imagem.** Se a fala muda e a tela não, a pessoa sai.
3. **Nada de nome, ano ou aula nos primeiros 15 segundos.**
4. **Acabou o clímax, acabou o vídeo.**
5. **Fato errado não vai ao ar**, nem por causa de uma piada boa.

## Honestidade sobre os números

As referências separam **medido** (número real de um canal pequeno), **preferência** (o que o dono do canal aprovou ou recusou) e **hipótese** (ainda sem prova). Passe isso adiante do mesmo jeito. Nada aqui garante visualização, e nota alta de juiz não previu views no nosso canal. Não prometa crescimento nem dinheiro.

## Se algo falhar

- **`ERRO NA CENA`**: erro de JavaScript em `web/cena.js`; a linha está na mensagem. Tela em branco costuma ser duas funções com o mesmo nome, porque os arquivos dividem o mesmo espaço.
- **Rosa-choque na imagem**: buraco no cenário. Aumente o fundo.
- **`PALAVRA a1 xyz`**: `wd()` não achou a palavra naquela fala. Confira a grafia em `falas.json`.
- **Chromium não baixou**: com Chrome ou Edge instalado, o estúdio usa ele. A variável `CHROMIUM` aponta para outro caminho.
- **ElevenLabs respondeu 401**: chave errada ou ausente. 402 ou 429: créditos ou limite do plano.
