'use strict';
/* o que a pessoa põe na ilha dela fora da casa: por enquanto, canteiros. Tudo fica em c.co = [{ id, k (qual coisa, em M.COISAS), x, z, r, p (o que está plantado), g (segundos já crescidos), t (quando g foi contado), w (regado) }].
   As sementes ficam em c.sem = { milho: 3, … }, fora da mochila, e não se perdem na morte.
   A planta cresce mesmo com a pessoa fora do jogo: com água, no tempo de M.PLANTA; sem água, na metade da velocidade. Quem colhe, rega e planta: o dono e o grupo dele.
   HORTA=vezes mais rápido, no ambiente, é para testar. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, random, floor, min, max, round } = Math, r2 = v => round(v * 100) / 100, RAPIDO = +process.env.HORTA || 1;
const { mascara, bauDe } = require('./contas.js'), { vazioB } = require('./baus.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const cresceu = (o, ag) => min(M.PLANTA[o.p].T, o.g + (ag - o.t) / 1000 * (o.w ? 1 : .5) * (M.COISAS[o.k].rap || 1) * RAPIDO), pronta = (o, ag) => !!o.p && cresceu(o, ag) >= M.PLANTA[o.p].T;

/* tanque de chuva: g: quanto tem de água (0 a 1); t: até quando foi contado; ra: até quando as bicas aparecem abertas. Enche com a chuva e rega sozinho o que estiver seco por perto, na ordem em que a água chega.
   Também vale com a pessoa fora do jogo: ao olhar, refaz a chuva desde a última vez (no máximo 2 dias). Devolve true se regou alguma coisa */
function acertaTanques(c, ag) {
  const l = c.co ? c.co.filter(o => o.k === 'tanque') : []; if (!l.length) return false; const T = M.COISAS.tanque, D = M.DUR * 1000; for (const o of l) if (!(o.t > 0)) { o.t = ag; o.g = o.g || 0; }
  let secas = c.co.filter(v => v.p && !v.w), regou = false, t = max(min(...l.map(o => o.t)), ag - 2 * 864e5);
  const rega = em => { if (!secas.length) return; for (const o of l) for (const v of secas) { if (v.w || o.g < T.gole || hypot(v.x - o.x, v.z - o.z) > T.rg) continue; const q = max(em, v.t); if (q > ag || pronta(v, q)) continue; v.g = cresceu(v, q); v.t = q; v.w = 1; o.g -= T.gole; o.ra = q + 7000; regou = true; } secas = secas.filter(v => !v.w); };
  rega(t); while (t < ag) { const s = floor(t / D), fim = min(ag, (s + 1) * D); if (!M.chove(s)) { t = fim; continue; } if (!secas.length && l.every(o => o.g >= 1)) break; const p = min(fim, t + 10000), q = M.chuvaEm((t + p) / 2000) * (p - t) / 1000 / T.enche * RAPIDO; for (const o of l) o.g = min(1, o.g + q); t = p; rega(t); }
  rega(ag); for (const o of l) o.t = ag; return regou;
}

