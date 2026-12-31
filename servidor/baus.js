'use strict';
/* cada baú guarda as suas coisas. c.bau continua sendo a soma de tudo que está guardado na ilha: é nele que o resto do jogo olha para fabricar, construir, saquear… sem saber em qual baú está.
   c.bs = { 0: { i: { madeira: 3, … }, s: { milho: 2, … } }, <id da coisa bau2>: … }: o que há em cada baú (i itens, s sementes e mudas). O primeiro baú (c.bp) é o 0. O equipamento guardado (c.be) diz em qual está: e.b (sem ele, no 0).
   c.bl = { baú: nível } (sem ele, 1): o baú tem M.quadB(nível) quadrados, PILHA de cada item em cada um, e cada equipamento ocupa um. c.blg: os níveis dos baús guardados na mochila, para voltarem com o nível que tinham.
   Baú com mais do que cabe (os de antes de 30/12) não perde nada: só não entra mais.
   acerta(c) põe as duas contas de acordo: o que saiu de c.bau por outro caminho (fabricar, roubo) sai dos baús, e o que entrou (material devolvido, jangada descarregada) vai para o baú que já tem aquilo, ou para o primeiro com espaço.
   Quem mexe em um baú só (as ações daqui) muda c.bs e c.bau juntos. Mar entra na classe Mar. */
const M = require('../public/mundo.js'), { preso } = require('./cadeado.js'), { poeSem, cabeSem } = require('./eqbase.js');
const { hypot, min, max, ceil } = Math, EQ_T = 200;      // equipamentos nos baús da ilha toda
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const bauDe = c => c.bp === 0 ? null : c.bp || M.BAU, cresce = k => Object.hasOwn(M.PLANTA, k) || Object.hasOwn(M.MUDA, k);
const ids = c => [...(bauDe(c) ? [0] : []), ...(c.co || []).filter(o => o.k === 'bau2').map(o => o.id)];
const soma = b => { let n = 0; for (const k in b.i) n += b.i[k]; return n; }, nivelB = (c, b) => (c.bl && c.bl[b]) || 1, quadB = (c, b) => M.quadB(nivelB(c, b)), noB = (c, b) => (c.be || []).filter(e => (e.b | 0) === b).length, usaB = (c, b) => M.usaB(c.bs[b].i, noB(c, b), c.bs[b].s);
// quantos do item k ainda entram no baú b; sem k, quantos quadrados estão livres
const vagos = (c, b) => max(0, quadB(c, b) - usaB(c, b)), livre = (c, b, k) => { const u = usaB(c, b), q = quadB(c, b); return u > q ? 0 : (q - u) * M.PILHA + (M.PILHA - (c.bs[b].i[k] || 0) % M.PILHA) % M.PILHA; };
// quantas sementes ou mudas da k ainda entram no baú b: ocupam quadrado como os itens
const livreS = (c, b, k) => { const u = usaB(c, b), q = quadB(c, b); return u > q ? 0 : (q - u) * M.PILHA + (M.PILHA - (c.bs[b].s[k] || 0) % M.PILHA) % M.PILHA; };
// quantos do item k ainda entram na ilha, somando todos os baús
const cabeK = (c, k) => { acerta(c); return bauDe(c) ? ids(c).reduce((s, b) => s + livre(c, b, k), 0) : 0; };

