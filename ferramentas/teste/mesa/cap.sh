#!/bin/bash
# cap.sh Q NOME [ROTEIRO] : que programas são ligados em cada passo
rm -rf /tmp/cap;mkdir -p /tmp/cap;D="/root/.local/share/godot/app_userdata/Ilhas à Deriva Teste";rm -rf "$D/shader_cache"
ARQ=1 MESA_SHADER_CACHE_DISABLE=true MESA_SHADER_CAPTURE_PATH=/tmp/cap NO=true TM=${TM:-115} bash /tmp/en.sh $2 ${3:-c1} q=$1 forte toque cel dpr=2 nit=2 cmp=1 hora=.3 >/dev/null 2>&1
python3 /tmp/lecap.py /tmp/$2.txt $4
