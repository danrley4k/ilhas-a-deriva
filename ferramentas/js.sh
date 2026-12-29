#!/bin/bash
# tira do jogo do navegador (ramo main) o código que o motor do aplicativo roda. Rodar de novo quando a main mudar estas partes
GD=$(cd "$(dirname "$0")/.."&&pwd);J=${JOGO_DIR:-/home/claude/ilhas-a-deriva}/public;M=${MOTOR:-/home/claude/motor};cd $M
cp $J/mundo.js $GD/proj/js/mundo.js;(cat $J/three.min.js;echo;echo 'var T=globalThis.THREE;')>$GD/proj/js/three.js
FORA=T,QL,Mundo JOGO=$J/jogo.js node tira.js $GD/proj/js/jogo.js larPassos telhaPassos estacasF sombraCasa folhaG doAndar novoK
