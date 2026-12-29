#!/bin/bash
# publica a versão atual se a main não mudou; mostra o estado antes e depois
cd /home/claude/ilhas-a-deriva || exit 1
[ -n "$(git status --short)" ] && { echo "há mudanças sem commit"; git status --short; exit 1; }
git fetch -q --prune; n=$(git log --oneline HEAD..origin/main); [ -n "$n" ] && { echo "A MAIN MUDOU, JUNTAR ANTES:"; echo "$n"; exit 2; }
echo "antes: $(curl -sS -m 8 https://216-128-172-27.sslip.io/saude)"; git push origin main 2>&1 | tail -1; v=$(git rev-parse --short HEAD)
for i in $(seq 1 26); do sleep 6; r=$(curl -sS -m 6 https://216-128-172-27.sslip.io/saude 2>&1|head -c 320); echo "$r" | grep -q "\"$v" && { sleep 12; echo "NO AR: $(curl -sS -m 8 https://216-128-172-27.sslip.io/saude)"; exit 0; }; done; echo "NÃO ENTROU: $r"; exit 3
