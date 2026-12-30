#!/bin/bash
# casa.sh PORTA: servidor que mantém as contas (não apaga)
p=$1;cd /home/claude/ilhas-a-deriva;[ -f /tmp/serv$p.pid ] && kill $(cat /tmp/serv$p.pid) 2>/dev/null;sleep 1;mkdir -p /tmp/est$p
CHUVA=0 PORT=$p STATE_DIRECTORY=/tmp/est$p GOOGLE_ID= NOVAS_POR_IP=999 POR_IP=200 TESTE_VEL=${VEL:-1} nohup node server.js > /tmp/serv$p.txt 2>&1 &
echo $! > /tmp/serv$p.pid;sleep 2
