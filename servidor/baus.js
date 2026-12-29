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

/* o primeiro quadrado de cada baú, na mesma ordem da janela (equipamento, item, muda, semente): aparece em cima dele para quem está na ilha. [[baú, chave], …]; chave: 'ferro', 'e2espada' (e + raridade + qual), 's:milho' */
const topos = c => fotoBs(c).map(([b, i, s]) => { const e = (c.be || []).find(e => (e.b | 0) === b); if (e) return [b, 'e' + (e.r | 0) + e.k]; const k = M.ITENS.find(k => i[k] > 0); if (k) return [b, k]; const m = s && [...Object.keys(M.MUDA), ...Object.keys(M.PLANTA)].find(k => s[k] > 0); return m ? [b, 's:' + m] : null; }).filter(Boolean);

/* organizar os baús. GRUPOS: os tipos de coisa, na ordem em que ficam vizinhos quando faltam baús; f: a família (só depois de juntar dentro da família é que se misturam famílias). Os três últimos: raros, equipamento e sementes */
const GRUPOS = [
  { n: 'madeira e tecidos', f: 0, l: ['madeira', 'tabua', 'bordo', 'tbordo', 'fibra', 'pano', 'couro', 'la'] },
  { n: 'pedra e metal', f: 0, l: ['pedra', 'bloco', 'metal', 'prego'] },
  { n: 'minérios e pólvora', f: 0, l: ['ferro', 'barra', 'aco', 'ouro', 'barrao', 'obsidiana', 'enxofre', 'polvora', 'bala', 'perola'] },
  { n: 'frutas e colheita', f: 1, l: ['coco', 'fruta', 'milho', 'mandioca', 'melancia', 'abobora', 'cenoura', 'batata'] },
  { n: 'carne, peixe e ovos', f: 1, l: ['carne', 'peixea', 'sardinha', 'robalo', 'baiacu', 'atum', 'dourado', 'ovo', 'leite', 'trufa'] },
  { n: 'comida pronta', f: 1, l: ['assada', 'queijo', 'ovof', 'omelete', 'sopa', 'jantar', 'torta', 'bolo'] },
  { n: 'móveis', f: 0, l: M.MOVI.map(k => 'm_' + k) }, { n: 'itens raros', f: 2, l: M.ITENS.filter(M.ehRaro) }, { n: 'equipamento', f: 2, l: [] }, { n: 'sementes', f: 2, l: [] }], GE = 8, GS = 9, grupoDe = k => max(0, GRUPOS.findIndex(g => g.l.includes(k)));
// tudo o que está nos baús, separado por tipo: um tipo em cada baú, no baú que já tinha mais daquilo (apertar de novo não muda nada). Com menos baús que tipos, tipos parecidos dividem um. Devolve { baú: [tipos] }
function separa(c) {
  const bs = acerta(c), l = ids(c), it = {}, se = {}, be = c.be || [], pesos = {}; if (!l.length) return {};
  for (const b of l) { const p = pesos[b] = GRUPOS.map(() => 0); for (const k in bs[b].i) { it[k] = (it[k] || 0) + bs[b].i[k]; p[grupoDe(k)] += bs[b].i[k]; } for (const k in bs[b].s) { se[k] = (se[k] || 0) + bs[b].s[k]; p[GS] += bs[b].s[k]; } p[GE] = be.filter(e => (e.b | 0) === b).length * 25; }
  const q = GRUPOS.map((g, i) => l.reduce((s, b) => s + pesos[b][i], 0)), quer = s => max(1, Math.ceil(s.g.reduce((n, i) => n + (i < GE ? q[i] : 0), 0) / M.BAU_CABE), s.g.includes(GE) ? Math.ceil(be.length / EQ_B) : 1);
  let seg = GRUPOS.map((g, i) => ({ g: [i], n: q[i], f: g.f })).filter(s => s.n > 0); if (!seg.length) return {};
  while (seg.length > 1 && seg.reduce((n, s) => n + quer(s), 0) > l.length) { let m = 0, mv = Infinity; for (let i = 0; i + 1 < seg.length; i++) { const v = seg[i].n + seg[i + 1].n + (seg[i].f === seg[i + 1].f ? 0 : 1e9); if (v < mv) { mv = v; m = i; } } const [a, b] = seg.splice(m, 2); seg.splice(m, 0, { g: [...a.g, ...b.g], n: a.n + b.n, f: a.f === b.f ? a.f : -1 - m }); }
  const pares = [], usa = new Map(), vaga = seg.map(quer); seg.forEach((s, i) => { s.b = []; for (const b of l) pares.push([s.g.reduce((n, g) => n + pesos[b][g], 0), i, l.indexOf(b), b]); }); pares.sort((a, b) => b[0] - a[0] || a[1] - b[1] || a[2] - b[2]);
  for (const [, i, , b] of pares) if (vaga[i] > 0 && !usa.has(b)) { usa.set(b, i); vaga[i]--; seg[i].b.push(b); }
  for (const b of l) bs[b] = { i: {}, s: {} }; const poe = (b, k, n) => { const v = min(n, livre(c, b)); if (v > 0) bs[b].i[k] = (bs[b].i[k] || 0) + v; return n - max(0, v); }, sobra = [];
  for (const s of seg) { s.b.sort((a, b) => l.indexOf(a) - l.indexOf(b)); for (const g of s.g) { for (const k of GRUPOS[g].l) { let n = it[k] || 0; delete it[k]; for (const b of s.b) if (n > 0) n = poe(b, k, n); if (n > 0) sobra.push([k, n]); } if (g === GS) Object.assign(bs[s.b[0]].s, se); } }
  for (const k in it) sobra.push([k, it[k]]); for (let [k, n] of sobra) { for (const b of l) if (n > 0) n = poe(b, k, n); if (n > 0) bs[l[0]].i[k] = (bs[l[0]].i[k] || 0) + n; }
  const se_ = seg.find(s => s.g.includes(GE)); if (se_) { const n = {}, cabeE = b => (n[b] || 0) < EQ_B, ord = [...se_.b, ...l.filter(b => !se_.b.includes(b))]; for (const e of [...be].sort((a, b) => se_.b.includes(b.b | 0) - se_.b.includes(a.b | 0))) { const b = se_.b.includes(e.b | 0) && cabeE(e.b | 0) ? e.b | 0 : ord.find(cabeE) ?? l[0]; e.b = b; n[b] = (n[b] || 0) + 1; } }
  return Object.fromEntries(seg.flatMap(s => s.b.map(b => [b, s.g.map(g => GRUPOS[g].n)])));
}

