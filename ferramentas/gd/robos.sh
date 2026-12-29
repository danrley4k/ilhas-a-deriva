#!/bin/bash
# robos.sh PORTA QUANTOS SEG: robôs que andam na ilha 0
export no_proxy=127.0.0.1,localhost;cd /home/claude/godot/proj
for i in $(seq 1 $2);do rm -f ~/.local/share/godot/app_userdata/*/contarb$i.json;(timeout $(( $3+40 )) ../godot --headless --path . --max-fps 30 -- serv=127.0.0.1:$1 entra robo fala conta=rb$i nome=R$((RANDOM%900+100))x$i fem=$((i%2)) vi=$((i%8)),$(((i*3)%8)),$(( (i*37)%128 )),$(((i*5)%8)),$(((i+2)%8)),$(((i*2)%8)) ir=$((630+i*5)),$((20+i%3*6)) q=0 ate=$3 > /tmp/rb$i.txt 2>&1 &);sleep .6;done
