# Ilhas à Deriva em Godot: notas para continuar o porte

**Dois chats trabalham aqui: ler também o `OUTRO-CHAT.md`.**

Escrito em 28/12/2026 pelo chat do servidor, que chegou ao fim. Quem continua é o chat do gráfico.

## 1. O pedido do dono

- "Quero continuar quero que coloque o jogo 100% no APK".
- "Sim você vai copiar igual": o visual e o jeito de jogar são os do jogo do navegador, não um jogo novo.
- "Lembre de tirar a limitação de quadros da godot".
- Quer as qualidades Leve, Média e Alta, o menu de configurações, o teste de FPS e a tela de carregamento. Tudo isso já existe na versão 0.2.
- O jogo do navegador continua no ar enquanto isso. Este trabalho não pode mexer nele.

Resultado do teste 0.2 no celular do dono (Adreno 825, tela de 120 Hz, 1280x2772):

| Qualidade | Média | Pior 1% | Maior quadro |
|---|---|---|---|
| Leve | 120 | 120 | 8 ms |
| Média | 120 | 120 | 8 ms |
| Alta | 118 | 77 | 16 ms |

No navegador, a mesma placa faz 60 na Alta, que parece ser limite do navegador. Falta medir em aparelho fraco, que é quem mais precisa: hoje no navegador o Mali-G52 faz 40 na Média, o Adreno 610 faz 53 na Média e o Intel HD 620 faz 56 na Leve, com quedas a 25.

## 2. Combinados com o dono

- Falar em português simples, mensagens curtas. Ele joga e testa; varredura completa só quando ele mandar. Antes de entregar, uma conferida rápida, e dizer com sinceridade o que não foi visto em aparelho de verdade.
- Trabalhar por partes. Cada parte termina com um APK que ele instala e joga.
- Tudo que aparece na tela tem três versões: Leve, Média e Alta.
- Tudo tem que caber no celular em pé, no celular deitado e no computador.
- Desempenho vem primeiro, sem mudar o visual.
- As regras ficam no servidor, para não haver trapaça. O aplicativo só mostra e pede.
- Jogador nunca se teleporta até o amigo.
- As coisas só do dono (painel /admin e parecidas) não aparecem em novidades nem em avisos aos jogadores.
- Medidas de desempenho nunca levam apelido, conta, endereço nem hora exata.
- Nunca pedir nem digitar senha dele. Nunca forçar envio (force push).

## 3. Onde está cada coisa

Tudo do Godot fica no ramo `godot` deste repositório, separado da `main`. **Não juntar na `main`:** o servidor pega a `main` sozinho e reinicia o jogo de quem está jogando.

| Pasta ou arquivo | O que é |
|---|---|
| `proj/` | o projeto do Godot 4.8, já com modelos, telas e sons |
| `proj/main.gd` | câmera, andar, pular, nadar, qualidades, carregamento, reflexo, teste de FPS |
| `proj/interface.gd`, `painel.gd`, `carregando.gd` | tela do jogo, menu e tela de carregamento |
| `proj/rede.gd` | a conversa com o servidor: entrar, cair e voltar, conta, relógio, posição |
| `proj/mundo.gd`, `ilhas.gd` | lugares, moldes, altura do chão, ondas e fundo do mar; as ilhas na tela, de perto e de longe |
| `proj/gente.gd`, `pessoa.gd` | os outros jogadores; o boneco (base + cabeça + cores) |
| `proj/dia.gd` | a luz de cada hora: põe os valores `g_*` que todos os materiais leem |
| `proj/sons.gd` | sons |
| `proj/oficina.gd`, `proj/js/`, `proj/motor/` | o motor de JavaScript dentro do aplicativo: roda, em linha separada, o próprio código do jogo do navegador. `js/three.js`, `mundo.js` e `jogo.js` são tirados da `main` por `ferramentas/js.sh`; `js/app.js` é a ponte. `motor/` (na raiz) tem o fonte em C |
| `proj/lar.gd` | as regras da casa: onde se pisa, parede, escada, porta, teto. Contas iguais às de `mundo.js` e `jogo.js` |
| `proj/casas.gd` | a casa na tela: blocos, distâncias, portas, parede pontilhada, capim embaixo do piso |
| `proj/sh/` | materiais; os que terminam em `_0`, `_1`, `_2` são Leve, Média e Alta |
| `proj/monta*.gd` | transformam o que saiu do jogo em malhas e cenas do Godot (`proj/g/`). `monta.gd` só serve hoje para a ilha da tela inicial |
| `ferramentas/` | o que tira modelos, cores e poses do jogo do navegador |
| `prepara.sh` | baixa e monta tudo que é preciso em uma máquina nova |
| `proj/inicio.gd`, `inicio.tscn` | a primeira tela: procura versão nova, baixa, confere e entra. Mora no APK e nenhuma atualização troca |
| `proj/versao.json` | número (`n`), nome e base da versão que está no projeto |
| `atualiza.sh` | publica uma atualização para quem já tem o APK (item 5b) |
| `base/manifesto-N.json` | o que está dentro do APK de base N; a atualização leva só o que for diferente |
| `exporta.sh` | gera o APK e o EXE em `saida/` (`exporta.sh so` faz só o APK) |
| `MAPA.md` | onde está cada parte do jogo do navegador, com o número da linha |

As regras do jogo estão explicadas no `README.md` da `main`, e o visual, no `GRAFICOS.md`.

## 4. Como começar

```
git clone --single-branch -b godot https://github.com/danrley4k/ilhas-a-deriva /home/claude/godot
cd /home/claude/godot && bash prepara.sh      # uns 2 minutos; baixa Godot, modelos de exportação e SDK
bash exporta.sh                                # gera saida/IlhasTesteGodot.apk e .exe
```

Usar esse caminho mesmo, `/home/claude/godot`: as ferramentas contam com ele. O repositório da `main` deve estar em `/home/claude/ilhas-a-deriva`.

**Chave de assinatura.** Não veio junto, porque o repositório é público. **Pedir ao dono os arquivos `chave.keystore` e `chave-senha`** (ele recebeu os dois em 28/12/2026) e pôr na pasta antes do `prepara.sh`, que só cria uma chave se não achar. Com chave diferente, o celular recusa o APK e o aplicativo recusa as atualizações. A chave e a senha nunca vão para o repositório; mande os dois arquivos para o dono guardar, para não se perderem quando o chat acabar.

Fotos para conferir (sem placa de vídeo, em tela virtual):

```
/tmp/gd/serv.sh 3000                                          # servidor local novo (VEL=5000 deixa pular de ilha; 3000 .8 .81 escolhe a hora)
FPS="" /tmp/gd/f.sh /tmp/foto.png 1280x720 q=2 n=10 serv=127.0.0.1:3000 conta=x entra nome=Teste espera=4 hora=.3
      # conta=x usa outra conta guardada; ir=640,30 leva até um ponto; hora=.8 fixa a noite; toque cel imita o celular; tela=criar|cfg|msg
/tmp/gd/cena.sh 3 nome q=1                                    # com 3 robôs andando na ilha
/tmp/gd/dedos.sh 540x1140 q=1                                 # toca na tela sozinho: cria personagem, entra, anda, muda a qualidade, testa o FPS
/tmp/gd/par.sh nome .60 .605 2                                # a mesma hora no navegador e no Godot, uma foto em cima da outra
```

## 5. O que já está pronto e o que falta

**Pronto (0.2):** tela de início, chegada na ilha, andar, correr, pular, nadar, soco, pegar graveto e pedra, câmera, colisão, mar com ondas, céu, nuvens, vento, sombras, reflexo da Alta, três qualidades, menu, teste de FPS, tela de carregamento, sons básicos, três formatos de tela.

**Parte 1 pronta (0.3, 28/12/2026): entrar no servidor de verdade.** Conferido no computador, em servidor local com robôs e no servidor de verdade com um personagem de teste; **falta o dono jogar no celular**.

- Conexão com o servidor, volta sozinha quando cai ou quando o jogo atualiza, conta guardada em `user://conta.json`, relógio do servidor.
- Tela de criar e de mudar o personagem (corpo, corte, chapéu, cores, apelido livre ou ocupado), com botões de verdade.
- A ilha da pessoa no lugar certo do mar, e **todas as outras ilhas** que o servidor manda, de perto e de longe, com o fundo do mar delas. Quem cortou árvore ou pegou graveto pelo navegador já some aqui.
- Os outros jogadores andando, correndo, pulando, nadando, batendo e remando, com nome em cima, escudo, vermelho, Staff e LIVE. Placa em cima das ilhas dos outros.
- Dia e noite com as cores do jogo: sol, lua, estrelas, via láctea, nascente, poente e neblina de manhã na água.
- Vida, fome, sede e nível vêm do servidor. Quem cai volta para casa.

**O que a parte 1 ainda não mostra** (e o jogador percebe): móveis e obras das ilhas (parte 4), jangada própria (5; a dos outros aparece simples), bichos (6; há só um aviso de tubarão por perto), ferramenta, roupa e armadura na mão dos outros (3 e 6), pegar coisas do chão (3), chuva e farrapos de neblina (2). Sem pegar nada, a fome chega a zero: a pessoa cai e acorda em casa com 60.

**Entrada com o Google: pronta (0.3.6, 29/12/2026).** A rota está na `main` desde `9b18dad` (`servidor/aplicativo.js`, `public/app.html`; explicação no README de lá). No aplicativo: `rede.gd google()`, `espera_g()`, `retoma_g()`; telas em `main.gd com_google()` e `pede_codigo()`; botão em `interface.gd pinta_g()`, que só aparece se `/saude` disser `app: 1`. **Confirmada pelo dono em 29/12 com a conta de verdade.** Testes: `ferramentas/teste/app-google.js` (servidor) e `app-google-godot.js` (os dois juntos, com um Google de mentira; precisa do `gteste()` que está no fim do arquivo). Falta ver com um Google de verdade em celular.

**O aplicativo se atualiza sozinho (0.3.1, 28/12/2026).** Pedido do dono: "ele mostra que a versão é desatualizada e depois faz um download da nova versão e entra sozinho". Ver o item 5b. Conferido no computador; a troca dentro do Android ainda não foi vista em aparelho.

**Desempenho no Mali (0.3.3 e 0.3.4, 28 e 29/12/2026).** Teste do dono no Mali-G57 (Realme, 720x1604) com a 0.3.2: Leve 60, Média 48, Alta 25, desenhando a tela inteira nas três. O navegador na Média desenha 540x987 e fica em 60. Por ponto desenhado, os dois custam o mesmo: a placa é o limite, não os triângulos. Mudou:

- `interface.gd nivs()`/`nitidez()` e `main.gd auto_nit()`/`acha_nit()`: nitidez automática. **Desde a 0.4.2 ela se acerta na tela de carregar**: trocar os pontos com o jogo andando faz a tela piscar (visto no Adreno 825). No meio do jogo só desce se faltar para os 60 por 4 segundos, no máximo uma vez por minuto.
- `mediump` nas contas de cor (`comum.gdshaderinc`, chão, plantas, pessoas). Posição, distância, hora e direção continuam em 32 bits.
- O mar em 25 fatias (`monta_mar.gd` gera `g/marM.scn` e `marP.scn`): só as da tela vão para a placa.
- Distância de renderização (`cfg.dist`, 25 a 200%): multiplica as distâncias de `lod_de()` e `LON()`. Ilhas ao longe e pessoas não mudam, para ninguém levar vantagem.
- `medidor.gd`: medidor completo com a lista das quedas, para copiar. Quem fizer algo pesado durante o jogo chama `jogo.fiz("o que foi")`, e o medidor junta com a queda.
- `raio_x()`: no fim do teste de FPS, se a Média ou a Alta ficar abaixo de 57, mede quanto cada parte custa naquele aparelho. Vai só no texto copiado.

**Ultra (0.3.5, 29/12/2026).** Quarta qualidade, só no aplicativo e só em placa forte (`forte()`). Usa os modelos da Alta (`cfg.q` 2 com `cfg.ul`; `qi()` dá 0 a 3): árvores, plantas, pedras e enfeites caprichados até 50 m, capim completo, sombra de 4096 até 90 m, mar do computador, reflexo em todo quadro. **Regra do dono: na Ultra não entra corte que mexa no visual.** Modelo novo tem três versões e a Ultra usa a da Alta.

**Queda de 120 para 95 no Adreno 825 (Alta, nitidez máxima, distância 200%):** era a ilha vizinha inteira, completa, a 185 m (107 mil triângulos). `Ilhas.LON()` agora só passa de 120 m até onde o capim aparece. `Ilhas.pica()` divide os grupos de plantas pesados em pedaços, para a placa receber só o da tela. O aplicativo aberto procura versão nova a cada 5 minutos e só avisa (`olha_nova()`).

**Casas: prontas (0.4.0, 29/12/2026; APK novo, base 5).** Conferido no computador, em servidor local, foto contra foto com o navegador; visto no celular do dono (Adreno 825).

- A malha é feita pelo código do próprio jogo (`larPassos`, `telhaPassos`, `folhaG`, `sombraCasa`), dentro do motor. **Mudou desenho de casa na `main`? Rodar `ferramentas/js.sh` e publicar**; não há nada para copiar à mão.
- `js/app.js casa()` junta as peças em blocos de 9 m por andar e por distância (sempre, 110 m, 60 m): só o bloco que aparece vai para a placa. O Godot põe os blocos aos poucos (2,5 ms por quadro) e a casa velha só sai quando a nova está inteira.
- O servidor manda as peças em `det` (`p`, `dn`) e as mudanças em `pc` (`l`, `dn`).
- Material `casa_0/1/2` e `casaF_*` (o que pontilha entre a câmera e a pessoa; só nos blocos que estão no caminho, porque `discard` custa mais). `render_priority` -1: a casa vem antes da terra. `g_ace`: lampiões e janelas acesos à noite.
- Conferir as regras: `ferramentas/teste/casas/` compara 4 mil pontos do `lar.gd` com o jogo original.
- **Falta das casas:** construir, quebrar e consertar.

**Móveis, obras, píer, cercas, plantação e muralha: prontos (0.5.0, 29/12/2026).** Conferido no computador, foto contra foto com o navegador; ainda não visto em celular. Tudo em `obras.gd` (nó `cs.ob_`), com a malha feita no motor por `js/app.js app_obra` (`pt` 1: obras, píer, baú da ilha; `pt` 2: coisas, cercas, luzes) e `app_muro`:

