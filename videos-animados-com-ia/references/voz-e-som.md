# Voz e som

## Voz
- Ouça vozes na Voice Library da ElevenLabs e escolha uma só para o canal. Copie o ID para `config.json`. Procure uma que segure ironia e soe natural no seu idioma.
- O modelo `eleven_v4` aceita emoção entre colchetes: `[deadpan]`, `[sighs]`, `[whispers]`. Reticências fazem pausa. As marcações não aparecem na legenda, mas contam no custo.
- **Custo medido:** cerca de 0,44 crédito por letra. Um Short de 30 s gasta uns 200 a 300 créditos. Confira o preço e o uso comercial permitido no plano da pessoa, porque isso muda.
- Grave só depois do roteiro aprovado, uma vez por fala. `voz.py` sem `--gravar` mostra o custo; peça o ok antes de gastar.
- O sentido não pode depender de uma vírgula. "Você, não: mastiga!" virou "você não mastiga" quando a pausa foi cortada.
- `transcrever.py` confere de graça, na própria máquina, se alguma palavra foi comida.

### Chave na nuvem do Claude
A sessão na nuvem só fala com a ElevenLabs depois que a pessoa libera, uma vez:
1. Em claude.ai/code, no navegador, abrir o ambiente para editar (a engrenagem ao lado do nome dele) e entrar em **Network secrets** > **Add secret**.
2. Em **Allowed websites**, `api.elevenlabs.io`. Em **Custom headers**, nome `xi-api-key`, prefixo vazio e a chave como valor.
3. Abrir uma conversa nova nesse ambiente.

A chave não aparece na sessão: a rede coloca sozinha. Para o `voz.py` aceitar, rode com um valor qualquer: `ELEVENLABS_API_KEY=segredo-da-rede python3 voz.py`. No chat comum isso não existe: fique no rascunho mudo.

## Ritmo
`tempo.py` corta as pausas internas acima de 0,12 s e acelera 1,15 vez. Para manter a pausa antes de uma piada, use `"pausas": {"a1": 0.4}` em `seq.json`. O segundo número de cada fala em `seq` é o silêncio antes dela.

## Efeitos e música
- `efeitos.py` cria pop, vup, batida, toc, tec, plim, risco, bolha e splash por matemática, de graça. Com `--elevenlabs` gera qualquer outro na conta da pessoa.
- Um efeito para cada coisa que se mexe. Ponha a pancada logo depois da palavra: em cima dela, "mudou" virou "rodou".
- Música instrumental calma, com licença que permita uso comercial, em `"musica"`. Ela some no desastre ou na piada (`pausas_musica`) e volta depois.
- Meça os picos, não só a média: música uns 20 dB abaixo da voz, efeitos uns 5 dB abaixo. Uma música nossa parecia certa na média e estava estourada. Final a -14 LUFS, que `mixar.py` já faz.
- Você não ouve o resultado. Peça à pessoa que ouça com fone antes de postar.
