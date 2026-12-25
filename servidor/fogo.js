'use strict';
/* fogueira que assa sozinha. Quem está perto põe carne e peixe crus; o fogo assa um de cada vez, M.ASSA segundos cada, mesmo com a pessoa longe ou fora do jogo.
   O que ficou pronto espera na fogueira até alguém pegar. Qualquer um que chegue perto pode pegar: quem demora corre o risco.
   Na conta do dono da ilha: c.fg = { l: [[cru, quantos], …] na ordem em que assam, t: quando começou o que está no fogo, p: { pronto: quantos } }. Estas funções entram na classe Mar.
   A chuva apaga o fogo a céu aberto: ele para e continua de onde estava quando ela passa. Telhado por cima protege (coberto). A conta sai do relógio (M.fogoAte), então vale também com todo mundo fora.
   FOGO=vezes mais rápido, no ambiente, é para testar */
const M = require('../public/mundo.js');
const { hypot, min, max } = Math, RAPIDO = +process.env.FOGO || 1, PASSO = M.ASSA * 1000 / RAPIDO;
const { cabe } = require('./contas.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const soma = o => Object.values(o).reduce((s, n) => s + n, 0), crusNo = f => f.l.reduce((s, e) => s + e[1], 0);
// a fogueira desta conta está embaixo de um telhado?
const coberto = c => { const l = M.lugarDe(c.mv, 'fogueira'), L = c.lugar, il = L && L.mar.ils[L.i]; return M.sobTeto(il && il.conta === c.dc ? il.pc : M.mapaCasa(c.casa || []), l[0], l[1]); };
// quando termina uma coisa que leva ms milésimos no fogo e começou em t
const fimFogo = (c, t, ms) => coberto(c) ? t + ms : M.fogoAte(t / 1000, ms / 1000) * 1000;
// passa para "pronto" tudo o que já deu tempo de assar
function acerta(c, ag) { const f = c.fg; let mudou = false; if (!f) return false; for (let fim; f.l.length && ag >= (fim = fimFogo(c, f.t, PASSO));) { const e = f.l[0], [sai, n] = M.CRU[e[0]]; f.t = fim; f.p[sai] = (f.p[sai] || 0) + n; if (--e[1] <= 0) f.l.shift(); mudou = true; } return mudou; }

module.exports = {
  // [quantos crus, quantos prontos, qual está no fogo, segundos até ficar pronto]
  fotoFogo(c, ag = Date.now()) { if (!c.fg) return undefined; acerta(c, ag); const f = c.fg, n = crusNo(f), p = soma(f.p); return n || p ? [n, p, n ? f.l[0][0] : Object.keys(f.p).find(k => f.p[k] > 0) || 0, n ? Math.ceil((fimFogo(c, f.t, PASSO) - ag) / 1000) : 0] : undefined; },
  // a chuva está apagando a fogueira desta ilha agora
  apagada(il, ag = Date.now()) { return M.fogoMolha(ag / 1000) && !!il.conta && !coberto(il.conta); },
  mandaFogo(il) { this.quemVe(il.i, { t: 'fg', i: il.i, f: this.fotoFogo(il.conta) || 0 }); },
  passoFogo(il, ag) { if (il.conta && il.conta.fg && il.conta.fg.l.length && acerta(il.conta, ag)) { this.jogo.contas.suja(il.conta); this.mandaFogo(il); } },
  fogoPerto(j, r) { return this.ils.find(il => { if (!il.conta || !il.m || !il.conta.feitos.fogueira) return false; const l = M.lugarDe(il.conta.mv, 'fogueira'); return hypot(j.x - il.x - l[0], j.z - il.z - l[1]) < r; }); },
  acaoFogo(j, d) {
    const c = j.conta, ag = Date.now(), il = this.fogoPerto(j, 4.6); if (!il) return; const D = il.conta, f = D.fg || (D.fg = { l: [], t: ag, p: {} }); acerta(D, ag);
    if (d.a === 'as') {
      let livre = M.FOGO - crusNo(f) - soma(f.p), pos = 0; if (livre <= 0) return manda(j, { t: 'av', a: 'Fogueira cheia', b: 'Pegue o que já está pronto.' });
      for (const k in M.CRU) { const n = min(livre, c.inv[k] || 0); if (!n) continue; if (!f.l.length) f.t = ag; c.inv[k] -= n; livre -= n; pos += n; const e = f.l.find(e => e[0] === k); if (e) e[1] += n; else f.l.push([k, n]); }
      if (!pos) return;
    } else {
      let tot = 0; for (const k in f.p) { const n = min(f.p[k], cabe(c, k)); if (n <= 0) continue; f.p[k] -= n; if (!f.p[k]) delete f.p[k]; c.inv[k] += n; tot += n; this.mis(j, 'f', ['assada'], n); }
      if (!tot) return soma(f.p) ? manda(j, { t: 'av', a: 'Mochila cheia', b: '' }) : undefined;
      if (D !== c && D.j && D.j !== j && !this.amigos_(D, c)) manda(D.j, { t: 'av', a: c.n + ' pegou comida da sua fogueira', b: '' });
    }
    this.jogo.contas.suja(D); this.mudou(j); this.mandaFogo(il);
  },
  // amigo ou do mesmo grupo
  amigos_(a, b) { return this.jogo.contas.saoAmigos(a, b) || !!(a.gr && a.gr === b.gr); }
};
module.exports.fimFogo = fimFogo;
