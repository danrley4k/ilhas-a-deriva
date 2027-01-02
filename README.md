# Ilhas à Deriva

Jogo 3D online de sobrevivência no navegador: monte uma jangada, saqueie ilhas do tesouro antes de a maré subir e defenda a sua ilha dos outros jogadores.

**Jogar:** https://216-128-172-27.sslip.io

## Rodar no computador

```
node server.js
```

Abra http://localhost:3000 em duas abas (uma delas anônima) para ver dois jogadores no mesmo mar. As ilhas ficam na pasta `dados`.

## O que tem aqui

- `public/index.html` e `public/jogo.js`: o jogo no navegador (Three.js r160 em `public/three.min.js`)
- `public/mundo.js`: relevo, lugar de cada árvore, preços e números. É o mesmo arquivo no navegador e no servidor, por isso todos veem o mesmo mundo
- `server.js`: entrega a página, recebe as conexões e confere as posições
- `servidor/contas.js`: a ilha de cada jogador, gravada em disco (um arquivo por pessoa e uma cópia por dia)
- `servidor/copia.js`: a cópia das ilhas para guardar fora do servidor (painel do dono, Mais, Baixar cópia). Para pôr de volta em um servidor novo: `implantar/instala.sh` e depois `implantar/restaura.js` (o passo a passo está no começo dele). O endereço do jogo vem do IP: em outro servidor ele muda, e a entrada com o Google precisa do endereço novo
- `servidor/google.js`: confere a entrada com Google
- `servidor/aplicativo.js` e `public/app.html`: a entrada com Google do aplicativo (APK, ramo `godot`), que passa pelo navegador do celular
- `servidor/jogo.js`: sorteio dos mares por poder e experiência
- `servidor/mar.js`: tudo que acontece em um mar: árvores, caixas, bichos, maré, tubarões, saques e lutas
- `implantar/instala.sh`: prepara um Ubuntu 24.04 novo, com HTTPS e atualização automática a partir deste repositório
- `/saude`: mostra a versão no ar, quantos estão jogando e se as ilhas estão sendo gravadas

## Gráficos

Tudo que aparece na tela tem três versões (Leve, Média e Alta). As regras e o que falta estão em [GRAFICOS.md](GRAFICOS.md).

## Regras do online

- 20 ilhas de jogadores por mar, em dois anéis (8 por dentro e 12 por fora, uns 445 a 470 m entre vizinhos; eram 360 até 26/12 e 245 até 24/12), mais 24 ilhas do tesouro (a mais perto fica a uns 250 m de cada casa). Todas podem ser de gente online; enquanto sobra lugar, até 4 são de quem está fora. Cabem 26 pessoas por mar, contando visitas, em até 12 mares. As posições ficam em `LUGARES` (`public/mundo.js`), sempre em múltiplos de 5 m; `espalha.js` calcula. O mar tem `NEBLINA` (1475) metros de raio e `MAR` (1550) de meia largura; o fundo assado (`TX`) sai disso, com 1,25 m por ponto (2480), e cai para 2,5 m no aparelho que não aceita textura desse tamanho. Mudou `LUGARES`: suba a versão da foto dos mares (`v`, em `foto` e `restaura` de `servidor/jogo.js`) e converta a antiga, como em `servidor/mudamapa.js` (prova: `mudamapa.js`)
- o mar enche de dentro para fora e cada um nasce ao lado de quem já está jogando. Quem tem amigo ou grupo jogando vai para o mar dele, na ilha vizinha. Na aba Amigos, “Levar minha ilha para perto dele” muda a ilha de lugar dentro do mesmo mar
- **Baú com limite e até 20 por ilha:** cabem `BAU_CABE` (1000) itens em cada um, e cada um guarda as suas coisas (`c.bs`, em `servidor/baus.js`): itens, equipamento (`e.b` diz em qual baú está), sementes e mudas. `c.bau` é a soma de todos, e é nele que fabricar, construir e saquear olham; `acerta(c)` põe as duas contas de acordo. As ações de baú levam `b`, o baú aberto (`BQ` no jogo). Provas: `baus.js` e `bautela.js`. O primeiro continua em `c.bp`; os outros são a coisa `bau2` em `c.co` (chão ou piso da casa, encosta na parede). `cabeBau` e `somaBau` fazem a conta no servidor e na tela. Quem já tinha mais do que cabe não perde nada, só não guarda mais até pôr outro. Dá para abrir e arrombar qualquer um. Provas: `bau.js` (servidor) e `verbau.js` (fotos)
- **O item em cima do baú:** `topos(c)` (`servidor/baus.js`) dá o primeiro quadrado de cada baú, na ordem da janela (equipamento, item, muda, semente). Vai no detalhe da ilha (`bt`) e na mensagem `bt` quando muda (uma vez por segundo, `passoTopos`). Na página, `topoBaus` desenha só os mais perto (8 no celular, 14 no PC) com os modelos de item no chão.
- **Organizar os baús (`og`):** botão na janela do baú quando a ilha tem 2 ou mais. `v` 1: da mochila para o baú que já tem aquilo (ou coisas do mesmo tipo, `GRUPOS`); 2: traz dos outros o que este já tem; 3: `separa(c)`, um tipo em cada baú, ficando no que já tinha mais daquilo. Item novo no jogo precisa entrar em um dos `GRUPOS` (o teste `organiza.js` reclama se faltar).
- **Até 2 de cada bancada e forja (26/12, `OFMAX`):** a primeira continua sendo obra (`feitos` e `mv`); as outras são coisas da ilha, `mesa2`, `forja2`, `carp2`, `pedr2` e `fogueira2` em `COISAS`, com `de` (qual obra) e `of` (qual oficina). A fila de cada uma fica em `c.of[id]` (`servidor/forno.js`), e as mensagens `fn` e `fp` levam `c`: o id, ou nada para a primeira. `todasDe` (servidor) e `ofisDe`/`pertoOf` (tela) dão onde estão todas; use isso, e não `lugarDe`, para saber se a pessoa está perto. Só sai da ilha vazia. Por uns minutos o limite foi 5, por engano: ao carregar, `contas.js` tira o que passou e devolve tudo ao baú. A fogueira ainda é uma só. Prova: `cinco.js`.
- **Tela da bancada e da forja, no estilo Minecraft (26/12):** em cima, a mesa (9 quadrados na bancada; na forja e na cozinha, o que entra e a lenha), a seta e o que sai; embaixo, os itens da pessoa que servem ali. Tocar ou arrastar põe e tira. Pôr na mesa só escolhe: nada sai da mochila até mandar fazer, e quem cobra é o servidor, com as mesmas mensagens de antes (`o`, `fi`, `fz`, `fn`, `fp`). No código (`jogo.js`): `bcDe(st)` guarda o que está na mesa, `recsB` as receitas, `combinaB` as que dão certo, `qualB` a que aparece, `itensB` a parte de baixo, `pintaMesa` e `pintaForno` as duas telas. O livro de receitas (botão Receitas) tem as abas de antes; tocar em uma põe os ingredientes na mesa, e o que falta aparece apagado, em vermelho. Consertar, Aprimorar e Especiais continuam em `#bgL`.
- começo do zero: a conta nova não tem ferramenta, bancada nem baú. Gravetos e pedrinhas ficam no chão das ilhas de jogadores (`mao: 1` em `TIPOS`): pegam com a mão, não atrapalham andar nem construir e voltam em 10 minutos. Sem machado não se corta árvore; sem picareta não se quebra pedra grande
- tudo é feito na página Criar (tecla C ou botão do martelo): machado, picareta, bancada e baú com as mãos (`mao: 1` em `OBRAS`); o resto, perto da bancada. O tutorial é a lista `TUTOR` (`public/mundo.js`): 12 passos até guardar o primeiro saque e mais 8 depois (`TU_1`). O servidor confere o passo uma vez por segundo e paga as moedas (`servidor/tutor.js`, `c.tu`); a tela só mostra (`quadroTu`), com o rastro no chão até o lugar (`rastro`, `caminhoR`). Tocar no quadro mostra Pular passo e Pular tudo (`c.tu` = tamanho da lista + 1). Do nível 8 em diante (`TU_NV`) não tem tutorial nem dica de iniciante.
- Setas do tutorial (26/12): `busca()` em `tutor()` cuida de tudo que vem de outra ilha e muda conforme onde a pessoa está (casa, barco, outra ilha), sempre com o motivo escrito. Pano se faz com fibra na bancada, então a vela não manda mais para o mar. `eu.cs` diz se há saque na mochila; `c.sg` marca que já guardou parte dele, e vale para o passo `guarda`.
- cantil: enche só no coletor de chuva da própria ilha (mar, tanque e coletor dos outros não enchem, 25/12) e dá 3 goles de 35 de sede. Fica na barra rápida
- mapa grande com M ou tocando no minimapa: mostra o que tem em cada ilha e marca o destino
- mochila cheia: o que não cabe cai no chão e fica 4 minutos. Caixa ou mochila caída que não cabe inteira abre uma janela com os dois lados, para escolher ou arrastar. A tecla I (ou o botão da mochila) abre a mochila com o chão do outro lado
- barra rápida com 5 quadrados (teclas 1 a 5): coco e comida são usados na hora; os outros itens abrem a mochila. Na janela de itens dá para arrastar e escolher o que fica em cada quadrado
- o botão de ação (tecla E) só aparece perto de algo que dá para usar, com o ícone do que está mais perto
- casa por peças (tecla B ou botão Construir, na própria ilha): piso, parede, porta, janela e telhado grudam em uma grade de 3 m. As regras ficam em `public/mundo.js` (`podePor`, `semApoio`) e o servidor confere tudo. Remover devolve o material inteiro. Até 160 peças por ilha
- o baú pode mudar de lugar e, vazio, pode ser removido. Ele nunca pode ficar trancado: sem porta, a última parede não entra, para o saque continuar possível
- tocar em baú, caixa, mesa, árvore ou pedra faz o personagem andar até lá e usar
- o servidor decide vida, fome, sede, dano, cura, morte, itens, construções e a velocidade máxima a pé, nadando e na jangada. O navegador só mostra; mudar números nele não adianta. `TESTE_VEL` afrouxa a velocidade só para robôs de teste
- arco: feito na bancada, vem com 8 flechas; cada feixe faz 5 (máximo 40, fora da mochila). Toque rápido: atira sozinho até 30 m na pessoa selecionada ou no bicho à frente, fere menos (`ARCO.auto`: 22 em bicho, 13 em gente) e pode errar, de 10% de perto a 52% a 30 m (`erraArco`; o servidor sorteia). Segurar e mirar fere mais (`ARCO.mira`: 48 e 28) e só depende da mira. O servidor confere alcance, morro, parede e tempo entre tiros; a flecha mira onde o alvo vai estar, então mudar de direção escapa. Vale a regra do grupo e a dos iniciantes
- conversas (botão de balão ou Enter): local é o mesmo mar, com balão em cima de quem falou; global é todo mundo; amigos é mensagem direta para quem está online. O local e o global ficam guardados por 24 horas (`conversas.json`, ao lado das contas; até 300 por canal), e quem entra recebe as 80 últimas de cada um com a hora. O que um amigo diz ao outro não é guardado. `/local` e `/global` trocam de canal; com um texto depois, já mandam. 5 mensagens a cada 10 segundos, sem links no local e no global, e cada um pode silenciar quem quiser
- na aba Amigos: adicionar pelo apelido (a pessoa precisa aceitar), convite por link, grupo e “Ir para o mar dele”, que leva a ilha inteira; a pessoa começa em casa
- clicar no nome no chat abre o perfil: nível, poder, saques, derrotas, construções e se está jogando. Não mostra o que a pessoa tem no baú nem na mochila
- saque (`servidor/saque.js`): um baú de cada vez, 20% do que está nele, e esse baú fica fechado por 8 horas (`c.bsE`). O escudo da ilha, também de 8 horas, liga depois de 3 baús, quando não sobra nada para levar ou quando quem roubou vai embora (`c.rou`). Quem não consegue levar nem metade pela mochila cheia tem 15 minutos para voltar e buscar o resto. Prova: `saque2.js`
- muralha (`servidor/muralha.js`): fecha a volta da ilha, de madeira ou de pedra, e quem é de fora tem de quebrar. Ver "Muralha da ilha"
- o nome de alguém aparece até 45 m (`LNOME`), e nunca em quem anda furtivo; quem é do grupo ou mora junto vê até 150 m, sempre
- jogo de teste do dono (`servidor/teste.js`): no /admin, aba Mais, ele começa do zero e depois volta. A conta de verdade não é mexida: ele entra em outra, ligada a ela, que é apagada na volta. A ilha de verdade fica com escudo enquanto isso
- o baú dos barcos também pode ser arrombado (`servidor/abordar.js`): o de quem está jogando, onde o barco estiver, e o do barco em uso parado no píer de quem saiu. Leva 20%, sem os raros, e depois esse baú fica 1 hora protegido (`c.bjE`). A jangada dos piratas tem um baú com munição, metal, pano e moedas, uma vez por jangada
- mochila aberta sozinha: tocar em um item abre um quadro (`opIt`, `abreIt`, em `public/jogo.js`) com comer ou beber, equipar, vestir ou tirar, plantar, pôr na barra e jogar fora (semente e muda com `sfo`, e `sfp` pega do chão; elas ficam em `sem` no monte). Item raro, equipamento raro e arma especial pedem confirmação (`ehRaroI`). Com um baú ou uma caixa do lado, o toque passa o item direto
- painel Equipado: as seis peças de roupa e o que está na mão (`naMaoE`, `maoB`), que sai da grade da mochila mas continua contando um lugar. A pessoa no meio é o boneco do jogo, fotografado em um canto da tela antes de cada quadro (`fotoEu`); no celular só quando a roupa ou a arma muda, e deitado ela não aparece por falta de espaço
- quem derrota outro jogador fica 10 minutos com o nome vermelho brilhando (`c.rub`); quem foi derrotado fica 10 minutos protegido dos outros jogadores (`c.imu`): golpe, flecha e canhão. Bicho, pirata e mar continuam machucando. Se ele atacar alguém, arrombar um baú, roubar uma bancada ou caçar bicho dos outros, a proteção acaba na hora
- com menos de 150 de experiência ninguém ataca nem saqueia você
- o apelido é obrigatório e único: aparece em cima do jogador e da ilha
- amigos: é preciso ir até a ilha da pessoa e tocar em Adicionar, e ela aceitar. Amigos aparecem no minimapa, mas ainda podem se atacar
- grupo de até 4: clicar ou tocar na pessoa e "Chamar para o grupo". No grupo não há fogo amigo nem saque. O líder é o primeiro da lista (`c.gr.m[0]`, quem chamou); se ele sai, passa para o seguinte. Só o líder remove alguém (ação `gx`). O quadro `#grupo` junta os nomes, com a coroa no líder; um toque nele abre "Sair do grupo" e "Remover", e cada um pede um segundo toque (`doisToques`). Prova: `grupo2.js`
- selecionar: no computador, o primeiro clique em cima da pessoa só seleciona, e o seguinte ataca. Amigo do grupo e quem não se pode machucar nunca levam golpe no clique
- andar furtivo (tecla V ou botão, ação `fu`): passo de `FURTA.v` m/s; o servidor confere a velocidade (`furtivo(j)`, em `golpes.js`). Bicho e pirata não veem quem vem por trás e veem de mais perto pela frente (`vulto`). O primeiro golpe nas costas vale `FURTA.x` (3), ou `FURTA.xc` (2) em chefe (`costas`). Prova: `furtivo.js` e `verfur.js`
- tocar em uma pessoa seleciona: aparece nome e vida, e o ataque vai nela
- jogar com amigo coloca a ilha no mesmo mar, nunca ao lado do amigo: cada um começa em casa e vai de jangada. O link de convite (menu) vale 7 dias
- quando o jogo é atualizado, cada um volta para o mesmo lugar e o mar continua como estava

## Entrada e personagem

A entrada (`#inicio`, `pintaEntrada`) é uma tela de título: os botões ficam direto sobre o cenário e nada rola, em nenhum tamanho de tela (`medeEntrada` encolhe o conjunto se faltar altura). Para quem já tem ilha, o próprio personagem aparece na frente do farol (`ENT`). Ela mostra só o que dá para fazer agora. Quem já tem ilha neste navegador vê o próprio rosto e “Continuar”; quem não tem entra com o Google ou sem conta. Os dois caminhos passam pela tela do personagem (`#visual`, `abreCriar`): apelido, homem ou mulher e visual. Quem entra com o Google e já tem ilha também passa por ela, preenchida: o navegador manda `ve:1` no `oi` e o servidor responde `eis`, sem entrar no mar; só o segundo `oi` entra. A mesma tela, sem o apelido, é a do botão Mudar visual dentro do jogo.

## Ressaca: a limpeza do chão

O que os jogadores jogam fora fica no chão até a ressaca (`ressaca`, em `servidor/mar.js`). Ela chega 10 minutos depois de o primeiro item cair, em cada mar por sua conta: avisa 1 minuto antes, conta de 10 a 1 e leva tudo o que está solto. Sem nada no chão não há aviso. A mochila de quem caiu não vai: ela continua com os 5 minutos dela. `RESSACA` (segundos) muda o tempo, para testes.

## Janelas e tela de jogo

Todas as janelas usam o mesmo vidro escuro (`--vidro`, `.cx`); no computador com gráfico médio ou alto o fundo fica desfocado (`body.fosco`). Com uma janela aberta a tela de jogo some (`#hud.quieta`). O livro de receitas tem abas (`GOF`: Ferramentas, Armas, Roupas, Bancadas, Itens, Ilha e Jangada, cada uma em partes com título; `nivK` escreve o nível ou onde se faz), um quadrado por item e a ficha do escolhido (`fichaDe` diz o que mostrar). A missão encolhe para uma linha depois de 7 segundos, menos no começo do jogo. O fps fica escondido: Menu, Ajustes, "Mostrar fps na tela".

## Conversa e botões do alto

A conversa (`#cht`) fica no canto esquerdo da tela de jogo: ao lado do botão Criar no computador, embaixo da missão no celular (ali o teclado não tapa). Fechada mostra as 5 últimas mensagens de todos os canais; com um toque ou Enter cresce ali mesmo, sem parar o jogo (`abreChat`, `fechaChat`, `pintaChat`). A janela Amigos (`#chat`, `pintaAmigos`) cuida de pedidos, convites e grupo. A engrenagem (`#menuB`, abre em Ajustes) e o botão Amigos (`#chatB`) ficam ao lado do minimapa.

Quantos estão jogando: `#onl` na tela inicial e `#onJ` no alto da tela durante o jogo, com o número de `/saude` (`quantos`, a cada 20 s e quando alguém entra ou sai do mar). Maré, inimigo selecionado e aviso de ataque ficam embaixo dele.

## Aparelho e tamanho da tela

`telaAuto`, no começo de `public/jogo.js`, mede a tela livre (já sem o furo da câmera, a barra de gestos e os cantos, lidos em `#bordas`) e escreve no CSS a escala `--u` e a largura e a altura que sobram nessa escala (`--lw`, `--lh`). O jogo (`#hud`) e os menus (`.tela.modal`) são desenhados inteiros nessa escala, então a mesma arrumação serve para qualquer aparelho:

- celular: 1 em uma tela de 360 pontos de largura (em pé) ou de altura (deitado), de 0,85 a 1,22;
- tablet: de 1,1 a 1,4; computador: de 1 a 2, conforme o tamanho da janela;
- em Menu, Ajustes a pessoa escolhe Menor, Auto ou Maior.

Nos estilos do jogo e dos menus use `var(--lw)` e `var(--lh)` no lugar de `100vw` e `100dvh`; no código, posição vinda do dedo ou da câmera se divide por `ESC`. `APA` guarda o modelo: o Android informa (os Galaxy têm o código traduzido em `nomeModelo`), o iPhone vai pelo tamanho da tela. O modelo só aparece em Ajustes e no log, e não é enviado ao servidor.

## Casa e vida extra

A cabana pronta saiu do jogo. `temLar` (`mundo.js`) diz se a ilha tem uma casa fechada: telhado em cima de todo o piso, parede em volta e uma porta. Enquanto tiver, `feitos.lar` fica ligado e a vida máxima é 140 em vez de 100. Quem tinha a cabana recebeu 14 madeiras e 8 fibras no baú (`completa`, em `servidor/contas.js`).

## Casa com andares e 4 níveis (24/12)

- **Peça:** `[tipo, i, j, r, altura, nível, andar]`; os dois últimos só aparecem quando não são 1 e 0. Na chave (`chavePeca`), o andar de cima leva `^1` ou `^2`. Quem procura sem dizer o andar acha o térreo, então as regras antigas (piratas, baú, objetos) continuam só no térreo.
- **Materiais (`MATERIAL`, `CUSTO_NV`, `custoPeca`, `vidaPeca`):** 1 troncos, 2 tábuas, 3 pedra e 4 bordo e pedra. Parede: 300, 600, 1200 e 2000 de vida. Cada peça tem o seu nível; pôr uma melhor em cima troca e devolve o material antigo.
- **Andares (`ANDARES` = 3, `ANDAR` = 2,72 m de um piso ao outro):** parede em cima de parede, ou com piso ao lado. Piso de cima com parede embaixo a até 2 células. Tirou ou quebrou o que segura, o de cima cai junto (`semApoio`).
- **Escada (`e`):** ocupa uma célula, sobe na direção `r` e deixa o buraco aberto em cima. `alturaE` e `pisoAlto` dizem onde se pisa; `ladoEscada`, em `jogo.js`, não deixa atravessar pelo lado.
- **Na tela:** uma malha por andar (`I.larA`). `embaixo` acha o andar da pessoa (`I.andA`) e `mostraCasa` esconde telhado e andares de cima de quem está embaixo deles.
- **Construir:** botões de material (tecla N) e de andar (tecla G) ao lado de Colocar. Mensagens `cb` e `cr` levam `n` (andar) e `v` (nível).
- Baú, bancadas e o resto dos objetos continuam só no térreo.
- Provas: `casa2.js` (regras), `casasrv.js` (servidor) e `vercasa.js` (navegador; `MODO=niveis` mostra os quatro materiais).

- **Lampião do teto (28/12):** a altura dele sai do teto que está em cima do quadro (`TET`, em `larPassos`), porque um piso mais alto que o do vizinho fica com o teto mais baixo. Com menos de 2,3 m livres não há lampião.
- **Parede debaixo de piso baixo (28/12):** em morro, o piso de baixo pode ficar mais alto que o do vizinho, e a parede de 3,2 m furava o andar de cima. `topoPar` (em `mundo.js`) diz até onde a parede vai: o teto mais alto dos dois lados dela. A tela (`larPassos`), a sombra (`sombraCasa`), a batida do corpo (`paredes`) e o golpe (`cruzaParede` e `tapado`) usam a mesma conta; na porta e na janela só a parte de cima encolhe. `podePor` não deixa mais pôr piso no térreo com menos de 2,3 m até o piso que já está em cima. Tirar uma peça que segura piso com coisa em cima diz o nome da coisa (tocha, baú, cama).
- **Móveis viram itens (29/12):** baú, cama, bigorna, bancadas e forja a mais, fogueira a mais, luzes, placa e tanque (`MOVI`, em `mundo.js`) têm um item cada um, `m_` + a chave deles em `COISAS`. Criar (`fm`) faz o móvel e ele vai para a mochila; tocar nele abre a peça na mão (`poeMovel`). Colocar gasta o item, e só sem item gasta o material. Remover devolve o item. As regras ficam em `servidor/moveis.js`.
- **Remover parede com coisas em cima (29/12):** o primeiro toque diz o que vai cair, e o segundo remove. Os móveis caem no chão como itens (`caemNoChao`), no lugar em que estavam. Baú com coisas dentro, bancada trabalhando e a primeira bancada descem inteiros para o andar de baixo. O que está no chão continua valendo a ressaca de 10 minutos.
- **Móvel na mão (29/12):** pondo ou mudando um móvel, ele fica a até 3,2 m da pessoa (`PERTO`) e no andar mais perto da altura dela (`andarEm`), então sobe e desce a escada junto. O cursor ou o dedo só escolhe o lado e a distância. Paredes, pisos, cercas e plantas continuam indo para onde se aponta.
- **Roubar animais (29/12):** quem não é amigo nem do grupo amarra o animal dos outros com a corda. Valem as regras da caça (`podeCacar`): sem iniciante, sem escudo, até 2 por trégua. Puxado, ele ainda é do dono: solto na mesma ilha, volta. Preso no barco ou solto em outra ilha, mudou de mãos (`levado`, em `servidor/gado.js`).

