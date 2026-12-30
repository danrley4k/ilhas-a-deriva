#!/bin/bash
# roda.sh NOME ROTEIRO args: roda en.sh solto e espera até 110 s
n=$1;(setsid env TM=${TM:-115} R=${R:-1200x540} bash /tmp/en.sh "$@" > /tmp/$n.out 2>&1 </dev/null &)
for i in $(seq ${ESP:-112});do sleep 1;grep -q "\[e\] fim" /tmp/$n.txt 2>/dev/null && [ $i -gt 6 ] && break;done;sleep 1;grep -v "still in use\|clear (core\|^Godot\|^$\|OpenGL\|V-Sync\|gl_man\|ObjectDB\|core/object" /tmp/$n.txt | head -${LN:-60} | cut -c1-500
