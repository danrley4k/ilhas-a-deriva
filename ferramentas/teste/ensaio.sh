#!/bin/bash
# en.sh NOME ROTEIRO args: roda um roteiro de teste (/tmp/ens/ROTEIRO.gd) no jogo, numa cópia do projeto
n=$1;r=$2;shift 2;rm -rf /tmp/labb;cp -r /home/claude/godot/proj /tmp/labb
python3 - <<'P'
p='/tmp/labb/main.gd';s=open(p).read();a='	if args.has("foto"):foto()\n';assert a in s;s=s.replace(a,'	if args.has("ens"):set_meta("ens",load(args.ens).new());get_meta("ens").roda(self)\n'+a,1);open(p,'w').write(s)
P
[ -n "$ARQ" ] && python3 /tmp/arq.py
cp /tmp/ens/$r.gd /tmp/labb/ens_.gd; cp /tmp/ens/base.gd /tmp/labb/ens_base.gd
cd /tmp/labb;GALLIUM_NOOP=${NO:-false} timeout ${TM:-110} xvfb-run -a -s "-screen 0 ${R:-640x360}x24" /home/claude/godot/godot --path . ${FX:+--fixed-fps $FX} --rendering-driver opengl3 --resolution ${R:-640x360} --audio-driver Dummy --windowed -- serv=127.0.0.1:${P:-3700} conta=casa1 entra ens=res://ens_.gd nome=$n "$@" > /tmp/$n.txt 2>&1
grep -v "still in use\|clear (core\|^Godot\|^$\|OpenGL\|V-Sync\|gl_man\|ObjectDB\|core/object" /tmp/$n.txt | head -${LN:-60} | cut -c1-400