## Mudar objetos de lugar

**Escolher o lugar antes de fazer (25/12).** Tudo que fica no chão da ilha (`MOVEL` em `mundo.js`: bancada, forja, fogueira, coletor, carpinteiro, pedra, cocho, farol) abre o molde transparente quando a pessoa toca em "Escolher o lugar" na tela Criar, e só é feito e cobrado quando ela confirma (`constroi` → `abreObra(k, k)` → `o` com `x`, `z`, `r`). A bancada precisa estar por perto só na hora de abrir a tela; o lugar pode ser em qualquer ponto da ilha, a até 16 m da pessoa.

**Forja com lugar próprio.** Antes ela era desenhada encostada na bancada. Agora é um objeto como os outros (`mv.forja`); `contas.js` deixou as que já existiam no mesmo ponto de antes. O que pede forja (`fo`) vale perto dela, e não mais perto da bancada. Provas: `ondefazer.js` (servidor) e `ondetela.js` (tela).

Baú, bancada, fogueira, coletor de chuva e farol podem ir para onde o dono quiser: página Criar, item pronto, "Mudar de lugar". O tamanho e as folgas de cada um estão em `MOVEL`, e os lugares de fábrica em `PADRAO` (`mundo.js`); o que a pessoa mudou fica em `conta.mv` (o baú, em `conta.bp`). `lugarMovel` diz se cabe, no navegador e no servidor: não vale em cima de parede, porta, planta, outro objeto, água ou caminho do píer. A fogueira e o farol só vão no chão, longe do piso, e o coletor precisa de céu aberto. Só reserva lugar o que já foi construído (`presentes`): se o lugar de fábrica estiver ocupado na hora de construir, `vagaPara` acha o livre mais perto. No navegador, `I.lg` tem `[x, z, giro, altura]` de cada um, e `obras` refaz o modelo da ilha quando algo muda.

## Farol em níveis

São cinco obras, de `farol` a `farol5`, uma pedindo a anterior (`ANTES`). Na página Criar elas aparecem como um item só, que mostra o próximo nível (`fichaDe`). Quem constrói escolhe o lugar; ao aumentar, o padrão é o mesmo lugar. O 1 é maciço, o 2 tem escada até a sacada da frente e os outros vão até o topo, com sacada em volta.
As medidas estão em `FAROL`, em `mundo.js`, e valem para andar e para o modelo. `pisoFarol` diz em que altura se pisa (chão, volta da escada, piso de cima, sacada ou degrau de fora), `tetoFarol` o que está acima da cabeça e `paredeFarol` segura na parede redonda, deixa passar pela porta e prende na grade. `baseFarol` acha a altura da base e quantos degraus a porta precisa.
Na escada a câmera gira junto (`torreAnda`), então basta andar para a frente. Quem está dentro não vê a casca (`noTorre`, `PL.tor`). Bicho não alcança quem está no alto.

Cada nível também vigia em volta da ilha (`vigia`, em `mar.js`, uma vez por segundo) e conta ao dono, mesmo com ele longe: 1, quem pisa na ilha (80 m); 2, avisa quem chega perto (200 m); 3, vizinhas, tubarões e caranguejos (420 m); 4, nome, nível e quem leva saque (800 m); 5, o mar inteiro, quem sai da neblina e quantos estão nos outros mares. O que sai do servidor é só o que aquele farol vê, então não dá para espiar. Amigo e grupo não contam como inimigo. O mesmo inimigo só gera outro aviso depois de 90 segundos longe.

## Cercado e filhotes

`cercado` e `cercado2` são feitos na bancada, com lugar escolhido (`NIV` diz de qual objeto é cada obra e o nível dela). Limite de animais por ilha (`CASTRO`): 8 sem cercado, 12 no nível 1 e 16 no 2. Quem mora na ilha anda até a porteira e fica dentro (`passoGado`, `cercaDe`); preso no caminho por 25 s, ou sem ninguém olhando, já aparece lá. Dois adultos do mesmo tipo dão um filhote a cada 20 minutos (`CRIA`, `criaGado`), até encher; o filhote cresce em 10 minutos (`CRESCE`) e antes disso não dá comida nem vai na corda. A ação `gt` colhe de todos de uma vez. `paredeCerca` segura a pessoa na cerca; pulando, ela passa por cima.

## Cais em níveis

`cais2` a `cais12` são feitos na bancada e mudam o visual do cais de casa. `nvCais` diz o nível, `PORTOS` a partir de qual cada vantagem vale, `porto(nv)` até onde e quanto ele empurra o barco (conferido em `ritmo`, no `server.js`), e `noDeque` onde se pisa.

| nível | o que faz |
|---|---|
| 2 | guarda a mochila inteira no baú sem sair do cais (ação `g`) |
| 3 | traz o barco de volta (ação `tj`) |
| 4 | barco 25% mais rápido a até 200 m |
| 5 | 2º barco de cada morador |
| 6 | conserto aqui rende o dobro, e barco afundado volta por metade |
| 7 | guardar tudo leva junto o baú do barco (`descarrega`) |
| 8 | 40% mais rápido a até 300 m |
| 9 | barco parado se conserta sozinho (`cuidaBarcos`) |
| 10 | piratas demoram 60% mais para voltar (`calma`) |
| 11 | cada nível do barco pede 10% menos |
| 12 | 50% mais rápido a até 400 m |

## Tamanho da ilha dos jogadores

De ponta a ponta a ilha tem uns 86 m (até 24/12 eram uns 70). Ela cresceu sem mexer no que já estava feito:

- **Em `MOLDES` (`public/mundo.js`):** `r: 44` é o tamanho de agora e `r0: 36` o antigo. `bruta` deixa o meio igual, ponto por ponto, e cria uma faixa de uns 8 m (`MAIS`) a partir de 11 m para dentro da praia antiga.
- **Plantas:** são sorteadas no chão antigo, com os mesmos números (a conta guarda quais foram cortadas pelo número). Só as palmeiras e pedras da beira andam junto com a praia.
- **Casas perto da praia antiga:** `assentaCasa` levanta o grupo de peças inteiro, o que faltar para o piso ficar acima da terra (no máximo uns 50 cm). Roda ao carregar a conta e não muda nada em quem já está certo.
- **Jangada:** a que estava no raso quando o servidor reiniciou vai para a vaga do píer (`soltaRaso`).
- **Mais gente morando (25/12):** cada pessoa a mais dá `MAIS_G` = 12 m de terra dos lados e atrás (eram 6), nunca do lado do píer. Com 4 pessoas a ilha tem 2,6 vezes a terra de uma ilha sozinha. O chão de antes não muda, ponto por ponto (`node /tmp/ilha.js` media isso: `grande(i, 0)` contra `grande(i, 3)`). Quem mudar esse número muda junto o `r` em `grande`, e o mapa dos piratas (`chaoP`) já segue.
- **Fundo do mar:** o quadrado da ilha grande entra no da vizinha; `assa` guarda o mais raso dos dois.
- **Se aumentar de novo:** o meio precisa continuar igual. Confira com casas feitas pelas regras antigas antes de publicar.

## Telhado, altura e câmera da casa (24/12)
As paredes têm `ALTURA` 3,2 e cada andar, `ANDAR` 3,22: dá para pular (1,28 m) sem bater a cabeça. As peças foram desenhadas com 2,7 e esticam em `larPassos` (`HA`: a parede inteira por igual; porta e janela só acima da verga). Quem já tinha casa sobe uma vez só (`subeCasa`, `c.alt`). O telhado é sólido: `alturaT` dá a altura dele em qualquer ponto, igual ao desenho; `pisoAlto` deixa pisar em cima e `tetoEm` segura a cabeça por baixo. Telhado e andares não somem mais: quem fica embaixo deles é a câmera (`soltaCam` não deixa atravessar parede; o teto limita a altura). `uDe` diz o que da casa pode ficar transparente: com a câmera dentro do cômodo, nada; em cômodo apertado, só a parede. Partes da casa com até 8 cm de diferença de altura têm um telhado só, e o beiral do telhado alto passa inteiro por cima do baixo (`telhaPassos`: `hU`, `tem`). O corrimão da escada segura dos dois lados (`ladoEscada`, `CORRI`), e pulando mais alto que ele se passa. Provas: `fresta.js`, `corrimao.js`, `telhado.js` e `vercasa.js`.

## Cerca solta e cocho (24/12)
A cerca e a porteira são coisas da ilha (`COISAS.cerca`, `COISAS.porteira`, na lista `c.co`), postas no chão em qualquer lugar e em qualquer ângulo. Cada uma guarda o meio (`x`, `z`), o giro `r` e o comprimento `g`; `pontas(o)` dá as duas pontas. `podeCerca` é a regra dos dois lados (terra, fora da casa, caminho do píer livre, nada embaixo, nunca uma em cima da outra). Na tela, `miraCerca` gira de 15 em 15 graus (`voltaO`), gruda na ponta solta mais perto e, apontando para um vão entre duas pontas soltas, a peça já sai do tamanho e no ângulo dele.

`currais(co)` acha os pedaços de terra fechados num quadriculado de meio metro: `s` são as cercas, `em(x, z)` diz em qual pedaço o ponto está (0 = fora), `l` as células, `p` as porteiras (dentro e fora) e `rumo` o caminho até um ponto rodeando as cercas. Com pelo menos um pedaço fechado, `c.feitos.curral` vale 1.

**Os animais ficam soltos e só entram de dois jeitos:** levados pela corda, ou sozinhos se o cocho lá dentro tiver comida e água (`temRacao`). Sozinhos, vão pelo `rumoP` até a porteira mais perto. Cerca nenhuma se atravessa; quem está dentro fica quando a comida acaba. Filhote só nasce dentro, com comida e água. `RACAO` diz quanto cada coisa rende e `COCHO`, quanto cabe e quanto cada animal come (`come`, só com o dono no jogo). A pessoa não atravessa a pé (`cercaSolta`), mas pula. Provas: `cerca.js` e `vercerca.js`.

O cercado antigo (`OBRAS.cercado`) e o celeiro de peças da casa (`CELEIRO`, material 5) saíram do jogo no mesmo dia: `contas.js` devolve para o baú tudo o que foi gasto neles.

## Corpo com janela aberta e em cima de barco (24/12)
Com uma janela aberta as teclas não valem, mas `corpoSo` termina o que o corpo começou (pulo, corrida, nado). Quem está em cima de um barco manda também `b: [altura dos pés em relação ao barco, se está no ar]` (`sobreB`; no servidor, `j.bh`): a onda de cada tela é diferente, e só com a altura do mundo a pessoa flutuava ou afundava no convés dos outros. Provas: `noar.js`, `pescaoutros.js` e `piscaporao.js`.

## Cama (24/12)
`COISAS.cama`, na lista `c.co`: vai no piso do térreo, embaixo de telhado, sem parede nem escada no meio (`podeCama`), até 4 por casa. Custa tábua, pano e prego. Quem cai acorda em pé ao lado da cama escolhida (`c.cama`; sem ela, a primeira): `emCasa` (jogo.js do servidor) usa `ladoCama` (`mundo.js`), e o recado `tp` leva a altura do piso em `h`. Com mais de uma, o botão ao lado dela troca (`cn`). Na barra de construir, cama e baú ficam na página Móveis (`OBSM`), para caber no celular em pé. Prova: `cama.js`.

## Portas, animais fora de casa e o relógio (24/12)
- **Portas:** ficam fechadas e abrem para o dono da ilha e para quem está no grupo dele (`donoP`), dos dois lados da tela (`portasCasa`). Amigo fora do grupo, inimigo e animal não abrem; quem está dentro de um cômodo fechado sempre sai (`noComodo`). As folhas são uma malha só por ilha (`I.fol`, forma em `folhaG`, desenhada por `larPassos` com `K.so`); porta machucada pelos piratas volta a ser peça parada e aberta. `passaP` é a colisão e `portaFecha`, a câmera. Prova: `portas.js`.
- **Animais:** `muros` (mundo.js) dá paredes e portas do térreo como linhas, e `naParede` (gado.js) guarda a distância do focinho (`FOCINHO`). Ao carregar a ilha, quem estava dentro de casa vai para fora (`foraDeCasa`); com a corda não dá para soltar lá dentro. Borboletas, vaga-lumes e passarinhos também não entram (`naCasa`). Cabem 50 por ilha (`CASTRO`), e na rede só vai inteiro quem mudou.
- **Relógio:** `DIA` é o dia inteiro em segundos (1 hora: 45 minutos claros e 15 de noite; eram 30 minutos, com 20 e 10). `diaEm` dá a hora do jogo de 0 a 1, com a noite mais depressa que o dia, e `DUR`, cada pedaço de tempo seco ou de chuva (8 minutos; eram 4).

## Casa no morro

O piso pode ficar até 7 m acima do chão, em cima de estacas (`ESTACA`), e acompanha o nível do vizinho. Morro acima, um piso novo sobe até 1,3 m (`DEGRAU`), que dá para vencer andando, e cada nível tem o telhado na sua altura. Embaixo de um piso alto anda-se pelo chão: `chaoEm(x, z, y)` recebe a altura de quem olha.

## Encaixe do baú na casa

Ao colocar ou mudar o baú de lugar, `encosta` (`mundo.js`) põe as costas dele na parede mais perto, vira a frente para dentro do cômodo e deixa deslizar alinhado, prendendo nos cantos e no meio. Longe da parede, mas em cima do piso, ele fica reto com a casa. Girar vai de quarto em quarto de volta. `bateBau` confere, no navegador e no servidor, se ele atravessa uma parede ou tapa a porta. Apontar para a parede vale como apontar para o pé dela (`ateParede`, em `jogo.js`).

## Letra, letreiro e ícones

- **Letra "Deriva"** (`public/deriva.woff2`): títulos, botões grandes e números. É a Lilita One com as curvas trocadas por cortes retos, como madeira talhada; licença em `public/deriva-licenca.txt`. O texto corrido continua em Nunito.
- **Letreiro** (`public/logo.svg` em duas linhas e `public/logo-linha.svg` em uma): desenhado a partir da letra. A jangada ao lado é separada, para balançar.
- A pasta `letra/` tem os programas que geram os dois (`talha.py` e `logo.py`, Python com fonttools, brotli e shapely).
- **Ícones**: todos em `ICO`, no começo de `public/jogo.js`, viewBox 24, contorno `#2a1508`, duas ou três cores chapadas e um brilho. Na página, `<svg class="i" data-i="nome">` já recebe o desenho; no código, `ico('nome')`.

## Tela de carregamento

O mar inteiro é montado atrás dela (`entraMar`, `constroiMar` e `acalma`, em `public/jogo.js`): ilha por ilha, das mais perto para as mais longe; depois tudo vai para a placa de vídeo; por fim a câmera dá uma volta escondida e a tela só abre quando os quadros ficam iguais. O que o servidor manda nesse meio tempo espera em uma fila (`CARR`). A resolução que deu certo fica guardada no aparelho (`ilhas-niv`). Voltar para o mesmo mar depois de uma queda não mostra a tela. O desenho é HTML e CSS no começo de `public/index.html`; ele só usa `transform`, para não parar enquanto o jogo trabalha.

### Dificuldade das ilhas do tesouro

**Menu em abas (25/12):** `#pausa` tem cinco abas (`#ab_jogo`, `#ab_graf`, `#ab_som`, `#ab_ctrl`, `#ab_conta`). A engrenagem abre na última usada (`abaP`, começa em Gráfico) e Esc abre em Jogo. Ajuste de ligar e desligar é um botão `.lg` com `role=switch` e `aria-checked`. Prova: `abas.js` (mede corte e sobra em cinco tamanhos de tela).
- **Gráfico do seu jeito (25/12):** embaixo da qualidade ficam Sombras (Baixa, Média, Alta), Bordas lisas e Reflexo na água. Mudar um deles liga a etiqueta "Personalizada"; tocar em uma qualidade volta ao normal dela. `AJ` guarda as mudanças (`ilhas-ajq`) e `comAj(n)` devolve a qualidade com elas: a sombra vem inteira de outra qualidade (`som`, `ar`, `mapa`, `suave`) e `re: false` desliga o espelho do mar. **Use sempre `QA`, nunca `QUALS[QL]`.** Em código de sombra, pergunte por `QA.som` e `QA.suave`, não por `QL`: agora existe Leve com sombra e Alta sem. Bordas lisas (`AA`, `ilhas-aa`) só mudam ao recarregar, porque são pedidas junto com o canvas.
- **Volumes (25/12):** Efeitos (`fx`), Animais (`ani`), Ambiente (`amb`), Música (`mus`) e Avisos (`ui`). A lista `BICHO`, em `som.js`, diz o que é voz ou passo de bicho. Som novo de animal: ponha o nome nela.

**Lava (25/12):** caranguejo e golem atravessam os rios de lava do vulcão (`anda`, em `mar.js`), soltando fagulhas. Só as feras param na beira. Antes eles ficavam presos do outro lado. Prova: `lavacar.js`.

**Fogo na chuva (25/12):** a chuva apaga a fogueira a céu aberto: para de assar e de cozinhar (`cz`), não cura e não ilumina, e continua de onde estava quando a chuva passa. Telhado em cima da célula dela protege (`sobTeto`). A conta sai do relógio (`fogoMolha`, `fogoAte`, em `mundo.js`), então vale com todo mundo fora. No servidor, `fogo.js` (`fimFogo`, `apagada`); no jogo, `fogoChuva` e `I.apg`. A forja tem toldo e não para. Prova: `fogochuva.js`.

**Ajuda da tela Criar (25/12):** o botão Ajuda de cada item, e cada material, abre os passos com foto (`public/ajuda.js`, com o texto, e `public/ajuda/*.webp`, 39 fotos de 640x360 tiradas do próprio jogo). Os dois só são baixados quando alguém abre a Ajuda. No jogo: `abreAj`, `pintaAj` e `AJP` (por onde a pessoa passou). Item ou material novo pede uma entrada em `ajuda.js`. As fotos saem de `ajudafotos.js` + `ajudalista.js` + `ajudawebp.py` (fora do repositório, no chat do servidor): quando um modelo mudar muito, é só pedir para tirar de novo. Prova: `mesa2.corpo`.

**Cair e esperar ajuda (25/12):** `servidor/tombo.js`. Quem está em grupo, ou mora junto, com alguém dele de pé no mesmo mar, não morre na hora: `morre` chama `tomba`, e a pessoa fica no chão 45 s (`j.tom`). Ação `lv` levanta (4 s, perto), `dt` desiste; sair do jogo caído é desistir. No leme, na água, na lava ou sem ninguém para ajudar, morre direto. Mensagem `tb`. No jogo é o estado `tombo` (nada responde, só a conversa), `TOM` e `P.tom`. Provas: `tombo.js` e `tombotela.js`.

**Lugar fixo (25/12):** cada conta tem o seu lugar no mar (`c.lg`, dado por `poeCasa`), igual em qualquer mar e para sempre. `completa` põe no mar as ilhas de quem está fora (jogou no último mês e tem pelo menos `JOGOU` de experiência), cada uma no seu lugar; `lugarLivre` só dá a alguém o lugar de outro com o mar cheio, e pega o de quem está há mais tempo sem jogar. Virar vizinho de um amigo troca as duas ilhas de lugar. No mapinha, até 400 m é em escala; dali para fora o mar é apertado na beirada (`pr`, em `mapa`), e as ilhas de jogadores viram bolinhas. Provas: `fixos.js`, `mar19.js`.

A dificuldade é da ilha, e não de quem chega (25/12): `TIPO_T` e `DIF_T` (`mundo.js`) dizem o tesouro e a dificuldade de cada lugar, iguais em todo mar quando ele abre (depois o sorteio troca: veja Maré). `DIFS`: fácil (nível 1), média (4), difícil (9) e muito difícil (15); evento é sempre `EV_NV` (8). `povoa` chama `fortalece(il, nvIlha)`, que aplica `forca`, `extras`, `feras` e `fartura`. Para acertar os números, `DIFS` e `forca` são os lugares. **Grupo:** `il.gente` é quantas pessoas já estiveram ali ao mesmo tempo desde que a maré começou (`genteNa`); cada uma a mais, até 4, põe um terço de bichos a mais (`maisGente`), 25% nas caixas em que ninguém mexeu e 60% na vida do chefe (`reune`, `reforca`). Vai na mensagem `m` (5º valor) e na receita (`e[3]`); no jogo é `I.gt`. No mapa, 1 a 4 pontos coloridos (`pontosD`). Prova: `ilhanv.js`.

### Minérios, forja e equipamento

- Minérios só nas ilhas do tesouro: ferro em todas, ouro no Gelo e no Vulcão, obsidiana só no Vulcão. `TIPOS[..].pic` é o nível da picareta que quebra (`nvPic`): 2 a de ferro, 3 a de ouro.
- A **forja** (`feitos.forja`, bit 16384) fica ao lado da bancada. A tranca (`fo: 1`) e `DERRETE` pedem uma bancada com forja, da própria ilha ou da de outro. Ela também é a bigorna (veja Equipamento). Derreter: 2 minérios de ferro e 1 madeira dão 1 metal.
- `danoDe` dá o dano da arma na mão e `protege` quanto do golpe passa (colete, armadura e escudo). A tranca dobra o tempo de arrombar.

### Predadores (servidor/feras.js)

- Aparecem nas ilhas de nível maior que 2. Das fáceis, só a Mata tem, e são 2 lobos (28/12, aviso do CaBriTo: quatro das seis Matas eram fáceis e ninguém achava lobo): `feras(id, n)` diz quantos. Lobos na Mata, cobras no Naufrágio, urso no Gelo. Ficam em `il.ini`, junto com os caranguejos.
- **Lobo:** quem vê alguém chama o bando (`ui`); de noite percebe de quase duas vezes mais longe (`nt`); depois de morder, dá a volta (`roda`). **Cobra:** enterrada (`esc`, golpe -2 na foto) até alguém chegar perto; envenena (`j.ven`, `VENENO` de vida por segundo) e comer fruta corta. **Urso:** empurra (`emp`).
- **Polvo:** aparece para quem comanda a jangada no mar aberto, longe das ilhas, do nível 4 em diante, a cada 2 a 5 minutos de mar aberto (de noite, antes). A cabeça e os quatro tentáculos ficam em `this.mol.ini`, uma "ilha" de número `NILHAS` que é o próprio mar. A jangada presa anda a 18% (`presa()`). O tentáculo marca onde a pessoa está quando levanta, e bate ali: quem sai do lugar escapa.
- **Polvo do tamanho do barco (25/12):** `M.polvoT(casco)` diz quanto ele cresce (1 na jangada, 2,1 no navio 20); vai em `e.tam` e no fim da linha de rede. No navio os tentáculos ficam colados na borda (`K.meia(w)`), para a espada alcançar do convés, e a cabeça fica na frente da proa. Quem está no leme ou no porão não apanha: sem ninguém solto no convés, o tentáculo desce no próprio barco e só ele gasta. Prova: `kraken.js`, `verkra.js`.
- **Dano no barco (26/12, `M.POLVO`):** ao agarrar ele arranca 6% da vida do barco (nunca afunda só com isso) e cada golpe tira pelo menos 2%. Sem tentáculos ou sem cabeça ele morre (antes o aviso dizia que fugiu). Prova: `polvodano.js`.
- Para testar o polvo: `POLVO=3` faz ele aparecer depois de 3 segundos no mar aberto.

**Navios piratas no mapa (28/12, aviso do CaBriTo):** `mapaCors` (`corsario.js`) manda a todos, uma vez por segundo, onde estão os navios que rondam o mar (`nvp`). O mapa grande e o mapinha desenham a vela preta; com o círculo vermelho, ele está caçando alguém. A balsa que ataca a própria ilha também aparece no mapa grande.

### Monstros (28/12)

- Oito bichos novos em `BICHOS` (`mon: 1`), com o desenho em `public/monstros.js`. Fracos: gosma e morcego. De luta: esqueleto e sapo gigante, que também cospe veneno (28/12: entrou no lugar da aranha, que o dono pediu para tirar; `restaura` troca as que estavam guardadas). De longe: arqueiro e bruxo. Fortes: golem e o guardião (chefe, guardado para a caverna).
- `MISTURA` (`mundo.js`) diz quais aparecem em cada família de ilha, por dificuldade; entram junto com os caranguejos em `povoa` e `reune`.
- `longe`: quem atira recua até essa distância. Os que atiram se revezam (`il.uT`, em `golpes.js`: 0,8 s entre um tiro e outro na mesma ilha), para dar tempo de desviar. Andando de lado, a flecha erra quase sempre.
- Prova: `monstros.js`.

