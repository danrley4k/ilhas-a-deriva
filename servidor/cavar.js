'use strict';
/* escavar de verdade (25/12). Cada pazada abaixa o chão em volta do ponto e ele fica assim para sempre: M.Solo guarda a profundidade em uma grade de meio metro, e M.perfil deixa o buraco redondo.
   il.solo: o Solo da ilha, ou nada enquanto ninguém cavou. il.cds: as cordas de descer, [x, z, rumo] contados do meio da ilha (a estaca fica em x, z e a corda cai para onde aponta o rumo).
   Na ilha de alguém fica na conta: c.cav (lista de M.Solo), c.cds e c.cvs (o sorteio do que tem embaixo, que só o servidor conhece). Nas ilhas sem dono fica na foto do mar e some quando a maré leva a ilha.
   De cima para baixo: terra (sai com a pá, não dá nada), pedra (picareta, dá pedra) e a rocha que ninguém quebra, em CAVA.lim. No caminho aparecem pedra solta, minério, pérola e baú enterrado (M.SOLO).
   As funções entram na classe Mar. Ações: cv cavar, tb tapar, pm plantar muda no buraco raso, cc pôr corda. Mensagem: bu { i, d: [ponto, valor, ...], c: cordas }, e cv no det com tudo. */
const M = require('../public/mundo.js');
const { hypot, floor, random, round, sin, cos, min, max, abs } = Math, C = M.CAVA, NV = Object.keys(M.VEIOS);
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); }, r2 = v => round(v * 100) / 100;
// um número de 0 a 1, sempre o mesmo para os mesmos números
const sorte = (a, b, c, d) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 2147483647) ^ Math.imul(d | 0, 1274126177); h = Math.imul(h ^ h >>> 15, 2246822519); h = Math.imul(h ^ h >>> 13, 3266489917); return ((h ^ h >>> 16) >>> 0) / 4294967296; };

