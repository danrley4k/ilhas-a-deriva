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
- Bancada, fogueira, coletor e farol mudam de lugar. A posição vem de `I.lg` (`lg.mesa`, `lg.fogueira`, `lg.chuva`, `lg.farol`: x, z, giro, altura), e não mais de `FIX` ou `MESA`. O tamanho de cada um para o encaixe está em `MOVEL`, em `mundo.js`: se um modelo novo ficar maior ou menor, ajuste lá.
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
- farol níveis 2 e 3: só tem modelo simples (`fazTorre` e `baseTorre`, em `jogo.js`). Medidas na seção abaixo
- piso em estacas: a casa agora pode ficar até 7 m acima do chão no morro. As estacas compridas estão peladas: faltam travessas em X e alguma coisa embaixo

## Farol que dá para entrar (níveis 2 e 3)

O nível 1 é o farol de sempre e continua maciço. No 2 e no 3 o personagem entra, sobe a escada em caracol e sai na sacada. Quem anda usa os números de `FAROL`, em `mundo.js`. **O modelo pode mudar à vontade, menos nestas medidas**, senão a pessoa pisa no ar ou atravessa a parede. Em metros; origem no meio da base, na altura do chão de dentro; porta em +z.

| | nível 2 | nível 3 |
|---|---|---|
| `B` raio da base de pedra | 3,2 | 3,8 |
| `Ri` raio por dentro da parede | 2,1 | 2,4 |
| `Re` raio por fora da parede, em cima (embaixo pode ser mais largo, até `B`) | 2,45 | 2,8 |
| `H` altura do piso de cima | 5,44 | 15,04 |
| voltas da escada (3,2 m de subida por volta) | 1,7 | 4,7 |
| `Rg` até onde vai a sacada | 4, só na frente, 3,4 de largura | 4,2, em volta toda |
| `luz` altura da lâmpada | 11,4 | 16,9 |

- Porta: 1,4 de largura e 2,4 de altura, em +z, embaixo e no piso de cima.
- Escada: vai da coluna do meio (raio 0,28) até a parede. Começa no ângulo 0,6 rad a partir da porta e sobe no sentido de +z para +x: `x = sen(a)·r`, `z = cos(a)·r`, altura = `(a − 0,6) / 2π × 3,2`.
- Piso de cima: cobre 40% da volta, a partir de onde a escada termina. O resto é o buraco da escada, com grade na beirada.
- Degraus de fora: 0,3 de altura, 0,42 de fundo, 1,9 de largura. A quantidade muda com o terreno (`deg`), e a pedra da base desce até o chão mais baixo (`fundo`).
- São três peças: **base** (sempre aparece: pedra, degraus de fora, sacada e grade), **fora** (casca, janelas, telhado e lâmpada: some para quem está dentro ou na sacada) e **dentro** (parede vista só pelo lado de dentro, escada, coluna e piso de cima). Tudo que fica acima de `H` vai em **fora**, para não tapar o personagem lá em cima.
- A parede de **dentro** só pode ter a face virada para o meio. É isso que deixa a câmera, do lado de fora, ver o personagem na escada.
- Para um farol maior, mude os números em `FAROL` e tudo acompanha: andar, escada, porta e encaixe. Mantenha 3,2 m por volta e `Ri` de 2,1 para cima, senão não cabe.
