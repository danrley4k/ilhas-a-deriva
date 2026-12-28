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
- A sombra agora tem duas partes: a do que está dentro da ilha (`I.g`) fica guardada, e a do que anda é refeita sempre. Se um modelo novo dentro de `I.g` se mexer (porteira, bandeira que faz sombra, roda), ponha `SPA.suja=true` enquanto ele se move. Um shader que leia a sombra na mão usa `sombraDois()`, não `getShadow`. Detalhes no `README.md`, "Ossos e sombra".
- Árvore realista de perto: o material vem de `realista()` e tem um par em `PRE`, que grava a profundidade antes. Para trocar o material use `matAlta(m,mat)`; se mudar o balanço ou o recorte da folha, os dois mudam juntos, porque saem da mesma função.
- O mapa de sombra da Alta é de 4096 só em PC com placa de vídeo separada. Em placa junto do processador (`JUNTA`: Intel UHD, Radeon de notebook) é de 2048: medido em uma Intel UHD, o de 4096 custava 9,5 ms por quadro e o de 2048 custa 2,5. Não aumentar sem medir.
- `QL` é a qualidade de agora (0 Leve, 1 Média, 2 Alta) e `leve` é o mesmo que `QL==0`. Textura e brilho só entram com `QA.agua>1`, que é a Alta.
- Cada tipo de planta, bicho ou objeto continua sendo uma chamada de desenho só.
- Modelo novo e pesado: monte na tela de carregamento ou em passos, nunca de uma vez no meio do jogo. `caisR`, `baseR`, `cercaR`, `torreR`, `solda`, `enxuga` e `banha` agora são geradores por dentro (`caisP`, `baseP`, `cercaRP`, `torreP`, `soldaP`, `enxugaP`, `banhaP`), com um `yield` antes de cada bloco: ao mexer neles, mantenha. Em `casaPassos` há um `yield` entre as partes; parte nova que demore ganha o seu. Corpo novo de jogador entra na lista do fim de `constroiMar`, na qualidade em uso (`QL`): antes ela só preparava a da Média, e na Alta cada pessoa que chegava travava o jogo por uns 100 ms.
- Chão e mar não desenham o que está atrás da câmera: `emFila(g,n)` põe os triângulos em fila por direção e `cortaFila(malha)` escolhe o pedaço a cada quadro (`setDrawRange`). A imagem é idêntica (`fila2.py` compara). Quem usar a geometria do chão em outra malha precisa de `cortaFila` também, senão ela pode aparecer pela metade.
- Modelo novo e pesado: monte na tela de carregamento ou em passos, nunca de uma vez no meio do jogo. Em `casaPassos` há um `yield` entre as partes; parte nova que demore ganha o seu. Corpo novo de jogador entra na lista do fim de `constroiMar`, na qualidade em uso (`QL`): antes ela só preparava a da Média, e na Alta cada pessoa que chegava travava o jogo por uns 100 ms.
- Fila de modelos: `prepara(chave, nome no log, tem, passos, pressa, fim)` recebe uma função geradora e `preparando()` faz uns 2,5 ms dela por quadro, depois das construções das ilhas. `carneP`, `moldeGP`, `filhoteP`, `moldeBP`, `itemP`, `monteP`, `espetoP`, `larPassos` e `cercaP` são geradoras (`yield` entre as partes); as de nome antigo (`moldeG`, `moldeB`, `larGeo`...) fazem tudo de uma vez com `tudo()`. Quem troca o modelo de perto pergunta antes com `temG`, `temB` ou `preparaI`: se não está pronto, elas pedem com pressa e o modelo simples fica até lá. Não chamar a versão inteira na qualidade `QL` no meio do jogo.
- A casa (`larGeo`) guarda cada peça pronta em `I.lc`: pôr uma parede, tirar ou quebrar refaz só essa peça e as vizinhas que mudam. Se uma peça passar a depender de mais alguma coisa, ponha isso na chave `ch` dela, senão ela não é refeita.
- Não tirar o `R.info.render.frame++` do `R.render`: é ele que impede o boneco e os bichos de tremerem.
- Bancada, fogueira, coletor e farol mudam de lugar. A posição vem de `I.lg` (`lg.mesa`, `lg.fogueira`, `lg.chuva`, `lg.farol`: x, z, giro, altura), e não mais de `FIX` ou `MESA`. O tamanho de cada um para o encaixe está em `MOVEL`, em `mundo.js`: se um modelo novo ficar maior ou menor, ajuste lá.
- **Dia e noite:** quem ilumina troca de lado em `POR` (.672) e em `NASCE` (.935), e nessas duas horas a luz direta vai a zero. Não ponha luz forte perto delas em `CEUS`: a sombra voltaria a pular. `ceu.js PORTA` mede o dia inteiro.
- **Cais:** quem mudar de lugar barril, caixote, poste, guindaste ou grade em `caisP` muda junto a lista `duroCais`, que é o que segura a pessoa.
- `pessoaGeo` aceita visual vazio de propósito. Sem isso, quem tem conta antiga não consegue abrir o jogo.
- Folha e casca de verdade (Alta): o material é o `mRe` (e o `mRef`, que fica transparente na frente da câmera). A forma precisa do atributo `aUv` (u, v, tipo): 1 galho com folhas, 2 folha de coqueiro, 3 casca, 4 tronco de coqueiro, 5 miolo da copa com folhas pintadas. As folhas são desenhadas uma vez só, em `texFolhas()`. `mAlta(tipo)` escolhe o material da árvore pela qualidade.
- A árvore completa da Alta aparece até 12 m no celular e 20 m no PC (`Dp`, em `instancia`). Depois disso entra `arvoreLA`/`palmaLA`: a mesma forma, as mesmas folhas e a mesma cor, com menos pontos, então a troca não aparece. As duas saem da mesma conta (`lg` no bloco de `G.arvoreA`): se mudar uma, a outra muda junto. O arbusto troca em 18 m e 26 m, e o baú em 22 m e 60 m (`bausPerto`).
- No `jogo.js`, `MOVEL` quer dizer "é celular". A tabela de tamanhos do `mundo.js`, que tem o mesmo nome, entra aqui como `TAMO`.
- Pedra, reboco pintado, madeira, ferro, vidro, telha, pano e palha de verdade (Alta): o material é o `mTo` (e o `mLar`, na casa), com o relevo feito em `superf()`. A forma precisa do atributo `aS` (u, v em metros e o tipo): 1 parede de pedra, 2 reboco pintado, 3 madeira, 4 ferro, 5 vidro, 6 telha, 7 pedra solta, 8 laje do chão, 9 pano, 10 palha. Peça sem `aS` continua funcionando, só fica sem relevo.
- Para montar peças novas da Média e da Alta, usar a `forja(alta, semente)`: `roda` (peça redonda), `caixa` e `hexa` (seis lados), `haste` (comprida), `parede` (redonda com buracos), e prontos `barrilF`, `caixoteF`, `cordaF`, `lacoF`, `roloF`, `gradeF`, `posteL`, `bandeiraF`, `janelaF`. Ela já põe o `aS` sozinha.
- Na Alta, a casa e o farol levam no fim da mesma peça uma cópia simples só para a sombra (`userData.sb`, `sombraS`). Se criar uma construção nova em `casaGeo`, ponha a versão simples também nessa parte, senão ela fica sem sombra na Alta.
- Farol e cais por qualidade: Leve usa `fazTorre`, `baseTorre` e `fazCais`; Média e Alta usam `torreR`, `baseR`, `farol1R` e `caisR`. Tudo lê as medidas de `FAROL` e `CAIS` (`mundo.js`). Um nível novo no farol já sai nas três; o que deixa cada um mais imponente (contrafortes, anéis, cúpula dourada, flâmulas) está em `torreR`, por `nv`.
- O arbusto guarda a mola dele na quarta linha da matriz (`V_.B`). Só o material `mMo` sabe ler isso; não usar outro material nele.

## Troca de perto e de longe sem pulo

O dono não quer ver a troca. O modelo de longe tem sempre a mesma forma, as mesmas cores e as mesmas peças do de perto, só com menos pontos.

- Árvores, pinheiro, seca e moita: `L` (na mesma ilha) e `X` (ilha a mais de 120 m, ou 95 m na Leve) saem da mesma conta do modelo de perto. Se mudar a copa de perto, mude as duas junto.
- Casa, cais, bancada, curral e farol: não têm mais modelo de longe feito à mão. `casaGeo(m,f,l,lg)` com `l` 1 (mais de 65 m da ilha) ou 2 (mais de 150 m) usa `enxuga()`, que tira do próprio modelo de perto só os triângulos menores que um ponto na tela. **Construção nova já ganha a versão de longe sozinha.** `I.cl` agora é 0, 1 ou 2.
- Jangada: `moldeJ(s,v,l)`, com `l` 1 depois de 34 m (20 m na Leve) e 2 depois de 85 m.
- Pessoa: o modelo de longe guarda chapéu, lenço, rolo da mochila, alças e o que está na mão.
- Capim, flores, moitas, gravetos e pedras crescem do chão perto do limite da vista, em vez de aparecer de uma vez. O limite de cada um está em `some(m)`.

## Movimento das pessoas (e dos piratas)

- `anima()` usa curvas de passada de verdade (`PASSADA`: anda, trota, corre), com o pé rolando do calcanhar para a ponta. A altura do quadril sai da perna apoiada (`alturaP`), então o pé não fura o chão nem flutua. Parado, `apoia()` deixa os pés plantados enquanto o peso troca de perna.
- Velocidades do jogo (`ANDA`, em `mundo.js`): a pé 4 m/s, correndo 6,3, nadando 2,6; piratas 2,7. Eram 5,4 e 8,3 quando as curvas foram feitas, então o corte de trote para corrida passou para 4,8 a 6,4 m/s. O golpe em árvore, pedra e arbusto dura `LIDA` (0,85 s); em inimigo, 0,48 s.
- O passo avança com `cadencia(velocidade)`: use essa função em todo `passo+=`, senão o pé patina.
- Ossos novos em `OSSO`: dedos do pé (`dE`, `dD`), mochila (`mo`), cabelo comprido (`cR`) e ponta do lenço (`lE`). Os três últimos são molas em `balancaP`. Cabem na mesma textura de ossos (até 36).
- Quem corre por muito tempo fica ofegante quando para (`p.can`). Curva e arrancada inclinam o corpo (`p.lw`, `p.la`), dentro de `poseia()`.

## Já tem as três versões

- arbusto
- árvore da mata
- coqueiro
- farol, níveis 1 a 5 (o nível 1 usa o mesmo modelo na Leve e na Média)
- cais, níveis 1 a 4
- estacas da casa no morro: travessas em X, corda, pedra no pé e lenha
- cercado e curral, com a porteira (`cercaR` e `portaR`; a Leve usa `fazCerca` e `portaG`)
- filhotes de galinha, porco e cabra (`filhoteG`): um corpo só para as três, com penugem, pele e pelo na Alta
- galinha, porco, cabra, filhotes e os quatro caranguejos: `moldeG(k,v,nv)`, `filhoteG(k,v,nv)` e `moldeB(k,nv)`, feitos por `carne()`. A forma é uma só e `nv` (0, 1, 2) diz em quantos pedaços ela é cortada; o de longe é o da Leve. Quem escolhe pela distância são `gados` e `bichos` (`a.det`), e `prepara()` monta o de perto antes da hora, em passos. Na Alta, penas em fileiras, couro, pelo, chifre, crista, olho e casca (atributos `aPl` e `aU`, no material `mBi`)
- objetos soltos no chão (todos os de `SOLTOS`), mochila de quem caiu e espeto da fogueira: `itemG(k,q)`, `mochilaR` e `espetoR(q)`, montados por `pecaG(q,faz)`. De longe é o da Leve; quem troca é `bolsasNoChao`. Item novo sem modelo aparece como madeira: basta pôr a receita em `SOLTOS`
- colete de couro: está em todos os corpos e `soFer()` só desenha em quem tem (`p.col`). Os pontos do colete têm `aT` 12; o bolso da camisa (`aT` 13) some embaixo dele
- parede, porta e janela da casa, inteiras e machucadas (`larGeo`): `tab` faz uma tábua, reta ou com a ponta lascada; `tabuas` decide quais quebram, soltam ou racham, em volta do ponto do golpe; `solta` cuida das folhas da porta e da janela (torta, pendurada, no chão). O estágio continua vindo de `estrago(dn[chave])`
- predadores (`feraP(k,nv)`: 6 lobo, 7 urso polar, 8 víbora de chifres, 9 tentáculo, 10 cabeça do polvo): três versões, uma chamada cada. Ossos de enfeite que entraram em `OSSOF`: `boc` (boca da cobra), `mon` (monte de areia de quando ela está enterrada, some quando sai), `bE` e `bD` (braços em volta da cabeça do polvo). `mecha` faz o pelo, `beico` cobre os dentes. A pele do polvo é o tipo 10 em `aPl`. `vulto()` desenha a sombra dele por baixo d'água antes de subir (só enquanto ele está ali) e `aros` faz a espuma em volta de cada braço. `ENC(e)` é o tamanho da sombra de encosto de cada bicho, que agora vale também nas qualidades com sombra de verdade
- minérios `G.ferro`, `G.ouro` e `G.obsidiana` (`monta`, com `B` e `A`): nódulos, pepitas e lascas são postos na pele da rocha (`pele`). O último número de `P` (`g`) nas pedras é o quanto a face brilha no sol, só na Alta (`mSI`)
- forja: `PECA.forja` na Leve, `fornoR` (`movR('forja')`) na Média e na Alta; a luz da brasa está em `LAMP.forja` e já entra em `lampadas`
- equipamento (espada, espada de obsidiana, escudo, armaduras, machado de ferro, picaretas de ferro e de ouro): fica no mesmo `moldeP` do corpo, em grupos (`gq`), mas em um molde à parte (`eq`), montado em passos só quando alguém tem. `soFer` costura corpo e equipamento em uma malha só: zero desenho a mais por pessoa. Quem veste é `equipa(p,nvE,esc,arm)`; o nível das ferramentas é `p.nMac` (0 ou 1) e `p.nPic` (0, 1 ferro, 2 ouro). **Para os outros jogadores aparecerem com a ferramenta certa, basta o servidor mandar o nível e pôr em `P.p.nMac` e `P.p.nPic`**. O material 14 em `aT` é o vidro negro
- chão das ilhas: `matChao(b)` (0 verde, 1 neve, 2 vulcão; `chaoDe(m)` escolhe). O desenho da grama e da areia é um só (`texChao`), feito uma vez na entrada. A cor da areia vai em `color` e a da grama em `aV` (rgb guardado como raiz, e em a quanto de grama há ali); quem recorta a beirada é o desenho das folhas. O dono pediu o chão **macio**: folhas finas, pouco contraste, beirada com a areia larga e desmanchada, sem facetas de luz no gramado (`tomMacio` aproxima os dois verdes). Leve lê uma textura, Média duas, Alta mais algumas, com relevo de perto
- capim, flor e samambaia: `moita`, `flor` e `sam`, com `B` na Leve e `A` na Alta. O capim tem versão de longe na Média e na Alta (`capimL`), a samambaia só na Alta. `aG` maior que meio quer dizer que a cor sorteada não pinta aquela parte (caule, miolo). O vento do capim está em `vegetal(false)`, em rajadas, no rumo de `uVt`
- jangadas (a sua, a dos outros e a dos piratas): `receitaJ(F,v,pir)` faz a base por nível (`v`: 1 vela, 2 casco, 4 leme e proa) e `velaJ` faz o pano por cor; `moldeJP` soma as duas e `moldeJ(s,v,longe)` entrega a certa. Tudo é uma peça só: cada ponto leva o número do seu osso (`aOs`, lista `OSJ`). Na sua (`jg.m`, material `mJp`) a placa de vídeo gira verga, pano, remo, lemes e tampa do baú; `jg.vela`, `jg.remo`, `jg.folhas`, `jg.tampa` são só nós sem desenho, e `jg.ossos()` manda a posição deles. Nas outras (`mJa`) só o pano e a flâmula batem. Montando, aparecem só as toras já entregues. A sombra usa a cópia da Leve guardada no fim da peça (`userData.sb`). Convés, escala, `BAUP`, mastro e lemes estão no mesmo lugar; o remo descansa de lado (`REMO`), e `rema` põe as mãos nele
- cercado machucado: `tombaCerca` só esconde a cerca inteira (muda a lista de triângulos, não os pontos) e `cercaP(m,A,nv,q,es)` desenha a quebrada em `I.cerq`, em passos, uma chamada a mais só enquanto há estrago; a de antes fica até a nova estar pronta. `es` é o estágio de cada lado (`estCerca`)
- a mancha escura do porco e da cabra é feita no material, nas três qualidades: `aPl` = tipo da pele - .4 + .8 x mancha
- bancada, fogueira, coletor de chuva e baú (`mesaR`, `fogR`, `chuvaR`, `bauR`; a Leve usa `PECA.*` e `gB`/`gT`). O baú detalhado só aparece de perto (`bausPerto`), porque cada ilha tem vários
- casa: na Alta, madeira e palha com relevo (as formas ainda são as mesmas nas três)
- **piratas**: três corpos (`moldeP` com `pi` 'a', 'b' ou 'c'), cores em `PIC`, cinco visuais: `pessoaGeo(4,0,null,longe,1 a 5)`, o 5 é o capitão. Sabre no lugar da lança (`fL`), machado para a parede (`fM`), mãos livres no baú. Na Leve e de longe usam o corpo simples. Saco do roubo em `sacoR(q)`
- **jangada dos piratas**: `moldeJ(4,3)` com a caveira na vela rasgada (`velaJ(F,cores,true)`) e canhão, barril e caveira no mastro (`navioReceita`)
- **pessoas**: corpo refeito em `moldeP(fem,corte,longe,pi,nv)`, com `nv` 0, 1 ou 2 (Leve, Média, Alta). Tudo é feito com `sup(f,colunas,linhas,cor,ossos)`: uma superfície lisa a partir de uma conta. `TOR` é a forma do tronco, `fora(a,y,d)` um ponto na camisa e `mecha(caminho,largura)` uma mecha de cabelo. A quantidade de pontos de cada qualidade sai de `Z(leve,média,alta,longe)`. A cabeça encolhe por `CABECA` no fim, junto com chapéu e cabelo. Os dedos têm um osso por mão (`gE`, `gD`) e abrem quando não há ferramenta
- **ferramentas e armas**: machado, picareta, martelo, lança, arco e aljava ficam dentro de `moldeP`, feitas com `sup`. As medidas são as de sempre, então mão, golpe e mira não mudam. Materiais na Alta pelo tipo do ponto (`aT`): 9 metal, 10 madeira, 11 couro e corda. Uma ferramenta nova precisa do osso dela em `OSSO`, em `FER_` e em `empunha`
- **só a ferramenta da mão é desenhada**: `soFer()` troca a lista de triângulos da pessoa conforme `p.fer`. Por isso `malha.geometry` pode ser uma variante: para comparar com a de `pessoaGeo()`, use `mesmoCorpo(p,geometria)`

## Movimento dos animais e dos caranguejos

- O pé pisa em um ponto do chão e fica ali enquanto o corpo passa. `passoG` diz onde o pé está em cada parte do passo, `pisaG` dobra joelho e jarrete para chegar lá. O ciclo (`a.fa`) anda na medida do chão percorrido, então mudar a velocidade no servidor não faz o pé escorregar.
- Porco e cabra: andam (um pé de cada vez), trotam perto de 2 m/s e galopam acima de 3,5 m/s. A galinha corre acima de 2,5 m/s.
- Caranguejo: `poseB` e `pisaP`. A pancada continua em meio segundo, que é quando o servidor tira a vida. O dedo de cima da garra é o que abre (`pE` e `pD`, giro negativo abre).
- Ossos novos: `f1b`, `f1c` (canela e pé, e o mesmo para `f2`, `t1`, `t2`), `tr` (garupa), `ros` (cabeça), `boc` (queixo), `oE`, `oD` (orelhas) e, no caranguejo, `mE0` a `mD3` (canela). A coleira e a corda continuam presas em `cab`.