### Ilha do Abismo e a caverna (28/12)

- A Ilha do Abismo (`abismo`, em `MOLDES`) tem uma boca de pedra (`boca`). Sempre há uma no mar, e no máximo duas: `cuidaAbismo` e `talvezAbismo` (`servidor/caverna.js`). Ela é sempre muito difícil e a maré dela dura 20 minutos (`T_CAVA`).
- A caverna é uma "ilha" à parte, nos lugares `CAVAS` em diante, nos cantos do mapa, fora do mar redondo. Nasce na primeira descida (`desceCava`) e acaba com a ilha de cima. Todos que descem pela mesma boca caem na mesma caverna.
- `escava` (`mundo.js`) faz o miolo: 19 salas numa grade, ligadas por túneis que só descem. Há dois desenhos (`cava1`, `cava2`). `cavD` diz a distância até a parede: segura a pessoa, os bichos e a câmera; `veCava` diz se dá para ver de um ponto ao outro. O servidor recusa quem aparece dentro da pedra (`foraDaCava`).
- Bichos: 45 para uma pessoa, e mais a cada pessoa que chega (`reuneCava`). Fracos na entrada, fortes no fundo. O Guardião fica na sala mais funda; os 3 baús de lá só abrem com ele vencido (`tr`).
- A água sobe do fundo aos 74% da maré (`afunda`). No fim, quem ficou é levado para cima.
- De fora, os amigos aparecem na ilha de cima (`vistaDe`). Quem volta ao jogo e não encontra mais a caverna acorda em casa.
- Desenho: `public/caverna.js`, um material só, com a luz das tochas pintada na pedra. No jogo, `NAC` é a caverna em que a pessoa está: sem céu, mar, chuva ou sol.
- Provas: `caverna.js` (regras) e `cavanda.corpo` (andar da entrada ao fundo).

### Botão Auto (28/12)

- `roboL` e `robo` (`jogo.js`), tecla L. É só o navegador apertando os botões pela pessoa, com as mesmas funções (`come`, `bebeCantil`, `golpe`, `usa`); o servidor confere tudo igual.
- Ordem: beber e comer, bicho perto (9 m; quem atira, 15 m), e coletar: o que está no chão, caixa, colheita, arbusto, árvore e pedra. Procura até 24 m e, sem nada, até 70 m, só por onde dá para ir a pé em linha reta (`passaR`).
- Nunca ataca gente. Na ilha de outro jogador só luta e pega mochila caída. O que a pessoa largou da mochila ele não pega de volta (`eu`).
- Direcional pausa por 1,4 s. Desliga ao cair, no leme e 45 s antes de a maré cobrir a ilha. Mochila cheia: só luta.

### Ilhas de evento (servidor/eventos.js)

- A cada 18 a 28 minutos (o primeiro, 6 minutos depois que o mar abre), se há alguém no mar, todos recebem um aviso (`ev`) e um minuto depois surge uma ilha em um dos 4 lugares vazios (`LUGARES`, de `EVENTOS` = 44 em diante). Fica 10 minutos (`T`) e só começa a afundar nos últimos 3.
- Três tipos, sem repetir o último: **Cratera do Meteoro** (ouro e obsidiana), **Navio Fantasma** (almirante e 5 fantasmas) e **Ilha do Colosso** (caranguejo gigante).
- **Chefes** (`chefe: 1` em `BICHOS`): a vida cresce 60% por pessoa a mais na ilha (`reforca`) e o prêmio inteiro vai para cada um que bateu nele (`caiChefe`). O golpe do colosso pega todos em volta (`area`); pular na hora escapa.
- O evento em andamento e o tempo até o próximo são guardados com o mar e voltam depois de uma atualização.
- Quem estava com a jangada em cima do lugar é empurrado para fora enquanto a ilha sobe (`mares`, no jogo.js).
- Para testar: `EVENTO=5` (segundos até surgir o aviso) e `EVK=meteoro`, `fantasma` ou `colosso`.

### Ranking, quem está jogando e aviso de atualização

- `GET /ranking` (servidor/ranking.js) devolve os números de cada conta e quem está no mar. Contadores na conta: `tp` (segundos jogados), `mt` (monstros), `ch` (chefes), `du` (jogadores vencidos), `saques`. Só saem dados que já aparecem no jogo.
- A janela `#rank` serve para a tela de início e para dentro do jogo (`abreRank('rk')` ou `abreRank('on')`). O quadro da tela de início é `#top5`.
- **Ao publicar, troque `novidades.json`** (`id` novo e até 6 frases curtas, para o jogador entender; só o que mudou agora, sem repetir as da publicação anterior). O aviso aos jogadores é automático.
- **Atualizar sem derrubar:** o servidor avisa com contagem de 5 s (`AVISO`, em segundos; fora de produção é 0) e fecha as conexões com o código 1012. No navegador, `pausaAtu` deixa o jogo parado na tela (`PAUS`: `passo` não roda) e tenta reconectar a cada 0,35 a 1,2 s; ao voltar, `entraMar` usa o caminho curto e `fimPausa` solta o jogo no mesmo lugar. Só depois de 25 s sem servidor aparece a tela de conexão perdida.
- **Depois de voltar (`versao_`):** se só o servidor mudou, um quadro pequeno (`#atu`) mostra as frases novas por 12 s. Se a página também mudou, ele sugere recarregar (Recarregar agora ou Depois, e lembra de novo a cada 12 minutos). `recarrega()` marca `ilhas-volta` e a página entra sozinha no mar. Se o protocolo mudou (código 4003), recarrega sem perguntar.
- O quadro não cobre o jogo nem os toques: no celular em pé fica abaixo da vida e do mapa; deitado e no PC, no alto, no meio. Teste: `pausa.js`.
- **Recarregar ou não:** atualização pequena não troca o `PROTOCOLO`: o jogo pausa 1 ou 2 s e segue com a página antiga, e o aviso de recarregar aparece uma vez só. Só troque o `PROTOCOLO` (que recarrega todo mundo) quando a página antiga não entende o servidor novo. No meio-termo, `"r": 1` em `novidades.json` faz o aviso voltar a cada 12 minutos.
- **Histórico:** `GET /atualizacoes` (servidor/atualizacoes.js) guarda a hora em que cada `id` de `novidades.json` chegou ao servidor e aparece em Menu, Ajustes, Atualizações. Se o `id` não mudou, entra a frase do commit, menos a que começa com "Interno:" e o que é só do dono do jogo (`SO_DONO`). Frase repetida, ou quase igual a uma que já saiu, é cortada na lista e no aviso (`semRepetir`, `soNovas`).
- Quem voltou com a página antiga aberta (`PAGINA` diferente) recebe um convite para recarregar. Mudança que quebra a página antiga continua pedindo `PROTOCOLO` novo.

### Sons (public/som.js)

- Só toca gravação: nenhum som é gerado por código. `som.js` tem o motor e a lista `SOM`; `jogo.js` só diz quando tocar. Passos, nado, queda, bichos e o som de fundo saem de `sons(dt)`.
- As gravações vêm em um arquivo só, `public/sons.pac` (2,4 MB; o formato está explicado no alto de `som.js`). Ele é baixado no primeiro toque na tela e fica guardado no navegador; o nome leva a versão (`?v=`), então pacote novo é baixado de novo.
- As mais usadas são abertas logo, uma por vez. As de evento, chefe e tempestade (`r: 1`) só quando alguém pede, e tocam assim que ficam prontas. Som contínuo que para de ser usado sai da memória.
- **Trocar ou criar um som:** as gravações foram feitas no ElevenLabs, no fluxo "Ilhas à Deriva - sons". Em `implantar/sons` estão os pedidos (`pedidos.txt`), quem baixa (`baixa.py`), as medidas (`mede.py`) e quem limpa, separa os passos, iguala o volume e junta tudo (`monta.py`, com o volume de cada som em `VOL`). Gravação ruim vai para `fora.txt`. Depois de montar, troque a versão em `PACOTE`.
- **Música** (`public/musica.pac`, 0,6 MB, baixada depois dos sons): só a de perigo, `Som.musica('tensa' | '')`, chamada em `sons(dt)`. Entra com piratas, fantasmas ou chefe por perto, ou com a jangada pirata a menos de 130 m, dá voltas e sai 9 s depois. Sem perigo não há música (o dono pediu para tirar a calma em 24/12). As faixas vêm em pedaços de 7,5 s que se cruzam; `musica.py` corta e acha o ponto da volta. Volume: `ilhas-volM`; em zero nem é baixada.
- Teste: `sons.js` toca todos no jogo e mede o volume de cada um; `mudo.js` confere que nada toca com o pacote vazio; `musica.js` confere quando cada música entra e sai.
- `SOM.nome()` toca no centro; `sonoro('nome', x, z, alcance, ...)` toca vindo daquele lugar (baixo e abafado de longe, do lado certo). Atraso sempre com `at`, nunca com setTimeout.
- `Som.ambiente({...})` diz quanto de cada som contínuo (mar, vento, chuva, fogo, casco, vulcão, grilos) deve estar tocando; em zero, ele é desligado de verdade.
- Volume: `ilhas-volE`, `ilhas-volA` e `ilhas-volM` (0 a 100, 70 é o normal). `Som.quieto(ms)`: não tocou nada nesse tempo (passos e fundo não contam); serve para o clique e o aviso não tocarem em cima de outro som.

### Log: por que o fps caiu

O log (v14) anota em todas as telas, não só andando, e dá uma causa a cada quadro atrasado. `QF`, no `jogo.js`, guarda os últimos 16 quadros com o tempo de cada parte: regras, telas, minimapa, desenho, montagem, mensagens do servidor, navegador (arrumar e pintar a página) e placa. `culpaQ` escolhe a causa. Com a placa pesada, o navegador fica parado esperando por ela, e esse tempo conta como placa.

`FATOS` são as coisas que acontecem de vez em quando (sombra das construções refeita, minimapa, mensagem grande, chuva...). O log compara quantos quadros atrasam com e sem cada uma: é isso que mostra o que derruba de verdade. Coisa nova que rode de vez em quando e pese entra nessa lista.

O log começa do zero quando a pessoa entra no jogo (`zeraLog`): nem a partida anterior, nem a tela de entrada, nem o carregamento aparecem nele. Prova: `logzera.js`.

Nada de montar modelo por `setTimeout` com a pessoa jogando: o que pode aparecer depois entra na lista `MONTA`, feita na tela de início e, o que sobrar, na de carregamento.

A sombra das construções fica guardada e só é refeita quando algo muda. Não marcar `SPA.suja` a cada quadro: a maré fazia isso e a sombra inteira era refeita 60 vezes por segundo (metade dos quadros de um log de 5 minutos).

Montar ilha: `obraPassos` faz tudo em passos curtos, até a torre do farol. Função pesada nova vira gerador (`function*`), com `yield` entre as partes, e a versão de uma vez é `(...a)=>tudo(gerador(...a))`.

Não animar `box-shadow` nem `filter` sem parar: o navegador repinta a tela em todo quadro. Para piscar, uma camada com `opacity` (`acende`).

## Missões, moedas e itens raros

Botão ao lado do de amigos (tecla J). Cada pessoa tem três missões ao mesmo tempo: fácil, normal (nível 3) e difícil (nível 6), de coletar, matar ou fabricar.

- **As listas ficam em `public/mundo.js`:** `MI` (prêmio e espera de cada dificuldade), `MISSOES` (o que pode sair, a partir de que nível e o que a pessoa precisa ter), `VALE` (por quais alvos conta cada bicho) e `RAROS` (nome, onde achar e a chance, 1 em `em`).
- **As regras ficam em `servidor/missoes.js`.** Quem conta é o servidor, na hora de colher (`colheu`), derrubar (`derrubou`), fabricar ou abrir caixa (`mis`). Tirar do baú, pegar do chão e pôr de volta na caixa não contam.
- **Guardado na conta:** `moedas` e `mi`. Não ocupam a mochila e não se perdem. Vão para a tela junto com o `eu` (`moe`, `mi`).
- **Itens raros são itens (26/12, pedido do dono):** estão em `ITENS` com `r_` na frente (`r_po`), então mochila, baú, chão, morte e troca saem de graça. Entram mesmo com a mochila cheia (`acha`). Do baú, nem pirata nem saque levam (`M.ehRaro`). `temRaro(c, k, so)` e `tiraRaro`: `so` conta só a mochila (Navio Mercante). As contas antigas (`c.raros`) mudam sozinhas em `completa`: baú para quem mora sozinho, mochila para quem divide a ilha, com recado. Prova: `raroitem.js`.
- **Menos loot (27/12, pedido do dono):** as caixas dão perto da metade do metal e menos da metade das pérolas. A quantidade da ilha difícil segue `farturaC` (até 1,8 vez; era `fartura`, até 3), e `fartura` ficou só para a chance dos raros, que não mudou. Semente em caixa 10% (era 30%), em arbusto 8% (era 22%), equipamento em caixa 2,5% (era 5%), vezes a fartura. Pé de cenoura e batata do mato: metade sumiu, volta em 1 hora, e a semente sai em metade das vezes. A colheita dá 1 semente de volta, e 2 em 10% das vezes. Quanto sai de uma ilha inteira: `loot.js`.
- **Ilha difícil vale mais (26/12):** `raro(j, k, w)`: bicho e caixa de ilha do tesouro contam `M.fartura(nível)` tentativas de uma vez (1 na fácil, 2,6 na muito difícil), e o equipamento em caixa segue a mesma conta.
- **Chance dos raros (26/12):** cada `RAROS` tem `em` (1 em tantos) e `g` (na tentativa `g` sai de qualquer jeito). `c.az` conta as que não deram, e a aba Itens raros mostra. Antes era 1 em 100 por chefe de evento, que aparece a cada hora: quase ninguém via. Prova: `raros.js`.
- **Mensagens:** `mr` recebe o prêmio e `mt` troca a missão. O servidor responde com `mf` (completou), `mr` (prêmio) e `ra` (achou um item raro). Os itens com `grito` são anunciados para todo mundo.
- **Ainda sem uso:** as moedas e os itens raros. Vão servir para as armas especiais e para o aprimoramento de +1 a +5, com chance de falhar.
- **Espera entre as missões (`MI`, maior desde 25/12, a pedido do dono):** fácil 30 min, normal 2 h, difícil 6 h; trocar uma missão: 10 min, 30 min e 1 h 30.
- **Para testar:** `MISSAO=5` encurta a espera entre as missões e `SORTE=50` multiplica a chance dos raros.

## Navio Mercante

Um navio grande que chega, ancora no meio do mar por 15 minutos, vai embora e volta 10 minutos depois. É lugar seguro e tem a loja. O primeiro chega 90 segundos depois que o mar abre.

- **Regras em `servidor/navio.js`:** as fases (`nv.f`: 0 longe, 1 chegando, 2 ancorado, 3 indo embora), a área segura (`seguro`, até as boias, a 70 m), quem está a bordo (`aBordo`) e a loja. As fases continuam de onde estavam depois de uma atualização do jogo.
- **Na área segura** jogador não ataca jogador, tubarão não morde e o polvo não aparece. A bordo a vida volta 3 por segundo.
- **Preços (26/12):** coisa feita custa e vale um pouco mais que as partes. `precos.js` confere isso e se não dá para lucrar comprando e revendendo.
- **Venda e ajuda têm o mesmo código `lv`:** com `k` é venda, com `id` é levantar quem caiu. Um engoliu o outro por um dia; `repetidos.js` agora acusa.
- **Forma e preços em `public/mundo.js`:** `NAVIO` (lugar, tempos, medidas, obstáculos), `pisoNavio` (altura de cada ponto: convés, castelos, escadas, prancha, cais) e `LOJA`. Quem anda, no jogo e no servidor, usa `pisoNavio`.
- **Loja:** `lc` compra e `lv` vende; o servidor responde `lj`. Vender rende até `TETO` moedas por pessoa em cada visita, e o Pó de Estrela é limitado a `LIM` por visita (`c.loj`). Comprar custa sempre mais do que vender rende.
- **Desenho e tripulação em `public/navio.js`.** A tripulação só existe na tela de cada um; o servidor não sabe dela.
- **Para testar:** `NAVIO=5` faz ele chegar em 5 segundos, e `NAVIO_FICA=60` encurta a visita.

## Tubarões e nado

São `NTUB` (70 desde 26/12; com 24 quase ninguém via um no mar maior) por mar, no servidor (`povoaTubaroes` e `tubaroes`, em `mar.js`). Cada um tem a sua casa, sorteada pelo número do mar: é sempre a mesma, para todo mundo, a mais de 105 m de qualquer ilha e 190 m do navio. Ele ronda até `TOCA` metros da casa, só caça quem nada a menos de `FARO` metros e desiste a `LONGE_T` da casa. Ninguém é caçado a menos de `COSTA_T` metros do meio de uma ilha. O tubarão nunca muda de lugar de repente: onde não tem, dá para nadar. A página recebe os 3 mais próximos, até 190 m.

Nado: `ANDA.nado` normal e `ANDA.nadaR` com Shift ou o analógico até o fim, que gasta fome como a corrida.

## Predadores: golpes de longe, bando e água (24/12)

`servidor/golpes.js`; o que cada bicho sabe fazer está em `BICHOS` (`mundo.js`), nos campos `tiro`, `bote`, `inv`, `salto` e `nd`.

- **De longe (`tiro`):** pedra (caranguejo, do nível 4 da ilha em diante), gelo que deixa lento (gelado), fogo (brasa), veneno (cobra), rocha (rei e colosso) e bala (almirante). O tiro cai onde a pessoa estava; o círculo vermelho mostra onde, e sair dele escapa.
- **Especiais:** lobo dá o bote, urso faz investida em linha reta (se bater em algo, fica tonto por 1,8 s), rei pula e cai com uma pancada em volta (pular na hora certa escapa).
- **Bando:** quem apanha chama os que estão a até 15 m (lobos, 26 m). Do nível 3 da ilha em diante, quem vê alguém também chama os vizinhos.
- **Água:** `nd` é a parte da velocidade que ele mantém nadando. Persegue até 46 m da beira, pega quem nada e quem está na jangada, e volta para casa quando desiste. Brasa não entra na água.
- `dific.js` mede quanto cada ilha cobra, por nível, de quem luta parado e de quem desvia. Provas: `golpes.js`, `vergolpe.js`.

## Vida da jangada (24/12)

`servidor/jangada.js`; os números em `VIDAJ`, `BATE_V` e `CONSERTAJ` (`mundo.js`): 100 no nível 1, 150 com vela, 240 com casco e 340 com leme. Quem percebe a batida é o servidor (`bateu`, chamado em `posicao`): a velocidade cai de uma vez de um aviso para o outro, porque a página inverte a velocidade ao bater. Encostar devagar (até 3,2 m/s) não gasta.

- **Jangada com jangada:** agora uma segura a outra (`bateJan`), e as duas perdem conforme a velocidade entre elas. Amigos e grupo perdem 40% disso; iniciante não perde nada para os outros; perto do Navio Mercante ninguém perde. O tentáculo do polvo também gasta.
- **Conserto (`jc`):** em cima dela parada, com madeira (níveis 1 e 2), tábua (3) ou tábua e barra de ferro (4).
- **No zero (`naufraga`):** a pessoa cai no mar, o baú dela fica boiando, os animais presos se perdem, e no píer faltam 10 troncos e a corda para montar de novo. Os níveis continuam.
- A barra dela entra no lugar da linha do nível, só a bordo ou perto dela quebrada. Prova: `durajan.js`.

## Luz do farol (25/12)

- O facho desce até encostar na água a `FACHO_L` metros (70 a 130, por nível). `facho(p)`, em `FACHO`, diz quanto cada ponto está iluminado; água, chão e plantas usam a mesma conta (`noFacho`), com até dois faróis por perto (`U.uFa`, `U.uFaI`, postos por `faroisVivos`).
- Pessoa, barco e casa: quando o facho passa por quem joga, a luz da fogueira (`brasa`) acende por cima dele em branco quente. Não há luz nova na cena. Prova: `verfarol.js`.

## Escavação (25/12)

De manhã dava para descer 8 m, com pedra, minério e corda. O dono pediu para tirar no mesmo dia: agora é **até 2 pazadas em cada lugar**, meio metro no total.

- **O chão afunda um pouco e fica assim.** Cada ilha tem um `Solo` (`mundo.js`): uma grade de 0,5 m, contada do meio da ilha, com a profundidade em unidades de 5 cm. Números em `CAVA` (`pa` por pazada, `lim` o máximo).
- **O que sai:** `SOLO`, por tipo de ilha, na 1ª e na 2ª pazada: pedra, e com sorte ferro, enxofre, ouro, pérola ou baú enterrado. O mesmo lugar não dá duas vezes, nem depois de tapado (bits 12 a 19 do `Solo`). Só precisa da pá.
- **Os buracos fundos que já existiam** sobem até meio metro quando a conta carrega (`Solo.raso`), e cada corda volta como 8 fibras no baú.
- **A chuva fecha (26/12):** a cada `CAVA.chuva` (40 s) de chuva todo buraco sobe um ponto (`chuvaBur`, `Solo.enche`); uma chuva inteira fecha duas pazadas. Vai uma mensagem curta, `bu { i, s: 1 }`, e a tela faz a mesma conta (`encheBu`). A chuva que caiu com a ilha fora do mar conta na volta (`c.cavT`, `M.molhou`). Onde fechou a terra é nova: dá para cavar e achar coisa outra vez. Prova: `chuvabur.js`.
- **Onde não cava:** beira da água, caminho do píer, embaixo da casa, raiz de árvore viva, coisa construída (`naoCava`). Na ilha de alguém só cavam os donos, amigos e grupo. Até 3.600 pontos por ilha.
- **Muda de árvore** se planta onde a pá passou (`pm`, `plantaMuda`): a terra volta em volta dela. **Tapar:** Construir, Remover, apontar para o lugar (`tb`).
- Móvel e cerca não vão em cima do lugar cavado (`furado`). Graveto e pedrinha dali vão para a mochila.
- Pedidos `cv`, `tb` e `pm`; mensagem `bu { i, d: [ponto, valor, ...] }`, e `cv` no `det`. Prova: `cavar2.js`.
- **Na tela:** `chaoFuro` tira da malha da ilha os quadrados cavados e `pedacoC` faz a malha nova, em pedaços de 12 m. `altF` é a altura já com o que foi cavado; `alt` continua a do chão de antes (água, construção e plantas usam ela).

## Recurso de cada animal e cozinha (25/12)

- **`GADO[k].res`:** galinha dá `ovo`, porco `trufa`, cabra `leite` (e lã). Um a cada `LEITE` segundos, até 4 por animal. Antes tudo virava fruta.
- **Ovelha, vaca, pato e coelho (25/12):** números em `GADO`. `x`: rende x vezes mais (a vaca junta 8 leites, a cabra 4). `min`: só sai quando juntou isso; a lã da ovelha precisa de 3 dos 4 (uns 18 min) e volta a crescer do zero depois da tosquia. O servidor manda quanto cresceu (`laDe`, 16º número de cada animal em `gd`) e a página mostra em `a.la`. Ovelha sem dono está sempre cheia e chega em casa assim. O pato bota no chão, como a galinha. O coelho não dá nada vivo, mas tem filhote na metade do tempo (`cria`). A cabra passou a dar só leite: a lã é da ovelha. Onde nascem: `MANSOS`. Prova: `animais.js`, `veranim.js`.
- **Ovo e trufa aparecem no chão** (`bota: 1`), perto do animal: `bota` em `servidor/gado.js`, a cada 4 s. Ficam na conta do dono da ilha, `c.chg = [[id, qual, x, z]]`, contados do meio da ilha; vão no `det` e na mensagem `cg`. Pega quem mora, amigo ou grupo (ação `go`, 2,8 m). "Colher tudo", dentro da cerca, junta os do chão e o leite.
- **Cozinha (`OFICINA.cz`):** usa o mesmo código das oficinas (fila, prontos, roubo), na fogueira. Cabem 30. Receitas em `R`; o que cada comida devolve, em `COME`: `f` fome, `s` sede, `v` vida. Toda comida cura: crua de 3 a 6, assada e cozida de 14 a 80. As de `CURA` (10) para cima valem até de barriga cheia.
- Na tela: `ovosNoChao` (uma malha por tipo) e o vapor na panela da fogueira (`panela`). Provas: `cozinha.js`, `vercoz.js`.

