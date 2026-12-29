#!/bin/bash
# tira3.sh: tira todas as ilhas do jogo nas três qualidades -> dados/moldes_{0,1,2}.{json,bin}
cd /home/claude/godot
L='[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[8,0],[9,0],[10,0],[11,0],[12,0],[13,0],[14,0],[15,0],[16,0],[17,0],[18,0],[19,0],[0,1],[0,2],[0,3],[1,1],[1,2],[1,3],[2,1],[2,2],[2,3],[3,1],[3,2],[3,3],[4,1],[4,2],[4,3],[5,1],[5,2],[5,3]'
for q in ${Q:-0 1 2}; do p=$((3100+q)); c=$((7100+q))
 node orig/orig2.js $p $q 1280 720 1 0 $c > /tmp/o$q.txt 2>&1 & 
 for i in $(seq 60); do sleep 1; grep -q pronto /tmp/o$q.txt && break; done
 sleep 4; sed "s/__LISTA__/[$L]/" /tmp/gd/dump3.js > /tmp/d3.js; export C=$c
 for t in 1 2 3; do /tmp/gd/e.sh ev < /tmp/d3.js > dados/moldes_$q.json; head -c 60 dados/moldes_$q.json; echo; head -c 4 dados/moldes_$q.json | grep -q '{' && break; sleep 8; done
 /tmp/gd/e.sh ev < /tmp/gd/bin.js | base64 -d > dados/moldes_$q.bin; /tmp/gd/e.sh er; echo; /tmp/gd/e.sh fim; done; ls -la dados