function acerta(c) {
  const l = ids(c); if (!l.length) l.push(0); if (!c.bs || typeof c.bs !== 'object') c.bs = {}; const bs = c.bs, p = l[0], sobra = {};
  for (const b in bs) if (!l.includes(+b)) { for (const k in bs[b].s) sobra[k] = (sobra[k] || 0) + bs[b].s[k]; delete bs[b]; } if (c.bl) for (const b in c.bl) if (!l.includes(+b)) { if (c.bl[b] > 1) (c.blg = c.blg || []).push(c.bl[b]); delete c.bl[b]; } for (const b of l) { bs[b] = bs[b] || {}; bs[b].i = bs[b].i || {}; bs[b].s = bs[b].s || {}; } for (const k in sobra) bs[p].s[k] = (bs[p].s[k] || 0) + sobra[k];
  for (const e of c.be || []) if (!l.includes(e.b | 0)) e.b = p;
  for (const k of M.ITENS) {
    let d = c.bau[k] || 0; for (const b of l) d -= bs[b].i[k] || 0; if (!d) continue;
    if (d < 0) { for (const b of l) { const n = min(-d, bs[b].i[k] || 0); if (n) { bs[b].i[k] -= n; d += n; } } } else { for (const ja of [1, 0]) for (const b of l) { if (ja && !bs[b].i[k]) continue; const n = min(d, livre(c, b, k)); if (n > 0) { bs[b].i[k] = (bs[b].i[k] || 0) + n; d -= n; } } if (d > 0) bs[p].i[k] = (bs[p].i[k] || 0) + d; }
  }
  for (const b of l) for (const g of [bs[b].i, bs[b].s]) for (const k in g) if (!(g[k] > 0)) delete g[k];
  return bs;
}
const vazioB = (c, b) => { const q = acerta(c)[b]; return !q || !Object.keys(q.i).length && !Object.keys(q.s).length && !(c.be || []).some(e => (e.b | 0) === b); };
// o que vai para a tela: [[baú, itens, sementes], …]
const fotoBs = c => { const bs = acerta(c); return ids(c).map(b => [b, bs[b].i, Object.keys(bs[b].s).length ? bs[b].s : null, nivelB(c, b)]); };

/* o primeiro quadrado de cada baú, na mesma ordem da janela (equipamento, item, muda, semente): aparece em cima dele para quem está na ilha. [[baú, chave], …]; chave: 'ferro', 'e2espada' (e + raridade + qual), 's:milho' */
const topos = c => fotoBs(c).map(([b, i, s]) => { const e = (c.be || []).find(e => (e.b | 0) === b); if (e) return [b, 'e' + (e.r | 0) + e.k]; const k = M.ITENS.find(k => i[k] > 0); if (k) return [b, k]; const m = s && [...Object.keys(M.MUDA), ...Object.keys(M.PLANTA)].find(k => s[k] > 0); return m ? [b, 's:' + m] : null; }).filter(Boolean);

/* organizar os baús. GRUPOS: os tipos de coisa, na ordem em que ficam vizinhos quando faltam baús; f: a família (só depois de juntar dentro da família é que se misturam famílias). Os três últimos: raros, equipamento e sementes */
const GRUPOS = [
  { n: 'madeira e tecidos', f: 0, l: ['madeira', 'tabua', 'bordo', 'tbordo', 'fibra', 'corda', 'pano', 'couro', 'la', 'pena'] },
  { n: 'pedra e metal', f: 0, l: ['pedra', 'bloco', 'metal', 'prego'] },
  { n: 'minérios e pólvora', f: 0, l: ['cobre', 'barcobre', 'ferro', 'barra', 'aco', 'ouro', 'barrao', 'diamante', 'brilhante', 'obsidiana', 'enxofre', 'polvora', 'bala', 'perola'] },
  { n: 'frutas e colheita', f: 1, l: ['coco', 'fruta', 'milho', 'mandioca', 'melancia', 'abobora', 'cenoura', 'batata'] },
  { n: 'carne, peixe e ovos', f: 1, l: ['carne', 'peixea', 'sardinha', 'robalo', 'baiacu', 'atum', 'dourado', 'ovo', 'leite', 'trufa'] },
  { n: 'comida pronta', f: 1, l: ['assada', 'queijo', 'ovof', 'omelete', 'sopa', 'jantar', 'torta', 'bolo'] },
  { n: 'móveis', f: 0, l: M.MOVI.map(k => 'm_' + k) }, { n: 'itens raros', f: 2, l: M.ITENS.filter(M.ehRaro) }, { n: 'equipamento', f: 2, l: [] }, { n: 'sementes', f: 2, l: [] }], GE = 8, GS = 9, grupoDe = k => max(0, GRUPOS.findIndex(g => g.l.includes(k)));