- `ob`, `co` e `mu`: obras, coisas e muralha de cada ilha. A conta fica guardada em `user://casas`. `fases()` acha a fase das plantas no Godot (`g/plantas.json`, feito pelo `js.sh`), para a conta das coisas também poder ser guardada.
- Andares (pedido do dono): quem está dentro só tem na placa as coisas do andar dele, e as do outro andar a menos de 5,5 m da escada (`andares()`). De fora, até 70 m.
- Distâncias das coisas: 17 e 36 m, como no navegador; na Ultra, 28 e 65 m. Mais longe que isso os triângulos ficam menores que um ponto da tela (uma batata tem 9 mil); comparado em foto a 25 m, não há diferença.
- O que segura: `Obras.anda()` (círculos `I.sol`, cercas `I.seg`, píer `I.qd` e `I.gr`, muralha `I.mur`). O píer tem os postes, as estacas, as caixas e as cordas do nível dele (`duroCais`). Por baixo dele ainda se passa nadando, como combinado.
- Mensagens: `det` (`co`, `mw`, `mwa`), `hr`, `mw`, `mh`, `mg`. O servidor também não deixa atravessar a muralha (`barraMuro`): nos testes, teleportar para dentro volta a pessoa.
- **Não mandar para a placa o que está atrás da muralha e da casa** (ideia do dono): medido em 48 ângulos com o recurso do Godot (`OccluderInstance3D`); economiza 1 a 2%, porque a câmera olha por cima e o que fica atrás quase sempre aparece em parte. Não entrou.
- **Falta:** mudas plantadas (`pm`), interior do farol dos níveis 2 em diante, fogueira que apaga na chuva, abrir baú, construir.

**Demora ao entrar (0.6.0, corrigida na 0.6.1, 29/12/2026):** o dono viu 40 segundos de montagem com o jogo já aberto e o FPS caindo. Eram quatro coisas: só 30 arquivos ficavam guardados; toda atualização jogava tudo fora; as obras de todas as ilhas do mar entravam na fila antes da ilha dele; e a obra dele era feita duas vezes (antes e depois de o servidor mandar as peças). Como ficou:
- Cada arquivo guardado leva a **marca** do código de que a função depende (`g/marcas.json`, feito por `ferramentas/marcas.js`, que o `js.sh` e o `atualiza.sh` rodam). Atualização que não mexe nas casas não refaz as casas. Ficam 400 arquivos ou 160 MB, e saem os que há mais tempo não são usados.
- `Oficina.pede(..., pr, so_guar)`: `pr` é a quantos metros está; o mais perto vem primeiro. Atrás da tela de carregar trabalham até três linhas (`turbo()`); com o jogo andando, uma só. Ilha que o servidor ainda não detalhou (mais de 380 m) só mostra as obras se já estiverem guardadas (`so_guar`): montar todas tirava 25 quadros por segundo do dono parado na própria ilha (0.6.1, corrigido na 0.6.2).
- **Vizinhas só no mar (0.6.3, 29/12/2026, ideia do dono):** quem está na própria ilha, até a ponta do píer (`main.em_casa()`: 88 a 100 m do meio dela), vê as vizinhas no modelo de longe, também na Ultra, e o aparelho não monta casa nem obra de vizinho que ainda não esteja guardada (`Oficina.limite()`: esses pedidos ficam em `espera`). Ao sair para o mar, elas começam a entrar `ANTES` (75 m) da distância em que aparecem completas, um pedaço por quadro, e as malhas vão para a placa aos poucos (`Oficina.monta(..., aos)`). O motivo: do píer, a ilha do lado passava de 150 m e entrava inteira de uma vez (112 para 46 FPS no Adreno 825). O medidor agora diz o lugar (minha ilha, no píer, no mar a X m, ilha vizinha NOME a X m, sem apelido) e o que a outra linha estava montando na hora da queda.
- **Exame completo e contas do medidor (0.6.4, 29/12/2026, pedido do dono):** o medidor completo agora diz quanto cada parte do jogo gasta por quadro (`main.pa()`), quanto cada linha do programa usa do processador e a velocidade dos núcleos (`linhas.gd`: um comando do sistema lê `/proc` uma vez por segundo; o Godot no Android não abre `/proc`). Cada queda leva isso junto. No menu, embaixo do teste de FPS, o botão "Exame completo" (`main.exame()`) desliga uma parte de cada vez, com a pessoa parada onde está, e mostra quantos ms cada uma toma. Motivo: as quedas parado na própria ilha (110 para 85 FPS no Adreno 825, Ultra) apareciam mesmo sem nada sendo montado, ao contrário do que se pensava na 0.6.1.
- **Alta de volta aos 120 (0.6.5, 29/12/2026):** o dono fez o mesmo teste de FPS nas duas versões, no Adreno 825. 0.3.7: Leve, Média e Alta 120, Ultra 108. 0.6.4: 119, 119, **108** e **93**. As causas, achadas contando só o processador (`GALLIUM_NOOP=true` com xvfb: tudo é desenhado sem desenhar de verdade, e a medida repete com erro de 0,02 ms):
- **Reforço do processador (0.6.6): tentado e tirado na 0.8.2.** O `PerformanceHintManager` do Android não mudou nada no aparelho do dono. Na 0.6.5, na **Alta**, parado na ilha, com nitidez máxima, o exame deu 8,1 ms por quadro, que é o próprio teto dos 120: o jogo termina antes e espera.
  1. **Mais de 1000 coisas visíveis na cena.** Acima disso (`rendering/limits/spatial_indexer/threaded_cull_minimum_instances`, 1000) o Godot divide a procura do que aparece entre todas as linhas, em todo quadro, e espera a do núcleo mais lento do celular. A 0.3.7 tinha 873 na Alta; a 0.6.4, 1034; Leve e Média, menos de 600. Agora `Ilhas.poda()` tira da lista os pedaços de capim, flor e árvore fora do alcance: 493 na Alta e 821 na Ultra. **Regra: antes de publicar coisa nova, contar as visíveis na Alta e na Ultra e ficar abaixo de 900.** No próximo APK, pôr esse limite em 100000 no `project.godot` (só vale no APK).
  2. As costas do mar eram refeitas em todo quadro: `mar.position` tem menos casas decimais que a conta e nunca dava igual.
  3. Andar percorria todos os obstáculos, cercas e trechos de muralha da ilha; agora só os que estão perto (`Ilha.pega_perto`, `obras_perto`). Telhado, portas, portões, nomes na tela, manchas no chão e animais de longe também fazem menos contas, com o mesmo resultado (conferido em 5600 passos e 6000 pontos da casa).
  No computador, por quadro na Alta: 1,48 ms na 0.3.7, 2,45 na 0.6.4, 1,66 agora.
- **Para o próximo APK (só valem com APK novo, são lidas antes da atualização entrar):** em `project.godot`, `rendering/limits/spatial_indexer/threaded_cull_minimum_instances=100000` (o Godot nunca divide a procura entre as linhas) e `accessibility/general/accessibility_support=2` com `accessibility_driver="dummy"` (o Godot 4.8 pergunta ao Android, duas vezes por quadro, se há leitor de tela; com um serviço de acessibilidade ligado no aparelho, isso é uma conversa com o sistema em todo quadro).
- **Metas do dono (29/12/2026):** Alta cravada em 120. Ultra com 60 no mínimo, sem travar, e muito mais bonita e diferente da Alta: primeiro o céu, com nuvens realistas se mexendo; depois a água; depois árvores e o resto.
- A malha do Godot também é feita na linha separada (`Oficina.monta`), com a caixa de cada pedaço; na do jogo só resta pendurar na cena.
- A ilha de perto entra aos poucos (`Ilhas.vem`, `passo()`) e o capim de dentro das casas some aos poucos (`Casas.corta()`): chegar em outra ilha tomava 22 ms de uma vez no computador, e agora no máximo 2.
- A tela de carregar espera a ilha de perto ficar pronta (até 45 s, só na primeira vez) e depois olha em volta, para a placa preparar tudo ali.
- Material usado só de longe (`casa_0` na muralha da Alta) e as letras 3D entraram no aquecimento (`casa_teste`): eram a travada de 0,9 s.
- Teste: `abre=SEGUNDOS fala` diz quanto cada pedido demorou e os quadros lentos depois da tela de carregar.

**Animais: prontos (0.6.0, 29/12/2026; ver e ouvir).** Conferido no computador, foto contra foto com o navegador, nas três versões.

- Corpo: `js/app.js app_bicho` (`moldeGP`, `filhoteP`), já com a coleira. Fica em `user://bichos`. Cada animal troca de versão pela distância (na Ultra, a melhor até 28 m).
- Poses: **o código do navegador** (`poseG`, `humorG`…), tirado para `js/pose.js` e rodado por `poses.gd` em **outro motor e outra linha**, com `js/bichos.js` por cima. Sai uma imagem com as matrizes dos ossos (uma linha por animal, até 48) e quem dobra o corpo é a placa (`sh/bicho.gdshaderinc`, `instance uniform linha`). Custo na linha principal: 0,1 a 0,2 ms com 14 animais no computador. **Os bichos selvagens, tubarão e piratas devem usar o mesmo caminho**: falta só pôr as poses deles no `pose.js` e a malha no `app_bicho`.
- Cuidado: `JSON.stringify` do Godot põe as chaves em ordem alfabética; a ordem dos ossos importa (usar `JSON.stringify(d,"",false)`).
- `gado.gd`: mensagens `gd` e `gm`, ovos e trufas (`cg`), corda de quem puxa, vozes, barra de vida (em `interface.gd`). Falta: pegar ovo, leite e lã, puxar e soltar, comida no cocho, animais em cima do navio (com os barcos), a poeira do ciscar.

**Os animais (0.14.0, 29/12/2026).** Conferido no computador, em servidor local; ainda não visto em celular. Falta conferir prender o animal no mastro.
- `Coleta.animais`: Amarrar, Soltar, Roubar, Tosquiar, Ordenhar, pegar ovos e trufas, e Colher (tudo do mesmo cercado). O cercado vem de `Mundo.currais`, pela regra `curral`, e fica em `Coleta.cur` (quadradinhos de meio metro).
- `Coleta.minha_lida` e `faz_lida`: só no desenho, a pessoa vai para o lado do animal, trabalha e volta. A tesoura, o balde e o leite são de `app_item`. O animal espera (`Bicho.seg`).
- Em cima do barco, com um animal na corda, o botão vira Prender (`gm`), em `barcos.gd`.
- Falta: ver outra pessoa tosquiando (`viuLida`, no navegador).

**Cavar e as árvores plantadas (0.13.0, 29/12/2026).** Conferido no computador, em servidor local, com o pacote sobre o APK antigo; ainda não visto em celular.
- `cava.gd`: `I.sl` guarda os pontos cavados (dicionário: ponto da grade → valor). `Ilha.fundo` baixa o chão em `Mundo.alt`, então andar, câmera e bichos já respeitam o buraco.
- A malha sai de `app_cava` (`js/app.js`), com o código do navegador (`pedacoC`): volta o pedaço do chão de 39 m sem os quadrados furados e o pedaço de dentro do buraco, de 12 m. A cor do chão vem de `chaoNo`, que `ferramentas/cava.js` recorta de `terrenoP`. Se a `main` mudar `terrenoP`, esse recorte acusa.
- Material `g/chaoC*_*.tres`: é o do chão com `#define CAVA` (`sh/cava.gdshaderinc`) e a textura `g/uTe.res`. Só o da ilha comum é preparado atrás da tela de carregar; o de neve e o de vulcão são preparados no primeiro buraco.
- `mudas.gd`: as árvores plantadas (`pm` na receita da ilha) entram no fim de `I.m.pl` com um oitavo campo. Enquanto crescem, aparece a muda em três fases (`app_muda`); prontas, usam os mesmos modelos das árvores das ilhas, também de longe.
- Faltam no aplicativo, vistos no navegador: os botões Furtivo e Auto (coleta sozinha).

**A horta e os gestos das tarefas (0.12.0, 29/12/2026).** Conferido no computador, em servidor local; ainda não visto em celular.
- A enxada mostra em verde (ou vermelho) onde a terra vai ser arada: `Coleta.ve_ara` pede `miraAra` às regras 11 vezes por segundo, só com a enxada na mão e na própria ilha. O golpe manda `az`.
- `Coleta.horta`: Plantar, Colher, Regar e Minha cama. A escolha da semente é a janela `sem` (`telaSem` em `js/regras.js`, desenho em `Oficio.sementes`); a marca "Plantar nas N terras vazias" fica em `cfg.sem`.
- `Coleta.tarefa(nome, lugar, item)` faz os gestos do dia (regar, encher, beber com as mãos, assar, pôr comida, semear, plantar muda, pegar do chão) com o item na mão (`na_tarefa`, igual a `maoTarefa` do navegador). As poses vêm de `ferramentas/gd/pose4.js`, que já traz também laço, tosquia, ordenha, pesca e pistola para as próximas partes.

**Criar, bancada, oficinas, bigorna e o modo construir inteiro (0.11.0, 29/12/2026).** Conferido no computador, em servidor local, com o pacote sobre o APK antigo; ainda não visto em celular.
- **As regras são as do navegador, sem reescrever.** `ferramentas/js.sh` tira de `public/jogo.js` as funções de criar e construir (`js/regras_.js`), e `js/regras.js` é a ponte: finge a página, recebe o que mudou (`estado_`) e devolve `ef` (pedidos ao servidor, avisos, sons), `v` (o que a janela mostra) e `o` (o modo construir). Tudo entra por `app_regra({e, a:[ação,…]})`; as ações estão em `AC`. Mudou `jogo.js` na main? Rodar `js.sh` de novo e `node ferramentas/teste/regras.js`.
- `regras.gd` (classe Regras, `main.rg`): roda isso em um motor só dele, em outra linha, ligado 6 s depois de entrar. `conta()` manda só o que mudou. `oficio.gd` (Oficio, `main.cr`): desenha Criar, Receitas, bancada, forja, carpinteiro, pedra, cozinha, bigorna e Ajuda, nos três formatos. `construir.gd` (Construir, `main.ct`): a barra de peças, os botões e a sombra colorida (`app_fan`, em `js/app.js`).
- Serve para casa (3 andares, 4 materiais), móveis, cercas, muralha, mudas, remover, mudar de lugar. Cada mira custa 1,4 ms na outra linha, 14 vezes por segundo; na linha do jogo, 7 µs.
- `coleta.gd`: os botões Usar, Forja, Bigorna, Cozinhar, Pegar, Roubar, Assar, Comida e Água do cocho, e Consertar (casa e muralha). As filas ficam em `Ilha.ofi` e as fogueiras em `Ilha.fgo` (mensagens `det`, `fn`, `fg`). `martela()`: as três marteladas.
- **Ajuda:** `node ferramentas/ajuda.js` junta os textos e as fotos em `g/ajuda.json` e `g/ajuda.bin` (1 MB).
- **O motor das casas liga 11 vezes mais rápido** (3,7 s para 0,34 s no computador, por linha): `mundo.js` calculava o relevo das 22 ilhas ao ser lido, e agora calcula só a que é pedida (`Oficina.codigo`, conferido: sai igual); e `jogo.js` trazia os modelos das plantas, que ninguém usa aqui (`G` fora, em `js.sh`; `motor/tira.js` confundia nomes de dentro de um bloco com os do topo). Por causa disso o torto de algumas madeiras muda até 5 cm: o sorteio é um só para tudo.
- Falta aqui: arar, plantar, regar, colher e cavar (próxima parte); evoluir o navio na ponta do píer (só avisa); aprimorar e armas especiais aparecem, mas só valem no Navio Mercante, que ainda não está no aplicativo; arrombar baú dos outros; o tutorial do começo.