## Móveis nos andares de cima (25/12)

- **O andar é o quarto número do lugar:** `c.bp` e `c.mv[k]` são `[x, z, giro, andar]`, e as coisas de `c.co` têm `a`. Sem ele, é o chão ou o térreo. Sobem só os de `M.SOBE` (baús, bancadas de carpinteiro e pedra, cama, lampião, tocha). `pisoDe(mc, x, z, andar)` dá a altura; `juntos` nunca junta dois andares.
- **`aberto`** agora sobe e desce pelas escadas: baú lá em cima precisa de um caminho até a porta.
- Tirar um piso com coisa em cima é recusado; se os piratas derrubam, `desceCoisas` leva tudo para o andar que ainda tem piso.
- **Alcance por andar:** na tela, `acoes` corta o que está em outra altura (`fora`); no servidor, `mesmoAndar` vale para o baú, o saque e as mochilas caídas.
- **Escada:** a colisão segue a forma dela. Do ponto `PASSA_E` em diante cabe uma pessoa em pé embaixo e o vão fica livre dos três lados (`ladoEscada`). Provas: `andares.js`, `verand.js`.
- **Píer:** o botão de guardar no baú saiu. No lugar, "Chamar" traz o barco: do píer (nível 2) ou de qualquer praia da ilha (nível 3).

## Bancadas de carpinteiro e de pedra, e árvore de bordo (24/12)

- **Oficinas (`OFICINA`, em `mundo.js`; regras em `servidor/forno.js`):** a forja (`fn`), a bancada de carpinteiro (`cp`) e a de pedra (`pd`) usam o mesmo código: fila, tempo, prontos à espera e roubo. As mensagens levam `o` com a chave; na conta do dono ficam em `c.fn`, `c.cp` e `c.pd`, e na tela em `I.fn`, `I.cp` e `I.pd`.
- **Carpinteiro (`carp`, bit 32768):** 20 madeiras e 6 fibras, com as mãos. 3 madeiras viram 1 tábua em 10 s; 2 madeiras de bordo viram 1 tábua de bordo (`tbordo`) em 3 min. Cabem 120 (60 na forja). A tábua não sai mais da bancada comum (`FEITIO` ficou só com pano).
- **Pedra (`pedr`, bit 65536):** 20 madeiras e 30 pedras, na bancada. 3 pedras viram 1 `bloco` em 20 s.
- As duas são objetos da ilha como o coletor de chuva: mudam de lugar na página Criar (`MOVEL`, `PADRAO`).
- **Árvore de bordo (`bordo`, em `TIPOS`):** 2 em cada Ilha da Mata e Ilha Gelada, sempre por último na lista de plantas. Pede machado de ferro (`mac: 2`), dá 3 madeiras de bordo e volta em 3 horas.
- Provas: `bancada.js`, `verbancada.js`, `verbordo.js`. `FORJA=8` acelera as três.
## Pedidos do dono para testar (`servidor/pedidos.js`)

Lista de ajustes que valem uma vez só, na partida do servidor e só na conta do dono. O que havia antes fica em `c.antes`.

## Barco da pessoa, do nível 1 ao 20 (24/12)

- **Uma linha só.** A jangada (níveis 1 a 4) vai crescendo e vira navio (5 a 20). Pedido do dono: nada de dois barcos separados pulando nível. Tudo na janela da ponta do píer (`abreNau`), aba Nível, com os 20 níveis em sequência. Vela, casco e leme (2 a 4) também continuam na bancada.
- **2º barco:** com o cais no nível 5 cada morador pode ter dois. O 2º começa do nível 1, igual ao primeiro. A pessoa escolhe qual fica na água; o outro fica parado na vaga dele (veja "Vagas do píer e escada do navio"). A jangada tomada dos piratas vale como 2º barco mesmo com o cais no nível 1.
- **Conta:** `c.barcos = [{ n, e, p, q, jv }]` (nível, material já entregue, peças, quebrado, vida de quem está guardado) e `c.bu` (qual está na água; a vida dele é `c.jv`). `sincN`, em `servidor/nau.js`, copia o que está na água para `c.feitos` (`vela`, `casco`, `leme`, `nau`, `nc`, `nl`, `na`, `nh`), e o resto do jogo só olha para `feitos`. Ele também passa as contas antigas (`c.nau`) para o formato novo: quem já tinha navio ficou com os dois barcos.
- **Medidas em um lugar só:** `casco(n)`, em `mundo.js` (convés, meia largura, leme, baú, mastros, canhões, cabine, vaga no píer), no servidor e na tela (`cascoDe(feitos)`).
- **Níveis (`NAUS`) e peças (`PECAS_N`):** cada nível custa mais que o anterior (`custoBarco` tira 10% com o cais 11) e o material é entregue aos poucos. Canhões construídos à parte: 1 do nível 5 ao 8, 2 do 9 ao 12, 3 do 13 ao 16 e 4 do 17 ao 20. Lanternas no 12, proa de ferro no 14 e chapas de aço no 17.
- **Barco em cima de outro (`separa`, `aguaLivre`, em `jogo.js`):** quando dois barcos aparecem no mesmo lugar (o dono volta e a jangada dele surge na vaga em que o meu está), eles não se seguram (`PORCIMA`), e o que não está na própria vaga desliza até a água livre mais perto, com quem está no convés junto. Prova: `porcima.js`.
- **Passageiro:** qualquer pessoa sobe a bordo, desce ao porão e sobe na cabine; canhão só para amigos e o grupo do dono, baú só para o grupo, leme só para o dono. Prova com dois jogadores: `passageiro.js`.
- **Subir pela água:** nadando de encontro (`agarra`) ou pelo botão Subir (`bordaB`). A mão alcança até `SOBE_B` metros acima dos pés em barco; mexeu na altura do convés, rode `sobenavio.js`.
- **Por dentro (`pisoB`, em `mundo.js`):** diz onde se pisa em cada ponto e altura. Do 11 em diante dá para entrar na cabine pela porta; do 13 em diante tem porão (`por`), com a boca do lado direito, longe do mastro. O resto do navio continua à vista: o convés é o teto do porão. `zonaN` diz se a pessoa está no porão (`p`) ou na cabine (`c`), e `mostraPorao` põe o de dentro (`poraoG`, `cabinaG`) e tira o poço escuro e a porta fechada (`tampaG`), que é o que os outros veem. A tampa invisível (`mTampa`) não deixa a água aparecer dentro do casco
- **Corpo dentro do navio:** `tetoNau` é o teto (ninguém atravessa o convés pulando), `noNavioP` são as paredes, a porta, os móveis (`moveisC`), as grades e a escada, sempre comparando com o lugar de antes do passo: quem anda não passa, quem pula por cima da grade ou do corrimão passa. `agarra` não vale lá embaixo. `camNau` segura a câmera do lado de dentro, e bem perto do corpo ele some
- **Voltar para o mesmo andar do navio:** `lugarJ` guarda `hb`, a altura dos pés em relação ao barco. Quem recarrega a página, ou está jogando quando o servidor é atualizado, volta para o porão, a cabine ou o leme, e não para o convés. Vale também para quem está de carona. Prova: `voltanavio.js`
- **Vela que tapa a vista:** `velaTapa` vê se ela está entre a câmera e a pessoa; nesse caso o pano fica transparente (`mJaV`)
- **Canhões do porão (13 em diante):** o 2º e o 3º ficam embaixo (`can` com três números: o terceiro é a altura do berço) e atiram pela janela do casco (`portN`), até 65 graus para cada lado (`GIRO_P`; o servidor confere em `tiroCanhao`). A câmera vai para fora do casco. Prova de tudo isso: `navio2.js`; fotos: `vistanavio.js`
- **Colisão (`moveB`, em `jogo.js`):** usa o contorno de `casco(n)` contra a praia (`rasoB`), a beirada do cais (`contatoB`, `beiraC`), os outros barcos (`bolasB`) e o Navio Mercante. O barco é empurrado para fora do que encostou e desliza; só o movimento que piora é segurado, então ele nunca fica preso. Prova: `colisao.js` (`NV` barco, `CA` cais).
- **Velocidade:** as jangadas fazem 6,5, 9, 10,5 e 12 m/s do nível 1 ao 4, com o vento mudando até 1,8 (`VELJ`; em 27/12 o dono achou os 18 m/s de antes rápidos demais). Do 5 ao 13 o barco vai ficando mais lento, de 12 a 8 (`VELN`). Perto do próprio píer (`porto`) o barco ganha de 25 a 50%, e a jangada, 10% (`PORTO_J`). A página e o servidor (`ritmo`) usam as mesmas contas. Com dois mastros (16) o barco sobe para 9.
- **Canhão (`CANHAO`, `tiroCanhao`):** a mira anda no mar (`MC`, em `jogo.js`), de 5 a 110 metros, e a vela some para não tapar. Cada tiro gasta 1 bala e 1 pólvora. **A bala vale para tudo onde cair** (`caiCanhao` no mar, `caiNaTerra` na ilha): barco, gente, bicho, pirata, animal, árvore, pedra e parede de casa. Casa de outro jogador só apanha com o dono no jogo, sem escudo, sem ser amigo ou do grupo e os dois fora da proteção de iniciante (`podeDerrubar`); a própria casa não apanha. Prova: `cantudo.js`. Amigo ou alguém do grupo do dono também atira. Valem as proteções de iniciante, de grupo e do Navio Mercante.
- **Bala e pólvora:** na forja. O enxofre sai das rochas do Vulcão Negro.
- **Afundou (nível 5 em diante):** o barco fica quebrado (`q`) e vai para a água o outro; quem só tem um usa uma jangada de reserva (nível 2) até consertar (`nr`). Nível e peças não se perdem. Do 1 ao 4 continua como antes: monta de novo com metade dos troncos.
- **Mensagens:** `ne` (entregar), `np` (peça), `nr` (consertar) e `ub` (trocar), todas com `b` = 0 ou 1; `ca` (tiro); de volta, `ub`, `nn` e `ct`.
- Provas: `barcos.js` (só o servidor), `verbarcos.js` (janela, cais e 2º barco), `vernau.js` (leme e canhão), `naudois.js` (carona) e `galnau.js` (fotos).
- **Desmontar (26/12, `nd` em `acaoNau`, conta em `M.sobraB`):** na ponta do píer, aba Usar, em dois toques. Metade do material volta para o baú de casa (um quarto se estava quebrado, `JAN_P` se é a dos piratas), e o que foi entregue na obra volta inteiro. O barco em uso longe do píer só pode ser abandonado: não volta nada, e o baú dele fica boiando (`boiaBj`). Sem barco nenhum, a pessoa monta outra jangada. Prova: `desmonta.js`.

## Limites da ilha (25/12)

- Os números de `COISAS[..].max`, `CASTRO`, `ARVS`, `BAUS` e `MAX_PECAS` valem para um morador e dobram a cada novo (`limDe`, `maxDe`, `limBaus`, `pecasMax`, em mundo.js): plantação, animais e árvores 30, 60, 120, 240. A casa para em 960 peças; camas são uma por morador.
- Quem saiu: `cortaExtra` (morar.js) tira o que passou do limite, do mais novo para o mais velho. Material vai para o baú, sementes e mudas voltam, animais a mais vão embora. Casa e camas ficam.
- Quem já tinha mais do que o limite antes desta versão não perde nada; só não põe mais.
- Prova: `limites.js`.

## Arco em 1ª pessoa (25/12)

- Segurar o ataque com o arco leva a câmera ao olho (`primeira`, em jogo.js): a cabeça some, o corpo gira junto da vista e o arco fica sempre na frente. No computador o cursor fica preso (`prendeRato`), então o mouse mira sem parar na borda; no celular é o dedo.
- Apontando para alguém ou para o chão a até `ARCO.livre` (60 m), a flecha vai até lá (`at` com `c`). Para o céu ou mais longe, vai a direção (`at` com `v`) e o servidor calcula a subida e a queda (`lancaF`, em mundo.js). O toque rápido continua com `ARCO.alcance` (30 m).
- Prova: `arco1.js` (navegador).

## Predadores avisam (25/12, servidor/golpes.js)

- Antes de avançar, lobo, urso, cobra e tubarão avisam (`avisa`, `M.AVISO`): mensagem `ez` com `avisa`, sinal em cima do bicho e um tempo para recuar. Quem recua escapa (`calma`). Quem apanhou não avisa. Prova: `avisa.js`.

## Mudas (25/12)

- Aparecem na mochila (não ocupam lugar). Tocar em uma abre a escolha do lugar (`plantaDaMochila`); em Construir, Plantio, Mudas também. Não precisa cavar antes, só ter a pá (`poeMuda`, em arvores.js). No lugar cavado, com mais de um tipo, abre a janela para escolher.
- Regar (`rg` com `i` e `n`) corta pela metade o tempo que falta, uma vez por muda. Um gole vale para a terra arada e as mudas em volta.
- A pá em uma árvore plantada já crescida dá a muda e ela continua em pé, como nas outras. Crescendo ou cortada, ela sai do lugar.
- Provas: `mudas2.js` (servidor) e `mudatela.js` (navegador).

## Navegação automática (26/12, ideia do MAGO)

- No mapa, escolher uma ilha mostra **Ir sozinho**. Já no leme, o barco sai na hora; senão, espera a pessoa pegar o leme (`AUE`). Vale para o próprio barco e para o de alguém do grupo. Mexer no controle devolve o leme; com uma janela aberta, ele continua.
- `auCaminho` (`jogo.js`) procura o caminho numa grade de 14 m, longe da terra, dos píeres e do Navio Mercante, com folga pelo tamanho do barco, e endireita os trechos. `auLeme` faz o papel do controle: aponta, diminui nas curvas e na chegada, freia e, se travar, dá ré e traça de novo (até 4 vezes). Quem anda continua sendo `navega`, então velocidade, vento, batidas e a conferência do servidor não mudam.

## Vagas do píer e escada do navio (25 e 26/12)

- **Vagas:** cada barco de cada morador tem um lugar fixo. Com mais de uma pessoa na ilha, ou com o 2º barco liberado (cais 5), sai da ponta do píer uma passarela com um braço por morador e uma vaga de cada lado: até 8. Medidas e contas em `mundo.js`: `ALA`, `bracos`, `ala`, `vagaP`. Servidor e tela usam a mesma conta (`vagaB` e `poeVaga`); `J.vp` é o número do morador. `noDeque` já inclui a passarela.
- **Barcos parados:** `parados(il)` (`nau.js`) lista os que ninguém está usando: o 2º de cada um e o 1º de quem está fora. Vão na receita da ilha (`d.vb`) e a tela desenha em `I.pb` (`poeParados`), boiando com a onda (`boiaParados`).
- **Quem entra** com o barco perto do próprio píer encontra ele na vaga (`entraVaga`); quando muda quem mora na ilha, `arrumaPier` leva cada barco para a vaga nova.
- **Leme do barco parado:** em cima dele, a ação `bp` troca o barco em uso (`lemeParado`), e o outro volta para a vaga. Não troca com gente ou animal no barco que ficaria para trás.
- **Barco emprestado:** a mesma ação `bp`, com `p` (qual morador), pega o barco parado de quem mora junto, mesmo com o dono fora do jogo. `c.emp` = { d, i } e `c._eb` (o barco, só na memória); `empresta` e `devolve` em `nau.js`. A vida volta para o dono, e se afundar é o barco dele que espera conserto. O baú é sempre o de quem está usando. Acaba quando a pessoa pega outro barco, sai da ilha, ou some do jogo e não volta a tempo (`fimEmp`, `lento`). Se o dono volta (`pegoEmp`), ele fica com o 2º barco; sem outro, recebe o dele na hora e a pessoa segue no próprio, no mesmo lugar. Provas: `emprestimo.js` (servidor) e `emprestatela.js` (navegador).
- **Jangada dos piratas:** é de quem pegar o leme primeiro, seja quem for (`tomaJangada`). Vale em pé na areia, no convés ou nadando ao lado, até 8 m; só não vale para quem está no leme do próprio barco (28/12). A pessoa já sai com ela.
- **Sem prancha (26/12):** a prancha que baixava sozinha saiu, porque ficava esticada e feia. Do nível 8 em diante o navio tem **escada própria no casco**, dos dois lados (`ESCADA(K)`, em `mundo.js`, diz onde; o modelo é `escL`). Sobe andando de encontro a ela (`naEscN`) ou pelo botão Subir, também com animal na corda; no convés, perto dela, aparece Descer (`desceN`, `comecaDs`), que é a subida de trás para a frente. Jangada e barcos do 5 ao 7 são baixos e não têm escada.
- **Animais e barcos:** quem está na corda sobe e desce andando, sem prancha (`passoGado`): perto do casco ele desliza até dentro da borda.
- Provas: `vagas.js` e `gadonavio.js` (só o servidor, com `-r ./contacrua.js`), `vagatela.js`, `escnavio.js` e `pisca.js` (navegador).

## Leme do barco do amigo (25/12, servidor/leme.js)

- Quem é do grupo, ou mora na mesma ilha (`noGrupo`), pega o leme do barco de outra pessoa, abre o baú dele e usa os canhões. Quem não é do grupo pode andar no convés, e o botão diz que falta entrar no grupo. Munição do baú do barco só sai para o dono e o grupo.
- Quem conduz continua de carona (`CAR`), preso no ponto do leme. No navegador dele, `PIL` guarda o barco do amigo e `comBarco` roda a mesma conta do barco próprio (`navega`, `moveB`, batida em praia e em outros barcos) com o barco do amigo no lugar de `B`.
- O lugar do barco vai junto com a posição (`n: [x, z, rumo, m/s]`) e o servidor confere distância e velocidade pelo barco do dono (`pilota`). O dono recebe `lb` e só acompanha (`PILM`, `segueLb`); os outros recebem o mesmo ponto no fim do `poeTxt`. `emenda` some com a diferença quando muda quem manda.
- O dono pega o leme de volta quando quiser. O leme também volta para ele quando quem conduz sai do barco, morre, cai a conexão ou sai do grupo.
- Vento do porto, polvo e batidas contam para o barco do dono, seja quem for no leme. Só o dono atravessa a neblina.
- Prova: `lemegrupo.js` (duas pessoas no navegador; nível do barco no segundo número).

## Forja com tempo (24/12)

`servidor/forno.js`, listas em `FORNO`, `FILA_F` e `NOME_F` (`mundo.js`). A forja transforma minério em barra e barra em placa de aço, uma de cada vez: barra de ferro 1 min (2 minérios, ou 3 metais das caixas), barra de ouro 1 min 30 s, placa de aço 3 min (2 barras e 5 madeiras). Continua com a pessoa longe ou fora do jogo. Cabem 12 entre as que esperam e as prontas.

O que ficou pronto espera na forja. Dono, amigos e grupo pegam; quem é de fora pode **roubar** só o que está pronto, menos de iniciante e de quem está com escudo. O dono é avisado na hora ou por recado.

O que é de metal (`fo: 1` em `OBRAS`) só se faz perto de uma forja, com barras. Aço entra no leme, no Grande porto, do farol 3 em diante e no equipamento de obsidiana. O minério não vira mais "metal"; missão antiga de derreter metal vira de barra (`contas.js`). Provas: `forno.js`, `verforno.js`, `forja.js`.

## Subir pela beirada e o que é duro no cais

Quem nada, ou pula sem alcançar, de encontro ao cais, a uma jangada ou ao cais do navio segura na borda e sobe (`agarra`, `sobeB`, `escala`, em `jogo.js`): mãos na borda, puxa o corpo, apoia o joelho e fica em pé, em 0,7 a 1,15 s. Na jangada, o ponto acompanha as ondas e o movimento dela. Os outros veem pela mensagem `sb`.

`duroCais(nivel)` lista o que segura a pessoa no cais (mourões, portal, barril, caixotes, guindaste, cobertura, mastro, grade de corda), nos mesmos lugares de `caisP`; quem mudar o desenho do cais muda essa lista junto. Mastro e baú das jangadas também seguram. A grade só segura quem anda: pulando, passa por cima. Prova: `sobe.js`.

## Plantação

O canteiro de madeira saiu do jogo em 25/12: `contas.js` troca cada um por terra arada no mesmo lugar, com a planta e o que ela já cresceu, e devolve a madeira e a fibra ao baú. Agora só se planta em terra arada (enxada), até 28 pedaços. No Construir, a página Plantio tem o tanque de chuva e um atalho que põe a enxada na mão. O que este texto diz de canteiro vale para a terra arada.

Na barra de construir, a página "Horta" põe canteiros na própria ilha (até 12). Em cada um se planta uma semente, que se rega com o cantil e se colhe.

- **Listas em `public/mundo.js`:** `COISAS` (o que se põe na terra: tamanho, custo e limite), `PLANTA` (tempo e o que dá), `COME` (o que cada comida devolve), `SEM_ARB` e `SEM_CX` (sementes achadas em arbustos e em caixas). `podeCoisa` diz se cabe no lugar.
- **Regras em `servidor/horta.js`:** `pc` põe, `tc` tira, `pl` planta, `rg` rega (um gole molha tudo em volta) e `hc` colhe tudo que está pronto por perto. O servidor manda `hr` com a lista da ilha e `sm` quando a pessoa ganha semente.
- **Tempos (24/12, umas quatro vezes mais devagar, para deixar o jogo mais difícil):** com água, cenoura 30 min, milho 40, batata 45, melancia 60, mandioca 70, algodão 90 e abóbora 2 h; seca, o dobro. Ao mudar `T`, aumente `HV` e ponha os tempos antigos em `contas.js`, para o que já está plantado não voltar atrás.
- **Guardado na conta:** `co` (as coisas, com quanto cada planta já cresceu) e `sem` (sementes, fora da mochila). A planta cresce com a pessoa fora do jogo; sem água, na metade da velocidade.
- **Quem mexe:** o dono e o grupo dele. Visitante e pirata não colhem.
- `COISAS` serve também para o que vier depois (lampião, cama, mudas).
- **Lampião de parede (`lampPar`, 25/12):** `par: 1` em `COISAS`. Prende só em parede lisa (peça `w`), por dentro ou por fora, em qualquer andar. `M.miraPar` acha o lugar na hora de colocar e `M.paredeDe(mc, o)` diz em que parede ele está e a que altura (nulo sem parede). Não conta em `presentes`: não atrapalha móvel nem reforma. Se a parede sai, vira porta ou é quebrada, `desceCoisas` tira o lampião e devolve o material (com piratas na ilha, vai para o baú).
- **Poste de luz (`poste`):** `chao: 1`, só na terra. **Placa dos moradores (`moradores`):** `um: 1`, uma por ilha mesmo com mais gente. Os nomes vêm de `I.d.n` e `I.d.mo` e ficam em uma folha à parte (`nomesDe`, `I.mom`), que só existe a menos de 60 m.
- **Para testar:** `HORTA=60` faz tudo crescer 60 vezes mais rápido.

- **Terra arada (`COISAS.arado`, até 16):** feita só com a enxada (ação `az`), sem material. No canteiro a planta cresce 20% mais rápido (`rap`).
- **Tanque de chuva (`COISAS.tanque`, até 2):** enche com a chuva (`enche`: segundos de chuva forte até ficar cheio; uma pancada dá uns 55%) e rega sozinho o que estiver plantado e seco até `rg` metros, gastando `gole` por planta. `acertaTanques`, em `horta.js`, refaz a chuva desde a última vez, então também vale com a pessoa fora do jogo (até 2 dias). Dá para beber e encher o cantil nele (`tq`), em qualquer ilha. Na lista `hr`, `g` é o nível (0 a 1) e `w` diz se as bicas estão abertas.
- **Chuva:** `chuvaEm` fica em `mundo.js` e sai do relógio, igual para o servidor e para a tela. Mudar a conta muda as duas coisas juntas.
- **Cenoura e batata** também nascem sozinhas nas ilhas do tesouro (`TIPOS.cenouraM` e `batataM`, `mato`): a cada volta da ilha, só parte delas está lá. Dão o legume e a semente. As caixas, às vezes, trazem o legume.

## Árvores plantadas (25/12, servidor/arvores.js)

