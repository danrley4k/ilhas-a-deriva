#!/bin/bash
# programas.sh Q NOME [ROTEIRO]: que programas (shaders) a placa ainda precisou preparar DEPOIS da tela de carregar, em cada passo do roteiro. O certo é nenhum: no celular cada um custa de 0,1 a 0,5 s de jogo parado
rm -rf /tmp/cap;mkdir -p /tmp/cap;D="/root/.local/share/godot/app_userdata/Ilhas à Deriva Teste";rm -rf "$D/shader_cache"
ARQ=1 MESA_SHADER_CACHE_DISABLE=true MESA_SHADER_CAPTURE_PATH=/tmp/cap NO=true TM=${TM:-115} bash $(dirname $0)/ensaio.sh $2 ${3:-programas} q=$1 forte toque cel dpr=2 nit=2 cmp=1 hora=.3 >/dev/null 2>&1
python3 $(dirname $0)/programas.py /tmp/$2.txt $4