**Coletar, mochila, comer e beber (0.10.0, 29/12/2026).** Conferido no computador, em servidor local, com o pacote sobre o APK antigo; ainda não visto em celular.
- `coleta.gd` (classe Coleta, `main.co`): bater (planta, bicho, pessoa), o que vai na mão, tremer, cair, toco, lascas, brotar, barra de cinco lugares (`user://barra<conta>.json`), comer e beber, montes do chão, caixas do tesouro, e **a ação do botão** (`co.acao()`; a dos barcos, `br.acao()`, entra nela). `mochila.gd` (classe Mochila, `main.mo`): a janela, para mochila, baús da ilha, caixa, mochila caída e baú do barco. Quem decide tudo é o servidor.
- Dados: `ferramentas/itens.js` tira nomes, comidas, ferramentas e receitas do código do navegador para `proj/g/itens.json` (`Coleta.T`). **Mudou `mundo.js` na main? Rodar de novo.**
- Ferramentas da mão: `ferramentas/gd/fer.js` → `dados/fer.*` → `proj/monta_fer.gd` → `g/fer/`. São malhas no mesmo esqueleto, com o material do corpo; o osso da ferramenta fica com tamanho 0,0001 até ela aparecer (`Pessoa.mao()`).
- Gestos: `ferramentas/gd/pose3.js` → `junta_pose.js` → `g/pose.json`. `Pessoa.gesto()` mistura a parte de cima inteira e as pernas só em quem está parado; `braco()` é o braço de quem anda segurando algo; `boca()` é comer e beber, preso ao tronco.
- Árvore que cai: `monta_corte.gd` → `g/corte/TIPO_Q.res` (Q 3 é a Ultra), a malha de perto cortada a 30 cm com a tampa clara. Cai em um grupo de uma só, com o mesmo material: nenhum programa novo na placa.
- **Tropeço do GDScript:** em `if a:x;if b:y` seguido de `elif`/`else` na linha de baixo, o `else` gruda no `if` **de dentro**. Assim a câmera dentro do navio, a volta ao jogo e o barco depois de mudar de lugar estavam com a conta errada; acertados na 0.10.0. Vale também com `for` no meio.
- Ainda falta aqui: arrombar baú dos outros, a foto da pessoa no painel Equipado e o próprio desenho das armas dos chefes. **Bichos e piratas das ilhas ainda não aparecem, mas já machucam** (parte 6): quem for coletar longe de casa pode cair sem ver quem bateu.

**Menu com as abas do navegador e todos os sons (0.9.1, 29/12/2026).**
- **Menu (`painel.gd menu()`):** Jogo (ficha, Personagem, Ranking, Atualizações, Tela inicial, ilhas do mar), Gráfico, Som, Controles e Conta. O Ranking e "Jogando agora" vêm de `/ranking`. As Atualizações são as do aplicativo: `g/novas.json`, que o `atualiza.sh` aumenta sozinho com a frase de cada versão (**não escrever ali nada que seja só do dono**). Prova: `ferramentas/teste/ensaios/menu.gd`.
- **Som (`sons.gd`):** porte de `public/som.js`. O pacote inteiro do navegador vai em `som/sons.bin` (122 sons; `node ferramentas/sons.js` atualiza). Cinco grupos com volume próprio; `toca(nome)`, `em(nome,x,z,alcance)` para o que vem de um lugar, `laco` e `ambiente()` para mar, vento, fogo, noite e bichos cantando. O fundo é escolhido em `main.gd fundo_som()`. Falta a música de perigo (`musica.pac`), que só faz sentido com os bichos e piratas (parte 6), e por isso não há volume dela no menu.
- **Tamanho dos botões:** `cfg.tam` e `Interface.TAMS`, igual ao navegador.

**Todas as árvores novas, brilho da lua de verdade e o mar na ilha que afunda (0.9.0, 29/12/2026).**
- **Árvores da Ultra:** `folhosa.py` (arvore e bordo: a copa é feita de tufos, folhas soltas com nervura; a do bordo tem cinco pontas), `pinheiro.py` (andares de galhos, agulhas em dente de serra, neve em montinhos à parte), `seca.py` (tronco torcido de topo quebrado) e `casca2.py`, em `ferramentas/orig/arv/`. Triângulos perto / meio / longe / sombra: arvore 18,8 mil / 3,6 mil / 822 / 636; bordo 19,4 / 3,8 / 522 / 366; pinheiro 22,9 / 4,9 / 653 / 471; seca 10,7 / 1,0 / 159 / 153. Os modelos de longe usam as mesmas folhas, menos e maiores. `Ilhas.ARM` guarda o que muda de um tipo para outro (meio da copa, balanço, cera, casca); o programa da placa é um só (`arv_3`).
- `corta()` divide as malhas de `g/arv/` sempre do mesmo jeito nos três modelos (`tr=20000`), senão os grupos não batem e a árvore some na troca.
- **Brilho do sol e da lua no mar (`mar_3`):** usa a mesma conta da sombra das nuvens, mas some de vez onde a nuvem tapa, e não só enfraquece (`ve`). De noite ficou mais fraco, porque estourava em branco.
- **Ilha que afunda:** o mapa do fundo (`uH`) é o da ilha inteira, e o mar não era desenhado em cima do que já tinha descido: ficava um buraco da cor do céu, em todas as qualidades. `uAf` leva à água a ilha que está descendo (`mares()`).
- `Mundo.poe`: lugar vazio chega sem o `e` e dava erro no meio da função.

**Nuvens mais naturais (0.8.11, 29/12/2026, "As nuvens parece artificial ainda").** `sh/nuvemV.gdshader` e `sh/nuvens.gdshaderinc`. O que denunciava: a base era um corte reto e escuro, a beirada era dura igual em toda a volta, e as do horizonte tinham o mesmo contraste das de perto.
- A base ondula e emenda com o lado em curva; perto dela a nuvem é rala e se desfaz em fiapos (`bx`).
- A luz de dentro cai devagar (`1/(1+0.12*o)`), e por isso a parte de baixo é cinza-clara e manchada, não um bloco. De noite ela desce para 0,27.
- As longe se perdem na névoa, e são um pouco menos.
- O vento caiu de 24 para 13 m/s: mais natural, e as nuvens de um mapa velho esticam menos.
- Peso: a luz é medida uma amostra sim, outra não (`i&1`, igual para todos os pontos, para a placa aproveitar). Ficou 4% acima da versão antiga; sem isso eram 66%.

**Coqueiro que piscava e a Ultra em 50 (0.8.10, 29/12/2026, vídeo do dono na 0.8.9).**
- **Piscava:** a distância de troca de modelo é medida do meio da caixa da malha. Os três modelos tinham caixas diferentes (17 cm entre os meios), e nesse vão nenhum aparecia: sobravam os cocos. `Ilhas.arv_m()` agora põe a mesma `custom_aabb` em todas as malhas do mesmo tipo. **Regra: modelos que se trocam por distância têm de ter a mesma caixa.** Prova: `ferramentas/teste/ensaios/troca_de_modelo.gd`.
- **50 fps:** três suspeitos, todos da 0.8.9, tratados juntos. (1) O limite do Godot dorme depois de desenhar e antes de entregar, e a hora marcada segurava o quadro mais ainda: faltava folha para a placa. Agora `ritmo.gd` dorme no começo do quadro e a folga da hora marcada caiu de 36,7 para 25 ms. (2) A hora marcada se prova sozinha: 4 s com, 4 s sem, e sai se estiver pior. (3) `directional_shadow_blend_splits` fazia cada ponto até 17 m ler a sombra duas vezes: desligado.
- **Medidor:** "placa" era o resto do quadro, com o sono do limite dentro. Agora o sono tem nome, "sobra": perto de zero com menos de 60 fps é a placa ou a tela que segura.

**Coqueiro novo, onda até o fim da areia, sombra mais firme e ritmo da tela (0.8.9, 29/12/2026, pedidos do dono).** Tudo só na Ultra, menos o passo da luz, que vale para todas.
- **Coqueiro:** `sh/arv_3.gdshader`, `g/arv_3.tres`, `g/casca.bin` e as malhas `g/arv/palma_0..3` (perto 16 mil triângulos, médio 5,2 mil, longe 1,9 mil, sombra 1,3 mil) e `cocos_0`. Quem troca a malha da ilha é `Ilhas.ARV` com `arvores(p)`, na hora de aproximar; as posições continuam as da ilha. Geradores em `ferramentas/orig/arv/` (`tudo.sh NOMES`). Faltam arvore, bordo, pinheiro e seca, no mesmo caminho.
- **Onda e areia:** o próprio mar vai até a ponta da onda (`beira()` em `espuma.gdshaderinc`, a mesma conta nos dois lados). A areia não pinta mais água na Ultra, só a espuma que sobra quando a água já foi.
- **Sombra:** a luz só vira em passos de 0,2 grau (`solA` em `main.gd`): girar um tiquinho 8 vezes por segundo fazia a borda ferver. Na Ultra são dois pedaços (`SHADOW_PARALLEL_2_SPLITS`, o primeiro até 17 m) e o encosto escuro no pé das coisas caiu para 45% (`uF` em `mancha.gdshader`).
- **Vsync no Android:** com o motor Compatibility a opção do Godot **não faz nada** (`display_server_android.cpp` só trata o Vulkan) e nada chama `eglSwapInterval`: fica sempre ligado. O Android também não aceita esperar duas trocas. Por isso `ritmo.gd` marca a hora de cada quadro com `eglPresentationTimeANDROID` (via `JavaClassWrapper`), sempre a duas trocas da tela de 120 Hz do anterior. Na simulação, quadros fora do ritmo caem de 8,9% para 0,6%. **Não foi visto em celular de verdade**: o Medidor copiado traz a linha "Ritmo da tela". Se 40% dos quadros atrasarem, ele se desliga sozinho. A Ultra fica sempre em 60 e a opção de limite só aparece nas outras.

**Nuvens de couve-flor, sol e lua de verdade, e a espuma da areia na mesma onda (0.8.8, 29/12/2026, pedidos do dono).** O alvo foi uma foto que ele escolheu: nuvem em gomos, contorno aceso pela lua, miolo escuro.

- **Forma** (`sh/nuvemV.gdshader`): `forma()` agora devolve a distância em metros até a casca da nuvem. Cada torre é meio ovo (distância até a beirada e altura vêm do mapa do tempo, `ferramentas/orig/nuvens_tempo.py`), com base reta, e bolas de vários tamanhos por cima (`nuvens_ruido.py`: 530, 265 e 133 m na forma; 128, 64 e 32 m no miúdo). A borda é dura (42 m), e é isso que dá os gomos.
- Como é distância de verdade, no ar limpo o passo é quase a distância até a nuvem: o mapa inteiro ficou 40% mais barato que o da 0.8.6 (2,5 contra 4,3 s no computador).
- **Luz** (`nuvens.gdshaderinc`): contorno de prata perto do sol e da lua, vinco escuro, noite com miolo escuro e azul. `ceuLimpo` escurece o alto do céu de noite.
- **Sol e lua** (`ceu_3`): clarão que fica na frente das nuvens e some com `ta` (o quanto elas tapam o astro). Sol de dia é estouro sem beirada; no fim da tarde é bola laranja, maior. A lua é `g/lua.bin` (`ferramentas/orig/lua.py`): os mares nos lugares certos, crateras e raios, feita por conta, sem foto de ninguém. As estrelas viraram pontos finos.
- **Espuma da areia:** a renda que ainda aparecia na beirada era do chão (`chao.gdshaderinc`). Na Ultra ele usa a mesma conta do mar, `espuP()` em `espuma.gdshaderinc`: mar e areia mostram a mesma espuma, na mesma onda.
- Se o relógio do servidor pular, os mapas das nuvens são refeitos em vez de esticar.

**Espuma de verdade, e a pessoa firme no convés (0.8.7, 29/12/2026, pedidos do dono).** "Esse rastro de teia de aranha é muito feio", "existe espuma refazendo sem a onda chegar na borda da areia", "o barco tá parado com espumas do lado", "o barco inclina todo e o jogador parece flutuar".

- **Desenho novo da espuma** (`ferramentas/orig/espuma.py` faz `g/espuma.bin`, uma foto webp de 512 que emenda nas bordas): r e b dizem em que ordem ela some, g são as bolhas. Com `m` de espuma aparece a fração `m` do desenho, e por isso ela se rasga em manchas e fiapos em vez de ficar transparente. `espu(p,m,dist)` em `mar_3`.
- **Praia:** a espuma de cada ponto é a idade dela: há quantos segundos a crista passou ali (`ta`, desta onda, e `tb`, da anterior). Nasce onde a crista quebrou, cobre a subida na areia, escorrega com a água e some em uns 4 segundos. Saíram as faixas que andavam sozinhas (`on`, `lz`) e a linha branca fixa na beira.
- Água com espuma recente fica mais clara e leitosa, e reflete menos (`ae`).
- **Barco parado não tem espuma em volta** na Ultra. O colar (`espuma_3`) só aparece em barco andando fora do pedaço que reage, e as batidas da onda no casco fazem espuma na própria água (`agt.espuma`).
- **Em pé no barco** (todas as qualidades, não pesa): `Barcos.de_pe` põe o pé no ponto certo do convés inclinado (no alto da cabine isso dava meio metro de erro para o lado) e `Pessoa.equilibra` inclina o corpo 42% do convés, deita o pé no piso, dobra o joelho, abre os braços e leva o tronco contra o balanço, tanto mais quanto mais depressa o convés vira. Ensaio: `ensaios/no_conves.gd`.

