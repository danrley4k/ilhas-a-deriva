'use strict';
/* pesca: a pessoa joga a linha, espera a boia afundar e puxa na hora certa. Quem decide quando morde, o que é e se deu tempo é o servidor.
   j.psc = { x, z (onde está a boia), px, pz (onde a pessoa estava), f (1 esperando, 2 mordeu), em (quando morde), ate (até quando dá para puxar), v (quantas escaparam) }.
   Listas em mundo.js: PEIXE (onde vive, tamanho, tempo para puxar) e ACHADO (o que mais vem na linha). Na conta: c.pz = { sardinha: [quantas, a maior em kg], … }.
   PESCA=segundos até morder, no ambiente, é para testar. Estas funções entram na classe Mar. */
const { mascara } = require('./contas.js'), M = require('../public/mundo.js');
const { hypot, random, round, floor } = Math, r2 = v => round(v * 100) / 100, TESTE = +process.env.PESCA || 0, FOLGA = 450;      // FOLGA: ms a mais, pelo tempo que a mensagem leva para chegar
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const espera = () => TESTE ? TESTE * 1000 : 2600 + random() * 6800;

module.exports = {
  // o que mordeu: no mar fundo há peixe grande; de noite o dourado aparece mais
  morde(x, z) {
    const fundo = this.alt(x, z) <= M.FUNDO, noite = M.noite(Date.now()), l = []; for (const k in M.PEIXE) { const P = M.PEIXE[k]; l.push([k, (fundo ? P.fundo : P.raso) * (noite ? P.noite || 1 : 1)]); } for (const k in M.ACHADO) l.push([k, M.ACHADO[k]]);
    let s = random() * l.reduce((a, q) => a + q[1], 0); for (const [k, p] of l) if ((s -= p) < 0) return k; return l[0][0];
  },
  lanca(j, d) {
    const c = j.conta, ag = Date.now(); if (!c.feitos.vara || j.modo !== 0 || j.psc || !Number.isFinite(d.x) || !Number.isFinite(d.z)) return; const D = hypot(d.x - j.x, d.z - j.z); if (D > 11 || D < 1) return;
    if (!this.aguaBoa(d.x, d.z)) return manda(j, { t: 'av', a: 'Jogue a linha na água', b: '' }); j.psc = { x: r2(d.x), z: r2(d.z), px: j.x, pz: j.z, f: 1, em: ag + espera(), v: 0 }; manda(j, { t: 'ps', f: 1 }); this.pertoDe(j, { t: 'pz', id: j.id, x: j.psc.x, z: j.psc.z });
  },
  aguaBoa(x, z) { if (!(this.alt(x, z) < -.5) || !this.naAgua2(x, z)) return false; for (const j of this.js.values()) if (j.jg && hypot(x - j.jg[0], z - j.jg[1]) < 2.7) return false; return true; },      // nem em cima de uma jangada
  naAgua2(x, z) { if (this.pisoN(x, z) !== null) return false; for (const il of this.ils) if (il.m && il.m.pier && hypot(x - il.x, z - il.z) < 99 && M.noDeque(il.m, il.conta ? M.nvCais(mascara(il.conta)) : 1, x - il.x, z - il.z, .2)) return false; return true; },
  largaLinha(j, m) { if (!j.psc) return; j.psc = null; manda(j, { t: 'ps', f: 0, m }); this.pertoDe(j, { t: 'pz', id: j.id }); },
  passoPesca(ag) {
    for (const j of this.js.values()) {
      const p = j.psc; if (!p) continue; if (j.modo !== 0 || hypot(j.x - p.px, j.z - p.pz) > 2.6) { this.largaLinha(j); continue; }
      if (p.f === 1 && ag >= p.em) { p.k = this.morde(p.x, p.z); const w = M.PEIXE[p.k] ? M.PEIXE[p.k].t : 1500; p.f = 2; p.ate = ag + w + FOLGA; manda(j, { t: 'ps', f: 2, w }); }
      else if (p.f === 2 && ag > p.ate) { if (++p.v >= 4) { this.largaLinha(j, 'isca'); continue; } p.f = 1; p.em = ag + espera(); manda(j, { t: 'ps', f: 1, m: 'fugiu' }); }      // escapou: a linha continua na água
    }
  },
  puxa(j) {
    const p = j.psc, c = j.conta; if (!p) return; if (p.f !== 2 || Date.now() > p.ate) return this.largaLinha(j, 'cedo'); const k = p.k, P = M.PEIXE[k]; j.psc = null; this.gasta(j, 'vara'); const kg = P ? Math.max(.05, r2(P.kg[0] + (P.kg[1] - P.kg[0]) * random() ** 2.4)) : undefined; this.pertoDe(j, { t: 'pz', id: j.id, k, kg });      // os outros veem o que saiu da água
    if (!P) {      // não era peixe
      const n = k === 'garrafa' ? 5 + floor(random() * 11) : k === 'alga' ? 2 : 1; manda(j, { t: 'ps', f: 3, k, n }); if (k === 'garrafa') { c.moedas = (c.moedas | 0) + n; this.mudou(j); } else this.da(j, { [{ alga: 'fibra', bota: 'couro', concha: 'perola' }[k]]: n }); return;
    }
    c.pz = c.pz || {}; const q = c.pz[k] || [0, 0], rec = kg > q[1] && q[0] > 0; c.pz[k] = [q[0] + 1, Math.max(q[1], kg)];
    manda(j, { t: 'ps', f: 3, k, kg, rec: rec ? 1 : undefined, novo: q[0] ? undefined : 1 }); this.da(j, { [k]: 1 }); this.mis(j, 'c', [k, 'peixe']); this.xp(c, P.xp); this.mudou(j);
  }
};