module.exports = {
  fotoCo(c, ag = Date.now()) { acertaTanques(c, ag); return (c.co || []).map(o => M.ehCerca(o) ? [o.id, o.k, o.x, o.z, o.r, 0, o.g, 0] : o.k === 'tanque' ? [o.id, o.k, o.x, o.z, o.r, 0, r2(o.g), ag < (o.ra || 0) ? 1 : 0] : [o.id, o.k, o.x, o.z, o.r, o.p || 0, o.p ? round(cresceu(o, ag)) : 0, o.w ? 1 : 0, ...(o.a ? [o.a] : [])]); },
  // uma vez por segundo: só avisa quando regou, quando as bicas abrem ou fecham e a cada 3% de água
  passoTanques(il, ag) { const c = il.conta; if (!c.co || !c.co.some(o => o.k === 'tanque')) return; const r = acertaTanques(c, ag), s = c.co.filter(o => o.k === 'tanque').map(o => round(o.g * 33) + (ag < (o.ra || 0) ? 'w' : '')).join(); if (r || s !== il.tqS) { il.tqS = s; this.jogo.contas.suja(c); this.mandaCo(il); } },
  mandaCo(il) { this.quemVe(il.i, { t: 'hr', i: il.i, l: this.fotoCo(il.conta) }); },
  daSemente(j, k, n = 1) { const c = j.conta; c.sem = c.sem || {}; c.sem[k] = min(99, (c.sem[k] || 0) + n); manda(j, { t: 'sm', k, n }); this.mudou(j); },
  // achada em um arbusto ou em uma caixa
  achaSemente(j, l, em) { if (random() < em) this.daSemente(j, l[floor(random() * l.length)]); },
  // o canteiro que a pessoa pode mexer: na ilha dela ou na de alguém do grupo
  canteiro(j, id, r = 3.6) { for (const il of this.ils) { const c = il.conta; if (!c || !c.co || !c.co.length || hypot(j.x - il.x, j.z - il.z) > 70 || c !== j.conta && !this.jogo.noGrupo(j.conta, c)) continue; const o = c.co.find(o => o.id === id); if (o && M.COISAS[o.k].horta && hypot(j.x - il.x - o.x, j.z - il.z - o.z) < r) return { il, c, o }; } return null; },
  // põe uma coisa na própria ilha. Devolve true se coube
  poeCoisa(j, casa, k, x, z, r, g, an = 0) {
    const c = j.conta; c.co = c.co || []; const e = this.regraO(c, () => M.podeCoisa(casa.m, casa.pc, n => casa.hp[n] > 0, M.presentes(c.mv, mascara(c), c.co), bauDe(c), c.co, k, x, z, r, g, an, this.jogo.gente(c).length)).e; if (e) { manda(j, { t: 'av', a: e, b: '' }); return false; }
    c.coN = (c.coN || 0) + 1; c.co.push({ id: c.coN, k, x: r2(x), z: r2(z), r: M.COISAS[k].cerca ? round(r % (Math.PI * 2) * 1e4) / 1e4 : r2(r % (Math.PI * 2)), ...(M.COISAS[k].cerca ? { g: r2(g || M.COISAS[k].l * 2) } : {}), ...(an ? { a: an } : {}) }); if (M.COISAS[k].cerca) this.fechou(j, casa); this.limpaLugar(j, casa); if (M.COISAS[k].horta && !c.sem) { this.daSemente(j, 'milho', 4); manda(j, { t: 'av', a: 'Você ganhou 4 sementes de milho', b: 'Chegue perto da terra para plantar.' }); } if (k === 'cama') { const n = c.co.filter(o => o.k === 'cama').length; c.cama = c.coN; manda(j, { t: 'av', a: n > 1 ? 'Outra cama pronta' : 'Cama pronta', b: n > 1 && !c.mora && n <= M.MORA ? 'Agora cabe mais um morador: chame um amigo, na tela Amigos.' : 'Quando você cair, acorda do lado dela.' }); } if (M.COISAS[k].de) manda(j, { t: 'av', a: `${M.COISAS[k].n}: ${c.co.filter(o => o.k === k).length + 1} de ${M.OFMAX}`, b: M.COISAS[k].of ? 'Cada uma tem a sua fila.' : '' }); if (k === 'bau2') manda(j, { t: 'av', a: `Baú ${M.nBaus(c.co)} de ${M.limBaus(this.jogo.gente(c).length)}`, b: 'Cada um guarda as suas coisas. Para fabricar, vale o que há em todos.' }); this.mudou(j); this.mandaCo(casa); return true;
  },
  // a cerca mudou: fechou ou abriu algum pedaço?
  fechou(j, il) {
    const c = il.conta, antes = il.cur || M.currais(null), Q = this.curral(il), tinha = !!c.feitos.curral, tem = Q.l.length > 0, av = (a, b) => manda(j, { t: 'av', a, b }); if (tem) c.feitos.curral = 1; else delete c.feitos.curral; if (tem !== tinha) this.jogo.conta(j);
    if (Q.l.length > antes.l.length || tem && !tinha) { const k = Q.l.length - 1, a = round(Q.l[k].length / 4), po = Q.p.some(p => p.length); av(`A cerca fechou: ${a} m²`, po ? 'Leve os animais com a corda, ou ponha comida e água no cocho lá dentro.' : 'Falta uma porteira para entrar e sair.'); } else if (Q.l.length < antes.l.length) av('A cerca abriu', 'Os animais de dentro podem sair.');
  },
  // molha o que está plantado na terra arada perto da pessoa. Devolve quantas
  regaTerra(j, il) { const ag = Date.now(); let n = 0; for (const v of il.conta.co || []) if (v.p && !v.w && !pronta(v, ag) && hypot(j.x - il.x - v.x, j.z - il.z - v.z) < 4.5) { v.g = cresceu(v, ag); v.t = ag; v.w = 1; n++; } return n; },
  acaoHorta(j, d) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => manda(j, { t: 'av', a, b }), casa = c.lugar && c.lugar.mar === this ? this.ils[c.lugar.i] : null; if (j.modo !== 0) return;
    if (d.a === 'pc') {                                             // pôr uma coisa na própria ilha
      const T = Object.hasOwn(M.COISAS, d.k) && M.COISAS[d.k]; if (!casa || !T || ![d.x, d.z, d.r].every(Number.isFinite) || hypot(j.x - casa.x - d.x, j.z - casa.z - d.z) > 16) return; c.co = c.co || [];
      if (d.k === 'arado') return; if (T.muda) { if (!c.feitos.pa) return nao('Falta a pá', 'Faça na tela Criar, em Ferramentas.'); this.poeMuda(j, casa, T.muda, d.x, d.z); return; } const item = M.MOVI.includes(d.k) && { ['m_' + d.k]: 1 }, usa = item && c.inv['m_' + d.k] + c.bau['m_' + d.k] > 0, dono = !usa && this.eDono(c); if (!dono && !usa) for (const k in T.c) if (c.inv[k] + c.bau[k] < T.c[k]) return nao('Falta material'); if (T.de && !c.feitos[T.de]) return nao('Faça a primeira antes', 'Na tela Criar.'); if (this.poeCoisa(j, casa, d.k, d.x, d.z, d.r, Number.isFinite(d.g) ? d.g : undefined, d.n === 1 || d.n === 2 ? d.n : 0)) { if (dono) c.co[c.co.length - 1].gr = 1; else this.paga(c, usa ? item : T.c); this.mudou(j); } return;      // terra arada só com a enxada
    }
    if (d.a === 'cn') { const o = casa && (c.co || []).find(o => o.k === 'cama' && o.id === d.id); if (!o || hypot(j.x - casa.x - o.x, j.z - casa.z - o.z) > 5) return; c.cama = o.id; nao('Esta é a sua cama', 'Quando você cair, acorda aqui.'); return this.mudou(j); }
    if (d.a === 'tc') {                                             // tirar: o material volta, e a semente de quem estava crescendo também
      const k = casa && c.co ? c.co.findIndex(o => o.id === d.id) : -1; if (k < 0) return; const o = c.co[k]; if (hypot(j.x - casa.x - o.x, j.z - casa.z - o.z) > 16) return; if (pronta(o, ag)) return nao('Colha antes de remover'); if (o.k === 'cama' && c.dc.mor.length && c.co.filter(q => q.k === 'cama').length <= c.dc.mor.length + 1) return nao('Alguém dorme nesta cama', 'Quem mora na ilha precisa de uma cama.'); if (o.k === 'bau2') { if (this.arrombado(casa)) return nao('Estão arrombando seu baú!'); if (!vazioB(c, o.id)) return nao('O baú tem coisas dentro', 'Esvazie antes de remover.'); } if (M.COISAS[o.k].of) { if (!this.ofVazia(c, o.id) || !this.fogoVazio(c, o.id)) return nao('Ainda tem coisa nela', 'Espere terminar e pegue o que ficou pronto.'); if (c.of) delete c.of[o.id]; if (c.fgs) delete c.fgs[o.id]; } c.co.splice(k, 1); if (M.ehCerca(o)) this.fechou(j, casa); if (M.MOVI.includes(o.k)) this.da(j, { ['m_' + o.k]: 1 }); else if (!o.gr) this.da(j, M.COISAS[o.k].c); if (o.p) this.daSemente(j, o.p); this.mudou(j); return this.mandaCo(casa);
    }
    if (d.a === 'mc') {                                             // mudar um móvel de lugar (cama, baú, luzes, placa, tanque, segunda bancada): ele é o mesmo, com o que tem dentro
      const o = casa && (c.co || []).find(o => o.id === d.id), T = o && M.COISAS[o.k]; if (!o || T.cerca || T.horta || T.muda || ![d.x, d.z, d.r].every(Number.isFinite) || hypot(j.x - casa.x - o.x, j.z - casa.z - o.z) > 40 || hypot(j.x - casa.x - d.x, j.z - casa.z - d.z) > 16) return;
      if (o.k === 'bau2') { if (this.arrombado(casa)) return nao('Estão arrombando seu baú!'); if (casa.atq && (casa.atq.f === 2 || casa.atq.f === 3)) return nao('Os piratas estão na ilha!', 'Defenda o baú onde ele está.'); }
      const an = d.n === 1 || d.n === 2 ? d.n : 0, co = c.co.filter(q => q !== o), e = this.regraO(c, () => M.podeCoisa(casa.m, casa.pc, n => casa.hp[n] > 0, M.presentes(c.mv, mascara(c), co), bauDe(c), co, o.k, d.x, d.z, d.r, undefined, an, this.jogo.gente(c).length)).e; if (e) return nao(e);
      o.x = r2(d.x); o.z = r2(d.z); o.r = r2(d.r % (Math.PI * 2)); if (an) o.a = an; else delete o.a; this.limpaLugar(j, casa); this.mudou(j, true); return this.mandaCo(casa);
    }
    if (d.a === 'tq') {                                             // beber do tanque: gasta um gole. Vale em qualquer ilha. O cantil só enche no coletor da própria ilha
      for (const il of this.ils) { const o = il.conta && il.conta.co && hypot(j.x - il.x, j.z - il.z) < 70 && il.conta.co.find(o => o.k === 'tanque' && hypot(j.x - il.x - o.x, j.z - il.z - o.z) < 3.8); if (!o) continue;
        if (c.corpo.s > 97) return; acertaTanques(il.conta, ag); if (o.g < M.COISAS.tanque.gole) return nao('Tanque vazio', 'Ele enche quando chove.');
        o.g -= M.COISAS.tanque.gole; c.corpo.s = 100; this.mostraCorpo(j); this.mudou(j); this.jogo.contas.suja(il.conta); return this.mandaCo(il); } return;
    }
    if (d.a === 'rg' && Number.isInteger(d.n)) {                      // regar mudas de árvore: um gole molha as que crescem em volta, e a terra arada também
      const il = Number.isInteger(d.i) && this.ils[d.i], c2 = il && il.conta; if (!c2 || !il.m || c2 !== c.dc && !this.jogo.noGrupo(c, c2)) return; if (!c.feitos.cantil || !((c.agua | 0) > 0)) return nao('Cantil vazio', 'Encha no coletor de chuva da sua ilha.');
      const m = this.regaMudas(j, il), n = this.regaTerra(j, il); if (!m && !n) return; c.agua--; this.mudou(j); manda(j, { t: 'rg', n: m + n }); if (n) this.mandaCo(il); return;
    }
    const q = this.canteiro(j, d.id, 7); if (!q) return; const { il, c: dono, o } = q, muda = () => { this.jogo.contas.suja(dono); this.mandaCo(il); };
    if (d.a === 'pl') {                                             // plantar
      if (o.p || !Object.hasOwn(M.PLANTA, d.s) || !(c.sem && c.sem[d.s] > 0)) return; c.sem[d.s]--; o.p = d.s; o.g = 0; o.t = ag; o.w = 0; this.mudou(j); return muda();
    }
    if (d.a === 'rg') {                                             // regar: um gole do cantil molha todos os canteiros em volta
      if (!c.feitos.cantil || !((c.agua | 0) > 0)) return nao('Cantil vazio', 'Encha no coletor de chuva da sua ilha.'); const n = this.regaTerra(j, il) + this.regaMudas(j, il); if (!n) return; c.agua--; this.mudou(j); manda(j, { t: 'rg', n }); return muda();
    }
    if (d.a === 'hc') {                                             // colher tudo que está pronto por perto
      let n = 0; const da = {}; for (const v of dono.co) if (pronta(v, ag) && (v === o || hypot(j.x - il.x - v.x, j.z - il.z - v.z) < 3.4)) { const P = M.PLANTA[v.p]; for (const k in P.da) da[k] = (da[k] || 0) + P.da[k]; const s = v.p; this.daSemente(j, s, 1 + (random() < .1 ? 1 : 0)); v.p = v.g = v.t = v.w = undefined; n++; } if (!n) return;
      this.da(j, da); this.colheu(j, da); this.xp(c, 4 * n); this.mudou(j); return muda();
    }
  }
};