// tudo o que está nos baús, separado por tipo: um tipo em cada baú, no baú que já tinha mais daquilo (apertar de novo não muda nada). Com menos baús que tipos, tipos parecidos dividem um. Devolve { baú: [tipos] }
function separa(c) {
  const bs = acerta(c), l = ids(c), it = {}, se = {}, be = c.be || [], pesos = {}; if (!l.length) return {};
  for (const b of l) { const p = pesos[b] = GRUPOS.map(() => 0); for (const k in bs[b].i) { it[k] = (it[k] || 0) + bs[b].i[k]; p[grupoDe(k)] += bs[b].i[k]; } for (const k in bs[b].s) { se[k] = (se[k] || 0) + bs[b].s[k]; p[GS] += bs[b].s[k]; } p[GE] = be.filter(e => (e.b | 0) === b).length * 25; }
  const q = GRUPOS.map((g, i) => l.reduce((s, b) => s + pesos[b][i], 0)), media = l.reduce((s, b) => s + quadB(c, b), 0) / l.length, sq = GRUPOS.map((g, i) => i === GE ? be.length : i === GS ? M.quadS(se) : g.l.reduce((s, k) => s + ceil((it[k] || 0) / M.PILHA), 0)), quer = s => max(1, ceil(s.g.reduce((n, i) => n + sq[i], 0) / media));
  let seg = GRUPOS.map((g, i) => ({ g: [i], n: q[i], f: g.f })).filter(s => s.n > 0); if (!seg.length) return {};
  while (seg.length > 1 && seg.reduce((n, s) => n + quer(s), 0) > l.length) { let m = 0, mv = Infinity; for (let i = 0; i + 1 < seg.length; i++) { const v = seg[i].n + seg[i + 1].n + (seg[i].f === seg[i + 1].f ? 0 : 1e9); if (v < mv) { mv = v; m = i; } } const [a, b] = seg.splice(m, 2); seg.splice(m, 0, { g: [...a.g, ...b.g], n: a.n + b.n, f: a.f === b.f ? a.f : -1 - m }); }
  const pares = [], usa = new Map(), vaga = seg.map(quer); seg.forEach((s, i) => { s.b = []; for (const b of l) pares.push([s.g.reduce((n, g) => n + pesos[b][g], 0), i, l.indexOf(b), b]); }); pares.sort((a, b) => b[0] - a[0] || a[1] - b[1] || a[2] - b[2]);
  for (const [, i, , b] of pares) if (vaga[i] > 0 && !usa.has(b)) { usa.set(b, i); vaga[i]--; seg[i].b.push(b); }
  for (const b of l) bs[b] = { i: {}, s: {} }; const eraB = new Map(be.map(e => [e, e.b | 0])); for (const e of be) e.b = -1; const poe = (b, k, n) => { const v = min(n, livre(c, b, k)); if (v > 0) bs[b].i[k] = (bs[b].i[k] || 0) + v; return n - max(0, v); }, sobra = [];
  for (const s of seg) { s.b.sort((a, b) => l.indexOf(a) - l.indexOf(b)); for (const g of s.g) { for (const k of GRUPOS[g].l) { let n = it[k] || 0; delete it[k]; for (const b of s.b) if (n > 0) n = poe(b, k, n); if (n > 0) sobra.push([k, n]); } if (g === GS) for (const k in se) { let n = se[k]; for (const b of [...s.b, ...l]) { const v = min(n, livreS(c, b, k)); if (v > 0) { bs[b].s[k] = (bs[b].s[k] || 0) + v; n -= v; } } if (n > 0) { const b = s.b[0]; bs[b].s[k] = (bs[b].s[k] || 0) + n; } } } }
  for (const k in it) sobra.push([k, it[k]]); for (let [k, n] of sobra) { for (const b of l) if (n > 0) n = poe(b, k, n); if (n > 0) bs[l[0]].i[k] = (bs[l[0]].i[k] || 0) + n; }
  const se_ = seg.find(s => s.g.includes(GE)); if (se_) { const cabeE = b => vagos(c, b) > 0, ord = [...se_.b, ...l.filter(b => !se_.b.includes(b))]; for (const e of [...be].sort((a, b) => se_.b.includes(eraB.get(b)) - se_.b.includes(eraB.get(a)))) { const era = eraB.get(e); e.b = se_.b.includes(era) && cabeE(era) ? era : ord.find(cabeE) ?? l[0]; } }
  return Object.fromEntries(seg.flatMap(s => s.b.map(b => [b, s.g.map(g => GRUPOS[g].n)])));
}