const Mar = {
  /* os botões de organizar, dentro da janela do baú b. v: 1 da mochila para o baú que já tem aquilo (ou coisas do mesmo tipo) · 2 traz dos outros baús o que este já tem · 3 separa tudo por tipo */
  organiza(j, v, b) {
    const c = j.conta, bs = acerta(c), l = ids(c), diz = (a, b_) => manda(j, { t: 'av', a, b: b_ || '' }); if (l.length < 2) return diz('Você só tem um baú', 'Ponha outro em Construir, Móveis.');
    if (v === 1) {
      let n = 0, fica = 0; const foi = new Set(); for (const k of M.ITENS) { let q = c.inv[k] || 0; if (!q) continue; const g = GRUPOS[grupoDe(k)].l, tem = (b, l_) => l_.reduce((s, k) => s + (bs[b].i[k] || 0), 0), ord = [...l.filter(b => bs[b].i[k] > 0).sort((x, y) => tem(y, [k]) - tem(x, [k])), ...l.filter(b => !bs[b].i[k] && tem(b, g) > 0).sort((x, y) => tem(y, g) - tem(x, g))];
        for (const b of ord) { const m = min(q, livre(c, b)); if (m <= 0) continue; this.noBauN(c, b, k, m); c.inv[k] -= m; q -= m; n += m; foi.add(b); } fica += q; }
      if (!n) return diz(fica ? 'Nenhum baú tem isso ainda' : 'A mochila está vazia', fica ? 'Guarde um de cada no baú que você quiser. Depois eles vão sozinhos.' : '');
      if (c.comSaque) { c.sg = 1; if (!M.ITENS.some(k => c.inv[k] > 0)) { c.comSaque = false; c.saques = (c.saques || 0) + 1; this.xp(c, 15); } } diz('Guardado no lugar certo', `${n} ${n === 1 ? 'item' : 'itens'} em ${foi.size} ${foi.size === 1 ? 'baú' : 'baús'}.${fica ? ' O resto não tem baú certo ou não coube.' : ''}`);
    } else if (v === 2) {
      let n = 0; const eu = bs[b], meus = new Set((c.be || []).filter(e => (e.b | 0) === b).map(e => e.k)); let ne = (c.be || []).filter(e => (e.b | 0) === b).length;
      for (const o of l) { if (o === b) continue; for (const k in eu.i) { const m = min(bs[o].i[k] || 0, livre(c, b)); if (m > 0) { this.noBauN(c, o, k, -m); this.noBauN(c, b, k, m); n += m; } } for (const k in eu.s) if (bs[o].s[k]) { eu.s[k] += bs[o].s[k]; n += bs[o].s[k]; delete bs[o].s[k]; } }
      for (const e of c.be || []) if ((e.b | 0) !== b && meus.has(e.k) && ne < EQ_B) { e.b = b; ne++; n++; }
      if (!n) return vazioB(c, b) ? diz('Este baú está vazio', 'Ponha nele uma coisa de cada tipo que você quer juntar aqui.') : diz(livre(c, b) ? 'Já está tudo junto' : 'Baú cheio', livre(c, b) ? 'Os outros baús não têm nada igual ao que há neste.' : ''); diz('Tudo junto neste baú', `${n} ${n === 1 ? 'item veio' : 'itens vieram'} dos outros baús.`);
    } else if (v === 3) { const antes = JSON.stringify([c.bs, c.be]), r = separa(c), t = r[b]; if (JSON.stringify([c.bs, c.be]) === antes) return diz('Já está tudo separado'); diz('Baús separados por tipo', t ? 'Este ficou com ' + (t.length > 1 ? t.slice(0, -1).join(', ') + ' e ' + t[t.length - 1] : t[0]) + '.' : 'Este ficou vazio.'); } else return;
    this.mudou(j, true);
  },
  // uma vez por segundo: o que mudou em cima dos baús vai para quem está vendo a ilha
  passoTopos() { for (const il of this.ils) { if (!il.conta || !il.m || ![...this.js.values()].some(j => j.assin.has(il.i))) continue; const l = topos(il.conta), s = JSON.stringify(l); if (s === il.topS) continue; il.topS = s; this.quemVe(il.i, { t: 'bt', i: il.i, l }); } },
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
  viraPrimeiro(c, id) { acerta(c); c.bs[0] = c.bs[id]; delete c.bs[id]; if (c.bsE) { if (c.bsE[id]) c.bsE[0] = c.bsE[id]; else delete c.bsE[0]; delete c.bsE[id]; } for (const e of c.be || []) if ((e.b | 0) === id) delete e.b; }
};
module.exports = { topos, separa, GRUPOS, Mar, acerta, ids, livre, soma, vazioB, fotoBs, EQ_B, EQ_T };
