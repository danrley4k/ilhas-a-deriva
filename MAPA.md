# Mapa do jogo do navegador, para achar cada parte

Gerado da versão 65d07e8 da `main`. As linhas mudam a cada atualização: use como ponto de partida e confirme com grep.

## Partes de `public/jogo.js`

| Linha | Parte |
|---|---|
| 180 | utilidades |
| 195 | estado do jogador: |
| 202 | cena |
| 206 | aparelho e tela |
| 241 | qualidade: |
| 642 | modelagem |
| 1700 | ilhas |
| 1843 | mar e céu |
| 2060 | nuvens: |
| 2115 | lava viva: |
| 2158 | água da qualidade alta: |
| 2169 | neblina de manhã: |
| 2240 | vegetação, pedras e caixas |
| 2255 | pedras lascadas, gravetos com casca e copa com folhas |
| 2331 | árvore de bordo: |
| 2358 | árvores realistas da Alta: |
| 2440 | modelos de longe (L: |
| 2504 | pedras, basalto, gelo, pedrinhas e gravetos em três versões. |
| 2505 | Na Alta as faces lisas se juntam com quina suave (alisa), a cor é pintada ponto a ponto (pinta) e o relevo é o |
| 2581 | o que entra no quadro: |
| 2682 | construções: |
| 2740 | ilhas de evento: |
| 2813 | iglu, ruínas da mata e navio naufragado em três versões. |
| 2934 | enfeite próprio das seis ilhas novas (28/12) |
| 3154 | forja: |
| 3296 | farol da Média e da Alta. |
| 3391 | cais da Média e da Alta (níveis 1 a 4): |
| 3483 | cercado da Média e da Alta. |
| 3538 | bancada, fogueira, coletor de chuva e baú da Média e da Alta. |
| 3872 | cores de cada jogador |
| 3874 | jangadas |
| 3917 | navio (casco e velas em três versões, 24/12): |
| 3918 | O desenho pode mudar à vontade, menos essas medidas. |
| 3920 | peças de barco em três versões (q: |
| 3947 | o que vai em cima do barco, em três versões: |
| 4154 | cais do 5 ao 12: |
| 4206 | barco dos piratas: |
| 4422 | casa montada por peças (as regras estão em mundo.js) |
| 4730 | empurrar a porta: |
| 4789 | montar e desmontar ilhas |
| 4896 | jogador |
| 4918 | corpos dos bichos: |
| 4974 | bichos: |
| 5202 | animais mansos: |
| 5282 | ovelha (3), vaca (4), pato (5) e coelho (6) |
| 5449 | filhotes |
| 5556 | escavação (servidor/cavar.js) |
| 5844 | piratas: |
| 5920 | parede que cai: |
| 6010 | o polvo abraça o barco, e o fim dele |
| 6161 | partículas: |
| 6163 | solta() descobre o tipo pela cor e pelas opções (tipoPt); k nas opções força um. |
| 6235 | folhas soltas: |
| 6254 | efeitos de luta: |
| 6276 | efeito vivo das armas especiais |
| 6361 | clima: |
| 6433 | manchas: |
| 6461 | tubarões: |
| 6563 | mochilas caídas |
| 6565 | objetos soltos no chão e espeto |
| 6637 | jangadas: |
| 6638 | Tudo vira uma peça só. |
| 6971 | itens raros: |
| 7051 | um saquinho para cada semente e um torrão para cada muda, em três versões |
| 7173 | som: |
| 7202 | interface |
| 7252 | janela de itens: |
| 7357 | mesa de trabalho: |
| 7423 | bancada e forja: |
| 7478 | abas do menu |
| 7491 | missões e itens raros: |
| 7552 | amigos |
| 7564 | conversas: |
| 7639 | perfil: |
| 7660 | grupo de até 4 |
| 7672 | pessoa selecionada: |
| 7707 | entrada: |
| 7726 | ranking e quem está jogando: |
| 7744 | atualização do jogo. |
| 7772 | criar ou conferir o personagem, antes de entrar no mar |
| 7792 | tela do visual: |
| 7836 | controles |
| 7893 | ações: |
| 7970 | baú enterrado: |
| 8054 | acordar: |
| 8220 | construir: |
| 8287 | a muralha em volta da ilha: |
| 8289 | I.mus: |
| 8345 | plantação: |
| 8346 | I.co: |
| 8398 | cerca e porteira soltas, nas três versões (q: |
| 8399 | Ordem dos triângulos: |
| 8471 | coletor de chuva com tanque: |
| 8472 | Cada coisa 'tanque' de I.co usa g (de 0 a 1: |
| 8495 | lampião, tocha e cama: |
| 8497 | LUZC: |
| 8595 | placa dos moradores, lampião de parede, poste do caminho e mudas de árvore: |
| 8598 | mudas: |
| 8668 | pesca: |
| 8708 | o peixe na linha e na mão: |
| 8754 | objetivo |
| 8877 | simulação |
| 8969 | a caverna da Ilha do Abismo (public/caverna.js e servidor/caverna.js) |
| 8988 | Auto: |
| 9025 | andar furtivo: |
| 9057 | barco afundando (naufragou) |
| 9116 | barco machucado: |
| 9229 | navegação automática: |
| 9230 | AU: |
| 9365 | Navio Mercante: |
| 9593 | andar, trotar e correr: |
| 9594 | H coxa para a frente, K joelho dobrado, A ponta do pé para cima, T dedos dobrados. |
| 9681 | rajada de vento: |
| 9694 | tempestade no mar aberto (as regras são de servidor/tempestade.js) |
| 9732 | a pessoa sente o clima: |
| 9784 | rosto: |
| 9786 | Cada cara: |
| 9839 | arbusto vivo: |
| 9858 | árvore derrubada: |
| 9941 | tiro do canhão: |
| 9943 | mTic é uma malha só (uma chamada) para todos os clarões, e só aparece durante um tiro. |
| 9996 | tosquiar a ovelha (tp 'tosa') e ordenhar a vaca (tp 'ordenha') |
| 10046 | gestos do dia a dia: |
| 10115 | caído e socorro: |
| 10157 | junto da fogueira: |
| 10186 | golfinhos e baleia: |
| 10256 | a tora no ombro: |
| 10276 | conversa com gestos: |
| 10389 | vida pequena: |
| 10391 | aM por bicho: |
| 10508 | peixes de verdade: |
| 10509 | O corpo é o mesmo de quem pesca (peixeG e PXC), em pé, com a cauda batendo na placa: |
| 10624 | chão que reage: |
| 10736 | aurora na ilha gelada: |
| 10804 | fogueira na chuva: |
| 10848 | online |
| 10957 | conexão com o servidor |
| 10977 | painel do dono: |
| 11046 | entrar com o Google |
| 11091 | câmera |
| 11136 | painel na tela |
| 11194 | mapa grande: |
| 11274 | qualidade automática |
| 11296 | log de desempenho |
| 11417 | cenários de teste: |

## O que o servidor manda (`t`) e onde a página trata

`recebe(d)` procura o tratador pelo nome `d.t`. Mensagem sem `t` é a lista de posições.

Tabela nas linhas 11003 a 11128. `conta` 11004, `semconta` 11005, `gr` 11006, `chg` 11006, `gv` 11006, `v` 11006, `ams` 11006, `amp` 11006, `nvp` 11006, `pa` 11006, `amigo` 11007, `semnome` 11008, `eis` 11010, `semgoogle` 11011, `versao` 11012, `fechado` 11012, `dono` 11012, `rl` 11012, `ds` 11012, `cheio` 11012, `espera` 11012, `pg` 11013, `tm` 11014, `on` 11014, `rz` 11014, `mar` 11014, `ilha` 11014, `det` 11014, `n` 11014, `m` 11014, `i` 11014, `em` 11014, `ver` 11014, `atu` 11014, `ev` 11014, `nv` 11014, `hr` 11014, `bt` 11014, `ps` 11014, `px` 11014, `pp` 11014, `pz` 11014, `sm` 11014, `rg` 11014, `lj` 11014, `s` 11014, `q` 11014, `c` 11015, `x` 11016, `tb` 11016, `mw` 11016, `mh` 11016, `mg` 11016, `lp` 11016, `lf` 11016, `lb` 11016, `vb` 11016, `fl` 11016, `fh` 11016, `gd` 11016, `gm` 11016, `fg` 11016, `cg` 11016, `bu` 11016, `fu` 11016, `fc` 11016, `jv` 11016, `nf` 11016, `fn` 11016, `pj` 11016, `ez` 11016, `lt` 11016, `sb` 11016, `a` 11016, `cq` 11016, `ch` 11016, `pe` 11016, `chh` 11016, `pc` 11016, `pv` 11017, `pl` 11017, `bo` 11018, `bx` 11018, `g` 11019, `cheia` 11020, `cx` 11021, `tj` 11022, `ct` 11022, `cp` 11022, `sj` 11023, `ub` 11023, `nd` 11024, `nn` 11024, `vg` 11025, `mf` 11026, `mr` 11027, `ra` 11028, `adm` 11029, `adi` 11029, `adk` 11029, `chd` 11029, `avg` 11029, `av` 11030, `arr` 11031, `ob` 11031, `qp` 11031, `qb` 11031, `eqg` 11031, `mel` 11031, `ef` 11031, `esp` 11031, `bg` 11031, `cv` 11031, `pf` 11032, `d` 11033, `mo` 11034, `co` 11034, `ui` 11034, `tu` 11035, `mc` 11035, `mjc` 11035, `eu` 11035, `ca` 11036, `tp` 11036, `rs` 11037, `rec` 11038, `callback` 11050, `nada` 11061, `chao` 11067

## O que a página manda (`a`), com a linha em `jogo.js`

`a` 8096, `adm` 7607, `ag` 8169, `ap` 8164, `ar` 8019, `as` 8165, `at` 8019, `b` 8024, `bk` 7245, `bp` 8120, `bz` 7536, `c` 8158, `ca` 4409, `cd` 7338, `cf` 7248, `cm` 7318, `cn` 8137, `cs` 8151, `ct` 7356, `cv` 8018, `cvd` 8156, `cvs` 8157, `dk` 7576, `dq` 11340, `ds` 11334, `dsv` 11342, `dt` 4858, `e` 8020, `ed` 7265, `em` 7261, `ep` 7261, `esp` 9521, `eu` 7262, `f` 8077, `fala` 7652, `fi` 7536, `fn` 9521, `fp` 8161, `fu` 9027, `fz` 7536, `g` 7540, `gb` 8021, `gj` 7541, `gl` 8129, `gm` 8106, `go` 8132, `google` 11049, `gp` 8130, `gs` 8152, `gt` 8147, `gx` 7668, `hc` 8141, `j` 10978, `jc` 8112, `jm` 7536, `js` 8092, `jt` 8092, `k` 7246, `lp` 8109, `ls` 9279, `lv` 8118, `m` 8093, `mc` 8280, `mel` 9521, `mj` 7620, `mm` 7615, `mr` 7514, `ms` 7319, `mt` 7514, `mu` 8019, `mv` 7318, `mw` 8339, `mwb` 8316, `mwc` 8339, `mwt` 8339, `mwx` 8339, `nd` 9490, `ne` 9490, `nm` 7220, `np` 9490, `nr` 9490, `o` 7536, `og` 7543, `oi` 10962, `p` 8022, `pc` 8280, `pe` 7640, `pf` 7790, `pl` 8663, `pm` 8663, `porta` 10999, `pp` 10546, `ps` 8707, `pu` 8704, `r` 7541, `ra` 8168, `rg` 8142, `rw` 8168, `rx` 11446, `sb` 8938, `sfo` 7326, `sfp` 7351, `t` 8096, `tb` 8279, `tc` 7544, `tj` 8122, `tq` 8145, `tu` 8802, `ub` 9490, `w` 7343, `wj` 8113, `x` 8160, `xb` 3878

## Regras no servidor (`servidor/*.js`)

| Arquivo | O que faz |
|---|---|
| abordar.js | arrombar o baú de um barco: o de outra pessoa (com ela jogando, onde o barco estiver, ou parado no píer da ilha dela) e o da jangada dos piratas. As regras são as do baú  |
| aparelhos.js | como o jogo roda nos aparelhos. O gráfico vem em gr, e não em q: mensagem com q número é a medida da internet, em server.js. A página manda, de tempos em tempos, só três  |
| arvores.js | árvores plantadas pela pessoa. Com a pá, cada árvore dá uma muda de tempos em tempos; a muda fica em c.sem (junto das sementes, não se perde na morte) e é plantada em um  |
| atualizacoes.js | histórico de atualizações que o jogador vê em Menu, Ajustes: GET /atualizacoes devolve [{ em (ms), t: [frases] }], da mais nova para a mais antiga. |
| baus.js | cada baú guarda as suas coisas. c.bau continua sendo a soma de tudo que está guardado na ilha: é nele que o resto do jogo olha para fabricar, construir, saquear… sem sabe |
| cavar.js | cavar (25/12): cada lugar aceita até 2 pazadas (M.CAVA.lim). O chão afunda um pouco em volta do ponto e fica assim; quem quiser tapa em Construir, Remover, ou planta uma  |
| caverna.js | a caverna (28/12, pedido do dono): a Ilha do Abismo tem uma boca de pedra que leva para o fundo. A caverna é uma "ilha" à parte (this.ils de M.CAVAS em diante), longe do  |
| contas.js | Contas: a ilha, o baú e o progresso de cada jogador, gravados em disco (um arquivo por pessoa). |
| corsario.js | navio pirata do mar aberto: ronda entre as ilhas o tempo todo e vai atrás de quem avista, do nível 10 em diante, ou de quem chega perto dele, de qualquer nível. |
| dono.js | painel do dono (/admin no chat). Só entra quem passa em eDono: a conta guardada pelo número em dono.json (servidor/porta.js). A página só mostra os botões; quem decide é  |
| eqbase.js | equipamento de uma conta, sem depender do resto: c.eq = [{ id, k (qual, em M.EQUIP), r (raridade 0 a 2), u (usos que restam; sem ele, não gasta), on (1 equipado), m (apri |
| equipo.js | equipamento: criar (em qualquer lugar), gastar, quebrar, largar, guardar, consertar e melhorar. As listas (EQUIP, RARO_EQ, melhoraEq) estão em mundo.js e a parte da conta |
| especiais.js | armas especiais: feitas pelo Mestre Bigorna, no Navio Mercante, com um item raro. A lista, o dano e o ritmo de cada uma estão em M.ESPEC (mundo.js). São da família 'espec |
| eventos.js | ilhas de evento: de tempos em tempos o mar inteiro recebe um aviso e, um minuto depois, surge uma ilha em um dos lugares vazios (M.EVENTOS em diante). Fica 10 minutos e a |
| feras.js | feras: lobos (Ilha da Mata), urso (Ilha Gelada), cobras (Praia do Naufrágio) e o polvo gigante do mar aberto. |
| fogo.js | fogueira que assa sozinha. Quem está perto põe carne e peixe crus; o fogo assa um de cada vez, M.ASSA segundos cada, mesmo com a pessoa longe ou fora do jogo. |
| forno.js | oficinas: a forja, a bancada de carpinteiro e a bancada de pedra trabalham sozinhas, uma peça de cada vez, no tempo de M.OFICINA, mesmo com a pessoa longe ou fora do jogo |
| gado.js | animais mansos: aparecem nas ilhas do tesouro quando não há ninguém perto, seguem quem os puxa pela corda, viajam presos na vela e moram na ilha de quem os soltou lá. |
| golpes.js | golpes especiais dos bichos, tiros e bando. O que cada um sabe fazer está em BICHOS (mundo.js): |
| google.js | Entrada com Google: confere o bilhete que o botão do Google entrega ao navegador. |
| horta.js | o que a pessoa põe na ilha dela fora da casa: por enquanto, canteiros. Tudo fica em c.co = [{ id, k (qual coisa, em M.COISAS), x, z, r, p (o que está plantado), g (segund |
| jangada.js | a jangada tem vida (c.jv, na conta; sem ela, está inteira). Bater em pedra, praia, cais, navio ou outra jangada gasta conforme a velocidade, e o tentáculo do polvo também |
| jogo.js | Quem entra em qual mar. Prioridade: o mar dos amigos e do grupo; depois o que tem mais gente, com poder parecido. O que sobra é completado com ilhas de quem está offline. |
| leme.js | leme do barco do amigo: quem é do grupo (ou mora na mesma ilha) conduz o barco de outra pessoa. |
| mar.js | Um mar: até 8 ilhas de jogadores e 12 de tesouro. Tudo que acontece nele é decidido aqui e avisado a quem está por perto. |
| missoes.js | missões, moedas e itens raros. As listas (o que pode cair em cada dificuldade, prêmios, esperas e chances) estão em mundo.js: MI, MISSOES e RAROS. |
| morar.js | morar junto: até M.MORA pessoas na mesma ilha, uma por cama. |
| mudamapa.js | 26/12: as ilhas foram afastadas de novo, um quarto a mais (a outra vez foi em 24/12). Converte a foto do servidor tirada no mapa antigo (v 4) para o novo, uma vez só: as  |
| muralha.js | a muralha em volta da ilha de cada um. Os trechos, os custos e as contas de lugar estão em public/mundo.js (MURO, anel, trecho); o desenho, em public/muralha.js. |
| nau.js | os barcos da pessoa. É uma linha só, do nível 1 ao 20: a jangada (1 a 4) vai crescendo e vira navio (5 a 20). Com o cais no nível PORTOS.barco2 cada morador pode ter dois |
| navio.js | Navio Mercante: de tempos em tempos ele chega, ancora no meio do mar (M.NAVIO) e fica alguns minutos. É um lugar seguro: em volta dele ninguém ataca ninguém e os tubarões |
| pedidos.js | ajustes que o dono do jogo pede na própria conta, para testar. Cada um vale uma vez só, na partida do servidor: fica anotado em c.ord, e o que havia antes, em c.antes (pa |
| peixes.js | peixes de verdade: os cardumes moram no servidor, como o tubarão. Todo mundo vê o mesmo cardume no mesmo lugar, ele foge de quem chega perto e cada peixe pode ser pego. |
| pesca.js | pesca: a pessoa joga a linha, espera a boia afundar e puxa na hora certa. Quem decide quando morde, o que é e se deu tempo é o servidor. |
| piratas.js | piratas: bots que chegam de jangada na ilha de quem está jogando, quebram a casa até achar o baú, levam uma parte e fogem. |
| porta.js | abrir e fechar o jogo. Com ele fechado, só o dono entra; ninguém perde nada, as ilhas ficam guardadas. |
| ranking.js | ranking e lista de quem está jogando: GET /ranking. Só vai o que todo mundo já vê no jogo (apelido, nível, aparência) e os números de cada conta: |
| saque.js | saquear a ilha de alguém, um baú de cada vez. |
| solta.js | jangada montada em qualquer praia (pedido do dono, 26/12): 20 madeiras e 8 fibras, na beira do mar. |
| tempestade.js | tempestade no mar aberto: uma a cada 1 a 2 horas, na mesma hora para todos do mar. A hora sai do relógio (M.tmpEm), então reiniciar o servidor não muda nada. |
| teste.js | jogo de teste do dono: ele começa do zero e depois volta ao progresso de antes (painel /admin, aba Mais). |
| tombo.js | cair e esperar ajuda. Quem está em grupo (ou mora junto) e tem alguém dele jogando no mesmo mar não morre na hora: fica no chão TEMPO segundos. Quem chega perto levanta a |
| tutor.js | tutorial: a lista de passos está em mundo.js (TUTOR). Aqui o servidor confere, uma vez por segundo, se a pessoa já fez o passo em que está, e paga as moedas. Assim ningué |

## Assuntos do README da `main` (regras já decididas)

- Rodar no computador
- O que tem aqui
- Gráficos
- Regras do online
- Entrada e personagem
- Ressaca: a limpeza do chão
- Janelas e tela de jogo
- Conversa e botões do alto
- Aparelho e tamanho da tela
- Casa e vida extra
- Casa com andares e 4 níveis (24/12)
- Mudar objetos de lugar
- Farol em níveis
- Cercado e filhotes
- Cais em níveis
- Tamanho da ilha dos jogadores
- Telhado, altura e câmera da casa (24/12)
- Cerca solta e cocho (24/12)
- Corpo com janela aberta e em cima de barco (24/12)
- Cama (24/12)
- Portas, animais fora de casa e o relógio (24/12)
- Casa no morro
- Encaixe do baú na casa
- Letra, letreiro e ícones
- Tela de carregamento
- Missões, moedas e itens raros
- Navio Mercante
- Tubarões e nado
- Predadores: golpes de longe, bando e água (24/12)
- Vida da jangada (24/12)
- Luz do farol (25/12)
- Escavação (25/12)
- Recurso de cada animal e cozinha (25/12)
- Móveis nos andares de cima (25/12)
- Bancadas de carpinteiro e de pedra, e árvore de bordo (24/12)
- Pedidos do dono para testar (`servidor/pedidos.js`)
- Barco da pessoa, do nível 1 ao 20 (24/12)
- Limites da ilha (25/12)
- Arco em 1ª pessoa (25/12)
- Predadores avisam (25/12, servidor/golpes.js)
- Mudas (25/12)
- Navegação automática (26/12, ideia do MAGO)
- Vagas do píer e escada do navio (25 e 26/12)
- Leme do barco do amigo (25/12, servidor/leme.js)
- Forja com tempo (24/12)
- Subir pela beirada e o que é duro no cais
- Plantação
- Árvores plantadas (25/12, servidor/arvores.js)
- Equipamento: durabilidade, raridade e bigorna
- Aprimorar armas, de +1 a +5 (25/12)
- Armas especiais (25/12, servidor/especiais.js)
- Pesca
- Ideias guardadas
- Próximas atualizações
- Como o jogo roda nos aparelhos dos outros (26/12, aprovado pelo dono)
- Qualidade automática
- Água: ondas, barcos, nado e peixes (25/12)
- Som
- Ritmo
- Medir o fps
- A balsa dos piratas
- Lobo alfa
- Vários dedos na tela
- Grupo dentro da conversa
- Ir sozinho pelo mapa
- Muralha da ilha
- Navio pirata do mar aberto
- Tempestade no mar aberto
- Jangada em qualquer praia
- Cor dos animais (27/12)
- Cerca nova na hora (27/12)
- Animal dentro do navio (27/12)
- Maré: ilha que afunda dá lugar a outra (28/12)
- Teclado do celular (27/12)
- Mudar um móvel de lugar (27/12)
- Animais, corda e baú da jangada
- Mochila
- Arco
- Onde dá para criar
- Botões, barra rápida e janelas
- Atualizar sem ninguém perder nada (27/12)
- Fechar o jogo por um tempo
- Piratas
- Troca de qualidade e bonecos longe
- Ossos e sombra
- Tamanho da HUD, fome e tela cheia
- Entrada
- Morar junto
- Chegar perto de uma ilha sem parada (25/12)
- Alta mais leve no computador, segunda parte (25/12)
- Menos triângulos na tela, sem mudar o visual (26/12)
- Menos comandos para a placa e página mais quieta (26/12)
- Alta no computador, quinta parte (27/12)
- Menos conta por quadro no celular (27/12)
- Navio Mercante pronto no carregamento, e a versão da página nas medidas (27/12)
- Raio-x do celular lento (27/12)
- Perfil no celular lento (27/12)
- Alta no celular, com configuração própria (26/12)
- A ilha e o barco não mudam de lugar sozinhos (26/12)

## Assuntos do GRAFICOS.md da `main` (visual)

- Quem faz o quê
- Como fazer no código (`public/jogo.js`)
- Troca de perto e de longe sem pulo
- Movimento das pessoas (e dos piratas)
- Já tem as três versões
- Movimento dos animais e dos caranguejos
- Ilhas de evento
- Navio Mercante
- Telhado e piso da casa
- Ao publicar
- Plantação (três versões)
- Pesca (três versões)
- Reflexo na água e troca de qualidade
- Natureza: pedra, basalto, gelo, seixo, graveto e pinheiro (três versões)
- Tubarão-branco (três versões, refeito em 24/12)
- Enxada, pá e equipamento no chão (três versões)
- Rosto com expressões (três versões)
- Partículas: pó, fumaça, água, faísca, folha e lasca (três versões)
- Cabeça, chapéu, cabelo e mochila das pessoas (três versões)
- Lampião, tocha e cama (três versões; a cama já está no jogo desde 24/12, faltam as regras do lampião e da tocha)
- Mudas de árvore (três versões, no jogo)
- Armas especiais e armas aprimoradas (no jogo), três versões
- Piratas e tripulação de roupa nova (três versões)
- Jangada e sabre dos piratas (três versões)
- Mãos (três versões)
- Gola, alças, botas e cabelo do homem (três versões)
- Rosto (três versões)
- Cabelo (três versões)
- Calça, bota e camisa (três versões)
- Ombro, alças e postura (três versões)
- Movimentos (só visual, nenhum triângulo a mais)
- Cortes de cabelo e chapéu (24/12)
- Coletor de chuva com tanque (24/12)
- Ilha dos jogadores maior (24/12, feito no chat do servidor)
- Vida pequena: gaivota, passarinho, borboleta, vaga-lume e peixe (três versões, 24/12)
- Chuva, raio e tudo molhado (três versões, 24/12)
- Mar na praia e rastro da jangada (três versões, 24/12)
- Céu, sol, lua e noite (três versões, 24/12)
- Tiro do canhão, lida com os animais e luva de corsário (três versões, 25/12)
- Gestos do dia a dia: comer, beber, regar, leme, canhão e queda (25/12)
- Iglu, ruínas da mata, navio naufragado, árvore queimada e cogumelos (25/12)
- Árvore derrubada e toco (25/12)
- Peixe na linha e na mão (25/12)
- Portas empurradas com a mão (25/12)
- Acordar na cama (25/12)
- Escada no casco do navio (26/12)
- Passarela das vagas do píer (25/12)
- Fogueira na chuva (25/12)
- Caído e socorro (25/12)
- A pessoa sente o clima (25/12)
- Junto da fogueira (25/12)
- Rajada de vento (25/12)
- Golfinhos e baleia (25/12)
- Tora no ombro (25/12)
- Conversa com gestos (25/12)
- Itens raros (26/12)
- Polvo: abraço e morte (26/12)
- Escada do navio e portaló (26/12)
- Saquinho de cada semente e torrão de cada muda (26/12)
- Neblina de manhã (26/12)
- Barco afundando (27/12)
- Barco machucado (27/12)
- Parede que cai (27/12)
- Baú enterrado (27/12)
- Mar que brilha de noite (27/12)
- Aurora na ilha gelada (27/12)
- Navio pirata com visual próprio (27/12)
- Balsa dos piratas com visual próprio (27/12)
- Monstros: golem e gosma refeitos (28/12)
- Monstros: esqueletos, guardião, bruxo e morcego refeitos (28/12)
- As seis ilhas novas, cada uma com o seu enfeite (28/12)
- Muralha: pedra de verdade, tocha, bandeira e o trecho que desaba (28/12)
- Ondas: borrifo, mancha de espuma e a caixa da tempestade (28/12)
- Lobo alfa com corpo próprio (28/12)
- Armadura: elmo e pé de placas (28/12)
- Chão do vulcão: cinza, lava lisa e fendas em brasa (28/12)
- Neve: ondas do vento, fundo azul e montes (28/12)
- Tela de carregamento: peças novas (27/12, pedido do dono do jogo)
- Ordem de desenho (27/12)
- Falta fazer
- Bordas redondas e forja trabalhando (24/12)
- Bancadas de carpinteiro e de pedra (24/12)
- Tiros e bichos nadando (24/12)
- Barco do 5 ao 20: casco, balsa e velas (24/12)
- Barco do 5 ao 20: o que vai em cima e o porão (24/12)
- Árvore de bordo (24/12)
- Casa em 4 níveis (25/12)
- Cais do 5 ao 12 (25/12)
- Farol que dá para entrar (níveis 2 a 5)
- Cais (níveis 2 a 4)