- **Tirar a muda:** pá na mão, perto de uma árvore (`{a:'mu', i, n}`). Palmeira, árvore da mata, pinheiro e bordo (`M.MUDA`). A muda sai em 3 de cada 10 árvores (`MUDA_S`; bordo, 2 de 10; a primeira da pessoa sai sempre). A árvore continua em pé, e a mesma só vale outra tentativa depois de 1 hora (`MUDA_V`, em `il.mz`, só na memória). A muda fica em `c.sem`, com as sementes, e não se perde na morte.
- **Plantar:** só em buraco raso, cavado com a pá (pedido `pm`, `plantaMuda` em `cavar.js`). As regras de distância continuam em `COISAS.mpalma`, `marvore`, `mpinheiro` e `mbordo`. Precisa de terra, céu aberto e distância das outras (`podeCoisa`). Até 24 por ilha (`ARVS`), 10 crescendo ao mesmo tempo (`NOVAS`).
- **Crescer:** sozinha, sem regar, com a pessoa fora também: 40 min a palmeira, 50 a da mata e o pinheiro, 2 h o bordo. Enquanto cresce, não dá para cortar. Depois é uma árvore como as outras: dá madeira (ou bordo) e volta sozinha.
- **Mudar de lugar:** a pá em uma árvore plantada tira ela e devolve a muda. Só quem mora na ilha.
- **Como fica guardado:** `c.pm = [{ k, x, z, r, s, ate, c }]`, da ilha (está em `ILHA`, em `morar.js`). Entra no fim de `il.m.plantas` por `M.arvoredo`, então corte, volta, caminho dos bichos e piso funcionam igual. A posição na lista muda quando a ilha cresce ou uma sai: `arvores(il)` refaz e guarda o estado de cada uma; o corte delas fica em `c`, não em `c.cortes`.
- **Na tela:** `pm` vai na receita da ilha. `I.m` de ilha de casa é uma cópia do molde (`I.m.bs` é o molde): compare com `semBs(I.m)`. `trocaArv` refaz só o tipo de árvore que mudou.
- Teste: `mudas.js` (servidor) e `vermuda.js` (tela).

## Equipamento: durabilidade, raridade e bigorna

Cada machado, arma ou armadura é uma coisa separada, com raridade e usos. As listas estão em `public/mundo.js` (`EQUIP`, `RARO_EQ`, `durMax`, `consertoEq`, `melhoraEq`) e as regras em `servidor/eqbase.js` (a conta) e `servidor/equipo.js` (as ações).

- **Na conta:** `eq` é o que está com a pessoa e `be`, o que está no baú de casa. Cada um é `{ id, k, r, u, on }`: qual, raridade (0 comum, 1 incomum, 2 raro), usos que restam e se está em uso. Só um de cada família (`EQUIP[k].f`) fica em uso.
- **`sinc` copia para `feitos` o que está em uso e inteiro.** Por isso o resto do jogo continua perguntando `feitos.machado`, `feitos.armadura2`. Nunca mude `feitos` de um equipamento direto: mude `eq` e chame `sinc` (ou `poe`, `novo`). `feitos.eqn` é quantos quadrados da mochila o equipamento ocupa; o que está vestido não ocupa.
- **Criar:** em qualquer lugar, menos nadando, quantos quiser. Sai sempre comum; incomum e raro também vêm das caixas do tesouro. O primeiro de cada tipo dá 25 de experiência; os outros, 3.
- **De vestir:** cinco lugares (`ROUPAF`: cabeça, mãos, corpo, pernas e pés). Couro em três raridades, ferro e obsidiana, sempre uma peça por lugar. `feitos.rp` tem um número por lugar: 1 couro, 2 reforçado, 3 corsário, 4 ferro, 5 obsidiana (`mt`, em `EQUIP`, diz o metal). `PROT`, `LUVA` e `BOTA` usam esse número. `armadura` e `armadura2` são os peitorais: antes valiam pelo corpo todo, e protegem o mesmo de antes.
- **Gastar:** 1 por golpe que pega, flecha, linha que deu peixe, terra arada ou buraco; armadura e escudo, 1 por golpe levado. **O comum que chega a 1 quebra de vez e some** (aviso `qp` com 10% dos usos). O incomum e o raro saem do uso e ficam na mochila até o conserto. Se houver outro da família, ele entra no lugar.
- **Morrer:** nenhum equipamento cai, nem o que está solto na mochila. Tudo perde 20% dos usos (`morteEq`). Só os itens caem.
- **Mover:** `eu` usa ou tira do corpo, `ed` larga no chão, `ep` pega do chão, `em` guarda ou pega do baú de casa. O baú da jangada não guarda equipamento.
- **Bigorna solta (28/12):** `COISAS.bigorna` (`big: 1`, até 2 por ilha, no chão, no térreo ou nos andares). Vale como a da forja para consertar e melhorar (`pertoBig` em `servidor/mar.js`, `bigSolta` na tela). O que tem `fo: 1` ainda pede uma forja de verdade.
- **Botão Criar:** em toda ficha de Criar o botão se chama Criar e nunca fica apagado. Quando não dá, ele ganha a classe `quase` e `data-na`, e `naoDa` (jogo.js) diz o que falta, leva andando até a bancada ou abre a que vem antes.
- **Bigorna (`bz`):** na forja o conserto custa material; a bordo do Navio Mercante, moedas. **Incomum é feito do item comum** (`melhoraEq`): lã e couro no que é de vestir, tábua e pregos nas ferramentas e armas, sem moedas. Raro é o dobro, com aço e 150 moedas. Os dois devolvem todos os usos. O botão também aparece na janela Criar, perto da bigorna.
- **Roupa (`ROUPA`: capacete, luvas, colete, calca, botas):** a mesma peça muda de nome e de visual com a raridade (`NOMES_R`): couro, reforçado e de corsário. `feitos.rp` tem um número por peça, nessa ordem (0 nada, 1 a 3 a raridade). `PROT` é quanto do dano passa, `LUVA` a chance de a ferramenta não gastar e `BOTA` quanto da fome ainda cai. Os outros recebem o `rp` no fim de `poeTxt`. Na tela, os lugares do corpo ficam em `#eqP` (`VESTE`), ao lado da mochila.
- **Lã (`la`) e prego (`prego`):** a cabra dá uma lã para cada leite (`daLa`) e duas no abate; uma barra de ferro faz 6 pregos na forja. Dona Marola vende os dois.
- **Contas antigas:** `migra` transforma o que a pessoa tinha em equipamento comum e inteiro; o que tinha um melhor no lugar foi para o baú.
- **Pá (`cv`):** escava o chão. Veja Escavação.

Testes: `equipo.js` (regras) e `verequipo.js` (navegador).

**O que está na mão não ocupa a mochila (28/12):** o navegador avisa o que a pessoa segura (`nm`, com o número do item), a conta guarda em `c.nmao` e `sinc` (`eqbase.js`) desconta um lugar. Mãos livres, ou arma quebrada, voltam a contar. Prova: `namao.js`.

## Aprimorar armas, de +1 a +5 (25/12)

- **Onde:** com o Mestre Bigorna, a bordo do Navio Mercante, aba Aprimorar (`{a:'mel', id, l, t}`, `aprimora` em `servidor/equipo.js`). A forja mostra a aba, mas não faz.
- **O que vale:** espada, lança, machado e arco (`M.MELF`), de incomum para cima: a comum quebra de vez. Quebrada, conserta antes.
- **Tabela (`M.APRI`):** +1 100 moedas e 1 pó, 100%; +2 200 e 2, 90%; +3 400 e 3, 70%; +4 700, 3 pós e 1 fragmento, 50%; +5 1200, 5 pós e 2 fragmentos, 35%. No +4 e no +5, dar errado tira um nível. Cada erro seguido soma 5% na próxima (até 25%).
- **Lágrima de Fantasma:** mais 25% nessa tentativa. **Amuleto do Náufrago:** se der errado, não perde nível; só é gasto nessa hora.
- **Dano a mais (`MEL_B` em bicho, `MEL_G` em gente):** 6, 12, 20, 30 e 42%; contra gente, 3, 6, 10, 15 e 20%.
- **Como fica guardado:** `e.m` (nível) e `e.s` (erros seguidos) no equipamento; vão junto para o baú, o chão e quem pegar. `feitos.ml` tem o nível da arma em uso de cada família e vai para os outros em `poeTxt`.
- Quem sorteia é o servidor. Na tela a resposta espera três marteladas. Uma arma +5 é anunciada para todos.
- Teste: `aprimora.js` (com `sorte.js`) e `verapri.js`.

## Armas especiais (25/12, servidor/especiais.js)

- **Onde:** com o Mestre Bigorna, no Navio Mercante, aba Especiais (`{a:'esp', k}`). Todas aparecem na lista, com o que falta. O material vem na mochila.
- **Quais (`M.ESPEC`: dano, ritmo, alcance, moedas e itens raros; material em `OBRAS`, com `esp: 1`):** Espada de Fogo (3 fragmentos de meteoro e 5 pós), Martelo de Fogo (Coração do Colosso), Sabre do Almirante (Bússola), Arpão das Profundezas (Olho do Polvo), Adaga de Gelo (Presa do Lobo Branco), Machado do Trovão (Garra do Urso), Lança Envenenada (Veneno Puro) e Lâmina Negra (Pérola Negra).
- **Poder (`poderEsp`), só em bicho e pirata; em gente é só o dano:** fogo 12% do dano por segundo durante 3 s; veneno 13% durante 5 s; martelo pega todos a 2,6 m com 60%; raio pula para mais um a 5 m com 40%; gelo deixa lento por 2,5 s; sabre, 1 golpe em 5 com 1,7 vez; arpão, 1,4 vez em bicho do mar; lâmina devolve 5% do dano em vida, até 6 por golpe.
- **Família própria:** `especial`. Vai na barra junto com a espada e a lança, uma em uso de cada vez. `feitos.especial` diz qual. Nasce rara, então tem conserto e pode ser aprimorada.
- **O que os outros recebem:** o número dela nos bits 16 em diante do estado, só quando está na mão (`w: 4`).
- Testes: `especiais.js` (com `sorte.js`), `veresp.js` (fotos na mão) e `esp2.js` (dois jogadores).

## Pesca

Com a vara na mão (na barra), o botão de ataque joga a linha na água; quando a boia afunda, o mesmo botão puxa.

- **Listas em `public/mundo.js`:** `PEIXE` (tamanho, onde vive, tempo para puxar), `ACHADO` (o que mais vem na linha), `FUNDO` (a partir de que profundidade é mar fundo) e `CRU` (o que vai para a fogueira e o que sai).
- **Regras em `servidor/pesca.js`:** `ps` joga a linha e `pu` puxa. O servidor sorteia quando morde e o que é, e confere se deu tempo (`j.psc`). `ps` volta com `f` 1 esperando, 2 mordeu, 3 pegou, 0 recolheu; `pz` mostra a linha para quem está perto.
- **Guardado na conta:** `pz`, com quantas de cada e a maior, que aparece na aba Peixes, na janela de missões.
- A vara, a boia e a linha são três desenhos soltos (`criaPsc`), reaproveitados de uma pessoa para outra.
- **Para testar:** `PESCA=2` faz morder em 2 segundos.

## Ideias guardadas

Pedidos do dono para depois. Não entram na aba "Próximas atualizações" enquanto ele não mandar fazer.

- **Tocha na chuva (24/12):** a fogueira já apaga na chuva (`fogo.js`). Falta a tocha: piscar na chuva e ter uma chance de apagar. O servidor já sabe quando chove (`chuvaEm`, em `mundo.js`). Fazer junto com "Iluminação e cama", quando houver tocha.

- **Navio do 5 ao 20 (24/12, aprovado, em andamento):** imagens, níveis e materiais em `docs/navio/`. O navio é separado da jangada (que vai do 1 ao 4), bem mais lento, e a pessoa escolhe no píer qual usar. Canhões construídos à parte: 1 do nível 5 ao 8, 2 do 9 ao 12, 3 do 13 ao 16, 4 do 17 ao 20. Cada nível pede mais que o anterior e o navio cresce um pouco.
- **Casa com andares (24/12, aprovado):** parede em cima de parede, piso no alto e escada parecida com a do Navio Mercante, do tamanho da casa. Junto vêm os 4 níveis (troncos, tábuas, pedra, bordo), peça por peça.
- **Ilhas dos jogadores mais afastadas (24/12, aprovado):** antes de morar junto, para sobrar espaço.
- **Cama e morar junto (24/12, aprovado):** nasce onde está a cama; cada cama a mais é lugar para um morador, até 4. A ilha cresce um pouco por morador, e construções e baús são de todos. Antes de aceitar, um aviso claro sobre o perigo de confiar em qualquer pessoa. Quando alguém deixa de morar, a ilha diminui e a ilha dela reaparece no mapa. Sem teletransporte em nenhum cenário.

## Próximas atualizações

A aba "Próximas atualizações", na janela do botão de atualizações, vem de `proximas.json` (nome, descrição e `f: 1` no que está sendo feito). Ao publicar uma parte, tire-a da lista e marque a seguinte.

## Como o jogo roda nos aparelhos dos outros (26/12, aprovado pelo dono)

- A página manda sozinha (`medeAp`, `quedaAp`, em `jogo.js`) e o servidor soma (`servidor/aparelhos.js`): **medida** (`ds`): modelo da placa, gráfico em uso e média de quadros por segundo, depois de 90 segundos jogando e a cada 10 minutos; **queda** (`dq`): 10 segundos abaixo de 30 quadros, ou de 70% do que vinha fazendo, com o tempo de cada parte, o que atrasou, resolução, triângulos e o tipo de lugar. No máximo uma a cada 5 minutos.
- **Nunca entra apelido, conta, endereço nem hora do dia real.** Não acrescente nada que diga de quem é sem o dono pedir e sem mudar `privacidade.html`. Ficam em `placas.json` e `quedas.json`, na pasta de dados.
- Só o dono vê (`dsv`): Menu, Conta, **Como roda nos aparelhos**, Ver e Copiar. Para investigar, ele cola o texto na conversa, ou o Claude lê direto em `GET /quedas`, com a chave no cabeçalho `x-chave` (aprovado em 26/12). A chave só lê esta lista e nunca vai para o repositório: aqui fica a impressão dela (`LEITURA`, em `aparelhos.js`). Para cancelar, apague a impressão. `QDN` dá o nome de cada número. Mensagem com `q` número é a medida da internet: por isso o gráfico vai em `gr`.
- Prova: `queda.corpo` (navegador).

## Qualidade automática

Na primeira abertura de cada aparelho (Ajustes em Auto), `avalia` mede de verdade, atrás da tela de carregamento, quanto custa um quadro em duas resoluções e três direções. `partida` diz por qual qualidade começar (placa por software: Leve; placa antiga: Média; o resto: Alta) e a medida desce até caber em `LIMITE` (27 ms no celular, 15,5 no computador). O resultado fica guardado 14 dias no aparelho (`ilhas-aval`) e tocar em Auto mede de novo. Enquanto ela mede, `medindo` para o ajuste automático (`ajusta`): os dois juntos se atrapalham. Durante o jogo, a Alta escolhida pelo Auto só cai para Média depois de a resolução já ter baixado.

**Desempenho não muda o visual** (pedido do dono, 24/12): nada de cortar detalhe sozinho. O corte que existiu por um dia ("fôlego") foi tirado. Ganho só no que não aparece.

**O que pesava escondido** (24/12, medido com `R.render` separado em tela, reflexo e sombra, correndo em volta de uma ilha com 10 canteiros). Triângulos por quadro no celular: Alta de 324 para 180 mil, Média de 128 para 92 mil. O visual é o mesmo:

- **Horta:** a ilha inteira era uma peça só (127 mil triângulos na Alta), desenhada até atrás da câmera. Agora `hortaM` escolhe o detalhe de cada canteiro pela distância (`it`) e pula os que a câmera não vê. São vários pedaços da mesma malha: o primeiro sai pelo three e os outros por `gl.drawElements` em `onAfterRender`.
- **Reflexo na água (só na Alta):** redesenhava capim e pessoas mesmo no meio da ilha. Capim fica fora (camada 1) e gente só entra perto da água (`noReflexo`).
- **Sombra das pessoas:** sai do corpo simples com os mesmos ossos (`somb`, em `boneco`). Vale para jogadores, piratas e tripulação.
- A log (v18) mostra "Plantação" e "Reflexo na água" nas partes; antes esse peso não aparecia.

**Resolução mínima** (24/12): a Alta não desce de 1,3x e a Média não desce de 1x no celular. Antes a Alta ia até 0,85x, ficava guardada assim (`ilhas-niv`) e saía mais borrada que a Média. O aviso de "gráfico pesado" só aparece depois de 15 segundos abaixo de 40 fps, e uma vez por escolha de qualidade (`ilhas-pesado`).

**Resolução só baixa se ajudar** (`rendeR`, `fixaR`): no celular em que o limite é o processador (Realme com Mali-G57: a cena em meia resolução leva o mesmo tempo), baixar só borrava. O jogo compara o fps andando em cada resolução; se umas abaixo não renderam 2,5 fps, volta para a mais nítida e fica nela por 10 minutos e na próxima partida (`ilhas-fixa`). `ajuste.js` simula os casos.

**Tela de 90 Hz**: o Realme fica em 60 Hz parado e sobe para 90 quando o dedo encosta. Com o limite de 60, sobram 11 ms por quadro em dois de cada três, e qualquer trabalho a mais vira atraso. O log separa os atrasos com "tela acima de 60 Hz" e "dedo na tela".

**O que pesava escondido, segunda parte** (25/12, log do dono: Intel UHD, Alta, 948x591, placa em 12 ms dos 16,7 que cabem). Nessa placa cada 100 mil triângulos custam perto de 1,7 ms. Ilha com 12 animais e 24 ovos no chão (`rebanho.js`), por quadro: de 649 para 358 mil. O que se vê é o mesmo:

- **Reflexo:** desenhava os animais, as borboletas, os peixes, os ovos e a horta com o modelo mais pesado, mesmo no meio da ilha. Agora `trocaR` põe o modelo de longe em bichos, árvores e pedras só enquanto o reflexo é desenhado, quem está longe da água não entra (`noReflexo`, `hortaNoMar`), e ovos, borboletas, passarinhos e peixes ficam fora (`soAqui`).
- **Modelo da Alta pelo tamanho na tela** (`detD`): 32 m foram acertados em 1080 linhas. Com 591 linhas, o mesmo tamanho na tela acontece a 18 m.
- **Ovo e trufa no chão:** o da Alta tem 5 mil triângulos. Três desenhos conforme a distância (`ovosNoChao`).
- **Bichinhos** (`poeV`, `mandaV`): só vai para a placa quem a câmera vê.

**Distâncias pela resolução em uso** (26/12): `PXD` (em `mede`) diz quantos pontos da tela um metro ocupa, comparado com um monitor de 1080 linhas. Na Média, árvore, pessoa, animal e horta trocam de modelo em `38`, `15` e `36` metros vezes `PXD` (nunca mais longe que a tabela de `QUALS`); na Alta do celular, `fm` e `fq` fazem o mesmo. Ilha com 24 pés de milho, na resolução 1x: de 178 para 134 mil triângulos. Prova: `pxd.corpo` (compara as imagens).

**Terceira parte** (25/12, só na Alta, visual igual: `compara2.js` desenha o mesmo quadro com e sem a troca e mede a diferença). Correndo na ilha de teste (`pesopc.js`): de 298 para 188 mil triângulos por quadro.

- **Capim, flores e arbustos** (97 para 43 mil): terceiro modelo, para bem longe (`V_.fim`, modelos com `ZA`), e a flor ganhou o de longe (`florLA`). No computador as distâncias seguem o tamanho na tela (`fQ`).
- **Reflexo** (57 para 30 mil): `temAgua` olha o caminho entre a câmera e o objeto. Se só tem terra, ele não entra no reflexo. As plantas marcadas ficam no começo da lista (`nR`, `fR`), o chão usa o modelo simples e a casa só entra com água no caminho (`casaNoMar`).
- **Casa, cais e farol** (36 para 20 mil): `fatias(malha)` desenha só os pedaços que a câmera vê, e a casa dos vizinhos perde os miúdos a mais de 60 m. **Malha grande e parada:** use `fatias`.

## Água: ondas, barcos, nado e peixes (25/12)

- **Onda, uma conta só:** `OND` e `VAG` são a tabela das ondas. Dela saem `ondaR(x, z)` nas regras e `marY(p)` na placa (`MARV`, para colar qualquer efeito em cima da água). A hora é a do servidor, então todo mundo vê a mesma onda. Perto da ilha o mar é o de sempre; com fundo de 6,5 m para mais entra a vaga comprida, em grupos, e de tempos em tempos passa uma maior. Tempo fechado aumenta (`uMa.x`). Em volta do Navio Mercante o mar é calmo, porque o cais dele não balança.
- **Onda mais de verdade (27/12, pedido do dono):** crista fina e vale largo (`exp(sen)`), a vaga mais em pé do lado para onde anda, e três ondas curtas (`TEM`) que sobem nela e crescem na crista. Na tempestade a diferença entre o vale e a crista passa de 10 m nas maiores. A espuma sai da própria onda (`vCr`, da conta `cr`), um pouco atrás da crista, e o vento estica riscos dela. Em volta da malha fina há um anel de casas 4 vezes maiores, até o dobro da distância, para o mar não ficar liso logo depois do barco. `ondaR` custa uns 35% a mais (0,74 milésimo por mil contas no PC) e o mar tem 1.500 triângulos a mais no celular. Provas: `igualonda.corpo` (placa e regras dão a mesma altura), `ondas2.corpo` e `praia2.corpo` (fotos; `TEMPESTADE=-75` para a tempestade).
- **Do mar para a ilha, de todos os lados (27/12, reclamação do dono: "como se as ondas saíssem das ilhas"):** a onda do mar aberto anda sempre para o mesmo lado (`TMP.dir`), então do outro lado de cada ilha ela ia embora da praia. Agora, a menos de uns 130 m da praia, ela dá lugar a uma que vem para a ilha (`praiaS` dá o peso, `orla` desenha): comprida e rápida longe, mais curta e devagar perto, limitada pelo fundo e pelo próprio comprimento (`L`: nunca vira parede), até quebrar na areia. A forma de cada ilha vai em 4 grupos de números (`uIA`, `uIB`, `uIC`, só as 4 ilhas mais perto da câmera; `formaP`). Entre duas ilhas fica uma faixa com a onda do mar aberto, para a crista não partir. Prova: `rumoonda.corpo` (velocidade em 8 direções: negativo é para a praia) e `alturaonda.corpo`.
- **Tempestade:** as maiores têm uns 8 m de crista. `Mundo.ondaDir(ilhas, x, z)` diz para onde a onda anda em cada lugar; o servidor (dano de lado) e a seta do painel usam a mesma conta, senão a proa certa na tela seria a errada na regra.
- **Balanço (`flutua`):** a água é medida nas pontas, nos lados e no meio do casco. De lado o barco é mais solto que de proa (`wl`, `z3`). Onda mais curva que o casco: ele sobe até ela não passar do convés. O que ainda passaria por cima não é desenhado dentro do casco (`secoB`, `secaC`, `noSeco` no material do mar; os 3 barcos mais perto da câmera). Na tempestade a câmera do leme deita um pouco junto (menos para quem pede menos movimento no aparelho). Prova: `molhado.corpo` (quanto a água passa do convés, por barco e por mar).
- **Pessoa e onda (27/12, defeitos das ondas novas):** nadando perto da praia, a crista não entra em `ondaR(x, z, 1)`, e a pessoa em cima dela "saía da água" e caía no ar; agora vale a água de verdade, com folga (`era`). Em cima de um barco (`cvN`), a onda que cobre o convés não vira nado nem leva a pessoa para fora. Prova: `ponta.corpo`.
- **Praia:** `orla` sobe a água de verdade na crista que vem do fundo, a mesma de `quebra`, e no fim o nível sobe e desce junto com a lâmina que corre na areia. `ondaR(x, z, 1)` tira essa crista: é o que decide quem nada e quem anda, senão a pessoa trocaria a cada onda.
- **Barco (`flutua`):** a água empurra como uma mola. A jangada cola na onda, o navio é pesado e balança devagar. Quando a água sobe mais rápido que o casco, a onda bate (`batida`): lençol de água (`lencol`), gotas, som e um tranco leve, no máximo a cada 2 s. A câmera do leme acompanha só parte do sobe e desce, para o barco ser visto subindo.
- **Espuma do casco (`mCas`):** uma faixa no contorno de cada barco, bicho e pessoa, em uma chamada. Dentro do porão o mar não é desenhado (`uCas`).
- **Nado (`nada`, `poeNado`, `remada`):** parado boia em pé, devagar é nado de peito, correndo é crawl. Os caminhos da mão estão em `PEITO` e `CRAWL`, e as pernas em `PERNAN`. Cada braçada solta anéis (`ondinha`), que são desenhados dentro da própria água (`anela`).
- **Peixes (`servidor/peixes.js`):** 3 cardumes por ilha e 26 no mar fundo (atum e dourado). O servidor move o meio do cardume, que foge de quem nada rápido e de barco correndo, e nunca vai para a areia. Cada peixe fica onde `Mundo.peixeNo` diz; a tela desvia ele do corpo das pessoas. Dá para pegar com a mão (`pp`): 52% de chance, 77% para quem tem a lança, menos com o cardume assustado. Entra um peixe novo a cada 75 s.
- **Sombra:** onde o sol não bate também chega menos luz do céu (`lights_fragment_end`), em todo material com luz, sem custo.
- **Provas:** `veragua.js` (cenas: praia, mar, nau, bat, por, boia, nada, corre, peixe, pega, vitrine, sombra, custo) e `cardume.js` (regras dos peixes).

