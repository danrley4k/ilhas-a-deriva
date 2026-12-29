#!/bin/bash
# par.sh NOME DA DB QUAL : foto do jogo no navegador e no Godot, na mesma hora
n=$1;export no_proxy=127.0.0.1,localhost
cd /home/claude/godot;(DA=$2 DB=$3 node orig/orig2.js 3105 $4 1280 720 1 0 7105 > /tmp/o5.txt 2>&1 &) ; for i in $(seq 40); do sleep 1; grep -q pronto /tmp/o5.txt && break; done;sleep 8;export C=7105
echo "document.querySelector('#semB:not([hidden]),#jogar:not([hidden])')?.click();'ok'" | /tmp/gd/e.sh ev;echo;sleep 26;/tmp/gd/e.sh shot /home/claude/fotos/${n}_o.png;echo 'JSON.stringify([J.dia,estado,PL.x,PL.z,cy,cp,cDz])' | /tmp/gd/e.sh ev;echo;/tmp/gd/e.sh fim
/tmp/serv.sh 3006 $2 $3;sleep 2;rm -f ~/.local/share/godot/app_userdata/*/contapar.json;FPS="" /tmp/gd/f.sh /home/claude/fotos/${n}_g.png 1280x720 q=$4 n=10 serv=127.0.0.1:3006 entra conta=par nome=Marina espera=5;kill $(cat /tmp/serv3006.pid)
python3 - <<P
from PIL import Image
a=Image.open('/home/claude/fotos/${n}_o.png').convert('RGB').resize((960,540));b=Image.open('/home/claude/fotos/${n}_g.png').convert('RGB').resize((960,540));c=Image.new('RGB',(960,1080));c.paste(a,(0,0));c.paste(b,(0,540));c.save('/home/claude/fotos/${n}.png')
P
