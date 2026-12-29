#!/bin/bash
# serv.sh PORTA [DIA_A DIA_B]: servidor local de teste
p=$1;rm -rf /tmp/est$p;mkdir -p /tmp/est$p;cd /home/claude/ilhas-a-deriva
PRE=""; [ -n "$2" ] && PRE="-r /home/claude/testes/horario.js"
DIA_A=$2 DIA_B=$3 CHUVA=0 PORT=$p STATE_DIRECTORY=/tmp/est$p GOOGLE_ID= NOVAS_POR_IP=999 POR_IP=200 TESTE_VEL=${VEL:-1} nohup node $PRE server.js > /tmp/serv$p.txt 2>&1 &
echo $! > /tmp/serv$p.pid