### "Site para computador" no celular (25/12, log do Mali-G57: 31 fps na Média)

- Com essa opção do Chrome ligada, a página finge ter 980 pontos de largura em um aparelho de 360. O log mostrava `tela 980x1791`: eram 1,75 milhão de pontos por quadro em uma tela que tem 0,95. As regras (2,6 ms) e o desenho (3,5 ms) estavam ótimos; faltava placa. E os botões saíam pela metade do tamanho.
- O começo de `index.html` percebe isso, para de ler a página e abre o jogo em uma moldura (`iframe`) com o tamanho de verdade, ampliada para encher a tela. Lá dentro tudo é igual ao modo normal. `MOLD`, em `jogo.js`, é a página de fora: só a tela cheia precisa dela. As medidas guardadas de qualidade e resolução são separadas (`f`).
- O log diz `na moldura (Site para computador ligado)`. Prova: `modopc.js`.
- **Corpo de jogador:** a última parte (juntar pontos iguais) saía de uma vez e parava o jogo por 196 ms quando alguém entrava. Agora vai em passos.

### Alta no computador, quarta parte (25/12, dois logs do dono: Intel UHD, 45 a 57 fps, de 560 a 780 mil triângulos)

`casarica.js` imita a ilha dele (casa de bordo, píer 12, navio 20, 12 animais, 24 canteiros). Triângulos por quadro, média de 8 direções: de 537 para 387 mil; na pior direção, de 743 para 523. `verts3.corpo` separa por passada e por peça.

- **Sombra de animal, bicho e ovo** sai do modelo simples (`sombraLeve`, `trocaS`), só durante o desenho da sombra: de 82 para 19 mil.
- **Detalhe do animal pelo tamanho dele**: galinha, porco, pato e coelho trocam de modelo mais perto que vaca (`GADO[k].h`).
- **Píer de longe** (`vestePier`, `np` em `casaPassos`): da casa, o píer usa o modelo que já existia para ilha distante. Só na Alta, a mais de `detD()*2.3`. Mais perto que isso dá para ver diferença.
- **Horta**: as distâncias dos detalhes seguem o tamanho na tela, e só 3 canteiros no detalhe inteiro em tela baixa.
- **Horta em pedaços** (`I.hts`, `medeH`): na ilha da pessoa, cada pedaço de 5 metros é uma malha. Planta que muda de fase refaz só o pedaço dela. Antes a horta inteira ia de novo para a placa: 60 ms parado a cada mudança (33 vezes no log).
- **Cardume** fora da vista não é calculado, agora também na Alta.

### Só refaz o que se mexeu (25/12)

- **Posições** (`anda` e `mexeu`, perto de `new T.Scene`): o three refazia a posição de tudo em todo quadro. Agora cada objeto guarda a última posição, giro e tamanho (`cM`) e só é refeito se um deles mudou ou se o pai mudou. Quem escreve em `matrix` à mão precisa de `matrixAutoUpdate=false`; esses são refeitos sempre.
- **Esqueleto:** só refaz e manda para a placa os ossos que mudaram (`mv`). Osso que não segura nada fica com `visible=false` (`soOssos`), para o three não passar por ele. Esqueleto novo deve usar `new T.Skeleton(soOssos(lista))`.
- **Animal atrás da câmera** (Leve e Média): corpo e pose um quadro em cada quatro, sem coleira. Parado, menos de 0,3 mm não conta como movimento.
- **Cardume fora da vista** não é calculado (Leve e Média).
- **Horta a mais de 170 m** (`HLO`, `maioresH`): só os triângulos maiores, em um desenho. De 25 para 8 mil triângulos por ilha com 24 canteiros.
- Provas: `mat2.corpo` (posições e ossos iguais aos do three, em todo quadro), `igual.js` (imagem ponto a ponto), `longe.corpo` (horta de longe), `cpucasa.js` e `custo.corpo` (tempo). O tempo de processador caiu perto de 10% em uma ilha com 12 animais.

### Sem piscar e sem travar

- **Detalhes de uma ilha com casa de andares** (`medet.js`, processador 4 vezes mais lento): de 610 para 79 ms. Os andares de cima eram feitos de uma vez; agora vão na fila (`larDepois`). A cerca dá um passo por vão.
- **O número de luzes da cena não muda nunca.** A luz do fogo (`brasa`) saía da cena de dia, e o three trocava o programa de todos os materiais no mesmo quadro: 979 ms parado às 3h30, na hora em que amanheceu. Agora ela fica sempre na cena; apagada vale zero (`brasaViva`) e a conta dela é pulada na placa. A carga também monta um terço de efeitos a menos (130 para 90). Prova: `amanhece.js`.
- **O primeiro buraco cavado** montava um efeito na hora. `mCava` entrou em `AQM`.
- **Resolução nova entra no quadro seguinte** (`medeQ`), que é desenhado uma vez só. Antes o quadro era desenhado duas vezes e custava de 40 a 80 ms. Depois de baixar, ela espera 70 segundos bons para subir, e o tempo dobra se cair de novo em menos de 60.
- **Nada vazio vai para a placa.** `InstancedMesh` com `count` 0 é pulado (`layers.test`, perto de `new T.Scene`), menos na primeira vez de cada modelo, para ele já ficar pronto. A cópia que só faz sombra precisa de `soSombra`, senão a sombra some (aconteceu em 24/12). E `S.updateMatrixWorld` pula o que está escondido. Provas: `igual.js` (a imagem com e sem os atalhos, ponto a ponto; rode sempre que mexer nisso), `matrizes.js` (posições iguais às do three), `contagl.js` (pedidos de desenho) e `cpuanda.js` (tempo do processador parado e andando com o dedo).
- **Cor do céu, do sol e da neblina 10 vezes por segundo** (`climaQ`), e não 60: elas mudam devagar, e cada mudança era mandada de novo a todos os materiais (uns 90 comandos por quadro). Com relâmpago, em todo quadro. Quem chama `clima()` direto continua valendo na hora.
- **Listas de peças que mudam sempre** (partículas, espuma, manchas) mandam só a parte usada: `envia(atributo, quantas)`, e não `needsUpdate=true`.
- **Ossos e listas vão uma vez por quadro**: a passada da sombra e a do reflexo usam o mesmo número de quadro do three (`info.render.frame`), então nada é mandado duas vezes.
- **O painel é repartido** em três quadros seguidos (`painelT`): o que se vê, os botões de ação, a maré com o minimapa.
- Conta dos comandos por quadro andando (`contagl.js`), de 23/12 para 24/12: Média 1.159 para 376, Alta 1.771 para 576.
- **Um material para cada tipo de desenho.** O mesmo material em uma malha e em um `InstancedMesh` faz o three procurar o programa de novo a cada troca, em todo quadro. Por isso existem `mTo` (malhas) e `mToP` (pedras). `trocaprog.js` acusa; o certo é 0.
- **Efeito que só existe às vezes** (com a luz da fogueira, ou a árvore que abre um furo na frente da câmera) também é preparado em `aquece`: `AQUECE` deixa passar os conjuntos vazios, e `AQI` traz os materiais do furo. `novosreal.js` anda pela ilha com hora e chuva de verdade (`DIA_A`, `DIA_B`, `CHUVA`) e acusa o que nasce atrasado.
- **O chão de todas as formas de ilha** fica pronto na carga. Quem entrava rápido travava 120 ms quando chegava uma ilha de forma nova (`ilhachega.js`).
- **Coletor de lixo**: na Alta, de 6 a 12 MB por segundo, sem crescer com o tempo (`lixo.js`). Nos logs de 24/12 ele não atrasou nenhum quadro no Adreno e atrasou 5 de 4.976 no Mali.
- **Camadas da página**: no celular, cada bloco da tela (`#esq`, `#dir`, `#bolsa`, `#bts`...) tem `will-change:opacity`, para ter a sua camada pequena. Sem isso o navegador fazia três do tamanho da tela inteira e misturava as três por cima do jogo em todo quadro. Bloco novo que fica sempre na tela entra nessa lista (index.html, perto de `#nebla`). `camadas.js` lista; `hudigual.js` compara a imagem.
- **Navio em fatias** (`fatia`, `vistaFat`): só vão para a placa as fatias que aparecem. `naviofat.js` prova que a imagem é a mesma e mostra quantos triângulos sobram.
- **Material novo** que não está na cena desde o começo entra em `AQM` (perto de `aquece`), senão o efeito dele nasce no meio do jogo e trava de 50 a 130 ms no celular. `novosprog.js` acusa os que escaparam.
- **Modelo novo de ilha** é montado em passos (`yield`) de no máximo 5 ms no computador; `passoslog.js` (depois de `instrumenta.py`) mostra os que passam disso e em que linha. Bancada, forja, fogueira e coletor ficam prontos na carga (`preMov`).

- **Trocar o tamanho do desenho apaga a tela.** `mede()` marca `tamSujo`, e o `quadro()` desenha de novo antes de o navegador mostrar. Quem chamar `R.setSize` durante o jogo precisa passar por `mede()`. Prova: `pisca.js` conta os quadros vazios.
- Durante o jogo, quando o navegador informa o tempo da placa e ele está abaixo de 10 ms, o ajuste automático (`ajusta`) não baixa a resolução: quem perdeu o quadro foi o processador ou outro programa. Tentativa de subir que não aguenta dobra a espera (`pausaR`). Prova: `ajuste.js` passa um log de verdade pela função.
- As construções de uma ilha saem em passos (`casaPassos`). Na tela de carregamento, tudo de uma vez (`casaGeo`); no jogo, um passo por quadro (`aosPoucos`), e o modelo antigo fica até o novo ficar pronto (`I.pend`).
- Os corpos dos outros jogadores ficam prontos na tela de carregamento, na qualidade em uso.
- Coisa pesada que entrar no jogo: ponha `FEZ.push('nome')` no começo. Quando um quadro passa de 45 ms, o log mostra "travou N ms (nome)". `entra.js` mede quanto custa gente e ilha chegando.

## Som

Todo som passa por `G.tudo`, o volume geral. O botão em Ajustes zera só esse volume, para o áudio e guarda a escolha (`ilhas-som`); com a aba escondida o áudio também para.

## Ritmo

Em `mundo.js`: `ANDA` (a pé 4 m/s, correndo 6,3, nadando 2,6) e `LIDA` (0,85 s por golpe em árvore, pedra e arbusto; golpe em inimigo continua em 0,48 s). O servidor usa os mesmos números para o limite de distância (`ritmo`) e para o tempo mínimo entre golpes. Mudou a velocidade, reveja os bichos (`v` em `BICHOS` e `GADO`) e os limites da animação de corrida (`anima`). As plantas voltam em 45 min (palmeira), 60 min (outras árvores) e 40 min (arbusto), em `TIPOS`.

## Medir o fps

**A volta na ilha (log v17):** as três primeiras medidas são o jogo de verdade, pedido do dono em 24/12. `pilota` segura o analógico e corre uma volta em torno da ilha, com a câmera virando e tudo ligado (regras, servidor, botões); quando bate em algo, pula e muda de caminho. Uma volta é como está, outra na resolução mais nítida (`nit`) e outra com cada quadro desenhado duas vezes (`FORCA`, com `gl.flush()` no meio para a placa não pular a primeira). O log mostra o fps de cada segundo. Se a volta nítida rodar lisa (56 fps ou mais), o jogo fica nela. Um toque na tela para. Os cenários parados continuam lá, desmarcados.

No jogo, `fps · log` embaixo do minimapa. São 10 cenários fixos (`CENAS`, em `public/jogo.js`): cada um roda 2,5 segundos de verdade, com a câmera girando, e depois mede quanto cada parte pesa. A casa, as pessoas e as ilhas de teste só existem na tela de quem mede. Peça nova que aparece na tela entra em `PARTES`.

A HUD também entra na conta (log v9): barras mudam por `transform` (função `barra`), textos só quando mudam (`poeTxt`), e o minimapa usa ilhas já desenhadas (`carimboMapa`) sobre um aro fixo. Nada de `width`, `filter` ou `drop-shadow` em coisa que muda durante o jogo: no celular isso pesa mais que o 3D.

Com o limite de 60 ligado, telas de 90 e 120 Hz recebem 60 quadros em ritmo fixo; telas de 60 Hz desenham todos. Tudo que persegue algo em movimento (câmera, ossos) usa `firme(k,dt)`: com `1-exp(-k*dt)` o atraso muda com a duração do quadro e o boneco treme. `testes/treme.js`, fora do repositório, mede isso em pixels.

## A balsa dos piratas

Os piratas chegam em uma balsa de verdade: um barco de nível `JAN_NV` (5), de vela preta, com um canhão na proa (`CODP`, em `jogo.js`; bit 2048 do código do barco). Quem a toma fica com ela assim, com o canhão.

- **Reação (`reageP`, em `servidor/piratas.js`):** o canhão atira em quem é da casa atacada, em quem já mexeu com eles e em quem chega a 24 m, até 62 m (`canhaoP`). Vale no mar, na praia e na fuga. A mira é onde o alvo vai estar: parado ou em linha reta, acerta quase sempre; virando, quase nunca.
- **No convés:** quem sobe na balsa leva todos os que estão a bordo para cima, e o canhão para. Cada pirata tem o seu lugar no convés em `dk`.
- **Artilheiro (`art`, do nível 4 em diante):** um pirata a mais, que não desembarca. Sem os outros, ele ainda defende a balsa.
- **Canhão contra eles (`caiNosPiratas`):** fere quem está a bordo e, no mar, gasta o casco (`vc`). No zero a balsa afunda e a carga fica boiando.
- Prova: `balsap.js`.

## Lobo alfa

`poeAlfa`, `passoAlfa` e `caiAlfa`, em `servidor/feras.js`; `alfa` em `BICHOS`. Um por bando na Ilha da Mata, só nas ilhas de nível 5 para cima (hoje, as difíceis e as muito difíceis).

- Com ele a menos de 32 m, os lobos levam 30% menos dano. A cada 15 s ele uiva por 1,5 s (aviso `ez`, `uivo`): se ninguém bater nele, os lobos ficam 10 s em fúria (mais rápidos, 35% mais dano, um pouco de vida de volta). Bater nele corta o uivo (`corta`).
- Quando ele cai, o bando foge por 9 s (`medo`) e apanha 35% mais. Vale por 8 lobos na chance da Presa do Lobo Branco.
- Na tela ele é um lobo (`k` 6) com `alfa` e o molde 66. Prova: `alfa.js`.

## Vários dedos na tela

`DED`, em `public/jogo.js`: os dedos que estão no mundo, fora dos botões. O direcional, os botões e a câmera têm cada um o seu dedo. Dois dedos no mundo só viram zoom quando o direcional está solto. O navegador não manda clique do segundo dedo em diante, então o toque curto em um botão é refeito pela página. `#hud` tem `touch-action: none`: sem isso, o terceiro dedo virava zoom da página e soltava os outros. Prova: `dedos.corpo`.

## Grupo dentro da conversa

Com a conversa aberta, `dentroG` põe o `#grupo` dentro do `#cht`, embaixo das abas: uma faixa com o nome e a vida de cada um. Tocada, a faixa abre as opções (sair, remover) no lugar das mensagens. Fechada a conversa, ele volta para o lugar dele na tela. Esse lugar é logo embaixo da vida e da missão (`--eb`), com duas pessoas por linha. A conversa fechada também passa por `ajeitaCht`: no computador ela sobe para cima de Criar e Construir, e mostra menos mensagens se encostar no grupo. Antes ele ia para o lado e ficava solto no meio da tela (no celular em pé, sumia). Prova: `grchat.corpo`.

## Ir sozinho pelo mapa

`auCaminho` usa uma grade de 14 m com folga em volta de ilhas, píeres e do Navio Mercante. Lugar apertado, em que só cabe a largura do barco, também vale, mas custa quatro vezes mais. Sem caminho até o fim, o barco vai até o ponto mais perto. Prova: `ausoz3.corpo` (3.000 viagens; antes, 457 falhavam, quase todas voltando para casa).

## Muralha da ilha

Regras em `servidor/muralha.js`, lugares e custos em `public/mundo.js` (`MURO`, `anel`, `trecho`), desenho em `public/muralha.js` e a tela em `public/jogo.js` (procure por `poeMuro`).

- **Lugar:** 60 trechos fixos, uns 7 a 12 metros para dentro da beira da água. `anel` escolhe a volta que desvia das árvores e das pedras do molde. O trecho 0 fica de frente para o píer. Quando a ilha cresce, a volta cresce junto e os trechos continuam os mesmos.
- **Material:** madeira (8 troncos, 800 de vida), pedra (6 blocos, 2000) ou pedra nível 2 (10 blocos e 2 barras de ferro, 4500). O portão custa um pouco mais e tem 80% da vida. Volta fechada tem sempre um portão. Remover devolve o material conforme a vida que sobrou.
- **Altura:** normal (2,6 m), alta (3,6) e muito alta (4,6). Cada uma soma metade do custo e 25% da vida, segura flecha mais alta e não deixa pular por cima. `mudaMuro` diz o que muda em um trecho que já existe: nunca piora, o portão continua portão, só subir a altura cobra a diferença, e trocar o material devolve o da peça antiga.
- **Portão:** abre para dono, quem mora junto, amigos e grupo, e por dentro para qualquer um. Aberto, passa quem quiser. Quem decide é o servidor (`mg`); a tela de quem é da casa já abre na hora.
- **Quebrar:** qualquer arma (`mwb`, com o dano que ela dá em bicho), flecha, e canhão, que tira 1000 do trecho do meio e 30% disso dos vizinhos. Vale com o dono fora do jogo. Não vale com escudo, nem para iniciante, amigo ou grupo.
- **Consertar:** `mwc` conserta e levanta o que caiu, menos o trecho que levou golpe nos últimos 10 segundos, e nunca com piratas na ilha.
- **Ninguém atravessa:** `muroAnda` na tela e `barraMuro` no servidor. Os animais também respeitam (`linhasMuro`).
- **Piratas:** o mapa deles (`chaoP`, `G.mu`) conta a muralha como parede: quebram o trecho mais barato. Do desembarque até o baú, no nível 14: 12 s sem ela, uns 35 s com madeira, 50 a 65 s com pedra e uns 160 s com pedra nível 2 muito alta.
- **Desenho:** a volta é dividida em 6 pedaços; só o que mudou é refeito, aos poucos. De longe aparece a versão da Leve.
- Provas: `node -r ./contacrua.js muralha.js` (regras e piratas), `muro.corpo` (fotos e colisão) e `muro4.corpo` (alturas e materiais).

## Navio pirata do mar aberto

`servidor/corsario.js`. Um barco de nível 12 com três canhões, lanternas e a vela preta (`COD`), que ronda o mar.

- **Ronda (28/12, pedido do dono):** são `QTOS` (3) por mar, sempre navegando (`f` 7) de um ponto a outro em volta das ilhas. Ninguém vê um nascer: ele aparece a mais de `LONGE` (640 m) de todo mundo, e a página recebe os navios a até 580 m, dentro da neblina do horizonte. O que afundou volta em 6 minutos (`VOLTA`). Longe de todos por 90 segundos, ele se refaz.
- **Quem ele persegue:** do nível 10 em diante, quem ele avista (`VE`, 260 m de dia e 160 m de noite, sem ilha no meio) por uns 3 segundos. De qualquer nível, quem chega a 50 m (`CHEGA`) ou bate nele (`provoca`). Dos outros ele desvia. A força da tripulação é a do nível de quem está no barco (`forcaE`). A pessoa é avisada quando ele está no horizonte ou por perto.
- **Perseguição:** atira a até 62 m, com o canhão da proa ou o do lado do alvo. Desiste a 22 m de uma ilha, perto do Navio Mercante, a mais de 340 m por 6 segundos ou depois de 4 minutos (150 m e 90 segundos abaixo do nível 10), se afasta (`f` 4) e volta a rondar. Por 4 minutos ele não vai atrás da mesma pessoa só por ver de longe.
- **Abordagem:** com o barco da pessoa parado, ele encosta de lado. Dá para pular de um convés para o outro, ou subir a nado (Subir). Com um inimigo no convés ele para, e todos vão para cima. Canhão, pistola e luta são os da balsa (`reageP` e `canhaoP`): o navio se apresenta como um ataque, com `K` (casco), `CV` (postos), `nc` (canhões) e `il`.
- **Encostado:** quem tem pistola atira em quem está no leme ou no convés, quem luta de espada vai para a borda e bate em quem alcançar, e o canhão daquele lado acerta o casco a cada 5,5 a 7,5 segundos (`canhaoLado`). Com alguém no convés deles, o canhão para.
- **Abordagem** (`abordagem`): encostado por 5 segundos, com o barco da pessoa parado, quem luta de espada pula para ele, um a cada 2,4 segundos: até 3 em navio e 1 em jangada. O lugar deles é `e.na` (`k`, o dono do barco, e as contas de dentro do navio que os animais usam, com `andaNau`): sobem na cabine e descem ao porão pela escada. Batem com 70% do dano. Com eles a bordo, o canhão não atira, e a pistola não atira em quem está lutando com um deles. Se o barco sair navegando, vão junto. Com o barco vazio, quebram o casco e voltam depois de 12 segundos; com você no navio deles, voltam logo.
- Na foto (`fotoPolvos`), quem está a bordo leva a altura dos pés, o dono do barco e o lugar (`u`, `w`); na página, `nb`, `nu`, `nw` e o pulo (`pu`), em `pirata`.
- **Altura:** para tiro, quem está em um barco não conta a altura (`noTiro`, em `servidor/golpes.js`). Antes, o leme do navio do 18 em diante, a uns 4 m da água, deixava a pessoa imune, e a onda fazia o mesmo por instantes. Pelo mesmo motivo, no mar aberto `reageP` aceita quem está no convés deles com a onda embaixo, e a flecha com mira tem 0,8 m de folga para cima e para baixo.
- **Fim:** sem tripulação, ou com o casco no zero, ele afunda. O saque fica boiando, e quem bateu ganha 15 + 3 por nível em moedas.
- Na tela é um `NAV` com `co` e `i` negativo; a tripulação fica presa ao convés (`lu`, `lw`).
- Provas: `node -r ./contacrua.js abordagem.js` (o pulo, a luta em cada andar e a volta), `invasao.corpo` (fotos), `node -r ./contacrua.js piratadano.js` (dano no leme, no convés e no casco, com três tamanhos de onda) e `corsariob.js` (a luta) e `ronda.js` (a ronda, quem é perseguido e quanto demora para encontrar um).

## Tempestade no mar aberto

`servidor/tempestade.js`. Uma a cada 1 a 2 horas, na mesma hora para todos do mar. A hora sai do relógio (`tmpEm`, em `public/mundo.js`), então reiniciar o servidor não muda nada. A força de cada instante é `tmpF`, a mesma conta no servidor e na página.

