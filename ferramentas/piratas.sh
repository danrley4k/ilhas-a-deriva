#!/bin/bash
# refaz os corpos dos piratas (proj/g/gente/p*.res e g/piratas.json). Só é preciso se a main mudar o corpo deles
GD=$(cd "$(dirname "$0")/.."&&pwd);J=${JOGO_DIR:-/home/claude/ilhas-a-deriva};cd ${MOTOR:-/home/claude/motor}
NAO=V,S,cam,document,R,window FORA=T,QL,Mundo,R JOGO=$J/public/jogo.js node tira.js /tmp/piratas_t.js moldePP PIC OSSO NO iO FER_ ARC_ tudo && NODE_PATH=$PWD/node_modules node $GD/ferramentas/piratas.js /tmp/piratas_t.js && cd $GD/proj && ../godot --headless --path . --script ../ferramentas/piratas.gd 2>&1 | grep -i error
ls -la $GD/proj/g/gente/p* | awk '{print $5,$9}'
