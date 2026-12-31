# O vídeo de teste

Serve para provar que a máquina funciona, em uns 10 segundos e sem gastar nada. `novo.py` sorteia assunto, visual e apresentador, e em 4 de cada 10 sorteios não há apresentador. Assim cada pessoa recebe um teste diferente. **Não é modelo de roteiro nem de estilo:** o canal é da pessoa.

## Qual assunto usar
1. A pessoa já disse o nicho (na mensagem, no contexto do projeto ou no `canal.md`): use esse nicho.
   - Existe pronto? `novo.py teste --nicho "culinária"`. A lista sai com `novo.py --lista`.
   - Não existe: o comando avisa e não cria nada. Escreva um `tema.json` e rode `novo.py teste --tema tema.json`.
2. Não disse: `novo.py teste`, sem perguntar nada. Fica sorteado.

Se a pessoa já tem visual ou mascote, passe `--visual` e `--quem`. Se disse que não quer mascote, `--quem ninguem`.

## `tema.json`
Um fato curto e verdadeiro do nicho, conferido em fonte confiável, em 3 falas: `a1` abre, `b1` revela, `c1` fecha com graça ou consequência.
```json
{"nicho":"maquiagem","formato":"revela","capa":"NÃO É SÓ TINTA","vira":"b1:cera",
 "falas":[["a1","Batom não é só tinta."],["b1","A maior parte é óleo e cera."],["c1","A cor é só um pouquinho da receita."]],
 "numeros":[],
 "dados":{"antes":"batom","nomeAntes":"TINTA?","depois":"vela","nomeDepois":"CERA!"},
 "fonte":"link da fonte que você conferiu"}
```
- `revela`: uma coisa que na verdade é outra. `dados`: `antes`, `nomeAntes`, `depois`, `nomeDepois`. `vira` é a palavra em que a troca acontece.
- `compara`: duas quantidades. `dados`: `itens` com `nome`, `valor`, `texto` (opcional), `icone` e `em` (a palavra em que cada barra sobe); `final`.
- `conta`: um número que cresce. `dados`: `de`, `ate`, `antesDoNumero`, `icone`, `final`; `vira` é a palavra do número.
- `linha`: três datas. `dados`: `pontos` com `nome`, `data`, `icone`, `y` de 0 a 1, `em`; e `faixa`, com os dois intervalos.
- `numeros` troca o que foi dito por extenso pelo algarismo: `["b1","cinquenta e duas","52"]`. Depois da troca, as referências usam o algarismo (`b1:52`).

## Objetos
Prontos em `web/icones.js`: venus, sol, grao, cereja, moeda, branca, preta, gol, bola, morango, semente, chave, chip, bolo, gato, tenis, megafone, relogio, piramide, rainha, foguete, tela, luzes. Faltou um? Desenhe no fim de `web/icones.js` da pasta do teste, centrado em (0,0) e com uns 300 de tamanho; objeto que não existe aparece como "?". Este é o do exemplo acima; `rr(x,y,l,a,raio)` é retângulo, `px('...')` é caminho SVG e `fs(c,forma,cor,contorno)` pinta:
```js
ICONE.batom=(c,t)=>{fs(c,rr(-54,10,108,140,12),'#23202B',8);fs(c,rr(-42,-40,84,56,6),'#F5B700',6);fs(c,px('M-34,-40 V-120 Q20,-160 34,-110 V-40Z'),'#D62839',8)};
ICONE.vela=(c,t)=>{fs(c,rr(-46,-40,92,190,10),'#FFF3D6',8);fs(c,px('M0,-150 Q38,-90 0,-56 Q-38,-90 0,-150Z'),'#FF9F1C',6)};
```

## Depois do teste
Mostre o vídeo e pergunte, numa rodada só: qual é o nicho, se quer apresentador (e qual) ou nenhum, e qual visual. Dá para mostrar opções rápido: rode `novo.py` com três visuais e tire um quadro de cada, sem filmar.
