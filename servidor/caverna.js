'use strict';
/* a caverna (28/12, pedido do dono): a Ilha do Abismo tem uma boca de pedra que leva para o fundo. A caverna é uma "ilha" à parte (this.ils de M.CAVAS em diante), longe do mar, com caixas, minérios e bichos como as outras: golpe, flecha, saque e queda valem lá sem código a mais.
   Nasce na primeira descida e acaba junto com a ilha de cima: as duas têm a mesma maré (T_CAVA), e no fim a água sobe do fundo até a entrada. il.pai: o número da ilha de cima. O desenho está em public/caverna.js; o formato, em escava (mundo.js).
   Sempre há pelo menos uma Ilha do Abismo no mar, e no máximo duas (uma para cada lugar de caverna). Prova: caverna.js, nos testes. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, random, floor, round, min, max, cos, sin, PI } = Math, r2 = v => Math.round(v * 100) / 100, CAVAS = M.CAVAS, MAX = M.LUGARES.length - CAVAS, ri = (a, b) => a + floor(random() * (b - a + 1));
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const VT = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'], rumo = (a, b) => VT[(round(Math.atan2(b.x - a.x, -(b.z - a.z)) / (PI / 4)) + 8) % 8];
// quem mora em cada parte: perto da entrada, no meio e no fundo
const GENTE = [['gosma', 'morcego', 'esqueleto', 'gosma'], ['esqueleto', 'arqueiro', 'sapo', 'morcego'], ['esqueleto', 'arqueiro', 'sapo', 'bruxo', 'golem']], CHEFE = ['guardiao', 'golem', 'bruxo'], TESOURO = { ouro: [3, 6], obsidiana: [2, 4], perola: [2, 5], aco: [1, 3], barrao: [0, 2], r_po: [1, 2], r_meteoro: [-3, 1] };
const FECHA = .90;      // depois desta parte da maré ninguém mais desce

module.exports = {
  cavaDe(il) { return il && this.ils.find(c => c.i >= CAVAS && c.m && c.pai === il.i); },
  // em que caverna a pessoa está
  naCava(j) { const k = M.naCava(j.x, j.z); return k >= 0 && this.ils[k].m ? this.ils[k] : null; },
  // onde mostrar a pessoa para quem não está na mesma caverna: na ilha de cima
  vistaDe(o, j) { const a = this.naCava(o); if (!a || a === this.naCava(j)) return [r2(o.x), r2(o.z)]; const p = this.ils[a.pai]; return [p.x, p.z]; },
  genteCava(cv) { return [...this.js.values()].filter(j => this.naCava(j) === cv); },

  /* ── nascer e acabar ── */
  abreCava(il) {
    let cv = this.cavaDe(il); if (cv) return cv; cv = this.ils.find(c => c.i >= CAVAS && !c.m); if (!cv) return null;
    cv.m = M.MOLDES[M.CAVERNAS[floor(random() * M.CAVERNAS.length)]]; cv.pai = il.i; cv.df = 3; this.povoaCava(cv); cv.est = 1; cv.fora = cv.fim = 0; cv.t = il.t; cv.sink = M.afunda(cv.m, cv.t); this.avisaIlha(cv); return cv;
  },
  povoaCava(cv) {
    const m = cv.m; cv.mz = undefined; this.poeSolo(cv); cv.hp = m.plantas.map(p => M.TIPOS[p.tipo].hp); cv.volta.clear(); cv.ini = []; cv.nv = M.NV_CAVA; cv.mais = cv.cp = cv.nq = 0; cv.gente = 1; cv.alf = 0;
    cv.cxs = m.bau.map(([x, z, ry, s]) => { const S = m.sala[s], L = S.c ? TESOURO : m.loot, q = S.c ? 1 : 1 + 1.2 * S.d / m.fundo, loot = {}; for (const k in L) loot[k] = max(0, round(ri(...L[k]) * q)); return { x, z, ry, loot, ab: false, tr: S.c ? 1 : undefined }; }); this.enche(cv);
    m.sala.forEach((S, k) => { if (S.d) { const e = S.d / m.fundo, l = S.c ? CHEFE : GENTE[e < .34 ? 0 : e < .67 ? 1 : 2], n = S.c ? 3 : 1 + round(e * 2 + random() * .8); for (let q = 0; q < n; q++) this.poeNaSala(cv, S, S.c ? l[q] : l[floor(random() * l.length)]); } });
  },
  poeNaSala(cv, S, tipo) { for (let v = 0; v < 20; v++) { const a = random() * 6.28, r = tipo === 'guardiao' ? 0 : Math.sqrt(random()) * S.r * .75, x = S.x + cos(a) * r, z = S.z + sin(a) * r; if (M.cavD(cv.m, x, z) > -.9) continue; return this.bicho(cv, tipo, cv.x + x, cv.z + z); } },
  // chegou mais gente: mais bichos nas salas em que não tem ninguém, chefe mais forte e baús mais cheios
  reuneCava(cv, g) {
    const era = cv.gente || 1; cv.gente = max(g, era); if (g <= era) return; const js = this.genteCava(cv), l = cv.m.sala.filter(S => S.d && !js.some(j => hypot(j.x - cv.x - S.x, j.z - cv.z - S.z) < 20)), n = l.length ? M.maisGente(36, g) - M.maisGente(36, era) : 0;
    for (let k = 0; k < n; k++) { const S = l[floor(random() * l.length)], e = S.d / cv.m.fundo, t = GENTE[e < .34 ? 0 : e < .67 ? 1 : 2]; this.poeNaSala(cv, S, t[floor(random() * t.length)]); } this.enche(cv); this.reforca(cv);
  },
  mareCava(cv, dt) {
    const il = this.ils[cv.pai]; if (!il || !il.m || !il.m.boca) return this.fechaCava(cv); const n = this.genteCava(cv).length; if (n !== cv.nq) { cv.nq = n; if (n) this.medeForca(cv); } if (n > (cv.gente || 1)) this.reuneCava(cv, n); cv.t = min(cv.m.T, max(cv.t, il.t)); cv.sink = M.afunda(cv.m, cv.t);
    if (il.est !== 1 || cv.t >= cv.m.T) { if ((cv.fim += dt) > 4) this.fechaCava(cv); } else cv.fim = 0;
  },
  fechaCava(cv) {
    for (const j of this.genteCava(cv)) { this.sobeCava(j, cv); manda(j, { t: 'av', a: 'A caverna encheu de água', b: 'A correnteza trouxe você para cima.' }); } for (const b of [...this.bolsas]) if (M.naCava(b.x, b.z) === cv.i) this.tiraBolsa(b);
    cv.m = null; cv.pai = undefined; cv.est = 0; cv.t = cv.sink = 0; cv.ini = []; cv.cxs = []; cv.volta.clear(); for (const j of this.js.values()) { j.assin.delete(cv.i); if (j.ver && j.ver.il === cv) j.ver = null; } this.avisaIlha(cv);
  },

  /* ── descer e subir ── */
  desceCava(j, i) {
    const il = Number.isInteger(i) && this.ils[i], nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (!il || !il.m || !il.m.boca || j.modo !== 0 || j.tom) return; const [x, z] = il.m.boca; if (hypot(j.x - il.x - x, j.z - il.z - z) > 4.6) return;
    if (il.est !== 1 || il.t > il.m.T * FECHA) return nao('A caverna está enchendo de água', 'Não dá mais para descer. Espere a próxima Ilha do Abismo.'); if (this.gado.some(a => a.jp === j.id)) return nao('O animal não quer descer', 'Solte a corda antes.');
    const cv = this.abreCava(il); if (!cv) return nao('A entrada está bloqueada', 'Tente de novo daqui a pouco.'); const [a, b, r] = cv.m.ini0; this.levaCava(j, cv.x + a, cv.z + b, r, 1); const n = this.genteCava(cv).length; if (n > (cv.gente || 1)) this.reuneCava(cv, n);
  },
  sobeCava(j, cv = this.naCava(j)) { if (!cv) return; const il = this.ils[cv.pai], [x, z, r] = il && il.m && il.m.boca || [0, 0, 0]; this.levaCava(j, il.x + x + sin(r) * 2.8, il.z + z + cos(r) * 2.8, r, 2); },
  saiCava(j) { const cv = this.naCava(j); if (!cv || j.modo === 1 || j.tom) return; const [x, z] = cv.m.saida; if (hypot(j.x - cv.x - x, j.z - cv.z - z) < 4.6) this.sobeCava(j, cv); },
  levaCava(j, x, z, yaw, cv) { this.soltaLeme(j); j.psc = null; this.paraArrombar(j); j.ver = null; j.x = x; j.z = z; j.yaw = yaw; j.modo = 0; j.car = 0; j.cc = null; j.folga = 60; j.anda = Date.now(); j.imune = Date.now() + 3000; manda(j, { t: 'tp', ep: ++j.ep, x: r2(x), z: r2(z), y: r2(yaw), cv }); this.visao(j); },
  // ninguém passa pela parede (server.js pergunta a cada movimento)
  foraDaCava(x, z) { const k = M.naCava(x, z), cv = k >= 0 && this.ils[k]; return !!(cv && cv.m && M.cavD(cv.m, x - cv.x, z - cv.z) > .7); },
  // voltou ao jogo dentro de uma caverna que não existe mais: acorda em casa
  veCavaPos(j, pos) { const k = M.naCava(pos.x, pos.z); return k >= 0 && !this.ils[k].m && j.conta.lugar && j.conta.lugar.mar === this ? this.jogo.emCasa(j.conta) : pos; },
  // o baú do guardião só abre com ele vencido
  trancado(il, k) { return !!k.tr && il.ini.some(e => e.tipo === 'guardiao'); },

  /* ── a Ilha do Abismo ── */
  abismos() { return this.ils.slice(M.CASAS, M.EVENTOS).filter(il => il.m && il.m.boca); },
  // uma vez a cada 20 segundos: se não há nenhuma, uma ilha do tesouro em que ninguém pisou e que não está à vista de ninguém vira a Ilha do Abismo
  cuidaAbismo(ag) {
    if (ag < (this.abP || 0)) return; this.abP = ag + 20e3; if (this.abismos().length) return; const js = [...this.js.values()], l = this.ils.slice(M.CASAS, M.EVENTOS).filter(il => il.m && il.est === 0 && this.nvDe(il) > 1 && this.sobraFam(il) && !js.some(j => hypot(j.x - il.x, j.z - il.z) < 420 || j.jg && hypot(j.jg[0] - il.x, j.jg[1] - il.z) < 120)); if (l.length) this.sorteia(l[floor(random() * l.length)], [M.ABISMO, 3]);
  },
  // o sorteio das ilhas muito difíceis às vezes dá outra Ilha do Abismo
  sobraFam(il) { const n = {}; for (const o of this.ils.slice(M.CASAS, M.EVENTOS)) if (o !== il && o.m) { const f = M.famDe(o.m); n[f] = (n[f] || 0) + 1; } return M.TESOUROS.every(k => n[M.famDe(M.MOLDES[k])] >= M.MIN_FAM); },      // sem esta ilha, ainda há de todos os recursos no mar?
  talvezAbismo(il, s) { return s[1] === 3 && !il.m.boca && this.sobraFam(il) && this.abismos().length < MAX && random() < .35 ? [M.ABISMO, 3] : s; },
  contaAbismo(il) { for (const j of this.js.values()) manda(j, { t: 'av', a: 'A Ilha do Abismo surgiu', b: `Tem uma caverna cheia de monstros e tesouros. A ${round(hypot(j.x - il.x, j.z - il.z))} m ao ${rumo(j, il)}. Vá em grupo!` }); }
};