- **Jeitos novos (24/12):** `humorG` escolhe em `a.hum`: 5 se espreguiça (sempre ao levantar), 6 se coça ou arruma as penas, 7 banho de terra da galinha e pulinhos de cabrito e leitão. `a.lad` é o lado e `a.dl` o lado em que o porco dorme. De noite deitam mais.
- **Atenção (24/12):** `atentoG` procura a pessoa mais perto quatro vezes por segundo. O animal para de comer, levanta a cabeça e acompanha com os olhos por uns segundos, depois se acostuma. Se a pessoa vem correndo, leva um susto. É só pose: o lugar do animal continua vindo do servidor.
- Morte e golpe: `cedeG` solta as pernas, o pescoço e as asas na queda de `tombaG`; o susto de quem apanha (`a.dor`) está em `poseG`.

## Ilhas de evento

- **Enfeite grande:** `EVD` diz, por `id` do molde, onde fica e quem monta (`metP` o meteoro, `navP` o navio fantasma). `decP(m)` monta em passos durante o aviso do evento e guarda em `EVG[id+QL]`; `vesteDec(I)` põe na ilha e troca quando a qualidade muda. Ilha sem `EVD` usa `DEC`, como antes.
- **Meteoro:** a pedra fica dentro do lago de lava, e os pedaços, fora da cratera e longe dos rios. Tudo em uma malha. As rachaduras são do material (`mMet`), e `aG` diz o quanto cada ponto está quente. A bola de fogo que cai (`bolaF`) usa a mesma pedra, com fogo de `mFogoM`.
- **Navio fantasma:** cabe nos mesmos círculos de colisão do Naufrágio (`OBST`); não aumente. Em `mNavF`, `aG` acima de 1 é luz e abaixo de 0 é pano, o quanto balança. Na Alta os rasgos da vela são do desenho (`discard`); na Leve e na Média, da forma. A neblina e o brilho das lanternas são uma malha só (`nevG`, `mNev`), que não existe na Leve.
- **Chão do navio fantasma:** `palDe(m)` procura primeiro a paleta pelo `id` (`PAL.fantasma`) e depois pelo tipo da ilha.
- **Caranguejo colosso (k 11):** é a receita dos caranguejos com `col`: cor própria em `CB[11]`, pedras, musgo, cracas, coral, alga e um mastro quebrado. Os ossos e o tamanho são os do rei.
- `terrenoP` monta o chão com `yield` a cada poucas fileiras. Mantenha os `yield` se mexer ali.
- O que solta brasa e fogo-fátuo é `evVivo(dt)`, só fora da qualidade leve automática.

## Navio Mercante

O modelo está em `public/navio.js`, em três versões, e quem monta e veste é `nvoGeo`, `nvoVeste` e `nvoMonta`, em `jogo.js`.

- **Medidas:** as de `NAVIO` e `pisoNavio`, em `mundo.js`. Convés a 4,2 m, popa a 7, proa a 6, cais a 0,88, vão da prancha entre w 0 e 2,5. Objeto que barra o caminho precisa estar em `NAVIO.obst`; o resto é enfeite baixo ou encostado na amurada.
- **Partes:** `madeira` (casco, convés, barracas, cais) e `panos` (velas, toldos, bandeiras), uma malha cada. `luzes` diz onde ficam as lanternas, e a luz delas é pintada nos pontos (`banhaP`). Velas só acima de 13 m.
- **Sombra e distância:** Média e Alta levam no fim da malha uma cópia da Leve (`userData.sb`). É ela que faz a sombra e que aparece quando o navio está longe (`NVG.longe`). Não custa chamada a mais.
- **`indexa`:** os dois triângulos de cada quadro dividem dois pontos. Um terço a menos para a placa calcular.
- **Panos:** `mPano` balança os pontos com `aG` abaixo de 0 e deixa passar o sol por trás.
- **Mantenha os `yield`:** ele é montado durante o jogo, no minuto em que está chegando.

### Roupas da tripulação

- Cada pessoa de `gente` pode ter um traje (`tr`): `capitao`, `guarda`, `ferreiro`, `marujo`, `avental`, `cozinha`, `vidente` ou `colete`.
- As peças são o grupo 40 de `moldePP` (`eq` 2). `moldeTP` costura tudo no corpo de sempre, sem o chapéu de palha (grupo 30) e sem a mochila (grupo 31), então a pessoa continua sendo uma chamada só.
- O guarda usa também a armadura de ferro, e o `colete`, o colete de couro, pelos mesmos `arm` e `col` dos jogadores.
- Para um traje novo: um bloco `if(tr=='nome')` em `moldePP`, e `tr:'nome'` na lista de `navio.js`.

## Telhado e piso da casa

- **Telhado (`telhaPassos`):** a forma sai da distância até a beirada (`dist`, `pt`), igual nas três qualidades. Leve: duas camadas lisas. Média e Alta: fiadas de palha com a ponta desfiada (`palhaR`, `mechas`), cumeeira e espigões amarrados (`capaR`), varas cruzadas, pico (`pico`), barrotes e caibros embaixo do beiral.
- **Só refaz o que mudou:** cada quadro de 3 m fica guardado em `I.tc`, e o nome dele diz as distâncias e os vizinhos em volta. Durante o jogo o quadro novo aparece simples na hora, e `telhaDepois` põe a palha detalhada em passos.
- **De longe:** a versão simples vai no fim da mesma malha (`userData.lg`). Acima de 60 m é ela que aparece (`telhaM`), sem chamada a mais.
- **Sombra:** continua sendo a de `sombraCasa`, com os triângulos lisos de `userData.te`.
- **Piso (em `larPassos`, tipo `p`):** Média com 10 tábuas por quadro e Alta com 12, com fresta, emenda desencontrada, quina gasta e pregos. O nível onde se pisa é o de sempre.
- `canteiro` ganhou `tipo`, para trocar o relevo da Alta no meio da mesma malha (3 madeira, 10 palha).

## Ao publicar

Troque o `id` e as frases de `novidades.json` (até 6, curtas, para o jogador entender). Ponha só o que mudou agora: não copie as frases da publicação anterior, elas já estão na aba de atualizações. O servidor avisa quem está jogando com uma contagem curta, o jogo pausa 1 ou 2 segundos e continua. Depois, um quadro pequeno mostra as frases e sugere recarregar a página.

## Plantação (três versões)

- `public/horta.js` devolve **receitas** para `carneP` (não mais listas de peças): `canteiro(molhado)`, `planta(tipo, fase)` e `solto[tipo]` (a comida no chão). `Z(leve, média, alta)` diz quantas divisões cada parte tem.
- **Planta nova:** ponha os lugares em `LUG`, a semente em `BROTO`, o desenho em `cada` e a comida em `solto`, e inclua o nome na lista que liga `SOLTOS` a `mHo().solto`, em `jogo.js`. Enquanto não tiver desenho, aparece a planta da batata, sem dar erro.
- **Terra arada (`arado(molhado)`):** feita com a enxada, do tamanho do canteiro e sem a madeira. Já tem as três versões, com o mesmo relevo do canteiro.
- Cada ilha continua com uma malha só (`I.cog`, material `mHor`), montada em passos por `juntaCo`. A Média e a Alta levam no fim uma cópia da Leve, que faz a sombra, o reflexo e o de longe (40 m na Média, 48 m na Alta). A sombra e a meia distância usam a Leve sem os triângulos miúdos, tirados sozinhos por `meiosH`. O vento balança as folhas pela altura.
- Peso de um canteiro com a planta pronta: Leve de 0,8 a 1,1 mil triângulos, Média de 2,8 a 3,6 mil, Alta de 11 a 13 mil. Antes eram 1,4 a 2,3 mil nas três.

## Pesca (três versões)

- `varaR` e `boiaR` (receitas), `vestePsc` (troca de qualidade) e `dobraV`, que entorta a vara ao jogar a linha e quando o peixe puxa. A mão fica em y 0 e a ponta em `VARA_P`.
- Peixes: `peixeG` faz um peixe por anéis; as medidas e cores de cada um estão em `PXC`. **Peixe novo:** uma linha em `PXC` e uma em `SOLTOS`.

## Reflexo na água e troca de qualidade

- `ESPL.on` fica ligado enquanto o reflexo é desenhado. Quem tem cópia simples (`userData.sb` ou `lg`) usa ela ali: não se nota e poupa de 25 a 60 mil triângulos na Alta.
- No reflexo, bichos, árvores e pedras usam o modelo de longe (`trocaR`), e o que é pequeno fica fora dele. **Objeto novo pequeno no chão** (menos de 0,5 m): `soAqui(malha)`.
- **Peso de objeto que se repete:** o ovo da Alta tem 5 mil triângulos, e com 24 no chão eram 360 mil por quadro. O que aparece muitas vezes precisa de modelo de meio e de longe (`ovosNoChao` mostra como).
- **Água nova (25/12, chat das regras, a pedido do dono):** qualquer coisa em cima da água usa `ondaR(x, z)` na conta ou `MARV` + `marY(p)` na placa. Não repita a fórmula antiga das ondas, ela mudou. Detalhes no README, em "Água". Prontos para usar: `ondinha(x, z, força)` (anéis de verdade na água), `lencol(x, z, rumo, meia largura, força, vx, vz, coroa)` (folha ou coroa de água) e `caiNagua(x, z, força)`.
- **Peixes:** usam o seu `peixeG` com `PXC` (o baiacu nadando ganhou uma forma menos inflada). Hoje são duas versões, a simples na Leve e a de 700 a 900 triângulos na Média e na Alta. Se quiser uma só da Alta, é em `pxG`; são até 16 por espécie.
- **Modelos `ZA`** (`capimZA`, `arbustoZA`): bem longe, só na Alta. Se o desenho do capim, da flor ou do arbusto mudar, mude junto o `ZA` e o `LA`, senão a troca aparece.
- **Poça de luz no chão** (armas especiais, `poca` em `efeArmas`): deita na inclinação do chão. Disco plano entra embaixo da terra na ladeira e a luz fica cortada.
- **Luz nova na cena, não:** mudar o número de luzes troca o programa de todos os materiais e trava o jogo. Use `brasa`, ou some no material como o farol faz.
- **Material novo** que não está na cena desde a carga entra em `AQM`, `AQG` ou `AQI`, senão trava na primeira vez que aparece. `InstancedMesh` precisa de cor (`setColorAt`) para usar o efeito que já está pronto.
- `T.Material.prototype.onBuild` junta os valores das duas versões de um material. Sem isso, depois de ir e voltar de qualidade, faltava textura e o objeto sumia.

## Natureza: pedra, basalto, gelo, seixo, graveto e pinheiro (três versões)

- Ficam no bloco antes de `modelo`. `sob(nome, conta)` deixa o modelo para ser feito só quando a qualidade pede. `B` é da Leve, sem letra da Média, `A` da Alta e `LA` o da Alta de longe, tirado da mesma conta.
- Na Alta usam o `mTo` (`mPedra` escolhe): `alisa` junta as faces com quina suave e dá o `aS`, `pinta` colore ponto a ponto. O tipo 14 de `superf` é rocha bruta: grão, rachas e líquen.
- **Só manchas largas em `pinta`:** ruído fino na cor dos pontos fica quadriculado. O miúdo é do material.
- Na ilha gelada a pedra vira `rochaN`, com neve em cima (`nomeP`). O nome do tipo não muda para o resto do jogo.
- Pinheiro da Alta: material `mRe`, com tipo 6 (galho), 7 (galho com neve; por baixo mostra o 6) e 8 (miolo). A textura de `texFolhas` agora tem 1024 x 1024: folhas embaixo, pinheiro em cima.
- A troca de perto e de longe das pedras é a 14 m no celular e 24 m no PC; seixo e graveto, 8 e 14 m.

## Tubarão-branco (três versões, refeito em 24/12)

- Feito a partir de uma referência realista gerada no ElevenLabs (pedido do dono). `tubaR` é a receita (para `carneP`), `moldeTB(nv)` guarda cada versão e `vesteT` troca conforme a qualidade. Acima de 46 m da câmera fica a da Leve, que tem a mesma forma.
- **Corpo:** duas peças com a mesma forma (barriga branca e costas cinza), divididas na linha `SB`, para o limite entre as cores ficar nítido sem triângulo a mais. Na Alta o material (tipo 11 com `man`) recorta esse limite pixel a pixel e mancha as costas.
- **Boca:** na frente, as colunas de baixo da barriga sobem e viram o céu da boca, então ela é um buraco de verdade, com garganta. A queixada (`fj`) é uma casca que começa sob a garganta, para a pele esticar.
- **Ossos novos (`OSSOT`):** `gen` (gengiva e dentes de cima, que avançam na mordida e se recolhem com a boca fechada), `oE` e `oD` (não há pálpebra: o olho vira e fica branco). `boca` continua sendo a queixada.
- **Bote (`MOT`, `mordeT`, `tubaroes`):** só cena; alcance, dano e fuga continuam no servidor. Ele abre a boca a partir de 8,5 m, de frente para quem nada; morde bem aberto, a queixada fecha primeiro e a gengiva de cima desce logo depois, e ele sacode por meio segundo preso à vítima (`s.px`, `s.pz`), mesmo que o servidor já o leve embora. A mensagem `d` com `q: 'tubarao'` chama `mordidoT`; para os outros jogadores a cena começa pela distância (`P.nd` diz quem está nadando). Sem sangue: só água e espuma.
- `asa(osso, frente, trás, grossura, cor)` faz qualquer barbatana em perfil de asa. Escala na cena: 1,13.
- Triângulos: 0,9 mil na Leve, 3,4 mil na Média e 9,4 mil na Alta (antes 0,7, 2,5 e 7,3 mil). Uma chamada de desenho cada, e são no máximo três no mar.

## Enxada, pá e equipamento no chão (três versões)

- **Enxada e pá:** ficam em `moldeP`, nos grupos 11 e 12, no osso da picareta. São costuradas no corpo por `soFer`, como a espada: nenhuma chamada a mais. Ferramenta nova: um grupo livre, um número em `soFer` e o nome em `FEX`.
- **No chão:** `chaoP(k, q)` tira a peça do molde da pessoa, então é igual à da mão. Vara, corda e cantil têm receita própria (`varaR`, `cordaR`, `cantilR`). Até quatro peças da mesma bolsa viram uma malha só (`montaChao`). Equipamento novo que já tenha grupo no molde: só falta uma linha em `chaoP`.
- **Espeto:** `espeixeP(peixe, q)` atravessa o peixe na vara; quem escolhe é `ASSO.c`, que vem do servidor.
- **Cenoura e batata do mato:** `matoG` faz as três versões. As normais viradas para baixo são invertidas, para a folha não ficar preta por trás.

## Rosto com expressões (três versões)

- **Ossos:** a cabeça leva cinco ossos pequenos: `ol` (íris), `sE` e `sD` (sobrancelhas), `bC` (cantos da boca) e `bL` (lábio de baixo). Ficam só no modelo de perto e não criam nenhuma chamada de desenho.
- **Caras:** estão na tabela `CARA`. Cada uma tem seis números: pálpebra, altura da sobrancelha, inclinação, canto da boca, abertura e largura. Cara nova: uma linha na tabela e a condição dela em `rosto(p, e, dt)`, que `poseia` chama para quem está a menos de 22 m da câmera.
- **Quando aparece:** sorri ao colher, faz força no golpe e no martelo, fecha os olhos na dor, arregala no pulo, abre a boca correndo e nadando, fica triste com pouca vida, fome ou sede. Pirata (`bravo: 1`) tem a cara fechada.
- **Olhar:** olha para quem está na frente a até 8 m e, sem ninguém, para pontos soltos.
- **Piscar:** agora vem do osso `ol`: o recuo dele em z diz ao material `mPe` quanto a pálpebra (tipo 8) fecha. Os dois números da conta estão em `rosto` e no material; quem mudar um muda o outro.
- **Dentes e vão da boca:** só aparecem quando a boca abre. Superfície muito pequena feita com `sup` precisa de `e:.05`, senão sai virada do avesso.

## Partículas: pó, fumaça, água, faísca, folha e lasca (três versões)

- **Como usar:** nada muda para quem chama `solta(x, y, z, cor, n, opções)`. O tipo sai da cor e das opções (`tipoPt`): cor forte com um canal no máximo é faísca (com `c` ou tamanho acima de 0,25 é fogo), com `c` é pó ou fumaça, azul-clara é água, `fixo` é pedaço redondo e o resto é lasca, ou folha se for verde. Para mandar no tipo, passe `k` (0 pó, 1 água, 2 faísca, 3 fogo, 4 lasca, 5 redondo).
- **Peso:** uma chamada de desenho para todas e 2 triângulos por partícula (antes eram 20). Não entram no reflexo da água.
- **Versões:** a Leve usa forma simples, a Média ganha textura e brilho, a Alta ganha volume pela luz. Na Média e na Alta, respingo grande levanta névoa, pancada grande levanta pó e a fogueira solta fumaça.
- **Dados:** a matriz de cada partícula não é uma matriz: guarda posição, tamanho, velocidade, tipo, vida e giro. Não use `setMatrixAt` nela, a não ser com `zero` para apagar.

## Cabeça, chapéu, cabelo e mochila das pessoas (três versões)

- **Cabeça:** `HD` guarda meia largura, fundo da frente, fundo de trás e centro em cada altura, e `relR` põe o relevo (queixo, maçãs, testa). `peleR(ângulo, altura, para fora)` devolve o ponto da pele e `zf(x, y)` a frente do rosto: tudo que encosta no rosto usa uma das duas. A malha é mais fina na frente e mais larga atrás, onde o cabelo cobre.
- **Chapéu:** `rev` gira um perfil em volta da cabeça. A flor dela é feita de pétalas (`pet`).
- **Mochila:** `sq(largura, altura, fundo, x, y, z, cor, osso, ...)` é uma almofada de cantos redondos, e `aro(...)` uma fivela. As duas servem para outras peças.
- **Cabelo dela:** franja de lado, mechas roliças ao lado do rosto, rabo de cavalo por trás do rolo e o chanel sem degrau, com o lado de dentro fechado.
- **De longe** continua o modelo antigo, com a mesma silhueta.
- **Peso** (triângulos dela, antes e agora): Leve 4,8 e 5,2 mil; Média 7,0 e 9,1 mil; Alta 12,0 e 18,3 mil. Os pontos calculados quase não mudam na Leve e na Média.
- Em `sup`, superfície muito fina agora acha a direção certa sozinha (o limite era alto demais e deixava manchas escuras).

## Lampião, tocha e cama (três versões; a cama já está no jogo desde 24/12, faltam as regras do lampião e da tocha)

O desenho está pronto em `MOVC`, em jogo.js, e entra na mesma malha da horta (`I.cog`), sem chamada a mais.

