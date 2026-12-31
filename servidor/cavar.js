'use strict';
/* cavar (25/12): cada lugar aceita até 2 pazadas (M.CAVA.lim). O chão afunda um pouco em volta do ponto e fica assim; quem quiser tapa em Construir, Remover, ou planta uma muda em cima. A chuva vai enchendo de terra (chuvaBur): uma chuva inteira fecha. O que sai está em M.SOLO, e o mesmo lugar não dá duas vezes, nem depois de tapado; só depois que a chuva fecha, porque a terra é nova.
   Até a manhã de 25/12 dava para descer 8 m, com pedra, minério e corda. Os buracos daquela época ficam com meio metro ao carregar (Solo.raso, chamado em poeSolo) e as cordas voltam como fibra.
   il.solo: o Solo da ilha, ou nada enquanto ninguém cavou. Na ilha de alguém fica na conta (c.cav); nas sem dono, na foto do mar, e some quando a maré leva a ilha.
   As funções entram na classe Mar. Ações: cv cavar, tb tapar, pm plantar muda. Mensagem: bu { i, d: [ponto, valor, ...] }, e cv no det com tudo. */
const M = require('../public/mundo.js');
const { hypot, floor, random, round, sin, cos, min, max, abs } = Math, C = M.CAVA;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); }, r2 = v => round(v * 100) / 100;
// um número de 0 a 1, sempre o mesmo para os mesmos números
const sorte = (a, b, c, d) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 2147483647) ^ Math.imul(d | 0, 1274126177); h = Math.imul(h ^ h >>> 15, 2246822519); h = Math.imul(h ^ h >>> 13, 3266489917); return ((h ^ h >>> 16) >>> 0) / 4294967296; };

