#!/bin/bash
# ata.sh NOME SEG args: roda o pacote do APK (não o código do editor) e tira fotos da janela
export no_proxy=127.0.0.1,localhost;n=$1;s=$2;shift 2;mkdir -p /tmp/pk;cd /tmp/pk
xvfb-run -a -s "-screen 0 540x1140x24" bash -c "timeout $s /home/claude/godot/godot --main-pack ${PK:-/tmp/base.zip} --rendering-driver opengl3 --resolution 540x1140 --position 0,0 --audio-driver Dummy --windowed -- $* > /tmp/$n.txt 2>&1 & for i in \$(seq ${NF:-8});do sleep ${PA:-1.5};import -window root /home/claude/fotos/${n}_\$i.png;done;wait"
grep -v '^\$\|^Godot\|OpenGL\|V-Sync\|gl_man\|ObjectDB\|core/obj' /tmp/$n.txt|head -${LN:-15}|cut -c1-300