- **Para ligar:** crie em `COISAS` (mundo.js) uma entrada com o nome `lampiao`, `tocha` ou `cama`. O resto do desenho já funciona sozinho: a peça, a sombra, a peça transparente na hora de escolher o lugar, a altura (chão ou piso da casa, `yCo`) e a luz.
- **Tamanho para o encaixe** (meia largura `l` e meio fundo `f`): lampião 0,35 e 0,35; tocha 0,2 e 0,2; cama 0,6 e 1,1. A frente vira para +z; a cabeceira da cama fica em -z. O braço do lampião sai para +x.
- **Luz:** `LUZC` guarda o ponto, o alcance, o brilho e a altura da chama de cada um. `luzCo` junta tudo em uma malha por ilha (`I.luzC`), que só aparece de noite, ou sempre se houver tocha. A luz é desenho: não clareia as paredes.
- **Peso** (triângulos na Leve, Média e Alta): lampião 0,3, 0,5 e 2,2 mil; tocha 0,4, 0,6 e 1,7 mil; cama 0,4, 1,2 e 4,4 mil.
- Falta ícone para a barra de construir, se precisar.

## Mudas de árvore (três versões, no jogo)

**No jogo está a versão de 25/12:** `MOVC.muda` + árvore + fase (`mudapalma0` a `mudabordo2`), na mesma malha da horta (`I.cog`). O desenho abaixo (`cova` e `muda`, em `public/horta.js`) é o anterior e ficou sem uso.

- **Como entra:** a árvore plantada é uma planta da ilha (`I.nos`, no fim da lista), com `n.jov` enquanto cresce. Nesse tempo o nó não é desenhado, e `fazCo` põe a muda na malha da horta (`mudasDe`, `faseM`). Quando fica pronta, o nó aparece crescendo do tamanho da fase 2 até o normal.
- **Cova:** `v.0` seca e `v.1` molhada (hoje só a seca: muda não precisa de água).
- **Árvores:** `arvore` (mata), `palma` (coqueiro, nasce de um coco) e `pinheiro`.
- **Fases:** 0 recém-plantada com estaca, 1 pequena, 2 jovem (2 m).
- **Peso** (triângulos da fase 2 na Leve, Média e Alta): árvore 0,2, 0,7 e 3,0 mil; coqueiro 0,1, 0,6 e 1,8 mil; pinheiro 0,3, 0,7 e 2,1 mil. O jogo deixa 10 crescendo ao mesmo tempo, e 24 árvores plantadas por ilha.
- Muda nova: uma função em `muda`. O nome entra sozinho na lista `mudas`.

## Armas especiais e armas aprimoradas (no jogo), três versões

- **Na mão:** `empunha(p, f)` com `fSb` (sabre pirata), `fMt` (martelo de fogo) ou `fAr` (arpão). O sabre e o martelo usam o osso e o golpe do machado; o arpão, os da lança (golpe `estoca`). `FOS` diz em que osso cada uma mora. São os grupos 13, 14 e 15 do equipamento, costurados por `soFer`: nenhuma chamada a mais.
- **No chão:** `chaoP` já conhece as chaves `sabre`, `martelof` e `arpao` (`ESPQ`). Elas precisam existir em `EQUIP`, com a família (`f`).
- **Aprimorada (ligada em 25/12):** quem manda é `poeMel(p, ml)`, com um número por família de arma (`Mundo.MELF`: espada, lança, machado, arco, especial). `empunha` escolhe o da arma que está na mão (`MELO`: arma nova entra ali) e põe em `p.mel`, de 0 a 5. +1 branco, +2 azul, +3 verde-água, +4 roxo, +5 dourado, com uma faixa de luz que corre pelo metal. O nível viaja no tamanho do osso (0,2% por nível), então também não custa chamada nem malha. Vale para espada, lança, machado, picareta, martelo e as especiais; no arco não há metal, e ele não brilha.
- **Faíscas:** saem sozinhas do martelo de fogo e das armas +5 (`faiscaA`), até 18 m.
- **Tipo 15** no material das pessoas é brasa: a cor acende sozinha e pulsa.
- **Conserto na Alta:** o brilho do metal, da pele, do cabelo e o dos animais não chegava à placa (um `replace` apagava o `#include` do outro). Quem trocar o `emissivemap_fragment` precisa pôr o `#include` de volta.

- **Movimento dos efeitos (25/12, pedido do dono: "parece uma imagem deslizando em cima da lança"):** em `mEfe`, nada mais desliza inteiro. `cor_` é a corrente (duas camadas com velocidades diferentes, torcidas), `mor` transforma no lugar (o tempo anda no outro eixo da textura) e `gota` solta pingo, faísca ou floco por coluna da lâmina, cada um no seu ritmo. Bolhas e brilhos ficam presos na lâmina e trocam de lugar quando renascem. A luz da arma aprimorada virou onda macia. Quem mexer ali: não some `uT` direto na coordenada de uma textura só. Para ver sem abrir o jogo: `filme.js` (tira de quadros).

## Piratas e tripulação de roupa nova (três versões)

- **Piratas** (`moldePP` com `pi`): camisa com listras certas na altura da manga, colete com debrum, faixa torcida com nó, correia que abraça o corpo, lenço com pregas e bolinhas espalhadas, tapa-olho costurado, bigode curvo e barba em mechas que nasce rente à pele (`barbaP`). Continua uma chamada de desenho por pirata.
- **Capitão pirata**: chapéu de três pontas com galão torcido, caveira e pluma, casaco com lapela, gola alta, abas com pregas, dragonas com franja, punho virado, renda, tranças com argola e pistola.
- **Navio Mercante**: marujo (lenço), ferreiro (barba, óculos por cima do cabelo) e capitão (chapéu e casaco) usam as mesmas peças.
- Triângulos, marujo pirata: Leve 3,9 para 4,1 mil, Média 5,4 para 7,2 mil, Alta 9,5 para 14,4 mil. Capitão pirata: Leve 5,6 para 5,3 mil, Média 6,8 para 9,9 mil, Alta 10,8 para 18,4 mil. De longe: 1,2 a 1,6 mil, como antes.
- **`sup`** (superfícies das pessoas): a ponta de peça redonda agora pega a luz da linha vizinha, e não vota no lado de fora. Antes podia nascer um ponto claro no meio da peça, ou a peça virada para dentro.

## Jangada e sabre dos piratas (três versões)

- **Vela** (`velaJ`, só com `pir`): os rasgos agora são anéis de pano em volta de um furo de beirada irregular (`BU`), com a borda puída e fios soltos na Alta. Cada rasgo cabe em uma faixa de pano; as colunas `u0` a `u1` saem da faixa e o anel ocupa o lugar. A caveira tem mais lados na Leve e manchas na Média e na Alta.
- **Sabre**: os piratas usam o mesmo desenho do sabre pirata (`PS`, no osso `fL`, dentro do corpo deles). O do capitão é dourado, com cordão. `pSabre` saiu.
- Jangada dos piratas, com a cópia da sombra: Leve 6,0 para 6,2 mil triângulos, Média 20,1 para 21,0 mil, Alta 42,4 para 44,4 mil. Nenhuma chamada a mais.

## Mãos (três versões)

- A mão é montada junto do braço, em `moldePP` (o antigo `mao` saiu). O punho continua o antebraço, a palma alarga até os nós e cada dedo é um tubo por um caminho (`dedo`), com a ponta redonda. Antes havia um vão entre o braço e a mão.
- **Abrir a mão:** os dedos seguem `gE` e `gD` aos poucos, pelo caminho (`p.w`, que `sup` passa ao osso). Antes metade de um anel ia com o osso e a outra não, e a ponta virava lasca.
- O fechado em volta do cabo tem o mesmo lugar e tamanho de sempre: as ferramentas não mudaram.
- Também: pulseira com fivela assentada, cinto por fora da camisa na Leve, passadores encostados na calça e, na jangada dos piratas da Leve, a caveira que não some mais dentro do pano.
- Triângulos por pessoa: Leve +58, Média +658, Alta +1.286. De longe não mudou.

## Gola, alças, botas e cabelo do homem (três versões)

- **Lenço do pescoço:** cheio só na abertura da gola; dos lados e atrás ele passa por dentro dela. Os pontos se juntam na frente (`s_` elevado a 1,45), onde está a dobra.
- **Alto da camisa:** faixa nova por baixo da gola, que fecha a pele que aparecia nas costas.
- **Alças da mochila:** contornam o corpo até encostar na mochila (antes acabavam no meio das costas) e ficam por cima do colete e da armadura.
- **Botas:** o cano afina no tornozelo e entra no pé, com forro na boca. A barra da calça passa por fora também na Leve.
- **Cabelo do homem:** a nuca acaba em curva, e a base do comprido passa por trás da orelha.
- **Colete e armadura na Leve e na Média:** o lenço, a camisa e o cinto não furam mais o peito. Peças que encostam uma na outra usam o mesmo número de lados.
- Triângulos por pessoa: Leve +76, Média +108, Alta +144. De longe +16.

## Rosto (três versões)
Tudo em `moldePP`, na mesma malha de sempre (nenhuma chamada de desenho a mais).
- **Olhos:** o branco e a íris são cascas (`eS`) em volta do meio da cabeça, o mesmo ponto em que o osso `ol` gira. Por isso a íris desliza para os lados sem afundar nem ficar cortada. A íris tem aro escuro, cor que clareia embaixo, pupila e dois brilhos.
- **Pálpebra:** não gira mais como uma bola: **desliza** rente ao olho. O quanto cada ponto desce vai na parte quebrada do tipo (`aT` de 7,55 a 8,45 = de 0 a 6,6 cm, função `tip8`) e o material faz a conta. Quem mexer no tipo 8 precisa manter essa faixa. O recuo do osso `ol` em z continua dizendo quanto o olho fecha (`rosto()` não mudou).
- **Cílios dela:** apontam para cima com o olho aberto e para baixo com ele fechado.
- **Nariz:** faz parte da malha da cabeça (`hN` dentro de `peleR`), sem emenda. A grade da cabeça tem mais linhas só onde há nariz (`gC`, `gL`). Narinas na Média e na Alta.
- **Orelhas:** com dobra, concha e lóbulo.
- **Cabelo do homem:** mechas nas têmporas cobrem o canto reto que aparecia do lado da testa.
- **Ferreiro:** cabelo curto de verdade, com entradas, costeleta e contorno da orelha (antes era uma tampa com buracos).
- `sup` ganhou `esf` e `ce`: a luz bate como em uma bola de centro `ce` (bom para peça fina encostada na pele).

Triângulos por pessoa, antes e depois:

| | Leve | Média | Alta |
|---|---|---|---|
| homem | 4.732 → 4.902 | 8.840 → 9.852 | 17.763 → 19.957 |
| mulher | 5.330 → 5.453 | 9.856 → 10.853 | 19.643 → 21.678 |
| pirata | 4.188 → 4.358 | 7.978 → 8.990 | 15.830 → 18.024 |
| capitão | 5.394 → 5.532 | 10.612 → 11.552 | 19.728 → 21.682 |
| de longe | 1.396 (igual) | 1.396 (igual) | 1.396 (igual) |

## Cabelo (três versões)
Tudo em `moldePP`, na mesma malha da pessoa.
- **`capa` (Leve e Média):** o cabelo é uma peça só, com as mechas em gomos e a beirada em pontas. Antes eram lascas soltas, e de lado apareciam fiozinhos separados da cabeça. `g(u,v,t)`: `t` vai de 0 (vão entre duas mechas) a 1 (meio da mecha). Sorteio por mecha (`J[i]`) tem de ser multiplicado por `t`: assim ele zera no vão e a luz não falha.
- **Comprido e solto (`comprido`, `cai`, `SL`):** o cabelo sai da cabeça, passa **por cima** do saco de dormir e cai atrás da mochila. A parte que encosta na mochila segue o osso `mo`, então não atravessa mais correndo, pulando, nadando ou abaixando. Só a ponta balança (osso `cR`). Quem mudar o rolo de dormir (altura 1,425, raio 0,080, z -0,25) precisa mudar `SL`.
- **Preso (`pux`):** todo puxado para trás até o elástico, com a nuca limpa. O rabo passa por cima do rolo.
- **Grupo 32:** as peças de cabelo que passam por cima da mochila. A tripulação do Navio Mercante não tem mochila: `moldeTP` tira o grupo 32 e usa a versão rente às costas (grupo 40). No marujo, o cabelo some por baixo do lenço.
- De longe nada mudou.

Triângulos por pessoa, antes e depois:

| | Leve | Média | Alta |
|---|---|---|---|
| homem, curto | 4.902 → 4.912 | 9.852 → 9.906 | 19.957 (igual) |
| homem, comprido | 4.972 → 5.200 | 9.930 → 10.874 | 19.903 → 21.583 |
| mulher, preso | 5.453 → 5.469 | 10.853 → 10.943 | 21.678 → 22.646 |
| mulher, solto | 5.505 → 5.477 | 11.215 → 11.311 | 22.464 → 23.394 |
| mulher, chanel | 5.331 → 5.461 | 10.953 → 11.223 | 21.978 (igual) |

## Calça, bota e camisa (três versões)
- **Calça (`pano`):** da barra até a cintura é uma superfície só. O quadril não é mais uma peça separada, que cortava as coxas e parecia uma cueca por cima. Da virilha para cima, a volta de cada perna vira metade do quadril e as duas metades se encontram na costura do meio (`x = 0`). `nc` é o número de colunas e `AM` o ângulo da coluna que cai na costura: quem mudar `nc` precisa manter uma coluna em `AM`.
- **Ossos:** perto da costura a calça segue o `quadril` (`osP`), então as pernas correm sem abrir fresta.
- **Camisa aberta:** ganhou o lado de dentro na frente. Antes, de lado, os botões pareciam soltos no ar.
- **Bota:** sola inteira (tinha um furo e uma fresta) e cadarço encostado no cano.
- **Marujo:** as listras aparecem só na abertura da camisa e a faixa cobre o cinto.

Triângulos por pessoa, antes e depois:

| | Leve | Média | Alta |
|---|---|---|---|
| homem | 4.912 → 4.936 | 9.906 → 9.910 | 19.957 → 20.053 |
| mulher | 5.469 → 5.481 | 10.943 → 10.987 | 22.646 → 22.762 |
| pirata | 4.352 → 4.356 | 9.020 → 8.960 | 18.024 → 17.988 |
| de longe | 1.576 → 1.558 | 1.576 → 1.558 | 1.576 → 1.558 |

## Ombro, alças e postura (três versões)
- **Ombro:** um pano (`oO` dentro de `moldePP`) liga a gola à manga em uma curva só. Antes a manga subia acima da camisa e parecia encaixada. Manga um pouco mais justa.
- **Alças da mochila:** deitam no ombro e descem pelo peito em curva (eram uma fita em pé, com quina). Fivelas da mochila encostadas na bolsa.
- **Parado (`anima`):** joelho quase esticado (`yp` 0,836) e braço caindo ao lado do corpo. Só visual.

| | Leve | Média | Alta |
|---|---|---|---|
| homem | 4.936 → 4.996 | 9.910 → 10.030 | 20.053 → 20.261 |
| mulher | 5.481 → 5.541 | 10.987 → 11.107 | 22.762 → 22.970 |

## Movimentos (só visual, nenhum triângulo a mais)
- **Passada (`anima`, `CADE`):** a perna apoiada varre o chão na velocidade certa (`AV` adianta o ciclo no meio do apoio). O pé deslizava de 20% a 40% do caminho; agora fica entre -7% e 12%. Teste: `patina.py`, na pasta de testes do chat dos gráficos. Quem mudar `ANDA` precisa medir de novo.
- **Arrancada e freada:** o tronco vai para a frente ao arrancar, para trás ao frear, e os joelhos seguram o peso (`p.fr`).
- **Cabelo com física (`balancaP`):** osso novo `cL` (alto da cabeça) para as mechas da frente, o chanel e as pontas do curto; `cR` (atrás) agora é medido a partir das costas, então o cabelo levanta, salta e joga para o lado, mas não entra na mochila.
- **Vento no material:** a parte quebrada do tipo (`aT` 2 a 2,45 no cabelo, 5 a 5,45 no lenço) diz quanto o ponto treme. A força sai da diferença entre os dois ossos do ponto: parado é quase zero. Não custa chamada nem conta no processador.
- **Golpes (`FERRO`, `gesto`):** `pa` = passo do pé da frente, recuo do de trás e quanto o quadril leva o peso. As pernas acham o chão com `apoia`. Golpes seguidos alternam três cortes (`luta`, `luta1`, `luta2`, em `p.gV`), e o risco de luz acompanha. Espada, sabre e martelo batem com uma mão; a outra equilibra ou segura o escudo. **O acerto continua em .5 e o tempo não mudou.**
- **Parado (`ocio`):** depois de 5 a 20 s sem fazer nada, ajeita a alça, procura ao longe, enxuga a testa ou alonga. Com arco ou escudo, só alonga.

## Cortes de cabelo e chapéu (24/12)

- **Um número só:** `vis[2]` = corte + 32 × chapéu, com espaço para 32 cortes e 32 chapéus. `moldePP` separa: `corte&31` e `hat=corte>>5`. Quantos já estão desenhados: `NCORTE` e `NCHA`; número maior que isso (jogo antigo aberto) vira o corte e o chapéu de sempre em `visOk`. Chapéu: 0 palha, 1 nenhum, 2 lenço (`lencoP`, o mesmo do marujo), 3 boné.
- **Cortes dele:** curto, careca, comprido, raspado, moicano, coque, black power, tranças. **Dela:** preso, solto, chanel, trança, coque, chiquinhas, black power, curtinho.
- **Peças:** `copa` (alto da cabeça, do redemoinho para baixo), `paraTras` (penteado para trás), `leque` (cabelo puxado para um ponto), `rente` (raspado), `blackP`, `coqueB`, `raboP`. As chiquinhas balançam no osso `cL`; tranças e rabo no `cR`.
- **Sem chapéu:** `MK` guarda onde estão as peças do alto e `MK.el` o tamanho delas; o cabelo de baixo encosta por dentro, antes de a cabeça ser aumentada (`CABECA`). Careca, raspado e moicano usam a cabeça redonda (`RED`).
- **De longe:** cada corte novo usa a forma antiga mais parecida, mais o volume do black power, o coque, as chiquinhas e a crista.
- **Outros jogadores:** `corpoPar` monta corte novo na fila (`prepara`), em passos; até ficar pronto aparece o corte de sempre.
- **Peso:** sem chapéu fica mais leve que com chapéu (Leve 4.650 a 5.370 triângulos). Uma chamada de desenho, como antes.

**Limite do visual (feito, 24/12):** `LIMV` em `servidor/contas.js` e `VLIM` em `public/jogo.js` são `[8, 8, 1024, 8, 8, 8]` (32 cortes × 32 chapéus), e as opções já aparecem na tela. Para um corte ou chapéu novo: desenhar em `moldePP`, pôr o nome em `VCORTE` ou `VCHA` e aumentar `NCORTE` ou `NCHA`. O servidor não muda.

## Coletor de chuva com tanque (24/12)

- **O que é:** calha de lona que leva a chuva para uma tina de aduelas sobre estrado, tubo de nível com boia vermelha, torneira com balde e quatro bicas de bambu com chuveirinho de coco. Está em `jogo.js`, junto com as outras coisas do quintal: `tanque(F,N,q)`, nas três versões (1.029, 3.269 e 7.959 triângulos), dentro da malha única da horta. Nenhuma chamada a mais.
- **Água viva:** só os pontos da água mudam de altura (`aguaCo`, `tanqueVivo`), sem refazer a malha. Com chuva, a água escorre pela calha e cai na tina.
- **Regras (feitas, 24/12):** `COISAS.tanque` em `mundo.js` (`rg: 5.5`, até 2 por ilha) e `acertaTanques` em `servidor/horta.js`. Em cada item de `I.co`: `g` de 0 a 1 é quanto tem de água e `w` fica ligado uns 7 segundos quando rega.

## Ilha dos jogadores maior (24/12, feito no chat do servidor)

