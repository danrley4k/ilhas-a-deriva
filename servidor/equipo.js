'use strict';
/* equipamento: criar (em qualquer lugar), gastar, quebrar, largar, guardar, consertar e melhorar. As listas (EQUIP, RARO_EQ, melhoraEq) estão em mundo.js e a parte da conta, em eqbase.js.
   Quando a pessoa morre, cada equipamento que está com ela (em uso ou na mochila) tem CAI de chance de cair no chão, sorteado um por um; o que fica não gasta nada (30/12).
   Qualquer um que chega a 1 quebra de vez e some: conserte antes. (Os incomuns e raros que já estavam quebrados na mochila antes dessa regra continuam lá, para consertar.) Bigorna: a forja de qualquer ilha (paga com material) ou o Mestre Bigorna, no Navio Mercante (paga com moedas).
   Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { sinc, poe, novo, sorteia, linha, inteiro } = require('./eqbase.js'), raros = require('./raros.js'), { EQ_T, vagos, acerta } = require('./baus.js'), { hypot, random, ceil, max, floor } = Math, CAI = .5;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const cheia = c => M.usados(c.inv, c.feitos) >= M.quadrados(c.feitos);

module.exports = {
  // entra na mochila; já fica equipado se não houver outro da família em uso ou se for melhor que ele
  ganhaEq(j, e) { const c = j.conta, f = M.EQUIP[e.k].f, nv = k => M.EQUIP[k].nv || 0; c.eq.push(e); if (inteiro(e) && !c.eq.some(o => o !== e && o.on && M.EQUIP[o.k].f === f && nv(o.k) >= nv(e.k))) poe(c, e); else sinc(c); this.mudou(j, true); if (M.EQUIP[e.k].v) this.veste(j); },
  // mudou de roupa: os outros veem na hora, mesmo com a pessoa parada
  veste(j) { if (j.d) { this.poeTxt(j); j.mudou = true; } },
  fazEq(j, k) {
    const c = j.conta, o = M.OBRAS[k], E = M.EQUIP[k], nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (j.modo === 2 || o.esp || M.FORNO[k]) return; const l = c.lugar, casa = l && l.mar === this ? this.ils[l.i] : null, em = !!casa && hypot(j.x - casa.x, j.z - casa.z) < casa.m.r * 1.35;
    const f = E.f, veste = E.v && !c.eq.some(q => q.on && M.EQUIP[q.k].f === f); const inv = { ...c.inv }; for (const i in o.c) { if (inv[i] + (em ? c.bau[i] : 0) < o.c[i]) return nao('Falta material'); inv[i] = max(0, inv[i] - o.c[i]); }
    if (!veste && M.usados(inv, c.feitos) >= M.quadrados(c.feitos)) return nao('Mochila cheia', 'Libere um lugar para o equipamento novo.'); this.paga(c, o.c, !em);      // o lugar que o material deixou já conta
    const r = 0; c.eqF = c.eqF || {}; this.xp(c, c.eqF[k] ? 3 : 25); c.eqF[k] = 1; if (k === 'arco' && !c.arcoJa) { c.arcoJa = 1; c.fl = Math.min(M.FLECHA.max, c.fl + 8); } const e = sorteia(novo(c, k, r)); this.ganhaEq(j, e); raros.eq(c, e, 'criou'); manda(j, { t: 'ob', k, r, bn: e.bn });
  },
  // equipar, ou tirar do corpo
  usaEq(j, id) {
    const c = j.conta, e = c.eq.find(e => e.id === id); if (!e) return; if (e.on) { if (!M.EQUIP[e.k].v) return; if (cheia(c)) return manda(j, { t: 'av', a: 'Mochila cheia', b: '' }); e.on = 0; sinc(c); }
    else if (!inteiro(e)) return manda(j, { t: 'av', a: 'Está quebrado', b: 'Conserte na bigorna: na forja ou no Navio Mercante.' }); else poe(c, e); this.mudou(j, true); if (M.EQUIP[e.k].v) this.veste(j);
  },
  // o que está em uso gasta n
  gasta(j, k, n = 1) {
    const c = j.conta, e = c.eq && c.eq.find(e => e.on && e.k === k); if (!e || e.u === undefined) return; if (!M.EQUIP[k].v && random() < M.LUVA[M.roupa(c.feitos, 1)]) return; if (e.bn && e.bn[0] === 'u') { const v = M.BONUS[e.bn[1]].u; if (random() < v / (100 + v)) return; } if (random() < M.GASTA_CAL * this.calorDe(j, Date.now())) n++; const era = e.u, lim = ceil(M.durMax(e.k, e.r) * .1); e.u = max(1, e.u - n); j.sujo = true; this.jogo.contas.suja(c); if (e.u <= 1) this.quebra(j, e); else if (era > lim && e.u <= lim) manda(j, { t: 'qp', k: e.k, u: e.u });
  },
  quebra(j, e) { const c = j.conta, f = M.EQUIP[e.k].f; e.u = 1; e.on = 0; c.eq.splice(c.eq.indexOf(e), 1); const o = c.eq.find(o => o !== e && M.EQUIP[o.k].f === f && inteiro(o)); if (o && !c.eq.some(q => q.on && M.EQUIP[q.k].f === f)) poe(c, o); else sinc(c); manda(j, { t: 'qb', k: e.k, o: o ? 1 : undefined, s: 1, r: e.r || undefined }); this.mudou(j, true); if (M.EQUIP[e.k].v) this.veste(j); },
  // qual equipamento de verdade está fazendo o serviço
  qualEq(c, b) { const f = c.feitos; return b === 'espada' ? f.espada2 ? 'espada2' : 'espada' : b === 'especial' ? f.especial : b === 'machado' ? f.machado2 ? 'machado2' : 'machado' : b === 'arco' ? f.arcoal ? 'arcoal' : 'arco' : b === 'picareta' ? f.picaretag ? 'picaretag' : ['', 'picareta', 'picareta2', 'picareta3'][M.nvPic(f)] : b; },
  gastaArma(j, w) { const a = M.armaDe(j.conta.feitos, w); if (a !== 'soco') this.gasta(j, this.qualEq(j.conta, a)); },
  // cada golpe gasta uma peça só, sorteada entre as que a pessoa está vestindo
  // cada golpe que a pessoa leva gasta 1 de tudo o que ela veste, com o escudo (dono, 30/12)
  gastaCorpo(j) { for (const e of (j.conta.eq || []).filter(e => e.on && M.EQUIP[e.k].v && e.u !== undefined)) this.gasta(j, e.k); },
  // morreu: cada equipamento que gasta (arma, ferramenta, roupa) é sorteado sozinho para cair. Devolve os que saíram, para irem para a mochila no chão. O que estava em uso dá lugar ao reserva
  caiEq(j) {
    const c = j.conta, cai = this.salvaEq(j, (c.eq || []).filter(e => (e.u !== undefined || e.k === 'cantil') && random() < CAI)); if (!cai.length) return cai;
    c.eq = c.eq.filter(e => !cai.includes(e)); for (const e of cai) { const f = M.EQUIP[e.k].f; if (e.on && !c.eq.some(q => q.on && M.EQUIP[q.k].f === f)) { const o = c.eq.find(o => M.EQUIP[o.k].f === f && inteiro(o)); if (o) poe(c, o); } e.on = 0; e.dn = c.n; }
    sinc(c); this.mudou(j, true); this.veste(j); this.jogo.contas.suja(c); return cai;
  },
  /* ── chão e baú ── */
  largaEq(j, id) { const c = j.conta, i = c.eq.findIndex(e => e.id === id); if (i < 0 || j.modo === 1) return; const [e] = c.eq.splice(i, 1); e.on = 0; e.dn = c.n; if (inteiro(e)) { const o = c.eq.find(o => M.EQUIP[o.k].f === M.EQUIP[e.k].f && inteiro(o)); if (o && !c.eq.some(q => q.on && M.EQUIP[q.k].f === M.EQUIP[e.k].f)) poe(c, o); } sinc(c); this.mudou(j, true); if (M.EQUIP[e.k].v) this.veste(j); this.derruba(j, {}, undefined, e); },
  // pega do chão. id: o número que ele tem lá
  apanhaEq(j, id) {
    const v = this.dentro(j), c = j.conta; if (!v || !v.o || !v.o.eq) return this.janela(j); const i = v.o.eq.findIndex(e => e.id === id); if (i < 0) return this.janela(j); if (cheia(c)) { manda(j, { t: 'av', a: 'Mochila cheia', b: '' }); return false; }
    const [e] = v.o.eq.splice(i, 1); const n = Object.assign(novo(c, e.k, e.r, e.u), e.m || e.s ? { m: e.m, s: e.s } : {}, e.bn ? { bn: e.bn } : {}); this.ganhaEq(j, n); if (e.dn && e.dn !== c.n) raros.eq(c, n, 'pegou do chão (era de ' + e.dn + ')'); manda(j, { t: 'eqg', k: e.k, r: e.r, m: e.m || undefined, bn: e.bn }); this.vazioOuMostra(v); return true;
  },
  vazioOuMostra(v) { const o = v.o, vazia = !M.ITENS.some(k => v.it[k] > 0) && !(o.eq && o.eq.length) && !(o.sem && Object.keys(o.sem).length); if (v.caixa) return; if (vazia) this.tiraBolsa(o); else { if (o.s) this.todos({ t: 'bo', b: this.desenho(o) }); this.mostra(o); } },
  // d: 1 guarda no baú b da ilha, 0 pega dele. Quem mora junto conta os equipamentos à parte: número repetido ganha outro
  bauEq(j, id, d, b) {
    const c = j.conta, de = d ? c.eq : c.be, i = de.findIndex(e => e.id === id && (d || (e.b | 0) === b)); if (i < 0) return; if (!d && cheia(c)) return manda(j, { t: 'av', a: 'Mochila cheia', b: '' }); if (d && (c.be.length >= EQ_T || (acerta(c), vagos(c, b) < 1))) return manda(j, { t: 'av', a: 'Baú cheio', b: 'Use outro, ou suba o nível deste.' }); const [e] = de.splice(i, 1), pa = d ? c.be : c.eq; e.on = 0; delete e.b; if (d && b) e.b = b; while (pa.some(o => o.id === e.id)) e.id = c.eqN = max(c.eqN || 0, ...pa.map(o => o.id)) + 1;
    if (d) { c.be.push(e); const f = M.EQUIP[e.k].f, o = !c.eq.some(q => q.on && M.EQUIP[q.k].f === f) && c.eq.find(o => M.EQUIP[o.k].f === f && inteiro(o)); if (o) poe(c, o); else sinc(c); this.mudou(j, true); if (M.EQUIP[e.k].v) this.veste(j); } else this.ganhaEq(j, e);
  },
  // às vezes uma caixa do tesouro guarda um equipamento melhor que o comum
  achaEq(j) { const c = j.conta, l = ['machado', 'picareta', 'enxada', 'pa', 'lanca', 'arco', 'machado2', 'picareta2', 'espada', 'escudo', 'colete', 'capacete', 'calca', 'luvas', 'botas'], e = sorteia(novo(c, l[floor(random() * l.length)], random() < .2 ? 2 : 1)); raros.eq(c, e, 'achou em caixa do tesouro'); manda(j, { t: 'eqg', k: e.k, r: e.r, cx: 1, bn: e.bn }); if (cheia(c)) this.derruba(j, {}, undefined, e); else this.ganhaEq(j, e); },
  /* peça de armadura na caixa, pela dificuldade da ilha (dono, 30/12): fácil 10% de vir uma de cobre, média 5% ferro, difícil 2% ouro, muito difícil e caverna 0,5% diamante; ilha de evento, 0,5% do Colosso */
  achaPeca(j, il) {
    const q = il.m.ev ? 'colosso' : ['cobre', 'ferro', 'ouro', 'diamante'][il.df ?? M.difIlha(il.i)]; if (!q || random() >= (q === 'ferro' ? .05 : M.METAIS[q].ch)) return; const c = j.conta, l = q === 'ferro' ? ['capacetef', 'luvasf', 'armadura', 'calcaf', 'botasf'] : M.pecasM(q), e = sorteia(novo(c, l[floor(random() * 5)]));
    raros.eq(c, e, 'achou em caixa do tesouro'); manda(j, { t: 'eqg', k: e.k, r: e.r, cx: 1, bn: e.bn }); if (cheia(c)) this.derruba(j, {}, undefined, e); else this.ganhaEq(j, e);
  },
  /* ── bigorna ── na: a forja por perto; se não, precisa estar a bordo do navio ── */
  bigorna(j, id, na, sobe) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }), e = c.eq.find(e => e.id === id), nv = !na && this.aBordo(j); if (!e || e.u === undefined || !na && !nv) return; const mx = M.durMax(e.k, e.r), l = c.lugar, casa = l && l.mar === this ? this.ils[l.i] : null, em = !!casa && hypot(j.x - casa.x, j.z - casa.z) < casa.m.r * 1.35;
    if (sobe) { if (e.r >= 2) return; if (!inteiro(e)) return nao('Está quebrado', 'Conserte antes de melhorar.'); const q = M.melhoraEq(e.k, e.r); if ((c.moedas | 0) < q.m) return nao('Faltam moedas', 'Faça missões ou venda no Navio Mercante.'); if (!this.paga(c, q.c, !em)) return nao('Falta material'); c.moedas -= q.m; e.r++; e.u = M.durMax(e.k, e.r); this.xp(c, 10 * (e.r + 1)); }
    else { if (e.u >= mx) return; const q = M.consertoEq(e.k, e.r, e.u); if (nv) { if ((c.moedas | 0) < q.m) return nao('Faltam moedas', 'Faça missões ou venda alguma coisa.'); c.moedas -= q.m; } else if (!this.paga(c, q.c, !em)) return nao('Falta material'); e.u = mx; }
    if (!c.eq.some(o => o.on && M.EQUIP[o.k].f === M.EQUIP[e.k].f)) poe(c, e); else sinc(c); manda(j, { t: 'bg', k: e.k, r: e.r, s: sobe ? 1 : 0 }); this.mudou(j, true); if (M.EQUIP[e.k].v) this.veste(j);
  },
  /* aprimorar, só com o Mestre Bigorna. d: { id, l: usar a Lágrima de Fantasma, t: usar o Amuleto }. Deu errado: o que foi pago se perde; no +4 e no +5 a arma também perde um nível, a não ser com o amuleto (que só é gasto nessa hora) */
  aprimora(j, d) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }), e = c.eq.find(e => e.id === d.id); if (!e || !this.aBordo(j) || !M.MELF.includes(M.EQUIP[e.k].f)) return; const n = (e.m | 0) + 1, A = M.APRI[n]; if (!A) return;
    if (!e.r) return nao('Arma comum não se aprimora', 'Melhore para incomum antes.'); if (!inteiro(e)) return nao('Está quebrada', 'Conserte antes de aprimorar.'); if ((c.moedas | 0) < A.m) return nao('Faltam moedas', 'Faça missões ou venda no Navio Mercante.'); for (const k in A.r) if (this.temRaro(c, k, true) < A.r[k]) return nao('Falta ' + M.RAROS[k].n, M.RAROS[k].o + '.');
    const l = !!d.l && M.chanceM(e, false) < 1 && this.temRaro(c, 'lagrima', true) > 0, p = M.chanceM(e, l); c.moedas -= A.m; for (const k in A.r) this.tiraRaro(c, k, A.r[k], true); if (l) this.tiraRaro(c, 'lagrima', 1, true); const deu = random() < p; let am;
    if (deu) { e.m = n; delete e.s; this.xp(c, 15 * n); } else { e.s = (e.s | 0) + 1; if (A.cai) { if (d.t && this.temRaro(c, 'amuleto', true) > 0) { this.tiraRaro(c, 'amuleto', 1, true); am = 1; } else e.m = n - 2; } }
    sinc(c); if (deu && n >= 4) raros.poe(c, M.OBRAS[e.k].n + ' +' + n, 'aprimorou no Mestre Bigorna'); manda(j, { t: 'mel', id: e.id, k: e.k, r: e.r, n: e.m | 0, ok: deu ? 1 : 0, am }); this.mudou(j, true); this.jogo.contas.suja(c); this.veste(j); console.log('aprimorou:', c.n, e.k, '+' + n, deu ? 'deu certo' : 'deu errado');
    if (deu && n === 5) { const s = JSON.stringify({ t: 'av', a: `${c.n} fez uma arma +5!`, b: M.OBRAS[e.k].n + ', no Mestre Bigorna.' }); for (const m of this.jogo.mares.values()) for (const o of m.js.values()) if (o !== j) manda(o, s); }
  },
  /* ── enxada (a pá está em cavar.js) ── */
  ara(j, d) {
    const c = j.conta, l = c.lugar, casa = l && l.mar === this ? this.ils[l.i] : null, ag = Date.now(); if (!casa || j.modo !== 0 || !c.feitos.enxada || ag - j.golpe < 500 || ![d.x, d.z, d.r].every(Number.isFinite) || hypot(j.x - casa.x - d.x, j.z - casa.z - d.z) > 5) return; j.golpe = ag;
    if (this.poeCoisa(j, casa, 'arado', d.x, d.z, d.r)) this.gasta(j, 'enxada');
  }
};
module.exports.fotoEq = c => (c.eq || []).map(linha); module.exports.fotoBe = c => (c.be || []).map(linha);
