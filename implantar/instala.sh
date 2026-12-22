#!/bin/bash
# Prepara um Ubuntu 24.04 novo para rodar o Ilhas à Deriva. Roda uma vez, como root, na criação do servidor.
set -uo pipefail
export DEBIAN_FRONTEND=noninteractive
exec > >(tee -a /var/log/ilhas-instala.log) 2>&1
REPO=https://github.com/danrley4k/ilhas-a-deriva.git
APT="apt-get -y -o DPkg::Lock::Timeout=600"
echo "== início $(date -u)"

# memória extra em disco: a máquina tem só 1 GB
if ! swapon --show | grep -q .; then fallocate -l 1G /swap.ilhas && chmod 600 /swap.ilhas && mkswap /swap.ilhas && swapon /swap.ilhas && echo '/swap.ilhas none swap sw 0 0' >> /etc/fstab; fi

for i in 1 2 3 4 5 6; do $APT update && $APT install --no-install-recommends git nodejs caddy ca-certificates curl && break; sleep 10; done

if command -v ufw >/dev/null; then ufw allow 80/tcp; ufw allow 443/tcp; ufw allow 443/udp; fi

id ilhas >/dev/null 2>&1 || useradd --system --create-home --home-dir /opt/ilhas --shell /usr/sbin/nologin ilhas
[ -d /opt/ilhas/app ] || runuser -u ilhas -- git clone --depth 1 --branch main "$REPO" /opt/ilhas/app

cat > /etc/systemd/system/ilhas.service <<'U'
[Unit]
Description=Servidor do Ilhas a Deriva
After=network-online.target
Wants=network-online.target
[Service]
User=ilhas
WorkingDirectory=/opt/ilhas/app
StateDirectory=ilhas
StateDirectoryMode=0750
Environment=PORT=3000 HOST=127.0.0.1 NODE_ENV=production
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=2
MemoryMax=500M
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
[Install]
WantedBy=multi-user.target
U

# a cada minuto, busca a versão nova no GitHub; se ela tiver erro ou não responder, volta para a anterior
cat > /usr/local/sbin/ilhas-atualiza <<'U'
#!/bin/bash
cd /opt/ilhas/app || exit 0
g() { runuser -u ilhas -- git "$@"; }
antes=$(g rev-parse HEAD)
g fetch -q --depth 1 origin main || exit 0
nova=$(g rev-parse FETCH_HEAD)
[ "$nova" = "$antes" ] && exit 0
[ "$nova" = "$(cat /run/ilhas-ruim 2>/dev/null)" ] && exit 0
g reset -q --hard FETCH_HEAD
bom=1; for f in server.js servidor/*.js public/mundo.js; do runuser -u ilhas -- node --check "$f" || bom=0; done
if [ $bom = 1 ]; then
  systemctl restart ilhas; bom=0
  for i in 1 2 3 4 5 6 7 8; do sleep 1; curl -fsS -m 2 http://127.0.0.1:3000/saude >/dev/null 2>&1 && { bom=1; break; }; done
  [ $bom = 1 ] && exit 0
fi
echo "$nova" > /run/ilhas-ruim
g reset -q --hard "$antes"; systemctl restart ilhas
U
chmod 755 /usr/local/sbin/ilhas-atualiza
printf '[Unit]\nDescription=Atualiza o Ilhas a Deriva\n[Service]\nType=oneshot\nExecStart=/usr/local/sbin/ilhas-atualiza\n' > /etc/systemd/system/ilhas-atualiza.service
printf '[Unit]\nDescription=Atualiza o Ilhas a Deriva a cada minuto\n[Timer]\nOnBootSec=60\nOnUnitActiveSec=60\n[Install]\nWantedBy=timers.target\n' > /etc/systemd/system/ilhas-atualiza.timer

# endereço com cadeado (https) sem precisar comprar domínio: 1.2.3.4 vira 1-2-3-4.sslip.io
IP=$(curl -fsS -m 5 http://169.254.169.254/v1/interfaces/0/ipv4/address || hostname -I | awk '{print $1}')
cat > /etc/caddy/Caddyfile <<U
${IP//./-}.sslip.io {
	reverse_proxy 127.0.0.1:3000
}
http://${IP} {
	reverse_proxy 127.0.0.1:3000
}
U

systemctl daemon-reload
systemctl enable --now ilhas.service ilhas-atualiza.timer
systemctl enable caddy; systemctl restart caddy
sleep 3; curl -fsS http://127.0.0.1:3000/saude && echo " == pronto $(date -u)"
