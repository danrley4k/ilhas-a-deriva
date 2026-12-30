#!/bin/bash
# tira do jogo do navegador (ramo main) as duas cavernas: os minérios de cada uma (como as ilhas, nas três qualidades) e o interior. Depois: python3 orig/conv_cava.py e ../godot --headless --path proj -s res://monta_cava.gd
cd "$(dirname "$0")/.."
export no_proxy=127.0.0.1,localhost
for q in 0 1 2; do p=$((3110+q)); c=$((7110+q))
 node ferramentas/orig/orig2.js $p $q 1280 720 1 0 $c > /tmp/oc$q.txt 2>&1 &
 for i in $(seq 90); do sleep 1; grep -q pronto /tmp/oc$q.txt && break; done
 sleep 5; sed "s/__LISTA__/[[20,0],[21,0]]/" ferramentas/gd/dump3.js > /tmp/d3c.js
 for t in $(seq 30); do C=$c bash ferramentas/gd/e.sh ev < /tmp/d3c.js > dados/cava_moldes_$q.json; head -c 4 dados/cava_moldes_$q.json | grep -q '{' && break; head -c 300 dados/cava_moldes_$q.json; echo; sleep 8; done
 C=$c bash ferramentas/gd/e.sh ev < ferramentas/gd/bin.js | base64 -d > dados/cava_moldes_$q.bin
 if [ $q = 2 ]; then C=$c bash ferramentas/gd/e.sh ev < ferramentas/gd/dump_cava.js > proj/dados/cavas.json; head -c 120 proj/dados/cavas.json; echo; C=$c bash ferramentas/gd/e.sh ev < ferramentas/gd/bin.js | base64 -d > proj/dados/cavas.bin; fi
 C=$c bash ferramentas/gd/e.sh er; echo; C=$c bash ferramentas/gd/e.sh fim; echo
done; ls -la dados/cava*
