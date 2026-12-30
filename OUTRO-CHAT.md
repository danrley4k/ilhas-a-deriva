# Dois chats no mesmo jogo: quem faz o quê e como juntar

Escrito em 30/12/2026, a pedido do dono: "Quero que o outro chat faça as outras 2 partes" e "Ele pode publicar também".

## Quem faz o quê

| Chat | Parte |
|---|---|
| **A** (o que já vinha fazendo o porte) | ~~**Gente:** amigos, grupo, perfil, ranking, morar junto, escolher uma pessoa com um toque~~ (publicado na 0.20.0, 30/12). Agora cuida dos erros que o dono achar nas partes de 0.1 a 0.20 |
| **B** (o chat novo) | **Clima** e, depois, **O que sobrou** (listas abaixo) |

Publicar uma atualização a cada pedaço pronto. Não precisa esperar a parte inteira.

## O chat B, para começar

1. Ler o `LEIA-PRIMEIRO.md` inteiro (combinados, onde está cada coisa, itens 5, 5b, 6 e 7). Os combinados do item 2 valem para os dois.
2. Montar a máquina: item 4 do `LEIA-PRIMEIRO.md`. O dono vai anexar o `chaves-ilhas.zip`, com `chave.keystore` e `chave-senha`: abrir e pôr os dois em `/home/claude/godot/` **antes** do `prepara.sh`. Nunca enviar os dois ao GitHub, mostrar a senha nem copiá-la para o chat.
3. `git clone https://github.com/danrley4k/ilhas-a-deriva /home/claude/ilhas-a-deriva` (a `main`, só para ler: é o jogo do navegador e o servidor de teste) e `npm install` lá dentro, se o `server.js` pedir.
4. `bash ferramentas/teste/mesa/instala.sh` põe a mesa de testes em `/tmp`. Conferir com:

```
export NODE_OPTIONS="-r /tmp/hookb.js" NV=5; bash /tmp/hv.sh                    # servidor local na porta 3700, conta de teste "Mesa"
R=1280x720 ESP=70 bash /tmp/roda.sh ola ola q=2 fps=0                           # roda /tmp/ens/ola.gd; a foto sai em /home/claude/fotos/ola_1.png
/tmp/ck.sh main interface                                                       # confere os scripts; sem resposta = certo
bash /tmp/cap.sh 3 nome roteiro                                                 # programas da placa: "ao todo N antes N" (hoje 357). Se N crescer depois, algo trava no meio do jogo
```

   Script novo com `class_name` ou material novo: antes do `ck.sh`, `(cd proj; timeout 90 ../godot --headless --path . --import)`.
   Comando de mais de 2 minutos: rodar solto (`setsid ... &`) e esperar com `sleep`.

## Juntar e publicar (vale para os dois)

O pacote leva o jogo inteiro. Quem publica sem ter juntado o trabalho do outro apaga o que ele fez.

```
git add -A proj ferramentas; git commit -m "..."          # guarda o que é seu
git fetch origin; git merge origin/godot                  # junta o que o outro enviou
/tmp/ck.sh; um teste rápido no jogo
./atualiza.sh 0.21.0 "Frase curta do que mudou, para o jogador"
```

- O `atualiza.sh` tem uma trava: não publica se faltar juntar algo, se o número no ar for outro ou se a chave não for a do dono. **Não contornar a trava.** Ele também envia o ramo `godot` no fim.
- Trabalho grande no meio do caminho: enviar mesmo sem publicar (`git push origin HEAD:godot`), mas só se o jogo abre. Quanto menor cada envio, menos conflito.
- Nunca `push --force`. Nunca mexer na `main` nem publicar nela.
- O nome da versão é o próximo livre: ver `proj/versao.json` depois de juntar.
- Conflito em `proj/versao.json`, `proj/g/novas.json` e `proj/g/marcas.json`: ficar com o de `origin/godot`. Em `proj/js/*_.js`: rodar `bash ferramentas/js.sh` de novo.
- Para não bater: arquivo novo para coisa nova (`clima.gd`, `socorro.gd`, `tutorial.gd`...). Em `main.gd` e `interface.gd`, pôr as chamadas em linhas próprias, sem reescrever as linhas compridas. O chat A mexe em `conversa.gd`, `js/regras.js`, `oficio.gd` e no `mapa.gd`: se o B precisar desses, mudar o mínimo e enviar logo.
- Cada um põe a sua parte no item 5 do `LEIA-PRIMEIRO.md`, com data e com o que não foi visto em celular.

