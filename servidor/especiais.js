'use strict';
/* armas especiais: feitas pelo Mestre Bigorna, no Navio Mercante, com um item raro. A lista, o dano e o ritmo de cada uma estão em M.ESPEC (mundo.js). São da família 'especial': uma de cada vez, em um lugar próprio, junto com a espada, a lança e o resto.
   c.feitos.especial: qual está em uso (sinc, em eqbase.js). Já nascem raras (r 2), então têm conserto e podem ser aprimoradas.
   O poder só vale contra bicho e pirata; em gente é só o dano. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { hypot, random, min, max, round } = Math;
const { novo, sorteia } = require('./eqbase.js'), raros = require('./raros.js'), { maxV } = require('./contas.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const MAR = new Set(['tentaculo', 'polvo', 'caranguejo', 'gelado', 'brasa', 'rei', 'colosso']);

module.exports = {
  // forjar: { k }
  forjaEsp(j, k) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (typeof k !== 'string' || !Object.hasOwn(M.ESPEC, k) || M.ESPEC[k].forja || !this.aBordo(j)) return; const E = M.ESPEC[k], O = M.OBRAS[k];
    for (const r in E.r) if (this.temRaro(c, r, true) < E.r[r]) return nao('Falta ' + M.RAROS[r].n, M.RAROS[r].o + '.'); if ((c.moedas | 0) < E.m) return nao('Faltam moedas', 'Faça missões ou venda no Navio Mercante.'); for (const i in O.c) if (c.inv[i] < O.c[i]) return nao('Falta material', 'Traga tudo na mochila.');
    const inv = { ...c.inv }; for (const i in O.c) inv[i] -= O.c[i]; if (M.usados(inv, c.feitos) >= M.quadrados(c.feitos)) return nao('Mochila cheia', 'Libere um lugar para a arma nova.');
    this.paga(c, O.c, true); c.moedas -= E.m; for (const r in E.r) this.tiraRaro(c, r, E.r[r], true); this.xp(c, 150); const e = sorteia(novo(c, k, 2), 1); this.ganhaEq(j, e); raros.eq(c, e, 'forjou no Mestre Bigorna'); this.veste(j); manda(j, { t: 'esp', k }); this.mudou(j, true); this.jogo.contas.suja(c); console.log('arma especial:', c.n, k);
    const s = JSON.stringify({ t: 'av', a: `${c.n} forjou uma arma especial!`, b: O.n + ', com o Mestre Bigorna.' }); for (const m of this.jogo.mares.values()) for (const o of m.js.values()) if (o !== j) manda(o, s);
  },
  /* o golpe acertou um bicho: devolve o dano, já com o poder da arma, e deixa marcado o que continua depois (fogo, veneno, gelo) */
  poderEsp(j, il, e, w, D) {
    const c = j.conta; if (M.armaDe(c.feitos, w) !== 'especial') return D; const k = c.feitos.especial, ag = Date.now(), ef = (e, q, s) => this.quemVe(il.i, { t: 'ef', i: il.i, e: e.id, k: q, s }), outros = r => il.ini.filter(o => o !== e && !o.esc && hypot(o.x - e.x, o.z - e.z) < r + o.f.r);
    if (k === 'espfogo') { this.poeArde(j, il, e, 'fogo', round(D * .12), 3); ef(e, 'fogo', 3); }
    else if (k === 'lancav') { this.poeArde(j, il, e, 'veneno', round(D * .13), 5); ef(e, 'veneno', 5); }
    else if (k === 'martelof') { for (const o of outros(2.6)) { ef(o, 'fogo', 1); this.fereBicho(j, il, o, round(D * .6)); } ef(e, 'fogo', 1); }
    else if (k === 'machadog') { const o = outros(5).sort((a, b) => hypot(a.x - e.x, a.z - e.z) - hypot(b.x - e.x, b.z - e.z))[0]; ef(e, 'raio', .5); if (o) { ef(o, 'raio', .7); this.fereBicho(j, il, o, round(D * .4)); } }
    else if (k === 'adaga') { e.frio = ag + 2500; ef(e, 'gelo', 2.5); }
    else if (k === 'sabre') { if (random() < .2) { ef(e, 'fantasma', .6); return round(D * 1.7); } }
    else if (k === 'arpao') { if (MAR.has(e.tipo)) { ef(e, 'agua', .6); return round(D * 1.4); } }
    // Tridente das Marés: mais dois que estejam na frente, perto do primeiro
    else if (k === 'tridente') { const a = Math.atan2(e.x - j.x, e.z - j.z), frente = o => Math.cos(Math.atan2(o.x - j.x, o.z - j.z) - a) > .25; ef(e, 'agua', .6); for (const o of outros(3.4).filter(o => frente(o) && hypot(o.x - j.x, o.z - j.z) < 5.6 + o.f.r).sort((a, b) => hypot(a.x - e.x, a.z - e.z) - hypot(b.x - e.x, b.z - e.z)).slice(0, 2)) { ef(o, 'agua', .6); this.fereBicho(j, il, o, round(D * .8)); } }
    else if (k === 'laminaf') { if (M.noite(ag)) { ef(e, 'fantasma', .6); return round(D * 1.35); } }
    else if (k === 'lamina') { const v = min(6, round(min(D, e.hp) * .05)); if (v > 0 && c.corpo.v > 0) { c.corpo.v = min(maxV(c), c.corpo.v + v); this.mostraCorpo(j); } ef(e, 'fumaca', .6); }
    return D;
  },
  // fogo e veneno: um golpe pequeno por segundo. Um de cada tipo por bicho; bater de novo renova o tempo
  poeArde(j, il, e, k, d, n) { const L = this.ardem || (this.ardem = []), a = L.find(a => a.e === e && a.k === k); if (a) { a.j = j; a.d = max(a.d, d); a.n = n; } else L.push({ j, il, e, k, d, n, em: Date.now() + 1000 }); },
  passoArde(ag) { const L = this.ardem; if (!L || !L.length) return; for (const a of [...L]) { if (!a.il.ini.includes(a.e) || a.j.mar !== this) { L.splice(L.indexOf(a), 1); continue; } if (ag < a.em) continue; a.em = ag + 1000; if (--a.n <= 0) L.splice(L.indexOf(a), 1); const { rec, kx, kz } = a.e; this.fereBicho(a.j, a.il, a.e, a.d); Object.assign(a.e, { rec, kx, kz }); } }
};
