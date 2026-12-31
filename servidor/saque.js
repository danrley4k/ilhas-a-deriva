'use strict';
/* saquear a ilha de alguém, um baú de cada vez (regras novas do dono, 30/12).
   Arrombou, abre a janela com a mochila de um lado e o baú do outro, e a pessoa escolhe o que levar: até metade (M.PARTE_B) de cada item dele. Dos raros e dos equipamentos também sai metade, sorteada na hora de arrombar: o que sobra da divisão (um só, por exemplo) tem 50% de chance (dono, 30/12). O baú fica fechado por 8 horas para os outros: d.bsE = { baú: até quando }.
   d.rou é o saque em andamento naquela ilha: { b: [baús já abertos], q: [contas que roubaram], a: { baú: { item: quanto ainda dá para levar } }, e: { baú: [número de cada equipamento sorteado] }, em: hora do último }. Enquanto ele dura, quem arrombou pode abrir de novo o mesmo baú sem arrombar.
   O escudo que ligava depois do saque saiu do jogo (dono, 31/12): quem protege a ilha são os canhões de defesa (servidor/defesa.js). Cada pessoa, junto com o grupo dela, abre no máximo BAUS_S baús da mesma ilha a cada 8 horas: d.sqL = { conta: { t: quando abriu o primeiro, n: quantos } }.
   O saque termina quando já abriram BAUS_S baús (ou não sobra baú com alguma coisa) e a janela foi fechada, quando quem roubou vai embora, ou depois de VOLTA.
   A página diz qual baú (d.b); sem isso (página antiga), vale o mais perto. Quem está se vingando abre até os já arrombados (servidor/invasao.js). Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { bauDe } = require('./contas.js'), { acerta, ids } = require('./baus.js'), { novo } = require('./eqbase.js'), raros = require('./raros.js');
const { hypot, floor, min, max, ceil, random } = Math, HORA = 3600e3, ARROMBA = 6000, FECHA = 8 * HORA, BAUS_S = 3, VOLTA = 15 * 60e3;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const soma = o => { let n = 0; for (const k in o) n += o[k]; return n; };
// metade de n; a parte quebrada é sorteada
const sorteada = n => { const v = n * M.PARTE_B, i = floor(v); return i + (random() < v - i ? 1 : 0); };
// os equipamentos guardados no baú b da ilha d
const eqsDe = (d, b) => (d.be || []).filter(e => (e.b | 0) === b);
// o que dá para levar de um baú agora, e tem: se há o que tentar (não sorteia nada)
const parteDe = i => { const p = {}; for (const k of M.ITENS) { const n = M.ehRaro(k) ? sorteada(i[k] || 0) : floor((i[k] || 0) * M.PARTE_B); if (n) p[k] = n; } return p; };
const parteEq = l => { const v = [...l]; for (let i = v.length - 1; i > 0; i--) { const q = floor(random() * (i + 1)); [v[i], v[q]] = [v[q], v[i]]; } return v.slice(0, sorteada(v.length)).map(e => e.id); };
const temNo = (d, i, b) => eqsDe(d, b).length > 0 || M.ITENS.some(k => (i[k] || 0) >= (M.ehRaro(k) ? 1 : 1 / M.PARTE_B));
const fechado = (d, b, ag) => !!d.bsE && d.bsE[b] > ag;

module.exports = {
  // o baú da ilha il ao alcance de j: o de número b, ou o mais perto. -1: nenhum. Ninguém saqueia através da parede
  bauPerto(j, il, b) {
    const c = il.m && il.conta, p = c && bauDe(c); if (!p) return -1; let m = -1, md = 2.9; const h = j.d && Number.isFinite(j.d[2]) ? j.d[2] + 1 : undefined;
    for (const [id, x, z, an] of [[0, p[0], p[1], p[3] | 0], ...(c.co || []).filter(o => o.k === 'bau2').map(o => [o.id, o.x, o.z, o.a | 0])]) {
      if (Number.isInteger(b) && id !== b) continue; const d = hypot(j.x - il.x - x, j.z - il.z - z); if (d < md && this.mesmoAndar(j, il, x, z, an) && !M.tapado(il.pc, c.dn, j.x - il.x, j.z - il.z, x, z, h)) { md = d; m = id; }
    }
    return m;
  },
  noBauDe(j, il, b) { return this.bauPerto(j, il, b) >= 0; },
  // para a tela: os baús fechados e quantos minutos faltam
  bausFechados(d, ag) { const l = d.bsE ? Object.entries(d.bsE).filter(e => e[1] > ag && !(d.rou && d.rou.a && d.rou.a[e[0]])).map(([b, t]) => [+b, ceil((t - ag) / 60000)]) : []; return l.length ? l : undefined; },
  arromba(j, i, b) {
    if (!Number.isInteger(i) || i < 0 || i >= M.CASAS || j.modo !== 0 || j.arr) return; const il = this.ils[i], c = j.conta, ag = Date.now(), d = il.conta; if (!d || d === c.dc) return; const q = this.bauPerto(j, il, b); if (q < 0) return;
    const nao = (a, b = '') => manda(j, { t: 'av', a, b }), R = d.rou, vg = this.vinga(c, d);
    if (c.xp < M.INICIANTE) return nao('Você ainda é iniciante', `Junte ${M.INICIANTE} de experiência para poder saquear.`);
    if (d.xp < M.INICIANTE) return nao(d.n + ' é iniciante', 'Ilhas de iniciantes são protegidas.');
    if (this.jogo.noGrupo(c, d)) return nao(d.n + ' é do seu grupo', 'Quem está no grupo não se saqueia.');
    if (this.jogo.contas.saoAmigos(c, d)) return nao(d.n + ' é seu amigo', 'Amigos não se saqueiam.');
    if (this.escudoPara(c, d, ag)) return nao('Ilha protegida agora');
    if (R && R.a && R.a[q] && (R.q.includes(c.id) || R.q.some(id => { const o = this.jogo.contas.m.get(id); return o && this.jogo.noGrupo(c, o); }))) { j.ver = { sq: { il, q } }; return this.janela(j); }      // já arrombado por ela ou pelo grupo: abre de novo
    if (fechado(d, q, ag) && !vg) return nao('Este baú já foi arrombado', `Protegido por mais ${this.tempo(d.bsE[q] - ag)}.`);
    const li = !vg && this.limSq(c, d, ag); if (li) return nao(`Você já abriu ${BAUS_S} baús desta ilha`, `Aqui não dá para abrir outro por mais ${this.tempo(li - ag)}.`); if (R && !R.b.includes(q) && R.b.length >= BAUS_S) return nao(`Já abriram ${BAUS_S} baús agora há pouco`, 'Espere um instante e tente de novo.');
    this.atacou(j, d); const ms = ARROMBA * (d.feitos.tranca ? 2 : 1); j.arr = { il, q, ate: ag + ms }; manda(j, { t: 'arr', ms }); for (const o of this.jogo.gente(d)) if (o.j) manda(o.j, { t: 'av', a: c.n + ' está arrombando seu baú!', b: o.j.mar === this ? 'Corra para defender.' : 'Volte para o seu mar.', al: 1 });
  },
  // até quando c (ou alguém do grupo) não pode mais abrir baús novos na ilha d, ou 0
  limSq(c, d, ag) { const L = d.sqL; let n = 0, t = 0; for (const id in L || {}) { if (!(L[id].t + FECHA > ag)) { delete L[id]; continue; } const o = id === c.id ? c : this.jogo.contas.m.get(id); if (o && (o === c || this.jogo.noGrupo(c, o))) { n += L[id].n; t = max(t, L[id].t); } } return n >= BAUS_S ? t + FECHA : 0; },
  arrombado(il) { for (const q of this.js.values()) if (q.arr && q.arr.il === il) return true; return false; },
  paraArrombar(j) { if (j.arr) { j.arr = null; manda(j, { t: 'arr', ms: 0 }); } },
  conclui(j) {
    if (j.arr.b) return this.concluiB(j);
    const { il, q } = j.arr, d = il.conta, c = j.conta, ag = Date.now(); j.arr = null; manda(j, { t: 'arr', ms: 0 }); if (!d || this.escudoPara(c, d, ag)) return; const bs = acerta(d); if (!bs[q]) return;
    let R = d.rou; if (fechado(d, q, ag) && !this.vinga(c, d) || R && !R.b.includes(q) && R.b.length >= BAUS_S) return;
    if (!temNo(d, bs[q].i, q)) return manda(j, { t: 'av', a: 'Baú quase vazio', b: 'Não havia o que levar daqui.' }); const pote = parteDe(bs[q].i); if (this.petCasa(d, 'guarda') > 0) for (const k in pote) if (M.ehComida(k)) delete pote[k]; const peq = parteEq(eqsDe(d, q)), azar = !soma(pote) && !peq.length;
    if (!R) R = d.rou = { b: [], q: [], a: {}, em: ag }; R.a = R.a || {}; delete R.r; if (!R.b.includes(q)) { R.b.push(q); if (!this.vinga(c, d)) { const L = d.sqL = d.sqL || {}, l = L[c.id] && L[c.id].t + FECHA > ag ? L[c.id] : L[c.id] = { t: ag, n: 0 }; l.n++; } } if (!R.q.includes(c.id)) R.q.push(c.id); R.em = ag; R.a[q] = pote; (R.e = R.e || {})[q] = peq; this.fechaBau(d, q, ag); this.xp(c, R.b.length === 1 ? 40 : 15);
    for (const o of this.jogo.gente(d)) if (o.j) manda(o.j, { t: 'av', a: c.n + ' abriu um baú seu!', b: 'Está escolhendo o que levar. Corra para defender.', al: 1 });
    const mais = BAUS_S - R.b.length; manda(j, { t: 'av', a: azar ? 'Sem sorte neste baú' : 'Baú arrombado: escolha o que levar', b: (azar ? 'Só tinha item raro ou equipamento, e nenhum saiu no sorteio. ' : 'Até metade de cada coisa. ') + (mais ? `Depois deste, ainda pode abrir ${mais}.` : 'É o último que você pode abrir aqui.') });
    this.jogo.contas.suja(d); this.mudou(j, true); this.avisaIlha(il); if (azar) return; j.ver = { sq: { il, q } }; this.janela(j);
  },
  // o baú arrombado que a pessoa está vendo: { it: o que ainda dá para levar, … }, ou null se não dá mais
  dentroSq(j, v) {
    const { il, q } = v, d = il.conta, R = d && d.rou, a = R && R.a && R.a[q]; if (!a || !il.m || j.modo !== 0 || this.escudoPara(j.conta, d) || this.bauPerto(j, il, q) < 0) return null; const i = acerta(d)[q]; if (!i) return null;
    const it = {}; for (const k in a) { const n = min(a[k], i.i[k] || 0); if (n > 0) it[k] = n; } const e = R.e && R.e[q] || []; return { o: null, it, n: 'Baú de ' + d.n, sq: v, eq: eqsDe(d, q).filter(o => e.includes(o.id)) };
  },
  // quem mora na ilha e está fora do jogo fica sabendo quando entrar. f mexe no recado
  recadoSaque(d, c, f) {
    const ag = Date.now(); for (const o of this.jogo.gente(d)) if (o.j) o.j.sujo = true; else { let u = o.recados[o.recados.length - 1]; if (u && u.q === c.n && u.g && !u.bo && !u.fj && !u.mu && ag - u.em < VOLTA) u.em = ag; else o.recados.push(u = { q: c.n, g: {}, em: ag }); f(u); if (o.recados.length > 10) o.recados.shift(); this.jogo.contas.suja(o); }
  },
  outrosSq(j, il, q) { for (const o of this.js.values()) if (o !== j && o.ver && o.ver.sq && o.ver.sq.il === il && o.ver.sq.q === q) this.janela(o); },
  // leva um equipamento dos sorteados. Devolve false se a mochila está cheia
  levaEq(j, v, id) {
    const { il, q } = v.sq, d = il.conta, R = d.rou, c = j.conta, e = v.eq.find(e => e.id === id); if (!e) { this.janela(j); return true; }
    if (M.usados(c.inv, c.feitos) >= M.quadrados(c.feitos)) { manda(j, { t: 'av', a: 'Mochila cheia', b: '' }); return false; }
    d.be.splice(d.be.indexOf(e), 1); R.e[q] = R.e[q].filter(i => i !== id); R.em = Date.now(); const n = Object.assign(novo(c, e.k, e.r, e.u), e.m || e.s ? { m: e.m, s: e.s } : {}, e.bn ? { bn: e.bn } : {}); this.ganhaEq(j, n); c.comSaque = true; raros.eq(c, n, 'roubou do baú de ' + d.n);
    manda(j, { t: 'eqg', k: e.k, r: e.r, m: e.m || undefined, bn: e.bn }); const poe = o => { (o.eq = o.eq || []).push([e.k, e.r | 0, e.m | 0]); }; this.relata(d, c, poe); this.recadoSaque(d, c, poe); this.jogo.contas.suja(d); this.mudou(j, true); this.janela(j); this.outrosSq(j, il, q); return true;
  },
  // leva itens dele, até onde a mochila e a metade deixam
  levaSaque(j, v, itens) {
    const { il, q } = v.sq, d = il.conta, R = d.rou, a = R.a[q], c = j.conta, quer = {}; for (const k in itens) { const n = min(itens[k] | 0, v.it[k] || 0); if (n > 0) quer[k] = n; } if (!soma(quer)) return this.janela(j);
    const g = this.da(j, quer, true); if (g) {
      for (const k in g) { this.noBauN(d, q, k, -g[k]); a[k] -= g[k]; if (!(a[k] > 0)) delete a[k]; if (M.ehRaro(k)) raros.poe(c, M.RAROS[k.slice(2)].n + (g[k] > 1 ? ' ×' + g[k] : ''), 'roubou do baú de ' + d.n); } c.comSaque = true; R.em = Date.now(); this.relata(d, c, L => { for (const k in g) L.g[k] = (L.g[k] || 0) + g[k]; });
      this.recadoSaque(d, c, u => { for (const k in g) u.g[k] = (u.g[k] || 0) + g[k]; });
      this.jogo.contas.suja(d); this.mudou(j, true);
    }
    this.janela(j); this.outrosSq(j, il, q);
  },
  // fechou a janela: se era o último baú, o saque termina na hora
  fechaSq(j, il) { if (il.conta && il.conta.rou && this.vigiaSaque(il, Date.now())) manda(j, { t: 'av', a: 'Saque terminado', b: 'Os baús que você abriu ficam fechados por 8 horas.' }); },
  fechaBau(d, q, ag) { d.bsE = d.bsE || {}; d.bsE[q] = ag + FECHA; },
  // o saque acabou? Devolve true. Chamada depois de cada baú e uma vez por segundo
  vigiaSaque(il, ag) {
    const d = il.conta, R = d && d.rou; if (!R) return false; const velho = ag - R.em > VOLTA;
    if (!velho) {
      for (const o of this.js.values()) if (o.ver && o.ver.sq && o.ver.sq.il === il) { if (this.dentro(o)) return false; this.janela(o); }      // alguém ainda está escolhendo; quem se afastou tem a janela fechada
      const bs = acerta(d), cheio = R.b.length >= BAUS_S || !ids(d).some(b => !fechado(d, b, ag) && bs[b] && temNo(d, bs[b].i, b));
      if (!cheio && [...this.js.values()].some(j => R.q.includes(j.conta.id) && hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.35 + 30)) return false;
    }
    this.fimRel(d); this.gastaVin(R.q, d);
    delete d.rou; if (d.bsE) { for (const b in d.bsE) if (!(d.bsE[b] > ag)) delete d.bsE[b]; if (!Object.keys(d.bsE).length) delete d.bsE; } this.jogo.contas.suja(d); this.avisaIlha(il);
    for (const o of this.jogo.gente(d)) if (o.j) o.j.sujo = true; return true;
  },
  passoSaque(ag) { if (this.jogo.recente(60e3)) return; for (const il of this.ils) if (il.m && il.conta && il.conta.rou && this.vigiaSaque(il, ag)) for (const o of this.jogo.gente(il.conta)) if (o.j) manda(o.j, { t: 'av', a: 'O saque na sua ilha acabou', b: 'Veja em Ataques o que levaram. Os baús arrombados ficam fechados por 8 horas.' }); }
};