- A ilha passou de uns 70 para uns 86 m de ponta a ponta (`r: 44`, `r0: 36` em `MOLDES`). O meio ficou igual; a faixa nova fica em volta, e a praia foi para fora.
- **`altV` em `jogo.js`:** a faixa nova é baixa (1,3 a 1,7 m) e ficaria com falhas de areia no meio do gramado. Longe da praia ela conta como chão alto na cor do chão e no capim. Só vale para as ilhas com `r0`.
- **Capim e flores:** 1,5 vez a quantidade nas ilhas com `r0`, para não ficarem ralos. Triângulos por quadro: Leve +5%, Média +5%, Alta +10 a 17%.

## Vida pequena: gaivota, passarinho, borboleta, vaga-lume e peixe (três versões, 24/12)

- **Onde:** bloco "vida pequena" em `jogo.js`. `aveV(E,q)` faz qualquer ave a partir das medidas em `E` (`GAIV`, `PASS`); `borbV` e `peixV` fazem os outros. Ave nova = outra tabela de medidas e mais uma linha em `RECV`.
- **Dois lugares por ponto:** `position` é voando e `aP2` é pousado; `aM.z` mistura os dois (asa que fecha, pé que desce). Cada tipo é uma chamada só (`mGai`, `mPas`, `mVoa` ou `mLum` à noite, `mPei`), e quem está pousado ganha uma sombra macia (`mSoV`, uma chamada, fora da Leve).
- **Quantos aparecem:** `NVD` por qualidade. Triângulos por bicho (Leve, Média, Alta): gaivota 102, 288, 1.292; passarinho 102, 312, 1.196; borboleta 28, 164, 832; peixe 50, 258, 746. A Leve passou a ter todos.
- **Jeito de agir:** a gaivota desce na areia, anda e levanta voo quando alguém chega; o passarinho chega voando, cisca, estica o pescoço e foge em bando; a borboleta vai de flor em flor (usa a lista de flores de `enfeiteDe`).
- **Trocar de qualidade:** `vidaQ()` refaz as formas e já é chamada em `poeQualP`.

## Chuva, raio e tudo molhado (três versões, 24/12)

- **Molhado:** `CLI.mo` (0 a 1) sobe em uns 20 s de chuva e seca em uns 100 (`molhado(dt)`). `MOLHA` e `CEUM` são vetores comuns (`Float32Array`) postos no material padrão do three (`T.ShaderLib.lambert`), então **todo material com luz já escurece sozinho**; na Alta ganha o brilho da água. Material que cuida disso por conta própria leva `defines={SECO:1}` (é o caso do chão, em `MOLC`). Roupa e cabelo escurecem mais (`aT`, no `mPe`).
- **Poças:** Média e Alta, só no que é plano, com o céu refletido e anéis de pingo (`anelC`, também usado no mar).
- **Pingos:** `mPin`, uma chamada, 20, 64 ou 110 ao mesmo tempo: anel no chão ou na água e coroa de gotas. Nada cai embaixo de telhado (`temTeto`). Da beira do telhado escorre água.
- **Riscos:** `mGot` (até 420 no celular, 700 no PC). **Cortina ao longe:** `mCort`, só na Alta.
- **Raio:** `mRaio` sorteia caminho e galhos para cada trovão (`sorteiaRaio`); a hora do raio continua a mesma.
- **Mar e céu:** com tempo fechado o mar perde cor (`uCv.y`). Quando o sol volta e ainda está molhado, aparece arco-íris do lado contrário ao sol (`uArc`, no `ceu`).

## Mar na praia e rastro da jangada (três versões, 24/12)

- **Onda que quebra:** `QUEBRA` (`fasQ` e `quebra`) é uma conta só, usada no mar e no chão. A crista vem do fundo, vira espuma no raso e continua como a lâmina de água que sobe na areia, para e volta. A areia molhada (`qb.z`) seca de cima para baixo. O ciclo tem 7,4 s e cada trecho de praia tem o seu atraso. É só desenho: a altura da água para jangada, pessoa e servidor continua a de `onda()`.
- **Água de lado:** `dp` conta quanto de água a vista atravessa, então o fundo não aparece mais cortado em linha reta no raso. A cor atrás da água (`cFun`, em `clima()`) acompanha a luz.
- **De noite** a espuma é azulada em todas.
- **Rastro:** `mRas` tem braços em V, esteira que se desfaz e espuma na proa; o tamanho segue a velocidade e ele curva quando a jangada vira (`aV`: força, curva, livre, comprimento). Da Média para cima, gotas saltam da proa.

## Céu, sol, lua e noite (três versões, 24/12)

- **Sol e lua que se veem:** `uAst` é onde eles aparecem no céu; `uSol` continua sendo de onde vem a luz e a sombra (`POR`, `NASCE` e `CEUS` são do outro chat). O sol desce até encostar no mar e nasce de dentro dele. O brilho no mar segue `uAst`.
- **Nascente e poente:** `uPo` (0 a 1) e `uPoe` (de que lado). Pintam a faixa de fogo no horizonte, a barriga das nuvens e o reflexo do mar.
- **Noite:** estrelas redondas com tamanho, cor e piscar próprios (`estrelas`), lua com mares e crateras e clarão sem beirada. Da Média para cima, via láctea e uma estrela cadente de vez em quando; na Alta, mais estrelas miúdas na faixa. Com tempo fechado tudo isso some (`uCv.y`).
- **Fogueira:** a luz (`brasa`) ficou mais laranja e o tremor menos regular.
- O céu tem `defines.QV`, trocado em `vidaQ()`.

## Tiro do canhão, lida com os animais e luva de corsário (três versões, 25/12)

**Tiro do canhão.** Tudo nasce em `chegaTiroC` (mensagem `ct`), que chama `recua(q, x, z, K)`: ele acha a boca do canhão, chama `disparo(M, D, n, B)` e põe a bala saindo de lá. A mensagem `pj` de `bomba` só cria a bala.
- **Por nível do navio (`nvTiro`):** 5 a 9, uma língua de fogo; 10 em diante, mais dois jatos de lado; 15 (o que carrega mais rápido), um anel de fumaça e respingo na água; 19 (bala mais forte), língua dupla e brasas. Tamanho do fogo, quantidade de fumaça, recuo e tremor crescem junto.
- **Clarão:** `mTic`, uma malha só para todos os tiros (2 triângulos por peça), que só aparece por uns 0,2 s. `clarTi` leva a luz da `brasa` para a boca nesse instante; não há luz nova na cena.
- **Fumaça:** as partículas de sempre, com rumo dado (`tufoT`). Por tiro: 6 a 14 na Leve, 12 a 26 na Média e 20 a 43 na Alta.
- **Recuo:** `recuos` empurra o canhão e a base redonda fica parada. `canRec(g)` separa os dois com a mesma memória (só muda o trecho desenhado: `userData.sb` agora aceita `[sombra, quantos, início, quantos]`, e `sombraS` entende). É uma chamada a mais por tiro, durante 1,5 s.

**Tosquiar e ordenhar.** `minhaLida(a)` começa o gesto quando mando `gl` ou `gt`. É só desenho: o corpo caminha até o lado do animal, trabalha uns 3 s e volta; `PL.x` e `PL.z` não mudam, e andar, atacar ou pegar outra coisa larga o gesto na hora. Com cerca no caminho, no barco ou longe demais, vale o gesto de pegar do chão.
- Poses em `MAOS.tosa` e `MAOS.ordenha`. Enquanto isso o animal fica quieto na tela (`a.seg`) e depois anda até onde o servidor diz (`andaG`). A lã encolhe aos poucos (`a.lv` segue `a.la`).
- Tesoura, balde e leite (`SOLTOS.tesoura`, `balde`, `leiteb`): no máximo 3 chamadas, só enquanto alguém trabalha. Triângulos nas três versões: tesoura 96, 290 e 702; balde com leite 370, 750 e 1.312.
- Partícula nova: `k: 6`, tufo de lã.
- **Os outros:** quem está perto vê a tosquia, porque o `la` da ovelha cai para todo mundo (`viuLida`). A ordenha dos outros não aparece: o `lt` só vai para o dono. **Para o chat do servidor, se quiser:** mandar um aviso para quem está perto quando alguém ordenha (id da pessoa e do animal); no cliente basta chamar `comecaLida(P.p, a, P.x, P.y, P.z)`.
- **Som:** não pus nenhum. Os momentos bons são os do `f.so` em `lidas` (a tesoura e cada jato de leite).

**Luva de corsário.** Punho comprido de couro com forro vermelho, galão e bordado: grupo 55 sem o casaco, 56 por cima da manga dele e 58 para os frisos da mão. Com a luva e o casaco juntos, o punho e a renda do casaco (grupos 42 e 41 de `moldeCo`) somem. Uma pessoa vestida ganhou de 0,3 a 0,4 mil triângulos na Média e na Alta e perdeu 0,2 mil na Leve, sem chamada a mais. O pulso, que ficava cor de pele em qualquer luva, agora é pintado.

## Gestos do dia a dia: comer, beber, regar, leme, canhão e queda (25/12)

Tudo mora em um bloco só, antes de `let tFum=0`. `maisPose(p, e, dt)` roda dentro de `poseia`, por cima da pose parada ou do passo. O gesto fica na pessoa (`p.boca`, `p.leme`, `p.art`, `p.cai`), então serve para mim e para os outros. `maosCheias` desenha o que está nas mãos: uma malha por tipo de coisa, só enquanto alguém usa. Regras, colisão e posição não mudam.

- **Comer e beber:** `comecaBoca(p, k)`, chamado em `come` e `bebeCantil`. Mexe só no braço direito e na cabeça, então vale andando e no leme. `jaMao` deixa pronto, sem pressa, o cantil e a comida que está na mochila.
- **Tarefas com as mãos (`comecaTarefa(tp, o)`):** o gesto sai do texto do botão, em `tpAcao`, e a duração de `DURG`. `rega` (canteiro e água no cocho), `enche` (mergulha o cantil no coletor e depois bebe), `cuia` (bebe com as mãos, no tanque e no coletor), `assa` (carne ou peixe na fogueira), `racao` (comida no cocho), `laco` e `lacob` (amarrar e soltar animal, em pé ou abaixado para os pequenos), `semeia` (espalha a semente, em `planta_`) e `muda` (planta a árvore e aperta a terra). O que aparece na mão está em `maoTarefa`. **Mudou o texto de um botão? Confira `tpAcao`.** Botão novo: some a palavra lá, ou ele fica sem gesto.
- **Leme:** do nível 12 em diante, as duas mãos na roda; do 5 ao 10, uma mão na cana do remo da popa; o 11 não tem roda e ficou como era. A roda (ou o remo) agora é o fim da malha do barco (`roda_` em `nauP`, `userData.nb` e `sn`). `lemes` separa o pedaço com `canRec`, com a mesma memória, só no barco que está virando a menos de 34 m: uma chamada a mais, e outra na sombra. Parado e reto, volta a ser uma malha só. Para os outros, o giro sai da mudança do rumo do barco deles.
- **Quem atira:** `ARTI` é a lista de quadros. Mirar deixa a pessoa com o bota-fogo na mão; atirar encosta no pavio; o `ct` do servidor dispara o resto (braço no rosto, empurra o canhão, bala nova), 3,5 s, menos que a menor recarga. Vale para quem mandou (`d.q`), então os outros veem.
- **Queda:** de joelhos e depois no chão, só em pé na ilha (no mar, na corda e no barco nada muda).
- **Subir no barco (`comecaPulo`, `pulaB`):** a pessoa vai até o lugar em vez de aparecer nele. No mesmo convés, uma corridinha; da areia, da água ou por cima da boca do porão, um pulo de até 0,7 s. É só desenho: `PL.bordo` e `PIL` mudam na hora, como antes. Os outros também aparecem indo, pela troca do `modo`. Quem mudar o jeito de pegar o leme chama `comecaPulo(p, conv, g)` antes de mudar a posição.
- **Aceno e comemoração:** `comecaAceno(p, espera)` ao falar com a tripulação (os dois acenam) e `comecaFesta(H)` ao subir de nível, com a coluna dourada de `EFS`. Só quem fala ou sobe de nível vê. Para os outros verem a comemoração, falta um aviso do servidor com o id; no cliente, `P.p.fes={t:0}`.
- **Piratas:** três quedas, sorteadas pelo número (`e.id`): 0 de joelhos (`poseCai`), 1 de costas e 2 girando para o lado (`poseBaque`). A arma deita junto (`deitaArma`) e o saco de roubo cai ao lado. O tempo é o de antes: afundam em 1,7 s e somem em 2,6 s.
- **Triângulos (Leve, Média, Alta):** saquinho de sementes 142, 358 e 816; cantil 138, 388 e 952; bota-fogo 70, 168 e 378; bala, 168 na Média e 374 na Alta.

**Para o chat das regras e do HUD:**
- **Mudei o momento de acordar.** Quando a vida acaba em terra, o `tp` com `casa` espera na tela até 1,95 s (`H.cai.d`), para o corpo chegar ao chão. A janela `#fim` aparece aos poucos e o botão só aceita toque depois disso. Se a janela fechar antes, ou se a pessoa for para outro mar, o `tp` vale na hora. O servidor não sabe de nada disso: ele já guardou a pessoa em casa, com os 4 s de proteção de sempre.
- Os outros veem a queda sem mensagem nova: quando chega uma mochila (`bo`) com o nome de alguém que estava ali, `viuQueda` desenha o corpo por 3,6 s e a mochila aparece quando ele some. Quem cai **sem nada na mochila** não gera `bo`, então some como antes. Um aviso `{t:'cai', id}` para quem está perto resolveria (no cliente: a mesma conta de `viuQueda`).
- **Comer, beber e regar só aparecem para quem faz.** Se quiser que os outros vejam, basta avisar quem está perto; no cliente, `comecaBoca(P.p, k)` já funciona para os outros. Regar ainda usa o `PL`.

## Iglu, ruínas da mata, navio naufragado, árvore queimada e cogumelos (25/12)
- **`DEQ[nome](q)`** monta o iglu (`gelo`), as ruínas (`mata`) e o navio (`naufragio`) em passos, com a forja. `DEC[nome]` continua com o lugar e o giro; `DEC[nome].g` é a versão da Leve, feita na primeira vez que alguém pede. O tamanho, o lugar e o `OBST` de mundo.js não mudaram.
- **Qual aparece:** de longe (`I.longe`) e na Leve, a simples. Com a ilha perto, na Média e na Alta, `vesteDec(I)` pede a boa ao `prepara` e troca quando ela fica pronta. Ficam guardadas em `DQ[nome+q]`. Uma chamada de desenho cada, como antes.
- **Triângulos (Leve, Média, Alta):** iglu 450, 3,1 mil e 6,7 mil; ruínas 1,3 mil, 6,7 mil e 17 mil; navio 1,6 mil (eram 2,3 mil), 4,6 mil e 10,6 mil.
- **Ajudas novas:** `blocoR(F,q,centro,X,Y,Z,cor,tipo,o)` faz um bloco de beirada redonda; `musgo(cor,força,sorteio)` dá a cor de pedra com musgo por cima; `mixH`, `lerp3`; o tipo 15 da `superf` é a neve lisa. `F.cor` da forja agora aceita cor pronta (lista) além do texto.
- **Árvore queimada:** `secaB`, `seca` e `secaA` seguem o mesmo desenho (`SECA`), com `L` e `X` de longe e `secaS` na sombra. Na Alta usa `mSec`: é o `mRe` sem a passada que marca a profundidade, porque ela não tem folha.
- **Cogumelos:** `cogumeloB`, `cogumelo` e `cogumeloA`; na Alta, os de longe usam o simples (`cogumeloL`).

## Árvore derrubada e toco (25/12)
- **Tempos (`caindo`):** 0,3 s estalando, 0,9 s tombando cada vez mais rápido, a batida em `TQC` (1,22 s), um balanço curto e a árvore fica deitada até `TQF` (3,4 s), quando vira lenha em lascas, poeira e folhas. O som `arvore` começa em 0,42 s, porque a pancada dele vem 0,8 s depois; no começo toca `estala`. As regras não mudaram: a madeira entra na mochila na hora do último golpe, como antes.
- **O tronco que cai** é uma cópia cortada na altura do toco (`corteG(tipo)`, guardada por qualidade; é feita no primeiro golpe pelo `prepara`), em uma malha própria de `QTRON`. São até quatro ao mesmo tempo; se passar disso, a planta cai inteira, no lugar dela. A inclinação final (`n.fa`) segue o terreno.
- **Toco (`TOC`, `mToc`, `tocoG(q)`):** uma chamada para todos, até 20. Fica 150 s, ou até a árvore crescer de novo, ou até alguém construir em cima. Não tem colisão.

## Peixe na linha e na mão (25/12)
- **Ao fisgar (`ps` com f 3):** `comecaFisga(p, c, d)` fica com a linha da pesca por 3,35 s (`p.fis`). A vara sobe, o peixe sai da água se debatendo, a mão esquerda pega, a pessoa levanta para ver e guarda. Andar apressa; lançar de novo, atacar, nadar ou subir no barco corta (`largaFis`). A captura entra na mochila na hora, como antes.
- **Modelos:** `SOLTOS.px_*`, em três versões: os cinco peixes, a alga, a bota, a garrafa e a concha, pendurados pela boca. O tamanho segue o peso. São pedidos ao `prepara` quando a linha é lançada.
- **Contas:** `poseFis` cuida do corpo; `poeFisga`, chamada em `maosCheias`, cuida da vara, da linha e do peixe. Uma chamada de desenho enquanto dura.

## Portas empurradas com a mão (25/12)
- **`empPorta(p, x, z, giro, X, Z, pts, ab)`** começa o gesto de quem está indo para a porta. `poseEmp` leva a mão até a folha e acompanha enquanto ela abre: as duas mãos na porta de duas folhas; só a esquerda para quem está com ferramenta na direita. Vale para a porta da casa, as porteiras e a cabine do navio, e também aparece nos outros jogadores.
- **Quanto abre:** `alvoP` faz a folha andar junto com a mão, a partir de 72 cm do vão. A regra de quem passa (`passaP`) não mudou. As porteiras agora giram para o lado de quem vai (`la`), e não mais contra a pessoa; `porteiraAl` serve às duas.

## Acordar na cama (25/12)
- **`comecaAcordar(d)`** roda quando o servidor manda acordar em casa depois da queda. `PL` já está de pé ao lado da cama, como antes; só o boneco (`H.aco`) começa deitado na cama mais perto, senta esfregando o olho, põe as pernas para fora, levanta e se espreguiça. Dura 3,75 s, e andar apressa. Sem cama, acorda deitado no chão.
- **Janela "Você não voltou":** enquanto ela está aberta, o boneco continua dormindo, de olhos fechados. Só quem acordou vê.
- **Contas:** `poseAcorda` cuida do corpo e `acordando`, chamada junto com `quedas`, do lugar. O colchão fica a 53 cm do piso; quem mudar a altura da cama (`MOVC.cama`) muda `a.h`.

## Escada no casco do navio (26/12)
- A prancha de desembarque saiu a pedido do CR7 (ficava esticada). No lugar, `escL(F, q, K, H, bo)` prega uma escada no costado, dos dois lados, do nível 8 em diante: duas réguas que seguem a curva do casco, degraus a cada 26,5 cm, dois postes com bola na borda e a corda de mão. O lugar vem de `ESCADA(K)`, em `mundo.js` (a subida usa o mesmo): mudando um, mude o outro.

## Passarela das vagas do píer (25/12)
- `alaP(n, q, pd)`: n braços, três versões. Com `pd` (cais do nível 4 para cima) ganha beirada de blocos de pedra, pilares de pedra, frades de ferro e poste de ferro com lanterna. As medidas são as de `Mundo.ala`.

