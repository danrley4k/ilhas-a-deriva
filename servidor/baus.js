'use strict';
/* cada baú guarda as suas coisas. c.bau continua sendo a soma de tudo que está guardado na ilha: é nele que o resto do jogo olha para fabricar, construir, saquear… sem saber em qual baú está.
   c.bs = { 0: { i: { madeira: 3, … }, s: { milho: 2, … } }, <id da coisa bau2>: … }: o que há em cada baú (i itens, s sementes e mudas). O primeiro baú (c.bp) é o 0. O equipamento guardado (c.be) diz em qual está: e.b (sem ele, no 0).
   acerta(c) põe as duas contas de acordo: o que saiu de c.bau por outro caminho (fabricar, roubo) sai dos baús, e o que entrou (material devolvido, jangada descarregada) vai para o baú que já tem aquilo, ou para o primeiro com espaço.
   Quem mexe em um baú só (as ações daqui) muda c.bs e c.bau juntos. Mar entra na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, min, max } = Math, EQ_B = 40, EQ_T = 200;      // equipamentos em um baú e na ilha toda
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const bauDe = c => c.bp === 0 ? null : c.bp || M.BAU, cresce = k => Object.hasOwn(M.PLANTA, k) || Object.hasOwn(M.MUDA, k);
const ids = c => [...(bauDe(c) ? [0] : []), ...(c.co || []).filter(o => o.k === 'bau2').map(o => o.id)];
const soma = b => { let n = 0; for (const k in b.i) n += b.i[k]; return n; }, livre = (c, b) => max(0, M.BAU_CABE - soma(c.bs[b]));

function acerta(c) {
  const l = ids(c); if (!l.length) l.push(0); if (!c.bs || typeof c.bs !== 'object') c.bs = {}; const bs = c.bs, p = l[0], sobra = {};
  for (const b in bs) if (!l.includes(+b)) { for (const k in bs[b].s) sobra[k] = (sobra[k] || 0) + bs[b].s[k]; delete bs[b]; } for (const b of l) { bs[b] = bs[b] || {}; bs[b].i = bs[b].i || {}; bs[b].s = bs[b].s || {}; } for (const k in sobra) bs[p].s[k] = (bs[p].s[k] || 0) + sobra[k];
  for (const e of c.be || []) if (!l.includes(e.b | 0)) e.b = p;
  for (const k of M.ITENS) {
    let d = c.bau[k] || 0; for (const b of l) d -= bs[b].i[k] || 0; if (!d) continue;
    if (d < 0) { for (const b of l) { const n = min(-d, bs[b].i[k] || 0); if (n) { bs[b].i[k] -= n; d += n; } } } else { for (const ja of [1, 0]) for (const b of l) { if (ja && !bs[b].i[k]) continue; const n = min(d, livre(c, b)); if (n > 0) { bs[b].i[k] = (bs[b].i[k] || 0) + n; d -= n; } } if (d > 0) bs[p].i[k] = (bs[p].i[k] || 0) + d; }
  }
  for (const b of l) for (const g of [bs[b].i, bs[b].s]) for (const k in g) if (!(g[k] > 0)) delete g[k];
  return bs;
}
const vazioB = (c, b) => { const q = acerta(c)[b]; return !q || !Object.keys(q.i).length && !Object.keys(q.s).length && !(c.be || []).some(e => (e.b | 0) === b); };
// o que vai para a tela: [[baú, itens, sementes], …]
const fotoBs = c => { const bs = acerta(c); return ids(c).map(b => [b, bs[b].i, Object.keys(bs[b].s).length ? bs[b].s : undefined]); };

const Mar = {
  // o baú em que a pessoa mexe: o que ela abriu (b), se estiver ao alcance; sem dizer qual, o mais perto. -1: nenhum
  qualBau(j, casa, b) {
    const c = j.conta, bp = casa && bauDe(c); if (!bp || j.modo !== 0) return -1; let m = -1, md = 3.6;
    for (const [id, x, z, an] of [[0, bp[0], bp[1], bp[3]], ...(c.co || []).filter(o => o.k === 'bau2').map(o => [o.id, o.x, o.z, o.a | 0])]) { const d = hypot(j.x - casa.x - x, j.z - casa.z - z); if (d >= 3.6 || !this.mesmoAndar(j, casa, x, z, an)) continue; if (id === b) return id; if (!Number.isInteger(b) && d < md) { md = d; m = id; } }
    return m;
  },
  // põe (n > 0) ou tira (n < 0) de um baú
  noBauN(c, b, k, n) { const q = c.bs[b].i; q[k] = (q[k] || 0) + n; c.bau[k] = (c.bau[k] || 0) + n; if (q[k] <= 0) delete q[k]; },
  guardaTudo(c, b) { acerta(c); let L = livre(c, b); for (const k of M.ITENS) { const n = min(L, c.inv[k] || 0); if (n > 0) { this.noBauN(c, b, k, n); c.inv[k] -= n; L -= n; } } },
  // sementes e mudas. d: 1 guarda, 0 pega
  bauSem(j, b, k, d, n) {
    const c = j.conta; if (!cresce(k) || !Number.isInteger(n) || n < 1) return; const s = acerta(c)[b].s; c.sem = c.sem || {}; const q = d ? min(n, c.sem[k] || 0, 999 - (s[k] || 0)) : min(n, s[k] || 0, 99 - (c.sem[k] || 0));
    if (q <= 0) { if (!d && s[k]) manda(j, { t: 'av', a: 'Você já leva muitas dessas', b: 'Cabem 99 de cada na mochila.' }); return; } c.sem[k] = (c.sem[k] || 0) + (d ? -q : q); s[k] = (s[k] || 0) + (d ? q : -q); if (!s[k]) delete s[k]; this.mudou(j, true);
  },
  // o primeiro baú vai ser retirado e há outro: o outro passa a ser o primeiro, com o que tem dentro
  viraPrimeiro(c, id) { acerta(c); c.bs[0] = c.bs[id]; delete c.bs[id]; for (const e of c.be || []) if ((e.b | 0) === id) delete e.b; }
};
module.exports = { Mar, acerta, ids, livre, soma, vazioB, fotoBs, EQ_B, EQ_T };
