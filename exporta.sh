#!/bin/bash
# gera o APK (e o EXE) em /home/claude/godot/saida. "exporta.sh so" faz só o APK
GD=$(cd "$(dirname "$0")"&&pwd);cd "$GD/proj"||exit 1;mkdir -p ../saida
export GODOT_ANDROID_KEYSTORE_RELEASE_PATH=$GD/chave.keystore GODOT_ANDROID_KEYSTORE_RELEASE_USER=ilhas GODOT_ANDROID_KEYSTORE_RELEASE_PASSWORD="$(cat ../chave-senha)"
timeout 300 ../godot --headless --path . --export-release Android ../saida/IlhasTesteGodot.apk 2>&1 | grep -iE "error|unable" | head
[ "$1" = so ] || timeout 200 ../godot --headless --path . --export-release Windows ../saida/IlhasTesteGodot.exe 2>&1 | grep -iE "error|unable" | head
# o que está dentro deste APK: as atualizações levam só o que for diferente (atualiza.sh)
timeout 300 ../godot --headless --path . --export-pack Android /tmp/base.zip >/dev/null 2>&1&&python3 ../ferramentas/pacote.py lista /tmp/base.zip
rm -f ../saida/*.idsig;ls -la ../saida