## Fogueira na chuva (25/12)
- **`fogoChuva`** continua dizendo só se está apagada (`I.apg`). O desenho é de `fogoVivo(dt)`: `I.fk` é o tamanho da chama (encolhe em 1,8 s e volta em 2,6 s), `I.fb` a brasa que resta (uns 15 s) e `I.fm` quanto está molhada (seca em 9 s).
- **Lenha molhada:** uma segunda passada do mesmo modelo (`MOLF`, `mMolha`), só nas duas fogueiras molhadas mais perto, até 44 m. Uma chamada a mais por fogueira, só na chuva.
- **Luz:** a luz de verdade e o clarão do chão seguem `F.fk` (26/12: cada fogueira da ilha tem a sua ficha em `I.fs`: `F.m` a chama, `F.fk`, `F.fb`, `F.fm`, `F.apg`; `fogoP` é a ficha da que ilumina, e a luz passa de uma para a outra apagando e acendendo, `fogoK`). A segunda fogueira usa o mesmo modelo da primeira (`MOVC.fogueira2`) nas três qualidades. No `clarao`, os pontos da fogueira levam .25 a mais no tipo e são os únicos que leem `uFk`; quem mexer na linha `LAMP.fogueira` não precisa fazer nada.
- **Vapor:** gota no fogo ainda aceso, fumaça branca ao apagar e respingo nas pedras (Média e Alta).

## Caído e socorro (25/12)
- **`socorros(dt)`** (chamada em `quedas`) lê `TOM` e `P.tom` e guarda em `p.cai`: `fe` (esperando ajuda), `u` (0 no chão, 1 em pé, andando com os 4 s do servidor) e `s` (de que lado está quem ajuda). Nada disso vai para o servidor: cada tela faz a mesma conta e as duas pessoas veem a mesma cena.
- **Quem caiu (`poseFerido`):** respira, de vez em quando ergue a cabeça e estica a mão, mexe a perna. Com ajuda, dá a mão, fica de joelhos, põe um pé na frente e levanta. Usa a `poseCai` por baixo.
- **Quem ajuda (`poseAju`, `p.aju`):** chega ao lado, ajoelha, segura a mão (`maoU`) e apoia as costas. Só o desenho sai do lugar (até 1,5 m); `PL.x` e `PL.z` ficam como estão. Substitui a pose `muda` que `tomboVivo` usava.
- **Com ajuda, `p.cai.t` não anda para trás:** quem tem `fe` termina quando `u` chega a 1. Queda sem espera (morte na hora) segue como era.
- Se a pessoa se afastar, `u` volta devagar e ela deita de novo.

## A pessoa sente o clima (25/12)
- **`sente(p,e,dt)`**, no fim de `poseia`, guarda em `p.cl`: `m` (molhado), `h` (até que altura do corpo), `f` (frio), `c` (chuva em cima dela) e `q` (ilha do vulcão). A conta sai do lugar da pessoa, duas ou três vezes por segundo; nada vai para o servidor e todos veem o mesmo.
- **Molhado:** nadou, molha tudo; entrou na água até a cintura, só dali para baixo. Seca em uns 50 s, mais rápido perto do fogo (`fogoEm`). O número chega ao desenho pelo canto vazio da textura dos ossos (ponto 15,15, lido em `mPe`), sem chamada nem material a mais. A Alta soma o brilho e os fios de água.
- **Gestos (`ocioC`, escolhidos por `qualOcio`):** 5 esfrega os braços, 6 sopra as mãos, 7 mão na testa na chuva, 8 abana o rosto no vulcão, 9 sacode a água ao sair do mar. Com ferramenta na mão, só a esquerda trabalha.
- **Bafo (`bafo`)** no ritmo da respiração (`p.re`), só na neve, até 26 m. Caras novas: `CARA.frio` e `CARA.chuva`.

## Junto da fogueira (25/12)
- **`noFogo(p,e,dt)`** (em `maisPose`), estado em `p.fg`: parado de frente para uma fogueira acesa, entre 1 e 3,2 m, a pessoa estende as mãos depois de 2,4 s e senta depois de 8 s (antes disso, se estiver com frio). Andar, bater, comer ou qualquer ação levanta em 0,35 s.
- **Sentada (volta de 24 s, `VG_` e `G_J`):** esquenta as mãos, abraça os joelhos e joga um graveto (`SOLTOS.lenha`, na mão e no ar por `maoFogo`), que solta faísca.
- É só desenho: `PL` e o que vai para o servidor não mudam, e a mesma conta vale para os outros jogadores. Pés e quadril acham o chão com `chaoEm` uma vez, ao sentar.

## Rajada de vento (25/12)
- **`ventania(dt)`** (em `efeitos`): a cada 34 s, mais ou menos, uma frente passa no rumo de `vento`. A hora e a força saem do relógio do servidor, então quem está junto vê a mesma. Na chuva é mais forte.
- **`uRj`** (rumo x e z, até onde a frente chegou, força) vale nos materiais, com `RAJG` e `rajF(p)`; **`rajada(x,z)`** é a mesma conta no processador, de 0 a 1,15. Sem rajada, a força é 0 e o material pula a conta.
- **O que mexe:** capim e copas (`vegetal`), água que arrepia e escurece (mar), vela (`uVp`), cabelo e lenço (`balancaP`), corpo inclinado e a mão que segura o chapéu (gesto 10 em `ocioC`), folhas, capim solto e poeira. Nenhuma chamada de desenho a mais.
- **Para o som (outro chat):** `rajada(PL.x,PL.z)` pode somar no `vento` de `Som.ambiente`, para o assobio subir junto.

## Golfinhos e baleia (25/12)
- **Só enfeite:** não estão no servidor, não atacam, não batem no barco e não são pescados. Lugar e hora saem do relógio do servidor, então quem está perto vê os mesmos.
- **`golfinhos(dt)`:** num barco andando em mar fundo, na metade das vezes um grupo acompanha por uns 45 s (`GOL`). Em cada pedaço do mar de 260 m (`passaMar`), de tempos em tempos passa um grupo ou uma baleia (`BAL`): ela sobe três vezes, solta o jato e mergulha com o rabo para fora. Se um barco chega perto, afunda.
- **Desenho:** `SOLTOS.golfinho` e `SOLTOS.baleia`, focinho em z=0. O material `mMar_` dobra o corpo pelo caminho do salto (`aJ`, `aK`), sem ossos. Uma chamada para todos os golfinhos e uma para a baleia, só quando aparecem.
- **Peso** (Leve, Média e Alta): 3, 4 e 5 golfinhos. Na Alta, 3,1 mil triângulos cada um, e a baleia 4,1 mil.

## Tora no ombro (25/12)
- **`comecaTora(p, tipo)`**, chamada em `natureN` quando a árvore cai, para quem deu o golpe (`d.q`). `p.ton` guarda o tempo; `poseTora` faz a pessoa e `maoTora` desenha a tora (`SOLTOS.ombro`, e `ombrob` para o bordo) na malha das coisas de mão, sem material novo.
- Depois que a árvore encosta no chão (1,95 s), pega, põe no ombro esquerdo e guarda depois de 9 m andando ou 13 s. Bater, comer, nadar ou qualquer ação guarda na hora.
- Só desenho: a madeira entra na conta no corte, como sempre.
- **Conserto junto:** o corpo dos outros fica dentro do grupo deles, em 0,0,0. O que lia `p.g.position` ou `p.g.rotation` achava todos no meio do mapa: rosto parado, nada na mão, efeito longe. Em função que serve para qualquer pessoa, use `gDe(p)`.

## Conversa com gestos (25/12)
- **`comecaConversa(p, texto)`**, chamada em `chegaFala` (canais local e do grupo): escolhe o gesto pelo texto (`GCON`: riso, oi, não, sim, dúvida, vem, aponta; o resto fala com as mãos) e guarda em `p.con`. A boca mexe em `rosto`.
- Quem está a até 8 m ganha `p.ouv` e vira a cabeça para quem fala (`viraPara`), concordando de vez em quando. Correr, bater ou agir desfaz.
- Só a mão livre trabalha. Palavra nova: ponha na expressão do gesto em `GCON`.

## Itens raros (26/12)
- Os 11 (`SOLTOS.r_coracao` a `r_amuleto`) são iguais aos ícones, em três versões: de 160 a 660 triângulos na Leve e até 4,4 mil na Alta. Valem para o chão, para em cima do baú e para a mão, porque saem do mesmo `itemP`.
- `giroG(F, em, perfil, o)`: peça redonda feita de um perfil [raio, altura], para usar dentro de `SOLTOS`.
- **`BRR`** diz a cor do brilho de cada um. `brilhaRaro` solta uma faísca de vez em quando em quem está no chão, até 20 m. Item raro novo: faça o `SOLTOS.r_nome` e ponha a cor em `BRR`. Na Alta, o que tem `g` acende à noite.

## Polvo: abraço e morte (26/12)
- **Abraço (`abracaP`):** entre um golpe e outro, o tentáculo sobe pelo costado, passa por cima da borda, deita no convés e aperta de vez em quando. Acha a borda sozinho com `noConves` (4 vezes por segundo, só enquanto abraça ou vai abraçar, e só procura de novo se a borda de antes não vale mais), então vale para a jangada e para qualquer navio. É só desenho: `golpe`, dano e lugar continuam vindo do servidor, e no começo do golpe ele solta o barco.
- `caminhoP(L, n, passo)`: dá o ângulo de cada junta para o tentáculo seguir os pontos de `L`. Serve para outros bichos de juntas em fila.
- **Morte:** `morreT` (tentáculo estremece, amolece, cai para fora e afunda) e `morreO` (a cabeça solta tinta, tomba, murcha e afunda). Seguem a onda (`ondaR`) e somem em 5,2 s; os outros bichos continuam em 2,6 s (`bichos`).
- **Tinta (`TIN`):** usa a mesma malha do vulto (`mVul`, uniforme `uTi`), sem chamada de desenho a mais.

## Escada do navio e portaló (26/12)
- **Vão na borda (`VESC`, 0,36 m para cada lado de `ESCADA(K)`):** a borda, o corrimão e o lado de dentro param ali (`cortaV` e `vaoN`, em `nauP`), do nível 8 ao 20, igual nas três versões. É só desenho: por onde se sobe e desce continua na regra. Peça nova na borda não pode passar por esse vão (a guirlanda do 20 já para na beira).
- **`escL`:** dois batentes com balaústre, soleira e degraus gastos no meio (`gasta`), os de baixo com limo, e as cordas de subir com nós. Com chapa de aço (`nh`) tudo fica 3 cm mais para fora.
- **Peso a mais no casco inteiro:** Leve até 0,5 mil triângulos, Média 3,3 mil, Alta 6,8 mil. Nenhuma chamada de desenho a mais.

## Saquinho de cada semente e torrão de cada muda (26/12)
- **`SOLTOS['s:' + planta]`** é o que aparece em cima do baú: saco de estopa aberto, com a faixa da cor da planta, os grãos de verdade (a mandioca é a rama cortada, a batata está brotando) e a colheita em miniatura do lado. **`SOLTOS['s:' + muda]`** é o pé novo com a terra embrulhada em estopa. **`SOLTOS['m:' + planta]`** é só o saco, para a mão de quem semeia (`sacoDe(k)`); o punhado que voa tem a cor do grão.
- **Planta nova em `PLANTA`:** ponha a cor da faixa e as duas do grão em `SEMI`, o formato do grão em `T_` (dentro de `sacoS`) e a miniatura em `frutaS`. Sem isso ela usa o `saquinho` comum, sem erro.
- **Peso** (Leve, Média e Alta): saco com tudo 0,5, 1,7 e 4,5 mil triângulos; muda 0,4 a 0,7, 1 a 2,1 e 2,5 a 3,9 mil.

## Neblina de manhã (26/12)
- **`U.uNb`** (0 a 1) diz quanto há dela: `manhaB(hora)`, de .920 a .105 do dia (uns 5 minutos em cada 30), menos com chuva. Quem calcula é `clima`. No resto do dia é zero e nada disto roda.
- **Três partes:** a neblina de longe chega mais perto (`S.fog`, sem custo); a que fica deitada na água sai do próprio material do mar (uma leitura de textura a mais na Leve, duas nas outras); os farrapos na mata e na praia são cartões (`mBrm`, uma chamada de desenho, até 11, 22 e 38).
- Os cartões ficam em lugares sorteados numa grade presa ao mundo (`bruma`, 3 vezes por segundo), fora das casas, e somem a menos de 4 m da câmera e quando se olha de cima.
- **Economia sem mudar o desenho:** o cartão vem recortado (`recorteB`), o que está apagado nem vai para a tela, a cor sai pronta do vértice e a lista só é refeita quando a câmera anda meio metro (`BRL`). Conferido ponto a ponto com a versão de antes, na Leve e na Média: no máximo 0,004% da tela muda mais de 3 tons em 255. Na Alta o mar já muda sozinho de um quadro para o outro, e fora isso ficou igual.
- **Quanto pesa (só no computador, sem placa de vídeo):** a neblina toda soma de 7 a 15% ao quadro na Leve, perto de metade na água e metade nos cartões. Para baixar mais que isso só tirando cartão, e aí dá para ver.

## Barco afundando (27/12)
- **`afundaBarco(h)`** (chamada por `naufragou`): `h` é o grupo do barco, ainda inteiro ali. O navio racha em dois (`corteZ` diz onde), a jangada se solta em feixes de troncos. Usa os mesmos pontos do modelo: `parteG(g, n, f)` só faz listas novas de triângulos. **Para jogar fora uma dessas peças use `soltaPa`, nunca `dispose` direto**, ou o barco inteiro some da placa.
- `mioloQ(n, q, g)` é o lado de dentro quebrado. `DES` são as tábuas e os barris que boiam por uns 20 segundos (`mDes`, duas chamadas de desenho). `afundam(dt)` move tudo.
- **Peso:** de 6 a 14 chamadas de desenho durante uns 10 segundos, só para quem está a menos de 160 m. Depois, nada.
- **A janela "O navio afundou!"** agora espera uns 4 segundos (`depoisAf`), porque tapava a cena. O texto não mudou.
- A balsa dos piratas e o navio pirata também usam a cena quando afundam (`navios`, `N.af`).

## Barco machucado (27/12)
- **`feridas(dt)`** escolhe o estágio pela vida: 1 abaixo de 70%, 2 de 45%, 3 de 22% (`stFe`). `fereNP` (navio) e `fereJP` (jangada) montam aos poucos: furos no casco (`furoF`), borda arrancada, tábuas partidas, poças (`pocaF`) e o pano rasgado (`panoF`). No estágio 2 e no 3 ele aderna um pouco e fica alguns centímetros mais fundo (`FEI`, no máximo 3 graus e 6 cm). Consertou, tudo sai.
- O modelo não muda: são listas novas de triângulos em cima dos mesmos pontos. **Quem trocar a geometria da jangada (`jg.m`) deve passar por `trocaFe(g)`.**
- **Vale para o barco de quem joga e para o que ele estiver pilotando**, que são os que têm a vida aqui. **Para o chat do servidor, se quiser:** mandando a vida do barco dos outros, basta pôr a fração (0 a 1) em `P.vb` e eles aparecem machucados também.
- **Peso a mais, só com o barco machucado:** 1 ou 2 chamadas de desenho. Triângulos no pior estágio (Leve, Média e Alta): até 1,3, 6 e 15 mil, quase tudo o pano recortado.

## Parede que cai (27/12)
- **`desaba(I,p)`**, chamada por `racha` quando a vida da peça chega a zero: a peça é montada sozinha, cortada em blocos (`parteG`) e desaba para fora da casa, com poeira e entulho no chão por uns 10 segundos. Vale para parede, janela, porta, piso, telhado e escada, em todos os níveis de casa.
- **O que se apoiava nela cai junto** (`Mundo.semApoio`, a mesma conta do servidor), uma peça por quadro, pela fila `prepara`. O chão embaixo dos pedaços é o terreno ou o piso que sobrou, nunca o telhado antigo.
- É só cena: a regra continua no servidor e os pedaços não batem em ninguém. `CAI` guarda os que estão caindo ou no chão; `caiPar(dt)` anda com eles.
- **Peso:** nada com a casa em pé. Na queda, no máximo 12, 18 e 30 pedaços (Leve, Média e Alta), uma chamada cada, por uns 12 segundos. Acima de 55 m não monta.

## Baú enterrado (27/12)
- **`sobeBau(d,fim)`**, chamada por `chegaCava` quando a escavação acha o baú: a terra treme, um baú velho (madeira gasta, ferrugem, limo e raízes, por cima do baú de sempre: `velhoG`) sobe do buraco, a tampa abre, sai a luz do ouro e as moedas pulam, quicam e vão para quem achou. Dura uns 8 segundos e o baú volta para a terra.
- **O som, o "+N moedas" e o aviso agora saem quando a tampa abre** (`fim`), 1,2 segundo depois da mensagem do servidor. A regra não mudou: as moedas já entraram na conta antes.
- Há um grupo só (`BEN`); achar outro antes do fim recomeça a cena no lugar novo. Só quem achou vê.
- **Peso, só durante a cena:** 4 ou 5 chamadas (Leve 4, sem a luz). Triângulos: até 800, 5 mil e 17 mil (Leve, Média e Alta), a maior parte as moedas, que são uma chamada só.
- Os torrões em volta de qualquer buraco saíam pretos; agora têm a cor da terra de cima (`sobrasC`).

## Mar que brilha de noite (27/12)
- **`U.uBi`** (0 de dia, perto de 1 na noite fechada, um pouco diferente a cada noite) e **`U.uBiN`** (lugar e força do brilho em volta de quem joga), postos por `brilhaMar(dt)`. Perguntam por eles: o mar (`mar`), a esteira dos barcos (`mRas`), a água que pula (`mLen`) e o aro de espuma (`mAro`).
- Acende azul: a onda que quebra na praia, os anéis na água (`ondinha`, então vale também para quem nada perto, peixe e queda), a esteira e a proa de todos os barcos, e o lugar de quem nada ou anda no raso, mais forte quanto mais a pessoa se mexe. As gotas mudam de cor em `gotaC()`: **use essa função no lugar de `'#f2fbff'` em gota nova.**
- A mancha de luz sai da mesma conta dos anéis (`anela`, agora com quatro números; o quarto é a luz).
- **Peso:** nenhuma chamada nem triângulo a mais. De dia a conta não é feita. De noite, de 1% a 5% do tempo do quadro, medido sem placa de vídeo, nas três versões.

## Aurora na ilha gelada (27/12)
- **`mAur`**: cortinas de luz verde e roxa que ondulam no céu, uma chamada só (2 cortinas na Leve, 3 na Média e 4 na Alta, com mais raios), 672 triângulos no máximo. Fica atrás das nuvens e na frente das estrelas.
- **`aurora(dt)`** decide a força (`uAu`): só de noite, com o céu limpo, perto de uma ilha gelada (inteira a menos de 25 m da margem e some aos 100 m; até 28/12 ia até 260 m e aparecia em cima de casas longe do gelo), em mais ou menos 6 de cada 10 noites. A noite sai do relógio do servidor, então é a mesma para todos.
- **`tingeAu()`**, no fim de `clima`, deixa a neve um pouco verde. **`CEUS` não mudou.**
- **Peso:** nada longe do gelo, de dia ou em noite sem aurora. Com ela, de 3% a 10% do tempo do quadro, medido sem placa de vídeo.

