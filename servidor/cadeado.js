'use strict';
/* cadeado da mochila (dono, 30/12): o que está trancado não vai para baú nenhum, nem no "Guardar tudo", nem com o dedo.
   c.cad = lista de chaves: 'madeira' (item), 's:milho' (semente ou muda), 'e12' (o equipamento de número 12).
   "Guardar tudo" (ação 'g' com t: 1, o botão) leva também ferramentas, cantil, corda, sementes e mudas. Fica o que está vestido, o que está na mão e o que está trancado.
   O 'g' sem t (Auto e aplicativo antigo) continua levando só os itens. */
const M = require('../public/mundo.js'), eqb = require('./eqbase.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const preso = (c, k) => !!(c.cad && c.cad.length && c.cad.includes(k));
const planta = k => Object.hasOwn(M.PLANTA, k) || Object.hasOwn(M.MUDA, k);
// os itens da mochila que podem ir para um baú
const solto = c => M.ITENS.some(k => c.inv[k] > 0 && !preso(c, k));
// o equipamento que o "Guardar tudo" leva
const eqSolto = c => (c.eq || []).filter(e => !(e.on && M.EQUIP[e.k].v) && !(c.feitos.mao === e.id) && !preso(c, 'e' + e.id)), semSolto = c => Object.keys(c.sem || {}).filter(k => c.sem[k] > 0 && planta(k) && !preso(c, 's:' + k));
const Mar = {
  poeCadeado(j, d) {
    const c = j.conta, k = d.k; if (typeof k !== 'string') return; const ok = M.ITENS.includes(k) || k.startsWith('s:') && planta(k.slice(2)) || /^e\d{1,7}$/.test(k) && c.eq.some(e => 'e' + e.id === k); if (!ok) return;
    c.cad = (c.cad || []).filter(o => o !== k && (o[0] !== 'e' || !/^e\d+$/.test(o) || c.eq.some(e => 'e' + e.id === o))); if (d.v) c.cad.push(k); if (!c.cad.length) delete c.cad; this.mudou(j);
  },
  // está trancado: avisa e devolve true
  comCadeado(j, k) { if (!preso(j.conta, k)) return false; manda(j, { t: 'av', a: 'Está com cadeado', b: 'Tire o cadeado para guardar.' }); return true; },
  // ferramentas, cantil, corda, sementes e mudas para o baú b. Devolve [quantos foram, se faltou lugar]
  guardaResto(j, b, vagos, teto) {
    const c = j.conta; let n = 0, cheio = false; const s = c.bs[b].s, F = new Set();
    for (const k of semSolto(c)) { const q = Math.min(c.sem[k], 999 - (s[k] || 0)); if (q <= 0) { cheio = true; continue; } s[k] = (s[k] || 0) + q; c.sem[k] -= q; if (!c.sem[k]) delete c.sem[k]; n += q; }
    for (const e of eqSolto(c)) {
      if (c.be.length >= teto || vagos(c, b) < 1) { cheio = true; break; } c.eq.splice(c.eq.indexOf(e), 1); if (e.on) F.add(M.EQUIP[e.k].f); e.on = 0; delete e.b; if (b) e.b = b; while (c.be.some(o => o.id === e.id)) e.id = c.eqN = Math.max(c.eqN || 0, ...c.be.map(o => o.id)) + 1; c.be.push(e); n++;
    }
    for (const f of F) { const o = c.eq.find(o => M.EQUIP[o.k].f === f && eqb.inteiro(o)); if (o) eqb.poe(c, o); } eqb.sinc(c); return [n, cheio];
  }
};
module.exports = { Mar, preso, solto, eqSolto, semSolto };
