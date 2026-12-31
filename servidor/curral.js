'use strict';
/* o curral por nível (dono, 30/12). As contas de lugar, os preços e o que cada nível faz estão em public/mundo.js (CUR, formaCur, podeCur); o desenho, em public/curral.js. Na conta do dono da ilha: c.cbt (é da ilha, ILHA em morar.js).
   Pedido: cu { x, z: um ponto dentro da cerca, contado do meio da ilha; r: 1 para descer um nível e ter o material de volta }. Cada pedido sobe um nível, ou paga a parte nova se a cerca cresceu. Com a cerca aberta o que foi feito fica guardado, e dá para desmontar.
   O que vale hoje: vida das peças da cerca (fereCerca, em invasao.js), sombra para os animais no calor (pasto.js), cobertura contra a águia (aguia.js: palha, rede e domo; e.rg são os rasgos da rede) e, com o domo, mais lugar na ilha (M.CASTRO). Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { mascara } = require('./contas.js'), { hypot } = Math, r2 = v => Math.round(v * 100) / 100;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const DIZ = [, , ['Cerca reforçada', 'Quem quiser entrar vai ter de bater mais que o dobro.'], ['Telhado de palha pronto', 'Dá sombra no calor, e os filhotes se escondem da águia embaixo dele.'], ['Rede pronta', 'A águia não alcança os filhotes, mas pode rasgar a rede.'], ['O domo está pronto!', `A águia não entra. Cabem mais ${M.CUR.lugar} animais na sua ilha.`]];

module.exports = {
  // [[x, z, nível, tamanho pago, rasgos na rede]…]
  fotoCur(c) { return c && c.cbt && c.cbt.length ? c.cbt.map(e => e.rg ? [e.x, e.z, e.nv, e.u, e.rg] : [e.x, e.z, e.nv, e.u]) : undefined; },
  mandaCur(il) { this.quemVe(il.i, { t: 'cb', i: il.i, l: this.fotoCur(il.conta) || [] }); },
  // o que está valendo (cobreCur, em mundo.js)
  cobertos(il) {
    const c = il.conta; if (!c || !c.cbt || !c.cbt.length) return {}; const Q = this.curral(il), ch = il.curS + '|' + c.cbt.map(e => [e.x, e.z, e.nv, e.u]).join(); if (il.cobS === ch) return il.cob; il.cobS = ch; return il.cob = M.cobreCur(Q, c.cbt);
  },
  nvCurral(il, k) { const e = k && this.cobertos(il)[k]; return e ? e.nv : 1; },
  // o nível da peça de cerca o: o do melhor curral que ela fecha
  nvCercaO(il, o) { if (!il.conta.cbt || !il.conta.cbt.length) return 1; const Q = this.curral(il), [a, b] = M.pontas(o), L = hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / L * .45, nz = -(b[0] - a[0]) / L * .45; let n = 1; for (const t of [.2, .5, .8]) for (const s of [1, -1]) n = Math.max(n, this.nvCurral(il, Q.em(a[0] + (b[0] - a[0]) * t + nx * s, a[1] + (b[1] - a[1]) * t + nz * s))); return n; },
  acaoCur(j, d, casa) {
    const nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (!casa || !casa.conta || j.modo !== 0 || !Number.isFinite(d.x) || !Number.isFinite(d.z) || hypot(casa.x + d.x - j.x, casa.z + d.z - j.z) > 30) return;
    const c = casa.conta, l = c.cbt || []; if (casa.atq && (casa.atq.f === 2 || casa.atq.f === 3)) return nao('Os piratas estão na ilha', 'Mexa no curral depois que eles forem embora.'); const Q = this.curral(casa), k = Q.em(d.x, d.z); if (!k && !d.r) return nao('A cerca está aberta', 'Feche a volta toda antes.');
    const e = l.filter(e => Q.em(e.x, e.z) === k && (k || hypot(e.x - d.x, e.z - d.z) < 14)).sort((a, b) => b.nv - a.nv || hypot(a.x - d.x, a.z - d.z) - hypot(b.x - d.x, b.z - d.z))[0], u = !k ? 0 : M.unidCur(Q.l[k - 1].length), livre = this.eDono(j.conta);
    if (d.r) { if (!e) return; const v = e.f ? {} : { ...M.custoCur(e.nv, e.u) }; if (!e.f) for (const k in M.CUR.fixo[e.nv]) v[k] = (v[k] || 0) + M.CUR.fixo[e.nv][k]; if (!this.devolveTudo(j.conta, v)) return nao('O material não cabe', 'Libere espaço na mochila ou nos baús antes de desmontar.'); const n = e.nv; delete e.rg; if (n > 2) e.nv--; else l.splice(l.indexOf(e), 1); nao(`${M.CUR.n[n][0].toUpperCase() + M.CUR.n[n].slice(1)}: desmontado`, e.f ? '' : 'O material voltou para os baús e a mochila.'); }
    else {
      const q = M.mudaCur(e, u); if (!q) return nao('Já está no nível máximo'); const p = M.podeCur(casa.m, casa.pc, n => casa.hp[n] > 0, M.presentes(c.mv, mascara(c)), Q, k, q.nv); if (p) return nao('Não dá para fazer aqui', p); if (!livre && !this.paga(j.conta, q.c)) return nao('Falta material');
      if (q.rasgo) { delete e.rg; this.jogo.contas.suja(c); this.mudou(j, true); this.mandaCur(casa); return nao('Rede consertada', 'Segura a águia de novo.'); }
      if (e) { e.nv = q.nv; delete e.rg; e.u = Math.max(u, e.u); if (livre) e.f = 1; } else { const f = M.formaCur(Q, k); l.push({ x: r2(f.cx), z: r2(f.cz), nv: q.nv, u, ...(livre ? { f: 1 } : {}) }); } if (!q.maior) this.xp(j.conta, 15 * q.nv); nao(...(q.maior ? ['Curral aumentado', 'A parte nova da cerca também vale.'] : DIZ[q.nv]));
    }
    if (l.length) c.cbt = l; else delete c.cbt; this.jogo.contas.suja(c); this.mudou(j, true); this.mandaCur(casa);
  }
};
