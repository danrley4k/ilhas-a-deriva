'use strict';
/* saquear a ilha de alguém, um baú de cada vez (regras novas do dono, 30/12).
   Arrombou, abre a janela com a mochila de um lado e o baú do outro, e a pessoa escolhe o que levar: até metade (M.PARTE_B) de cada item dele, menos os raros. O baú fica fechado por 8 horas para os outros: d.bsE = { baú: até quando }.
   d.rou é o saque em andamento naquela ilha: { b: [baús já abertos], q: [contas que roubaram], a: { baú: { item: quanto ainda dá para levar } }, em: hora do último }. Enquanto ele dura, quem arrombou pode abrir de novo o mesmo baú sem arrombar.
   O escudo da ilha (d.escudo, 8 horas) liga quando já abriram BAUS_S baús (ou não sobra baú com alguma coisa) e a janela foi fechada, quando quem roubou vai embora, ou depois de VOLTA. Com o escudo, não se faz mais nada na ilha.
   A página diz qual baú (d.b); sem isso (página antiga), vale o mais perto. Quem está se vingando passa pelo escudo (servidor/invasao.js). Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { bauDe } = require('./contas.js'), { acerta, ids } = require('./baus.js');
const { hypot, floor, min, max, ceil } = Math, HORA = 3600e3, ARROMBA = 6000, FECHA = 8 * HORA, BAUS_S = 3, VOLTA = 15 * 60e3;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const soma = o => { let n = 0; for (const k in o) n += o[k]; return n; };
// o que dá para levar de um baú agora
const parteDe = i => { const p = {}; for (const k of M.ITENS) if (!M.ehRaro(k)) { const n = floor((i[k] || 0) * M.PARTE_B); if (n) p[k] = n; } return p; };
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
    if (d.escudo > ag && !vg) return nao('Ilha com escudo', `Protegida por mais ${this.tempo(d.escudo - ag)}.`);
    if (R && R.a && R.a[q] && (R.q.includes(c.id) || R.q.some(id => { const o = this.jogo.contas.m.get(id); return o && this.jogo.noGrupo(c, o); }))) { j.ver = { sq: { il, q } }; return this.janela(j); }      // já arrombado por ela ou pelo grupo: abre de novo
    if (fechado(d, q, ag) && !vg) return nao('Este baú já foi arrombado', `Protegido por mais ${this.tempo(d.bsE[q] - ag)}.`);
    if (R && !R.b.includes(q) && R.b.length >= BAUS_S) return nao(`Já abriram ${BAUS_S} baús desta ilha`, 'Aqui não dá para levar mais nada.');
    this.atacou(j, d); const ms = ARROMBA * (d.feitos.tranca ? 2 : 1); j.arr = { il, q, ate: ag + ms }; manda(j, { t: 'arr', ms }); for (const o of this.jogo.gente(d)) if (o.j) manda(o.j, { t: 'av', a: c.n + ' está arrombando seu baú!', b: o.j.mar === this ? 'Corra para defender.' : 'Volte para o seu mar.', al: 1 });
  },
  arrombado(il) { for (const q of this.js.values()) if (q.arr && q.arr.il === il) return true; return false; },
  paraArrombar(j) { if (j.arr) { j.arr = null; manda(j, { t: 'arr', ms: 0 }); } },
  conclui(j) {
    if (j.arr.b) return this.concluiB(j);
    const { il, q } = j.arr, d = il.conta, c = j.conta, ag = Date.now(); j.arr = null; manda(j, { t: 'arr', ms: 0 }); if (!d || this.escudoPara(c, d, ag)) return; const bs = acerta(d); if (!bs[q]) return;
    let R = d.rou; if (fechado(d, q, ag) && !this.vinga(c, d) || R && !R.b.includes(q) && R.b.length >= BAUS_S) return;
    const pote = parteDe(bs[q].i); if (!soma(pote)) return manda(j, { t: 'av', a: 'Baú quase vazio', b: 'Não havia o que levar daqui.' });
    if (!R) R = d.rou = { b: [], q: [], a: {}, em: ag }; R.a = R.a || {}; delete R.r; if (!R.b.includes(q)) R.b.push(q); if (!R.q.includes(c.id)) R.q.push(c.id); R.em = ag; R.a[q] = pote; this.fechaBau(d, q, ag); this.xp(c, R.b.length === 1 ? 40 : 15);
    if (c.escudo > ag) { c.escudo = 0; const l = c.dc.lugar; if (l) l.mar.avisaIlha(l.mar.ils[l.i]); } else c.escudo = 0;
    for (const o of this.jogo.gente(d)) if (o.j) manda(o.j, { t: 'av', a: c.n + ' abriu um baú seu!', b: 'Está escolhendo o que levar. Corra para defender.', al: 1 });
    const mais = BAUS_S - R.b.length; manda(j, { t: 'av', a: 'Baú arrombado: escolha o que levar', b: 'Até metade de cada coisa. ' + (mais ? `Depois deste, ainda pode abrir ${mais}.` : 'É o último: quando fechar, a ilha ganha um escudo.') });
    this.jogo.contas.suja(d); this.mudou(j, true); this.avisaIlha(il); j.ver = { sq: { il, q } }; this.janela(j);
  },
  // o baú arrombado que a pessoa está vendo: { it: o que ainda dá para levar, … }, ou null se não dá mais
  dentroSq(j, v) {
    const { il, q } = v, d = il.conta, R = d && d.rou, a = R && R.a && R.a[q]; if (!a || !il.m || j.modo !== 0 || this.escudoPara(j.conta, d) || this.bauPerto(j, il, q) < 0) return null; const i = acerta(d)[q]; if (!i) return null;
    const it = {}; for (const k in a) { const n = min(a[k], i.i[k] || 0); if (n > 0) it[k] = n; } return { o: null, it, n: 'Baú de ' + d.n, sq: v };
  },
  // leva itens dele, até onde a mochila e a metade deixam
  levaSaque(j, v, itens) {
    const { il, q } = v.sq, d = il.conta, R = d.rou, a = R.a[q], c = j.conta, quer = {}; for (const k in itens) { const n = min(itens[k] | 0, v.it[k] || 0); if (n > 0) quer[k] = n; } if (!soma(quer)) return this.janela(j);
    const g = this.da(j, quer, true); if (g) {
      for (const k in g) { this.noBauN(d, q, k, -g[k]); a[k] -= g[k]; if (!(a[k] > 0)) delete a[k]; } c.comSaque = true; R.em = Date.now(); this.relata(d, c, L => { for (const k in g) L.g[k] = (L.g[k] || 0) + g[k]; });
      for (const o of this.jogo.gente(d)) if (o.j) o.j.sujo = true; else { const u = o.recados[o.recados.length - 1]; if (u && u.q === c.n && u.g && !u.bo && !u.fj && !u.mu && R.em - u.em < VOLTA) { for (const k in g) u.g[k] = (u.g[k] || 0) + g[k]; u.em = R.em; } else o.recados.push({ q: c.n, g: { ...g }, em: R.em }); if (o.recados.length > 10) o.recados.shift(); this.jogo.contas.suja(o); }
      this.jogo.contas.suja(d); this.mudou(j, true);
    }
    this.janela(j); for (const o of this.js.values()) if (o !== j && o.ver && o.ver.sq && o.ver.sq.il === il && o.ver.sq.q === q) this.janela(o);
  },
  // fechou a janela: se era o último baú, o escudo liga na hora
  fechaSq(j, il) { if (il.conta && il.conta.rou && this.vigiaSaque(il, Date.now())) manda(j, { t: 'av', a: 'A ilha ganhou um escudo', b: 'Aqui não dá para fazer mais nada por 8 horas.' }); },
  fechaBau(d, q, ag) { d.bsE = d.bsE || {}; d.bsE[q] = ag + FECHA; },
  // o saque acabou? Liga o escudo e devolve true. Chamada depois de cada baú e uma vez por segundo
  vigiaSaque(il, ag) {
    const d = il.conta, R = d && d.rou; if (!R) return false; const velho = ag - R.em > VOLTA;
    if (!velho) {
      for (const o of this.js.values()) if (o.ver && o.ver.sq && o.ver.sq.il === il) { if (this.dentro(o)) return false; this.janela(o); }      // alguém ainda está escolhendo; quem se afastou tem a janela fechada
      const bs = acerta(d), cheio = R.b.length >= BAUS_S || !ids(d).some(b => !fechado(d, b, ag) && bs[b] && soma(parteDe(bs[b].i)) > 0);
      if (!cheio && [...this.js.values()].some(j => R.q.includes(j.conta.id) && hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.35 + 30)) return false;
    }
    this.fimRel(d); this.gastaVin(R.q, d);
    const ate = R.em + FECHA; delete d.rou; if (d.bsE) { for (const b in d.bsE) if (!(d.bsE[b] > ag)) delete d.bsE[b]; if (!Object.keys(d.bsE).length) delete d.bsE; } if (ate > ag) d.escudo = max(d.escudo || 0, ate); this.jogo.contas.suja(d); this.avisaIlha(il);
    for (const o of this.jogo.gente(d)) if (o.j) o.j.sujo = true; return true;
  },
  passoSaque(ag) { if (this.jogo.recente(60e3)) return; for (const il of this.ils) if (il.m && il.conta && il.conta.rou && this.vigiaSaque(il, ag)) for (const o of this.jogo.gente(il.conta)) if (o.j) manda(o.j, { t: 'av', a: 'Sua ilha ganhou um escudo', b: 'Por 8 horas ninguém rouba os seus baús.' }); }
};
