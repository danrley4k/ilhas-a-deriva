'use strict';
/* oficinas: a forja, a bancada de carpinteiro e a bancada de pedra trabalham sozinhas, uma peça de cada vez, no tempo de M.OFICINA, mesmo com a pessoa longe ou fora do jogo.
   O que ficou pronto espera ali. Quem é de fora pode roubar o que está pronto (nunca o que ainda está sendo feito), menos de iniciante e de quem está com escudo.
   Na conta do dono da ilha, uma por oficina (c.fn forja, c.cp carpinteiro, c.pd pedra, c.cz cozinha): { l: [[receita, quantas], …] na ordem, t: quando começou a atual, p: { item: quantos prontos } }. Estas funções entram na classe Mar.
   FORJA=vezes mais rápido, no ambiente, é para testar */
const M = require('../public/mundo.js');
const { hypot, min, max, ceil } = Math, RAPIDO = +process.env.FORJA || 1, OF = M.OFICINA, TODAS = Object.keys(OF);
const { cabe } = require('./contas.js'), { novo, sorteia } = require('./eqbase.js'), raros = require('./raros.js'), { fimFogo, faltaFogo } = require('./fogo.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const soma = o => Object.values(o).reduce((s, n) => s + n, 0), naFila = f => f.l.reduce((s, e) => s + e[1], 0), tempo = (o, k) => OF[o].R[k].T * 1000 / RAPIDO;
// a fila de uma oficina: a primeira de cada tipo fica em c[o]; as outras (COISAS com of), em c.of[id]
const filaDe = (c, o, id) => id ? c.of && c.of[id] : c[o], poeFila = (c, o, id, f) => { if (id) (c.of = c.of || {})[id] = f; else c[o] = f; return f; };
// as filas que existem na ilha: [[oficina, id], …]
const todas = c => [...TODAS.filter(o => c[o]).map(o => [o, 0]), ...(c.of ? (c.co || []).filter(q => c.of[q.id] && M.COISAS[q.k].of).map(q => [M.COISAS[q.k].of, q.id]) : [])];
// quando fica pronto o que está sendo feito. A cozinha é a fogueira: para com a chuva
const fimDe = (c, o, f, id) => { const T = tempo(o, f.l[0][0]); return o === 'cz' ? fimFogo(c, f.t, T, id) : f.t + T; };
function acerta(c, o, ag, id = 0) { const f = filaDe(c, o, id); let mudou = false; if (!f) return false; for (let fim; f.l.length && ag >= (fim = fimDe(c, o, f, id));) { const e = f.l[0], sai = OF[o].R[e[0]].da || e[0]; f.t = fim; f.p[sai] = (f.p[sai] || 0) + (OF[o].R[e[0]].q || 1); if (--e[1] <= 0) f.l.shift(); mudou = true; } return mudou; }
const DIZ = { fn: ['A forja terminou', 'esta forja é', 'Forja cheia', 'a sua forja'], cp: ['O carpinteiro terminou', 'esta bancada é', 'Bancada cheia', 'a sua bancada de carpinteiro'], pd: ['A bancada de pedra terminou', 'esta bancada é', 'Bancada cheia', 'a sua bancada de pedra'], cz: ['A comida está pronta', 'esta cozinha é', 'Panela cheia', 'a sua cozinha'] };

module.exports = {
  // [fila, prontos, segundos até a próxima, segundos até acabar tudo]
  fotoForno(c, o = 'fn', ag = Date.now(), id = 0) { const f = filaDe(c, o, id); if (!f) return undefined; acerta(c, o, ag, id); if (!f.l.length && !soma(f.p)) return undefined; const q = !f.l.length ? 0 : o === 'cz' ? faltaFogo(c, f.t, tempo(o, f.l[0][0]), id, ag) : fimDe(c, o, f, id) - ag; return [f.l, f.p, ceil(q / 1000), f.l.length ? ceil((q + f.l.reduce((s, e) => s + e[1] * tempo(o, e[0]), 0) - tempo(o, f.l[0][0])) / 1000) : 0]; },
  // as filas das oficinas a mais: [[id, foto], …]
  fotoOf(c) { const l = todas(c).filter(e => e[1]).map(([o, id]) => [id, this.fotoForno(c, o, undefined, id)]).filter(e => e[1]); return l.length ? l : undefined; },
  mandaForno(il, o = 'fn', id = 0) { this.quemVe(il.i, { t: 'fn', i: il.i, o, c: id || undefined, f: this.fotoForno(il.conta, o, undefined, id) || 0 }); },
  // o burro de casa: o que está sendo feito adianta ms milissegundos. A cozinha depende do fogo e fica de fora
  apressaForno(il, ms) { const c = il.conta; for (const [o, id] of todas(c)) { const f = filaDe(c, o, id); if (o === 'cz' || !f || !f.l.length) continue; f.t -= ms; this.jogo.contas.suja(c); this.mandaForno(il, o, id); } },
  passoForno(il, ag) {
    const c = il.conta; if (!c) return; for (const [o, id] of todas(c)) { const f = filaDe(c, o, id); if (!f.l.length || !acerta(c, o, ag, id)) continue; this.jogo.contas.suja(c); this.mandaForno(il, o, id); if (!f.l.length && c.j) manda(c.j, { t: 'av', a: DIZ[o][0], b: 'Busque o que ficou pronto antes que alguém leve.' }); }
  },
  // a oficina que está ao alcance, onde a pessoa pôs: { il, id }. id: a que ela abriu, se der para chegar; senão, a mais perto
  fornoPerto(j, o = 'fn', id) {
    let m = null, md = 4.6; for (const il of this.ils) { if (!il.conta || !il.m || hypot(j.x - il.x, j.z - il.z) > il.m.r * 1.5) continue; for (const [n, x, z] of M.todasDe(il.conta.mv, il.conta.feitos[OF[o].ob], il.conta.co, OF[o].ob)) { const d = hypot(j.x - il.x - x, j.z - il.z - z); if (d >= 4.6) continue; if (n === id) return { il, id: n }; if (d < md) { md = d; m = { il, id: n }; } } } return m;
  },
  // dá para tirar esta oficina da ilha? Só vazia. Tirou: a fila some junto
  ofVazia(c, id) { const f = c.of && c.of[id]; return !f || !f.l.length && !soma(f.p); },
  acaoForno(j, d) {
    const o = typeof d.o === 'string' && Object.hasOwn(OF, d.o) ? d.o : 'fn', T = OF[o], z = DIZ[o], c = j.conta, ag = Date.now(), nao = (a, b = '') => manda(j, { t: 'av', a, b }), P = this.fornoPerto(j, o, d.c | 0); if (!P) return nao(o === 'fn' ? 'Chegue perto de uma forja' : o === 'cz' ? 'Chegue perto da fogueira' : 'Chegue perto da bancada', o === 'fn' ? '' : T.n + '.');
    const { il, id } = P, D = il.conta, meu = D === c.dc, junto = meu || this.amigos_(D, c), f = filaDe(D, o, id) || poeFila(D, o, id, { l: [], t: ag, p: {} }); acerta(D, o, ag, id);
    if (d.a === 'fn') {
      const R = typeof d.k === 'string' && Object.hasOwn(T.R, d.k) && T.R[d.k]; if (!R) return; if (!junto) return nao(z[1][0].toUpperCase() + z[1].slice(1) + ' de ' + D.n, 'Só o dono, os amigos e o grupo dele usam.');
      const pr = soma(f.p), livre = T.pronto ? pr >= T.pronto ? 0 : T.fila - naFila(f) : T.fila - naFila(f) - pr; if (livre <= 0) return nao(z[2], T.pronto && pr < T.pronto ? `Na fila cabem ${T.fila}. Espere uma terminar.` : 'Pegue o que já está pronto ou espere terminar.');
      const q = R.eq ? 1 : min(livre, max(1, min(T.fila, d.n | 0))); let n = 0; while (n < q && this.paga(c, R.c, !meu)) n++; if (!n) return nao('Falta material');
      if (!f.l.length) f.t = ag; const u = f.l[f.l.length - 1]; if (u && u[0] === d.k) u[1] += n; else f.l.push([d.k, n]); this.mis(j, 'f', [R.da || d.k], n * (R.q || 1));
    } else {
      if (!soma(f.p)) return; if (!junto) { if (D.xp < M.INICIANTE) return nao('Ilha de iniciante', 'Ninguém leva nada daqui.'); if (this.escudoPara(c, D, ag)) return nao('Protegida pelo escudo'); if (c.xp < M.INICIANTE) return nao('Você ainda é iniciante', `Isso começa com ${M.INICIANTE} de experiência.`); }
      // épico e lendário: sai um equipamento, sempre com bônus. Cada um ocupa um lugar na mochila
      const g = {}, eqs = []; for (const k in f.p) if (T.R[k] && T.R[k].eq) while (f.p[k] > 0 && M.usados(c.inv, c.feitos) < M.quadrados(c.feitos)) {
        if (!--f.p[k]) delete f.p[k]; const e = sorteia(novo(c, k, T.R[k].eq), 1); this.ganhaEq(j, e); raros.eq(c, e, meu || junto ? 'fez na forja' : 'roubou da forja de ' + D.n); eqs.push(e); manda(j, { t: 'eqg', k, r: e.r, bn: e.bn, fj: 1 });
        if (meu || junto) { this.xp(c, 150); const s = JSON.stringify({ t: 'av', a: `${c.n} fez um item ${e.r > 3 ? 'lendário' : 'épico'}!`, b: M.OBRAS[k].n + ', na forja.' }); for (const m of this.jogo.mares.values()) for (const o of m.js.values()) if (o !== j) manda(o, s); }
      }
      for (const k in f.p) { if (T.R[k] && T.R[k].eq) continue; const n = min(f.p[k], cabe(c, k)); if (n <= 0) continue; f.p[k] -= n; if (!f.p[k]) delete f.p[k]; c.inv[k] += n; g[k] = n; } if (!soma(g) && !eqs.length) return nao('Mochila cheia');
      if (!meu && !junto) { const gg = { ...g }; for (const e of eqs) gg[e.k] = (gg[e.k] || 0) + 1; this.atacou(j, D); c.comSaque = true; this.relata(D, c, R => { for (const k in g) R.g[k] = (R.g[k] || 0) + g[k]; for (const e of eqs) (R.eq = R.eq || []).push([e.k, e.r | 0, 0]); }); if (D.j) manda(D.j, { t: 'av', a: c.n + ' roubou ' + z[3], b: Object.entries(gg).map(([k, n]) => n + ' ' + M.NOME_F[k][n > 1 ? 1 : 0]).join(', ') + '.', al: 1 }); else { D.recados.push({ q: c.n, g: gg, fj: o === 'fn' ? 1 : o === 'cp' ? 2 : o === 'pd' ? 3 : 4, em: ag }); if (D.recados.length > 10) D.recados.shift(); } }
    }
    this.jogo.contas.suja(D); this.mudou(j); this.mandaForno(il, o, id);
  }
};
