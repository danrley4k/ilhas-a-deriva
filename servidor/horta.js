'use strict';
/* o que a pessoa põe na ilha dela fora da casa: por enquanto, canteiros. Tudo fica em c.co = [{ id, k (qual coisa, em M.COISAS), x, z, r, p (o que está plantado), g (segundos já crescidos), t (quando g foi contado), w (regado) }].
   As sementes ficam em c.sem = { milho: 3, … }, fora da mochila, e não se perdem na morte.
   A planta cresce mesmo com a pessoa fora do jogo: com água, no tempo de M.PLANTA; sem água, na metade da velocidade. Quem colhe, rega e planta: o dono e o grupo dele.
   HORTA=vezes mais rápido, no ambiente, é para testar. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, random, floor, min, round } = Math, r2 = v => round(v * 100) / 100, RAPIDO = +process.env.HORTA || 1;
const { mascara, bauDe } = require('./contas.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const cresceu = (o, ag) => min(M.PLANTA[o.p].T, o.g + (ag - o.t) / 1000 * (o.w ? 1 : .5) * (M.COISAS[o.k].rap || 1) * RAPIDO), pronta = (o, ag) => !!o.p && cresceu(o, ag) >= M.PLANTA[o.p].T;

module.exports = {
  fotoCo(c, ag = Date.now()) { return (c.co || []).map(o => [o.id, o.k, o.x, o.z, o.r, o.p || 0, o.p ? round(cresceu(o, ag)) : 0, o.w ? 1 : 0]); },
  mandaCo(il) { this.quemVe(il.i, { t: 'hr', i: il.i, l: this.fotoCo(il.conta) }); },
  daSemente(j, k, n = 1) { const c = j.conta; c.sem = c.sem || {}; c.sem[k] = min(99, (c.sem[k] || 0) + n); manda(j, { t: 'sm', k, n }); this.mudou(j); },
  // achada em um arbusto ou em uma caixa
  achaSemente(j, l, em) { if (random() < em) this.daSemente(j, l[floor(random() * l.length)]); },
  // o canteiro que a pessoa pode mexer: na ilha dela ou na de alguém do grupo
  canteiro(j, id, r = 3.6) { for (const il of this.ils) { const c = il.conta; if (!c || !c.co || !c.co.length || hypot(j.x - il.x, j.z - il.z) > 60 || c !== j.conta && !this.jogo.noGrupo(j.conta, c)) continue; const o = c.co.find(o => o.id === id); if (o && M.COISAS[o.k].horta && hypot(j.x - il.x - o.x, j.z - il.z - o.z) < r) return { il, c, o }; } return null; },
  // põe uma coisa na própria ilha. Devolve true se coube
  poeCoisa(j, casa, k, x, z, r) {
    const c = j.conta; c.co = c.co || []; const e = M.podeCoisa(casa.m, casa.pc, n => casa.hp[n] > 0, M.presentes(c.mv, mascara(c), c.co), bauDe(c), c.co, k, x, z, r).e; if (e) { manda(j, { t: 'av', a: e, b: '' }); return false; }
    c.coN = (c.coN || 0) + 1; c.co.push({ id: c.coN, k, x: r2(x), z: r2(z), r: r2(r % (Math.PI * 2)) }); this.limpaLugar(j, casa); if (M.COISAS[k].horta && !c.sem) { this.daSemente(j, 'milho', 4); manda(j, { t: 'av', a: 'Você ganhou 4 sementes de milho', b: 'Chegue perto da terra para plantar.' }); } this.mudou(j); this.mandaCo(casa); return true;
  },
  acaoHorta(j, d) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => manda(j, { t: 'av', a, b }), casa = c.lugar && c.lugar.mar === this ? this.ils[c.lugar.i] : null; if (j.modo !== 0) return;
    if (d.a === 'pc') {                                             // pôr uma coisa na própria ilha
      const T = Object.hasOwn(M.COISAS, d.k) && M.COISAS[d.k]; if (!casa || !T || ![d.x, d.z, d.r].every(Number.isFinite) || hypot(j.x - casa.x - d.x, j.z - casa.z - d.z) > 16) return; c.co = c.co || [];
      if (d.k === 'arado') return; for (const k in T.c) if (c.inv[k] + c.bau[k] < T.c[k]) return nao('Falta material'); if (this.poeCoisa(j, casa, d.k, d.x, d.z, d.r)) { this.paga(c, T.c); this.mudou(j); } return;      // terra arada só com a enxada
    }
    if (d.a === 'tc') {                                             // tirar: o material volta, e a semente de quem estava crescendo também
      const k = casa && c.co ? c.co.findIndex(o => o.id === d.id) : -1; if (k < 0) return; const o = c.co[k]; if (hypot(j.x - casa.x - o.x, j.z - casa.z - o.z) > 16) return; if (pronta(o, ag)) return nao('Colha antes de remover'); c.co.splice(k, 1); this.da(j, M.COISAS[o.k].c); if (o.p) this.daSemente(j, o.p); this.mudou(j); return this.mandaCo(casa);
    }
    const q = this.canteiro(j, d.id, 7); if (!q) return; const { il, c: dono, o } = q, muda = () => { this.jogo.contas.suja(dono); this.mandaCo(il); };
    if (d.a === 'pl') {                                             // plantar
      if (o.p || !Object.hasOwn(M.PLANTA, d.s) || !(c.sem && c.sem[d.s] > 0)) return; c.sem[d.s]--; o.p = d.s; o.g = 0; o.t = ag; o.w = 0; this.mudou(j); return muda();
    }
    if (d.a === 'rg') {                                             // regar: um gole do cantil molha todos os canteiros em volta
      if (!c.feitos.cantil || !((c.agua | 0) > 0)) return nao('Cantil vazio', 'Encha na beira do mar.'); let n = 0; for (const v of dono.co) if (v.p && !v.w && !pronta(v, ag) && hypot(j.x - il.x - v.x, j.z - il.z - v.z) < 4.5) { v.g = cresceu(v, ag); v.t = ag; v.w = 1; n++; } if (!n) return; c.agua--; this.mudou(j); manda(j, { t: 'rg', n }); return muda();
    }
    if (d.a === 'hc') {                                             // colher tudo que está pronto por perto
      let n = 0; const da = {}; for (const v of dono.co) if (pronta(v, ag) && (v === o || hypot(j.x - il.x - v.x, j.z - il.z - v.z) < 3.4)) { const P = M.PLANTA[v.p]; for (const k in P.da) da[k] = (da[k] || 0) + P.da[k]; const s = v.p; this.daSemente(j, s, 1 + (random() < .35 ? 1 : 0)); v.p = v.g = v.t = v.w = undefined; n++; } if (!n) return;
      this.da(j, da); this.colheu(j, da); this.xp(c, 4 * n); this.mudou(j); return muda();
    }
  }
};