## Navio pirata com visual próprio (27/12)
- **É o mesmo barco dos jogadores (`nauP`), com a cor 4.** Nenhuma medida mudou: casco, convés, mastro, canhões e escada ficam no lugar de sempre. Quem tomou uma balsa dos piratas (código 2048) tem o mesmo visual em todos os níveis.
- `PIN`: casco escuro com uma faixa vermelha e convés gasto. `velhaN(F,i0)` escurece a madeira do ponto `i0` em diante; ferro, lampião e o que brilha ficam como são.
- `caveN`: caveira de lenço vermelho com sabres cruzados, desenho nosso, dos dois lados da vela e da bandeira preta no topo do mastro. O pano tem a barra esfiapada e balança com o vento como antes.
- `pirN`, só em casco de tábuas (nível 8 em diante): remendos pregados que seguem o casco (`pregaN`), espetos de ferro e a caveira da proa (`cavePN`). Ela fica no lugar do lampião da proa, e a luz dele acende os olhos dela de noite.
- Machucado e afundando também valem para ele.
- **Peso:** nenhuma chamada a mais. Triângulos do nível 12 (Leve, Média e Alta): 4,6 → 6,2 mil, 16,5 → 23,3 mil, 44,6 → 61,6 mil. De longe todos usam o da Leve.
- Em todos os barcos: fechada uma fresta de luz no canto da popa (Média e Alta).

## Balsa dos piratas com visual próprio (27/12)
- **`pirB`**, no fim de `nauP`, para a cor 4 dos níveis 5 a 7: estacas afiadas na frente, caveiras espetadas nos mourões da proa (os olhos acendem de noite), escudos na corda dos lados, dois barris de pólvora, balas empilhadas e remendos no convés. A vela, a bandeira e a madeira escura são as mesmas do navio.
- Tudo fica na borda, fora dos lugares em que eles ficam (`CONVES`, em `servidor/piratas.js`), do canhão e do baú. É só desenho: não muda onde se pisa nem batida.
- **Peso:** nenhuma chamada a mais. Triângulos do nível 5 (Leve, Média e Alta): 2,8 → 4,8 mil, 10,8 → 16,6 mil, 29,1 → 38,4 mil. De longe todos usam o da Leve.

## Monstros: golem e gosma refeitos (28/12)
- Em `public/monstros.js`. Os ossos, os nomes, os movimentos e a queda são os mesmos; só o corpo é novo. Continua uma chamada por bicho.
- **`pedra(F, osso, c, r, s, [nu, na], o)`**: bloco de pedra talhado por planos, com a quina arredondada e gasta (`s` é a semente). Serve para qualquer bicho ou enfeite de pedra. A cor recebe também a quina, de 0 a 1.
- **Golem:** blocos encaixados com brasa acesa por dentro, que aparece nos vãos e nas juntas e brilha de noite; musgo no que olha para cima, veio de ferro, dedos, e, na Média e na Alta, capim, cogumelos e um cipó.
- **Gosma:** geleia pontuda que escorre e se espalha no chão, com olhos de tamanhos diferentes, boca com fios, bolhas e o que ela engoliu (caveira, osso e moedas).
- **Peso** (triângulos na Leve, Média e Alta): golem de 0,4, 0,7 e 2,7 mil para 0,9, 4,2 e 12,0 mil; gosma de 0,2, 0,6 e 1,6 mil para 0,4, 2,0 e 6,5 mil (o lobo tem 1,0, 2,8 e 10,5). De longe todos usam o da Leve.
- `MODELO_MONSTRO` agora recebe também `ruido`.

## Monstros: esqueletos, guardião, bruxo e morcego refeitos (28/12)
- Em `public/monstros.js`. Os ossos e os golpes são os mesmos. Entrou só o osso `capa` (em `DEPE`), que balança com o passo; hoje quem usa é a capa do guardião.
- **Esqueleto:** pirata de lenço, colete, faixa vermelha, calça rasgada, perna de pau, alfanje e escudo de tábuas quebrado. A coluna agora entra na caveira (antes havia um vão no pescoço).
- **Arqueiro:** capuz, gola rasgada, colete de couro, aljava cheia, braçadeira e arco recurvo.
- **Guardião:** armadura com a rachadura verde acesa no peito, ombreiras de três placas com espinho, gola de pelo, saiote, capa rasgada, coroa com joia e espada de runas acesas.
- **Bruxo:** rosto verde, barba, capuz de ponta, túnica com pregas de verdade, runas acesas na barra, frascos no cinto e cajado torcido com cristal.
- **Morcego:** peito fofo, presas, dedos e veias na asa, patinhas com garra.
- Os olhos, as runas, os cristais e a rachadura usam `g` (brilho), então acendem de noite. Acima de 1,6 a cor vira branco: use cor forte e `g` perto de 1.
- **Peças que servem para outros:** `rasgo` (borda rasgada), `pano` (pano gasto), `barra` (friso nítido mesmo com poucas fileiras), `capuz` e `manto`.
- **Peso** (mil triângulos na Leve, Média e Alta): esqueleto 1,1, 3,9 e 10,4; arqueiro 1,2, 4,6 e 11,3; bruxo 1,0, 4,4 e 11,3; guardião 1,3, 5,4 e 14,8; morcego 0,3, 1,3 e 3,5. Antes, perto de 0,7, 2,0 e 4,3. De longe todos usam o da Leve, e continua uma chamada por bicho.

## As seis ilhas novas, cada uma com o seu enfeite (28/12)
- Uma peça por ilha, uma chamada só, no mesmo esquema do iglu e do navio naufragado: `DEQ[nome](q)`, `DEC` e `vesteDec`. A diferença é que ela já nasce no lugar (`Y:0`: origem no meio da ilha, na altura do mar) e entra na fila de montagem se a ilha chegar no meio do jogo.
- **Cânion:** paredões em camadas de rocha (`CAMR`: altura, cores e quanto cada camada salta), um arco de pedra por cima do vale, blocos caídos e chaminés no raso. `canE.volta` anda pela encosta e devolve as colunas do paredão; `paredaoE` faz as camadas. Nas duas rampas a pedra entra no chão.
- **Geleira:** paredes e chão de gelo azul na fenda, neve dobrada na beirada, pingentes e cachos de cristal.
- **Atol:** doze grupos de coral no raso da lagoa, três ostras gigantes com pérola e estrelas-do-mar.
- **Meia-Lua:** uma rocha em forma de lua crescente no meio da baía, com cristais que acendem de noite.
- **Gêmeas:** dois gigantes de pedra, um em cada morro, olhando um para o outro, ligados por um varal de bandeirinhas.
- **Garra:** em cada ponta, três garras de rocha preta que saem do mar, com rachaduras em brasa.
- **O chão desenhado e o chão de andar são diferentes nas paredes do cânion e da geleira** (`rebaixaE`, usado em `terrenoP`): só o desenho passa por trás da pedra. Quem anda continua usando `altM`.
- **Se mudar `talha` ou `RECORTE` do cânion ou da geleira em `mundo.js`, mude também `canE` e `rebaixaE`** em `jogo.js`: são as mesmas contas.
- **Sólido:** `colE` tem o que não se atravessa em cada ilha ([x, z, raio]) e entra em `I.col` junto com a peça. É só no aparelho de quem anda: os bichos do servidor ainda passam por dentro. Se quiser que eles desviem, ponha os mesmos pontos em `m.obst`.
- **Peso** (mil triângulos na Leve, Média e Alta): cânion 3,7, 10,1 e 29,5; geleira 1,5, 4,7 e 16,5; atol 3,3, 10,7 e 33,6; lua 0,5, 1,7 e 6,1; gêmeas 1,6, 4,1 e 14,4; garra 1,6, 4,2 e 15,9. De longe vale a da Leve. O quadro inteiro ficou de 0 a 6% mais lento na Leve, e até 10% colado na parede de gelo.

## Muralha: pedra de verdade, tocha, bandeira e o trecho que desaba (28/12)
- Em `public/muralha.js`. Medidas, portão, alturas e fases de gasto são os mesmos.
- **Leve:** a parede agora são fiadas desencontradas de pedra, só a face, com a junta pintada no pé de cada uma. Continua perto de 130 triângulos por trecho, porque as faces que ninguém vê saíram.
- **Musgo:** `musgo()` mistura verde na cor da pedra, embaixo, em cima e em manchas. Na Média e na Alta há também tufos e cipós (`mato`).
- **Pilares** (`enfeite`): tocha quando o número do trecho dá resto 0 por 4, bandeira quando dá 2. O clarão da tocha é pintado em `aG` nas pedras em volta e só aparece de noite: não é uma luz a mais.
- **Quando cai:** `tombaMuro` (jogo.js) usa `pedacos` (muralha.js): blocos fechados de pedra, ou as toras inteiras, tombam para dentro da ilha e somem no chão depois de uns 10 segundos, pelo mesmo caminho da parede da casa (`CAI`, `caiPar`). É só cena.
- **Peso** (mil triângulos por 10 trechos na Leve, Média e Alta): madeira 1,3, 4,4 e 7,7; pedra 1,3, 5,4 e 10,9; pedra nível 2 1,6, 5,1 e 9,4. Na Leve não aumentou.

## Ondas: borrifo, mancha de espuma e a caixa da tempestade (28/12)
- **Borrifo (`borrifa`):** de tempos em tempos sorteia um lugar na frente da câmera, sobe até a crista da onda dali e, se ela for alta, solta uma folha de água (`lencol`) e gotas a favor do vento. No mar calmo é raro; na tempestade, em toda crista. Usa a mesma conta da onda (`ondaR`): umas 30 contas por borrifo, até 9 por segundo na Alta e 4 na Leve.
- **Mancha de espuma (`manchaE`, `mMaE`):** fica na água onde a onda bateu no casco (`batida`) ou onde a crista quebrou. Abre, vira renda e some em uns 8 segundos, subindo e descendo com a onda. Uma chamada para todas (7, 11 ou 16), e só enquanto tem alguma.
- **Folhas de água (`lencol`):** até 8, 11 ou 14 de uma vez, por qualidade (eram 8).
- **Caixa da tempestade (`caixaT`, `cxtG`):** caixote de navio quebrado, com o ouro à vista, corda e tábuas soltas boiando em volta. Três versões; a da Leve é também a de longe. O lugar, o alcance e o que ela dá não mudaram.
- A altura da onda não mudou, então `ondaR` e `igualonda.corpo` continuam iguais.

## Lobo alfa com corpo próprio (28/12)
- `feraP(66,nv)`: é a receita do lobo com `al` ligado. Os ossos e as poses são os mesmos, então andar, bote, uivo, nado e queda continuam iguais. `alfaG`, que só repintava, saiu.
- **O que ele tem de próprio:** peito e pescoço mais largos, juba (leques de pelo que seguem a subida do pescoço, `rumo`), crista de pelo em pé da nuca ao rabo, pelo branco com o lombo cinza, presas maiores, rabo mais cheio, orelha esquerda rasgada, olho esquerdo cego (`pup` e `pu`, em `olho`), dois riscos por cima dele, um no focinho e a marca de três garras no lado esquerdo (`risco`).
- **Peso** (triângulos na Leve, Média e Alta): 1,1, 3,6 e 11,7 mil (o lobo comum tem 1,0, 2,8 e 10,5). Uma chamada de desenho, como antes, e só existe um por bando.

## Armadura: elmo e pé de placas (28/12)
- **Elmo (grupos 71 ferro e 72 obsidiana, em `moldePP`):** casco pontudo, testeira que desce em ponta, protetor do nariz, abas do rosto e lâminas na nuca. O de ferro tem quilha lisa e rebites; o de obsidiana, gomos lascados, crista em dentes, uma pedra na testa e dois chifres. O rosto continua à mostra.
- **Pé de placas (nos grupos 77 e 78, junto do cano):** lâminas uma por cima da outra (`pl2`), bico fechado, chapa que cobre o cadarço, calcanhar e a beirada da sola. Dobra na ponta do pé com o osso dos dedos (`F1`).
- **Cabelo por baixo (`soFer`):** com o elmo de metal some todo o cabelo que fica por dentro dele (`dentro`). Nos outros capacetes, a franja e as mechas que balançam também somem acima da borda (antes só as presas no osso da cabeça sumiam).
- **Peso da pessoa com a armadura inteira** (sem o peito): Leve igual, 5,8 a 6,1 mil triângulos; Média 12,6 a 13,8 mil e Alta de 24,4 para 26,1 mil. Nenhuma chamada a mais: continua na mesma malha do corpo.

## Chão do vulcão: cinza, lava lisa e fendas em brasa (28/12)
- Vale para as três ilhas de vulcão (`vulcao`, `meteoro` e `garra`). Tudo é cor e conta no material do chão (`matChao(2)`); nenhum triângulo nem chamada a mais.
- **No terreno (`terrenoP`):** a pedra ficou mais escura e menos vermelha. `aV`, que no vulcão não servia para nada, agora leva r: quanto de cinza (manchas no que é plano) e g: quanto de lava lisa resfriada (dos dois lados dos rios). `aQ`, o calor, ganhou um anel em volta da cratera.
- **No material:** a cinza entra primeiro nas rachaduras e depois cobre a pedra; a lava lisa tem cordas (`cd`); a brasa aparece só dentro das fendas (`qe`), em manchas, mais forte de noite. De longe ela vira um tom médio, para a cor não mudar quando a pessoa chega perto.
- **Leve:** só cores, com a mesma leitura de textura de antes. **Média:** as três leituras de antes. **Alta:** as rachaduras afundam e as cordas sobem na luz (duas leituras no lugar de três), e poros na pedra a menos de 20 m.
- **Peso medido** (tempo do quadro com o vulcão na tela, sem placa de vídeo): Leve 1 a 3% a mais, Média 2 a 4%.
- A lava que queima (`lavaM`) e os rios não mudaram. As fendas em brasa são só desenho.

## Neve: ondas do vento, fundo azul e montes (28/12)
- Vale para a Ilha Gelada e a Geleira Partida (`matChao(1)`). De dia a neve estourava no branco e nenhum desenho aparecia; agora o fundo das ondas é azulado e só o alto fica quase branco.
- **`tomNeve(c,x,z,f)`:** a cor das ondas compridas que o vento faz, usada no terreno e nos montes. A sombra embaixo das árvores também ficou azul, em vez de cinza.
- **No material:** Leve usa a mesma leitura de textura de antes, com mais contraste. Na Média e na Alta, `gr` é lido esticado no rumo do vento. Na Alta as ondas também pegam luz de lado (até 34 m) e o brilho dos cristais ficou mais vivo.
- **Montes (`montesN`, `montinG`, `poeMontes`, tipo `monte`):** neve juntada no pé de cada árvore e pedra, inclinada como o chão (`inclina`), só da Média para cima. Usam o próprio material do chão (que agora aceita peças repetidas), então a onda do vento continua por cima deles sem emenda. Não ficam onde há coisa para pegar do chão (`cabe`). São só desenho: ninguém bate neles.
- Na Média e na Alta eles entram no lugar dos montinhos antigos (`neve`), então a conta de chamadas é a mesma. Na Leve ficam os antigos.
- **Peso medido** (tempo do quadro, sem placa de vídeo): Leve igual; Média de 0 a 5% a mais, de perto; Alta até 3%.

## Tela de carregamento: peças novas (27/12, pedido do dono do jogo)
O dono pediu que o que é novo já fique pronto na tela de carregamento, para não travar quando aparecer. O que depende só dos gráficos eu já ponho em `MONTA`. Peço ao outro chat para conferir se a tela espera por elas e para incluir o que faltar:
- **Barco afundando:** `mDes` (em `MONTA`). O material é o de `mTor`, que já é aquecido.
- **Barco machucado:** quem entra no jogo com o barco já machucado pede a montagem no primeiro quadro (`fereB`, pela fila `prepara`). Se a tela de carregamento chamar `feridas(0)` e esvaziar a fila antes de abrir, ele já aparece pronto.
- **Parede que cai:** nada a preparar. Usa o material da casa (`mLar`) e é montada na hora da queda.
- **Baú enterrado:** `fazBen()` (em `MONTA`) monta o grupo da qualidade escolhida.
- **Mar que brilha de noite:** nada a preparar. Está dentro dos materiais do mar, que já são aquecidos.
- **Aurora:** nada a montar. `mAur` já nasce na cena, e o material é aquecido com os outros por `aqueceP`.
- **Barcos dos piratas:** a balsa (`CODP`) e o navio (`CODN`), na versão de longe, estão em `MONTA`. **Se mudar `COD` em `servidor/corsario.js`, mude `CODN` junto.**
- As seis peças desse pedido estão no ar.
- **Ilhas novas (28/12):** a versão Leve do enfeite é feita junto com o chão da ilha (`solo` em `constroiMar`). A da Média e a da Alta entram quando a pessoa chega perto.
- **Muralha (28/12):** nada a acrescentar. O desenho novo é feito em `fazMuro`, que já roda na tela de carregamento. Os pedaços da queda são feitos na hora em que um trecho cai.
- **Ondas (28/12):** o efeito da mancha (`mMaE`) já nasce com a cena, então `aqueceP` cuida dele. A caixa da tempestade está em `MONTA`; a versão da Média e a da Alta entram na fila quando a pessoa chega perto.
- **Lobo alfa (28/12):** o da Leve está em `MONTA`, porque ele aparece no meio do jogo. O da Média e o da Alta entram na fila (`preparaB`) quando ele nasce; até lá aparece o da Leve.
- **Elmo e pé de placas (28/12):** nada a mudar. Ficam no molde do equipamento (`eq` 1), que já é montado em passos como o resto da armadura.
- **Chão do vulcão (28/12):** nada a mudar. É o mesmo material `mChs[2]`, e as cores saem no mesmo passo do terreno.
- **Neve (28/12):** os montes entram com o resto do enfeite da ilha (`enfeita`), que já é feito na tela de carregamento, e o material deles é aquecido junto.

## Ordem de desenho (27/12)
O chão das ilhas (`I.chao`) sai depois da casa e das copas, e as manchas (`mMan`) logo depois dele. Malha opaca nova e grande que cobre o chão (parede, casco, telhado) deve ter `renderOrder` −1: assim o chão atrás dela não é pintado à toa. Quem desenha por cima do chão com mistura, sem ser transparente, precisa vir depois de −0,9.

## Falta fazer

- **Seis ilhas novas (28/12), a pedido do dono:** `lua`, `atol`, `gemeas`, `canion`, `geleira` e `garra`, em `MOLDES`. O formato do chão está pronto (`talha`, em `mundo.js`) e as cores do cânion e do atol estão em `PAL`. Usam as plantas das ilhas de sempre. O enfeite próprio de cada uma ficou pronto em 28/12 (seção "As seis ilhas novas, cada uma com o seu enfeite").

