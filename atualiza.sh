#!/bin/bash
# atualiza.sh NOME "o que mudou"      publica uma atualização: os aplicativos instalados baixam e entram sozinhos
# atualiza.sh NOME "..." /tmp/pasta   só monta nessa pasta, para testar (at=http://127.0.0.1:PORTA/)
# O número (n) sobe sozinho em proj/versao.json. Vai para o ramo "app" deste repositório; a main não é tocada.
set -e;GD=$(cd "$(dirname "$0")"&&pwd);cd "$GD";[ -n "$2" ] || { echo 'uso: atualiza.sh NOME "o que mudou" [pasta]';exit 1; }
# trava: dois chats publicam, e cada pacote leva o jogo inteiro. Só passa quem já juntou tudo do outro e tem a chave certa
if [ -z "$3" ];then
 pub=$(openssl pkcs12 -in chave.keystore -passin file:chave-senha -nokeys -nodes 2>/dev/null|openssl x509 -pubkey -noout 2>/dev/null|sed -n 2p);[ -n "$pub" ]&&grep -qF "$pub" proj/inicio.gd||{ echo "PAROU: esta chave.keystore não é a do dono. Peça a ele os arquivos chave.keystore e chave-senha.";exit 1; }
 git fetch -q origin +godot:refs/remotes/origin/godot +app:refs/remotes/origin/app||{ echo "PAROU: não consegui ler o GitHub.";exit 1; }
 git merge-base --is-ancestor origin/godot HEAD||{ echo "PAROU: o outro chat enviou coisa nova. Junte antes: git add -A proj ferramentas; git commit; git merge origin/godot; teste; e publique de novo.";exit 1; }
 no=$(git show origin/app:versao.json|python3 -c "import json,sys;print(json.load(sys.stdin)['n'])");aq=$(python3 -c "import json;print(json.load(open('proj/versao.json'))['n'])");[ "$no" = "$aq" ]||{ echo "PAROU: no ar está a $no e aqui é a $aq. O outro chat publicou e ainda não enviou o ramo godot: espere um pouco, junte e tente de novo.";exit 1; }
fi
node ferramentas/marcas.js;cp proj/versao.json /tmp/versao.antes;N=$(python3 - "$1" <<'P'
import json,sys
p='proj/versao.json';v=json.load(open(p));v['n']+=1;v['nome']=sys.argv[1];json.dump(v,open(p,'w'));print(v['n'])
P
);BASE=$(python3 -c "import json;print(json.load(open('proj/versao.json'))['base'])")
[ -n "$3" ]||python3 - "$1" "$2" <<'P'
# a lista que aparece no menu, em Atualizações
import json,sys,time
p='proj/g/novas.json';l=[x for x in json.load(open(p)) if x['n']!=sys.argv[1]]+[{'n':sys.argv[1],'d':time.strftime('%d/%m',time.gmtime(time.time()-10800)),'t':sys.argv[2]}];json.dump(l[-40:],open(p,'w'),ensure_ascii=False,indent=0)
P
rm -rf proj/.godot/exported      # o Godot guarda aqui os materiais já convertidos, e não refaz quando só o shader mudou: a espuma foi sem a textura até a 0.8.3
(cd proj;timeout 300 ../godot --headless --path . --export-pack Android /tmp/novo.zip >/tmp/exporta.txt 2>&1);PROJ=$GD/proj ./godot --headless --main-pack /tmp/novo.zip --script $GD/ferramentas/confere_mat.gd 2>&1|grep "\[m\]"|tee /tmp/mat.txt;grep -q "tudo certo" /tmp/mat.txt
python3 ferramentas/pacote.py monta /tmp/novo.zip /tmp/pacote;rm -f /tmp/$N.pck
./godot --headless --path proj --script monta_pacote.gd -- /tmp/pacote /tmp/$N.pck 2>&1|grep pacote;[ -s /tmp/$N.pck ]
SHA=$(sha256sum /tmp/$N.pck|cut -d' ' -f1);openssl pkcs12 -in chave.keystore -passin file:chave-senha -nocerts -nodes 2>/dev/null|openssl pkey 2>/dev/null >/dev/shm/ch.pem
ASS=$(printf '%s|%s|%s' $N $BASE $SHA|openssl dgst -sha256 -sign /dev/shm/ch.pem|base64 -w0);rm -f /dev/shm/ch.pem
if [ -n "$3" ];then D=$3;mkdir -p $D;else D=/home/claude/app-ramo;[ -d $D/.git ]||[ -f $D/.git ]||{ git fetch -q origin app 2>/dev/null&&git worktree add -q -B app $D origin/app||{ git worktree add -q --detach $D;(cd $D;git checkout -q --orphan app;git rm -rfq .); }; };(cd $D;git pull -q --ff-only origin app 2>/dev/null||true);fi
mkdir -p $D/pacotes;cp /tmp/$N.pck $D/pacotes/;ls $D/pacotes|sort -n|head -n -3|while read v;do rm -f "$D/pacotes/$v";done   # ficam os 3 últimos: o GitHub mostra o versao.json antigo por uns minutos
P=$(grep -o 'PROTOCOLO=[0-9]*' proj/rede.gd|head -1|cut -d= -f2);python3 - $D $N "$1" $BASE $SHA "$ASS" "$2" $P <<'P'
import json,sys,os
d,n,nome,base,sha,ass,txt,p=sys.argv[1:9];json.dump({'n':int(n),'nome':nome,'base':int(base),'arq':f'pacotes/{n}.pck','tam':os.path.getsize(f'{d}/pacotes/{n}.pck'),'sha':sha,'ass':ass,'p':int(p),'livre':True,'txt':txt},open(d+'/versao.json','w'),indent=1,ensure_ascii=False)
P
ls -la $D/pacotes $D/versao.json;if [ -n "$3" ];then cp /tmp/versao.antes proj/versao.json;else cd $D;printf 'Atualizações que o aplicativo do Ilhas à Deriva baixa sozinho. Quem monta é o atualiza.sh, do ramo godot.\n'>README.md;git add -A;git commit -qm "Aplicativo $1 ($N)";git push -q origin app;git log --oneline -1
 # o ramo godot vai junto, na mesma hora: é por ele que o outro chat sabe o que já saiu
 cd "$GD";git add -A proj ferramentas motor LEIA-PRIMEIRO.md OUTRO-CHAT.md atualiza.sh 2>/dev/null||git add -A proj ferramentas motor LEIA-PRIMEIRO.md;git commit -qm "$2 ($1)

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>";git push -q origin HEAD:godot&&echo "ramo godot enviado"||echo "ATENÇÃO: a atualização saiu, mas o ramo godot não foi enviado. Faça: git fetch; git merge origin/godot; git push origin HEAD:godot";fi
