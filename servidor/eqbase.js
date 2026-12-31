'use strict';
/* equipamento de uma conta, sem depender do resto: c.eq = [{ id, k (qual, em M.EQUIP), r (raridade 0 a 2), u (usos que restam; sem ele, não gasta), on (1 equipado), m (aprimorada: 1 a 5), s (erros seguidos no Mestre Bigorna) }]; c.be: os guardados no baú de casa.
   Só o que está equipado e inteiro vale. sinc copia isso para c.feitos (machado, espada2, …), que é o que o resto do jogo consulta: quem precisa saber se a pessoa tem machado continua olhando c.feitos.machado. */
const M = require('../public/mundo.js');
const BASE = { machado2: ['machado'], picareta2: ['picareta'], picareta3: ['picareta', 'picareta2'], espada2: ['espada'], picaretag: ['picareta', 'picareta2', 'picareta3'], arcoal: ['arco'], escudor: ['escudo'], botasal: ['botas'] };      // o melhor também vale pelo mais simples
const inteiro = e => e.u === undefined || e.u > 1;
function sinc(c) {
  if (!c.eq) return;
  const f = c.feitos, rp = [0, 0, 0, 0, 0]; for (const k in M.EQUIP) delete f[k]; delete f.especial; delete f.bn; let n = 0; const ml = M.MELF.map(() => 0); for (const e of c.eq) { if (e.on && inteiro(e)) { f[e.k] = 1; if (M.EQUIP[e.k].f === 'especial') f.especial = e.k; const s = M.ROUPAF.indexOf(M.EQUIP[e.k].f); if (e.bn) (f.bn = f.bn || {})[M.EQUIP[e.k].f] = e.bn; if (s >= 0) rp[s] = M.EQUIP[e.k].rp ? M.EQUIP[e.k].rp : M.EQUIP[e.k].mt ? 3 + M.EQUIP[e.k].mt : e.r + 1; const q = M.MELF.indexOf(M.EQUIP[e.k].f); if (q >= 0) ml[q] = e.m | 0; for (const b of BASE[e.k] || []) f[b] = 1; } if (!(M.EQUIP[e.k].v && e.on)) n++; }
  if (rp.some(x => x)) f.rp = rp.join(''); else delete f.rp; if (ml.some(x => x)) f.ml = ml.join(''); else delete f.ml;      // o que está vestido e a raridade de cada peça (roupa, em mundo.js)
  { const e = c.nmao && c.eq.find(e => e.id === c.nmao), na = e && e.on && inteiro(e) && M.NA_MAO.includes(M.EQUIP[e.k].f); if (na) { f.mao = e.id; n--; } else delete f.mao; }      // c.nmao: a arma ou ferramenta que está na mão agora (o navegador avisa: 'nm', em mar.js). Também não ocupa (28/12, aviso do CaBriTo)
  n += M.quadS(c.sem); if (n) f.eqn = n; else delete f.eqn;      // sementes e mudas também ocupam (dono, 30/12). quantos quadrados da mochila o equipamento ocupa: o que está vestido não ocupa
}
// equipa e: um de cada família (machado, picareta, espada, corpo…)
function poe(c, e) { const f = M.EQUIP[e.k].f; for (const o of c.eq) if (o !== e && M.EQUIP[o.k].f === f) o.on = 0; e.on = 1; sinc(c); }
function novo(c, k, r = 0, u) { c.eqN = (c.eqN || 0) + 1; const m = M.durMax(k, r), e = { id: c.eqN, k, r }; if (m) e.u = Math.max(1, Math.min(m, u ?? m)); e.on = 0; return e; }
// contas de antes disto: cada coisa que a pessoa já tinha vira um equipamento comum, inteiro. O que ela não usa mais, por ter um melhor, vai para o baú
function migra(c) {
  c.be = Array.isArray(c.be) ? c.be : []; if (Array.isArray(c.eq)) { c.eq = c.eq.filter(e => M.EQUIP[e.k]); return sinc(c); } const tinha = Object.keys(M.EQUIP).filter(k => c.feitos[k]).sort((a, b) => (M.EQUIP[b].nv || 0) - (M.EQUIP[a].nv || 0)); c.eq = [];
  for (const k of tinha) { const e = novo(c, k), ja = c.eq.some(o => M.EQUIP[o.k].f === M.EQUIP[k].f); if (ja) c.be.push(e); else { e.on = 1; c.eq.push(e); } } if (c.feitos.arco) c.arcoJa = 1; c.eqF = Object.fromEntries(tinha.map(k => [k, 1])); sinc(c);
}
// o bônus sorteado (M.sorteiaBonus) vai no item, em bn, e na lista que vai para a tela é o 9º campo
const sorteia = (e, min) => { const b = M.sorteiaBonus(e.k, min); if (b) e.bn = b; return e; };
/* sementes e mudas (c.sem): 20 por quadrado, como os itens. poeSem muda a conta de uma (n negativo tira); cabeSem: quantas da k ainda entram na mochila */
function poeSem(c, k, n) { const s = c.sem = c.sem || {}; s[k] = (s[k] || 0) + n; if (!(s[k] > 0)) delete s[k]; sinc(c); }
const cabeSem = (c, k) => Math.max(0, M.quadrados(c.feitos) - M.usados(c.inv, c.feitos)) * M.PILHA + (M.PILHA - ((c.sem || {})[k] || 0) % M.PILHA) % M.PILHA;
const linha = e => e.bn ? [e.id, e.k, e.r, e.u ?? -1, e.on ? 1 : 0, e.m | 0, e.s | 0, 0, e.bn] : e.m || e.s ? [e.id, e.k, e.r, e.u ?? -1, e.on ? 1 : 0, e.m | 0, e.s | 0] : [e.id, e.k, e.r, e.u ?? -1, e.on ? 1 : 0];
module.exports = { poeSem, cabeSem, sinc, poe, novo, sorteia, migra, linha, inteiro };
