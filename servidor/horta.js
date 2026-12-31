'use strict';
/* o que a pessoa põe na ilha dela fora da casa: por enquanto, canteiros. Tudo fica em c.co = [{ id, k (qual coisa, em M.COISAS), x, z, r, p (o que está plantado), g (segundos já crescidos), t (quando g foi contado), w (regado) }].
   As sementes ficam em c.sem = { milho: 3, … }: ocupam quadrados da mochila, 20 em cada (eqbase.js), e não se perdem na morte.
   A planta cresce mesmo com a pessoa fora do jogo: com água, no tempo de M.PLANTA; sem água, na metade da velocidade. Quem colhe, rega e planta: o dono e o grupo dele.
   HORTA=vezes mais rápido, no ambiente, é para testar. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, random, floor, min, max, round } = Math, r2 = v => round(v * 100) / 100, RAPIDO = +process.env.HORTA || 1;
const { mascara, bauDe } = require('./contas.js'), { vazioB } = require('./baus.js'), { poeSem, cabeSem } = require('./eqbase.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const cresceu = (o, ag) => min(M.PLANTA[o.p].T, o.g + (ag - o.t) / 1000 * (o.w ? 1 : .5) * (M.COISAS[o.k].rap || 1) * RAPIDO), pronta = (o, ag) => !!o.p && cresceu(o, ag) >= M.PLANTA[o.p].T;

/* tanque de chuva: g: quanto tem de água (0 a 1); t: até quando foi contado. Só enche com a chuva: quem usa a água é a pessoa, com o balde (dono, 30/12; antes regava sozinho). Também vale com ela fora do jogo: ao olhar, refaz a chuva desde a última vez (no máximo 2 dias) */
function acertaTanques(c, ag) {
  const l = c.co ? c.co.filter(o => o.k === 'tanque') : []; if (!l.length) return; const T = M.COISAS.tanque, D = M.DUR * 1000; for (const o of l) if (!(o.t > 0)) { o.t = ag; o.g = o.g || 0; }
  let t = max(min(...l.map(o => o.t)), ag - 2 * 864e5); while (t < ag) { const s = floor(t / D), fim = min(ag, (s + 1) * D); if (!M.chove(s)) { t = fim; continue; } if (l.every(o => o.g >= 1)) break; const p = min(fim, t + 10000), q = M.chuvaEm((t + p) / 2000) * (p - t) / 1000 / T.enche * RAPIDO; for (const o of l) o.g = min(1, o.g + q); t = p; } for (const o of l) o.t = ag;
}