**Memória aproveitada (0.8.7, 29/12/2026, pedido do dono).** "tinha coisas que dava pra aproveitar e ele dispensava economizar memória".

- O Godot não tem coletor de lixo: cada coisa sai da memória quando ninguém mais usa. O que pesava era jogar fora e montar de novo, e montar gente nova no meio do quadro.
- **Gente nova:** juntar o corpo e a cabeça de quem chega lia os modelos de volta da placa e segurava o quadro (oito pessoas de uma vez: 86 ms no computador, sem a placa). Agora os pontos são lidos atrás da tela de carregar (`Pessoa.adianta`: todos os cortes no aparelho com folga, só os dois corpos nos outros) e uma linha à parte junta a malha (`Pessoa.tem`). A pessoa aparece uns quadros depois, e o quadro fica como sem ninguém (20 ms no mesmo teste). É a causa mais provável da queda "118 para 3" de quando chegou visita.
- **`folga_mem()`:** aparelho com 7 GB ou mais, forte, e o jogo com menos de 1 GB. Com folga, a ilha vizinha completa fica guardada, escondida, em vez de sair a 260 m e ser montada de novo na volta (6 ilhas: 24 MB).

**A água que reage no casco, no píer e na pessoa (0.8.7, 29/12/2026, pedido do dono).** Só na Ultra.

- `agito.gd` (classe Agito, `main.agt`) e `sh/agito.gdshader`: um pedaço de mar de 256 x 256 pontos em volta da pessoa (40 m; 60 m na jangada andando; até 96 m em barco grande) com a conta da onda de verdade em cada ponto, um passo por quadro (no máximo uns 75 por segundo). Duas imagens que se revezam, em ponto flutuante (`use_hdr_2d`): r altura, g altura antes, b espuma. O meio anda com a pessoa em passos inteiros de ponto, para não borrar.
- Quem mexe: o casco (o lugar novo empurra a água para cima e o que ficou para trás afunda: sai a onda da proa e o rastro em V), o balanço do barco, quem nada (corpo e pés), quem anda no raso (uma perna de cada vez), as estacas do píer (a onda do mar sobe e desce nelas e devolve anéis e espuma; crista forte solta respingo) e `agt.bate()` (pulo na água).
- No raso a onda anda mais devagar (usa `uH`), e a areia come o resto. A água volta ao nível aos poucos, senão a soma das batidas levanta o raso.
- As estacas saem do tamanho dos deques (`I.deq`), nas mesmas medidas do modelo: cantos e a cada três metros e pouco.
- `mar_3` soma a inclinação e a espuma (`uAg`, `uAg0`). A malha do mar não se mexe com isto: o quadrado dela tem 3,6 m.
- Sem ninguém na água por 8 s, a conta para.
- O mapa do céu que o mar reflete (`ceuR`) ficou borrado de propósito: com as nuvens soltas, cada uma virava uma linha fina na água.
- Ensaio: `ferramentas/teste/agua_reage.sh NOME pier,nada,raso,barco` (o tempo anda de 1/60 em 1/60, com `FX=60`).

**Sombra das nuvens em tudo, nuvens soltas e Ultra em 60 (0.8.6, 29/12/2026, pedidos do dono).** "Sabe aquela sombra quando a nuvem bate no sol bem realista quero assim."

- **Sombra em tudo (só Ultra).** `sh/somN.gdshader` faz um mapa de 256 x 256 do quanto a nuvem tapa o sol em volta da câmera, refeito a cada quadro. Perto cada ponto tem menos de 2 m e longe ele cresce (`q/(220+|q|)`), então o mapa vai até o horizonte. A borda tem uns 12 m, como a de verdade (o sol não é um ponto). `nuvem_(p)` em `comum.gdshaderinc` lê: chão e mar por pixel, o resto por ponta do modelo (`VARNU`, `PONU`, `VNU`). Em `fecha()` a luz do sol some, a do céu fica, e a sombra das coisas quase desaparece embaixo da nuvem. Os brilhos e a luz que atravessa a folha usam `SOLN` em vez de `SOLC`.
- `g_nu` agora é: xy o meio do mapa, z a força (0 = não há), w a escala. Fora da Ultra é zero e a conta é a mesma de antes. Os materiais `_0` nem têm a conta (`#define SEM_NUVEM`).
- **`g_som` e `g_ceu` são texturas globais:** não cabem em `g/globais.json`. `main.gd` cria as duas em `_static_init()`, antes do primeiro material ser lido, quando o APK é antigo e não as conhece.
- **Nuvens soltas.** O mapa do tempo (`ferramentas/orig/nuvens_tempo.py`, agora 256 x 256) tem 300 nuvens de 250 m a 1,5 km, juntas em bandos, com céu limpo no meio. Antes eram massas de 3 km: a sombra durava minutos. Agora ela dura uns 10 a 50 segundos. `nuvens_ver.py` mostra o mapa e os tempos. O alto do céu tinha um buraco de 15 graus na conta (`mapaN`): arrumado.
- **Trava de 60 separada:** `cfg.limU` (Ultra, vem ligada) e `cfg.lim` (as outras). `lim60()` diz a que vale. O exame e o teste de FPS medem sem trava.
- Ensaio: `ferramentas/teste/ensaios/sombra_nuvem.gd` acha a hora em que a borda passa pela pessoa e fotografa.

**Nuvens sem degraus e mais nítidas (0.8.5, 29/12/2026, fotos do dono).** Na tela do celular (40 pontos por grau) apareciam degraus dentro das nuvens, borrado quando se olha para cima e riscos deitados no azul.

- O mapa passou a 2048 e a distância do centro é o ângulo até o alto do céu: a mesma nitidez em toda parte (antes o alto tinha metade da do horizonte).
- O raio procura a beirada da nuvem no meio do caminho (5 meias) e começa dali, em passos de 14 m: é isso que tira os degraus. A luz é medida em todo passo. 45 quadradinhos por segundo.
- Miúdo mais fino de perto e na borda; branco segurado perto do sol (o desenho de dentro não some); os fiapos altos usam a textura esticada sem riscos (`liso()`).
- Para ver como o celular vê: tela de 560 x 560 com `fov=16`.

**Quadrado branco embaixo do barco (0.8.4, 29/12/2026, foto do dono).** O Godot guarda em `proj/.godot/exported` os materiais já convertidos para o pacote e só refaz quando o **arquivo do material** muda. Os doze da água (`espuma`, `lencol`, `manchaE`, `pt`) foram convertidos uma vez com o shader quebrado, sem a textura `uN`, e saíram assim até a 0.8.3. No projeto, fora do pacote, tudo parecia certo.

- `atualiza.sh` agora apaga essa pasta antes de exportar e roda `ferramentas/confere_mat.gd`, que compara todo material do pacote com o do projeto. Se faltar um valor, não publica.
- **Regra nova:** coisa nova na tela se confere também exportada, não só no projeto.
- A sombra da Ultra voltou para 13 amostras: com 5, a borda ficava serrilhada de perto, no chão.

**Ultra mais leve, sem perder beleza (0.8.3, 29/12/2026).** Medidor do dono na 0.8.2: nenhuma travada, mas ao girar caía de 88 para 65 a 75, com a placa passando de 6 para 8 a 9 ms.

- Reflexo do mar: um quadro sim, outro não no celular, como a Alta já fazia. O quadradinho das nuvens vai no quadro que sobra, para os dois não pesarem juntos. Na beira da tela, onde o reflexo antigo ainda não chegou, entra o céu.
- Nuvens: 30 quadradinhos por segundo em vez de 56 (o mapa inteiro em 4,4 s) e a luz de dentro medida um passo sim, outro não. O ponto de partida do raio não é mais sorteado: sumiu a trama que aparecia nas nuvens.
- Mar: a face da onda que olha para longe é segurada aos poucos (no mar de verdade ela fica atrás da crista). Sumiram as manchas azuis com contorno branco.
- Barcos parados: conta da boia um quadro a cada 3 ou 4. `Mundo.onda` sem laços: mesmo resultado em 20 mil pontos, 10% mais rápida.
- O Exame completo ganhou "o preparo das nuvens" e "os barcos", e diz o 1% pior.

**Parada de 2 segundos (0.8.2, 29/12/2026).** Medidor do dono na 0.8.1, Ultra, Adreno 825: 88 a 96 FPS, quedas até 66, e **um quadro de 2021 ms** andando para o píer. A placa estava preparando um material pela primeira vez no meio do jogo (`casa_1`, que os barcos usam de longe, seis programas de uma vez). O mesmo ia acontecer com o chão das ilhas de neve e de vulcão.

- `casa_teste()` agora mostra, atrás da tela de carregar, **tudo** o que as ilhas usam em cada qualidade (`g/aquece.json`, feito por `ferramentas/orig/aquece.gd`; rodar de novo quando `g/il` mudar) e desenha mesmo o que está fora da vista (`extra_cull_margin`).
- **Regra nova:** antes de publicar material ou objeto novo, rodar `ferramentas/teste/programas.sh Q NOME`. Ele diz que programa foi preparado depois da tela de carregar. Tem que ser nenhum. Conferido em 0, 1, 2 e 3 e nos tipos de ilha.
- O barco da pessoa e os do píer dela são montados atrás da tela de carregar (`br.adianta()`): montar na frente dela dava travada de 32 ms.
- **Reforço do processador: tirado.** O exame do dono mediu 85 FPS sem e 86 com. Não vale a pena tentar de novo.

**Ultra nova, parte 1: céu com nuvens de verdade (0.8.0, 29/12/2026, pedido do dono).** Só na Ultra. As outras três continuam iguais às do navegador.

- As nuvens são de volume (ruído em três dimensões, com a luz do sol ou da lua atravessando) e andam com o vento a 24 m/s, pelo relógio do servidor: duas pessoas veem o mesmo céu.
- `nuvens.gd` + `sh/nuvemV.gdshader`: o céu inteiro é um mapa redondo de 1536 x 1536 (r luz direta, g luz espalhada, b luz do céu, a quanto tapa). É refeito um quadradinho de 128 por vez, 30 por segundo, para não pesar nem travar. São três mapas: dois prontos, misturados aos poucos na tela e empurrados pelo vento, e um sendo feito (uma volta a cada 4,4 s). Conferido quadro a quadro: a troca de mapa não dá salto.
- `sh/nuvens.gdshaderinc` põe as cores na hora (sol, poente, noite), então o mapa não precisa ser refeito quando a luz muda. `ceu_3` é a cúpula (estrelas, lua, sol e poente como na Alta, atrás das nuvens). `ceuR` faz um mapa pequeno (256) com a cor final, que o mar da Ultra (`mar_3`) usa para refletir as nuvens de verdade.
- `g/nuvens.bin`: os ruídos, feitos por `ferramentas/orig/nuvens_ruido.py` e `nuvens_junta.gd`. `ceu_3` e `mar_3` nasceram de `ceu_2` e `mar_2`: mudança nestes dois precisa ser levada para lá.
- Teste: `ultra_vistas` (fotos por hora, rumo e inclinação) e `nuvens_salto`. `cob=.3` fixa quanto de nuvem há; `nt=segundos` anda no tempo.
- **Falta medir no celular.**

**Ultra nova, parte 2: água (0.8.1, 29/12/2026).** Só na Ultra.

- `ondas.gd` + `sh/ondasG.gdshader`: as ondas miúdas são de verdade, 56 somadas, cada uma na velocidade certa do tamanho dela, com a crista mais fina que o vale. A placa faz uma vez, atrás da tela de carregar, uma textura de três dimensões (128 x 128 x 64 momentos, com as versões menores para longe) que se repete no espaço e em 8 s. `mar_3` usa em 24 m, 5,6 m e 1,3 m; o tempo de cada tamanho anda com a raiz dele. No canal a vai a luz que as ondas juntam no fundo: o chão (`chao.gdshaderinc`, só na `QL==2` com `g_nu.z>0`) e a renda da espuma usam.
- **Sombra das nuvens:** o mapa pequeno do céu guarda no a o quanto a nuvem tapa; o mar e o chão procuram nele por onde passa o raio do sol (`g_nu`, global novo). As nuvens agora também andam quando a pessoa anda ou navega.
- Sumiram na Ultra dois riscos retos dentro da água (o chão mudava de conta a 0,5 m e a 0,35 m de fundo) e um na beira. Na Alta eles continuam, iguais aos do navegador.
- `mar_3.gdshader` agora é próprio: o que mudar em `mar_2` precisa ser levado à mão.

**Barcos: ver, remar, navegar e andar a bordo (0.7.0, 29/12/2026).** Conferido no computador: foto contra foto com o navegador (navio 14 no píer), e por roteiro contra o servidor da `main`, sem nenhuma correção de lugar (`ep` parado). **Ainda não visto num celular.**

- `barcos.gd` (classe Barcos, `main.br`): modelo da jangada (0 a 4) e do navio (5 a 20) feito pelo motor (`js/app.js`), guardado no aparelho como as casas; boia nas ondas (`flutua`), água no casco (`agua.gd`: folha, mancha, espuma e respingos), vela e vento iguais em todos, colisão com ilha, píer e outros barcos, convés, escada, cabine, porão, subir e descer pela borda, carona no barco dos outros, leme do amigo, barcos parados nas vagas do píer, trocar de barco pelo leme do parado, chamar, consertar, montar a primeira jangada (com o fantasma no lugar) e montar longe de casa.
- O botão de ação (`br.acao()`) aparece em cima do Pular, com o ícone e o nome curto; no computador é a tecla E.
- **Falta nos barcos:** ir sozinho até um lugar (vem com o mapa) e conferir animais presos no navio.
- **Custo:** a boia faz cinco contas de onda por barco. Só o barco em que se está é feito em todo quadro; os outros, um a cada 2 (até 25 m), 3 (90 m), 6 ou 10, e no meio seguem com a velocidade que tinham (`boia()`). O convés seco fica guardado no barco (`b.sc`), senão a água piscaria por cima dele nos quadros pulados. No computador: 0,37 ms por quadro antes, 0,17 agora, com um navio e uma jangada perto.
- `g/plantas.json` ganhou `cais` (o bit de cada nível do píer em `I.d.f`), feito pelo `ferramentas/js.sh`. Sem isso todo píer era nível 1 e os barcos paravam no lugar errado.
- Teste por roteiro: um script que entra no jogo e joga sozinho (teleporta, anda, aperta o botão, tira foto). O roteiro e o jeito de rodar estão em `ferramentas/teste/ensaio.sh` e `ferramentas/teste/ensaios/`. Rodar com `GALLIUM_NOOP=true` confere as regras em segundos; sem ele, tira as fotos. O servidor de teste precisa de `TESTE_VEL=40` para aceitar o teleporte.

