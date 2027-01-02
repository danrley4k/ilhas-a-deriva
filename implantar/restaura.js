'use strict';
/* põe uma cópia das ilhas (botão Baixar cópia, no painel do dono) em um servidor novo. Como root, com o jogo parado e a pasta ainda sem ilhas:
     systemctl stop ilhas
     node /opt/ilhas/app/implantar/restaura.js ilhas-copia-AAAA-MM-DD.json.gz /var/lib/ilhas
     chown -R ilhas:ilhas /var/lib/ilhas && systemctl start ilhas */
const [, , arq, dir] = process.argv; if (!arq || !dir) { console.error('uso: node restaura.js cópia.json.gz pasta'); process.exit(1); }
try { console.log(require('../servidor/copia.js').restaura(require('fs').readFileSync(arq), dir) + ' ilhas de volta em ' + dir); } catch (e) { console.error('não deu:', e.message); process.exit(1); }