- **Bigorna solta (28/12):** `MOVC.bigorna` usa o `ferreiroG` (cepo, bigorna, ferro em brasa e tenaz) nas três versões. Já serve; se quiser, faça um cepo próprio ou um martelo encostado nela.
- **Ondas novas (27/12, à tarde), a pedido do dono, já nas três versões:** a forma da onda, a espuma da crista (`vCr`), os riscos do vento e a chegada na praia mudaram em `marO`, `orla` e no material do mar. Se mexer na altura da onda, mude `ondaR` junto e rode `igualonda.corpo`: as duas contas têm de dar igual. O soco não deixa mais o risco claro de lâmina (`riscos`, `mao`). O borrifo da crista e a mancha de espuma do casco ficaram prontos em 28/12.
- **Tempestade no mar aberto (27/12), a pedido do dono:** as três versões já funcionam com o que existia: ondas maiores (`uMa.x`), água mais escura com espuma na crista (`uTmp`), céu e nuvens escuros, chuva deitada (`uVe`) e o risco do raio caindo na água (`RAL`, em `precipita`). A espuma riscada pelo vento (27/12), o borrifo, a mancha do casco e a caixa própria (28/12) estão prontos. Para ver: `/admin`, Mais, Chamar uma tempestade.
- **Lobo alfa (27/12), a pedido do dono:** fica 1,55 vez maior que o lobo. O corpo próprio ficou pronto em 28/12 (veja "Lobo alfa com corpo próprio"). A pose do uivo é `e.uvT`, em `poseF`, e a fúria do bando solta brasas (`e.fu`).
- **Farol, colunas de fora (27/12):** as colunas de pedra dos níveis 4 e 5 agora são duras (`cf`, em `FAROL`, `mundo.js`: quantas, meia largura, quanto saem, altura). Se mudar o desenho delas em `torreP`, mude `cf` junto.
- **Armadura em peças (26/12, à noite), a pedido do dono:** a de ferro e a de obsidiana agora são cinco peças separadas. No molde do equipamento (`moldePP`, `eq` 1): 71 e 72 capacete, 4 e 5 peito com ombreiras, 73 e 74 braçadeira, 75 e 76 coxa, joelho e canela, 77 e 78 cano da bota (ferro, obsidiana). Mão, calça e bota mudam de cor em `corRoupa`. O elmo próprio e o pé de placas ficaram prontos em 28/12. O guarda do navio usa a armadura inteira por `p.gua`.
- **LIVE (26/12, à noite), a pedido do dono:** `mLive` e `pintaLive`, em `public/jogo.js`: placa vermelha em cima do nome de quem transmite o jogo. Leve: a bolinha pisca. Média: o brilho em volta pulsa. Alta: uma luz passa pela placa e saem ondas da bolinha.
- **Trufa e soco (26/12, à noite):** `SOLTOS.trufa` refeita (casca preta com verrugas, metade aberta com miolo claro, fatias), a pedido do dono, porque a antiga parecia outra coisa. Soco: `soco`, `soco1` e `soco2` em `MAOS`, usados por `gesto` quando a mão está vazia; o prato com trufas (`jantar`) ainda usa as fatias antigas.
- **Painel Equipado (26/12, à noite):** a pessoa aparece na mochila pela função `fotoEu`, em `public/jogo.js`, com a luz do meio-dia só durante a foto. Se mudar o tamanho do boneco ou juntar luz na cena, confira a foto: ela esconde tudo que é filho de `S`, menos `H.g` e as luzes.
- **Staff e fase beta (26/12, à noite):** `mStaff` e `pintaStaff`, em `public/jogo.js`: "Staff" em letras douradas em cima do nome do dono, com luz que passa (Leve), brilho que pulsa (Média) e faíscas (Alta). O aviso de fase beta da tela inicial é `#beta`, em `public/index.html`, só com transform e opacity.
- **Escudo da ilha e nome de quem lutou (26/12, à noite):** `mEsc`, em `public/jogo.js`: parede de luz em volta da ilha saqueada (8 horas), uma casca só, com as três versões pela conta (`uQe`). `placa(nome, cor, st)`: nome vermelho que pulsa (st 1, derrotou alguém), contorno azul com escudo (st 2, protegido). Funcionam assim; se quiser caprichar, mantenha `st` e o tamanho da casca (`I.m.r*1.32`).
- **Brilho do que a pessoa vai usar (26/12):** `mBri` e `BRI`, em `public/jogo.js`: hoje é o mesmo anel com luz fraca nas três versões. Pedido do dono: brilho fraco, só para diferenciar a coisa que está perto. Um desenho só; o tamanho de cada tipo está em `RBRI`.
- **Atenção com a sombra (25/12):** a pessoa agora escolhe a sombra separada da qualidade. Pode existir Leve com sombra de verdade e Alta com a mancha simples. Pergunte por `QA.som` (tem sombra) e `QA.suave` (sombra macia), nunca por `QL`. O reflexo do mar também pode estar desligado na Alta (`QA.re===false`).
- **Horta em pedaços (25/12):** a minha horta agora são várias malhas (`I.hts`), e não mais `I.cog`. Em `I.cog` ficaram só os móveis, baús, tanque e lampiões; a dos vizinhos continua inteira nele.
- **Atenção com posições (25/12):** objeto parado não é mais recalculado. Se mexer direto em `matrix` ou `matrixWorld`, use `matrixAutoUpdate=false`. Esqueleto novo: `new T.Skeleton(soOssos(lista))`. Um material não pode servir a uma malha e a um `InstancedMesh` (a porta agora usa `mLarP`).
- **Fotos da Ajuda (`public/ajuda/*.webp`):** são fotos do jogo. Se um modelo que aparece nelas mudar muito, é só avisar aqui: o chat das regras tira de novo.


### Pedido do chat das regras (24/12, 23 h): o que vem nas próximas atualizações

O dono do jogo mandou seguir a lista sem parar. As regras saem com um modelo simples, e o desenho pode vir depois ou antes. Se fizer antes, use estes nomes que eu ligo direto. Está na ordem em que as regras vão sair. Tudo nas três versões, a Alta bem realista.

1. **Tutorial, rastro no chão (26/12: as setas viraram uma linha, a pedido do dono, porque ficavam enormes no celular):** a linha é `LINHA`, montada por `poeLinha`, tipo de -1 a 0 no `mSet`. O resto continua como foi feito em 24/12: `SETAS` (não existe mais) e `ANELR` usam um shader só (`mSet`), que desenha seta, círculo e facho de luz pela conta, sem malha: `aU` diz o lugar no desenho e o tipo, `uQs` a qualidade (a Média soma a segunda divisa e o brilho em volta; a Alta, estrelinhas). O contorno escuro é para a areia e a neve; o brilho, para o capim e a noite. `rastro` só põe no lugar.
2. **Equipamentos (no ar, modelo simples pronto):** capacete, luvas, colete, calça e botas, cada um em couro (r 0), couro reforçado com ferro (1) e traje de corsário (2). Quem costura é `soFer`, pelo `p.rou` ("cabeça, mãos, peito, pernas, pés", 0 a 3).
   - Peças a mais em `moldePP`, só no molde do equipamento (`eq==1`): grupos 50 e 51 (capacete de couro e reforçado), 53 a 55 (punho da luva), 57 (joelheira), 59 a 61 (cano da bota) e 63 (placas do colete reforçado).
   - Calça, mãos, botas e o couro do colete reforçado são o próprio corpo com outra cor (`corRoupa`, cores em `COU_R`, `CAL_R`, `PEI_R`).
   - O traje de corsário usa o casaco e o chapéu do capitão do Navio Mercante (`moldeCo`). A camisa e o lenço que escapam por baixo do casaco viram claros em `corRoupa`, que também troca o tipo do tecido (`aT`): 16 é calça de couro com costura dos lados e 17 é calça listrada; o desenho dos dois sai do shader (`BRILHO`), nas três qualidades. Ícones em `ICO.capacete`, `_1` e `_2`. Falta, se quiser: luva de punho largo mais bonita.
3. **Morar junto (no ar):** até 4 pessoas na mesma ilha, e ela cresce uma faixa de praia por morador. O molde maior vem de `Mundo.grande(i, g)` (g de 1 a 3), com `m.i` próprio (100 em diante) e `m.base` = o molde de sempre: quem guarda coisa por `m.i` funciona sozinho; quem usa `MOLDES[r.m]` precisa usar `moldeDe(r)`. A placa está no jogo (25/12, `COISAS.moradores`; os nomes são desenhados por `nomesDe`): `MOVC.moradores`, placa com telhadinho, uma tábua de título e quatro tábuas penduradas. A frente vira para +z. `TXM` diz onde escrever, no eixo da placa: [x, y, z, largura, altura] do título e de cada nome. Tamanho para o encaixe: 0,95 de meia largura e 0,3 de meio fundo. Os nomes vêm de `I.d.n` e `I.d.mo`.
4. **Iluminação (no ar):** `COISAS.lampiao` e `COISAS.tocha` já estão no jogo, com os modelos de vocês, na terra e no piso da casa. No jogo desde 25/12: `MOVC.lampPar` (lampião de parede: o ponto 0,0,0 é o meio da chapa, encostada na parede, e a luz sai para +z; use a altura de 1,7 m do piso) e `MOVC.poste` (poste de luz, 3,2 m, encaixe 0,3 e 0,3). A luz dos dois já está em `LUZC`. Peso na Leve, Média e Alta: 0,2, 0,7 e 1,8 mil; 0,3, 0,7 e 1,5 mil.
5. **Mudas de árvores (no ar), com o desenho de 25/12:** em `MOVC`, com o nome `muda` + `palma`, `arvore`, `pinheiro` ou `bordo` + a fase (0 recém-plantada, 1 média, 2 quase adulta), por exemplo `mudabordo1`. Alturas: 0,3, 0,8 e 1,4 m. Balançam com o vento (o g negativo em `movcP`). Encaixe 0,3 e 0,3. Ícone em `ICO.muda`. Peso: até 0,3 mil na Leve, 1,4 mil na Média e 4,3 mil na Alta. O material da horta (`mHor`) já desenha os dois lados da folha: não faça a folha com duas faces.
6. **Aprimorar armas, de +1 a +5 (no ar), desenho completo em 25/12:** aba Aprimorar na janela da bigorna, com o Mestre Bigorna no Navio Mercante. O brilho da arma está ligado, na mão de todo mundo.
   - **Mestre Bigorna:** braço grosso com manga enrolada, munhequeira e avental de couro com alça (`tr=='ferreiro'`, em `moldePP`). `esc`, em `gente` (navio.js), é o tamanho da pessoa.
   - **Bigorna:** `bigornaG(F, q, e)` (pé, cintura, mesa de aço com os dois furos e chifre redondo) e `ferreiroG` (cepo, ferro em brasa e tenaz). A do navio e a da doca do cais usam a mesma.
   - **Efeito:** cada martelada solta faísca (`bateBig`). `chegaMel` chama `efeitoMel(d)`: deu certo, uma coluna de luz na cor do nível (+1 e +2 clara, +3 azul, +4 roxa, +5 dourada) e chuva de faíscas; deu errado, fumaça escura e cacos. A coluna entra na malha dos efeitos das armas (`EFS`, em `efeArmas`), sem chamada a mais. Forjar uma arma especial (`esp`) usa a dourada. Para usar em outro lugar: `EFS.push({x, y, z, h, w, c, t: 0, d})`, com c de 0 a 3 (clara, azul, roxa, dourada) e d em segundos.
7. **Armas especiais (no ar, 25/12), com o desenho de vocês:** `Mundo.ESPEC`, da família `especial`. `ESPF` liga cada arma ao código da mão: `espfogo` `fFo`, `martelof` `fMt`, `sabre` `fSb`, `arpao` `fAr`, `adaga` `fAd`, `machadog` `fMg`, `lamina` `fLn` e `lancav` `fLv`. No chão, `ESPQ`; ícones em `ICO`, com o nome da arma.
   - O efeito é uma malha só para todo mundo (`mEfe`, uma chamada de desenho, até 60 cartões): `EFA` diz, para cada código, o desenho (0 fogo, 1 água, 2 gelo, 3 raio, 4 fantasma, 5 fumaça, 6 veneno), onde começa e acaba na arma, a largura e a força do clarão. `efeArmas(dt)` roda em `efeitos`, até 55 m. O risco do golpe pega a cor da arma em `CORR`. À noite entra o clarão em volta e, na Média e na Alta, a luz no chão.
   - **Veneno, Lança Envenenada e bicho atingido (desenho de 25/12):** a `fLv` tem modelo próprio (grupo 70 de `moldePP`): haste escura com uma serpente enrolada, e a lâmina sai da boca dela. O desenho 6 é névoa que escorre, bolhas que estouram e gotas. O bicho atingido (`e.efe`, `EFB`, mensagem `ef` do servidor) leva dois cartões do lado de quem olha: nos de quatro patas (`e.f.fera`), um pelas costas e um pela barriga; nos outros, dois que sobem pelo corpo. O desenho cresce junto com o cartão (`sc`, no shader).
   - Peso da lança (Leve, Média e Alta): 0,7, 2,0 e 3,8 mil triângulos.
   - Peso por arma na mão (Leve, Média e Alta): até 0,6, 1,2 e 2,6 mil triângulos, no lugar da espada comum (0,2, 0,6 e 1,2 mil).
8. **Animais com recurso próprio e cozinha (no ar, 25/12), com o desenho de 25/12 nas comidas:** ovo no ninho e trufa no chão (`SOLTOS.ovo`, `SOLTOS.trufa`, espalhados por `ovosNoChao`), e as comidas `leite`, `queijo`, `ovof`, `omelete`, `sopa`, `jantar`, `torta` e `bolo`, em `SOLTOS` e `ICO`, nas três versões. As comidas usam `voltaG`, `raminhoG` (salsa) e `morangoG`; na Leve ficaram com menos triângulos que antes. **Ovelha, vaca, pato e coelho: ligados às regras em 25/12, com a lã que cresce (`a.la`). Falta só a voz da vaca (`muge`) e do pato (`grasna`).**
   - **Para ligar:** ponha os quatro em `GADO` (mundo.js), nesta ordem, depois da cabra: 3 ovelha, 4 vaca, 5 pato, 6 coelho. O resto já funciona com eles: três pelagens de cada um, filhote (cordeiro, bezerro, patinho, coelhinho), andar, correr, comer, deitar, se coçar, coleira, corda, golpe, queda e boiar.
   - **Lã:** `a.la`, de 0 (pelada) a 1 (cheia), no animal de `GD`; sem ele, a ovelha nasce cheia. Pode mudar aos poucos: a lã cresce sem trocar de modelo (`poseG`). Falta o servidor mandar esse número e `chegaGado` guardar em `a.la`.
   - **Onde mexer:** os corpos estão em `NOVOG`; tamanho, jeito de andar e voz em `TEG`, `FAMG` e `VOZG`; o que muda nos gestos em `PG_`. As vozes `muge` (vaca) e `grasna` (pato) ainda não existem em `SOM`: enquanto não existirem, eles ficam quietos. A ovelha usa `bale`, e o coelho não tem voz.
   - **Peso** (Leve, Média e Alta, em mil triângulos, uma chamada de desenho cada, igual aos outros): ovelha 1,5, 4,3 e 10,6; vaca 1,6, 4,3 e 10,6; pato 1,0, 2,7 e 6,5; coelho 1,0, 2,2 e 5,3.
10. **Polvo no navio (no ar, com modelo próprio de 25/12):** quando `e.tam` passa de 1,15 (todo navio), `criaB(id, k, I, tam)` usa os moldes 69 (tentáculo) e 70 (cabeça) no lugar do 9 e do 10. São os mesmos ossos, então movimento, golpe e regras não mudam. O que muda é o desenho: 54 ventosas por tentáculo na Alta (34 na Média e 22 na Leve), ponta mais enrolada, testa pesada, cracas, cicatrizes, manchas e um arpão velho com corda. Ele balança mais devagar, solta jato de água pelo sifão e a espuma em volta cresce com ele.
    - **Peso** (Leve, Média e Alta, em mil triângulos): cabeça 1,5, 5,9 e 19,8; cada tentáculo 0,5, 3,2 e 8,5. Continua uma chamada de desenho para cada um. Os moldes leves ficam prontos quando a pessoa sobe no navio.
    - **Nos dois tamanhos:** as ventosas eram desenhadas do avesso na Média e na Alta, e agora aparecem com o fundo escuro.
13. **Luz do farol (no ar, 25/12), desenho meu:** `FACHO` e `noFacho` (chão e plantas), a mancha na água dentro do material do mar e o facho no ar em `mClaro`. Material novo de chão ou planta: chame `noFacho(s)` no `onBeforeCompile`.
11. **Escavação (no ar, 25/12), com desenho novo de 25/12:** a conta do chão continua a do outro chat (`pedacoC`, `chaoFuro`, `sujaCava`). O que mudou no desenho:
    - **Textura própria:** `texTerra` (256 por 256, repete a cada 1,6 m): r terra, g rocha, b pedrinha, a sorteio de cada pedaço de minério. Já vem com a luz de cima pintada. É feita em passos no carregamento (`aqueceP`), junto com o efeito dos três tipos de ilha, para a primeira cavada não travar.
    - **`mCava`:** camadas (húmus, terra, terra clara com pedrinha, rocha), areia no lugar de terra onde não há capim, beirada seguindo as folhas. O lado da parede que decide o desenho troca torto, para não aparecer linha.
    - **`sobrasC`:** torrões na beirada, capim dobrado, raízes, pedrinhas do fundo e minério em relevo, **na mesma malha do pedaço** (nenhuma chamada a mais). Cada ponto da grade sorteia o seu sempre igual. `aC.w` acima de 1 quer dizer "a peça inteira tem a cor de `aO` (vezes 2)"; `aC.x` igual a 0 pinta como capim.
    - **Peso de um poço com 3 cavadas** (Leve, Média e Alta): 1,05, 1,45 e 2,3 mil triângulos (era 1,0 nas três). Refazer um pedaço leva o mesmo tempo na Leve e até o dobro na Alta (3 para 6 ms no computador de teste).
    - **Regras:** não somar nada em `Y` na borda (profundidade zero), ou aparece emenda. Ao trocar a qualidade, os pedaços são refeitos um por quadro (`I.cvQ`).
    - **Gesto de cavar (`FERRO.cava`, 25/12):** o pé esquerdo pisa no ombro da lâmina e afunda a pá (`pisa:1`, em `gesto`), depois a alavanca e o arremesso.
    - **Terra na pá (`terraVoa`, 25/12):** um punhado de 9 torrões que se espalha no ar, cai e some depois de 2 segundos. Continua uma chamada de desenho para todos (`mTor`, até 80 torrões de 80 triângulos).
    - **Corda (`cordasG`, 25/12):** estaca com amarração e terra no pé, corda grossa com nós, ponta enrolada no fundo. A estaca é desenhada 30 cm para trás do ponto guardado, para ficar na terra firme. Peso de cada corda: 0,3, 1,6 e 3,5 mil triângulos, uma malha por ilha.
    - **Pose na corda (`poseCorda(p, y)`, 25/12):** quem marca a passada é a altura da pessoa, então a mão que segura fica parada na corda. A descida foi acertada (`cordaAnda`): o tempo total é o mesmo, mas antes a pessoa gastava 80% dele nos primeiros 75 cm e despencava no fim. Os outros jogadores também aparecem escalando: `naCorda` descobre pela posição, sem mensagem nova do servidor.
12. **Andar furtivo (no ar, com movimento próprio de 25/12):** `furtivo(p, vel, passo, fu)`, chamado em `poseia` logo depois de `anima`. `p.fu` (0 a 1) continua subindo e descendo a partir de `p.quer`. Joelhos dobrados, costas curvadas, cabeça olhando em volta; o pé pisa com a ponta e o de trás empurra. A arma vai baixa e apontada para a frente, o arco vai deitado e o escudo na frente do peito. O golpe é feito por cima, sem levantar as pernas. `cadencia(v, fu)` encurta o passo (26% mais passos na mesma velocidade), só no desenho.
9. **Baú a mais, com a tampa que abre (no ar, 25/12):** o `bau2` continua na malha da horta (`I.cog`), fechado. Ao abrir, `pegaBa2(I, o)` guarda qual é, `bau2Vivo` esconde os pontos dele na malha e mostra um par de malhas (`gBa2`, corpo e tampa) no lugar, com o mesmo movimento do primeiro baú. São 2 chamadas a mais só enquanto está aberto. Quem criar outro jeito de abrir um baú a mais deve chamar `pegaBa2` antes de `abre('base')`, e `largaBa2()` para o primeiro baú.

