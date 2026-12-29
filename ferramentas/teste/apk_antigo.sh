#!/bin/bash
# enq.sh: como enp.sh, mas com o project.binary de um APK antigo, que não conhece g_som nem g_ceu
n=$1;r=$2;shift 2;rm -rf /tmp/labb;cp -r /home/claude/godot/proj /tmp/labb
python3 - <<'P'
p='/tmp/labb/main.gd';s=open(p).read();a='	if args.has("foto"):foto()\n';assert a in s;s=s.replace(a,'	if args.has("ens"):set_meta("ens",load(args.ens).new());get_meta("ens").roda(self)\n'+a,1).replace('	for n in["g_ceu","g_som"]:','	for n in["g_nu","g_bra"]:RenderingServer.global_shader_parameter_add(n,RenderingServer.GLOBAL_VAR_TYPE_VEC4,Vector4())\n	for n in["g_ceu","g_som"]:',1);assert '"g_nu"' in s;open(p,'w').write(s)
P
rm -rf /tmp/labb/.godot/exported;cp /tmp/ens/$r.gd /tmp/labb/ens_.gd;cp /tmp/ens/base.gd /tmp/labb/ens_base.gd;cd /tmp/labb;/home/claude/godot/godot --headless --path . --export-pack Android /tmp/labb.zip >/tmp/labb_exp.txt 2>&1
rm -rf /tmp/pb;mkdir /tmp/pb;cd /tmp/pb;unzip -qo /tmp/base.zip project.binary;grep -c g_som project.binary;zip -q /tmp/labb.zip project.binary
cp /home/claude/godot/proj/motor/libmotor.linux.x86_64.so /home/claude/godot/
mkdir -p /tmp/pk;cd /tmp/pk;timeout ${TM:-110} xvfb-run -a -s "-screen 0 ${R:-640x360}x24" /home/claude/godot/godot --main-pack /tmp/labb.zip ${FX:+--fixed-fps $FX} --rendering-driver opengl3 --resolution ${R:-640x360} --audio-driver Dummy --windowed -- serv=127.0.0.1:${P:-3700} conta=casa1 entra ens=res://ens_.gd nome=$n "$@" > /tmp/$n.txt 2>&1;rm -f /home/claude/godot/libmotor.linux.x86_64.so
grep "\[e\]\|SCRIPT\|SHADER" /tmp/$n.txt | cut -c1-500