**Diferenças da 0.5.0 acertadas na 0.6.0:** luz da fogueira no chão, nas paredes e nas pessoas (`g_bra`, `fogo_()` em `comum.gdshaderinc`, feita por ponto da malha; `Obras.brasa()`), nomes na placa dos moradores, comida e água do cocho, porteira do cercado antigo, e as falhas na sombra da casa. **Malha só de sombra tem de usar `g/sombra.tres`:** com um material comum o Godot desenha só um lado das faces e a luz atravessa a parede.

**Noite (0.5.0):** `aces()` em `comum.gdshaderinc` agora puxa o verde escuro para o azul, como o `CustomToneMapping` do navegador. Antes o capim ficava verde forte à noite.

**Não dava para escrever na conversa no celular (0.4.1 e 0.4.2, corrigido na 0.5.0):** o Godot não passa o toque para o `LineEdit` (`emulate_mouse_from_touch` desligado). Todo campo de texto precisa de uma área de toque que chame `grab_focus()` e `edit()` (ver `Conversa.digita()` e `Painel.desce()`).

**Mato, arbusto e pedra na Ultra (0.4.0, pedido do dono: "deixar igual as árvores"):** o arbusto encolhia a partir de 73 m por causa de um valor fixo (`gd` da `moita`), e o mato, de 99 m. Agora vão até 190 m, e o mato troca de modelo sem salto, entre 34 e 44 m (`mz` em `veg.gdshaderinc`).

**Conversa: pronta (0.4.1, 29/12/2026).** `conversa.gd`: local, global e amigos, histórico de 24 horas, balão em cima de quem fala (`interface.gd balao()`), `/local` e `/global`, silenciar com dois toques no nome (`user://mudos.json`), painel sobe com o teclado do celular (não visto em aparelho). Falta: adicionar amigos, grupo, perfil, e os gestos de quem fala.

**Queda de 120 para 50 perto da casa (0.4.0, corrigida na 0.4.1):** `load()` de um material que ninguém usava, chamado em todo quadro: o Godot solta o recurso e lê o arquivo de novo. **Regra: nada de `load()` em código que roda todo quadro; guardar em variável.** Achado com `ferramentas/teste/casas/grade.sh`, que mede o tempo do código em cada ponto da ilha: rodar antes de publicar coisa nova.

**Mapa, navegação automática e missões (0.19.0, 30/12):**

- `mapa.gd` (`main.mp`): o mapinha, o mapa grande (tecla M ou toque no mapinha), o destino, a vigia do farol (`vg`), os navios piratas (`nvp`), as ilhas de evento (`ev`, e `d.ev` no `mar`) e onde estão amigos e grupo (`amp`, `ams`, `gr`). O que cada ilha tem vem de `g/mapa.json`, feito por `ferramentas/js.sh`.
- O mapinha é pintado em uma folha à parte (`sv`, um SubViewport), até 15 vezes por segundo e só quando algo muda. Na tela vai uma figura só. O desenho de cada ilha sai do relevo (`carimbo`), em outra linha, uma vez por tipo de ilha.
- Barco que vai sozinho: `vai_so(I)` marca o destino e `rota()` procura o caminho (A* em grade de 14 m) em outra linha; `leme(dt,f,s)` devolve o que o leme faz e é chamado em `main.anda()`. Mexer no controle devolve o leme. Funciona com janela aberta.
- Missões, itens raros e peixes: `telaMis()` em `js/regras.js`, desenhada pela lista de `oficio.gd` (`hd`: etiqueta e prêmio em cima do cartão; `pt`: "3 de 10"; `li:2`: linha com um número à direita; `c3`: três colunas). Botão `misB` (tecla J), com o número de prontas. `main.mis_mudou()` conta as prontas e mostra o avanço; `ui.raro()` é a faixa de item raro.
- Não visto: a vigia do farol com inimigo de verdade, receber uma missão pronta e amigos no mapa (faltam os botões de adicionar, na 0.20.0).

**Amigos, grupo, perfil, ranking e morar junto (0.20.0, 30/12):**

- `turma.gd` (`main.tu`): pedidos (`PED`), pessoa escolhida (`SEL`), quadros na tela (alvo, pedido, grupo, botão Adicionar) e as janelas `ami`, `pf`, `mor` e `rec` ("Enquanto você estava fora"). Mensagens: `ams`, `gr`, `gv`, `chg`, `mjc`, `pe`, `rec`. O que não tem volta pede dois toques (`dois`).
- As janelas usam o desenho e o dedo de `oficio.gd`: `jogo.cr.mostra(v, dono)`. Com `dono`, os toques vão para `dono.ac()` e não para as regras. `dono.alt(largura)` diz a altura do conteúdo. Serve para qualquer janela nova feita direto em GDScript.
- Escolher uma pessoa: toque nela (ou Tab no computador). O golpe (`coleta.escolhe`) e a flecha (`arco.perto_`) vão nela. O anel no chão é o mesmo material dos avisos de golpe (`aviso.gdshader`, `INSTANCE_CUSTOM.z`: 1 vermelho, 2 amigo, 3 grupo).
- O perfil abre pelo nome na conversa, pelo quadro da pessoa e por "Jogando agora" do ranking (que abre tocando em "N jogando"). Silenciar alguém agora fica no perfil.
- Teste: `ferramentas/teste/amigo.js` é outro jogador que pede amizade, chama para o grupo e aceita tudo; ensaios `tur1` e `tur2`.
- Não visto: morar junto até o fim (precisa de duas camas e as duas pessoas na ilha) e escrever o apelido no teclado do celular.

**Regra do dono (28/12): "a placa não gastar nada à toa".** Combinado para a parte 4: casa em pedaços; móveis e baús de cada andar juntos com o andar, e só desenhados quando dá para ver (dentro, perto da escada, ou de fora e perto); piso desenhado antes da terra; capim embaixo do piso removido. Ainda à toa hoje: 10% do chão fica tão fundo que a água esconde.

**Mergulho (pedido do dono, 29/12, para depois dos barcos):** botão de mergulhar, barra de fôlego contada no servidor, câmera e cor de fundo do mar, algo para achar lá embaixo, tubarão pega quem mergulha. Vale para o navegador também.

**Ordem nova, combinada em 29/12:** entrada com Google → casas grandes → animais → barcos, para testar cedo o jogo pesado nos dois celulares do dono. Depois, o que falta das partes 2, 3, 6, 7 e 8.

**Falta:** o resto do jogo, uma atualização por parte (APK novo só quando o item 5b pedir):

1. ~~Entrar no servidor de verdade.~~
2. **O mar inteiro.** Colisão de tudo (as ilhas já aparecem todas), clima, neblina baixa, ~~minimapa e mapa grande~~ (0.19.0). Enfeites das ilhas do tesouro que ainda faltam: neblina do Navio Fantasma, luz da boca do Abismo, brilho do meteoro.
3. **Sobreviver.** Vida, fome, sede, árvores e pedras, itens no chão, mochila, equipar, criar, bancadas, forja, fogueira, baú.
4. **A ilha da pessoa.** ~~Casa com andares, portas, móveis, cerca, plantação, farol, cais, muralha, animais~~ (ver, ouvir e andar; construir e mexer ainda não), cavar.
5. **Barcos.** ~~Jangada e navio do nível 1 ao 20, leme, cabine e porão, vagas do píer, leme do amigo~~ (0.7.0), ~~canhões, estrago, naufrágio, evoluir~~ (0.17.0). Falta o que está em "Falta nos barcos".
6. **Perigo.** Bichos, lobo alfa, tubarão, polvo, piratas, navio pirata, luta, arco, armas especiais, queda e socorro, tempestade, ilhas de evento, caverna.
7. **Gente e progresso.** ~~Conversa, missões, Navio Mercante, pesca, amigos, grupo, morar junto, ranking~~, tutorial, ajuda, novidades, painel do dono.
8. **Fechar.** Todos os sons, vida pequena e partículas, revisão das três qualidades.

Só trocar o navegador pelo aplicativo quando a parte 8 estiver aprovada por ele. Até lá os dois convivem no mesmo servidor.

**Clima (0.21.0, 30/12, chat B).** Chuva, neve na ilha gelada, cinzas no vulcão, chão, plantas, cabelo e roupa molhados, poças e pingos, arco-íris depois da chuva, raio e trovão ao longe, céu fechado, mar mais mexido e neblina da manhã em farrapos. Está em `clima.gd` (as contas do navegador); a luz do tempo fechado em `dia.gd`; dois valores globais novos, `g_mol` e `g_tmp` (também em `g/globais.json`, para APK antigo). Teste: `chuva=0.9 molhado=1` na linha de comando.

- Não visto em celular: nada. No computador (sem placa de vídeo): chuva nas qualidades Leve, Média, Alta e Ultra, neve, cinzas (só a conta, sem olhar), neblina e arco-íris; nenhum programa novo depois do carregamento (Média). **Falta medir o custo da chuva no aparelho do dono** (gotas, cortina da Alta e poças).
- Ainda não tem: tempestade no mar aberto, a pessoa reagir ao tempo, e o som ouvido.

**Tempestade no mar aberto (30/12, chat B).** Conferido no computador, em servidor local; não visto em celular.
- `proj/tempestade.gd` (`main.mau`): mensagens `tm`, `on` e `rz`; a força vai para `cl.tp` (mar, céu, vento, chuva); onda batendo no barco; raios com círculo na água, clarão, trovão, risco e borrifo; borrifo nas cristas; painel com o tempo que falta e a seta da onda. As caixas boiando o app já mostrava.
- `mundo.gd onda()` passou a ter as ondas de tempestade (os materiais do mar já tinham): barco e quem nada sobem com o mar desenhado.
- A chuva apaga a fogueira sem telhado (`obras.gd fogos`), com vapor, chiado e aviso se havia comida assando.
- Teste: servidor com `TEMPESTADE=2`, `ferramentas/teste/ensaios/tem1.gd`.
- Falta: a música de perigo, a pessoa reagir ao tempo, o texto "a chuva apagou o fogo" na janela da fogueira, e medir o peso no celular.

**Ilhas de evento (30/12, chat B).** Conferido no computador; não visto em celular.
- `proj/enfeites.gd` (`main.enf`): o meteoro caindo (bola de fogo, rabo, faíscas, tremor e estrondo), a pedra da cratera em brasa (`sh/meteoro.gdshader`), o navio fantasma aceso (`sh/navio_f.gdshader`), a neblina e as lanternas dele (`sh/nevoa_f.gdshader`) e as faíscas das duas ilhas. Na Leve não há faíscas.
- Os materiais são desenhados atrás da tela de carregar (`enf.aquece`): nenhum programa novo quando a ilha surge.
- O conversor das ilhas cortou o `aG` negativo do navio: as velas não balançam nem têm rasgos, como no navegador.
- Teste: servidor com `EVENTO=3 EVK=meteoro` (ou `fantasma`), `ferramentas/teste/ensaios/evento.gd`.

**Menu: a aba não trocava na tela (30/12, chat B).** O dono viu no celular. O toque escolhia, mas `painel.gd sobe()` não remontava o menu: agora chama `monta()` depois de toda opção tocada. Conferido no computador com toque de mentira; não visto em celular.

**Caído e socorro (30/12, chat B).** Conferido no computador nos dois sentidos (o amigo me levanta e eu levanto o amigo).
- `proj/socorro.gd` (`main.so`): o estado de quem caiu (mensagem `tb`), a ação "Levantar", o painel embaixo com o tempo e o botão "Desistir", e as poses. As poses vêm do navegador (`ferramentas/gd/pose9.js` → `g/pose.json`: `cai`, `ferido`, `levanta1/2`, `ajuda1/2`).
- Não mudou nada no servidor: a regra já era dele (`servidor/tombo.js`).
- **Não testado:** o botão "Desistir", o tempo acabar, a tela com o celular em pé, e nada disso em celular (o dono mandou publicar sem esperar o teste).
- A queda ao morrer veio depois (`queda.gd`, abaixo). Falta só a ferramenta na mão de quem está caído ficar deitada junto do corpo (`deitaArma` do navegador).

**Farol por dentro (30/12, chat B).** Antes o farol do app (nível 2 em diante) era um cilindro fechado. Agora dá para entrar pela porta, subir e descer a escada em caracol e sair lá em cima, como no navegador (`proj/farol.gd`; as peças vêm de `torre()` pelo `app_obra`). Visto só no computador, no farol de nível 3, na Leve e na Alta: subir, descer, parede por fora e beirada de cima. **Não visto:** celular (em pé e deitado), Ultra, faróis de nível 2, 4 e 5, de noite e outro jogador dentro do farol. Chove lá dentro, igual no navegador.

**Arrombar baú (30/12, chat B).** `proj/arromba.gd`: botão "Arrombar" no baú da ilha dos outros, no barco parado no píer, no barco em que se está (de quem não é do grupo) e na balsa dos piratas, com a barra "Arrombando o baú" e o gesto; `lar.tapado` não deixa o botão atravessar parede. Visto só no computador: o baú da ilha (levou 10 de 50 madeiras e a ilha ganhou escudo). **Não visto:** os três casos de barco, parede na frente e celular.

**Andar furtivo e golpe pelas costas (30/12, chat B).** `proj/furto.gd`: botão Furtivo (tecla V), andar a 1,9 m/s, aviso "Escondido / quase viram / Viram você!" e a festa do "Golpe nas costas! 3x". Os movimentos agachados são os do navegador, gravados com `ferramentas/gd/pose10.js` (rodar dentro da função `jogo()` de `jogo.js`, e juntar com `junta_pose.js`); `pessoa.furtivo` mistura por cima da pose em pé, e os outros jogadores também agacham. Visto só no computador (botão também na tela de celular simulada, em pé). **Não visto:** celular de verdade, deitado, com o arco armado, pirata no aviso, e se as ferramentas apontam igual ao navegador.

