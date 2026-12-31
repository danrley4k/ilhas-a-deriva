'use strict';
/* as ilhas do tesouro, as de evento e a caverna crescem com quem chega (dono, 30/12: "as ilhas ainda mais forte quando surgir novamente, para o nível do jogador, principalmente em grupos").
   A dificuldade sorteada (M.DIFS) continua sendo o mínimo: quem está começando não vê diferença. Quando alguém pisa, medeForca olha o mais forte dos que estão lá (nível e equipamento) e quantos são, e soma níveis: il.mais. Chegou alguém mais forte, ou mais gente: sobe de novo, e nunca desce até a maré levar.
   il.vt (0 a 3): quantas vezes seguidas a ilha daquele lugar foi saqueada antes de afundar. A próxima surge um nível mais forte por vez; se ninguém mexer, ela volta atrás.
   Campeões (e.camp): um ou mais bichos maiores e dourados, com muito mais vida. il.cp: quantos já vieram. Quem ajuda a derrubar ganha moedas, e as chances de item raro são bem maiores.
   A lista de números está em REGRA, na ordem das dificuldades: fácil, média, difícil, muito difícil, evento e caverna. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, sin, cos, min, max, floor, random, round } = Math, r2 = v => Math.round(v * 100) / 100, manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
// de: a força a partir da qual a ilha cresce; q: quantos níveis por ponto de força; g: níveis por pessoa a mais; teto: até quanto pode somar
const REGRA = [{ de: 7, q: .25, g: .8, teto: 6 }, { de: 6, q: .42, g: 1.6, teto: 13 }, { de: 7, q: .52, g: 2.2, teto: 16 }, { de: 9, q: .56, g: 2.6, teto: 14 }, { de: 7, q: .45, g: 1.6, teto: 16 }, { de: 9, q: .56, g: 2.4, teto: 15 }];
const TETO = 29, DANO = 2.7, CAMP = { hp: 2.4, d: 1.25, r: 1.25, al: .3, xp: 3 };

module.exports = {
  // a força de alguém: o nível conta um pouco mais que a metade, e o equipamento (forcaEq, em bando.js), o resto. Começo de jogo: até 5; bem equipado no nível 20: uns 18; o máximo passa de 26
  poderDe(c) { return M.nivel(c.xp) * .55 + this.forcaEq(c) * 1.6; },
  regraD(il) { return REGRA[il.m.cava ? 5 : il.m.ev ? 4 : il.df ?? max(0, M.difIlha(il.i))]; },
  // quantos níveis a ilha ganha com estas pessoas
  maisDe(il, l) {
    if (!l.length) return 0; const R = this.regraD(il), p = max(...l.map(j => this.poderDe(j.conta))), v = min(1, p / 10), n = min(4, l.length);
    return min(R.teto, round(max(0, p - R.de) * R.q + ((n - 1) * R.g + (R === REGRA[0] ? 0 : il.vt || 0)) * v));
  },
  quemNa(il) { return il.m.cava ? this.genteCava(il) : [...this.js.values()].filter(j => j.modo === 0 && hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.2 && M.altI(il, j.x, j.z) - il.sink > 0); },
  // a vida e o dano de um bicho nesta ilha. Acima do nível 15 o dano continua subindo
  fDe(il, tipo, camp) { const f = M.forca(tipo, il.nv, DANO); return camp ? { ...f, hp: round(f.hp * CAMP.hp), d: round(f.d * CAMP.d), r: f.r * CAMP.r, al: f.al === undefined ? undefined : f.al + CAMP.al, xp: round(f.xp * CAMP.xp) } : f; },
  // alguém chegou: a ilha cresce, se for o caso. Devolve true se cresceu
  medeForca(il) {
    const l = this.quemNa(il), era = il.mais || 0, n = this.maisDe(il, l), R = this.regraD(il); if (!l.length) return false; let subiu = false;
    if (n > era && this.nvDe(il) < TETO) { il.mais = min(n, era + TETO - this.nvDe(il)); this.fortalece(il, this.nvDe(il)); if ((il.gente || 0) > 1 || il.m.ev || il.m.cava) this.reforca(il); subiu = il.mais > era; }
    const q = R === REGRA[0] ? 0 : il.nv < 10 && l.length < 2 ? 0 : 1 + (l.length > 1 ? 1 : 0) + (l.length > 3 ? 1 : 0) - (il.nv < 10 ? 1 : 0); while ((il.cp || 0) < q) { il.cp = (il.cp || 0) + 1; if (this.poeCampeao(il)) subiu = true; }
    if (subiu && il.mais) for (const j of l) if (j.dsf !== il.i + ':' + il.nv) { j.dsf = il.i + ':' + il.nv; manda(j, { t: 'dsf', i: il.i, n: il.nv, m: il.mais, g: l.length, c: il.ini.filter(e => e.camp).length, v: R === REGRA[0] ? 0 : il.vt || 0 }); }
    return subiu;
  },
  // um dos bichos da ilha, longe de quem está nela, vira campeão
  poeCampeao(il) {
    const js = [...this.js.values()], l = il.ini.filter(e => !e.camp && !e.f.chefe && !e.f.gen && !e.f.pir && !e.f.ave && !e.f.mol && !e.f.amg && e.tipo !== 'rei' && e.tipo !== 'alfa' && e.hp >= e.f.hp && !(e.brabo > 0) && !js.some(j => hypot(j.x - e.x, j.z - e.z) < 14)).sort((a, b) => b.f.hp - a.f.hp); if (!l.length) return false;
    const e = l[floor(random() * min(3, l.length))]; e.camp = 1; e.f = this.fDe(il, e.tipo, 1); e.hp = e.f.hp; e.esc = 0; return true;
  },
  // caiu um campeão: moedas para quem está perto, e mais chance de item raro para quem derrubou
  caiCampeao(j, il, e) {
    const mo = 8 + il.nv; this.derrubou(j, e.tipo, M.fartura(il.nv) * 3); if (random() < .10) this.achaEq(j);
    for (const o of this.js.values()) if (o === j || hypot(o.x - e.x, o.z - e.z) < 30 && (this.jogo.noGrupo(j.conta, o.conta) || this.jogo.contas.saoAmigos(j.conta, o.conta) || o.conta.dc === j.conta.dc)) { o.conta.moedas = (o.conta.moedas | 0) + mo; this.jogo.contas.suja(o.conta); this.mudou(o); manda(o, { t: 'av', a: 'Campeão derrotado!', b: `+${mo} moedas.` }); }
  },
  // a ilha vai ser trocada: conta se ela foi saqueada, para a próxima surgir mais forte
  contaVolta(il) { const l = il.cxs || [], ab = l.filter(k => k.ab).length; il.vt = !il.m || !l.length ? il.vt || 0 : ab >= l.length * .5 ? min(3, (il.vt || 0) + 1) : max(0, (il.vt || 0) - 1); }
};
