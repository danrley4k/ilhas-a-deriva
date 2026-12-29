#!/bin/bash
# provach.sh NOME LARGxALT args
cd /home/claude/godot/proj;cp main.gd /tmp/m_ok.gd;python3 /tmp/provach.py;n=$1;r=$2;shift 2;rm -f ~/.local/share/godot/app_userdata/Ilhas*/mudos.json
(sleep 13;node /tmp/fala.js 3300 ${RB:-Marina} 641.5 32 "oi! tem alguém aí?|l" "Vendo peixe e madeira no meu píer, passem lá quando quiserem hoje de noite|g" "bora fazer uma casa grande juntos? eu tenho muita pedra|l" > /tmp/fala.txt 2>&1)&
timeout 90 xvfb-run -a -s "-screen 0 ${r}x24" ../godot --path . --rendering-driver opengl3 --resolution $r --audio-driver Dummy --windowed -- serv=127.0.0.1:3300 conta=chat1 entra q=1 hora=.3 provach=$n "$@" 2>&1 | grep -v "^Godot\|^$\|OpenGL\|V-Sync\|gl_man" | head -40 | cut -c1-300
cp /tmp/m_ok.gd main.gd;head -5 /tmp/fala.txt