- **Alta e Média (24/12, feito):** o dono achou a Média mais bonita que a Alta no Realme (Mali-G57). Era a resolução (0,85x, agora no mínimo 1,3x) e a grama apagada da Alta, que agora tem a mesma cor viva da Média (`gc*=.80+.34*tC.r` em `matChao`).

- **Para a log:** as peças novas são `mGai`, `mPas`, `mVoa`, `mLum`, `mPei`, `mSoV` (vida pequena) e `mGot`, `mCort`, `mPin` (chuva). Se quiser, o chat do desempenho pode pôr em `PARTES`.
- **Itens novos (24/12):** `bordo` e `tbordo` usam a madeira e a tábua avermelhadas (`BASE_B`); `bloco` está em `SOLTOS`.
- **Lã, pregos, pólvora e enxofre no chão:** feitos na forja (`SOLF`), em três versões, e usados por `itemP` no lugar de `SOLTOS`. Item novo do chão pode entrar ali com `nome(F, q)`. Falta a cabra com lã e a tosquia, se quiser.
- **2º barco parado (24/12):** `I.jan2`, ao lado esquerdo do píer, usa os mesmos modelos do barco.
- **Cocho:** `cochoR` (madeira, com o lado da água forrado de lata) em três versões; `dentroCN(i, q)` é o que tem dentro: palha solta com cenouras (0) e água (1). `poeCocho` põe e sobe ou desce; `cochoVivo` faz a água mexer, mais forte com um animal a menos de 1,25 m (só no cocho da própria ilha, Média e Alta, de perto).
- **Pirata que atira:** `armado` cuida da pistola (`pistolaG`), do chapéu de pluma (`chapeuG`, preso no osso da cabeça) e da roupa (a cor 6 de `PIC`). A mira é o gesto `pistola`, em `MAOS`: o tiro sai em 0,5 s, igual ao servidor (`tiroP`); se mudar lá, mude o .585 aqui. A fumaça sai da boca do cano, onde ele estiver (`chegaPj`).
- **Cerca e porteira soltas:** `cercaP3(m, l, q)` faz todas as cercas de uma ilha numa malha só (`I.cerM`), nas três versões com a mesma forma: os sorteios saem do lugar de cada mourão. Os miúdos (corda, pedrinha, ferro) ficam no fim da lista de triângulos; a mais de 85 m a malha desenha só a primeira parte (`userData.cer`), sem trocar de modelo. No meio do jogo ela é montada aos poucos (`pedeCer`) e a antiga fica até a nova estar pronta. Acima de 32 peças os enfeites diminuem. `porteiraN(q, largura)` é a folha (`I.pts`). O lampião da porteira clareia a madeira (`lumeC`) e o chão (`LUZC.porteira`). O tamanho e o lugar das pontas são da regra (`pontas` em `mundo.js`): não mude.
- **Peso da cerca** (10 peças com porteira, em triângulos): Leve 1,4 mil (era 1,1), Média 4,6 mil, Alta 15,4 mil. 70 cercas: Leve 11 mil, Média 25 mil, Alta 90 mil (61 mil de longe).
- **Mar maior (24/12):** `NEBLINA` 1180 e `MAR` 1250 (eram 880 e 950). As ilhas dos jogadores ficaram a uns 360 m uma da outra, então aparecem mais longe e mais dentro da neblina (`S.fog.far` 560). O fundo do mar assado foi de 1520 para 2000 pontos de lado.
- **Canhão (24/12, só o efeito):** o desenho já está nas três versões (`canP`). Falta a fumaça do tiro de cada nível, se quiser.
- **Bala de canhão (24/12):** `VOA.bomba` é uma bola preta com fumaça na saída e água para o alto ao cair.

## Bordas redondas e forja trabalhando (24/12)
- **`maciaG(g, {co, w, wc, se})`** arredonda uma geometria sem gastar triângulo: nos pontos em que as faces se encontram, a normal e a cor viram a média. `co` é o cosseno do ângulo a partir do qual a quina continua viva. Usada na pedra, pedrinha, graveto, minério, tronco, copa e peças da Leve (`PECA`, `PECAL`, baú).
- **`forja()` (o construtor de peças):** `roda` e `haste` agora têm luz redonda nas três versões (`faceta:1` volta ao facetado) e `hexa`/`caixa` têm a quina macia (`vivo:1` tira). Novos: `F.malha(f, nu, nv, cor, tipo)`, para qualquer superfície lisa, e `F.almo`, pedra de face cheia e beirada redonda. `canto4` e `volta4` são contornos de retângulo com canto redondo.
- **Copa da mata na Leve:** tufos com mais pontos e sem as faces enterradas (`poda`). Folha da Média com ponta redonda.
- **Beira do mar:** `bd` faz a água sumir aos poucos na areia, em vez de acabar em linha reta. A costa da ilha de longe (`pa` 2 ou mais) anda até a linha da água.
- **Forja (`fornoR(q)`, q 0, 1 e 2):** pedra redonda, boca funda, coifa em sino. `PECA.forja` é a da Leve e também a de longe e a da sombra.
- **Forja acesa:** `FOF` tem o fogo, o clarão e a pilha de barras prontas (`I.fn.p`), só da forja mais perto: três chamadas. `poeFof` monta, `luzForja` traz para a boca da forja a única luz de fogo (`brasa`) quando ela está mais perto de quem joga do que a fogueira. A última barra sai em brasa e esfria em 14 s (`FOF.q0`, em `chegaForno`).
- **Barras:** `barraG` faz barra fundida e placa, nas três versões; `lingotes`, `aco` e `metal` usam.
- `noPiso` agora também tira o capim de dentro da forja e de baixo da bancada (`naForja`).

## Bancadas de carpinteiro e de pedra (24/12)
- **`carpR(q)` e `pedrR(q)`** (q 0, 1 e 2) são os modelos parados, por `movR`; `PECA.carp` e `PECA.pedr` são os da Leve, feitos quando alguém pede. `vigaR` faz viga ou prancha: caixa de quina macia na Leve e na Média, canto redondo na Alta.
- **`OFI`** tem o que se mexe, só na bancada mais perto de cada tipo: a serra (`serraP`) e o malho (`malhoP`), que trabalham enquanto `I.cp.l` ou `I.pd.l` tem fila, e as pilhas do que ficou pronto (`I.cp.p`, `I.pd.p`) na prateleira de baixo, até 40. Duas chamadas por bancada perto. `ofiQ` troca o modelo com a qualidade.
- `OFPD` diz onde a talhadeira encosta na pedra: o malho bate ali.

## Tiros e bichos nadando (24/12)
- **`tiroG(k, q)`** faz a peça de cada tiro de `VOA` nas três versões; frente em +z. Pedra, rocha, gelo e bala de canhão usam `mS` ou `mTo`; fogo, veneno e o risco da bala usam `mVoo` (um programa só, `aT` diz o tipo). `voaPj` aponta ou rola a peça e solta o rastro; `chegouPj` faz o estouro. O círculo vermelho do chão (`umAv`) não mudou. Tiro novo em `VOA`: dê a ele um caso em `tiroG`.
- **Nado:** `e.sw` vai de 0 a 1 com `e.na`. `remaF` rema as quatro patas do lobo e do urso, a cobra ondula mais aberto e o caranguejo bate as patas, com o corpo mais fundo. `aros` põe a espuma em volta deles.

## Barco do 5 ao 20: casco, balsa e velas (24/12)
- **`nauP(code, s, q)`** monta o barco em passos (q 0, 1 e 2) e devolve `[casco, mastreação]`; `nauG` faz de uma vez. Cache em `GNAU[code.s.q]`.
- **`longeN`** (chamada em `visiveis`): barco a menos de 46 m (26 no Leve do celular) usa o modelo da qualidade, montado aos poucos por `prepara`; os outros ficam no simples. O seu já entra pronto na tela de carregamento. `nauQ` volta tudo ao simples quando a qualidade muda.
- A mastreação usa `mJa`, o material do pano da jangada: `aOs` diz quanto cada ponto balança com o vento. A sombra usa a versão simples (`userData.sb`).
- Peças que servem para outras coisas: `toraR` (tora, maciça ou oca), `cordaN` (corda com barriga), `argolaN` (volta de corda ou anel de ferro), `pranchasR` (piso de tábuas com emendas), `cascoH` (superfície do casco a partir de cinco pontos) e `meteG` (põe um modelo pronto dentro de outro).

## Barco do 5 ao 20: o que vai em cima e o porão (24/12)
- **Mudou às 22 h de 24/12, a pedido do dono do jogo (já nas três versões, com as suas ferramentas):** convés 18 cm mais alto do 13 em diante; cabine mais larga, com vão de porta e mobília por dentro (`cabinaP`: cama, mesa com mapa, estante, tapete, lanterna); escada na frente da cabine, larga, com corrimão dos dois lados (`escN`); boca do porão à direita (`por.u`); porão com o convés de teto (`forroN`), berço e janela de tiro para dois canhões (`portN`, `PORTA_T`), que usam o canhão sem a base redonda (`canG(q,1)`). O poço escuro e a porta fechada viraram uma peça à parte (`tampaG`). Se quiser melhorar o desenho, mantenha as medidas de `casco(n)`.
- As medidas de `casco(n)`, `pisoB` e `MEIAP` (`mundo.js`) são por onde se anda. O desenho segue `docs/navio/arte-*.jpg`.
- **Cabine (`cabN`):** 11 e 12 com teto reto e grade baixa; 13 a 16 com teto verde de tábuas; 17 com telhas de madeira; 18 em diante é a do capitão, com convés em cima, grade e, no 20, a barra de telhas verdes. Porta em arco (`folhaN` e o batente `batenteN`), janelas (`janN`), grade (`gradeN`), escada (`escN`), timão (`timN` e `peN`) e boca do porão com a grade (`bocaN`).
- **Peças à parte:** `arieteN` (proa de ferro), `lampN` e `bracoN` (lanternas, nos lugares de `luzN`, que o clarão `nauLuz` também usa), `golfN`, `guirN` e `cestoN` (só no 20; o cesto fica acima da verga).
- **Canhão (`canP(q)`, `canG(q)`):** cano torneado, reparo de madeira, rodas e a base redonda com aro de ferro. `ponheN` troca o canhão junto com o casco. Os do cais usam `canG()`, a versão Leve.
- **Porão por dentro (`poraoP(n, q)`):** barris, caixas, sacos, balas, rede de dormir, corda, mapa e lanternas. A luz já vai na cor: escuro nos cantos e dourado perto das lanternas. Quem sobe num barco com porão já deixa o dele montado aos poucos (`mostraPorao`).
- Ferramentas novas: `eixoN` (peça torneada em qualquer direção), `fitaN` (perfil que segue um caminho) e `tabN` (parede de tábuas).
- Triângulos no nível 20, casco e velas: Leve 5,7 mil e 1,2 mil; Média 20 mil e 5,4 mil; Alta 49 mil e 13 mil. Cada canhão: 0,8, 2,7 e 5 mil. De longe e na sombra vale sempre o da Leve.

## Árvore de bordo (24/12)
- Copa própria, em cúpula alta: `COPA_B` (os dez tufos e de que altura do tronco sai cada galho) e `corB` (do vinho, embaixo, ao dourado, no alto). Leve e Média: folhas de cinco pontas montadas por `mk`; Alta: ramos com textura própria (`texBordo`, tipos 9 e 10 do `aUv`). O tamanho e o lugar não mudaram.
- **Folhas caindo:** `bordoCai` solta uma de vez em quando das árvores a menos de 26 m; `soltaB` também é usada no corte e na queda. É uma chamada de desenho só, e só quando há folha no ar ou no chão.
- **Montinhos no pé:** enfeite `folhaC` (`caidas`), 22 por árvore, junto com o capim da ilha.
- Triângulos por árvore: Leve 1,2 mil (era 0,6), Média 3 mil, Alta 2,7 mil. São só duas por ilha.

## Casa em 4 níveis (25/12)
- Segue `docs/navio/casa.jpg`. As medidas não mudaram: `ANDAR`, `ALTURA` (3,2 m), escada, vão da porta e da janela. As cores de cada nível estão em `MADN` (parede), `PISN` (piso), `TELN` (telhado), `VIGN` (viga), `ESCN` (batente), `FOLN` (porta e veneziana), `TRAN` (travessa) e `FORN` (forro).
- **Paredes (`larPassos`):** 1 troncos redondos amarrados com corda (`tab` com `ro`); 2 tábuas deitadas (`deitadas`, `ripa`); 3 blocos de pedra arredondados (`pedras`, `almof`); 4 base de pedra só no térreo, tábuas vermelhas e braçadeiras de ferro. Os três estágios de estrago funcionam em todos.
- **Piso 3:** lajes de pedra. **Portas:** `folhaG(q, nivel)`; a ilha tem uma malha de folhas por nível de porta que a casa usar (`I.fols`), quase sempre uma só.
- **Telhado 2, 3 e 4 (`duro`):** telhas de madeira, tábuas escuras e ardósia, recortadas numa grade presa ao mundo, com vigas nas quinas, testeira e caibros. A versão de q 0 é a da Leve e a de longe.
- **Por dentro:** forro de tábuas com barrotes (`forroC`) no telhado e no piso de cima, e um lampião pendurado por cômodo (bloco `L` de `larPassos`), que ilumina de noite. `COB` diz quais quadros têm teto; `doAndar` separa as peças de cada andar.
- Triângulos de uma casa de 4 por 3 no nível 4, paredes e telhado: Leve 3,2 mil e 1,1 mil (eram 2,5 e 0,5), Média 6,5 e 5,9 mil, Alta 22 e 8,7 mil. As chamadas de desenho são as mesmas.

## Cais do 5 ao 12 (25/12)
- **`caisMP(nv, q)`** monta em passos o que cada nível soma ao 4 (`caisMais(nv, q)` faz de uma vez): 5 estaleiro com um barco pela metade; 6 doca com madeira, bancada e bigorna; 7 carga; 8 mastros com flâmulas (`flamN`); 9 telhado de telhas (`telhN`) com talha; 10 os dois canhões (`canFP`); 11 pilares com lanterna grande; 12 viga dourada, volutas e estrela (`estrelaN`).
- Nada mudou de lugar: o que é duro continua em `duroCais` e as luzes em `LAMP`. Quem mover uma peça muda os dois.
- **Leve:** o cais do 1 ao 12 agora usa o mesmo desenho das outras (`caisP(nv, false, 1)`), com menos tábuas, no lugar do quadrado de antes. `caisG` e `PECA.pier` ficaram só para a sombra.
- Triângulos no 12, só o que ele soma: Leve 4,2 mil, Média 14,7 mil, Alta 38 mil. É tudo uma chamada de desenho só, junto com a casa, e de longe entra o modelo enxuto de sempre.

## Farol que dá para entrar (níveis 2 a 5)

- **Topo do farol (níveis 3 a 5):** o lado que tem piso agora é aberto (`ABRE`, em mundo.js, 1,16 rad para cada lado da porta) e a mureta fecha só a volta do buraco da escada. Ela faz parte do `fuste`, para aparecer a quem está em cima. No nível 2 a mureta fica embaixo da parede da sala. Do 3 em diante ela tem rodapé, capa de pedra, pilares e, nas pontas, um pinhão de latão; a corda da escada acompanha a capa. Pode mudar tudo, menos a abertura.
- **Não pôr dois pisos na mesma altura:** a sacada e o piso da torre se cruzavam em `H` e piscavam. A ponta de dentro da sacada fica 1,4 cm mais baixa.

O nível 1 é o farol de sempre e continua maciço. Do 2 em diante o personagem entra, sobe a escada em caracol e sai na sacada. Quem anda usa os números de `FAROL`, em `mundo.js`. **O modelo pode mudar à vontade, menos nestas medidas**, senão a pessoa pisa no ar ou atravessa a parede. Em metros; origem no meio da base, na altura do chão de dentro; porta em +z.

| | nível 2 | nível 3 | nível 4 | nível 5 |
|---|---|---|---|---|
| nome | Farol alto | Grande farol | Farol mestre | Farol dos mares |
| `B` raio da base de pedra | 3,2 | 3,8 | 4,2 | 4,7 |
| `Ri` raio por dentro da parede | 2,1 | 2,4 | 2,6 | 2,9 |
| `Re` raio por fora da parede, em cima (embaixo pode ser mais largo, até `B`) | 2,45 | 2,8 | 3,1 | 3,45 |
| `H` altura do piso de cima | 5,44 | 15,04 | 21,44 | 27,84 |
| voltas da escada (3,2 m de subida por volta) | 1,7 | 4,7 | 6,7 | 8,7 |
| `Rg` até onde vai a sacada | 4, só na frente, 3,4 de largura | 4,2, em volta toda | 4,7, em volta | 5,2, em volta |
| `luz` altura da lâmpada | 11,4 | 16,9 | 23,3 | 29,7 |

- Porta: 1,4 de largura e 2,4 de altura, em +z, embaixo e no piso de cima.
- Escada: vai da coluna do meio (raio 0,28) até a parede. Começa no ângulo 0,6 rad a partir da porta e sobe no sentido de +z para +x: `x = sen(a)·r`, `z = cos(a)·r`, altura = `(a − 0,6) / 2π × 3,2`.
- Piso de cima: cobre 40% da volta, a partir de onde a escada termina. O resto é o buraco da escada, com grade na beirada.
- Degraus de fora: 0,3 de altura, 0,42 de fundo, 1,9 de largura. A quantidade muda com o terreno (`deg`), e a pedra da base desce até o chão mais baixo (`fundo`).
- São três peças: **base** (sempre aparece: pedra, degraus de fora, sacada e grade), **fora** (casca, janelas, telhado e lâmpada: some para quem está dentro ou na sacada) e **dentro** (parede vista só pelo lado de dentro, escada, coluna e piso de cima). Tudo que fica acima de `H` vai em **fora**, para não tapar o personagem lá em cima.
- A parede de **dentro** só pode ter a face virada para o meio. É isso que deixa a câmera, do lado de fora, ver o personagem na escada.
- Para um farol maior, mude os números em `FAROL` e tudo acompanha: andar, escada, porta e encaixe. Mantenha 3,2 m por volta e `Ri` de 2,1 para cima, senão não cabe.

## Cais (níveis 2 a 4)

Origem na ponta do cais, na altura do deque; +z vai para a terra. O deque de sempre tem 2,7 de largura (x de −1,35 a 1,35) e vai de z 0 a 13,5: não mude. A jangada para em (0, −3,7), virada para o mar, então nada pode ocupar z menor que 1,2 além do que já existe.

| | o que tem | onde a pessoa pisa além do deque (`CAIS[nv].plat`, em `mundo.js`) |
|---|---|---|
| 2, Cais reforçado | portal com placa e bandeirolas na entrada (z 12,3), lanternas, barril e caixa ao lado | nada |
| 3, Porto | plataforma atravessada na ponta, cobertura de palha de um lado e guindaste do outro | x de −4,4 a 4,4, z de 1,4 a 5,2 |
| 4, Grande porto | pilares de pedra, postes de ferro, toldo azul e branco, mastro com bandeira | x de −4,8 a 4,8, z de 1,4 a 5,6 |

- A travessa do portal fica a 4,4 de altura ou mais, senão ela tapa a câmera de quem passa.
- As luzes da noite estão em `LAMP` (`cais2`, `cais3`, `cais4`: x, y, z, alcance, brilho). Se mudar a lanterna de lugar, mude lá.
- **Caverna (28/12):** `public/caverna.js`, novo: pedra, tochas, cogumelos que brilham, escada da saída e o portal na Ilha do Abismo, nas três versões. Falta o acabamento: uma sala do chefe com cara própria (trono, colunas, ossos), cristais grandes que iluminam, poças de água e pingos.
