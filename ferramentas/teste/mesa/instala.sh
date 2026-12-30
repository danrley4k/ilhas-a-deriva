#!/bin/bash
# instala.sh: põe a mesa de testes no lugar (/tmp). Rodar uma vez em cada máquina, depois do prepara.sh. Precisa da main em /home/claude/ilhas-a-deriva (com npm install, se pedir)
d=$(cd "$(dirname "$0")";pwd);cp $d/*.sh $d/*.py $d/hookb.js /tmp/;mkdir -p /tmp/ens /tmp/est3100 /home/claude/fotos;cp $d/../ensaios/*.gd /tmp/ens/;sed -i 's#"/tmp/%s_%d.png"#"/home/claude/fotos/%s_%d.png"#' /tmp/ens/base.gd
cp $d/ilha.json /tmp/est3100/BBBBBBBC.json;u="$HOME/.local/share/godot/app_userdata/Ilhas à Deriva Teste";mkdir -p "$u";cp $d/conta.json "$u/contamesa.json"
which xvfb-run >/dev/null||echo "falta o xvfb: apt-get install -y xvfb";python3 -c "import PIL" 2>/dev/null||echo "falta o pillow: pip install --break-system-packages pillow";echo pronto