- **Fases (`TMP`):** 1 minuto de aviso, 4 minutos de mar bravo e 25 segundos para acalmar.
- **Onde pega:** só no mar aberto (`marAberto`: a mais de 45 m da praia e fora da zona do Navio Mercante). No píer, perto das ilhas e em barco sem ninguém a bordo não acontece nada.
- **Onda:** uma a cada 7,6 s. De frente ou de costas para ela o casco não perde nada; de lado, a jangada perde 10% da vida por onda e o navio, de 3,5% (nível 5) a 1,5% (nível 20). Iniciante perde a metade.
- **Raio:** o lugar aparece marcado 2,4 s antes, um pouco à frente de quem navega. Tira 18 da pessoa e 13% do casco (até 45). Virar ou frear livra.
- **Caixas:** 4 mais uma por pessoa no mar (até 9), e mais algumas na metade. São bolsas comuns com `cx` e `tp` (quando somem, 3 minutos depois do fim); a ressaca não leva.
- Enquanto ela dura não aparece navio pirata nem polvo, e os piratas não atacam as casas.
- **Nas ilhas** ela vale como chuva (`tmpMolha`): apaga a fogueira sem teto, enche o tanque e fecha os buracos. O tempo dela não está na conta do relógio, então `tmpFogo` (`fogo.js`) empurra a fila de cada fogueira de segundo em segundo. Prova: `fogotmp.js`.
- Mensagens: `tm` (segundos desde o aviso; vazia quando acaba), `on` (a onda bateu: `k` de lado, `d` dano), `rz` (raio).
- Na página: `CLI.tp` e `uTmp` guardam a força; ela mexe na altura das ondas (`uMa.x`), no céu, na neblina, na chuva deitada, no vento e no som. No celular há menos chuva e menos borrifo. O painel (`#tmp`) mostra o tempo que falta e a seta de para onde a onda corre.
- Provas: `node -r ./contacrua.js tempb.js` (regras) e `temp.corpo` com `TEMPESTADE=-20` no ambiente (começa com 20 segundos de aviso já passados).

## Jangada em qualquer praia

`servidor/solta.js`. Na beira do mar de qualquer ilha, com 20 madeiras e 8 fibras na mochila, a pessoa monta uma jangada simples (Criar, aba Jangada, ou o botão Montar quando está sem barco por perto) e já sai no leme (`jm`).

- **Salva:** quem não tem barco pronto fica com ela no lugar dela. Com o píer no nível 5 e o 2º lugar vazio, ela é a 2ª salva. Vale também para a jangada solta que a pessoa pega (`js`).
- **Solta:** com os lugares ocupados, ela não é de ninguém. Quem usa está com um barco emprestado (`c.emp.so`), e o próprio espera no píer. A mais de 9 m dela, fora do convés, ela fica livre e qualquer um leva. Afundou, some. Sem uso por 40 minutos, some.
- **Limites:** 2 soltas por pessoa e 24 por mar; a mais velha sai, se ninguém está vendo. Elas voltam depois de uma atualização (`Mar.foto`, campo `sol`).
- Na página, as livres ficam em `NAV` com `so: 1`, junto com a jangada dos piratas vencidos. Prova: `solta.js`.

## Cor dos animais (27/12)

A cor sai de `id % 3`, na página. Como o número muda quando o servidor reinicia, a cor é guardada com o animal (`v` em `c.gado` e na foto das ilhas; em `c.nav`, tipo + 10 × (cor + 1)), e ele volta com um número que dá a mesma cor (`novoGado`). O filhote puxa a de um dos pais. Prova: `corgado.js`.

## Cerca nova na hora (27/12)

A cerca da ilha é uma malha só, e refazer tudo a cada peça demorava segundos no celular. Agora a peça posta ganha a malha dela (`I.cerX`) e aparece na hora; 5 segundos depois da última, tudo é juntado de novo (`CER_T`). Tirar uma peça, ou chegar com mais de 3 de uma vez, refaz tudo como antes. A horta não é mais refeita quando só a cerca muda. Provas: `cerca4.corpo` e `cerca5.corpo`.

## Animal dentro do navio (27/12)

`andaNau`, em `servidor/gado.js`. O animal na corda vai para o mesmo andar da pessoa: porão, convés ou alto da cabine (no leme, do 18 em diante). Ele só muda de andar pela escada, e no convés dá a volta no buraco do porão, na cabine e na escada (`caixas`). Preso no mastro, volta para o convés. A altura dos pés (`hb`) vai para a página no fim da lista `gd`. Provas: `cabranau.js` (7 tamanhos de navio) e `gadonavio.js`.

## Maré: ilha que afunda dá lugar a outra (28/12)

- **Sorteio (pedido do dono):** o lugar é fixo, a ilha não. Alguém pisou, a maré começa; quando ela cobre tudo e todos estão a mais de `LONGE_IL` (140 m) da praia por uns 20 segundos, `sorteia` (`mar.js`) troca a ilha por outra. Se todos vão embora antes, a maré corre quatro vezes mais rápido. Quem está a menos de 650 m recebe o aviso.
- **Regras (`sorteiaIlha`, em `mundo.js`):** nunca volta a mesma nem uma igual às vizinhas. Os lugares fáceis (`DIF_T` 0, perto de cada casa) continuam fáceis; nos outros a dificuldade também é sorteada (40% média, 34% difícil, 26% muito difícil). De cada família de recursos (`famDe`: mata, naufrágio, gelo, vulcão) sempre há pelo menos 3 no mar.
- `il.df` é a dificuldade sorteada (`df` na receita e na foto do mar; na tela, `I.df`, `difIl` e `nvIl`). Sem ela vale a de fábrica do lugar.
- **Formatos (`fo`, em `MOLDES`; `RECORTE` e `talha`):** lua, atol, gemeas, canion, geleira e garra. Para criar outra ilha, ponha o molde no fim da lista, com `fam`.
- Na tela, `trocaTes` faz o chão novo aos poucos, com a velha no fundo, e só então a nova sobe. O que chega nesse meio tempo (`det`) espera em `I.detT`.
- Na tela, a ilha desce mais do que no servidor (`I.fu`, `pontaI`), até a ponta mais alta dela sumir.
- Prova: `sorteio.js`, `ilhasn.corpo` (fotos do alto) e `ilhasg2.corpo` (no chão).

## Teclado do celular (27/12)

Abrir e fechar o teclado muda a altura da janela várias vezes. `mede()` não refaz mais o desenho nessa hora (`TEC`): ele fica do tamanho que estava, por baixo do teclado, e só os botões se ajeitam. Também não refaz quando o tamanho não mudou. Prova: `teclado.corpo`.

Com a conversa aberta, no Chrome e no Samsung, o teclado nem mexe na janela (`navigator.virtualKeyboard.overlaysContent`, em `tecladoCh`): ele abre por cima, e `ajeitaTec` sobe a conversa para o campo ficar acima dele. No iPhone isso não existe e vale só a regra de cima. Prova: `teclado2.corpo` com `matavk.js` (teclado de mentira).

Celular deitado: a barra do Android aparece do lado junto com o teclado, e a largura também diminui (até 20% conta como teclado). Depois de sair do campo, a proteção vale por mais 1,6 s, enquanto o teclado desce. Antes ela podia vencer no meio, e a tela era refeita duas vezes ao fechar. O log de desempenho marca quando a tela cheia liga e desliga. Prova: `teclado3.corpo`.

Mesmo assim piscava 7 de 10 vezes em um Mali-G52 na Média, deitado (a 28 quadros por segundo). Suspeita: ao abrir o teclado o Android refaz a janela, e a placa ocupada não entrega a tela a tempo. Por isso o jogo para de desenhar por meio segundo (`PAT`, em `quadro`) ao entrar e ao sair do campo da conversa. O teclado por cima fica ligado o tempo todo, menos nos outros campos.

**Diário do teclado (`TKD`, mensagem `dk`):** a página guarda o que aconteceu com a tela em cada abrir e fechar (tamanhos, tela cheia, esperas) e manda ao servidor, até 4 por partida, sem dizer de quem é. Sai em `teclado`, no mesmo `GET /quedas`. Prova: `teclado4.corpo` com `matavk.js`.

O retrato do Equipado (`fotoEu`), no celular, é desenhado em uma tela à parte (`FE.rt`). Antes usava o canto de baixo da tela do jogo, e em alguns aparelhos ele aparecia como um quadrado de chiado ao abrir o baú.

## Mudar um móvel de lugar (27/12)

Em Construir, Móveis (ou Plantio), Editar: apontar para o móvel e tocar em Mudar (tecla N). Nas páginas Casa e Cerca o botão se chama Remover e faz o mesmo.

- **Coisas da ilha (`c.co`):** mensagem `mc` (`id`, `x`, `z`, `r`, `n`), em `horta.js`. O móvel é o mesmo, com o que tem dentro e a fila dele. Cerca, terra arada e mudas ficam de fora.
- **As primeiras** (bancada, forja, fogueira, coletor, farol, cocho e 1º baú) usam `mo` e `bm`, que já existiam.
- Na página, `OBR.mudo` diz o que está sendo mudado. Com coisa dentro, só aparece Mudar, sem Remover. O baú, a fogueira, a forja e as bancadas também têm Mudar de lugar na tela deles (`mudaOf`), só na própria ilha. Prova dessa parte: `mudaof.corpo`. Prova: `mudar.corpo`.

## Animais, corda e baú da jangada

> O botão "Abrir" anda até o alvo e só usa quando chega a `a` metros dele (`vaiAte`, em `jogo.js`). `a` precisa ser maior que o corpo duro do objeto: o baú da jangada tem 0,76 m, e com `a: .6` a pessoa dava voltas por 4 s antes de abrir. Quem fica preso já bem perto do alvo agora usa em até 1 s.

`servidor/gado.js` cuida dos animais mansos (as funções entram na classe `Mar`): nascem nas ilhas do tesouro só com todo mundo longe, seguem quem puxa a corda, viajam presos na vela (até 3) e moram na ilha de quem os soltou lá (até 8), juntando comida. Os de casa ficam na conta em `gado`, os presos na jangada em `nav`, então ninguém perde animal ao sair. Quais animais e em que ilha: `GADO` e `MANSOS`, em `public/mundo.js`. Na tela: `moldeG` (modelo com ossos), `poseG` (movimento) e `corda3` (corda), em `public/jogo.js`.

### Caça, carne e couro

Todo animal tem vida e deixa coisas (`hp` e `ab` em `GADO`): galinha 1 carne; porco 3 carnes e 1 couro; cabra 2 e 2; filhote 1 carne. O golpe (`golpe()`, ação `gb`) só escolhe um animal quando não há inimigo por perto, e nos da própria ilha a pessoa precisa estar de frente. Vale também a flecha (`ar` com `g`, e a mira livre). Quem apanha foge; 15 s sem apanhar e ele sara.

De quem se pode caçar (`podeCacar`): bicho sem dono e os próprios, sempre. Os dos outros em qualquer lugar (solto, no cercado, na corda ou na jangada), menos os de amigo, do grupo, de iniciante e de quem está com escudo. Depois de perder 2 animais, a pessoa tem trégua de 1 hora (8 horas se estiver fora do jogo): `abate` na conta.

**Duas fogueiras (26/12):** a segunda é a coisa `fogueira2`: o que assa nela fica em `c.fgs[id]` e a cozinha, em `c.of[id]` (`cz`). `fogueiras(c)` lista todas, `noCalor` diz se há uma acesa por perto (a chuva é vista em cada uma) e os pedidos `as` e `ap` levam `c`, a escolhida. Na tela, `I.fs` tem uma ficha por fogueira (`poeFogos`): chama, brasa, molhada e apagada são de cada uma. Provas: `fogo2.js`, `fogochuva.js`.

**Guia do tutorial no barco (26/12):** `tutor()` separa `em` (na ilha dela, com o píer inteiro e a jangada parada na praia), `che` (no barco, já encostado: "Desça da jangada") e `bor` (longe: `pPier`, a vaga no píer). `praiaM` diz quanto falta para a praia. No mar, `caminhoR` contorna a própria ilha. Prova: `tutjan.corpo`.

**Evoluir o barco (26/12):** o botão só aparece a 2 m da ponta do píer (`pEvo`), com os pés nele. A janela ainda abre do píer inteiro por Criar, Jangada, Navio.

**Mãos livres (26/12):** `MAO='soco'` é a pessoa que desequipou a arma (`soltaMao`), e `armaDe(f,'soco')` agora é soco mesmo com arma na mochila. Vai aos outros como `w: 5`. Uma arma nova volta a ir para a mão (`novaMao`).

Fogueira (`servidor/fogo.js`, guardada em `c.fg` na conta do dono da ilha): com carne ou peixe na mochila aparece "Assar" (ação `as`), e tudo vai para o fogo, até `FOGO` (12). Assa um de cada vez, `ASSA` (30) segundos cada, mesmo com a pessoa longe ou fora do jogo. O pronto espera ali até alguém pegar (ação `ap`), e qualquer um pode pegar; o dono é avisado se não for amigo nem do grupo. Prova: `parte1.js`. A assada dá 45 de fome e 15 de vida (`COMIDA`); a crua não se come. O couro serve para o colete (`OBRAS.colete`), que tira um quinto de cada golpe (`COLETE`, em `fere`).

A jangada cresce 22% com a vela (`JAN` em `mundo.js`): tudo que mede o convés multiplica pela escala dela. O casco reforçado traz um baú de 20 quadrados (`bj` na conta); abre quem está no convés e é o dono ou do grupo.

## Mochila

São 20 quadrados (30 com a Mochila grande), e cada um leva até 20 do mesmo item. Equipamento não empilha e ocupa um quadrado cada, menos o que está vestido. As contas (`usados`, `cabeMais`) ficam em `public/mundo.js` e valem no servidor e na tela. O baú de casa não tem limite; o da jangada tem 20 quadrados.

## Arco

Toque rápido no ataque: atira no alvo (ação `ar`). Segurar: mira livre (`MIRA`, `miraViva`), e soltar manda `at` com o ponto onde a flecha deve cair. O caminho da flecha (`voo`) e onde ela para em morro ou parede (`paraVoo`) ficam em `public/mundo.js`, usados pela linha na tela e pelo servidor. O servidor acompanha a flecha no ar (`flechaLivre`) e acerta quem estiver no caminho naquela hora. Pular desiste do tiro.

**Toque rápido sem ninguém na frente (27/12):** a flecha sai para onde a câmera olha (`atiraReto`, mensagem `at` com `ra: 1`) e fere como o toque rápido. Com o arco na mão o ataque não vira soco. Tocar de novo no arco, na barra, deixa a mão livre.

## Onde dá para criar

O botão Criar aparece em qualquer lugar, até na jangada (nadando, não).

- Todo equipamento, mais flechas, mochila grande e bancada (`mao: 1` em `OBRAS`): em qualquer lugar. A bancada feita longe vai para a própria ilha. O baú é a exceção: a pessoa escolhe o lugar, então só em casa.
- Tábua, pano e melhorias da jangada: em qualquer bancada, a própria ou a de outra pessoa (`emMesa` no servidor, `naBancada` no jogo).
- O que fica na ilha (fogueira, coletor, farol, cercado, cais): só na bancada de casa.
- Em casa valem a mochila e o baú; fora dela, só a mochila (`paga(c, custo, so)` no servidor, `temA` e `pagaA` no jogo).

Teste: `regram.js` (regras) e `criar.js` (navegador).

## Botões, barra rápida e janelas

- **Aviso com janela aberta (26/12):** a faixa do meio fica atrás da janela, então `aviso` usa o balão `#avM`, por cima dela. Antes a resposta do servidor ("Falta material") ninguém via, e parecia que o botão não funcionava. Botão que não dá para usar leva `data-nao` com o motivo, em vez de `disabled` (`naoB`, `faltaT`).

- **Mouse:** o clique esquerdo só ataca, virado para quem estiver embaixo dele (`alvoEm`); não abre baú nem usa nada. O direito seleciona a pessoa. No toque, tocar em algo continua usando.
- **Atacar** (botão, clique ou F) só ataca: `golpe()`. Cortar, minerar e colher é só pelo botão de ação (`#bInt`, ou E), que chama `golpe(planta)`. Ele aparece perto de algo e some longe; fica apagado (`falta`) quando falta a ferramenta, e tocar nele diz qual. Segurar continua batendo na mesma planta (`rep`, `segurando`). Não há mais texto solto no meio da tela.
- A barra rápida (`BAR`) guarda itens e famílias de ferramenta (`FERRA`): o quadrado mostra a que está em uso ou, se não houver, a quebrada. Arrasta-se da mochila para ela, de um quadrado para outro e para fora (tira). `MAO` é a arma escolhida na barra; o servidor confere e usa o dano dela (`DANO` e `armaDe`, em `mundo.js`).
- Mochila e baú nunca rolam: `tamBolsa` testa cada número de colunas e fica com o maior quadrado que cabe. Quem mudar o cabeçalho, os títulos ou o rodapé dessa janela precisa ajustar as medidas fixas lá (há uma rede de segurança que encolhe se passar).
- `telas.js` e `telabolsa.js`, nos testes, abrem todas as janelas em 13 tamanhos de tela e acusam o que rola ou sai da tela.

## Atualizar sem ninguém perder nada (27/12)

O ariri perdeu coisas quando uma atualização caiu no meio de um ataque de piratas. Regras de agora (`recente`, em `servidor/jogo.js`), valendo por 10 minutos depois que o servidor volta:

- Quem recarrega a página ou cai fora de casa não perde a mochila, e tem 4 min e meio para voltar ao mesmo lugar. Depois disso, ela vai com a pessoa para casa.
- A mochila de quem morreu, no chão, ganha pelo menos mais 5 minutos (`Mar.restaura`).
- Quem estava caído esperando ajuda volta de pé, com 35 de vida.
- Nos 3 primeiros minutos não nasce ataque de pirata nem corsário, e cada um fica 8 segundos sem levar dano, contados de quando a tela dele abre (`j.graca`).
- Ao desligar (`fechando`), a queda da conexão não conta mais como sair do jogo. Antes, quem estava caído podia perder a mochila de vez, se a gravação das contas passasse bem nessa hora.

Prova: `atualiza.js`.

## Fechar o jogo por um tempo

`servidor/porta.js`. O dono (conta achada uma vez pelo apelido CR7 e guardada pelo número em `dono.json`, na pasta de dados) vê, em Menu, Conta, o botão **Fechar o jogo**. Todo mundo é avisado e sai em 30 segundos; só o dono entra até ele abrir de novo. Continua fechado mesmo se o servidor reiniciar. `/saude` mostra `aberto` e `dono`.

**Botão de ação só de perto (26/12):** em `acoes`, cada coisa tem a distância em que o botão aparece (`poe(distância, máximo, …)`): uns 2 m do meio dela, um pouco mais no que é grande. `paredeAte` tira o que está do outro lado de parede, janela ou porta trancada (`Mundo.tapado`); o que se faz na própria parede leva `sp:1`. Saquear, no servidor, vale até 2,9 m (`noBauDe`). `brilhoA` acende uma luz fraca e um anel em volta do que o botão vai usar (`RBRI` diz o tamanho). No coletor de outra ilha, o botão diz que o cantil só enche na própria. Testes: `dist.corpo` e `brilho.corpo`.

**Painel do dono (26/12):** `/admin` no chat abre a tela `adm` (só na conta do dono; a mensagem não sai do aparelho, e o servidor também a descarta). Pedidos `{ a: 'adm', o }` em `servidor/dono.js`, todos conferidos por `eDono`: ir até um jogador ou à ilha dele, trazer um jogador até ele (`tz`; quem está caído no chão não vem, e o barco de quem vem fica onde estava) (`admVai`, `admLado`; na página, `chegaAdm` e `admViva`), itens, sementes, equipamento, moedas, vida cheia, não levar dano (`j.imo`), consertar o barco e aviso para todos (`avg`). No chat aberto, cada mensagem do local e do global tem um X só para ele (`botaoExc`): o servidor tira do histórico e da tela de todos (`apagaFala`, `chd`); o número da mensagem é a hora dela (`em`). **Construir na ilha dos outros:** só peças de casa, com `il` no pedido `cb` ou `cr`; ele não troca nem tira o que o jogador fez. O que sai de graça fica marcado (`ob` nas peças, `gr` nas coisas) e não devolve material a quem remover. Testes: `dono2.js` e `adm.corpo`.

**Parede, casco e fogueira (26/12):** o empurrão de um golpe (`empurrao`, em `public/jogo.js`) anda aos poucos e bate no que é duro (`batidas` e `solidos`, os mesmos de quem anda). Saquear pede caminho livre até o baú: `Mundo.tapado` conta parede, janela e porta inteira, no servidor (`noBauDe`) e no botão. `PL.dN` diz se a pessoa entrou no navio pelo convés; sem isso, `noNavioP` segura do lado de fora quem anda no raso encostado no casco. A fogueira vai na terra ou em piso de pedra do térreo, nunca em cima de madeira (`emMadeira`); com telhado em cima, a chuva não apaga. Testes: `saque.js`, `empurra.corpo` e `casco2.js`.

**Construção livre do dono** (26/12): na ilha em que mora, o dono põe piso, parede, móvel, luz, cerca, bancada, cais e farol sem gastar material e em qualquer lugar: em cima da água rasa, no morro, na frente do píer, com árvore ou móvel no caminho. Quem decide é o servidor (`eDono` e `regraO`, em `servidor/mar.js`), pelo número da conta em `dono.json`; a página só mostra (`gratisK`, `miraObra`). As regras deixadas de lado ficam em `Mundo.livre(f)`. Continuam valendo: parede em piso, telhado em parede, nada repetido no mesmo lugar, os limites de quantidade e não ficar embaixo d'água. Ferramenta, equipamento e barco seguem pedindo material. Teste: `donocons.js`.

## Piratas

- **A jangada deles é dura (25/12):** dá para ficar em pé nela, o mastro e o baú seguram quem anda, os barcos encostam no casco, e em movimento ela empurra o barco que está na frente. No navegador é o `NAV` dentro de `noConves`, `duros` e `barcosB`; no servidor, `noConves` em `mar.js`. Prova: `ondetela.js`.

Bots do servidor (`servidor/piratas.js`; o cabeçalho explica os campos). Atacam a ilha de quem está jogando e perto de casa, a partir de `INICIANTE` de experiência, com baú e sem escudo. O primeiro vem uns 5 minutos depois de cumprir isso; os outros, a cada 35 a 70 minutos de jogo (`c.pt` conta só o tempo jogado). Se o dono sai, eles somem e ninguém perde nada. `PIRATAS=5` no ambiente encurta para 5 segundos, só para teste.

- Fases (`il.atq.f`): 1 vindo pelo mar, 2 em terra, 3 fugindo, 4 indo embora, 5 derrotados.
- O caminho é um campo só para todos (`campo`): quadrados de 1 m, a partir do baú, com o custo de andar, escalar e quebrar cada parede. É refeito quando uma peça cai ou a casa muda (`atq.suja`).
- Cada peça da casa tem vida (`VIDA`, em `mundo.js`: parede 300, janela 220, porta 180; cada pancada tira 10, e a do capitão 17). `c.dn` guarda a % das machucadas e `c.qb` as que caíram. `estrago(h)` dá o estágio (1 a 3) e o navegador só redesenha as paredes quando o estágio muda (`refazParedes`). "Consertar" (ação `cs`) arruma tudo de uma vez.
- Com animais na ilha, um ou dois piratas são caçadores (`e.caca`): vão ao animal mais perto, dentro ou fora do cercado, e só depois ao baú. Matam no máximo de 1 a 3 (`atq.mata`, pelo nível), nunca filhote, e a carne fica no chão. Se o baú já foi roubado, ainda têm uns 58 segundos antes de fugir.
- Cercado: cada lado tem a sua vida (`VCERCA`; `c.cq`: % da frente, direita, fundo e esquerda). Ninguém pula a cerca: quem precisa passar derruba o lado que está no caminho. Lado caído (`furos`) deixa passar gente e bicho, e com ele caído não nasce filhote. "Consertar" arruma junto com a casa. No navegador, `tombaCerca` gira os pontos do próprio modelo do cercado em volta da linha do chão, então vale para as três qualidades.
- Levam 10% do baú. Quem carrega tem o saco nas costas: derrubado em terra, o saco cai no chão; no mar, tudo volta para o baú.
- Força pelo nível do dono: de 2 a 6 piratas, um capitão a partir do nível 5 (com ele vivo, todos andam 10% mais rápido) e até 2 a mais se tiver gente do grupo ajudando. A partir do nível 3, em ataque de 3 ou mais, um tem pistola (`e.at`): atira de longe, no lugar onde a pessoa estava quando ele mirou, e não deixa chegar perto.
- O que eles sabem fazer (24/12): desembarcam longe de quem está na ilha e perto do baú (`rota`); cercam, cada um de um lado (`e.cer`); vêm em zigue-zague contra o arco; quem apanha chama até dois (`chamaP`); muito ferido, recua uma vez e se cura (`e.medo`); com o baú sendo aberto ou o saque nas costas, os outros protegem; pulam a cerca solta.
- **Jangada tomada (24/12):** vencidos, a jangada fica 4 minutos na praia (`atq.f` 6, `GUARDA`); se foi no mar, o vento a traz. Quem defendeu chega perto e toma (`tomaJangada`, em `nau.js`). `tomaEm` (`mundo.js`) decide onde ela entra: lugar vago, no lugar da jangada mais fraca (nível 1 a 3), ou desmontada (`JAN_P`). No barco fica `pi: 1`, e enquanto é jangada `c.feitos.pj` pinta a vela preta (`corJ` na tela). Provas: `tomajangada.js` e `verpirata.js`.
- No navegador eles entram em `BI` como os caranguejos (golpe, flecha e barra de vida valem sozinhos), com o boneco das pessoas (`criaPi`, `pirata`). A jangada deles está em `NAV`.