module.exports = {
  // a ilha ganhou dono, ou nasceu de novo. A chuva que caiu com ela fora do mar também conta (c.cavT: até quando já foi contada)
  poeSolo(il) {
    const c = il.conta; il.solo = null; if (c) { if (c.cav && c.cav.length) { il.solo = new M.Solo(c.cav); if (il.solo.raso()) il.cavS = true; const ag = Date.now(), u = floor(M.molhou((c.cavT || ag) / 1000, ag / 1000) / C.chuva); if (u) { il.solo.enche(u); il.cavS = true; } c.cavT = ag; } if (c.cds && c.cds.length) { c.bau.fibra += 8 * c.cds.length; this.jogo.contas.suja(c); } c.cds = []; delete c.cvs; }
    if (il.pc) il.pc.solo = il.solo;
  },
  fotoCav(il) { return il.solo && il.solo.n ? [il.solo.lista(true)] : undefined; },
  // ilha sem dono, na foto do mar: o jogo continua igual depois de uma atualização
  fotoSolo(il) { return il.solo && il.solo.n ? [il.solo.lista()] : undefined; },
  mandaCav(il, l) { const d = []; for (const k of l) d.push(k, il.solo.v[k] & 4095); this.quemVe(il.i, { t: 'bu', i: il.i, d }); if (il.conta) il.cavS = true; },
  // passa para a conta o que mudou. Uma vez por segundo, e na hora de gravar
  guardaCav(il) { if (!il.cavS || !il.conta) return; il.cavS = false; il.conta.cav = il.solo ? il.solo.lista() : []; il.conta.cavT = Date.now(); this.jogo.contas.suja(il.conta); },
  passoBur() { this.chuvaBur(Date.now()); for (const il of this.ils) if (il.cavS) this.guardaCav(il); },
  // enquanto chove, a cada C.chuva segundos todo buraco sobe um ponto. A tela faz a mesma conta com { s: 1 }
  chuvaBur(ag) {
    if (ag < (this.chB || 0) || !M.fogoMolha(ag / 1000) && !this.tmpMolha(ag)) return; this.chB = ag + C.chuva * 1000;
    for (const il of this.ils) if (il.solo && il.solo.n && il.solo.enche(1).length) { this.quemVe(il.i, { t: 'bu', i: il.i, s: 1 }); if (il.conta) il.cavS = true; }
  },
  // quem pode cavar nesta ilha: na de alguém, só quem mora, os amigos e o grupo
  podeNaIlha(j, il) { const c = j.conta, o = il.conta; return !o || o === c.dc || this.jogo.contas.saoAmigos(c, o) || this.jogo.noGrupo(c, o); },
  // dá para baixar o chão aqui? devolve o motivo, ou nada. f: folga em volta das coisas
  naoCava(il, x, z, f = .5) {
    const m = il.m, c = il.conta, P = m.pier; if (M.altM(m, x, z) < C.seco - (f < .4 ? .2 : 0)) return 'Perto demais da água'; if (P && abs(x) < P.w + f && z < P.z1 + f) return 'O caminho do píer fica livre'; if (M.lavaM(m, x, z)) return 'Aqui é lava';
    if (il.pc && il.pc.size && M.pisoDe(il.pc, x, z) !== null) return 'A casa está no caminho';
    for (const p of m.plantas) if (il.hp[p.idx] > 0 && !M.TIPOS[p.tipo].mao && hypot(p.x - x, p.z - z) < (p.tipo === 'arbusto' ? .55 : p.r + .2) + f * .6) return 'Perto demais de uma árvore ou pedra';
    if (c) { const { mascara, bauDe } = require('./contas.js'), bp = bauDe(c); for (const [k, A, nv] of M.presentes(c.mv, mascara(c), c.co)) if (!A[3] && M.noObjeto(k, A, nv, x, z, f + .1)) return 'Tem coisa construída aqui'; if (bp && !bp[3] && M.noObjeto('bau', bp, 1, x, z, f)) return 'O baú está no caminho'; }
    for (const o of m.obst || []) if (hypot(o.x - x, o.z - z) < o.r + f * .8) return 'Aqui não dá para cavar'; for (const o of il.cxs || []) if (!o.ab && hypot(o.x - x, o.z - z) < .6 + f) return 'Tem uma caixa no caminho';
  },
  // a ilha e o ponto da grade de um pedido, já conferidos
  ondeCava(j, d, nao) {
    if (j.modo !== 0 || !Number.isFinite(d.x) || !Number.isFinite(d.z) || hypot(j.x - d.x, j.z - d.z) > 3.2) return; if (this.pisoN(d.x, d.z) !== null) return void nao('Só dá para cavar na terra');
    const il = this.ils.find(il => il.m && hypot(d.x - il.x, d.z - il.z) < il.m.r * 1.5); if (!il) return void nao('Só dá para cavar na terra'); if (!this.podeNaIlha(j, il)) return void nao('Esta ilha tem dono', 'Cave na sua ou nas ilhas sem dono.');
    const i = round((d.x - il.x) / C.c), k = round((d.z - il.z) / C.c); if (max(abs(i), abs(k)) > C.H - 4) return; return { il, i, k, x: i * C.c, z: k * C.c };
  },
  // baixa (q > 0) ou levanta (q < 0) o chão em volta. Devolve os pontos que mudaram
  mexeSolo(il, i, j, q) {
    const s = il.solo, l = [], n = Math.ceil(C.R / C.c), cheio = s.n >= C.max; for (let b = -n; b <= n; b++) for (let a = -n; a <= n; a++) {
      const I = i + a, J = j + b, k = s.chave(I, J), w = M.perfil(hypot(a, b) * C.c, sorte(5, I, J, 3)); if (k < 0 || w <= .03) continue; const v = s.v[k], p = v & 255; if (!v && cheio && (a || b)) continue; if (q > 0 && !p && (a || b) && this.naoCava(il, I * C.c, J * C.c, .3)) continue;
      const p1 = max(0, min(C.lim, p + (q > 0 ? max(1, round(q * w)) : -max(1, round(-q * w))))); if (p1 === p) continue; if (!s.v[k]) s.n++; s.v[k] = p1 | max(v >>> 12, p1, p) << 12; l.push(k);
    } return l;
  },
  // uma pazada em (x, z)
  cava(j, d) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => { j.golpe = ag; manda(j, { t: 'av', a, b }); }; if (ag - j.golpe < 650) return; const q = this.ondeCava(j, d, nao); if (!q) return; const { il, i, k, x, z } = q; if (!c.feitos.pa) return nao('Precisa de uma pá', 'Faça em Criar.');
    const p = il.solo ? il.solo.no(i, k) : 0, v = il.solo ? il.solo.v[il.solo.chave(i, k)] : 0; if (p < 2) { const e = this.naoCava(il, x, z); if (e) return nao(e); } if (p >= C.lim) return nao('Aqui já foi cavado 2 vezes', 'Cave em outro lugar.');
    if (!v && il.solo && il.solo.n >= C.max) return nao('Esta ilha já foi cavada demais', 'Tape algum lugar em Construir, em Remover.');
    const um = M.bonusV(c.feitos, 'pa', 'm'); j.golpe = ag; this.gasta(j, 'pa'); if (!il.solo) { il.solo = new M.Solo(); if (il.pc) il.pc.solo = il.solo; } const l = this.mexeSolo(il, i, k, C.pa), nova = il.solo.no(i, k) > (v >>> 12); this.mandaCav(il, l); this.soltos(j, il, x, z);
    const T = M.SOLO[il.m.casa ? 'casa' : il.m.b] || M.SOLO.praia, F = T[p < 3 ? 0 : 1], o = { t: 'cv', x: r2(il.x + x), z: r2(il.z + z) }; let it = '', s = random() / (1 + this.petCom(c, 'tesouro')); if (nova) for (const n in F) if ((s -= F[n]) < 0) { it = n; break; } this.xp(c, it ? 1 : random() < .34 ? 1 : 0);
    if (it === 'bau') { const n = 8 + floor(random() * 18), g = {}; for (const [k, a, z, p] of [['metal', 1, 2, .5], ['perola', 1, 1, .06], ['pano', 1, 2, .3], ['barra', 1, 1, .1]]) if (random() < p) g[k] = a + floor(random() * (z - a + 1)); c.moedas = (c.moedas | 0) + n; if (Object.keys(g).length) this.da(j, g, true); this.xp(c, 12); this.mudou(j); manda(j, { ...o, k: 'bau', n }); }
    else if (it) { const q = um && random() * 100 < um ? 2 : 1; this.da(j, { [it]: q }); this.colheu(j, { [it]: q }); if (it === 'perola') manda(j, { ...o, k: 'ach', v: 6 }); }
  },
  // graveto, pedrinha e moita que estavam no lugar vão para a mochila. Não nascem de novo enquanto houver buraco (volta, em mar.js)
  soltos(j, il, x, z) { for (const p of il.m.plantas) { const t = M.TIPOS[p.tipo]; if (!t.mao || !(il.hp[p.idx] > 0) || hypot(p.x - x, p.z - z) > 1.6 || !il.solo.perto(p.x, p.z, .55)) continue; il.hp[p.idx] = 0; il.volta.set(p.idx, 20); this.quemVe(il.i, { t: 'n', i: il.i, n: p.idx, h: 0, y: 0, q: j.id }); this.da(j, { [t.item]: 1 }); } },
  // devolver a terra. O que já saiu dali não volta
  tapa(j, d) {
    const ag = Date.now(), nao = (a, b = '') => { manda(j, { t: 'av', a, b }); }; if (ag - j.golpe < 400) return; if (!j.conta.feitos.pa) return nao('Precisa de uma pá', 'Faça em Criar.'); const q = this.ondeCava(j, { ...d, x: +d.x, z: +d.z }, nao); if (!q || !q.il.solo) return; j.golpe = ag; const { il, i, k } = q;
    for (const o of this.js.values()) if (o !== j && o.modo === 0 && hypot(o.x - il.x - q.x, o.z - il.z - q.z) < 1.3) return nao('Tem gente em cima'); const l = this.mexeSolo(il, i, k, -10); if (l.length) this.mandaCav(il, l);
  },
  // o buraco raso com o meio perto do ponto: o lugar da muda. Devolve [i, j] do meio, ou nada
  covaEm(il, i, j) { const s = il.solo; if (!s) return null; let m = null, q = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const p = s.no(i + a, j + b) - hypot(a, b) * .5; if (p > q) { q = p; m = [i + a, j + b]; } } if (!m) return null; const p = s.no(...m); return p >= C.raso[0] && p <= C.raso[1] ? m : null; },
  // muda de árvore no buraco raso: a terra volta em volta dela
  plantaMuda(j, d) {
    const c = j.conta, k = d.k, ag = Date.now(), nao = (a, b = '') => { manda(j, { t: 'av', a, b }); }; if (!Object.hasOwn(M.MUDA, k) || ag - j.golpe < 400) return; if (!(c.sem && c.sem[k] > 0)) return nao('Você não tem esta muda', 'Corte árvores: às vezes cai uma.'); const q = this.ondeCava(j, d, nao); if (!q) return; const { il } = q; if (!il.conta || il.conta !== c.dc && il.conta !== c) return nao('Plante na sua ilha');
    const co = this.covaEm(il, q.i, q.k); if (!co) return nao('Cave o lugar primeiro', 'Uma ou duas pazadas.'); const x = co[0] * C.c, z = co[1] * C.c; if (!this.poeMuda(j, il, k, x, z)) return; j.golpe = ag;
    const s = il.solo, l = [], n = Math.ceil(C.R / C.c) + 1; for (let b = -n; b <= n; b++) for (let a = -n; a <= n; a++) { const h = s.chave(co[0] + a, co[1] + b), v = h < 0 ? 0 : s.v[h]; if (!(v & 255) || hypot(a, b) * C.c > C.R + .3) continue; s.v[h] = max(v >>> 12, v & 255) << 12; l.push(h); } this.mandaCav(il, l); this.guardaCav(il);
  }
};
