cd /home/claude/godot/proj;cp main.gd /tmp/m_ok.gd;python3 /tmp/teclado.py
timeout 120 xvfb-run -a -s "-screen 0 ${1}x24" ../godot --path . --rendering-driver opengl3 --resolution $1 --audio-driver Dummy --windowed -- serv=127.0.0.1:3100 conta=casa1 entra teclado q=0 2>&1 | grep -v "^Godot\|^$\|OpenGL\|V-Sync\|gl_man" | head -20 | cut -c1-300;cp /tmp/m_ok.gd main.gd