## Parte 1 do chat B: clima

O que é cada coisa no navegador (`public/jogo.js` da `main` em `92024b2`; confirmar com grep):

- **Chuva, neve e neblina:** perto da linha 6361 (`clima`), com `chuvaEm` (a hora da chuva sai do relógio, igual para todos), `forcaTp`; `molhado` (6422): roupa, chão e folhas molhados.
- **Tempestade no mar aberto:** 9711 em diante (`chegaTmp`, `tempesta`, `pintaTmp`), mensagens `tm`, `on` (onda que joga o barco) e `rz` (raio), e `servidor/tempestade.js`. Barco enchendo, caixas boiando, relâmpago e trovão. `Mundo.ond` e `VAG`/`TEM` são a altura da onda na tempestade: o mar, os barcos e quem nada têm que usar a mesma conta.
- **A pessoa sente o clima:** 9732 (encolhe, protege o rosto, olha o raio) e borrifo da crista: 10742.
- **Neblina das ilhas de evento** (2743 a 3100): neblina do Navio Fantasma, brilho e brasas do meteoro, luz da boca do Abismo.
- **A queda do meteoro:** `meteoro(dt)`, 9379. O aviso e o som já saem em `mapa.gd evento()`; falta a bola de fogo, a fumaça e o clarão.
- Sons: conferir em `proj/sons.gd` os que ainda faltam; `ferramentas/sons.js` tira do `sons.pac`.

## Parte 2 do chat B: o que sobrou

- **Caído e socorro:** `tb` (10132 em diante, `chegaTombo`, `socorros`).
- **Arrombar baú:** `arr` (`poeArromba`, 8230) e o botão nos baús dos outros e na balsa pirata.
- **Andar furtivo:** `fu` e `fc` (`agacha`, 9044), botão, golpe nas costas.
- **Tutorial:** `tu` (8781 em diante; os passos estão em `mundo.js TUTOR`), a faixa do objetivo (`meta0` em `interface.gd E`) e o que ela aponta.
- **Cavernas:** 8969, `public/caverna.js` e `servidor/caverna.js`.
- **Armas especiais:** modelos e brilho próprios, e a coluna de luz do aprimoramento (`mEfe`, 6288, e `efeitoMel`, 9533).
- **Janela de Atualizações** (`atzH`, 7498), música de perigo, gesto `festa` ao subir de nível, parede caindo em pedaços (`desaba`, 5930), a foto da pessoa em "Equipado", piratas em terra firme vistos de perto.
- **Mergulho:** não existe no navegador e pede mudança no servidor (fôlego contado lá). É a última coisa, e **só depois de combinar com o dono**, porque mexe na `main` e reinicia o jogo de quem está jogando.

## O que o dono pede sempre

- Mensagens curtas, em português simples. Ele testa: conferida rápida, publicar e dizer com sinceridade o que não foi visto em celular. "Não precisa mandar vídeo nem foto, vá publicando e eu vejo."
- Tudo em Leve, Média e Alta, igual ao navegador; a Ultra ganha modelo próprio e fica travada em 60. Alta: 120 no celular bom.
- Desempenho primeiro, sem mudar o visual: "a placa não gastar nada à toa". Material novo tem que passar pela tela de carregar, para não travar na primeira vez que aparece.
- Tem que caber no celular em pé, deitado e no computador.
- As regras ficam no servidor. Coisa do painel do dono não aparece em novidades.
