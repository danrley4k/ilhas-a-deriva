#!/bin/bash
# refaz os corpos da tripulação do Navio Mercante (proj/g/gente/t*.res). Só é preciso se a main mudar o corpo ou os trajes deles
GD=$(cd "$(dirname "$0")/.."&&pwd);J=${JOGO_DIR:-/home/claude/ilhas-a-deriva};cd ${MOTOR:-/home/claude/motor}
NAO=V,S,cam,document,R,window FORA=T,QL,Mundo,R JOGO=$J/public/jogo.js node tira.js /tmp/tripul_t.js moldeTP OSSO NO iO FER_ ARC_ tudo && NODE_PATH=$PWD/node_modules node $GD/ferramentas/tripulacao.js /tmp/tripul_t.js $GD/proj/g/navio.json && cd $GD/proj && ../godot --headless --path . --script ../ferramentas/tripulacao.gd 2>&1 | grep -i error
ls -la $GD/proj/g/gente/t* | awk '{s+=$5;print $5,$9} END{print s}'
