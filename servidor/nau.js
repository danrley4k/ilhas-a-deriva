'use strict';
/* o navio da pessoa, separado da jangada: níveis, obra entregue aos poucos, peças (canhões, lanternas, proa de ferro, chapas), troca no píer e tiro de canhão. Os números estão em mundo.js: NAUS, PECAS_N, CANHAO, VELN e casco().
   Na conta: c.nau = { n (nível, 0 antes do primeiro), e (entregue para o próximo nível), p (peças), uso (1: é ele que está na água; 0: é a jangada), q (1: afundou, precisa de conserto), jv (a vida do que está guardado) }.
   Só o que está em uso conta para o resto do jogo: sincN copia para c.feitos (nau, nc, nl, na, nh), do mesmo jeito que o equipamento. Quem quer o tamanho ou os lugares pergunta M.cascoDe(c.feitos). Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, abs, max, min, atan2, sin, cos } = Math, r2 = v => Math.round(v * 100) / 100;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const canhoes = p => p.can4 ? 4 : p.can3 ? 3 : p.can2 ? 2 : p.can1 ? 1 : 0, num = v => Math.max(0, v | 0);
function sincN(c) {
  const f = c.feitos, n = c.nau; for (const k of ['nau', 'nc', 'nl', 'na', 'nh']) delete f[k]; if (!n || !n.uso || n.q || !(n.n >= 5)) return;
  f.nau = min(M.NAU_MAX, n.n); const p = n.p || {}, q = canhoes(p); if (q) f.nc = q; if (p.luz) f.nl = 1; if (p.ari) f.na = 1; if (p.cha) f.nh = 1;
}
// o navio em um número, para a tela dos outros
const codigoN = f => f.nau ? f.nau | (f.nc || 0) << 5 | (f.nl ? 256 : 0) | (f.na ? 512 : 0) | (f.nh ? 1024 : 0) : 0;
const CONSERTO_N = n => ({ tabua: 12 + n * 2, barra: 4 + n });

const Mar = {
  // perto da ponta do próprio píer, a pé
  noPierN(j) { const l = j.conta.lugar, il = l && l.mar === this ? this.ils[l.i] : null; return il && il.m && il.m.pier && j.modo === 0 && hypot(j.x - il.x, j.z - il.z - il.m.pier.z0) < 11 ? il : null; },
  // tira da mochila e do baú de casa, até n. Devolve quanto tirou
  tiraN(c, k, n) { let q = 0; for (const de of [c.inv, c.bau]) { const v = min(n - q, de[k] || 0); if (v > 0) { de[k] -= v; q += v; } } return q; },
  temRaro(c, k) { const r = c.raros || {}; return k === 'chefe' ? M.CHEFE.reduce((s, q) => s + num(r[q]), 0) : num(r[k]); },
  tiraRaro(c, k, n) { const r = c.raros || (c.raros = {}); let q = 0; for (const x of k === 'chefe' ? M.CHEFE : [k]) { const v = min(n - q, num(r[x])); if (v > 0) { r[x] -= v; if (!r[x]) delete r[x]; q += v; } } return q; },
  acaoNau(j, d) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }), il = this.noPierN(j); if (!il) return nao('Vá até a ponta do seu píer'); const N = c.nau || { n: 0, e: {}, p: {}, uso: 0 };
    const muda = () => { sincN(c); this.jogo.contas.suja(c); this.mudou(j, true); if (j.d) { this.poeTxt(j); j.mudou = true; } };
    if (d.a === 'ne') {      // entregar o que tem para o próximo nível
      if (!c.feitos.leme) return nao('Leve a jangada ao nível 4 antes', 'O navio começa no nível 5.'); const pr = max(5, (N.n || 4) + 1); if (pr > M.NAU_MAX) return nao('O navio já está no nível máximo'); const o = M.NAUS[pr]; let q = 0;
      for (const k in o.c) { const v = this.tiraN(c, k, o.c[k] - num(N.e[k])); if (v) { N.e[k] = num(N.e[k]) + v; q += v; } } for (const k in o.r || {}) { const v = this.tiraRaro(c, k, o.r[k] - num(N.e['r_' + k])); if (v) { N.e['r_' + k] = num(N.e['r_' + k]) + v; q += v; } }
      if (!q) return nao('Você não tem nada do que falta', 'Vale o que está na mochila e no baú da sua ilha.'); c.nau = N; const falta = Object.keys(o.c).some(k => num(N.e[k]) < o.c[k]) || Object.keys(o.r || {}).some(k => num(N.e['r_' + k]) < o.r[k]);
      if (!falta) { const era = N.n; N.n = pr; N.e = {}; if (N.uso) delete c.jv; else delete N.jv; this.xp(c, 40 + pr * 10); muda(); manda(j, { t: 'nn', n: pr, novo: era ? 0 : 1 }); return; } muda(); return;
    }
    if (d.a === 'np') {      // construir uma peça
      const o = typeof d.k === 'string' && Object.hasOwn(M.PECAS_N, d.k) && M.PECAS_N[d.k]; if (!o || !(N.n >= 5) || N.p[d.k]) return; if (N.n < o.nv) return nao('Precisa do navio no nível ' + o.nv); if (o.de && !N.p[o.de]) return nao('Faça antes: ' + M.PECAS_N[o.de].n);
      for (const k in o.r || {}) if (this.temRaro(c, k) < o.r[k]) return nao('Falta ' + M.RAROS[k].n, M.RAROS[k].o + '.'); if (!this.paga(c, o.c)) return nao('Falta material'); for (const k in o.r || {}) this.tiraRaro(c, k, o.r[k]);
      N.p[d.k] = 1; this.xp(c, 60); muda(); manda(j, { t: 'nn', k: d.k }); return;
    }
    if (d.a === 'nr') { if (!N.q) return; const q = CONSERTO_N(N.n); if (!this.paga(c, q)) return nao('Falta material'); delete N.q; delete N.jv; muda(); manda(j, { t: 'nn', q: 1 }); return; }
    if (d.a === 'ub') {      // escolher qual usar
      const vai = d.q === 'n' ? 1 : 0; if (vai === (N.uso ? 1 : 0)) return; if (vai && !(N.n >= 5)) return; if (vai && N.q) return nao('O navio está quebrado', 'Conserte antes de usar.'); const tem = M.temBarco(c), nome = N.uso ? 'o navio' : 'a jangada';
      if (tem && (!j.jg || hypot(j.jg[0] - il.x, j.jg[1] - il.z - il.m.pier.z0) > 15)) return nao(`Traga ${nome} para o píer antes`); if (tem && [...this.js.values()].some(o => o.car === j.id)) return nao(`Tem gente ${N.uso ? 'no navio' : 'na jangada'}`, 'Espere descerem.'); const R = this.jangadaDe(j); if (R) return nao('Desça para o píer antes');
      if (this.gado.some(a => a.mas === c.id || a.jan === j.id)) return nao('Leve os animais para a ilha antes'); const f2 = { ...c.feitos }; delete f2.nau; if (vai) f2.nau = N.n; const cabem = M.BAUJ(f2), usa = M.ITENS.reduce((s, k) => s + Math.ceil((c.bj && c.bj[k] || 0) / M.PILHA), 0); if (usa > cabem) return nao('O baú não cabe no outro', `Deixe até ${cabem} quadrados ocupados nele.`);
      const jv = c.jv; if (N.jv === undefined) delete c.jv; else c.jv = N.jv; if (jv === undefined) delete N.jv; else N.jv = jv; N.uso = vai; c.nau = N; sincN(c); const v = M.cascoDe(c.feitos).vaga, x = il.x + v[0], z = il.z + il.m.pier.z0 + v[1]; j.jg = M.temBarco(c) ? [x, z] : null; if (j.d) { j.d = [...j.d]; j.d[8] = r2(x); j.d[9] = r2(z); j.d[10] = r2(v[2]); j.d[11] = j.jg ? 0 : -99; }
      muda(); manda(j, { t: 'ub', x: r2(x), z: r2(z), y: v[2], n: vai }); return;
    }
  },
  /* tiro de canhão: a pessoa está em pé ao lado dele, no próprio navio ou no de quem é do grupo ou amigo. Gasta uma bala e uma pólvora da mochila dela ou do baú do navio. Só cai no mar */
  tiroCanhao(j, d) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => manda(j, { t: 'av', a, b }), R = j.modo === 0 ? this.jangadaDe(j) : null, X = +d.x, Z = +d.z, i = d.k | 0; if (!R || !Number.isFinite(X) || !Number.isFinite(Z)) return; const D = R.k.conta, f = D.feitos, K = M.cascoDe(f); if (!K.nau || i < 0 || i >= (f.nc || 0)) return;
    if (R.k !== j && !this.jogo.noGrupo(c, D) && !this.jogo.contas.saoAmigos(c, D)) return nao('Este canhão é de ' + D.n, 'Só amigos e o grupo dele usam.');
    const [u, w] = K.can[i], s = sin(R.yaw), q = cos(R.yaw), x = R.jg[0] + u * q + w * s, z = R.jg[1] - u * s + w * q; if (hypot(j.x - x, j.z - z) > 3.4) return; const T_ = R.k.canT || (R.k.canT = []); if (ag < (T_[i] || 0)) return;
    if (this.seguro(j.x, j.z) || this.seguro(X, Z)) return nao('Área segura', 'Perto do Navio Mercante ninguém pode atacar ninguém.'); const L = hypot(X - x, Z - z); if (L < M.CANHAO.min - 1 || L > M.CANHAO.max + 3) return; if (this.alt(X, Z) > .4) return nao('Mire no mar', 'A bala de canhão não vai na terra.');
    const G = M.CANHAO.gasta, bj = D.bj || {}; for (const k in G) if ((c.inv[k] || 0) + (bj[k] || 0) < G[k]) return nao('Falta ' + M.NOME_F[k][0], k === 'bala' ? 'Faça na forja, com barra de ferro.' : 'Faça na forja, com enxofre do Vulcão Negro.'); for (const k in G) { const v = min(G[k], c.inv[k] || 0); c.inv[k] -= v; if (v < G[k]) bj[k] -= G[k] - v; }
    T_[i] = ag + M.CANHAO.carga(f.nau) * 1000 - 150; const T = max(.75, L / M.CANHAO.v), fo = M.CANHAO.forca(f.nau); this.tiros.push({ x: X, z: Z, t: T, q: { a: M.CANHAO.raio }, d: M.CANHAO.d * fo, jan: M.CANHAO.jan * fo, tipo: 'canhao', de: j, dono: R.k, ex: x, ez: z });
    this.voaTiro('bomba', 0, x, z, X, Z, T, M.CANHAO.raio); const m = JSON.stringify({ t: 'ct', id: R.k.id, k: i, x: r2(X), z: r2(Z), q: j.id }); for (const o of this.js.values()) if (hypot(o.x - x, o.z - z) < 170) manda(o, m); this.jogo.contas.suja(c); this.jogo.contas.suja(D); this.mudou(j); if (R.k !== j) this.mudou(R.k);
  },
  podeCanhao(j, v) { const a = j.conta, b = v.conta; return v !== j && !this.seguro(v.x, v.z) && a.xp >= M.INICIANTE && b.xp >= M.INICIANTE && !this.jogo.noGrupo(a, b) && !this.jogo.contas.saoAmigos(a, b); },
  // a bala de canhão de um jogador caiu
  caiCanhao(p) {
    const j = p.de, ag = Date.now(), a = p.q.a; if (j.mar !== this) return;
    for (const v of [...this.js.values()]) { if (v.jg && v.d && v.d[11] > -90 && v !== p.dono && this.podeCanhao(j, v)) { const K = M.cascoDe(v.conta.feitos); if (hypot(v.jg[0] - p.x, v.jg[1] - p.z) < a + K.rb * .8) { v.ferido = { por: j, em: ag }; this.gastaJ(v, p.jan * (v.conta.feitos.nh ? .66 : 1), j.conta.n); } } }
    for (const v of [...this.js.values()]) if (v.mar === this && hypot(v.x - p.x, v.z - p.z) < a + .35 && this.podeCanhao(j, v)) { v.ferido = { por: j, em: ag }; if (v.arr) this.paraArrombar(v); this.fere(v, Math.round(p.d), 'jogador', { n: j.conta.n, y: r2(atan2(v.x - p.ex, v.z - p.ez)), p: 1.2 }); }
    for (const e of [...this.mol.ini]) if (this.mol.ini.includes(e) && hypot(e.x - p.x, e.z - p.z) < a + (e.f.r || .5) + .4) this.fereBicho(j, this.mol, e, Math.round(p.d));
    if (this.cors) for (const o of [...this.cors]) if (o.f === 1 && hypot(o.x - p.x, o.z - p.z) < a + 3.2) this.fereCasco(j, o, p.jan); for (const s of this.tub) if (hypot(s.x - p.x, s.z - p.z) < 9) { s.fuga = 9; const y = atan2(s.x - p.x, s.z - p.z); s.tx = s.x + sin(y) * 60; s.tz = s.z + cos(y) * 60; }
  }
};
module.exports = { Mar, sincN, codigoN, CONSERTO_N };
