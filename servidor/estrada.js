'use strict';
/* estrada de enfeite (dono, 30/12): o mesmo caminho de areia que sai do píer, em quadrados de 3 m, na grade da casa. c.es = [quadrado, …] (M.quadPasto). É da ilha (ILHA, em morar.js).
   Fica fora de c.casa de propósito: não segura nada, não conta no limite de peças e quem usa uma versão antiga do jogo só não a vê. Nela não nasce mato nem pedra, e os animais não acham grama. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };

module.exports = {
  naEstrada(c, x, z) { return !!(c && c.es && c.es.length) && c.es.includes(M.quadPasto(x, z)); },
  mandaEs(il) { this.quemVe(il.i, { t: 'es', i: il.i, l: il.conta && il.conta.es || [] }); },
  // d: { i, j (o quadrado), x: 1 para tirar }
  acaoEstrada(j, d, casa) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (!casa || j.modo !== 0 || !Number.isInteger(d.i) || !Number.isInteger(d.j) || Math.abs(d.i) > 30 || Math.abs(d.j) > 30) return;
    const x = (d.i + .5) * M.LADO, z = (d.j + .5) * M.LADO, k = M.quadPasto(x, z), es = c.es || [], n = es.indexOf(k); if (Math.hypot(casa.x + x - j.x, casa.z + z - j.z) > 16) return;
    if (d.x) { if (n < 0) return; es.splice(n, 1); this.da(j, M.ESTRADA.c); }
    else {
      const q = M.podeEstrada(casa.m, casa.pc, n => casa.hp[n] > 0, es, d.i, d.j); if (q.e) return nao(q.e); if (!this.eDono(c) && !this.paga(c, M.ESTRADA.c)) return nao('Falta material'); es.push(k);
      for (const p of casa.m.plantas) if (casa.hp[p.idx] > 0 && M.TIPOS[p.tipo].mao && M.quadPasto(p.x, p.z) === k) { casa.hp[p.idx] = 0; casa.volta.set(p.idx, 20); this.quemVe(casa.i, { t: 'n', i: casa.i, n: p.idx, h: 0, y: 0, q: j.id }); this.da(j, { [M.TIPOS[p.tipo].item]: 1 }); }
    }
    c.es = es; this.mandaEs(casa); this.mudou(j);
  },
  // o piso da casa foi posto em cima: a estrada sai e o material volta
  cobreEstrada(j, il, i, jj) { const c = il.conta, n = c && c.es ? c.es.indexOf(M.quadPasto((i + .5) * M.LADO, (jj + .5) * M.LADO)) : -1; if (n < 0) return; c.es.splice(n, 1); this.da(j, M.ESTRADA.c); this.mandaEs(il); }
};
