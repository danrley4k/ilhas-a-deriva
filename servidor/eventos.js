'use strict';
/* ilhas de evento: de tempos em tempos o mar inteiro recebe um aviso e, um minuto depois, surge uma ilha em um dos lugares vazios (M.EVENTOS em diante). Fica 10 minutos e afunda.
   this.ev = { k (molde), i (lugar), f (0 avisado, 1 está surgindo, 2 no mar), em (quando surge), fim (segundos embaixo d'água) }; this.evProx: quando é o próximo.
   A ilha é igual às do tesouro (caixas, bichos, minérios); só a maré é contada aqui, porque ela começa sozinha e a ilha não volta. Chefes: BICHOS[..].chefe.
   Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, atan2, sin, cos, max, random, round, floor } = Math, r2 = v => Math.round(v * 100) / 100, EVENTOS = M.EVENTOS;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const SO = process.env.EVK || '';      // para testar: só este evento (meteoro, fantasma ou colosso)

module.exports = {
  fotoEvento() { const e = this.ev; return e ? { k: e.k, i: e.i, f: e.f, s: max(0, round((e.em - Date.now()) / 1000)) } : undefined; },
  avisaEvento(fim) { this.todos({ t: 'ev', ...(fim ? { x: 1 } : this.fotoEvento()) }); },
  // uma vez por segundo
  eventos(ag) {
    const e = this.ev; if (!e) {
      if (ag < this.evProx) return; if (!this.js.size) { this.evProx = ag + Math.min(60e3, M.EV_1); return; }      // sem ninguém no mar, espera
      const l = M.EVENTO.filter(m => SO ? m.id === SO : m.i !== this.evUlt), m = l[floor(random() * l.length)], js = [...this.js.values()]; let i = -1, md = -1; for (let k = EVENTOS; k < this.ils.length; k++) { const il = this.ils[k], d = Math.min(...js.map(j => hypot(j.x - il.x, j.z - il.z))) > 90 ? random() : -.5 + random() * .1; if (d > md) { md = d; i = k; } }
      this.evUlt = m.i; this.ev = { k: m.i, i, f: 0, em: ag + M.EV_AVISO, fim: 0 }; return this.avisaEvento();
    }
    if (e.f === 0 && ag > e.em - 4000) { e.f = 1; this.avisaEvento(); }
    else if (e.f === 1 && ag >= e.em) {
      const il = this.ils[e.i]; e.f = 2; il.m = M.MOLDES[e.k]; this.povoa(il); il.est = 1; il.t = il.sink = il.fora = il.fim = 0; il.gente = 0; this.avisaIlha(il); this.avisaEvento(); for (const j of this.js.values()) this.visao(j);
    }
  },
  mareEvento(il, dt) {
    const e = this.ev; if (!e || e.i !== il.i) return this.tiraEvento(il); let n = 0; for (const j of this.js.values()) if (j.modo === 0 && hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.2 && M.altI(il, j.x, j.z) - il.sink > 0) n++;
    if (n) { const v = this.nivelNa(il); let mudou = v > il.nv; if (mudou) { this.fortalece(il, v); this.todos({ t: 'm', l: [[il.i, 1, round(il.t * 10) / 10, r2(il.sink), v]] }); } if (mudou || n > (il.gente || 0)) { il.gente = max(n, il.gente || 0); this.reforca(il); } }
    il.t = Math.min(il.m.T, il.t + dt); il.sink = M.afunda(il.m, il.t); if (il.t >= il.m.T && (e.fim += dt) > 5) { this.tiraEvento(il); this.ev = null; const [a, b] = M.EV_ENTRE; this.evProx = Date.now() + a + random() * (b - a); this.avisaEvento(1); }
  },
  tiraEvento(il) { this.gado = this.gado.filter(a => a.i !== il.i || a.jp || a.mas); il.m = null; il.est = 0; il.t = il.sink = 0; il.ini = []; il.cxs = []; il.volta.clear(); for (const j of this.js.values()) { j.assin.delete(il.i); if (j.ver && j.ver.il === il) j.ver = null; } this.avisaIlha(il); },

  /* ── chefes ── */
  // cada pessoa a mais na ilha dá mais vida ao chefe
  reforca(il) { for (const e of il.ini) if (e.f.chefe) { const b = M.forca(e.tipo, il.nv), hp = round(b.hp * (1 + .6 * (max(1, il.gente) - 1))); e.hp = e.hp / e.f.hp * hp; e.f = { ...b, hp }; } },
  pancada(il, e) { for (const j of [...this.js.values()]) if (j.modo === 0 && hypot(j.x - e.x, j.z - e.z) < e.f.al + .9 && !(j.d && j.d[2] - this.alt(j.x, j.z) > 1.1)) this.pega_(j, e); },      // pular na hora certa escapa
  feriuChefe(j, il, e) {
    (e.q = e.q || new Set()).add(j); if (!e.f.chama) return; const f = e.hp / e.f.hp, n = f < .34 ? 2 : f < .67 ? 1 : 0; if (n <= (e.cha || 0)) return; e.cha = n;
    for (let k = 0; k < 2 + n; k++) for (let v = 0; v < 20; v++) { const a = random() * 6.28, x = e.x + sin(a) * 6, z = e.z + cos(a) * 6; if (M.altI(il, x, z) - il.sink < .5) continue; const c = this.bicho(il, 'caranguejo', x, z); c.brabo = 9; c.alvo = j.id; break; }
    for (const o of this.js.values()) if (hypot(o.x - e.x, o.z - e.z) < 60) manda(o, { t: 'av', a: 'O colosso chamou ajuda!', b: '' });
  },
  caiChefe(j, il, e) {
    const q = e.q || new Set(); q.add(j); for (const o of q) if (o.mar === this) { o.conta.ch = (o.conta.ch || 0) + 1; this.da(o, M.SOLTA[e.tipo]); this.colheu(o, M.SOLTA[e.tipo]); this.derrubou(o, e.tipo); this.xp(o.conta, e.f.xp); } const l = [...q].filter(o => o.mar === this).map(o => o.conta.n);
    this.todos({ t: 'av', a: e.tipo === 'colosso' ? 'O colosso caiu!' : 'O almirante fantasma caiu!', b: l.length > 3 ? `${l.slice(0, 2).join(', ')} e mais ${l.length - 2} venceram.` : `${l.join(' e ')} ${l.length > 1 ? 'venceram' : 'venceu'}.` });
  }
};
