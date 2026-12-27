'use strict';
/* saquear a ilha de alguém, um baú de cada vez.
   Cada baú aberto entrega 20% (M.PARTE) do que está NELE, menos os raros, e fica fechado por 8 horas: d.bsE = { baú: até quando }.
   d.rou é o saque em andamento naquela ilha: { b: [baús já abertos], q: [contas que roubaram], r: { baú: { item: quanto ficou para trás } }, em: hora do último }.
   O escudo da ilha (d.escudo, 8 horas) liga quando já abriram BAUS_S baús, quando não sobra baú com alguma coisa, quando quem roubou vai embora, ou depois de VOLTA.
   Mochila cheia: quem levou menos da metade do que podia deixa o resto separado (r). Enquanto há resto, ir embora não liga o escudo: dá para descarregar e voltar, até VOLTA. O resto nunca passa dos 20%.
   A página diz qual baú (d.b); sem isso (página antiga), vale o mais perto. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { bauDe } = require('./contas.js'), { acerta, ids } = require('./baus.js');
const { hypot, floor, min, max, ceil } = Math, HORA = 3600e3, ARROMBA = 6000, FECHA = 8 * HORA, BAUS_S = 3, VOLTA = 15 * 60e3;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const soma = o => { let n = 0; for (const k in o) n += o[k]; return n; };
// o que dá para levar de um baú agora
const parteDe = i => { const p = {}; for (const k of M.ITENS) if (!M.ehRaro(k)) { const n = floor((i[k] || 0) * M.PARTE); if (n) p[k] = n; } return p; };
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
  bausFechados(d, ag) { const l = d.bsE ? Object.entries(d.bsE).filter(e => e[1] > ag).map(([b, t]) => [+b, ceil((t - ag) / 60000)]) : []; return l.length ? l : undefined; },
  arromba(j, i, b) {
    if (!Number.isInteger(i) || i < 0 || i >= M.CASAS || j.modo !== 0 || j.arr) return; const il = this.ils[i], c = j.conta, ag = Date.now(), d = il.conta; if (!d || d === c.dc) return; const q = this.bauPerto(j, il, b); if (q < 0) return;
    const nao = (a, b = '') => manda(j, { t: 'av', a, b }), R = d.rou, resto = R && R.r[q];
    if (c.xp < M.INICIANTE) return nao('Você ainda é iniciante', `Junte ${M.INICIANTE} de experiência para poder saquear.`);
    if (d.xp < M.INICIANTE) return nao(d.n + ' é iniciante', 'Ilhas de iniciantes são protegidas.');
    if (this.jogo.noGrupo(c, d)) return nao(d.n + ' é do seu grupo', 'Quem está no grupo não se saqueia.');
    if (d.escudo > ag) return nao('Ilha com escudo', `Protegida por mais ${this.tempo(d.escudo - ag)}.`);
    if (!resto && fechado(d, q, ag)) return nao('Este baú já foi arrombado', `Protegido por mais ${this.tempo(d.bsE[q] - ag)}.`);
    if (R && !R.b.includes(q) && R.b.length >= BAUS_S) return nao(`Já abriram ${BAUS_S} baús desta ilha`, 'Só dá para voltar no baú em que ficou o resto.');
    this.atacou(j, d); const ms = ARROMBA * (d.feitos.tranca ? 2 : 1); j.arr = { il, q, ate: ag + ms }; manda(j, { t: 'arr', ms }); for (const o of this.jogo.gente(d)) if (o.j) manda(o.j, { t: 'av', a: c.n + ' está arrombando seu baú!', b: o.j.mar === this ? 'Corra para defender.' : 'Volte para o seu mar.', al: 1 });
  },
  arrombado(il) { for (const q of this.js.values()) if (q.arr && q.arr.il === il) return true; return false; },
  paraArrombar(j) { if (j.arr) { j.arr = null; manda(j, { t: 'arr', ms: 0 }); } },
  conclui(j) {
    if (j.arr.b) return this.concluiB(j);
    const { il, q } = j.arr, d = il.conta, c = j.conta, ag = Date.now(); j.arr = null; manda(j, { t: 'arr', ms: 0 }); if (!d || d.escudo > ag) return; const bs = acerta(d); if (!bs[q]) return;
    let R = d.rou; const resto = R && R.r[q]; if (!resto && (fechado(d, q, ag) || R && !R.b.includes(q) && R.b.length >= BAUS_S)) return;
    const i = bs[q].i, pote = resto ? {} : parteDe(i); if (resto) for (const k in resto) { const n = min(resto[k], i[k] || 0); if (n > 0) pote[k] = n; }
    const total = soma(pote); if (!total) { if (resto) { delete R.r[q]; this.fechaBau(d, q, ag); this.vigiaSaque(il, ag); } return manda(j, { t: 'av', a: 'Baú quase vazio', b: 'Não havia o que levar daqui.' }); }
    const g = this.da(j, pote, true); if (!g) return;      // mochila cheia: a tela já avisa, e nada muda
    for (const k in g) { this.noBauN(d, q, k, -g[k]); pote[k] -= g[k]; if (!pote[k]) delete pote[k]; }
    c.comSaque = true; if (c.escudo > ag) { c.escudo = 0; const l = c.dc.lugar; if (l) l.mar.avisaIlha(l.mar.ils[l.i]); } else c.escudo = 0;
    if (!R) R = d.rou = { b: [], q: [], r: {}, em: ag }; const novo = !R.b.includes(q); if (novo) R.b.push(q); if (!R.q.includes(c.id)) R.q.push(c.id); R.em = ag;
    const ficou = soma(g) * 2 < total; if (ficou) R.r[q] = pote; else { delete R.r[q]; this.fechaBau(d, q, ag); } if (novo) this.xp(c, R.b.length === 1 ? 40 : 15);
    const fim = this.vigiaSaque(il, ag), mais = BAUS_S - R.b.length;
    manda(j, { t: 'av', a: fim ? 'A ilha ganhou um escudo' : ficou ? 'Não coube tudo' : 'Baú arrombado', b: fim ? 'Aqui não dá para levar mais nada por 8 horas.' : ficou ? 'O resto fica separado: volte em até 15 minutos para buscar.' : `Você pode abrir mais ${mais} nesta ilha. Se for embora, o escudo liga.` });
    for (const o of this.jogo.gente(d)) if (o.j) { manda(o.j, { t: 'av', a: c.n + ' saqueou um baú seu', b: fim ? 'Você perdeu uma parte. Sua ilha ganhou um escudo por 8 horas.' : 'Corra: os outros baús ainda podem ser abertos.', al: 1 }); o.j.sujo = true; }
      else { const u = o.recados[o.recados.length - 1]; if (u && u.q === c.n && u.g && !u.bo && !u.fj && ag - u.em < VOLTA) { for (const k in g) u.g[k] = (u.g[k] || 0) + g[k]; u.em = ag; } else o.recados.push({ q: c.n, g: { ...g }, em: ag }); if (o.recados.length > 10) o.recados.shift(); this.jogo.contas.suja(o); }
    this.jogo.contas.suja(d); this.mudou(j, true); if (!fim) this.avisaIlha(il);
  },
  fechaBau(d, q, ag) { d.bsE = d.bsE || {}; d.bsE[q] = ag + FECHA; },
  // o saque acabou? Liga o escudo e devolve true. Chamada depois de cada baú e uma vez por segundo
  vigiaSaque(il, ag) {
    const d = il.conta, R = d && d.rou; if (!R) return false; const resto = Object.keys(R.r).length > 0, velho = ag - R.em > VOLTA;
    if (!velho) {
      if (resto) return false; const bs = acerta(d), cheio = R.b.length >= BAUS_S || !ids(d).some(b => !fechado(d, b, ag) && bs[b] && soma(parteDe(bs[b].i)) > 0);
      if (!cheio && [...this.js.values()].some(j => R.q.includes(j.conta.id) && hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.35 + 30)) return false;
    }
    const ate = R.em + FECHA; delete d.rou; if (d.bsE) { for (const b in d.bsE) if (!(d.bsE[b] > ag)) delete d.bsE[b]; if (!Object.keys(d.bsE).length) delete d.bsE; } if (ate > ag) d.escudo = max(d.escudo || 0, ate); this.jogo.contas.suja(d); this.avisaIlha(il);
    for (const o of this.jogo.gente(d)) if (o.j) o.j.sujo = true; return true;
  },
  passoSaque(ag) { if (this.jogo.recente(60e3)) return; for (const il of this.ils) if (il.m && il.conta && il.conta.rou && this.vigiaSaque(il, ag)) for (const o of this.jogo.gente(il.conta)) if (o.j) manda(o.j, { t: 'av', a: 'Sua ilha ganhou um escudo', b: 'Por 8 horas ninguém rouba os seus baús.' }); }
};
