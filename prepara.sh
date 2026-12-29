#!/bin/bash
# monta em outra máquina tudo que o porte usa: Godot 4.8, modelos de exportação, SDK do Android, chave e atalhos.
# Este ramo deve ficar em /home/claude/godot (os programas usam esse caminho). Demora alguns minutos (baixa uns 1,5 GB)
set -e; AQUI=$(cd "$(dirname "$0")"&&pwd);GD=$AQUI;B=$(mktemp -d);mkdir -p $GD/{dados,saida,proj/dados,sdk/build-tools,sdk/platforms,sdk/cmdline-tools} /tmp/gd /home/claude/testes
ln -sfn $AQUI/ferramentas/orig $GD/orig;cp -u $AQUI/ferramentas/gd/* /tmp/gd/||true;cp -u $AQUI/ferramentas/horario.js /home/claude/testes/||true;chmod +x /tmp/gd/*.sh $AQUI/*.sh
G=https://github.com/godotengine/godot/releases/download/4.8-stable;A=https://dl.google.com/android/repository;T=${TPL:-$HOME/.local/share/godot/export_templates/4.8.stable}
[ -x $GD/godot ]||{ curl -fsSL -o $B/g.zip $G/Godot_v4.8-stable_linux.x86_64.zip;unzip -q $B/g.zip -d $B/g;mv $B/g/Godot* $GD/godot;chmod +x $GD/godot; }
[ -f $T/android_release.apk ]||{ curl -fsSL -o $B/t.zip $G/Godot_v4.8-stable_export_templates.tpz;mkdir -p $T;unzip -qj $B/t.zip templates/android_debug.apk templates/android_release.apk templates/version.txt templates/windows_release_x86_64.exe templates/windows_release_x86_64_console.exe -d $T; }
pega(){ [ -d "$3" ]||{ curl -fsSL -o $B/x.zip $A/$1;rm -rf $B/x;unzip -q $B/x.zip -d $B/x;mv $B/x/* "$3"; }; }
pega build-tools_r36.1_linux.zip _ $GD/sdk/build-tools/36.1.0;pega platform-36_r02.zip _ $GD/sdk/platforms/android-36;pega platform-tools_r37.0.4-linux.zip _ $GD/sdk/platform-tools;pega commandlinetools-linux-9862592_latest.zip _ $GD/sdk/cmdline-tools/latest
[ -f $GD/debug.keystore ]||keytool -genkeypair -keystore $GD/debug.keystore -storepass android -keypass android -alias androiddebugkey -keyalg RSA -validity 10000 -dname CN=Debug >/dev/null 2>&1
[ -f $GD/chave.keystore ]||{ echo "ATENÇÃO: sem a chave do dono. Vou criar outra: o celular dele vai recusar o APK e as atualizações. Peça a ele chave.keystore e chave-senha.";(umask 077;head -c 18 /dev/urandom|base64|tr -d '/+=' >$GD/chave-senha);keytool -genkeypair -keystore $GD/chave.keystore -storepass "$(cat $GD/chave-senha)" -alias ilhas -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Ilhas a Deriva" >/dev/null 2>&1;chmod 600 $GD/chave.keystore;echo "chave nova criada em $GD (não pode ir para o repositório)"; }
J=${JAVA_HOME:-$(dirname $(dirname $(readlink -f $(which javac||which java))))};C=${CFG:-$HOME/.config/godot};mkdir -p $C
[ -f $C/editor_settings-4.8.tres ]||printf '[gd_resource type="EditorSettings" format=3]\n\n[resource]\nexport/android/android_sdk_path = "%s"\nexport/android/java_sdk_path = "%s"\nexport/android/debug_keystore = "%s"\nexport/android/debug_keystore_user = "androiddebugkey"\nexport/android/debug_keystore_pass = "android"\n' $GD/sdk $J $GD/debug.keystore >$C/editor_settings-4.8.tres
$GD/godot --headless --path $GD/proj --import 2>&1|grep -iE "error"|head||true;rm -rf $B;echo pronto