const Mar = {
  /* os botões de organizar, dentro da janela do baú b. v: 1 da mochila para o baú que já tem aquilo (ou coisas do mesmo tipo) · 2 traz dos outros baús o que este já tem · 3 separa tudo por tipo */
  organiza(j, v, b) {
    const c = j.conta, bs = acerta(c), l = ids(c), diz = (a, b_) => manda(j, { t: 'av', a, b: b_ || '' }); if (l.length < 2) return diz('Você só tem um baú', 'Ponha outro em Construir, Móveis.');
    if (v === 1) {
      let n = 0, fica = 0; const foi = new Set(); for (const k of M.ITENS) { let q = preso(c, k) ? 0 : c.inv[k] || 0; if (!q) continue; const g = GRUPOS[grupoDe(k)].l, tem = (b, l_) => l_.reduce((s, k) => s + (bs[b].i[k] || 0), 0), ord = [...l.filter(b => bs[b].i[k] > 0).sort((x, y) => tem(y, [k]) - tem(x, [k])), ...l.filter(b => !bs[b].i[k] && tem(b, g) > 0).sort((x, y) => tem(y, g) - tem(x, g))];
        for (const b of ord) { const m = min(q, livre(c, b, k)); if (m <= 0) continue; this.noBauN(c, b, k, m); c.inv[k] -= m; q -= m; n += m; foi.add(b); } fica += q; }
      if (!n) return diz(fica ? 'Nenhum baú tem isso ainda' : 'A mochila está vazia', fica ? 'Guarde um de cada no baú que você quiser. Depois eles vão sozinhos.' : '');
      if (c.comSaque) { c.sg = 1; if (!M.ITENS.some(k => c.inv[k] > 0)) { c.comSaque = false; c.saques = (c.saques || 0) + 1; this.xp(c, 15); } } diz('Guardado no lugar certo', `${n} ${n === 1 ? 'item' : 'itens'} em ${foi.size} ${foi.size === 1 ? 'baú' : 'baús'}.${fica ? ' O resto não tem baú certo ou não coube.' : ''}`);
    } else if (v === 2) {
      let n = 0; const eu = bs[b], meus = new Set((c.be || []).filter(e => (e.b | 0) === b).map(e => e.k)); 
      for (const o of l) { if (o === b) continue; for (const k in eu.i) { const m = min(bs[o].i[k] || 0, livre(c, b, k)); if (m > 0) { this.noBauN(c, o, k, -m); this.noBauN(c, b, k, m); n += m; } } for (const k in eu.s) if (bs[o].s[k]) { eu.s[k] += bs[o].s[k]; n += bs[o].s[k]; delete bs[o].s[k]; } }
      for (const e of c.be || []) if ((e.b | 0) !== b && meus.has(e.k) && vagos(c, b) > 0) { e.b = b; n++; }
      if (!n) return vazioB(c, b) ? diz('Este baú está vazio', 'Ponha nele uma coisa de cada tipo que você quer juntar aqui.') : diz(vagos(c, b) ? 'Já está tudo junto' : 'Baú cheio', vagos(c, b) ? 'Os outros baús não têm nada igual ao que há neste.' : ''); diz('Tudo junto neste baú', `${n} ${n === 1 ? 'item veio' : 'itens vieram'} dos outros baús.`);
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
  // devolve material: primeiro nos baús, o resto na mochila. Se não couber tudo, não mexe em nada e devolve false
  devolveTudo(c, itens) {
    acerta(c); const r = { ...itens }, foi = []; for (const b of ids(c)) for (const k in r) { const n = min(livre(c, b, k), r[k]); if (n > 0) { this.noBauN(c, b, k, n); r[k] -= n; foi.push([b, k, n]); } }
    const s = {}; for (const k in r) if (r[k] > 0) s[k] = r[k]; const g = Object.keys(s).length ? this.quantoCabe(c, s) : {}; if (Object.keys(s).some(k => (g[k] || 0) < s[k])) { for (const [b, k, n] of foi) this.noBauN(c, b, k, -n); return false; } for (const k in g) c.inv[k] += g[k]; return true;
  },
  guardaTudo(c, b) { acerta(c); for (const k of M.ITENS) { const n = preso(c, k) ? 0 : min(livre(c, b, k), c.inv[k] || 0); if (n > 0) { this.noBauN(c, b, k, n); c.inv[k] -= n; } } },
  // subir o nível do baú aberto. O material sai da mochila e dos baús da ilha
  sobeBau(j, b) {
    const c = j.conta, nv = nivelB(c, b) + 1, custo = M.BAU_NV[nv]; if (!custo) return manda(j, { t: 'av', a: 'Este baú já está no nível máximo', b: '' }); if (!this.eDono(c) && !this.paga(c, custo)) return manda(j, { t: 'av', a: 'Falta material', b: `Nível ${nv}: ${Object.entries(custo).map(([k, n]) => n + ' ' + (M.NOME_F[k] ? M.NOME_F[k][n > 1 ? 1 : 0] : k)).join(', ')}.` });
    c.bl = c.bl || {}; c.bl[b] = nv; acerta(c); this.xp(c, 5 * nv); this.mudou(j, true); manda(j, { t: 'av', a: `Baú nível ${nv}`, b: `Agora cabem ${M.quadB(nv)} quadrados.` });
  },
  // o baú foi para a mochila: o nível fica guardado; colocado de novo, volta com o maior que houver
  guardaNivel(c, b) { const n = nivelB(c, b); if (c.bl) delete c.bl[b]; if (n > 1) (c.blg = c.blg || []).push(n); },
  voltaNivel(c, b) { if (!c.blg || !c.blg.length) return; c.blg.sort((a, b) => a - b); c.bl = c.bl || {}; c.bl[b] = c.blg.pop(); },
  // sementes e mudas. d: 1 guarda, 0 pega
  bauSem(j, b, k, d, n) {
    const c = j.conta; if (!cresce(k) || !Number.isInteger(n) || n < 1) return; const s = acerta(c)[b].s; c.sem = c.sem || {}; const q = d ? min(n, c.sem[k] || 0, livreS(c, b, k)) : min(n, s[k] || 0, cabeSem(c, k));
    if (q <= 0) { if (d ? c.sem[k] : s[k]) manda(j, { t: 'av', a: d ? 'Baú cheio' : 'Mochila cheia', b: d ? 'Suba o nível dele ou use outro baú.' : 'Sementes e mudas também ocupam lugar: 20 em cada quadrado.' }); return; } poeSem(c, k, d ? -q : q); s[k] = (s[k] || 0) + (d ? q : -q); if (!s[k]) delete s[k]; this.mudou(j, true);
  },
  // o primeiro baú vai ser retirado e há outro: o outro passa a ser o primeiro, com o que tem dentro
  viraPrimeiro(c, id) { acerta(c); c.bs[0] = c.bs[id]; delete c.bs[id]; if (c.bl) { if (c.bl[id]) c.bl[0] = c.bl[id]; else delete c.bl[0]; delete c.bl[id]; } if (c.bsE) { if (c.bsE[id]) c.bsE[0] = c.bsE[id]; else delete c.bsE[0]; delete c.bsE[id]; } for (const e of c.be || []) if ((e.b | 0) === id) delete e.b; }
};
module.exports = { livreS, topos, separa, GRUPOS, Mar, acerta, ids, livre, vagos, cabeK, nivelB, soma, vazioB, fotoBs, EQ_T };