**Botão Auto (30/12, chat B).** `proj/auto.gd` (classe `Robo`), botão ao lado da barra e tecla L: come, bebe, luta, pega o que está no chão, abre caixa, colhe, corta e minera, como o `robo()` do navegador. Uma diferença de propósito: não vai atrás do que a muralha, a cerca, a grade do píer ou uma parede separam (`parede()`), porque o dono viu o Auto correndo sem parar contra a muralha; **no navegador o defeito continua** (mexe na `main`, só depois de o dono aprovar). Dentro de casa ele quase não acha nada fora, e avisa para sair. Testado no computador: coleta, comida, urso, muralha em volta, tela de celular em pé simulada. **Não visto:** celular de verdade, deitado, arco, plantação, caixa e mochila no chão, portão da muralha, maré cobrindo a ilha.

**Música de perigo e festa de nível (30/12, chat B).** `sons.musica()` toca `som/tensa.bin` (os pedaços de `musica.pac` juntados numa volta só por `ferramentas/musica.py`; precisa de ffmpeg) quando há pirata, fantasma, chefe ou jangada pirata por perto, ou tempestade no mar aberto; dura 9 s depois. Ao subir de nível sai o chafariz dourado; **a pose de comemorar ainda não veio**. O aviso de chuva apagando a fogueira já existia. Testado no computador com um chefe perto (não ouvido). **Não visto:** som em celular de verdade.

**Botão de Atualizações na tela (30/12, chat B).** Como o `atzH` do navegador: abre direto a janela e mostra uma bolinha com quantas versões a pessoa ainda não viu (`user://atz.txt`). Fechar volta para o jogo. Não visto em celular de verdade nem deitado.

**Comemoração ao subir de nível (30/12, chat B).** `coleta.gd` agora usa o gesto `festa` junto com o brilho dourado (salta com os braços para cima; para se andar rápido, bater ou nadar). Não visto em celular de verdade.

**A pessoa sente o clima (30/12, chat B).** `proj/sente.gd`: treme e se encolhe no frio e na chuva, solta bafo, pinga ao sair da água e fica com a roupa escura até onde molhou (cópia molhada do material só da própria pessoa; `instance uniform` não funcionou no Compatibility). Parada, faz os gestos `ocio` (esfregar os braços, soprar as mãos, mão na testa, abanar o rosto, sacudir a água e os quatro de sempre), gravados com `ferramentas/gd/grava.js` + `pose11.js`. **Falta:** os outros jogadores fazerem o mesmo (turma.gd) e segurar o chapéu na rajada. Não visto: celular de verdade, neve/vulcão de verdade, bafo e gotas de perto.

**Parede que cai (30/12, chat B).** `proj/desaba.gd`: quando os piratas acabam com uma peça da casa, ela se parte em blocos da cor do nível, que caem para fora, quicam, levantam poeira e somem uns 10 s depois; o que se apoiava nela cai junto (`dsb.confere` na mensagem `pc`). Os blocos são caixas lisas, sem a textura do navegador. Testado só forçando a pancada; não visto com piratas de verdade nem em celular.

**Foto no painel Equipado (30/12, chat B).** `proj/retrato.gd` desenha a própria pessoa (roupa e o que tem na mão) em um SubViewport com luz fixa (`sh/pessoa_foto.gdshader`), só quando muda. Aparece no meio das peças no computador e em tela alta, ou do lado esquerdo com o celular em pé; com o celular deitado não (como no navegador). Visto na tela de computador e de celular em pé simulada; não visto em celular de verdade.

**A queda ao morrer (30/12, chat B).** `proj/queda.gd`: o boneco tomba onde estava, o aviso "Você não voltou" aparece aos poucos e só então a pessoa vai para casa (o `tp` do servidor fica guardado). Não cai na própria ilha, no barco nem na água, como no navegador. Testado aqui imitando a mensagem do servidor, com a tela de celular em pé; não visto morrendo de verdade nem em celular.

**Piratas em terra vistos de perto (30/12, chat B).** Criados à mão no servidor de teste: o esqueleto e o capitão aparecem certos, com a arma e a barra de vida. O ataque inteiro (balsa chegando e quebrando a casa) continua sem ter sido visto de perto.

**As armas dos chefes (30/12, chat B).** As 8 têm o desenho próprio (`g/fer/`, de `ferramentas/gd/fer.js`; agora `grava.js` também grava o `.bin`), na mão da própria pessoa, na dos outros e no chão. Marreta e machado especial batem como machado. Consertado junto: `tem_fam` dava erro com arma especial (`f.especial` é texto). Visto aqui no computador, uma foto de cada; não visto em celular nem batendo com elas.

**Luz do aprimoramento (30/12, chat B).** A lâmina da arma aprimorada tem a cor do nível (+1 aço, +2 azul, +3 verde-água, +4 roxo, +5 dourado) com uma onda de luz, e a brasa da marreta e da espada de fogo pulsa (`sh/brilho.gdshaderinc`; `pessoa.aprimora` e `tinta_mel`; a marca do metal vai no alfa da cor, em `monta_fer.gd`). Marreta, espada de fogo e armas +5 soltam faíscas (`sente.faiscas`). Vale para a própria pessoa e para os outros. Visto aqui no computador nas três qualidades; não visto em celular.

**Efeitos das armas especiais e coluna de luz (30/12, chat B).** `proj/efeitos.gd` (`main.efx`, o `efeArmas` do navegador) com `sh/efeito.gdshader`, **convertido do `mEfe` por `ferramentas/efeito_sh.py`** (mudou na `main`: rodar de novo, não editar o shader à mão): chama, água, gelo, raio, fantasma, fumaça e veneno nas 8 armas, o clarão e a poça de luz de noite, o mesmo nos bichos e piratas atingidos (mensagem `ef`; `js/feras.js` devolve `ef` com o lugar de cada um), a coluna de luz ao aprimorar e ao subir de nível, e o rastro do golpe na cor da arma (`luta.CORR`). Visto aqui no computador (8 armas de dia; de noite e na Leve algumas; lobo com fogo e veneno). **Não visto:** celular de verdade, pirata atingido, outro jogador com arma especial e o peso em aparelho fraco.

**Tutorial do começo (30/12, chat B).** Os 20 passos do navegador, com os mesmos textos: a faixa em cima (passo, moedas, barra, contagem e "Feito!"), o botão que pisca, a marca com a distância na tela e a linha no chão (pela terra, pelo píer e pelo mar), "Pular passo / Pular tudo" (toque na faixa) e, depois do tutorial, as dicas do que fazer. Arquivos: `proj/tutorial.gd`, `proj/rastro.gd`, `proj/sh/rastro.gdshader` (port do `mSet`). Vem junto a marca do destino escolhido no mapa, que o app não mostrava. O chat desce para não ficar embaixo da faixa (`conversa.gd`). Tabelas novas saem do `ferramentas/itens.js` e `js.sh` (`fam` e `lv` no `mapa.json`). Visto aqui no computador: começo, passos 1 a 20, pular, concluir e o barco. **Não visto:** celular de verdade, o aviso da mochila perdida, a dica numa ilha dos outros e a tela de computador (sem toque). **Falta:** as dicas de caverna (o app ainda não tem cavernas).

**Cavernas do Abismo e relógio da maré (30/12, chat B).** Descer e subir pela boca, chão, paredes, escada, fachos, tochas, cristais e minérios, mapinha, baús (o trancado pede vencer o Guardião), o Auto e o arco só miram o que dá para ver, e a tela escurece na passagem. Arquivos: `proj/caverna.gd`, `proj/g/cav/`, `proj/g/cavas.{json,bin}`, `proj/sh/caverna*`. Mudou a caverna na `main`: rodar `bash ferramentas/tira_cava.sh`, `python3 ferramentas/orig/conv_cava.py` e `proj/monta_cava.gd`, nesta ordem. O **relógio da maré** do navegador não existia no app (`proj/mare.gd`): o tempo no alto, a barra e os avisos ("Falta 1 minuto", "Ilha X. A maré cobre tudo em..."). Junto: os avisos grandes passam na frente da faixa do tutorial; o botão Auto aparecia atrás da barra de itens em tela 16:9; os nomes das ilhas são os do navegador; em pé, nome comprido não fica sob o botão de atualizações. **Diferente do navegador, de propósito:** ao sair da caverna a câmera fica na frente da pessoa (lá ela entra na pedra da boca). Visto aqui no computador, deitado e em pé (descer, andar, baú livre e trancado, mapinha, subir); **não visto em celular**, nem com mais de uma pessoa, nem lutando com o Guardião.

**Muralha dos outros e botão Organizar (30/12, chat B).** Faltavam no app duas coisas do navegador. 1) Bater na muralha de outra pessoa (`mwb`): `alvo_muro` e `bate_muro` em `proj/coleta.gd`; quem decide se vale é o servidor. 2) Botão **Organizar** no alto do baú, com dois baús ou mais (`og` 1, 2 e 3), em `proj/mochila.gd`; a dica do baú agora cabe em tela baixa. Testado no servidor local, deitado e em pé. Não visto em celular nem contra um jogador de verdade.

**Bordas lisas com 2x (30/12, chat B).** Exame do dono na 0.40.0 (Adreno 825, Ultra, celular quente, processador em 1,2 de 3,2 GHz): 43 fps; as bordas lisas tomam 7 ms e o capim, plantas e árvores outros 7. O dono aprovou pôr a opção **2x** em Gráfico, Bordas lisas (Desligado, 2x, 4x; o padrão continua 4x), para ele comparar no celular: `cfg.aaq` e `main.msaa()`. Falta o número dele com 2x.

**Plantas trocam de modelo sem salto (30/12, chat B).** O dono viu as coisas trocarem de visual de repente, mesmo em celular forte. Na Alta e na Ultra, `proj/troca.gd` mistura os dois modelos por 0,45 s (cada um fica com uma parte dos pontos: `TROCA_CORTE`, em `sh/comum.gdshaderinc`) em árvores, coqueiros, pedras, coisas de pegar, arbustos e flores. Fora desse instante o material é o mesmo de antes. Só `arv_3`, `pedra_2`, `moita_2` e `baixa_2` sabem cortar: material novo de planta precisa de `TROCA_CORTE` no `fragment` e entrar em `Troca.FEITOS`. Muralha, casas e ilhas vizinhas continuam trocando de uma vez. Testado aqui na Ultra; não visto em celular.

**Não desenhar o que está atrás das paredes da casa (30/12, chat B).** O dono pediu. `proj/tapa.gd`: folhas de occlusion culling feitas das peças da casa (paredes, sem os vãos; pisos de cima; o telhado simples), ligadas só a menos de 80 m de uma casa (`casas.quadro`), e desligadas nos blocos que ficam pontilhados. As folhas têm de encostar umas nas outras: com 4 cm de folga o ganho caía quase todo. Medido aqui na Ultra, com fotos iguais com e sem: olhando pela casa de fora, até 53% menos desenhos; dentro dela, 6%; de outros lados, nada. Muralha ficou de fora (4 desenhos em 490). **O tempo no celular não foi medido**: o Exame completo ganhou a linha "Esconder atrás das paredes"; se ali não poupar nada, desligar. **0.45.0: desligado.** No Adreno 825 do dono, na ilha dele (0.44.0): 300 desenhos viraram 299 e o tempo deu -1,30 ms (dentro do erro do exame, ou custo da conta). O jogo não liga mais; o exame liga só para medir. Religar só se um exame de outro ponto mostrar ganho (`casas.com_tapa`).

**De onde vêm os triângulos (30/12, chat B).** O dono se ofereceu para medir no celular. `proj/conta.gd`: no fim do Exame completo, esconde um tipo de coisa de cada vez (por `layers`, para não mexer na poda nem na troca suave) e diz quantos triângulos cada tipo põe na tela, sombra junto, com a distância da câmera e se está em pé ou deitado. A tela pisca nesse instante. Visto só aqui (mato 276 mil de 638 mil, dentro de casa). **Não visto no celular.**

**Portão da muralha novo (30/12, chat B).** O dono achava a porta feia e pequena, abrindo dentro do muro. Publicado na `main` (autorizado por ele) e no app: torres com telhado, arco, telhado de duas águas, folhas em arco que ficam 31 cm para dentro (`MURO.dob`) e abrem 87°. A passagem agora depende do trecho: `MURO.vao(L)` em `mundo.js` (1,15 a 1,7 m) e `Obras.vao(L)` no app; quem muda um muda o outro. Na `main` foi junto o Auto do navegador, que corria contra a muralha (`muroNoMeio`). Visto no navegador (Leve e Média) e no app (Ultra, muralha de pedra); **não visto em celular**. O `ferramentas/js.sh` precisa do `tira.js` junto dos `node_modules`: rode com uma cópia de `motor/tira.js` em `/home/claude/motor`.

**Equipamento quebra no zero e cai na morte (30/12, chat B)**: qualquer raridade que chega a 1 quebra de vez (os que já estavam quebrados na mochila continuam, para consertar). Ao morrer, cada equipamento que gasta tem 50% (`CAI`, em `servidor/equipo.js`, `caiEq`) de ir para a mochila no chão; o que fica não gasta. `SO_DONO` (`servidor/mar.js`): no 1º minuto só o dono pega. Cada golpe gasta uma peça só. O `'mo'` leva `cai:[[k,r]]`. Se a pessoa sai do jogo e não volta, só cai o material, como antes. Visto no navegador (morrer, pegar de volta) e no app (tela da morte), não em celular. Falta das armaduras: bônus sorteado, registro de como cada item raro saiu, conjuntos e cobre/diamante.

**Bônus nos itens e registro dos raros (30/12, chat B)**: ao criar, achar em caixa ou forjar, o item sorteia `bn = [tipo, nível]` (70% sem, 23% Boa, 6% Ótima, 1% Perfeita; arma especial e forjada vêm no mínimo Boa). Contas e tabela em `public/mundo.js` (`BONUS`, `sorteiaBonus`), copiadas em `proj/coleta.gd` (`BN_V`, `bn_v`, `bn_t`): mudou um, mude o outro. Vale o que está equipado (`c.feitos.bn`, por família, feito em `sinc`). Tetos: defesa 70%, corrida 25%. No app o `bn` é o 9º campo do item. `servidor/raros.js` grava em `raros.log` (pasta de dados) como cada item raro saiu; o dono vê em /admin, aba Raros (só no navegador). Não posto em novidades. Não visto em celular.

