#!/bin/bash
# cena.sh ROBOS NOME args...: servidor novo, robôs na ilha 0 e uma foto
export no_proxy=127.0.0.1,localhost;pkill -f "headless --path . --max-fps 30";kill $(cat /tmp/serv3000.pid);sleep 1;VEL=5000 /tmp/serv.sh 3000;sleep 1.5
r=$1;n=$2;shift 2;/tmp/robos.sh 3000 $r 100;sleep $((14+r*2));rm -f ~/.local/share/godot/app_userdata/*/contac.json;T=${T:-1280x720};FPS="" /tmp/gd/f.sh /home/claude/fotos/$n.png $T n=10 serv=127.0.0.1:3000 conta=c entra nome=Vendo ir=640,38 cy=3.14 espera=5 "$@"
