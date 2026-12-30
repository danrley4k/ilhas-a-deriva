'use strict';
/* missões, moedas e itens raros. As listas (o que pode cair em cada dificuldade, prêmios, esperas e chances) estão em mundo.js: MI, MISSOES e RAROS.
   Na conta: c.moedas, que não ocupam a mochila e não se perdem. Os raros são itens da mochila e do baú ('r_' + chave);
   c.mi = { f, n, d }: cada uma é a missão em andamento { t, a, m (quanto precisa), n (quanto já foi) } ou a espera pela próxima { e (hora em ms), u (a última, para não repetir) }.
   Tipos: c coletar, m matar, f fabricar. Só conta o que a pessoa colheu, caçou, fez ou achou em caixa: tirar do baú ou pegar do chão não conta.
   Para testar: MISSAO=segundos de espera entre as missões, SORTE=quantas vezes mais fácil é achar item raro.
   As funções de Mar entram na classe Mar. */
const M = require('../public/mundo.js'), raros = require('./raros.js');
const { random, floor, min, max } = Math, ESPERA = +process.env.MISSAO || 0, SORTE = +process.env.SORTE || 1;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const tem = (c, k) => k === 'horta' ? !!c.co && c.co.some(o => M.COISAS[o.k].horta) : k === 'jangada' ? c.troncos >= M.TRONCOS && !!c.amarrada : !!c.feitos[k];

// uma missão que a pessoa consegue fazer: primeiro o tipo, depois qual, sem repetir a última
function sorteia(c, d, u) {
  const nv = M.nivel(c.xp), l = M.MISSOES[d].filter(([, , , n, ...pede]) => nv >= n && pede.every(k => tem(c, k))), l2 = l.filter(q => q[0] + q[1] !== u), q = l2.length ? l2 : l; if (!q.length) return null;
  const ts = [...new Set(q.map(x => x[0]))], t = ts[floor(random() * ts.length)], o = q.filter(x => x[0] === t), [, a, m] = o[floor(random() * o.length)]; return { t, a, m, n: 0 };
}
// completa o que falta: chamada antes de mostrar as missões para a pessoa
function garante(c) {
  const ag = Date.now(); c.moedas = c.moedas | 0; c.mi = c.mi || {};
  if (!c.az) { c.az = {}; for (const k of ['coracao', 'bussola']) if (c.ch > 1) c.az[k] = min(M.RAROS[k].g - 1, floor(c.ch / 2)); }      // chefes derrubados antes da contagem também valem
  for (const d in M.MI) { const q = c.mi[d]; if (q && (q.t || q.e > ag) || M.nivel(c.xp) < M.MI[d].nv) continue; const n = sorteia(c, d, q && q.u); if (n) c.mi[d] = n; }
}
// o que vai para a tela, na ordem de MI: [tipo, alvo, precisa, já fez], ou os ms que faltam para a próxima, ou -1 se o nível ainda não chegou
function foto(c) { garante(c); const ag = Date.now(); return Object.keys(M.MI).map(d => { const q = c.mi[d]; return !q ? -1 : q.t ? [q.t, q.a, q.m, q.n] : max(0, q.e - ag); }); }

module.exports = {
  garante, foto,
  Mar: {
    // a pessoa fez n vezes alguma coisa. as: tudo o que isso vale (um lobo vale por lobo e por monstro)
    mis(j, t, as, n = 1) {
      const c = j.conta; if (!c || !c.mi || !(n > 0)) return; for (const d in M.MI) { const q = c.mi[d]; if (!q || q.t !== t || q.n >= q.m || !as.includes(q.a)) continue; q.n = min(q.m, q.n + n); j.sujo = true; this.jogo.contas.suja(c); if (q.n >= q.m) manda(j, { t: 'mf', d }); }
    },
    colheu(j, itens) { for (const k in itens) this.mis(j, 'c', [k], itens[k]); },
    derrubou(j, tipo, w = 1) { this.mis(j, 'm', M.VALE[tipo] || ['bicho']); for (const k in M.RAROS) if (M.RAROS[k].de === tipo) this.raro(j, k, w); },
    // uma tentativa (w: quanto ela vale; em ilha difícil vale mais, M.fartura): dá pela sorte ou, no máximo, na vez de número g. c.az guarda quantas já não deram
    raro(j, k, w = 1) { const c = j.conta, R = M.RAROS[k], z = c.az || (c.az = {}), n = Math.round(((z[k] || 0) + w) * 100) / 100; if (random() * R.em < SORTE * w || n >= R.g) { delete z[k]; this.acha(j, k); } else { z[k] = n; this.jogo.contas.suja(c); j.sujo = true; } },
    acha(j, k, n = 1) {
      const c = j.conta; c.inv['r_' + k] = (c.inv['r_' + k] || 0) + n;      // entra mesmo com a mochila cheia: não se perde
      this.jogo.contas.suja(c); j.sujo = true; manda(j, { t: 'ra', k, n }); raros.poe(c, M.RAROS[k].n + (n > 1 ? ' ×' + n : ''), 'achou'); if (!M.RAROS[k].grito) return;
      console.log('item raro:', c.n, k); const s = JSON.stringify({ t: 'av', a: `${c.n} achou um item raro!`, b: M.RAROS[k].n + '.' }); for (const m of this.jogo.mares.values()) for (const o of m.js.values()) if (o !== j) manda(o, s);
    },
    recebe(j, d) {
      const c = j.conta, q = Object.hasOwn(M.MI, d) && c.mi && c.mi[d]; if (!q || !q.t || q.n < q.m) return; const P = M.MI[d]; c.mi[d] = { e: Date.now() + (ESPERA || P.espera) * 1000, u: q.t + q.a };
      c.moedas = (c.moedas | 0) + P.moedas; manda(j, { t: 'mr', d, mo: P.moedas, po: P.po }); if (P.po) this.acha(j, 'po', P.po); if (P.amuleto) this.raro(j, 'amuleto'); this.xp(c, P.xp); this.mudou(j);
    },
    trocaMissao(j, d) { const c = j.conta, q = Object.hasOwn(M.MI, d) && c.mi && c.mi[d]; if (!q || !q.t || q.n >= q.m) return; c.mi[d] = { e: Date.now() + (ESPERA || M.MI[d].troca) * 1000, u: q.t + q.a }; this.mudou(j); },
    // a espera de alguma acabou: a próxima vai junto com o estado da pessoa
    novaMissao(j, ag) { const mi = j.conta.mi; if (mi) for (const d in mi) if (!mi[d].t && mi[d].e <= ag) { j.sujo = true; return; } }
  }
};