module.exports = {
  // a ilha ganhou dono, ou nasceu de novo
  poeSolo(il) {
    const c = il.conta; il.bat = null; if (c) { if (c.cvs === undefined) c.cvs = floor(random() * 2147483647); il.solo = c.cav && c.cav.length ? new M.Solo(c.cav) : null; il.cds = c.cds || []; il.cvs = c.cvs; } else { il.solo = null; il.cds = []; il.cvs = floor(random() * 2147483647); }
    if (il.pc) il.pc.solo = il.solo;
  },
  fotoCav(il) { return il.solo && il.solo.n || il.cds && il.cds.length ? [il.solo ? il.solo.lista(true) : [], il.cds] : undefined; },
  // ilha sem dono, na foto do mar: o jogo continua igual depois de uma atualização
  fotoSolo(il) { return il.solo && il.solo.n ? [il.solo.lista(), il.cds, il.cvs] : undefined; },
  mandaCav(il, l, cordas) { const d = []; for (const k of l) d.push(k, il.solo.v[k] & 4095); this.quemVe(il.i, { t: 'bu', i: il.i, d, c: cordas ? il.cds : undefined }); if (il.conta) il.cavS = true; },
  // passa para a conta o que mudou. Uma vez por segundo, e na hora de gravar
  guardaCav(il) { if (!il.cavS || !il.conta) return; il.cavS = false; il.conta.cav = il.solo ? il.solo.lista() : []; il.conta.cds = il.cds; this.jogo.contas.suja(il.conta); },
  passoBur() { for (const il of this.ils) if (il.cavS) this.guardaCav(il); },
  // quem pode cavar nesta ilha: na de alguém, só quem mora, os amigos e o grupo
  podeNaIlha(j, il) { const c = j.conta, o = il.conta; return !o || o === c.dc || this.jogo.contas.saoAmigos(c, o) || this.jogo.noGrupo(c, o); },
  // o que tem no ponto (i, j) da grade a p unidades de profundidade: k de VEIOS, ou 0
  veioEm(il, i, j, p) {
    if (p < 8) return 0; const x = i * C.c, z = j * C.c, n = floor(p / 10), T = M.SOLO[il.m.casa ? 'casa' : il.m.b] || M.SOLO.praia, z0 = M.terraAte(il.m, x, z) / C.u, F = T[p < z0 ? 0 : p < 80 ? 1 : 2];
    // o pedaço de minério tem uns 1,5 m e a beirada torta
    const a = floor((i + 1.2 * sorte(il.cvs + 7, i, j, 1)) / 3), b = floor((j + 1.2 * sorte(il.cvs + 9, i, j, 2)) / 3); let s = sorte(il.cvs + (il.m.casa ? 0 : il.i * 7919), a, b, n); for (const v in F) if ((s -= F[v]) < 0) return M.VEIOS[v].k; return 0;
  },
  // o que sai junto com a terra ao passar da camada n (0,5 m cada): pérola ou baú enterrado. Raro, e cada ponto só uma vez
  achadoEm(il, i, j, n) { if (n < 1) return 0; const s = sorte(il.cvs + 31, i, j, n), q = il.m.b === 'praia' ? 2 : 1; return s < .010 * q ? 7 : s < .010 * q + (il.m.b === 'praia' ? .045 : .008) ? 6 : 0; },
  // dá para baixar o chão aqui? devolve o motivo, ou nada. f: folga em volta das coisas
  naoCava(il, x, z, f = .5) {
    const m = il.m, c = il.conta, P = m.pier; if (M.altM(m, x, z) < C.seco - (f < .4 ? .2 : 0)) return 'Perto demais da água: o buraco encheria'; if (P && abs(x) < P.w + f && z < P.z1 + f) return 'O caminho do píer fica livre'; if (M.lavaM(m, x, z)) return 'Aqui é lava';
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
      const p1 = max(0, min(C.lim, p + (q > 0 ? max(1, round(q * w)) : -max(1, round(-q * w))))); if (p1 === p) continue; const fu = max(v >>> 12, p1, p), ve = p1 && p1 >= (v >>> 12) ? this.veioEm(il, I, J, p1) : 0; if (!s.v[k]) s.n++; s.v[k] = p1 | ve << 8 | fu << 12; l.push(k);
    } return l;
  },
  // uma batida em (x, z): a pá na terra, a picareta na pedra
  cava(j, d) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => { manda(j, { t: 'av', a, b }); }; if (ag - j.golpe < 650) return; const q = this.ondeCava(j, d, nao); if (!q) return; const { il, i, k, x, z } = q;
    const p = il.solo ? il.solo.no(i, k) : 0, v = il.solo ? il.solo.v[il.solo.chave(i, k)] : 0; if (p < 2) { const e = this.naoCava(il, x, z); if (e) { j.golpe = ag; return nao(e); } } if (p >= C.lim) { j.golpe = ag; return nao('Chegou na rocha do fundo', 'Daqui ninguém passa. Cave para os lados.'); }
    if ((!il.solo || !v) && il.solo && il.solo.n >= C.max) return nao('Esta ilha já tem buraco demais', 'Tape algum em Construir, em Remover.');
    const nova = p >= (v >>> 12), ve = nova ? this.veioEm(il, i, k, p) : 0, pedra = nova && (ve || p * C.u >= M.terraAte(il.m, x, z)), V = ve ? M.VEIOS[NV.find(n => M.VEIOS[n].k === ve)] : null;
    if (pedra) { const n = M.nvPic(c.feitos), pr = V && V.pic || 1; if (n < pr) { j.golpe = ag; return nao(pr > 2 ? 'Precisa da picareta de ouro' : pr > 1 ? 'Precisa da picareta de ferro' : 'Aqui é pedra: precisa de uma picareta', 'Faça em Criar.'); } } else if (!c.feitos.pa) { j.golpe = ag; return nao('Precisa de uma pá', 'Faça em Criar.'); }
    j.golpe = ag; this.gasta(j, pedra ? this.qualEq(c, 'picareta') : 'pa'); if (!il.solo) { il.solo = new M.Solo(); if (il.pc) il.pc.solo = il.solo; } const l = this.mexeSolo(il, i, k, pedra ? C.pic : C.pa), p1 = il.solo.no(i, k); this.mandaCav(il, l); this.soltos(j, il, x, z);
    const it = V ? V.it : pedra && random() < .6 ? 'pedra' : ''; if (it) { this.da(j, { [it]: 1 }); this.colheu(j, { [it]: 1 }); } this.xp(c, it ? 1 : random() < .34 ? 1 : 0); let ac = 0; if (nova) for (let n = floor(p / 10) + 1; n <= floor(p1 / 10) && !ac; n++) ac = this.achadoEm(il, i, k, n);
    const o = { t: 'cv', x: r2(il.x + x), z: r2(il.z + z) }; if (ac === 7) { const n = 12 + floor(random() * 29), g = {}; for (const [k, a, z, p] of [['metal', 1, 3, .7], ['perola', 1, 2, .35], ['pano', 1, 3, .4], ['barra', 1, 1, .2]]) if (random() < p) g[k] = a + floor(random() * (z - a + 1)); c.moedas = (c.moedas | 0) + n; if (Object.keys(g).length) this.da(j, g, true); this.xp(c, 12); this.mudou(j); manda(j, { ...o, k: 'bau', n }); }
    else if (ac === 6) { this.da(j, { perola: 1 }); this.colheu(j, { perola: 1 }); manda(j, { ...o, k: 'ach', v: 6 }); }
    if (p1 >= C.lim) nao('Rocha do fundo', 'Esta camada ninguém quebra. Dá para cavar para os lados.');
  },
  // graveto, pedrinha e moita que estavam no lugar vão para a mochila. Não nascem de novo enquanto houver buraco (volta, em mar.js)
  soltos(j, il, x, z) { for (const p of il.m.plantas) { const t = M.TIPOS[p.tipo]; if (!t.mao || !(il.hp[p.idx] > 0) || hypot(p.x - x, p.z - z) > 1.6 || !il.solo.perto(p.x, p.z, .55)) continue; il.hp[p.idx] = 0; il.volta.set(p.idx, 20); this.quemVe(il.i, { t: 'n', i: il.i, n: p.idx, h: 0, y: 0, q: j.id }); this.da(j, { [t.item]: 1 }); } },
  // devolver a terra: 0,5 m por vez. O que já saiu dali não volta
  tapa(j, d) {
    const ag = Date.now(), nao = (a, b = '') => { manda(j, { t: 'av', a, b }); }; if (ag - j.golpe < 400) return; if (!j.conta.feitos.pa) return nao('Precisa de uma pá', 'Faça em Criar.'); const q = this.ondeCava(j, { ...d, x: +d.x, z: +d.z }, nao); if (!q || !q.il.solo) return; j.golpe = ag; const { il, i, k } = q;
    for (const o of this.js.values()) if (o !== j && o.modo === 0 && hypot(o.x - il.x - q.x, o.z - il.z - q.z) < 1.3) return nao('Tem gente dentro do buraco'); const l = this.mexeSolo(il, i, k, -10); if (l.length) { this.mandaCav(il, l); this.cordasVale(il); }
  },
  // o buraco raso com o meio perto do ponto: o lugar da muda. Devolve [i, j] do meio, ou nada
  covaEm(il, i, j) { const s = il.solo; if (!s) return null; let m = null, q = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const p = s.no(i + a, j + b) - hypot(a, b) * .5; if (p > q) { q = p; m = [i + a, j + b]; } } if (!m) return null; const p = s.no(...m); return p >= C.raso[0] && p <= C.raso[1] ? m : null; },
  // muda de árvore no buraco raso: a terra volta em volta dela
  plantaMuda(j, d) {
    const c = j.conta, k = d.k, ag = Date.now(), nao = (a, b = '') => { manda(j, { t: 'av', a, b }); }; if (!Object.hasOwn(M.MUDA, k) || ag - j.golpe < 400) return; if (!(c.sem && c.sem[k] > 0)) return nao('Você não tem esta muda', 'Use a pá em uma árvore.'); const q = this.ondeCava(j, d, nao); if (!q) return; const { il } = q; if (!il.conta || il.conta !== c.dc && il.conta !== c) return nao('Plante na sua ilha');
    const co = this.covaEm(il, q.i, q.k); if (!co) return nao('Cave um buraco raso primeiro', 'Uma ou duas pazadas bastam. Fundo demais, tape um pouco.'); const { mascara, bauDe } = require('./contas.js'), x = co[0] * C.c, z = co[1] * C.c, T = Object.keys(M.COISAS).find(n => M.COISAS[n].muda === k);
    const e = M.podeCoisa(il.m, il.pc, n => il.hp[n] > 0, M.presentes(c.mv, mascara(c), c.co), bauDe(c), c.co, T, x, z, 0).e; if (e) return nao(e); j.golpe = ag;
    const s = il.solo, l = [], n = Math.ceil(C.R / C.c) + 1; for (let b = -n; b <= n; b++) for (let a = -n; a <= n; a++) { const h = s.chave(co[0] + a, co[1] + b), v = h < 0 ? 0 : s.v[h]; if (!(v & 255) || hypot(a, b) * C.c > C.R + .3) continue; s.v[h] = max(v >>> 12, v & 255) << 12; l.push(h); } this.mandaCav(il, l); this.guardaCav(il);
    const [a, b] = M.MUDA[k].e, R = +process.env.HORTA || 1; c.sem[k]--; c.pm = c.pm || []; c.pm.push({ k, x: r2(x), z: r2(z), r: r2(random() * 6.28), s: r2(a + random() * (b - a)), ate: ag + M.MUDA[k].T * 1000 / R }); this.mudouArv(il); this.xp(c, 2); this.mudou(j); manda(j, { t: 'cv', k: 'plantou', x: r2(il.x + x), z: r2(il.z + z) });
  },
  // corda de descer: a estaca na beira e a corda caindo para dentro. d.r: para onde ela cai
  poeCorda(j, d) {
    const c = j.conta, nao = (a, b = '') => { manda(j, { t: 'av', a, b }); }; if (!Number.isFinite(d.r)) return; const q = this.ondeCava(j, d, nao); if (!q || !q.il.solo) return; const { il } = q, x = r2(d.x - il.x), z = r2(d.z - il.z), r = r2(d.r), s = il.solo, fu = s.fundo(x + sin(r) * .95, z + cos(r) * .95);
    if (s.fundo(x, z) > .35 || fu < 1) return nao('A corda fica na beira de um buraco fundo'); if (il.cds.some(o => hypot(o[0] - x, o[1] - z) < 1)) return nao('Já tem uma corda aqui'); if (il.cds.length >= C.cordas) return nao(`Cabem ${C.cordas} cordas na ilha`); if ((c.inv.fibra | 0) < C.cf) return nao('Falta fibra', `A corda pede ${C.cf} fibras na mochila.`);
    c.inv.fibra -= C.cf; il.cds = [...il.cds, [x, z, r]]; if (il.conta) il.cavS = true; this.mudou(j); this.quemVe(il.i, { t: 'bu', i: il.i, d: [], c: il.cds });
  },
  // buraco tapado: a corda que ficou sem fundo sai
  cordasVale(il) { const n = il.cds.filter(([x, z, r]) => il.solo && il.solo.fundo(x + sin(r) * .95, z + cos(r) * .95) > .8); if (n.length !== il.cds.length) { il.cds = n; if (il.conta) il.cavS = true; this.quemVe(il.i, { t: 'bu', i: il.i, d: [], c: n }); } },
  // buraco no caminho de bicho, animal ou pirata: eles desviam
  noBuraco(il, x, z) { return !!(il.solo && il.solo.n && il.solo.fundo(x - il.x, z - il.z) > .45); }
};
