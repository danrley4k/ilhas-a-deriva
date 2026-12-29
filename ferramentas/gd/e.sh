#!/bin/bash
# e.sh ev|pg 'codigo'  |  e.sh shot arquivo
export no_proxy=127.0.0.1
case $1 in shot) curl -s --max-time 110 "http://127.0.0.1:${C:-7001}/shot?f=$2";; er|fim) curl -s "http://127.0.0.1:${C:-7001}/$1";; *) curl -s --max-time 115 --data-binary @- "http://127.0.0.1:${C:-7001}/$1";; esac
