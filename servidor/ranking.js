'use strict';
/* ranking e lista de quem está jogando: GET /ranking. Só vai o que todo mundo já vê no jogo (apelido, nível, aparência) e os números de cada conta:
   c.tp segundos jogados, c.mt monstros, c.ch chefes, c.du jogadores vencidos, c.saques. Contam a partir de 23/12/2026.
   l: [apelido, xp, tempo, monstros, chefes, duelos, saques, jogando agora, cor, mulher, aparência]; on: [apelido, xp, segundos desde que entrou, mar, cor, mulher, aparência] */
const { corDe, nomeVale } = require('./contas.js');
const TOPO = 60, VALE = 5000; let em = 0, txt = '';
function ranking(contas, jogo) {
  const ag = Date.now(); if (ag - em < VALE) return txt; em = ag;
  const t = [...contas.m.values()].filter(c => nomeVale(c.n) && !c.doDono && (c.xp > 0 || c.tp > 60)), vai = new Set();
  for (const f of [c => c.xp, c => c.tp, c => c.mt, c => c.ch, c => c.du, c => c.saques]) for (const c of t.sort((a, b) => (f(b) || 0) - (f(a) || 0) || b.xp - a.xp).slice(0, TOPO)) vai.add(c);
  const on = []; for (const m of jogo.mares.values()) for (const j of m.js.values()) if (j.conta) on.push([j.conta.n, j.conta.xp, Math.round((ag - j.desde) / 1000), m.id, corDe(j.conta), j.conta.fem || 0, j.conta.vis]);
  return txt = JSON.stringify({ l: [...vai].map(c => [c.n, c.xp, c.tp || 0, c.mt || 0, c.ch || 0, c.du || 0, c.saques || 0, c.j ? 1 : 0, corDe(c), c.fem || 0, c.vis]), on: on.sort((a, b) => b[1] - a[1]) });
}
module.exports = { ranking };
