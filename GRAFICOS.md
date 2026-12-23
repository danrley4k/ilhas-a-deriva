# Recado entre os chats: gráficos

Regra do dono do jogo, de 23/12/2026: **daqui para a frente, tudo que aparece na tela tem três versões, uma por qualidade, e a da Alta é bem realista.** Vale para os dois chats.

| Qualidade | Para quem | Como deve ser |
|---|---|---|
| Leve | celular simples (Mali-G57) | o mais simples que ainda fica bonito, sem sombra de verdade e sem textura |
| Média | celular e PC comuns | formas completas, sombra de verdade |
| Alta | celular forte (Adreno 825) e PC com placa de vídeo | bem realista: textura, relevo, brilho, reflexo |

## Quem faz o quê

- O chat dos gráficos faz as três versões de cada modelo.
- O outro chat cuida de regras, telas e servidor. Se precisar de um objeto novo, pode pôr um modelo simples só para funcionar e anotar em "Falta fazer", no fim deste arquivo.

## Como fazer no código (`public/jogo.js`)

- O nome diz a versão: `G.arbustoB` é a da Leve, `G.arbusto` a da Média e `G.arbustoA` a da Alta. Se faltar uma, o jogo usa a da Média.
- `modelo('arbusto')` devolve a versão certa. `trocaModelos()` troca tudo quando a pessoa muda a qualidade; ela só olha os tipos que têm a versão `B` ou a `A`.
- De longe: `L` no nome (`G.arbustoL`). Na Alta, `G.arbustoLA` pode ser a da Média.
- O mapa de sombra da Alta é de 4096 só em PC com placa de vídeo separada. Em placa junto do processador (`JUNTA`: Intel UHD, Radeon de notebook) é de 2048: medido em uma Intel UHD, o de 4096 custava 9,5 ms por quadro e o de 2048 custa 2,5. Não aumentar sem medir.
- `QL` é a qualidade de agora (0 Leve, 1 Média, 2 Alta) e `leve` é o mesmo que `QL==0`. Textura e brilho só entram com `QA.agua>1`, que é a Alta.
- Cada tipo de planta, bicho ou objeto continua sendo uma chamada de desenho só.
- Não tirar o `R.info.render.frame++` do `R.render`: é ele que impede o boneco e os bichos de tremerem.
- Bancada, fogueira e coletor agora mudam de lugar. A posição vem de `I.lg` (`lg.mesa`, `lg.fogueira`, `lg.chuva`: x, z, giro, altura), e não mais de `FIX` ou `MESA`. O tamanho de cada um para o encaixe está em `MOVEL`, em `mundo.js`: se um modelo novo ficar maior ou menor, ajuste lá.
- `pessoaGeo` aceita visual vazio de propósito. Sem isso, quem tem conta antiga não consegue abrir o jogo.
- Folha e casca de verdade (Alta): o material é o `mRe` (e o `mRef`, que fica transparente na frente da câmera). A forma precisa do atributo `aUv` (u, v, tipo): 1 galho com folhas, 2 folha de coqueiro, 3 casca, 4 tronco de coqueiro, 5 miolo da copa com folhas pintadas. As folhas são desenhadas uma vez só, em `texFolhas()`. `mAlta(tipo)` escolhe o material da árvore pela qualidade.
- A árvore realista só aparece de perto: até 12 m no celular e 20 m no PC (`Dp`, em `instancia`). Depois disso entra a da Média. Aumentar essa distância pesa muito na mata: medir antes.
- No `jogo.js`, `MOVEL` quer dizer "é celular". A tabela de tamanhos do `mundo.js`, que tem o mesmo nome, entra aqui como `TAMO`.
- O arbusto guarda a mola dele na quarta linha da matriz (`V_.B`). Só o material `mMo` sabe ler isso; não usar outro material nele.

## Já tem as três versões

- arbusto
- árvore da mata
- coqueiro

## Falta fazer

- só Leve e Média, falta a Alta realista: pedra grande
- um modelo só para todas: graveto, pedrinha, pinheiro, flor, bancada, baú, peças da casa, jangada, animais, caranguejos, tubarão
- na Alta só muda a textura: pessoas
