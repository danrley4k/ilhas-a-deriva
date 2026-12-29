#!/bin/bash
# ensaio.sh NOME ROTEIRO args: roda ferramentas/teste/ensaios/ROTEIRO.gd dentro do jogo, numa cópia do projeto (/tmp/labb). NO=true: sem desenhar, só as regras (rápido). P: porta do servidor
GD=$(cd "$(dirname "$0")/../.."&&pwd);n=$1;r=$2;shift 2;rm -rf /tmp/labb;cp -r $GD/proj /tmp/labb
python3 - <<'P'
p='/tmp/labb/main.gd';s=open(p).read();a='	if args.has("foto"):foto()\n';assert a in s;s=s.replace(a,'	if args.has("ens"):set_meta("ens",load(args.ens).new());get_meta("ens").roda(self)\n'+a,1);open(p,'w').write(s)
P
cp $GD/ferramentas/teste/ensaios/$r.gd /tmp/labb/ens_.gd;cp $GD/ferramentas/teste/ensaios/base.gd /tmp/labb/ens_base.gd
[ -n "$ARQ" ] && python3 $GD/ferramentas/teste/programas_nome.py
cd /tmp/labb;GALLIUM_NOOP=${NO:-false} timeout ${TM:-110} xvfb-run -a -s "-screen 0 ${R:-640x360}x24" $GD/godot --path . --rendering-driver opengl3 --resolution ${R:-640x360} --audio-driver Dummy --windowed -- serv=127.0.0.1:${P:-3700} conta=casa1 entra ens=res://ens_.gd nome=$n "$@" > /tmp/$n.txt 2>&1
grep -v "still in use\|clear (core\|^Godot\|^$\|OpenGL\|V-Sync\|gl_man\|ObjectDB\|core/object" /tmp/$n.txt | head -${LN:-60} | cut -c1-400
