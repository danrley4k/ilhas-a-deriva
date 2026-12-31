'use strict';
/* arrombar o baú de um barco: o de outra pessoa (com ela jogando, onde o barco estiver, ou parado no píer da ilha dela) e o da jangada dos piratas. As regras são as do baú da ilha (arromba, em mar.js): seis segundos parado perto dele, leva M.PARTE, sem os raros, e nada disso com iniciante, grupo ou quem está protegido.
   Pedido { a: 'xb' } e um destes: id (o jogador dono do barco em que se está) · i, p e k (barco parado na ilha i, o k-ésimo do morador p) · i e pi (jangada dos piratas que atacam a ilha i).
   j.arr = { b: { K, onde() -> [x, z, rumo] ou nada se o barco se foi, dona (conta), A (o ataque dos piratas), il }, ate }. Depois de arrombado, o baú do barco fica ESPERA sem poder ser arrombado de novo (dona.bjE).
   Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, sin, cos, floor, random, min } = Math, ABRE = 6000, ESPERA = 3600e3, PERTO = 3.1, LADO_C = 3;      // LADO_C: do lado de fora, até que distância do casco dá para arrombar (o baú de muito barco fica longe do píer)
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const temBau = f => !!(f.nau || f.casco);
module.exports = {
  // o barco pedido, se a pessoa está nele e perto do baú
  alvoBarco(j, d) {
    if (d.pi) { const il = Number.isInteger(d.i) && d.i >= 0 && d.i < M.CASAS && this.ils[d.i], A = il && il.atq; return A && !A.pego && A.f !== 5 ? { A, il, K: M.casco(M.JAN_NV), onde: () => il.atq === A && !A.pego && A.f !== 5 ? [A.x, A.z, A.yaw] : null } : null; }
    if (Number.isInteger(d.id)) { const k = this.js.get(d.id); if (!k || k === j || !temBau(k.conta.feitos)) return null; const K = M.cascoDe(k.conta.feitos), onde = () => { const q = this.jangadaDe(j); if (q && q.k === k) return [q.jg[0], q.jg[1], q.yaw]; return this.js.get(k.id) === k && k.jg && k.d && k.d[11] > -90 && Math.abs(k.d[11]) < 1 && this.ladoB(j, K, [k.jg[0], k.jg[1], k.d[10]]) ? [k.jg[0], k.jg[1], k.d[10]] : null; }; return onde() ? { dona: k.conta, K, onde } : null; }
    const il = Number.isInteger(d.i) && d.i >= 0 && d.i < M.CASAS && this.ils[d.i]; if (!il || !il.conta || !il.m) return null; const acha = () => this.parados(il).find(b => b.p === d.p && b.bv && (d.k === undefined || b.i === d.k)), b = acha(); return b ? { dona: b.c, il, K: b.K, onde: () => { const q = acha(); return q && q.c === b.c ? [q.x, q.z, q.yaw] : null; } } : null;
  },
  noBauB(j, b) { const v = j.modo === 0 && b.onde(); if (!v) return false; const [u, w] = b.K.bau, s = sin(v[2]), c = cos(v[2]); return hypot(j.x - v[0] - u * c - w * s, j.z - v[1] - w * c + u * s) < PERTO || !b.A && this.ladoB(j, b.K, v); },
  // a pessoa está em cima do barco K, ou encostada nele? v: [x, z, rumo]
  ladoB(j, K, v) { const s = sin(v[2]), c = cos(v[2]), x = j.x - v[0], z = j.z - v[1]; return M.noCasco(K, x * c - z * s, x * s + z * c, LADO_C); },
  arrombaB(j, d) {
    if (j.modo !== 0 || j.arr || j.tom) return; const b = this.alvoBarco(j, d); if (!b || !this.noBauB(j, b)) return; const c = j.conta, D = b.dona, ag = Date.now(), nao = (a, x = '') => manda(j, { t: 'av', a, b: x }); let ms = ABRE;
    if (D) {
      if (D.dc === c.dc) return; if (this.seguro(j.x, j.z)) return nao('Área segura', 'Perto do Navio Mercante ninguém rouba ninguém.');
      if (c.xp < M.INICIANTE) return nao('Você ainda é iniciante', `Junte ${M.INICIANTE} de experiência para poder saquear.`); if (D.xp < M.INICIANTE) return nao(D.n + ' é iniciante', 'Barcos de iniciantes são protegidos.');
      if (this.jogo.noGrupo(c, D)) return nao(D.n + ' é do seu grupo', 'Quem está no grupo não se saqueia.'); if (D.imu > ag) return nao(D.n + ' está protegido', `Foi derrotado há pouco. Falta ${this.tempo(D.imu - ag)}.`);
      if (D.bjE > ag) return nao('Este baú já foi arrombado', `Protegido por mais ${this.tempo(D.bjE - ag)}.`); if (b.il && D.escudo > ag) return nao('Ilha com escudo', `Protegida por mais ${this.tempo(D.escudo - ag)}.`);
      this.atacou(j, D); if (D.feitos.tranca) ms *= 2; if (D.j) manda(D.j, { t: 'av', a: c.n + ' está arrombando o baú do seu ' + (D.feitos.nau ? 'navio!' : 'barco!'), b: D.j.mar === this ? 'Corra para defender.' : 'Volte para o seu mar.', al: 1 });
    }
    j.arr = { b, ate: ag + ms }; manda(j, { t: 'arr', ms });
  },
  concluiB(j) {
    const { b } = j.arr, c = j.conta, D = b.dona, nada = () => manda(j, { t: 'av', a: 'Baú quase vazio', b: 'Não havia o que levar daqui.' }); j.arr = null; manda(j, { t: 'arr', ms: 0 });
    if (!D) {      // piratas: munição, metal e moedas, uma vez por jangada
      const q = 1 + min(3, floor(M.nivel(b.il.conta ? b.il.conta.xp : 0) / 5)), r = n => floor(random() * (n + 1)), g = this.da(j, { bala: 2 * q + r(q), polvora: 2 * q + r(q), metal: 1 + r(q), pano: 1 + r(q), fruta: 1 + r(2) }, true); b.A.pego = 1; const m = 15 * q + r(10 * q); c.moedas = (c.moedas | 0) + m; c.comSaque = true; this.xp(c, 25); this.mudou(j, true); return manda(j, { t: 'av', a: 'Baú dos piratas aberto', b: `Você achou ${m} moedas${g ? '' : ', mas a mochila está cheia'}.` });
    }
    if (D.imu > Date.now() || D.bjE > Date.now()) return; const parte = {}; let tem = false; for (const k of M.ITENS) { parte[k] = M.ehRaro(k) ? 0 : floor((D.bj[k] || 0) * M.PARTE); if (parte[k]) tem = true; } const g = tem ? this.da(j, parte, true) : null; if (!g) return nada();
    for (const k in g) D.bj[k] -= g[k]; c.comSaque = true; if (c.escudo > Date.now()) { c.escudo = 0; const l = c.dc.lugar; if (l) l.mar.avisaIlha(l.mar.ils[l.i]); } D.bjE = Date.now() + ESPERA; this.xp(c, 30);
    if (D.j) { manda(D.j, { t: 'av', a: c.n + ' saqueou o baú do seu barco', b: 'Você perdeu uma parte. Ele fica protegido por 1 hora.', al: 1 }); D.j.sujo = true; } else { D.recados.push({ q: c.n, g, bo: 1, em: Date.now() }); if (D.recados.length > 10) D.recados.shift(); }
    this.jogo.contas.suja(D); this.mudou(j, true); for (const o of this.js.values()) if (o.ver && o.ver.jan === D) this.janela(o);
  },
};
