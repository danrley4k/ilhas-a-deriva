'use strict';
/* a forja trabalha sozinha: minério vira barra e barra vira placa de aço, uma de cada vez, no tempo de M.FORNO, mesmo com a pessoa longe ou fora do jogo.
   O que ficou pronto espera ali. Quem é de fora pode roubar o que está pronto (nunca o que ainda está no fogo), menos de iniciante e de quem está com escudo.
   Na conta do dono da ilha: c.fn = { l: [[receita, quantas], …] na ordem, t: quando começou a que está no fogo, p: { item: quantos prontos } }. Estas funções entram na classe Mar.
   FORJA=vezes mais rápido, no ambiente, é para testar */
const M = require('../public/mundo.js');
const { hypot, min, max, ceil } = Math, RAPIDO = +process.env.FORJA || 1, PI2 = Math.PI * 2;
const { cabe } = require('./contas.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const soma = o => Object.values(o).reduce((s, n) => s + n, 0), naFila = f => f.l.reduce((s, e) => s + e[1], 0), tempo = k => M.FORNO[k].T * 1000 / RAPIDO;
function acerta(c, ag) { const f = c.fn; let mudou = false; if (!f) return false; while (f.l.length && ag - f.t >= tempo(f.l[0][0])) { const e = f.l[0], sai = M.FORNO[e[0]].da || e[0]; f.t += tempo(e[0]); f.p[sai] = (f.p[sai] || 0) + 1; if (--e[1] <= 0) f.l.shift(); mudou = true; } return mudou; }

module.exports = {
  // [fila, prontos, segundos até a próxima, segundos até acabar tudo]
  fotoForno(c, ag = Date.now()) { if (!c.fn) return undefined; acerta(c, ag); const f = c.fn; if (!f.l.length && !soma(f.p)) return undefined; const q = f.l.length ? tempo(f.l[0][0]) - (ag - f.t) : 0; return [f.l, f.p, ceil(q / 1000), f.l.length ? ceil((q + f.l.reduce((s, e) => s + e[1] * tempo(e[0]), 0) - tempo(f.l[0][0])) / 1000) : 0]; },
  mandaForno(il) { this.quemVe(il.i, { t: 'fn', i: il.i, f: this.fotoForno(il.conta) || 0 }); },
  passoForno(il, ag) {
    const c = il.conta; if (!c || !c.fn || !c.fn.l.length || !acerta(c, ag)) return; this.jogo.contas.suja(c); this.mandaForno(il);
    if (!c.fn.l.length && c.j) manda(c.j, { t: 'av', a: 'A forja terminou', b: 'Busque o que ficou pronto antes que alguém leve.' });
  },
  // a forja que está ao alcance: fica ao lado da bancada
  fornoPerto(j) { return this.ils.find(il => { if (!il.conta || !il.m || !il.conta.feitos.mesa || !il.conta.feitos.forja || hypot(j.x - il.x, j.z - il.z) > il.m.r * 1.5) return false; const l = M.lugarDe(il.conta.mv, 'mesa'); return hypot(j.x - il.x - l[0], j.z - il.z - l[1]) < 4.6; }); },
  acaoForno(j, d) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => manda(j, { t: 'av', a, b }), il = this.fornoPerto(j); if (!il) return nao('Chegue perto de uma forja', 'Ela fica ao lado da bancada.');
    const D = il.conta, meu = D === c, junto = meu || this.amigos_(D, c), f = D.fn || (D.fn = { l: [], t: ag, p: {} }); acerta(D, ag);
    if (d.a === 'fn') {
      const R = typeof d.k === 'string' && Object.hasOwn(M.FORNO, d.k) && M.FORNO[d.k]; if (!R) return; if (!junto) return nao('Esta forja é de ' + D.n, 'Só o dono, os amigos e o grupo dele usam.');
      const livre = M.FILA_F - naFila(f) - soma(f.p); if (livre <= 0) return nao('Forja cheia', 'Pegue o que já está pronto ou espere terminar.');
      const q = min(livre, max(1, min(10, d.n | 0))); let n = 0; while (n < q && this.paga(c, R.c, !meu)) n++; if (!n) return nao('Falta material');
      if (!f.l.length) f.t = ag; const u = f.l[f.l.length - 1]; if (u && u[0] === d.k) u[1] += n; else f.l.push([d.k, n]); this.mis(j, 'f', [R.da || d.k], n);
    } else {
      if (!soma(f.p)) return; if (!junto) { if (D.xp < M.INICIANTE) return nao('Ilha de iniciante', 'Ninguém leva nada daqui.'); if (D.escudo > ag) return nao('Protegida pelo escudo'); if (c.xp < M.INICIANTE) return nao('Você ainda é iniciante', `Isso começa com ${M.INICIANTE} de experiência.`); }
      const g = {}; for (const k in f.p) { const n = min(f.p[k], cabe(c, k)); if (n <= 0) continue; f.p[k] -= n; if (!f.p[k]) delete f.p[k]; c.inv[k] += n; g[k] = n; } if (!soma(g)) return nao('Mochila cheia');
      if (!meu && !junto) { c.comSaque = true; if (D.j) manda(D.j, { t: 'av', a: c.n + ' roubou a sua forja', b: Object.entries(g).map(([k, n]) => n + ' ' + M.NOME_F[k][n > 1 ? 1 : 0]).join(', ') + '.', al: 1 }); else { D.recados.push({ q: c.n, g, fj: 1, em: ag }); if (D.recados.length > 10) D.recados.shift(); } }
    }
    this.jogo.contas.suja(D); this.mudou(j); this.mandaForno(il);
  }
};
