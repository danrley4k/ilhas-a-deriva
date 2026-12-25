'use strict';
/* cavar e minerar o solo (25/12). A pá abre um buraco: CAVA.golpes batidas por camada, até CAVA.fundo camadas. No fim de cada camada aparece o que tem ali: um veio, que se tira com a picareta (ou com a mão: pérola e baú enterrado), ou só terra.
   Tirou tudo, dá para cavar mais fundo. O que sai depende da ilha e da profundidade (M.SOLO).
   il.bur = [{ id, x, z (contados do meio da ilha), n (camadas prontas), g (batidas na camada de agora), v (o veio à mostra, ou ''), q (quanto resta), q0, px (o que vem na próxima camada: vira a dica depois da primeira batida), de (conta de quem abriu), em (último uso) }].
   Não fica gravado: buraco parado some em CAVA.some segundos. O lugar de cada veio sai de um sorteio fixo por pedaço de terra (this.sal), então fechar e abrir de novo não muda o que tem; veio esgotado volta em CAVA.volta segundos (il.gasto).
   As funções entram na classe Mar. Mensagem: bu { i, l }, também no det. */
const M = require('../public/mundo.js');
const { hypot, floor, random, sin, cos, PI, min, max } = Math, C = M.CAVA, NV = Object.keys(M.VEIOS), CASAS = M.CASAS ?? 20;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); }, r2 = v => Math.round(v * 100) / 100;
// um número de 0 a 1, sempre o mesmo para os mesmos números
const sorte = (a, b, c, d) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 2147483647) ^ Math.imul(d | 0, 1274126177); h = Math.imul(h ^ h >>> 15, 2246822519); h = Math.imul(h ^ h >>> 13, 3266489917); return ((h ^ h >>> 16) >>> 0) / 4294967296; };