**Auto com janela aberta e conjuntos (30/12, chat B)**: o Auto segue com a mochila, o mapa, o menu, amigos, missões e Criar (fora de casa) abertos; para no baú, bancada, forja, loja e recado (`segue`, em `proj/auto.gd`; `roboSegue` e `comoJogo`, em `public/jogo.js`). Com janela aberta ele não abre caixa nem mochila caída. Conjunto = cinco peças do mesmo material (`conjunto`, em `mundo.js` e `proj/coleta.gd`): couro corre +5%, ferro +20 de vida, obsidiana aguenta a lava 5 s (`aguentaLava`, em `servidor/mar.js`). Não visto em celular.

**Árvore que não volta e calor (30/12, chat B)**: na ilha de alguém, árvore cortada não nasce de novo (`voltaDe` e `NUNCA`, em `mundo.js`), a plantada sai do lugar 8 s depois de cair (`il.tocos`, em `servidor/mar.js`), e cada uma tem 25% de chance de deixar uma muda (`MUDA_C`). Pedra e arbusto de casa: 2 h. Ilhas do tesouro iguais. Calor: `calorEm` (`mundo.js` e `proj/clima.gd`, a mesma conta), só de dia e sem chuva, uns 8 min por dia do jogo; sede até 2,5 vezes (`sedeX`: menos na sombra, nada na água) e uso das coisas às vezes vale por dois (`GASTA_CAL`). A luz fica amarelada (`cal`, em `proj/dia.gd`). O servidor manda a sede; o app só mostra. Não visto em celular.

**Animais com fome, sede e vida, e grama que acaba (30/12, chat B)**: regras e simulação em `servidor/pasto.js` (o começo do arquivo explica; números em `PASTO`, em `mundo.js`). Conta com o dono fora do jogo (`alcanca`, quando a ilha volta ao mar). Mensagem `pst` (e `pst` dentro do `det`): quadrados de 3 m com pouca grama e as poças. No app: `proj/pasto.gd` (mancha de terra, poças e as frases do painel), o mato some em `casas.gd` (`corta`), e o painel do animal tocado é desenhado em `turma.gd` (`BIC`, `_animal`). O 18º número da linha do animal (`gd`) leva fome, sede e vida juntos (`estadoG`; no app, `Pasto.estado`). O tanque de chuva é bebedouro e irrigador (`beb`). Visto no computador, não em celular.

**Árvore plantada, balde e tanque manual (30/12, chat B)**: árvore plantada cresce só com água (`o.h`), sol e solo bom (`cresceArv`, em `servidor/pasto.js`); `o.fa` diz o que falta. O tanque de chuva não rega mais sozinho: `tq` enche um balde (`j.bal`), `bj` joga (`jogaBalde`): perto do cocho enche a água, senão molha grama, horta e árvores em volta. O cantil só serve para beber (`rg` e `rw` respondem "Agora é com o balde"). No app: `Pasto.balde`, a malha do balde na mão e as ações em `coleta.gd`. Os outros jogadores ainda não veem o balde na mão de quem leva. Visto no computador (navegador), não em celular.

**Baús por nível (30/12, chat B)**: cada baú tem 20 quadrados por nível (1 a 5), 20 de cada item por quadrado, e cada equipamento ocupa um. `c.bl` guarda o nível de cada um e `c.blg` o dos baús guardados na mochila (`servidor/baus.js`); custos em `BAU_NV` (`mundo.js`, copiado em `proj/mochila.gd`: mudou um, mude o outro). `bnv` sobe o nível. Até 30 por ilha (`BAUS`); só muda de lugar vazio. Baú antigo com mais do que cabe não perde nada, só não entra mais. Visto no computador, não em celular.

**Leme do barco de quem mora junto (30/12, chat B)**: eram dois erros. No servidor, a ação `bp` leva `p` (qual morador) e a mensagem era lida como posição; agora só é posição quando `p` é lista (`server.js`). No aplicativo, em `acao()` de `proj/barcos.gd`, `nav.f=func():...;poe_.call(...)` na mesma linha punha o `poe_` DENTRO da função, e o botão nunca aparecia com o dono do barco no jogo. **Regra:** função de uma linha seguida de `;` vai entre parênteses. Visto no computador nos dois casos (dono do barco no jogo e fora); em celular, não.

**Cadeado na mochila e Guardar tudo (30/12, chat B)**: `servidor/cadeado.js` (o começo do arquivo explica). `c.cad` = chaves trancadas (`madeira`, `s:milho`, `e12`), ação `cad`, e o campo `cad` no `eu`. O botão manda `g` com `t: 1`, que leva também ferramentas, cantil, corda, sementes e mudas; sem `t` (Auto e aplicativo antigo) só itens. Na tela: `preso`, `troca_cad`, `tem_guarda` em `proj/mochila.gd` (`trocaCad`, `pintaCad`, `temGuarda` em `jogo.js`); ícone novo `trancado`. **Painel do animal:** o 19º número do animal (`finoG`, em `servidor/pasto.js`) é fome, sede e vida de 1 em 1%; a vida mostrada é a menor entre a do corpo e a da briga. O animal da ilha de alguém que apanhou fica machucado e sara comendo e bebendo. Visto no computador; em celular, não.

**Poças de verdade, menos chuva, 6 horas e balde (30/12, chat B)**: os discos de água saíram. Os animais bebem nas poças que o chão já desenhava com a chuva; `c.so.l` é o nível delas na ilha (`servidor/pasto.js`), vai no `pst` como `l`, e no aplicativo entra no chão por `g_tmp.w` (`poc`, em `proj/clima.gd`; `POCA` em `jogo.js`). Na Leve há uma versão de uma leitura de textura, só quando há poça. **Chuva:** a chance por pedaço de 8 minutos foi de 30% para 12% (`chove`, em `mundo.js`; `CHOVE`, em `clima.gd`: os dois têm que ser iguais). **Fome e sede:** 3 h até zerar e 3 h até morrer; acima de 6 animais, 5% mais rápido cada um (até 2 vezes); árvore plantada, 1 h molhada e 5 h até morrer. **Terra molhada com o balde:** `c.so.m`, desenhada pelas manchas (`main.manchas`). **Balde:** sozinho na mão, e derrama em `pasto.gd` (`_process`). **Erro consertado:** o `pst` ia duas vezes embrulhado e nunca chegava com o jogo aberto. Visto no computador na Leve e na Ultra; em celular, não.

**Fogueira gasta madeira (30/12, chat B)**: `servidor/fogo.js` (o começo do arquivo explica). `c.lh` = madeira de cada fogueira; `M.LENHA` = 6 minutos cada, cabem 20, começa com 10, 5 por toque (ação `le`). Conta pelo relógio, também com todo mundo fora; na chuva sem teto apaga e não gasta. Sem madeira, o que assava e a panela (`forno.js`) param e voltam de onde estavam. O 5º número do `fg` é quantas madeiras restam; no aplicativo, `I.fgo[id].le` e `sem_lenha`, em `proj/obras.gd`. **Gesto de pegar:** sumia quando a pessoa estava correndo (passava de 3 m/s); agora só o corpo de cima se curva. Visto no computador; em celular, não.

**Corda vira item e vários cantis (30/12, chat B)**: `corda` saiu de `EQUIP` e `OBRAS` e entrou em `ITENS` e `FEITIO` (8 fibras, na bancada). Quem tinha a antiga recebeu uma (`contas.js`). Cada animal amarrado gasta uma (`a.cd`, em `servidor/gado.js`), que volta para quem solta (`voltaCorda`); dá para puxar até 4 (`PUXA`), e soltar ou prender vale para todos de uma vez. `feitos.corda` é só um aviso para a página de que há corda. Cantil: quantos quiser, 3 goles cada, e pode cair na morte. **Dois erros meus deste dia, já consertados:** (1) o app 0.56 a 0.58 não mostrava animais (`ef` sem declarar em `Bicho`, de `gado.gd`: a conferência não pega isso, só um teste com bicho perto); (2) as caixas do tesouro não abriam (`trancado` já existia em `caverna.js`: as funções dos arquivos do servidor entram todas na mesma classe `Mar`). **Regra:** antes de publicar o servidor, rodar `node ferramentas/teste/choque.js /home/claude/ilhas-a-deriva/`.

## 5b. Como publicar uma atualização

```
./atualiza.sh 0.4 "O que mudou, em uma frase para o jogador"      # publica no ramo app; os aplicativos baixam ao abrir
./atualiza.sh 0.4 "..." /tmp/pasta                                # só monta na pasta, para testar com at=http://127.0.0.1:PORTA/
```

- Vai para o ramo **`app`** (cópia de trabalho em `/home/claude/app-ramo`), nunca para a `main`. O aplicativo lê `raw.githubusercontent.com/.../app/versao.json`. Se o repositório virar privado, isso para: antes, mudar o endereço (`SITE` em `inicio.gd` e `ATU` em `rede.gd`, o que pede APK novo). O segundo endereço, `/app/` no servidor do jogo, já está no APK, mas ainda não existe lá.
- Depois de publicar, enviar também o ramo `godot`, porque `proj/versao.json` mudou.
- O pacote é assinado com a `chave.keystore`; a parte pública está em `inicio.gd`. **Sem essa chave não há atualização nem APK por cima do antigo.** Em máquina nova, pedir os dois arquivos ao dono antes de tudo; não deixar o `prepara.sh` criar outra.
- Cada pacote leva tudo que mudou desde o APK, então a pessoa pode pular versões.
- **O que pede APK novo:** mudar `project.godot`, `inicio.gd`, `inicio.tscn`, permissões, ícone ou a versão do Godot. Aí: somar 1 em `base` e em `n` no `versao.json`, subir `version/code`, `./exporta.sh so`, mandar o APK ao dono. O `atualiza.sh` avisa quando algo disso mudou.
- Material com valor global novo (`g_*`): pôr no `project.godot` **e** em `proj/g/globais.json`, no formato `{"g_novo":["vec3",0,0,0]}`. Assim funciona sem APK novo.
- Pacote que não chega à tela inicial em duas aberturas é descartado e o jogo volta à versão do APK. Publicar o conserto com número maior.
- **Servidor mudou o protocolo:** o aplicativo procura versão nova e reinicia. Se não houver, lê o número novo em `/jogo.js` do site, guarda em `user://proto` e entra. Isso serve para mudança que não afeta o aplicativo. Se afetar, pôr `"livre": false` no `versao.json` do ramo `app` até sair a atualização.
- Este chat não tem permissão para criar "releases" no GitHub; por isso o ramo.
- Teste do pacote como no celular: `ferramentas/teste/ata.sh NOME SEGUNDOS at=http://127.0.0.1:4000/ serv=127.0.0.1:3000 conta=x toque cel q=0 robo fala ate=16`.

**Bichos, piratas e brigas (0.15.0, 29/12/2026).** Conferido no computador, em servidor local; ainda não visto em celular.

- **Inimigos sem corpo de gente** (caranguejos, lobos, alfa, urso, cobra, polvo, colosso e os monstros novos): `feras.gd`. O movimento, os golpes, a queda, os tiros e o abraço do polvo **são o código do navegador sem reescrever**: `ferramentas/js.sh` tira tudo para `js/feras_.js` e `js/monstros_.js`, e `js/feras.js` é a ponte, em um motor à parte (`Poses` com `arq="feras"`), que só liga quando há inimigo perto. A cada ~15 ms entra o que o servidor mandou e a altura do chão embaixo de cada um; voltam matrizes dos ossos, lugar de cada corpo, tiros no ar e eventos (partícula, som, anel de impacto, aviso). As malhas saem do mesmo `app_bicho`, com `mo:1`.
- **Piratas e fantasmas:** `piratas.gd`, com o corpo das pessoas (`Pessoa.veste_pi`; malhas `g/gente/p*.res`, cores `g/piratas.json`, armas `facao` e `cutelo`: `bash ferramentas/piratas.sh` refaz). Lutas `lutaP0..2` e quedas `queda0, 1, 2d, 2e` em `pose.json` (`pose5.js`). O chapéu, a pistola e o saco do roubo vêm de `app_item` (`pi:0..2`). A balsa e o navio deles são barcos comuns (`Barcos.Barco`), dentro de `br.todos()`. As jangadas soltas (`sj`) também ficam ali.
- **Efeitos:** `luta.gd` tem o risco da lâmina, o anel de impacto e o círculo vermelho no chão. Barra de vida e triângulo de aviso: `interface.briga`. Quadro dos piratas: `interface._pir`.
- `main.machuca` cuida do golpe levado (tremor, empurrão, som). `solidos()` é o que era o miolo de `anda()`.
- **Teste:** `NODE_OPTIONS="-r ferramentas/teste/bichos_servidor.js"` no servidor local faz nascer qualquer bicho (arquivo `/tmp/pedido.json`); ensaios `feras`, `piratas` e `polvo`. `POLVO=4`, `CORSARIO`, `PIRATAS` e `EVK` são do próprio servidor.
- **Falta:** arrombar o baú da balsa, a parede caindo em pedaços (só solta lascas), o corpo de quem cai em combate e o socorro do grupo (`tb`), o golpe nas costas e o botão Furtivo, armas de chefe com modelo e brilho próprios, pirata em terra firme não foi visto de perto (no teste eles foram embora).

