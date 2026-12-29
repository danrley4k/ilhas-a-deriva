#!/bin/bash
# dedos.sh LARGxALT args...: teste automático de toques, em um servidor local novo
export no_proxy=127.0.0.1,localhost;kill $(cat /tmp/serv3000.pid) 2>/dev/null;sleep 1;/tmp/serv.sh 3000;sleep 1.5;rm -f ~/.local/share/godot/app_userdata/*/contadd.json
r=$1;shift;cd /home/claude/godot/proj;timeout ${TM:-280} xvfb-run -a -s "-screen 0 ${r}x24" ../godot --path . --rendering-driver opengl3 --resolution $r --audio-driver Dummy --windowed -- dedos toque cel seg=3 conta=dd serv=127.0.0.1:3000 "$@" 2>&1 | grep -v "^Godot\|^$\|^OpenGL\|V-Sync\|gl_manager\|ObjectDB\|core/object" | head -60 | cut -c1-300