module.exports = {
  fotoBur(il) { return il.bur && il.bur.length ? il.bur.map(b => [b.id, b.x, b.z, b.n, b.g, b.v ? M.VEIOS[b.v].k : 0, b.q, b.q0, b.g && !b.v ? b.px ? M.VEIOS[b.px].k : 0 : -1]) : undefined; },
  mandaBur(il) { this.quemVe(il.i, { t: 'bu', i: il.i, l: this.fotoBur(il) || [] }); },
  // o que tem na camada n (1 a 3) embaixo do ponto
  veio(il, x, z, n) {
    const a = floor(x / C.cela), b = floor(z / C.cela), k = a + ',' + b + ',' + n; if (il.gasto && il.gasto.get(k) > Date.now()) return ''; if (this.sal === undefined) this.sal = floor(random() * 2147483647);
    const T = M.SOLO[il.m.casa ? 'casa' : il.m.b] || M.SOLO.praia; let s = sorte(this.sal + il.i * 7919, a, b, n); for (const v in T[n - 1]) if ((s -= T[n - 1][v]) < 0) return v; return '';
  },
  gastou(il, b) { (il.gasto = il.gasto || new Map()).set(floor(b.x / C.cela) + ',' + floor(b.z / C.cela) + ',' + b.n, Date.now() + C.volta * 1000); },
  // quem pode cavar nesta ilha: na de alguém, só quem mora, os amigos e o grupo
  podeNaIlha(j, il) { const c = j.conta, o = il.conta; return !o || o === c.dc || this.jogo.contas.saoAmigos(c, o) || this.jogo.noGrupo(c, o); },
  // dá para abrir um buraco aqui? devolve o motivo, ou nada
  naoCava(il, x, z) {
    const m = il.m, c = il.conta, h = M.altM(m, x, z), P = m.pier; if (h < C.seco) return 'Perto demais da água: o buraco encheria'; if (P && Math.abs(x) < P.w + .7 && z < P.z1 + .8) return 'O caminho do píer fica livre'; let lo = h, hi = h;
    for (let a = 0; a < 8; a++) { const X = x + cos(a * PI / 4) * .7, Z = z + sin(a * PI / 4) * .7, q = M.altM(m, X, Z); lo = min(lo, q); hi = max(hi, q); if (il.pc && il.pc.size && M.pisoDe(il.pc, X, Z) !== null) return 'A casa está no caminho'; } if (hi - lo > .75) return 'Inclinado demais para cavar';
    for (const p of m.plantas) if (il.hp[p.idx] > 0 && !M.TIPOS[p.tipo].mao && hypot(p.x - x, p.z - z) < (p.tipo === 'arbusto' ? .95 : p.r + .75)) return 'Perto demais de uma árvore ou pedra';
    if (c) { const { mascara, bauDe } = require('./contas.js'), bp = bauDe(c); for (const [k, A, nv] of M.presentes(c.mv, mascara(c), c.co)) if (!A[3] && M.noObjeto(k, A, nv, x, z, .55)) return 'Tem coisa construída aqui'; if (bp && !bp[3] && M.noObjeto('bau', bp, 1, x, z, .55)) return 'O baú está no caminho'; }
    for (const o of m.obst || []) if (hypot(o.x - x, o.z - z) < o.r + .6) return 'Aqui não dá para cavar'; for (const o of il.cxs || []) if (!o.ab && hypot(o.x - x, o.z - z) < 1.1) return 'Tem uma caixa no caminho';
  },
  // o buraco mais perto do ponto (no mundo)
  buracoEm(x, z, r) { let b = null, I = null, m = r; for (const il of this.ils) if (il.m && il.bur && il.bur.length && hypot(x - il.x, z - il.z) < il.m.r * 1.8) for (const o of il.bur) { const d = hypot(il.x + o.x - x, il.z + o.z - z); if (d < m) { m = d; b = o; I = il; } } return b && { il: I, b }; },
  // uma batida da pá em (x, z)
  cava(j, d) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (j.modo !== 0 || !c.feitos.pa || ag - j.golpe < 900 || !Number.isFinite(d.x) || !Number.isFinite(d.z) || hypot(j.x - d.x, j.z - d.z) > 3.2) return;
    if (this.pisoN(d.x, d.z) !== null) return nao('Só dá para cavar na terra'); let q = this.buracoEm(d.x, d.z, C.perto);
    if (!q) {
      const il = this.ils.find(il => il.m && hypot(d.x - il.x, d.z - il.z) < il.m.r * 1.5); if (!il) return nao('Só dá para cavar na terra'); if (!this.podeNaIlha(j, il)) return nao('Esta ilha tem dono', 'Cave na sua ou nas ilhas sem dono.');
      const x = r2(d.x - il.x), z = r2(d.z - il.z), e = this.naoCava(il, x, z); if (e) { j.golpe = ag; return nao(e); } il.bur = il.bur || []; const meus = il.bur.filter(b => b.de === c.id).sort((a, b) => a.em - b.em); while (meus.length >= C.meus) il.bur.splice(il.bur.indexOf(meus.shift()), 1); if (il.bur.length >= C.max) il.bur.splice(il.bur.indexOf([...il.bur].sort((a, b) => a.em - b.em)[0]), 1);
      const b = { id: this.prox++, x, z, n: 0, g: 0, v: '', q: 0, q0: 0, px: this.veio(il, x, z, 1), de: c.id, em: ag }; il.bur.push(b); q = { il, b };
    }
    const { il, b } = q; if (!this.podeNaIlha(j, il)) return nao('Esta ilha tem dono', 'Cave na sua ou nas ilhas sem dono.'); j.golpe = ag; if (b.v) return nao(M.VEIOS[b.v].mao ? 'Tem algo aí dentro' : 'Tem um veio aí', M.VEIOS[b.v].mao ? 'Pegue antes de cavar mais.' : 'Tire com a picareta antes de cavar mais.'); if (b.n >= C.fundo) return nao('Chegou na rocha dura', 'Daqui não passa. Cave em outro lugar.');
    this.gasta(j, 'pa'); b.em = ag; b.g++; if (b.g >= C.golpes) { b.g = 0; b.n++; b.v = b.px; if (b.v) { const V = M.VEIOS[b.v]; b.q = b.q0 = V.q[0] + floor(random() * (V.q[1] - V.q[0] + 1)); } b.px = b.n < C.fundo ? this.veio(il, b.x, b.z, b.n + 1) : ''; this.xp(c, 1); manda(j, { t: 'cv', k: 'fundo', v: b.v ? M.VEIOS[b.v].k : 0, n: b.n, x: r2(il.x + b.x), z: r2(il.z + b.z) }); }
    this.mandaBur(il);
  },
  // tirar do veio: picareta, ou a mão no que está solto
  minera(j, d) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (j.modo !== 0 || !Number.isInteger(d.id)) return; let il = null, b = null; for (const q of this.ils) if (q.bur && (b = q.bur.find(o => o.id === d.id))) { il = q; break; } if (!b || !b.v || !il.m || hypot(il.x + b.x - j.x, il.z + b.z - j.z) > 3.2 || !this.podeNaIlha(j, il)) return;
    const V = M.VEIOS[b.v]; if (ag - j.golpe < (V.mao ? 250 : M.LIDA * 800)) return; if (!V.mao && !(M.nvPic(c.feitos) >= (V.pic || 1))) return nao(V.pic > 2 ? 'Precisa da picareta de ouro' : V.pic > 1 ? 'Precisa da picareta de ferro' : 'Precisa de uma picareta', 'Faça em Criar.'); j.golpe = ag; b.em = ag; b.q--;
    if (b.v === 'bau') { const n = 12 + floor(random() * 29), g = {}; for (const [k, a, z, p] of [['metal', 1, 3, .7], ['perola', 1, 2, .35], ['pano', 1, 3, .4], ['barra', 1, 1, .2]]) if (random() < p) g[k] = a + floor(random() * (z - a + 1)); c.moedas = (c.moedas | 0) + n; if (Object.keys(g).length) this.da(j, g, true); this.xp(c, 12); this.mudou(j); manda(j, { t: 'cv', k: 'bau', n, x: r2(il.x + b.x), z: r2(il.z + b.z) }); }
    else { if (!V.mao) this.gasta(j, this.qualEq(c, 'picareta')); this.da(j, { [V.it]: 1 }); this.colheu(j, { [V.it]: 1 }); this.xp(c, 1); }
    if (b.q <= 0) { b.v = ''; b.q0 = 0; this.gastou(il, b); } this.mandaBur(il);
  },
  // uma vez por segundo: some o que ficou parado, e o que ganhou casa ou objeto em cima
  passoBur(ag) { for (const il of this.ils) { if (!il.bur || !il.bur.length) continue; if (!il.m) { il.bur = []; il.gasto = undefined; continue; } const n = il.bur.length; il.bur = il.bur.filter(b => ag - b.em < C.some * 1000); if (il.bur.length !== n) this.mandaBur(il); } },
  tapaBur(il) {
    if (!il.bur || !il.bur.length || !il.conta) return; const { mascara, bauDe } = require('./contas.js'), c = il.conta, bp = bauDe(c), ob = M.presentes(c.mv, mascara(c), c.co), n = il.bur.length;
    il.bur = il.bur.filter(b => !(il.pc && il.pc.size && [[0, 0], [.5, 0], [-.5, 0], [0, .5], [0, -.5]].some(([u, w]) => M.pisoDe(il.pc, b.x + u, b.z + w) !== null) || ob.some(([k, A, nv]) => !A[3] && M.noObjeto(k, A, nv, b.x, b.z, .4)) || bp && !bp[3] && M.noObjeto('bau', bp, 1, b.x, b.z, .4))); if (il.bur.length !== n) this.mandaBur(il);
  }
};
