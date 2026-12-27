'use strict';
/* a jangada tem vida (c.jv, na conta; sem ela, está inteira). Bater em pedra, praia, cais, navio ou outra jangada gasta conforme a velocidade, e o tentáculo do polvo também.
   Quem percebe a batida é o servidor: a velocidade cai de uma vez de um aviso para o outro. No zero ela quebra: a pessoa cai no mar, o baú dela se espalha na água e ela precisa ser montada de novo no cais, com metade dos troncos e a corda. Os níveis não se perdem.
   Perto do Navio Mercante nada gasta. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, abs, max, min, round, sin, cos } = Math;
const { vazio, mascara } = require('./contas.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const mx = c => M.VIDAJ(c.feitos), temJ = M.temBarco, vida = c => min(mx(c), c.jv === undefined ? mx(c) : c.jv);

module.exports = {
  vidaJ: vida,
  // va e vn: a velocidade no aviso anterior e neste
  bateu(j, va, vn, ag) {
    const v = abs(va); if (v < M.BATE_V || (va > 0 ? vn : -vn) > v * .35 || ag - (j.batE || 0) < 700 || !j.jg || !j.d || this.seguro(j.jg[0], j.jg[1])) return; j.batE = ag;
    const eu = j.conta, o = [...this.js.values()].find(o => o !== j && o.jg && o.d && o.d[11] > -90 && temJ(o.conta) && hypot(o.jg[0] - j.jg[0], o.jg[1] - j.jg[1]) < 2 + M.cascoDe(o.conta.feitos).rb + M.cascoDe(eu.feitos).rb); let d = (v - M.BATE_V + 1) * 2.3;
    if (o) {      // jangada com jangada: vale a velocidade das duas, uma em relação à outra. Iniciante não perde nada para os outros
      const a = [sin(j.d[10]) * va, cos(j.d[10]) * va], b = o.modo === 1 || o.pil ? [sin(o.d[10]) * o.d[11], cos(o.d[10]) * o.d[11]] : [0, 0]; d = (max(v, hypot(a[0] - b[0], a[1] - b[1])) - M.BATE_V + 1) * 2.3; o.batE = ag; const novato = eu.xp < M.INICIANTE || o.conta.xp < M.INICIANTE, junto = this.amigos_(eu, o.conta);
      if (!novato) this.gastaJ(o, d * (junto ? .4 : eu.feitos.na ? 3 : 1), j.conta.n); if (junto) d *= .4; else if (eu.feitos.na) d *= .35;
    }
    this.gastaJ(j, d, o ? o.conta.n : 0);
  },
  gastaJ(j, d, quem) {
    const c = j.conta; if (!temJ(c) || !(d >= 1)) return; const era = vida(c); c.jv = max(0, round(era - d)); this.jogo.contas.suja(c); manda(j, { t: 'jv', v: c.jv, d: era - c.jv, q: quem || undefined }); if (j.pil) manda(j.pil, { t: 'vb', v: c.jv, d: era - c.jv }); if (c.jv <= 0) this.naufraga(j);
  },
  // o que estava no baú do barco fica boiando no lugar
  boiaBj(c, x, z) { const g = {}; for (const k in c.bj) if (c.bj[k] > 0) g[k] = c.bj[k]; if (!Object.keys(g).length) return; c.bj = vazio(); const b = { id: this.prox++, x, z, h: .1, itens: vazio(), n: '', s: 1, de: c.id, ate: 0 }; this.poeNoChao(b); for (const k in g) b.itens[k] = g[k]; this.todos({ t: 'bo', b: this.desenho(b) }); },
  naufraga(j) {
    this.largaLeme(j);
    const c = j.conta, [x, z] = j.jg; for (const a of [...this.gado]) if (a.mas === c.id) this.gado.splice(this.gado.indexOf(a), 1); c.nav = []; this.boiaBj(c, x, z);
    const so = !!c.emp && !!c.emp.so, nau = !!c.feitos.nau || !!c.emp; if (nau) this.quebraN(c); else { c.amarrada = false; c.troncos = M.TRONCOS >> 1; delete c.jv; } const s = JSON.stringify({ t: 'nf', nau: nau ? 1 : undefined, so: so ? 1 : undefined, id: j.id, x: round(x * 10) / 10, z: round(z * 10) / 10 }); for (const o of this.js.values()) if (hypot(o.x - x, o.z - z) < 200) o.ws.readyState === 1 && o.ws.send(s);
    j.jg = null; if (nau && temJ(c) && c.lugar && c.lugar.mar === this) { const il = this.ils[c.lugar.i], v = this.vagaB(j, il); j.jg = [v[0], v[1]]; } if (j.modo === 1) j.modo = 2; if (j.d) j.d[11] = -99; this.mudou(j, true); this.jogo.conta(j);
  },
  // conserto em cima dela parada, ou ao lado do cais: cada vez gasta M.CONSERTAJ
  consertaJ(j) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => manda(j, { t: 'av', a, b }), q = M.CONSERTAJ(c.feitos); if (!temJ(c) || !j.jg || j.modo !== 0 || ag - (j.conE || 0) < 900 || hypot(j.x - j.jg[0], j.z - j.jg[1]) > max(6, M.cascoDe(c.feitos).raio)) return; const m = mx(c), v = vida(c); if (v >= m) return;
    if (j.d && abs(j.d[11]) > 1.5) return nao(c.feitos.nau ? 'Pare o navio antes' : 'Pare a jangada antes'); const l = c.lugar, casa = l && l.mar === this ? this.ils[l.i] : null, em = !!casa && hypot(j.x - casa.x, j.z - casa.z) < casa.m.r * 1.9;
    if (!this.paga(c, q.c, !em)) return nao('Falta material'); j.conE = ag; const doca = em && M.nvCais(mascara(c)) >= M.PORTOS.doca && hypot(j.jg[0] - casa.x, j.jg[1] - casa.z - casa.m.pier.z0) < this.raioP(c); c.jv = min(m, v + q.v * (doca ? 2 : 1)); if (c.jv >= m) delete c.jv; manda(j, { t: 'jv', v: vida(c), d: -q.v }); this.mudou(j);
  }
};
