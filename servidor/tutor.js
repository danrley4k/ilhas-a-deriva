'use strict';
/* tutorial: a lista de passos está em mundo.js (TUTOR). Aqui o servidor confere, uma vez por segundo, se a pessoa já fez o passo em que está, e paga as moedas. Assim ninguém inventa que terminou.
   c.tu: quantos passos já foram. Conta de antes do tutorial começa no primeiro passo que falta, sem pagar os de trás; do nível TU_NV em diante, não tem tutorial. Quem pula tudo fica com N + 1: aí nem as dicas soltas aparecem */
const M = require('../public/mundo.js'), N = M.TUTOR.length;
const feito = (c, i, g) => !!M.TUTOR[i].ok(c, k => (c.inv[k] || 0) + (c.bau[k] || 0), g);
const comeca = c => { if (c.tu !== undefined) return; if (M.nivel(c.xp || 0) >= M.TU_NV) { c.tu = N; return; } let i = 0; while (i < N && feito(c, i, (c.gado || []).length)) i++; c.tu = i; };
module.exports = { comeca, passo(mar, j) {
  const c = j.conta, l = c.lugar; if (!(c.tu < N)) return; if (M.nivel(c.xp) >= M.TU_NV) { c.tu = N; j.sujo = true; return; }
  const g = M.TUTOR[c.tu].k === 'animal' && l && l.mar === mar ? mar.gado.filter(a => a.dono === c.dc.id && a.i === l.i && !a.jp).length : 0; if (!feito(c, c.tu, g)) return;
  const s = M.TUTOR[c.tu]; c.tu++; const parte = c.tu === M.TU_1 ? 1 : c.tu === N ? 2 : 0, m = s.m + (parte ? M.TU_FIM : 0); c.moedas = (c.moedas | 0) + m; j.ws.send(JSON.stringify({ t: 'tu', k: s.k, n: c.tu, m, p: parte })); mar.mudou(j, true);
}, pula(mar, j, tudo) { const c = j.conta; if (!(c.tu < N)) return; c.tu = tudo ? N + 1 : c.tu + 1; mar.mudou(j, true); } };