module.exports = {
  fotoCo(c, ag = Date.now()) { acertaTanques(c, ag); return (c.co || []).map(o => M.ehCerca(o) ? [o.id, o.k, o.x, o.z, o.r, 0, o.g, 0] : o.k === 'tanque' ? [o.id, o.k, o.x, o.z, o.r, 0, r2(o.g), 0] : o.k === 'canhaod' ? [o.id, o.k, o.x, o.z, o.r, 0, o.b | 0, o.m ? 1 : 0, 0, Math.ceil(o.v ?? 100)] : [o.id, o.k, o.x, o.z, o.r, o.p || 0, o.p ? round(cresceu(o, ag)) : 0, o.w ? 1 : 0, ...(o.a ? [o.a] : [])]); },
  // uma vez por segundo: só avisa a cada 3% de água
  passoTanques(il, ag) { const c = il.conta; if (!c.co || !c.co.some(o => o.k === 'tanque')) return; acertaTanques(c, ag); const s = c.co.filter(o => o.k === 'tanque').map(o => round(o.g * 33)).join(); if (s !== il.tqS) { il.tqS = s; this.jogo.contas.suja(c); this.mandaCo(il); } },
  mandaCo(il) { this.quemVe(il.i, { t: 'hr', i: il.i, l: this.fotoCo(il.conta) }); },
  // o que não cabe na mochila cai no chão, como os itens
  daSemente(j, k, n = 1) { const c = j.conta, q = min(n, cabeSem(c, k)); if (q > 0) { poeSem(c, k, q); manda(j, { t: 'sm', k, n: q }); } if (q < n) { this.derruba(j, {}, undefined, undefined, { [k]: n - q }); manda(j, { t: 'cheia', g: {} }); } this.mudou(j); },
  // achada em um arbusto ou em uma caixa
  achaSemente(j, l, em) { if (random() < em) this.daSemente(j, l[floor(random() * l.length)]); },
  // o canteiro que a pessoa pode mexer: na ilha dela ou na de alguém do grupo
  canteiro(j, id, r = 3.6) { for (const il of this.ils) { const c = il.conta; if (!c || !c.co || !c.co.length || hypot(j.x - il.x, j.z - il.z) > 70 || c !== j.conta && !this.jogo.noGrupo(j.conta, c)) continue; const o = c.co.find(o => o.id === id); if (o && M.COISAS[o.k].horta && hypot(j.x - il.x - o.x, j.z - il.z - o.z) < r) return { il, c, o }; } return null; },
  // põe uma coisa na própria ilha. Devolve true se coube
  poeCoisa(j, casa, k, x, z, r, g, an = 0) {
    const c = j.conta; c.co = c.co || []; const e = this.regraO(c, () => M.podeCoisa(casa.m, casa.pc, n => casa.hp[n] > 0, M.presentes(c.mv, mascara(c), c.co), bauDe(c), c.co, k, x, z, r, g, an, this.jogo.gente(c).length)).e; if (e) { manda(j, { t: 'av', a: e, b: '' }); return false; }
    c.coN = (c.coN || 0) + 1; c.co.push({ id: c.coN, k, x: r2(x), z: r2(z), r: M.COISAS[k].cerca ? round(r % (Math.PI * 2) * 1e4) / 1e4 : r2(r % (Math.PI * 2)), ...(M.COISAS[k].cerca ? { g: r2(g || M.COISAS[k].l * 2) } : {}), ...(an ? { a: an } : {}) }); if (M.COISAS[k].cerca) this.fechou(j, casa); this.limpaLugar(j, casa); if (M.COISAS[k].horta && !c.sem) { this.daSemente(j, 'milho', 4); manda(j, { t: 'av', a: 'Você ganhou 4 sementes de milho', b: 'Chegue perto da terra para plantar.' }); } if (k === 'cama') { const n = c.co.filter(o => o.k === 'cama').length; c.cama = c.coN; manda(j, { t: 'av', a: n > 1 ? 'Outra cama pronta' : 'Cama pronta', b: n > 1 && !c.mora && n <= M.MORA ? 'Agora cabe mais um morador: chame um amigo, na tela Amigos.' : 'Quando você cair, acorda do lado dela.' }); } if (M.COISAS[k].de) manda(j, { t: 'av', a: `${M.COISAS[k].n}: ${c.co.filter(o => o.k === k).length + 1} de ${M.OFMAX}`, b: M.COISAS[k].of ? 'Cada uma tem a sua fila.' : '' }); if (k === 'bau2') this.voltaNivel(c, c.coN); if (k === 'bau2') manda(j, { t: 'av', a: `Baú ${M.nBaus(c.co)} de ${M.BAUS}`, b: 'Cada um guarda as suas coisas. Para fabricar, vale o que há em todos.' }); this.mudou(j); this.mandaCo(casa); return true;
  },
  // a cerca mudou: fechou ou abriu algum pedaço?
  fechou(j, il) {
    const c = il.conta, antes = il.cur || M.currais(null), Q = this.curral(il), tinha = !!c.feitos.curral, tem = Q.l.length > 0, av = (a, b) => manda(j, { t: 'av', a, b }); if (tem) c.feitos.curral = 1; else delete c.feitos.curral; if (tem !== tinha && j) this.jogo.conta(j);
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
      const k = casa && c.co ? c.co.findIndex(o => o.id === d.id) : -1; if (k < 0) return; const o = c.co[k]; if (hypot(j.x - casa.x - o.x, j.z - casa.z - o.z) > 16) return; if (pronta(o, ag)) return nao('Colha antes de remover'); if (o.k === 'cama' && c.dc.mor.length && c.co.filter(q => q.k === 'cama').length <= c.dc.mor.length + 1) return nao('Alguém dorme nesta cama', 'Quem mora na ilha precisa de uma cama.'); if (o.k === 'bau2') { if (this.arrombado(casa)) return nao('Estão arrombando seu baú!'); if (!vazioB(c, o.id)) return nao('O baú tem coisas dentro', 'Esvazie antes de remover.'); this.guardaNivel(c, o.id); } if (M.COISAS[o.k].of) { if (!this.ofVazia(c, o.id) || !this.fogoVazio(c, o.id)) return nao('Ainda tem coisa nela', 'Espere terminar e pegue o que ficou pronto.'); if (c.of) delete c.of[o.id]; if (c.fgs) delete c.fgs[o.id]; } c.co.splice(k, 1); if (M.ehCerca(o)) this.fechou(j, casa); if (M.MOVI.includes(o.k)) this.da(j, { ['m_' + o.k]: 1 }); else if (!o.gr) this.da(j, M.COISAS[o.k].c); if (o.b > 0) this.da(j, { bala: o.b }); if (o.p) this.daSemente(j, o.p); this.mudou(j); return this.mandaCo(casa);
    }
    if (d.a === 'mc') {                                             // mudar um móvel de lugar (cama, baú, luzes, placa, tanque, segunda bancada): ele é o mesmo, com o que tem dentro
      const o = casa && (c.co || []).find(o => o.id === d.id), T = o && M.COISAS[o.k]; if (!o || T.cerca || T.horta || T.muda || ![d.x, d.z, d.r].every(Number.isFinite) || hypot(j.x - casa.x - o.x, j.z - casa.z - o.z) > 40 || hypot(j.x - casa.x - d.x, j.z - casa.z - d.z) > 16) return;
      if (o.k === 'bau2') { if (this.arrombado(casa)) return nao('Estão arrombando seu baú!'); if (casa.atq && (casa.atq.f === 2 || casa.atq.f === 3)) return nao('Os piratas estão na ilha!', 'Defenda o baú onde ele está.'); if (!vazioB(c, o.id)) return nao('O baú tem coisas dentro', 'Esvazie antes de mudar de lugar.'); }
      const an = d.n === 1 || d.n === 2 ? d.n : 0, co = c.co.filter(q => q !== o), e = this.regraO(c, () => M.podeCoisa(casa.m, casa.pc, n => casa.hp[n] > 0, M.presentes(c.mv, mascara(c), co), bauDe(c), co, o.k, d.x, d.z, d.r, undefined, an, this.jogo.gente(c).length)).e; if (e) return nao(e);
      o.x = r2(d.x); o.z = r2(d.z); o.r = r2(d.r % (Math.PI * 2)); if (an) o.a = an; else delete o.a; this.limpaLugar(j, casa); this.mudou(j, true); return this.mandaCo(casa);
    }
    if (d.a === 'tq') {                                             // encher um balde no tanque da própria ilha, ou na de amigo e do grupo. j.bal: está com o balde cheio
      if (j.bal || j.modo !== 0) return; const T = M.COISAS.tanque;
      for (const il of this.ils) { const o = il.conta && il.conta.co && hypot(j.x - il.x, j.z - il.z) < 70 && il.conta.co.find(o => o.k === 'tanque' && hypot(j.x - il.x - o.x, j.z - il.z - o.z) < 3.8); if (!o) continue;
        if (il.conta !== c.dc && !this.jogo.contas.saoAmigos(c, il.conta) && !this.jogo.noGrupo(c, il.conta)) return nao('Este tanque é de ' + il.conta.n); acertaTanques(il.conta, ag); if (o.g < T.gole) return nao('Tanque vazio', 'Ele enche quando chove.');
        o.g = max(0, o.g - T.gole); j.bal = 1; if (j.d) { this.poeTxt(j); j.mudou = true; } manda(j, { t: 'bal', v: 1 }); this.jogo.contas.suja(il.conta); return this.mandaCo(il); } return;
    }
    if (d.a === 'bj') return this.jogaBalde(j);
    if (d.a === 'rg') return nao('Agora é com o balde', 'Encha no tanque de chuva e jogue na planta.');      // o cantil só serve para beber (dono, 30/12). Quem ainda manda isto é a página antiga
    const q = this.canteiro(j, d.id, 7); if (!q) return; const { il, c: dono, o } = q, muda = () => { this.jogo.contas.suja(dono); this.mandaCo(il); };
    if (d.a === 'pl') {                                             // plantar
      if (o.p || !Object.hasOwn(M.PLANTA, d.s) || !(c.sem && c.sem[d.s] > 0)) return; poeSem(c, d.s, -1); o.p = d.s; o.g = 0; o.t = ag; o.w = 0; this.mudou(j); return muda();
    }
    if (d.a === 'hc') {                                             // colher tudo que está pronto por perto
      let n = 0; const da = {}; for (const v of dono.co) if (pronta(v, ag) && (v === o || hypot(j.x - il.x - v.x, j.z - il.z - v.z) < 3.4)) { const P = M.PLANTA[v.p]; for (const k in P.da) da[k] = (da[k] || 0) + P.da[k]; const s = v.p; this.daSemente(j, s, 1 + (random() < .1 ? 1 : 0)); v.p = v.g = v.t = v.w = undefined; n++; } if (!n) return;
      this.maisPet(da, this.petCom(c, 'colhe') + this.petCasa(c, 'colheita')); this.da(j, da); this.colheu(j, da); this.xp(c, 4 * n); this.mudou(j); return muda();
    }
  }
};
