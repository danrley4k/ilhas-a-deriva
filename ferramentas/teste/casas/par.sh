#!/bin/bash
# par.sh NOME Q X Z CY HORA(0-1) [WxH] [extra js]: a mesma cena no Godot e no navegador
n=$1;q=$2;x=$3;z=$4;cy=$5;h=$6;s=${7:-960x540};[ "$q" = 3 ] && qn=2 || qn=$q
cd /tmp;[ -z "$SO" -o "$SO" = g ] && FPS="" TM=170 /tmp/gd/f.sh /home/claude/fotos/${n}_g.png $s serv=127.0.0.1:${PT:-3100} conta=${CT:-casa1} entra q=$q espera=${ES:-7} hora=$h ir=$x,$z cy=$cy dpr=1 nit=2 $GX | grep -v "still in use\|clear (core"
[ -z "$SO" -o "$SO" = n ] && timeout 280 node nav.js ${PT:-3100} ${CT:-casa1} $qn /home/claude/fotos/${n}_n.png $s "Mundo.diaEm=()=>$h;PL.x=$x;PL.z=$z;PL.y=chaoEm(PL.x,PL.z)+.05;cy=$cy;${8:-}ISL.filter(I=>I.lar).map(I=>I.i)" 7000
cd /home/claude/fotos;[ -z "$SO" ] && python3 -c "
from PIL import Image;a=Image.open('${n}_g.png').convert('RGB');b=Image.open('${n}_n.png').convert('RGB');w,h=a.size
if w>h:c=Image.new('RGB',(w,h*2));c.paste(a,(0,0));c.paste(b,(0,h))
else:c=Image.new('RGB',(w*2,h));c.paste(a,(0,0));c.paste(b,(w,0))
c.save('$n.png')"
