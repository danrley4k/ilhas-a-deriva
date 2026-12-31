'use strict';
/* ajustes que o dono do jogo pede na própria conta, para testar. Cada um vale uma vez só, na partida do servidor: fica anotado em c.ord, e o que havia antes, em c.antes (para poder voltar).
   Só mexe na conta do dono (servidor/porta.js acha essa conta pelo número guardado em dono.json, não pelo apelido). Pedido já feito pode sair da lista */
const { sincN } = require('./nau.js'), E = require('./eqbase.js'), M = require('../public/mundo.js');
// sobe o barco que está na água até o nível n, inteiro
const barco = (c, n) => { const b = c.barcos[c.bu | 0]; b.n = Math.max(b.n, n); b.e = {}; delete b.q; delete c.jv; c.troncos = M.TRONCOS; c.amarrada = true; sincN(c); };
const LISTA = [
  { id: 'barco10', faz: c => barco(c, 10) },
  // o 1º canhão no barco que está na água, com 30 balas e 30 pólvoras na mochila
  { id: 'canhao1', faz(c) { const b = c.barcos[c.bu | 0]; if (b.n < 5) throw new Error('barco abaixo do nível 5'); b.p = b.p || {}; b.p.can1 = 1; c.inv.bala += 30; c.inv.polvora += 30; sincN(c); } },
  { id: 'barco15', faz: c => barco(c, 15) },
  // o nível 20 completo: os 4 canhões, lanternas, proa de ferro e chapas
  { id: 'barco20', faz(c) { const b = c.barcos[c.bu | 0]; b.p = b.p || {}; for (const k in M.PECAS_N) b.p[k] = 1; barco(c, 20); } },
  // o traje azul de corsário inteiro (raro), já vestido (25/12). A roupa que estava no corpo vai para o baú
  { id: 'traje', faz(c) { E.migra(c); for (const k of M.ROUPA) { const f = M.EQUIP[k].f, v = c.eq.filter(e => e.on && M.EQUIP[e.k].f === f); for (const e of v) { e.on = 0; c.eq.splice(c.eq.indexOf(e), 1); c.be.push(e); } const e = E.novo(c, k, 2); c.eq.push(e); E.poe(c, e); } } },
  // a espada de fogo na mão e as outras sete armas especiais na mochila (25/12). O que não couber na mochila vai para o baú
  { id: 'armas8', faz(c) { E.migra(c); for (const k of M.ESPK.filter(k => !M.ESPEC[k].forja)) { const e = E.novo(c, k, 2), cabe = M.usados(c.inv, c.feitos) < M.quadrados(c.feitos); (cabe ? c.eq : c.be).push(e); if (k === 'espfogo' && cabe) E.poe(c, e); E.sinc(c); } } },
  // o píer no nível máximo (25/12)
  { id: 'pier12', faz(c) { for (const k in M.NVC) c.feitos[k] = 1; } },
  // 200 balas de canhão e 200 pólvoras (25/12): no baú do barco que está em uso, de onde os canhões tiram; o que não couber vai para o baú de casa
  { id: 'balas200', faz(c) { c.bj = c.bj || {}; for (const k of ['bala', 'polvora']) { const P = M.PILHA, usa = M.ITENS.reduce((s, i) => s + (i === k ? 0 : Math.ceil((c.bj[i] || 0) / P)), 0), n = Math.max(0, Math.min(200, (M.BAUJ(c.feitos) - usa) * P - (c.bj[k] || 0))); c.bj[k] = (c.bj[k] || 0) + n; c.bau[k] = (c.bau[k] || 0) + 200 - n; } } }
];
// o LIVE em cima do nome de quem transmite o jogo (26/12), uma vez só. Depois, o dono põe e tira no painel dele
function live(contas) { const c = contas.doNome('CaBriTo'); if (c && !c.liveJa) { c.live = c.liveJa = 1; contas.suja(c); } }
/* a águia de companhia que o dono mandou para o CR7 (31/12), uma vez só: já adulta, de barriga cheia e com ele. Os dois recebem um recado ao entrar. Se o apelido não existir, o dono fica sabendo e tenta de novo na próxima partida do servidor */
function aguiaCR7(contas, dono) {
  const D = dono && contas.m.get(dono), diz = (c, txt) => { if (!c) return; c.recados.push({ txt, em: Date.now() }); contas.suja(c); }, c = contas.doNome('CR7'); if (D && D.agCR) return;
  if (!c) { if (D && !D.agCn) { D.agCn = 1; diz(D, 'Não achei uma conta com o apelido CR7. A águia ainda não foi entregue: me diga o apelido certo.'); } return; } if (c.agJa) return;
  const b = Object.entries(M.PET_B).map(([k, v]) => [k, v.p]); c.pets = c.pets || []; const p = { id: (c.petN = (c.petN | 0) + 1), k: 'aguia', q: 0, xp: 0, f: 100, hp: 1, b: M.sorteiaPeso(b, Math.random()), x: 2, z: 4, pr: Date.now() };
  c.pets.push(p); c.petU = p.id; c.agJa = 1; diz(c, 'Você ganhou uma águia de companhia! Ela já está com você. Veja em Seus bichos.'); if (D) { D.agCR = 1; diz(D, `A águia foi entregue para ${c.n} e já está com ele.`); }
}
// 31/12: a águia gigante de montar, para o dono testar na conta do CR7. c.mont fica na conta; tirar é só apagar (e trocar montCR7 por false)
const montCR7 = true;
function montaCR7(contas, dono) {
  const c = contas.doNome('CR7'); if (!c || !!c.mont === montCR7) return; if (montCR7) c.mont = 1; else delete c.mont; const diz = (q, txt) => { if (!q) return; q.recados.push({ txt, em: Date.now() }); contas.suja(q); }; contas.suja(c);
  if (montCR7) { diz(c, 'Você tem uma águia gigante de montar! Em lugar aberto, toque no botão Montar.'); if (dono !== c.id) diz(dono && contas.m.get(dono), `A águia de montar está na conta ${c.n}.`); }
}
function pedidos(contas, dono) {
  live(contas); aguiaCR7(contas, dono); montaCR7(contas, dono);
  const c = dono && contas.m.get(dono); if (!c) return 0; let n = 0; c.ord = Array.isArray(c.ord) ? c.ord : [];
  for (const p of LISTA) { if (c.ord.includes(p.id)) continue; (c.antes = c.antes || {})[p.id] = JSON.parse(JSON.stringify({ barcos: c.barcos, bu: c.bu, jv: c.jv, inv: c.inv, troncos: c.troncos, amarrada: c.amarrada, eq: c.eq, be: c.be, feitos: { ...c.feitos } })); try { p.faz(c); c.ord.push(p.id); n++; } catch (e) { console.error('pedido', p.id, e.message); } }
  if (n) { c.poder = contas.poder(c); contas.suja(c); } return n;
}
module.exports = { pedidos };
