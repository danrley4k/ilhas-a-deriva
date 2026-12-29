#!/bin/bash
# ag.sh NOME MODO args
n=$1;m=$2;shift 2;rm -f /tmp/$n.txt;(FX=60 TM=${TM:-280} R=${R:-640x400} setsid bash /tmp/en.sh $n a1 q=${Q:-3} forte cel dpr=1 nit=2 cmp=0 modo=$m sim ini=.1 "$@" > /tmp/$n.out 2>&1 </dev/null &); for i in $(seq ${ES:-13}); do sleep 8; grep -q "\[e\] fim\|SCRIPT ERR" /tmp/$n.txt 2>/dev/null && break; done; grep "\[e\]\|ERR\|error" /tmp/$n.txt | grep -v leaked | cut -c1-260
