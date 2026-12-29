#!/bin/bash
# compila o motor para tudo: monta.sh  (precisa do NDK em android-ndk-*/ e de: pip install ziglang)
cd "$(dirname "$0")"; mkdir -p lib; F="quickjs/quickjs.c quickjs/libregexp.c quickjs/libunicode.c quickjs/cutils.c quickjs/xsum.c motor.c"; C="-O3 -fvisibility=hidden -D_GNU_SOURCE -DNDEBUG -fwrapv -w -Iquickjs"
B=$(ls -d "$PWD"/android-ndk-*/toolchains/llvm/prebuilt/linux-x86_64/bin | head -1)
$B/aarch64-linux-android24-clang $C -fPIC -shared -Wl,-z,max-page-size=16384 -Wl,--no-undefined -s -o lib/libmotor.android.arm64.so $F -lm && echo arm64 ok
$B/armv7a-linux-androideabi24-clang $C -fPIC -shared -Wl,-z,max-page-size=16384 -Wl,--no-undefined -s -o lib/libmotor.android.arm32.so $F -lm && echo arm32 ok
gcc $C -fPIC -shared -Wl,--no-undefined -s -o lib/libmotor.linux.x86_64.so $F -lm -lpthread && echo linux ok
python3 -m ziglang cc -target x86_64-windows-gnu $C -shared -s -o lib/motor.windows.x86_64.dll $F && echo windows ok
ls -la lib
