#!/bin/bash
# f.sh SAIDA LARGxALT args...   foto do teste em Godot
o=$1;r=$2;shift 2;cd /home/claude/godot/proj;timeout ${TM:-150} xvfb-run -a -s "-screen 0 ${r}x24" ../godot --path . --rendering-driver opengl3 --resolution $r --audio-driver Dummy ${FPS---fixed-fps 60} --windowed -- foto=$o "$@" 2>&1 | grep -v "^Godot\|^$\|^OpenGL\|V-Sync\|gl_manager\|ObjectDB\|core/object" | head -${LN:-25} | cut -c1-400
