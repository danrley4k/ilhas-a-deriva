#!/bin/bash
# monta os pacotes e põe no jogo, com a versão no nome para o navegador baixar de novo. "musica" refaz só a música
cd /home/claude/sons && J=/home/claude/ilhas-a-deriva; [ "$1" != musica ] && python3 monta.py $J/public/sons.pac | tail -2; [ "$1" != sons ] && python3 musica.py $J/public/musica.pac
cp /home/claude/testes/som_novo.js $J/public/som.js; for p in sons:PACOTE musica:PACOTEM; do V=$(sha1sum $J/public/${p%:*}.pac | cut -c1-8); sed -i "s/\b${p#*:} = '[^']*'/${p#*:} = '${p%:*}.pac?v=$V'/" $J/public/som.js; done; grep -n "const PACOTE" $J/public/som.js; node --check $J/public/som.js
