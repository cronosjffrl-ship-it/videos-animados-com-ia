# Vídeos animados com IA

Skill gratuita para o Claude criar vídeos animados narrados, do tema ao MP4 pronto para postar. É o método que usamos para fazer os vídeos do canal **Capivara Animada**.

![Quadros de testes sorteados, cada um com um assunto e um visual](exemplo.jpg)

## O que vem

- O método: tema, roteiro, abertura, retenção, voz, som, capa, título e tags, com o que foi medido separado do que ainda é palpite.
- Um motor de animação 2D e um de maquete 3D.
- Um vídeo de teste diferente a cada vez: 12 assuntos, 7 visuais com 3 paletas e 6 apresentadores, ou nenhum. Diga o seu nicho e o teste sai nele.
- Peças para criar o seu próprio visual, com ou sem mascote.
- Ferramentas para legenda palavra por palavra, efeitos sonoros, mixagem e conferência.

## O que você precisa

- Uma sessão do Claude na nuvem: [claude.ai/code](https://claude.ai/code) ou a aba Code do aplicativo, inclusive no celular. Pede um plano pago do Claude. **Não precisa de computador:** o Claude instala e filma na máquina dele.
- Conta na [ElevenLabs](https://elevenlabs.io) para a voz, com a sua chave. A skill explica onde guardar. É paga à parte. Sem ela, dá para montar tudo em rascunho mudo.

## Como instalar

**Na nuvem, sem computador.** Abra uma sessão nova e mande:

> Instale na sua máquina na nuvem a skill de https://github.com/cronosjffrl-ship-it/videos-animados-com-ia e rode o vídeo de teste. Meu nicho é ... (opcional).

O Claude baixa com `git clone` e roda `bash instalar.sh`. Com `bash instalar.sh --todas` entram também 20 skills de vídeo de outros autores, o Frontend Design e as Superpowers, cada uma baixada do repositório original.

A máquina da nuvem é temporária. Para a skill ficar em todas as conversas, envie o [zip](videos-animados-com-ia.zip) em [claude.ai/customize/skills](https://claude.ai/customize/skills/yours). Baixe os vídeos assim que ficarem prontos.

**No seu computador, se preferir.** Extraia o zip em `~/.claude/skills/` (no Windows, `C:\Users\SEU-USUARIO\.claude\skills\`). Precisa de Python 3.9, Node 18 e ffmpeg, ou mais novos.

Depois é só pedir: **"quero fazer um vídeo animado sobre..."**

Testado em Linux, na nuvem do Claude Code. Windows e Mac ainda não foram testados: se der erro, abra uma issue.

## Licença

Use, mude e compartilhe de graça, inclusive em vídeos monetizados. O nome e o mascote do canal não estão incluídos. Detalhes em [LICENCAS.md](videos-animados-com-ia/LICENCAS.md).