Testes: `simpir.js` e `simluta.js` rodam só o servidor; `simgado.js` põe piratas contra os animais; `regrag.js` confere quem pode caçar o quê; `caca.js`, `pirgado.js` e `piratas.js` rodam no navegador.

## Troca de qualidade e bonecos longe

- **Vista da tela de entrada (26/12):** `aqueceP` desenha com `camInicio`, que põe o boneco para o lado (`setViewOffset`). Na troca de qualidade dentro do jogo isso não era desfeito, e o boneco ficava fora do centro até recarregar. Agora `aqueceP` limpa a vista no fim, e `camera` garante a cada quadro.
- **Roupa na troca (26/12):** `equiG` prepara o equipamento da qualidade nova ainda na tela de carregamento. Antes ele ia para a fila e a pessoa ficava segundos sem roupa e sem arma.
- **Queda automática (26/12):** `muito` precisa de 6 pontos (abaixo de 25 fps vale 2 por segundo) e não conta enquanto a fila `filaM` prepara modelos. Assim uma chegada pesada em ilha não derruba a qualidade.
- **Placa que solta o gráfico (26/12):** `webglcontextlost` recarrega a página e volta para o jogo (`recarrega`). De novo em menos de 90 s, desce uma qualidade antes; na Leve, só avisa. Marca em `ilhas-ctx` (sessionStorage).
- **Troca em passos (`mudaQual`):** abre a tela de carregamento e troca modelos, casas, jangadas e luz aos poucos (`emPassos`, geradores terminados em `P`), um pouco por quadro, em vez de parar o aparelho por segundos. Enquanto isso as mensagens do servidor esperam na fila `TQ_` e são aplicadas no fim. A abertura do jogo e o teste do Automático usam o mesmo caminho. Parte nova que dependa da qualidade entra num desses geradores. Teste: `trocaaos.js`.
- **Quem está longe (`vivaQ`):** fora da câmera e a mais de 10 m, a pose é calculada 1 a cada 4 quadros; a mais de 30 m, 1 a cada 2. O lugar continua a cada quadro, então ninguém anda aos pulos. Vale para animais, piratas, tripulação e outros jogadores.

## Ossos e sombra

No celular a sombra é refeita um quadro sim, outro não, quando a pessoa está parada. O three só atualiza os ossos uma vez por número de quadro (`info.render.frame`), e a passada da sombra gasta esse número: por isso `R.render` está embrulhado e soma 1 antes de desenhar. Sem isso, tudo que tem osso (pessoas, bichos, tubarões) sai com a posição do quadro anterior e treme. Não tirar.

A jangada é piso: `noConves` no navegador (altura do convés) e em `servidor/mar.js` (quem está em cima não conta como nadando).

Ninguém é teleportado para subir ou descer: a pessoa pula na jangada, anda até o remo (botão Remar, só em cima da própria jangada), larga o remo (botão Levantar) e sai andando ou pulando. Largada em movimento, a jangada desliza até parar.

### Níveis da jangada

1: 20 troncos (5 por toque) e 8 fibras. 2: vela. 3: casco reforçado com baú. 4: leme e proa. Cada nível pede o anterior (`NIVEIS`, `podeNivel`) e leva tábuas (3 madeiras) e panos (4 fibras), feitos só na bancada (`FEITIO`, ação `fi`). No píer de casa, com a jangada encostada, o botão Melhorar abre a mesma mesa só com o que é da jangada (`CAIS`). Quem já tinha jangada antes da mudança continua com ela.

### Carona

Quem fica em pé na jangada de outra pessoa vai junto. A posição enviada leva `c: [dono da jangada, para o lado, para a frente, para onde olha]`, vista de dentro da jangada; o servidor (`carona`, em `servidor/mar.js`) calcula o lugar no mundo a partir da jangada do dono, e cada navegador desenha o carona preso à jangada que aparece nele (`leva` e o fim de `pares`). Quem está de carona atravessa a neblina junto, se couber no outro mar.

A sombra tem duas partes, cada uma com a sua luz e o seu mapa:

- `sol`: o que fica dentro do grupo da ilha (`I.g`, com `userData.parado=true`): árvores, pedras, casa, farol, cais, cerca. O mapa fica guardado e só é refeito quando `SPA.suja` é verdadeiro, quando a pessoa anda 2,6 m ou a cada 400 ms (80 ms com arbusto balançando).
- `sol2`: uma luz preta, que não ilumina nada, só para a sombra do que anda (pessoas, animais, jangadas). É refeita sempre, como antes, e o mapa é menor, com o ponto do mesmo tamanho.

O chão junta as duas em `sombraDois()`. Quem mexer em algo dentro de `I.g` (porteira, tampa de baú, árvore caindo, peça nova) precisa pôr `SPA.suja=true`, senão a sombra atrasa até 400 ms.

A leitura do mapa usa a comparação da própria placa de vídeo (`sombraH`): 4 leituras no lugar de 16, com a mesma conta do `PCFSoft`. Na abertura, `PCFH` testa se o aparelho faz isso certo; se não fizer, volta ao jeito antigo. O teste dos limites é escrito como `c.x>=0.&&...` de propósito: com número inválido (acontece nas frutinhas) ele tem que dar "sem sombra".

As árvores realistas de perto são desenhadas em duas passadas: `PRE` grava só a profundidade e os furos da folha, e o material de verdade só pinta o que fica visível. Trocar o material de uma árvore é sempre com `matAlta(m,mat)`.

Quem está de carona continua na jangada mesmo com o jogo parado:

- **Aba escondida ou celular bloqueado:** o servidor leva a pessoa junto (`levaParado`), e na volta o jogo a põe onde a jangada está agora (`leva`, `tVolta`).
- **Usar algo em cima da jangada andando:** no andar automático, o alvo pode ter `p.em`, que diz onde ele está agora (baú e remo na jangada, animais). `segueP` atualiza o ponto a cada quadro. Se o alvo sumir, ou depois de 20 s, a pessoa para.
- **Mochila caída:** guarda `h`, a altura em que a pessoa caiu. No farol ou na casa, fica no piso daquele andar (`chaoB`) e só quem está perto dessa altura vê o botão de pegar. Na água, boia (`altoB`).
- **Altura:** `lugarJ` guarda também `h`, a altura da pessoa, e ela volta no mesmo andar do farol ou da casa. Ao perguntar o chão embaixo de alguém, passe sempre a altura (`pisa(x, z, y, y)`): sem ela, no farol vale o térreo.
- **Conexão caiu ou o jogo foi atualizado:** `lugarJ` guarda a posição em relação à jangada (`dono`, `u`, `w` na carona; `j` e `em` na própria), e `posDe` devolve a pessoa ao mesmo ponto do convés. Se o dono ainda não voltou, ela sobe assim que ele entrar (`chamaCarona`, mensagem `ca`). Em casa a pessoa também volta para onde estava (`volta` com `livre`), sem mochila em risco.
- Quem sai por ficar 8 minutos parado tem 10 minutos para voltar ao mesmo lugar e não perde a mochila.

Teste: `volta.js` passa por todos os casos com dois jogadores.

**Dono do barco que não volta (27/12):** quem estava de carona quando o servidor reiniciou espera 10 segundos por ele, sem levar dano (`salvaCarona`, em `mar.js`). Se ele não vier, a pessoa vai para o leme do próprio barco; sem barco no mar, para casa. Prova: `salvacar.js`.

## Tamanho da HUD, fome e tela cheia

As medidas do PC ficam no começo do estilo da HUD em `public/index.html`; celular em pé e deitado são duas `@media` que só trocam medidas. Os nomes têm tamanho fixo em pontos da tela (`poeNome`). Fome e sede: `CORPO` em `public/mundo.js`, usado pelo servidor e pelo navegador (1 h 30 e 1 h até zerar). Com o celular deitado o jogo pede tela cheia ao virar ou no primeiro toque; o iPhone não oferece isso.

## Entrada

Cada navegador guarda uma chave da própria ilha e entra sozinho. Para abrir a mesma ilha em outro aparelho, é preciso ligar ao Google (menu, aba Conta, ou na tela inicial). Não há mais tela para digitar ou copiar código. O número do jogo no Google fica em `servidor/config.json` (é público, não é senha); vazio, o botão não aparece. Do Google, o servidor guarda só um resumo do número da conta.

**Aplicativo:** o Google não aceita o login dentro de aplicativo. O APK sorteia um segredo e abre `/app#<sha256 do segredo>` no navegador; a página manda o bilhete do Google em `POST /app/liga` (o único POST do jogo, só da própria página, até 5 KB, 20 por endereço a cada 10 minutos); o APK pergunta em `/app/ver?k=` e entra com o segredo no `oi` (`ga`). Vale uma vez e por 10 minutos, só na memória. Se a internet do APK não for a mesma do navegador, o servidor responde `appcod` e ele manda também o código que a página mostrou (`gc`), para ninguém abrir a ilha de outra pessoa mandando o próprio link. `/saude` traz `app: 1` quando isso está ligado.

Cada envio para a branch `main` vai para o servidor em cerca de um minuto.

## Morar junto

As regras estão em `servidor/morar.js` (o começo do arquivo explica). A ilha é sempre de uma conta, a do dono. Quem mora lá tem `mora` (id do dono), e o dono tem `mor` (a lista). `c.dc` é a conta dona da ilha em que a pessoa mora: **compare `il.conta` e `a.dono` sempre com `c.dc`, nunca com `c`**. Um campo novo que seja da ilha entra em `ILHA`, e uma obra nova da ilha em `FEITOS_I`; o que é da pessoa fica de fora. Não use `delete` em um campo de `ILHA`: ponha `undefined`.

- Pedidos: `mj` (o dono chama), `mj=` (responde), `mj-` (sai, ou o dono pede para sair), `dt` (a tela pede os detalhes da ilha depois de montar o tamanho novo). Avisos: `mjc` (convite) e `mc` (qual ilha é a casa agora). `eu.mr`: quem mora junto.
- A ilha maior é outro molde, com o mesmo meio: `M.grande(molde, g)`. O número das plantas antigas não muda. Ela só diminui quando não tem nada na parte nova (`cabeEm`).
- No disco cada conta é gravada como se morasse sozinha (`limpa`), com `mora` a mais; `religa` refaz as ligações na partida.
- Testes: `morar.js` (servidor) e `vermorar.js` (duas telas).

## Chegar perto de uma ilha sem parada (25/12)

- A mensagem `det` (o que há na ilha) era tratada de uma vez: telhado simples, sombra da casa e o capim duas vezes. Com o processador 4 vezes mais lento, eram de 54 a 104 ms por ilha com casa; agora são de 14 a 30.
- **Telhado e sombra** da casa que chega (`larDepois`) são os primeiros passos da fila, antes das paredes. `poeSomb(I)` faz a sombra.
- **Capim (`grama`, `noPiso`):** `cobre(I)` guarda as coisas da ilha com um raio e a caixa em volta dos pisos; só o que está perto passa pela conta completa, e só o capim que mudou é mexido.
- **`computeBoundingSphere`** foi trocado por uma versão que lê a lista direto, com a mesma conta. Era metade do tempo de montar a horta.
- **Passos menores** no navio, no canhão e no naufrágio: mais `yield` entre as peças. Em gerador novo, cada passo deve ficar abaixo de uns 5 ms no computador.
- O baú de perto é feito no carregamento (`preMovP`). Na Média, o de perto e o de meia distância são o mesmo modelo.

## Alta mais leve no computador, segunda parte (25/12)

Os logs do Intel UHD mostravam que baixar a resolução quase não ajudava: o peso era a quantidade de triângulos e desenhar a cena mais de uma vez. Em uma ilha cheia, a média por quadro caiu de cerca de 500 mil para 290 mil triângulos.

- **Quadros alternados (`JUNTA`):** em placa de vídeo junto do processador, a sombra do que se mexe (com a pessoa parada) e o reflexo do mar são feitos um quadro sim, outro não, nunca os dois no mesmo. Já era assim no celular. Andando, a sombra continua em todo quadro.
- **Mar fora da tela (`vigiaMar`, `ESPL.vis`):** uma pergunta à placa (`ANY_SAMPLES_PASSED_CONSERVATIVE`) diz se algum ponto do mar apareceu. Sem nenhum, o reflexo não é desenhado. Vale para todos os aparelhos na Alta.
- **Casa de longe (`miudoFim`, `userData.ft`):** os triângulos de cada peça ficam em três grupos: grandes (sempre), médios (até 110 m) e miúdos (até 60 m).
- **Baleia e golfinhos** usam o modelo da Média de longe (72 m e 40 m), e a baleia atrás da câmera não é desenhada. **Ovos, trufas e afins** usam o modelo da Alta só até uns 8 m.
- `detD()` começa 25% mais perto quando `JUNTA`. Para testar esse caminho em outra placa: `localStorage['ilhas-junta']='1'`.
- O canvas não pede mais `stencil`, que o jogo não usa.

## Menos triângulos na tela, sem mudar o visual (26/12)

Medido em uma ilha cheia (30 árvores, 24 canteiros, casa, bancadas, 12 animais), em tela de celular deitado. Em um quadro comum, a Média caiu de cerca de 240 mil para 200 mil triângulos, e a Leve de 130 mil para 105 mil. Só sai o que não chega a um ponto da tela ou do mapa de sombra.

- **`maioresT(p, x, f)`:** os triângulos maiores de um modelo, os que somam a parte `f` da área. `leveS(g, f)` é o mesmo modelo só com eles, com os mesmos pontos na placa e outra lista. Faz a sombra de animal, bicho e pessoa.
- **Plantação:** no fim da lista de cada pedaço vão mais duas partes. `so` é a Leve sem os miúdos: faz a sombra e aparece de meia distância (49 m vezes `PXD`). `lo` agora tem três tamanhos (30%, 15% e 5%). `userData.nv` diz quantos detalhes a malha tem.
- **Construções (Leve e Média):** `casaPassos` põe no fim da lista a mesma peça sem os triângulos de menos de 40 cm² (`userData.mg`). Ela faz a sombra, e `fatias` usa a parte dela nos pedaços a mais de 69 m vezes `PXD`.
- **Ilha bem longe (`LONGE2`, `I.l2`):** o chão usa a versão `ll` (uma em cada cinco linhas da grade) e a árvore, a `Y`, que `ralaG` tira da `X` sozinha, com a mesma cor média. Árvore nova não precisa de modelo a mais.
- Os miúdos da casa somem mais perto quando a tela tem menos pontos (`fk`), sempre do mesmo tamanho na tela. Golfinhos de longe usam a Leve também na Média.
- A sombra do que está parado (`sol`) só é refeita a cada 0,4 s ou quando algo muda. Ao contar triângulos, ela não entra no quadro comum.

## Menos comandos para a placa e página mais quieta (26/12)

Medido na Média, na ilha cheia, com o processador 4 vezes mais lento.

- **Ossos em uma textura só (`OSX`, perto de `new T.Scene`):** uma linha por esqueleto, e o que mudou sobe junto uma vez por quadro (`sobeOs`). De 13 envios de textura para 2, e de 727 para 588 chamadas por quadro. Quem cria esqueleto não muda nada; quem descarta deve chamar `skeleton.dispose()`. Até 63 ossos. Provas: `ossostex.corpo`, `envia.corpo`.
- **Nada de `:has()` no `body` nem no `#hud`:** com ele, esconder ou mostrar qualquer botão refazia o estilo da tela toda. Agora são classes no `#hud`: `chA` (conversa aberta), `faixa` (maré ou alvo no alto) e `avisa`. O trabalho da página caiu de 2,5 para 1,4 ms por quadro. Prova: `pag.corpo`.
- **Botão de ação:** a animação de aparecer alterna entre duas iguais (`nasce` e `nasceB`), em vez de pedir `offsetWidth`, que parava tudo para arrumar a página.
- **Modelos montados durante o jogo (`DESM`):** depois de um passo longo, os quadros seguintes descansam.
- **Ilhas mais longe umas das outras:** medido (`ilhascusto.corpo`): esconder todas as outras tira só 9 a 10% dos triângulos. Afastar não compensa.

## Alta no computador, quinta parte (27/12)

Medido com `obra.corpo` (quantos pontos cada coisa pinta) e `eco.corpo` (triângulos).

- **O chão é pintado depois da casa e das copas** (`renderOrder` −0,9; as manchas, `mMan`, −0,8). Antes ele era o primeiro, e em casa mais da metade dele era coberta depois: o chão pintado caiu de 0,92 para 0,40 tela em casa e de 0,89 para 0,49 fora. A imagem é idêntica, ponto a ponto (`ordem.corpo`), na Média e na Alta. As manchas precisam vir logo depois do chão e antes do resto, senão escurecem pés e pedras.
- **Trocas de modelo do celular também em computador com placa junto do processador (`ECO`):** pessoa, animal, planta, horta, ovo e passarinho. As distâncias crescem com a janela (`ECD`), para a troca acontecer com a coisa do mesmo tamanho na tela. De 288 para 264 mil triângulos por quadro na ilha cheia.
- **Placa por parte:** no computador, um quadro em cada 25 é medido em três pedaços (reflexo, sombra, tela) e sai no log.

## Menos conta por quadro no celular (27/12)

O raio-x mostrou que na Mali-G52 (Média, 854 pontos de largura) os triângulos custam 26 ms de um quadro de 60, e os pontos só 5. Três mudanças, na mesma publicação:

- **Modelos sem cantos repetidos (`ENX`, celular e computador com placa junto do processador, em todas as qualidades).** Casa, telhado, bancadas e enfeites têm 3 cantos por triângulo, muitos iguais em tudo. Cada modelo à vista ganha, aos poucos (até 1 ms por quadro), uma cópia com lista e sem os repetidos, usada só na hora de desenhar (`R.render`). O modelo de origem não muda; se alguém mexe nele, a versão do atributo não bate e a cópia sai. Imagem igual ponto a ponto nas três qualidades (`enx.corpo`). Os cantos por quadro na ilha cheia caíram de uns 330 mil para uns 200 mil, com a mudança de baixo junto.
- **Trocas para o modelo leve mais perto, só em placa que sofre com triângulo (`FRACA`, na Média).** Entram Mali-T, G3x e G50 a G52, e qualquer outro celular em que o raio-x medir a mesma coisa (`ilhas-fraca`). `FQ` (0,6) vale para animais, árvores, capim, casa e outras pessoas; `FP` (0,8) para a plantação, porque com 0,6 a falta de folhas aparecia no milho de perto. A pessoa a mais de uns 7 m da câmera usa o corpo simples. De 168 para 138 mil triângulos olhando para a horta (`fraca.corpo`).
- **Raio-x, terceira versão (`ilhas-raio3`):** agora separa `triângulos` (o que some com 1 triângulo por desenho) de `chamadas` (o que custam os pedidos em si).

## Navio Mercante pronto no carregamento, e a versão da página nas medidas (27/12)

- **Navio Mercante:** o modelo dele (uns 100 mil cantos) era montado aos poucos quando ele aparecia no mar, e num Adreno 610 o jogo caiu de 57 para 39 quadros nessa hora. Agora ele entra na fila do carregamento (`constroiMar`), por último e dentro do mesmo limite de 4 segundos, e já sobe para a placa ali (`sobeP`). Se não der tempo, continua como antes, aos poucos.
- **Versão nas medidas:** quem não recarrega continua com a página antiga depois de uma publicação. A queda, o raio-x e o perfil agora vão com a versão que a página abriu (`VPG`, lida de `/saude`). Página antiga, que não manda a dela, aparece com `?` depois da versão do servidor. As quedas de 27/12 marcadas 791c5fe com Mali-G52 são da página antiga: não veio raio-x novo dela.

## Raio-x do celular lento (27/12)

`raioX`, em `jogo.js`: no fim do carregamento, em celular de placa fraca ou que já teve queda de quadros (`ilhas-lento`), o jogo mede por até 4,5 segundos quanto custa cada parte do mundo, com a placa terminando cada quadro, e manda (`rx`) sem dizer de quem é. Até três vezes por dia: duas olhando para a frente (cada uma mede uma metade das partes) e uma para trás. Sai em `raio`, no `GET /quedas`. Leitura: `pontos` é o que some quando só 1 ponto é pintado (tesoura); `triângulos`, o que some a mais com um triângulo só por desenho; `chamadas`, o que custam os pedidos de desenho em si; `envio` é só a página, sem esperar a placa; `vazio`, sem nada na cena; `sombra`, refazer a sombra; o resto é quanto cada parte tira do quadro. A primeira versão mudava a resolução no meio, e isso sozinho custava mais que o quadro. Prova: `raiox.corpo`.

## Perfil no celular lento (27/12)

`perfilX`: uma vez por dia, depois de 25 segundos de jogo, o navegador anota por mais 25 segundos em que função a página está (JS Self-Profiling, uma olhada a cada 10 ms), e as que mais gastam vão para a mesma lista do raio-x (`perfil: …`), em ms por quadro. Só funciona se a página vier com `document-policy: js-profiling`: o servidor põe isso quando chega o cookie `ilhas_perfil`, que o raio-x deixa e o perfil apaga. Prova: `perfilx.corpo`.

## Alta no celular, com configuração própria (26/12)

Pedido do dono: no computador a Alta continua com folga; no celular ela é outra, bem mais leve, com o mesmo visual. O jogo reconhece o celular sozinho (`MOVEL`), e `CELA()` diz "celular na Alta". Em ilha cheia, um quadro caiu de cerca de 430 mil para 260 a 320 mil triângulos, conforme os animais por perto. A regra é sempre a mesma: usar o modelo da Média onde o da Alta tem mais triângulos que pontos na tela.

- **Pessoas:** a mais de uns 6 m da câmera, corpo da Média com as mesmas cores, roupa e ferramenta (`meia`, em `boneco`; `userData.me`, em `pessoaGeo`). Sai pela mesma malha que faz a sombra. Se o corpo ou o equipamento da Média ainda não está pronto, continua o da Alta.
- **Animais:** três degraus: Alta até uns 5 m, Média até `detD()`, Leve depois.
- **Plantação:** detalhe inteiro só até 6 m. **Ovos e trufas:** Média até 5 m, Leve depois. **Passarinhos, gaivotas, borboletas e barras da forja:** Média.
- **Construções:** `userData.mg` também na Alta (só no celular), sem os triângulos de menos de 15 cm², nos pedaços a mais de uns 20 m.
- **Reflexo:** árvores da própria ilha com o modelo de longe (`X`).
- **Todos os aparelhos:** cardume a mais de 40 m vezes `PXD` usa o peixe da Leve, e a árvore `Y` guarda o tronco inteiro.

## A ilha e o barco não mudam de lugar sozinhos (26/12)

Um jogador estava sentado na ilha, foi parar na água, e a ilha dele apareceu em outro ponto do mapa. Teste: `ilhamuda.js` (sorteio de gente entrando, saindo, morando junto e o servidor reiniciando).

- **Ilha que diminui (`cabeEm`, `encolhe`, em `morar.js`):** quando alguém deixa de morar, a parte nova só some se não tiver ninguém nela nem no píer. Se tiver, `Jogo.lento` tenta de novo mais tarde.
- **Lugar no mapa (`c.lg`):** quem mora com outra pessoa continua dono do lugar dela, e a ilha volta para ele quando a pessoa sai. Antes voltava em qualquer lugar livre. O pedido para ficar perto de um amigo não pega mais o lugar de quem jogou nos últimos 7 dias.
- **Volta ao jogo (`naCasa`, `segueCasa`):** a posição da pessoa e do barco também é guardada em relação à ilha dela. Se a ilha estiver em outro lugar, os dois vão junto.
- **Mar vazio:** só é desfeito quando ninguém mais pode voltar para onde estava (90 s, ou 10 minutos para quem saiu por ficar parado). Antes era em 1 minuto, e o barco voltava para o píer.
- **Barco (`j.jg`):** ao acordar em casa, o servidor também põe o barco na vaga. O barco ao lado da pessoa vale como ela vê; se estiver longe e diferente do que o servidor sabe por mais de 2,5 s, a tela é corrigida com `ub`.
