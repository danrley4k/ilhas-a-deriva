'use strict';
/* registro de como cada coisa rara foi parar na mão de alguém: equipamento Raro, com bônus Ótima ou Perfeita, armadura de diamante ou do Colosso, arma especial, item raro e aprimoramento +4 e +5.
   Só o dono do jogo vê (/admin, aba Raros). Uma linha por coisa em raros.log, na pasta das contas: [quando, conta, nome, o quê, como] */
const fs = require('fs'), path = require('path'), M = require('../public/mundo.js');
const MAX = 3000;
let arq = null, lista = [];
module.exports = {
  abre(dir) {
    arq = path.join(dir, 'raros.log'); lista = [];
    try { for (const l of fs.readFileSync(arq, 'utf8').split('\n').slice(-MAX - 1)) if (l) try { lista.push(JSON.parse(l)); } catch (e) { } } catch (e) { if (e.code !== 'ENOENT') console.error('registro de raros:', e.message); }
  },
  poe(c, que, como) {
    const r = [Date.now(), c.id, c.n, que, como]; lista.push(r); if (lista.length > MAX) lista.shift();
    if (arq) fs.appendFile(arq, JSON.stringify(r) + '\n', e => e && console.error('registro de raros:', e.message));
  },
  // o equipamento e, se for dos que se anotam
  eq(c, e, como) {
    if (!(e.r >= 2 || e.bn && e.bn[1] >= 2 || M.EQUIP[e.k].f === 'especial' || M.EQUIP[e.k].mt > 4)) return;
    this.poe(c, M.OBRAS[e.k].n + (e.r ? ' · ' + M.RARO_EQ[e.r].n : '') + (e.bn ? ' · ' + M.textoBonus(e.bn) : '') + (e.m ? ' +' + e.m : ''), como);
  },
  ultimos(n = 150) { return lista.slice(-n).reverse(); }
};
