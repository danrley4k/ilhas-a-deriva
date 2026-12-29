#!/bin/bash
# rota.sh "x,z;x,z..." args
cd /home/claude/godot/proj;cp main.gd /tmp/m_ok.gd;python3 /tmp/andar.py;r=$1;shift
timeout ${TM:-160} xvfb-run -a -s "-screen 0 ${RES:-640x360}x24" ../godot --path . --rendering-driver opengl3 --resolution ${RES:-640x360} --audio-driver Dummy --windowed -- serv=127.0.0.1:${PT:-3100} conta=${CT:-casa1} entra "rota=$r" "$@" 2>&1 | grep -v "^Godot\|^$\|OpenGL\|V-Sync\|gl_man" | head -40 | cut -c1-330
cp /tmp/m_ok.gd main.gd
