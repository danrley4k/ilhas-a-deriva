#!/bin/bash
# sobe.sh N (env): servidor 3700 solto
(setsid bash /tmp/ofi.sh ${1:-3} ${2:-0} ${3:-} > /tmp/ofi.out 2>&1 </dev/null &);sleep 6;tail -1 /tmp/serv3700.txt