**Arco, pesca e cardumes (0.16.0, 29/12/2026).** Conferido no computador, em servidor local; ainda não visto em celular.
- `coleta.gd esp`: `"arco"`, `"vara"` ou `""`. É o que está na mão por cima da arma escolhida (`MAO`), como `ARMA` e `VARA` no navegador; não fica guardado. O botão de atacar é desenhado por `interface.gd pinta_bate()` com o desenho e o nome do que está na mão (Atirar, Pescar, Recolher, Puxar!, Arar, Cavar, Atacar); só o soco usa a figura pronta.
- `arco.gd` (`main.arq`): toque rápido (`perto_` escolhe o alvo e pede `ar`; sem alvo, `at` com `ra:1`), mira de quem segura 0,17 s (`mira`, `olho_`: a câmera vai para o olho, `near` .09, a cabeça some), pontos, anel e cruz em 2D por cima de tudo (`pinta`, chamado por `interface.gd _pinta_nomes`), flechas no ar (`fl`, `fh`). Pular desiste. No computador o rato fica preso enquanto mira.
- Corpo: o gesto `arco` leva em cada quadro a corda, as pontas e a flecha encaixada (`cd` em `g/pose.json`, de `ferramentas/gd/pose6.js`); `pessoa.gd corda()` e `aljava()` (malha `g/fer/aljava_*`, no osso 22, que troca de lugar com o rolo, 23). Com o arco na mão o escudo não aparece.
- `pesca.gd` (`main.psc`): vara, linha, boia e o peixe na mão, minha e dos outros (`ps`, `pz`, `pp`). Gestos `pesca` e `fisga`. A vara entorta na placa: material `pesca_0..2` = o das casas com `#define PESCA` (`casa.gdshaderinc` e `casa2.gdshaderinc`), valor por instância `dob`.
- `peixes.gd` (`main.px`): os cardumes (`px`), com a mesma conta de `Mundo.peixeNo`; uma chamada de desenho por espécie, a cauda batida na placa pelo mesmo material (`INSTANCE_CUSTOM`). O que a câmera não vê não é calculado. Pegar com a mão pelo botão de ação.
- O fio da vara e o risco da flecha usam o material `voo_*`, tipo 3 em `voo.gdshaderinc`. `Pesca.aquece` prepara tudo na tela de carregar.
- Modelos novos em `js/app.js app_item`: `vara:0`, `vara:1` (boia), `flecha`, `card:robalo` (peixe do cardume).
- Testes: `ferramentas/teste/ensaios/{arc1,pes1,pei1,tq1,programas_arco,arqueiro}.gd` e `ferramentas/teste/arqueiro.js` (outro jogador que atira e pesca). Servidor com `PESCA=2` morde em 2 segundos.
- **Falta:** atirar em pessoa escolhida com um toque (a seleção de pessoa vem com amigos e perfil), a flecha em muralha com pedaços caindo.

**Barcos: canhão, estrago e naufrágio; tubarão desenhado; janela "Seu barco" (0.17.0, 30/12/2026).** Conferido no computador, em servidor local; ainda não visto em celular.
- `canhao.gd` (`main.cn`): "Canhão" no botão de ação perto de cada um (no convés e no porão), a pessoa presa atrás dele, mira arrastando a tela (anel e pontos em 2D, laranja enquanto recarrega), "Atirar" no botão de atacar, sai andando ou pulando. Manda `ca`; `ct` (alguém atirou) e `cp` (navio pirata) giram o cano, dão o coice (`recua`) e o clarão com fumaça (`disparo`). A bala no ar é das de `feras.gd` (`pj`). No porão a câmera fica do lado de fora do casco (`main.gd camera`).
- O clarão é uma instância só por língua de fogo: `sh/tiro.gdshader` (`mTic`), com o rumo, o tamanho e o tipo nas colunas da matriz. O corpo de quem atira: gesto `art` (`ferramentas/gd/pose7.js`), que leva também `mv`, quanto o corpo sai do lugar.
- `naufragio.gd` (`main.nf`): `fere` troca as malhas de perto do meu barco (e do que eu estiver conduzindo) pelas machucadas, em três estágios (70%, 45% e 22% da vida); `afunda` parte o barco (navio em dois, jangada em seis) e solta tábuas e barris boiando. Enquanto os pedaços não chegam do motor, ele desce inteiro; o meu já fica pedido abaixo de 45%. O aviso de que afundou espera 4,2 s, para não tapar a cena.
- Os modelos saem de `js/app.js app_fere` (`fe`, `af`, `de`), função à parte de propósito: mexer em `app_barco` faria todo aparelho refazer todos os barcos guardados.
- Tubarão: o corpo é `app_bicho` com `k:90` (`moldeTuP`), animado por `js/feras.js` com os outros bichos; a mordida sacode quem nada (`sa`).
- "Seu barco" (Evoluir, na ponta do píer): tela `nau` de `js/regras.js`, desenhada por `oficio.gd` com `sg` (abas em segmento), `dg` (degraus do nível) e cartões de largura inteira (`la`).
- Testes: `ferramentas/teste/ensaios/{can1,fer2,art2,programas_canhao,tub1,nau1}.gd` e `ferramentas/teste/artilheiro.js` (outro jogador que atira do navio dele).
- **Falta:** o naufrágio visto num celular de verdade e o tempo que ele leva para partir em aparelho fraco.

**Navio Mercante, loja e Mestre Bigorna (0.18.0, 30/12/2026).** Conferido no computador, em servidor local; ainda não visto em celular.
- `mercante.gd` (`main.nm`): as fases do servidor (`nv`: 1 chegando, 2 ancorado, 3 indo embora), os avisos, a área segura, o piso (`Mercante.piso`, usado por `Mundo.chao`), o que é duro (`anda`), o empurrão em quem está no caminho (`empurra`, `casco_em`), a tripulação (`povo`) e os nomes. Medidas, trajetos e falas vêm de `g/navio.json`, feito por `js.sh`.
- Modelo: `js/app.js app_mercante`. Média e Alta vêm em cinco fatias da popa à proa, para a placa pular o que está atrás da câmera; longe (85 ou 120 m) aparece a da Leve, que também faz a sombra. Os panos têm `aOs` 9 e mais o balanço (`batJ` em `casa.gdshaderinc` e `casa2.gdshaderinc`) e vêm com as duas faces, porque o material só desenha a da frente.
- `public/navio.js` entra em `js/horta.js` como `var`, e não `window.`: assim só `app_mercante` depende dele, e o que os aparelhos já guardaram continua valendo (conferir com `marcas.js`).
- Tripulação: `Pessoa.veste_tr`. Os arquivos `g/gente/t*.res` trazem só o que o traje muda no corpo de sempre (peças a mais, e em `tira` os triângulos que saem); quem faz é `ferramentas/tripulacao.sh`. Se o corpo mudar na `main`, refazer.
- Janelas: em `js/regras.js`, `telaLoja` (cartões em linha, `li`) e a bigorna a bordo (`temBig()==2`): consertar por moedas, aprimorar com Lágrima e Amuleto, armas especiais. A resposta de aprimorar espera três marteladas (`melP`).
- Gestos novos: `aceno`, `acenoE` (com algo na mão) e `festa` (`ferramentas/gd/pose8.js`); `festa` ainda não é usado.
- A onda do mar aberto só some perto do meio do mapa quando o navio está lá (`Mundo.calmo`, `uMa.w`). Antes era sempre calmo.
- A ferramenta na mão de quem está longe usa o material do corpo: o material próprio fazia a placa preparar seis programas no meio do jogo.
- Testes: servidor com `NAVIO=3 NAVIO_FICA=900` (chega em 3 s); ensaios `mer1`, `mer2`, `programas_mercante`.

## 6. Como fazer sem reescrever o que não precisa

**Servidor: não muda.** O aplicativo é só mais um cliente. Conecta em `wss://<endereço>/ws` e troca mensagens em JSON.

- A primeira mensagem é `{a:'oi', v:PROTOCOLO, ...}`; ver `conecta()` em `public/jogo.js` e `oi()` em `server.js`. O protocolo hoje é 74. Se o número não bater, o servidor manda `{t:'versao'}` e fecha: ver o item 5b.
- O servidor devolve `{t:'conta', c:...}`. Esse código abre a ilha da pessoa: guardar em `user://` e nunca mostrar na tela nem em registro.
- A posição vai em `{p:[...]}`; o formato está em `posicao()`, no `server.js`. O servidor confere velocidade, água e parede, e manda `{t:'tp'}` quando não aceita.
- Limite de 35 mensagens por segundo e 4 KB por mensagem. Se mandar o cabeçalho Origin, ele tem que ser o do próprio servidor; sem Origin também passa.
- Os outros jogadores são desenhados com atraso de 190 ms, para o movimento ficar liso.
- Testar primeiro em servidor local: `PORT=3000 STATE_DIRECTORY=/tmp/x GOOGLE_ID= node server.js`. No servidor de verdade, usar um personagem de teste, não a conta do dono.

**`public/mundo.js` é o coração.** Servidor e página usam as mesmas contas: altura do chão, ilhas, colisão, casa, barcos, listas de itens. Passar para GDScript primeiro. As listas (itens, obras, bichos, missões) devem sair do Node para um JSON, sem copiar à mão. As contas têm que dar o mesmo número: escrever um conferidor que sorteia pontos e compara Node com Godot. Diferença pequena aqui vira jogador puxado de volta ou preso na parede.

**Modelos: exportar, não refazer.** O jogo monta tudo por código. As ferramentas rodam o jogo original e tiram a malha pronta, nas três qualidades:

1. `node ferramentas/orig/orig2.js PORTA QUALIDADE LARGURA ALTURA ESCALA CELULAR(0/1) PORTA_DE_CONTROLE` abre o jogo original.
2. `C=PORTA_DE_CONTROLE /tmp/gd/e.sh ev` executa código **dentro** do `jogo.js`: dá para chamar as próprias funções que montam casa, navio, bicho e roupa e tirar a geometria. `/tmp/gd/e.sh pg` controla a página; `/tmp/gd/e.sh shot arquivo.png` tira foto; `/tmp/gd/e.sh fim` fecha.
3. Para refazer tudo que a parte 1 usa: `tira3.sh` (todas as ilhas) → `conv3.py` → `monta3.gd`; `gente.js` (corpos) → `monta_gente.gd`; `jang.js` → `monta_jang.gd`; `sh_mar_q.py` (água); `monta_mat.gd` (céu). `pose.js` tira os movimentos.
4. Rodar um `monta*.gd`: `cd proj && ../godot --headless --path . --script monta3.gd`.
5. O número de cada ilha é o do servidor (`m`); de 100 em diante são as ilhas onde mora mais gente (`100+m*4+g`).

O mesmo caminho serve para fazer uma **biblioteca de modelos**: cada peça de casa, nível de barco, bicho, móvel, item e roupa, por qualidade, com nome fixo.

**Tela do jogo: refazer com botões de verdade.** A 0.2 usa fotos da tela. Para o jogo completo, os textos e números mudam o tempo todo, então cada painel tem que ser montado no Godot. `painel.gd` já tem o estilo certo (cores, cantos, chaves, abas) e serve de base.

**Entrada com Google (feita, ver item 5).** O Google não aceita login dentro de aplicativo que imita navegador. O caminho é abrir o navegador do celular em uma página do nosso servidor, a pessoa entra lá, e o aplicativo recebe a conta do servidor por um código de uma vez só. Isso pede uma rota nova no servidor, então é a única parte que mexe na `main`: combinar com o dono antes de publicar.

## 7. O que já foi descoberto sobre o Godot (não perder tempo de novo)

- Motor de desenho: Compatibility. É o que roda em celular fraco e no EXE.
- **Cores:** nesse motor, `ALBEDO` e `EMISSION` são tratados como sRGB, e textura com `source_color` não é convertida. Os materiais deixam `ALBEDO` branco e fazem a conta toda da cor (luz, sombra, ACES e neblina do three.js) dentro de `light()`, na função `fecha()` de `comum.gdshaderinc`. Assim a cor sai igual à do navegador.
- A sombra só entra nos dois lados da folha se o material `sombra` escrever `VERTEX`.
- O mar e quem nada usam o mesmo relógio (`g_t`), nunca `TIME`.
- A ordem dos pontos dos triângulos é invertida em relação ao three.js.
- **Travadas ao girar a câmera** vinham de material preparado na hora em que aparecia. A solução está em `vai()`: atrás da tela de carregamento, desenha tudo uma vez, olhando para oito lados. **Todo modelo novo tem que passar por ali**, inclusive o que só aparece depois (bicho, pirata, efeito).
- O reflexo da Alta é uma segunda câmera, espelhada, em metade da resolução, com um sol próprio sem sombra. No celular ela é refeita um quadro sim, outro não, como no jogo.
- O capim usa `visible_instance_count` para ter menos no celular; as distâncias de troca de modelo estão em `lod()` e copiam as de `enquadra()`.
- Esse motor não tem "alpha to coverage": a borda das folhas na Alta fica um pouco mais serrilhada que no navegador.
- Função anônima do GDScript copia variável local; para somar dentro dela, usar variável do objeto.
- Funcionar no computador não garante o celular: conferir também com `--rendering-driver opengl3_es`.
- A permissão de internet do Android já está ligada em `proj/export_presets.cfg`. A cada APK, aumentar `version/code` (o da 0.4.0 é 5).
- **A luz é uma lista de valores globais** (`g_sol`, `g_hor`, `g_luz`...), postos por `dia.gd` 8 vezes por segundo. Material novo usa `fecha()` e já acompanha a hora.
- O mar da pessoa pode ser outro: com muita gente, o servidor abre mares novos. Dois robôs podem não se ver por isso.
- Ilhas iguais usam a mesma cena e a mesma lista de plantas. Antes de esconder uma planta, `mostra()` separa a lista daquela ilha.
- Som em MP3, tirado de `public/sons.pac`.

## 8. Metas de desempenho

Rodar o teste de FPS do menu no fim de cada parte e comparar com a tabela do item 1.

- Celular do dono: Média sem sair de 120; Alta com pior 1% acima de 60.
- Celular fraco (tipo Mali-G52): Média perto de 60. Se ficar em 40, como no navegador, avisar o dono, porque aí o porte perde o motivo.
- Nenhuma travada depois da tela de carregamento.

## 9. Cuidado com dois chats

- Desde 30/12/2026 dois chats trabalham neste ramo, com o combinado do `OUTRO-CHAT.md`: juntar (`git merge origin/godot`) antes de publicar, e a trava do `atualiza.sh` não deixa esquecer.
- A `main` continua recebendo atualizações do jogo do navegador. A cada parte do porte, ver o que mudou lá desde a versão anotada no topo do `MAPA.md` (conferido até `92024b2`, 29/12/2026, que transforma os móveis em itens da mochila (`m_` + a chave, `servidor/moveis.js`), deixa o móvel perto da pessoa ao mudar de lugar e permite roubar animais: nada disso mexe no que o aplicativo já tem, mas entra nas partes 3 e 4, e então é preciso rodar o `ferramentas/js.sh` de novo. Até `9b18dad`: nada que mude a parte 1; mudaram as regras de chão e parede da casa em `mundo.js`, que entram na parte 4) e trazer para o Godot.
- No fim de cada parte, atualizar o item 5 destas notas, com data. Se o chat acabar, o próximo continua daqui.
